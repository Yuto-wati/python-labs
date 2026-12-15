"""Record the actual evaluation of the lab's bundled examples in Pyodide."""

import ast
import contextlib
import inspect
import io
import itertools
import json
import re
import sys
import tempfile
import types
import warnings


FILENAME = '<python-lab value example>'
CHECK_FILENAME = '<python-lab value checks>'
RECORD = '_python_lab_record_value'
PACKAGES = set('argparse ast asyncio bisect builtins collections concurrent contourpy contextlib copy csv dataclasses datetime decimal difflib enum errno f90nml fnmatch functools hashlib imageio importlib inspect io itertools json kinaco logging math matplotlib netCDF4 numbers numpy os pandas pathlib pickle PIL plume re scipy shutil stat struct sympy sys tempfile time tomllib types unittest uuid warnings weakref runpy typing urllib zipfile zlib'.split())
# Bundled lessons create these modules inside the exercise's temporary folder.
PACKAGES.update({"lesson_sea_sensor", "lesson_missing_sensor", "observe_demo", "observed_tools",
                 "lab_guard_view", "lab_guard_practice", "lab_dec15_labels", "lab_dec15_station"})
MAX_EVENTS = 20


class TraceLimit(BaseException):
    pass


def shown(value, depth=0):
    kind = type(value)
    if value is None or kind in (bool, float, complex):
        return repr(value)
    if kind is int:
        return str(value) if value.bit_length() <= 640 else f'整数（{value.bit_length()}ビット）'
    if kind in (str, bytes):
        if len(value) <= 130:
            return repr(value)
        return f'{value[:110]!r}…（全{len(value)}{"文字" if kind is str else "バイト"}）'
    if kind is slice:
        return f'{shown(value.start)}:{shown(value.stop)}:{shown(value.step)}'
    if kind is range:
        return repr(value)
    if kind in (list, tuple, dict, set, frozenset):
        names = {list: 'リスト', tuple: 'タプル', dict: '辞書', set: '集合', frozenset: '変更できない集合'}
        if depth >= 2 and value:
            return f'{names[kind]}（{len(value)}件）'
        if not value:
            return repr(value)
        if kind is dict:
            parts = [f'{shown(key, depth+1)}: {shown(item, depth+1)}' for key, item in itertools.islice(value.items(), 6)]
        else:
            parts = [shown(item, depth+1) for item in itertools.islice(value, 6)]
        if len(value) > 6:
            parts.append(f'…（全{len(value)}件）')
        if kind in (set, frozenset):
            parts.sort()
        left, right = {list: ('[', ']'), tuple: ('(', ')'), dict: ('{', '}'), set: ('{', '}'),
                       frozenset: ('frozenset({', '})')}[kind]
        suffix = ',' if kind is tuple and len(value) == 1 else ''
        return left + ', '.join(parts) + suffix + right
    if kind is types.ModuleType:
        return f'モジュール {value.__name__}'
    if kind in (types.FunctionType, types.BuiltinFunctionType, types.MethodType, types.MethodDescriptorType):
        return f'関数 {value.__name__}'
    if kind is type:
        return f'型 {value.__name__}'
    if depth < 2 and (kind is types.SimpleNamespace or kind.__module__ == '__main__'):
        if attributes := getattr(value, '__dict__', None):
            fields = [f'{key}={shown(item, depth+1)}' for key, item in itertools.islice(attributes.items(), 6)]
            if len(attributes) > 6:
                fields.append(f'…（全{len(attributes)}件）')
            return f'{kind.__name__}(' + ', '.join(fields) + ')'
    numpy = sys.modules.get('numpy')
    if numpy is not None and isinstance(value, numpy.generic):
        item = value.item()
        if not isinstance(item, numpy.generic):
            return f'{shown(item, depth)}（NumPyの {value.dtype}）'
    if numpy is not None and kind is numpy.ndarray:
        dims = ' × '.join(map(str, value.shape)) or '軸なし'
        data = shown(value.tolist()) if value.size <= 12 and value.ndim < 3 else f'{value.size}個の値'
        return f'{data}（NumPy配列、形 {dims}、型 {value.dtype}）'
    if kind.__module__ == 'pathlib':
        path = str(value)
        if path.startswith('/tmp/python-lab-values-'):
            path = path.split('/', 3)
            path = '練習用の作業フォルダ' + ('/' + path[-1] if len(path) > 3 else '')
        return f'ファイルの場所 {path!r}'
    if kind is io.StringIO:
        return f'メモリ上のテキスト {shown(value.getvalue(), depth)}' if not value.closed else '閉じたテキスト入出力'
    if isinstance(value, BaseException):
        return kind.__name__
    return f'{kind.__name__} 型の値'


class Instrument(ast.NodeTransformer):
    def __init__(self):
        self.line = 1
        self.metadata = []

    def visit(self, node):
        outer = self.line
        if isinstance(node, (ast.stmt, ast.ExceptHandler)):
            self.line = node.lineno
        try:
            return super().visit(node)
        finally:
            self.line = outer

    def record(self, node, label, event='value', call=None):
        self.metadata.append((self.line, label, event, call))
        wrapper = ast.Call(ast.Name(RECORD, ast.Load()), [ast.Constant(len(self.metadata) - 1), node], [])
        return ast.copy_location(wrapper, node)

    def visit_Call(self, node):
        name = ast.unparse(node.func)
        call = id(node)
        verb = f'{name}()'
        if isinstance(node.func, ast.Attribute):
            node.func.value = self.record(self.visit(node.func.value), f'{verb} を使う相手（ドットの左）', 'receiver', call)
        else:
            node.func = self.visit(node.func)
        for index, arg in enumerate(node.args, 1):
            if isinstance(arg, ast.Starred):
                arg.value = self.record(self.visit(arg.value), f'{verb} に * で展開して渡す値')
            else:
                node.args[index - 1] = self.record(self.visit(arg), f'{verb} に左から{index}番目に渡す値')
        for keyword in node.keywords:
            label = f'{verb} の {keyword.arg} に渡す値' if keyword.arg else f'{verb} に ** で展開して渡す値'
            keyword.value = self.record(self.visit(keyword.value), label)
        event = 'identity result' if name == 'id' else 'result'
        label = f'{verb} が呼び出した場所に返す値'
        if name == 'print':
            label = 'print() の戻り値（出力欄への表示とは別）'
        return self.record(node, label, event, call)

    def visit_Subscript(self, node):
        value_name = ast.unparse(node.value)
        node.value = self.record(self.visit(node.value), '角括弧 [ ] の左にある取り出し元')
        node.slice = self.visit(node.slice)
        if isinstance(node.slice, ast.Slice):
            for part, label in [('lower', '開始位置'), ('upper', '手前で止める位置'), ('step', '進み幅')]:
                if (expression := getattr(node.slice, part)) is not None:
                    setattr(node.slice, part, self.record(expression, f'{value_name}[ … ] の{label}'))
        elif not (isinstance(node.slice, ast.Tuple) and any(isinstance(axis, ast.Slice) for axis in node.slice.elts)):
            node.slice = self.record(node.slice, '角括弧 [ ] に入る位置・キー・条件')
        if isinstance(node.ctx, ast.Load):
            return self.record(node, '角括弧 [ ] で取り出した値')
        return node

    def visit_Assign(self, node):
        names = '、'.join(map(ast.unparse, node.targets))
        node.value = self.record(self.visit(node.value), f'{names} に入れる値')
        node.targets = [self.visit(target) for target in node.targets]
        return node

    def visit_Return(self, node):
        value = self.visit(node.value) if node.value is not None else ast.copy_location(ast.Constant(None), node)
        node.value = self.record(value, 'return で関数を呼び出した側に渡す値')
        return node

    def visit_Attribute(self, node):
        name = ast.unparse(node)
        self.generic_visit(node)
        return self.record(node, f'{name} から取り出した値') if isinstance(node.ctx, ast.Load) else node

    def visit_Compare(self, node):
        def operand(value, label):
            identity = isinstance(value, ast.Call) and isinstance(value.func, ast.Name) and value.func.id == 'id'
            return self.record(self.visit(value), label, 'identity' if identity else 'value')

        node.left = operand(node.left, '比較する左端の値')
        node.comparators = [operand(value, f'比較する右側の値' + (f'（{i}個目）' if i > 1 else ''))
                            for i, value in enumerate(node.comparators, 1)]
        return self.record(node, '比較の結果')

    def visit_BinOp(self, node):
        expression = ast.unparse(node)
        node.left = self.record(self.visit(node.left), f'{expression} の左に入る値')
        node.right = self.record(self.visit(node.right), f'{expression} の右に入る値')
        return self.record(node, f'{expression} を計算した結果')

    def visit_JoinedStr(self, node):
        self.generic_visit(node)
        return self.record(node, '波括弧の値を差し込んでできた文字列')

    def visit_FormattedValue(self, node):
        expression = ast.unparse(node.value)
        self.generic_visit(node)
        node.value = self.record(node.value, f'{{{expression}}} に差し込む値')
        return node

    def visit_If(self, node):
        self.generic_visit(node)
        node.test = self.record(node.test, 'if に渡る判定結果')
        return node

    def visit_AugAssign(self, node):
        if not isinstance(node.target, ast.Name):
            return self.generic_visit(node)
        name = node.target.id
        current = ast.copy_location(ast.Name(name, ast.Load()), node)
        before = ast.copy_location(ast.Expr(self.record(current, f'{name} の計算前の値')), node)
        node.value = self.record(self.visit(node.value), '更新の計算に使う右側の値')
        result = ast.copy_location(ast.Name(name, ast.Load()), node)
        after = ast.copy_location(ast.Expr(self.record(result, f'計算後に {name} に入っている値')), node)
        return [before, node, after]

    def visit_While(self, node):
        self.generic_visit(node)
        node.test = self.record(node.test, 'while に渡る続ける条件')
        return node

    def visit_For(self, node):
        name = ast.unparse(node.target)
        self.generic_visit(node)
        node.iter = self.record(node.iter, 'for が値を順に取り出す元')
        targets = list(ast.walk(node.target))
        if all(isinstance(part, (ast.Name, ast.Tuple, ast.List, ast.Load, ast.Store)) for part in targets):
            assigned = ast.copy_location(ast.parse(name, mode='eval').body, node)
            event = ast.Expr(self.record(assigned, f'この周に {name} に入った値'))
            node.body.insert(0, ast.copy_location(event, node))
        return node


def supported(source):
    for node in ast.walk(ast.parse(source)):
        if isinstance(node, ast.Import) and any(alias.name.split('.')[0] not in PACKAGES for alias in node.names):
            return False
        if isinstance(node, ast.ImportFrom) and (node.module or '').split('.')[0] not in PACKAGES:
            return False
    return True


class TraceOutput(io.StringIO):
    def __init__(self, add):
        super().__init__()
        self.add = add
        self.line = None
        self.pending = ''

    def finish_line(self):
        if self.pending and self.line is not None:
            text = re.sub(r'/tmp/python-lab-values-[\w-]+', '練習用の作業フォルダ', self.pending)
            text = re.sub(r'(?<= at )0x[0-9a-f]+(?=>)', '（実行ごとに異なる番号）', text)
            self.add(self.line, '出力欄に表示される文字', text.removesuffix('\n') or '（空行）')
        self.pending = ''

    def write(self, fragment):
        # A nested call can return to a line without another trace event on that line.
        # Locate the code emitting the text when the write happens.
        frame = sys._getframe(1)
        while frame is not None and frame.f_code.co_filename != FILENAME:
            frame = frame.f_back
        if frame is not None:
            if self.line != frame.f_lineno:
                self.finish_line()
                self.line = frame.f_lineno
            self.pending += fragment
            if self.pending.endswith('\n'):
                self.finish_line()
            elif len(self.pending) > 4096:
                self.finish_line()
        return len(fragment)


def trace(source, fixture, checks):
    if not all(supported(code) for code in (source, fixture, checks) if code):
        return {}, 'import'
    instrument = Instrument()
    tree = ast.fix_missing_locations(instrument.visit(ast.parse(source)))
    code = compile(tree, FILENAME, 'exec')
    lines = {}
    receivers = {}
    value_counts = {}
    output_counts = {}
    generators = set()
    identities = {}
    ticks = 0
    scope = {}
    original_stdin = sys.stdin
    numpy = sys.modules.get('numpy')

    def add(line, label, text):
        events = lines.setdefault(line, [])
        counts = output_counts if label == '出力欄に表示される文字' else value_counts
        count = counts.get(line, 0)
        if count < MAX_EVENTS:
            events.append([label[:270], text[:350] + ('…' if len(text) > 350 else '')])
        elif count == MAX_EVENTS:
            events.append(['この行はさらに処理を繰り返します', '最初の値を表示しています。'])
        counts[line] = count + 1

    output = TraceOutput(add)

    def record(index, value):
        line, label, event, call = instrument.metadata[index]
        if value_counts.get(line, 0) >= MAX_EVENTS:
            if event.endswith('result'):
                receivers.pop((sys._getframe(1), call), None)
            if value_counts[line] == MAX_EVENTS:
                add(line, label, '')
            return value
        try:
            if event.startswith('identity'):
                token = identities.setdefault(value, len(identities) + 1)
                text = f'識別番号 {token}（実際の整数は実行ごとに変わります）'
            elif value is scope:
                text = shown({name: item for name, item in value.items() if name not in {RECORD, '__builtins__', '_python_lab_matplotlib'}})
            else:
                text = shown(value)
            if event == 'receiver':
                receivers[(sys._getframe(1), call)] = (value, text, label)
            if event.endswith('result'):
                receiver = receivers.pop((sys._getframe(1), call), None)
                if receiver:
                    obj, before, receiver_label = receiver
                    after = shown(obj)
                    if before != after:
                        add(line, receiver_label.replace('を使う相手（ドットの左）', 'の実行後の相手の値'), after)
            add(line, label, text)
        except Exception:
            add(line, label, f'{type(value).__name__} 型の値')
        return value

    def watch(frame, event, value):
        nonlocal ticks
        if frame.f_code.co_filename != FILENAME:
            return None
        ticks += 1
        if ticks > 30_000:
            raise TraceLimit()
        if event == 'line':
            if output.line != frame.f_lineno:
                output.finish_line()
            output.line = frame.f_lineno
        name = frame.f_code.co_name
        flags = frame.f_code.co_flags
        if event == 'call' and flags & inspect.CO_NEWLOCALS and (not name.startswith('<') or name == '<lambda>'):
            if flags & inspect.CO_GENERATOR:
                if frame in generators:
                    return watch
                generators.add(frame)
            origin = frame.f_back
            anchor = frame.f_lineno
            if origin and origin.f_code.co_filename == FILENAME:
                anchor = origin.f_lineno
            info = frame.f_code
            names = info.co_argcount + info.co_kwonlyargcount + bool(flags & inspect.CO_VARARGS) + bool(flags & inspect.CO_VARKEYWORDS)
            inputs = [f'{param} = {shown(frame.f_locals[param])}' for param in info.co_varnames[:names] if param in frame.f_locals]
            name = 'lambda で作った関数' if name == '<lambda>' else name
            label = '判定コードから呼ばれた ' if origin and origin.f_code.co_filename == CHECK_FILENAME else ''
            add(anchor, f'{label}{name} の中で受け取った値', '、'.join(inputs) or '引数なし')
            if anchor != frame.f_lineno:
                add(frame.f_lineno, f'{name} を呼び出したときに入る値', '、'.join(inputs) or '引数なし')
        if event == 'exception':
            add(frame.f_lineno, 'この行で起きるエラー', value[0].__name__)
        return watch

    try:
        with (tempfile.TemporaryDirectory(prefix='python-lab-values-') as folder,
              contextlib.chdir(folder), contextlib.redirect_stdout(output),
              contextlib.redirect_stderr(io.StringIO()), warnings.catch_warnings()):
            warnings.simplefilter('ignore')
            sys.stdin = io.StringIO()
            scope = {'__name__': '__main__', RECORD: record, '_python_lab_matplotlib': 'matplotlib' in sys.modules}
            if numpy is not None:
                numpy.random.seed(0)
            if fixture:
                exec(compile(fixture, '<python-lab fixture>', 'exec'), scope)
            sys.settrace(watch)
            try:
                exec(code, scope)
                if checks:
                    output.finish_line()
                    output.line = None
                    exec(compile(checks, CHECK_FILENAME, 'exec'), scope)
            finally:
                sys.settrace(None)
                output.finish_line()
    except TraceLimit:
        return {}, '処理回数の上限'
    except (Exception, SystemExit) as error:
        return {}, type(error).__name__
    finally:
        sys.stdin = original_stdin
        if cleanup := scope.get("_python_lab_cleanup"):
            cleanup()
        if (pyplot := sys.modules.get('matplotlib.pyplot')) is not None:
            pyplot.close('all')
    return lines, '' if lines else '表示できる値なし'


def trace_example(source, fixture, checks):
    try:
        return json.dumps(trace(source, fixture, checks), ensure_ascii=False)
    except (SyntaxError, ValueError) as error:
        return json.dumps([{}, type(error).__name__])
