const editorBuiltinFunctions = "abs all any ascii bin callable chr compile delattr dir divmod eval exec format getattr globals hasattr hash hex id input isinstance issubclass iter len locals max min next oct open ord pow print repr round setattr sorted sum vars".split(" ");
const editorBuiltinClasses = "bool bytearray bytes complex dict enumerate filter float frozenset int list map memoryview object range reversed set slice str tuple type zip".split(" ");
const editorKeywords = new Set("and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return try type while with yield".split(" "));
const editorKinds = {function: "関数", method: "メソッド", class: "クラス", module: "モジュール", attribute: "属性", variable: "変数", parameter: "引数", imported: "読み込み"};
const editorBuiltins = new Map([
  ...editorBuiltinFunctions.map(name => [name, {name, kind: "function", target: "builtins." + name}]),
  ...editorBuiltinClasses.map(name => [name, {name, kind: "class", target: "builtins." + name}])
]);

const editorCommonMembers = {
  "builtins.list": "append clear copy count extend index insert pop remove reverse sort",
  "builtins.tuple": "count index",
  "builtins.dict": "clear copy fromkeys get items keys pop popitem setdefault update values",
  "builtins.set": "add clear copy difference discard intersection isdisjoint issubset issuperset pop remove symmetric_difference union update",
  "builtins.str": "capitalize casefold center count encode endswith find format index isalpha isdecimal isdigit islower isnumeric isspace isupper join ljust lower lstrip partition removeprefix removesuffix replace rfind rindex rjust rpartition rsplit rstrip split splitlines startswith strip swapcase title translate upper zfill",
  "numpy.ndarray": "all any astype copy flatten max mean min ravel reshape round squeeze std sum tolist transpose",
  "pathlib.Path": "exists glob is_dir is_file iterdir joinpath mkdir open read_bytes read_text resolve stat unlink with_name with_suffix write_bytes write_text",
  "matplotlib.axes.Axes": "bar contour contourf grid hist imshow legend plot pcolormesh scatter set_title set_xlabel set_xlim set_ylabel set_ylim",
  "matplotlib.figure.Figure": "add_subplot colorbar savefig subplots tight_layout",
  "pandas.DataFrame": "assign copy drop fillna groupby head mean merge rename reset_index sort_values to_csv",
  "pandas.Series": "apply astype dropna fillna head mean sum tolist",
  "io.StringIO": "close getvalue read readline seek write"
};

const editorCommonFunctions = {
  math: "acos asin atan atan2 ceil cos exp fabs floor hypot isfinite isinf isnan log log10 radians sin sqrt tan",
  numpy: "abs arange array asarray concatenate empty eye full gradient linspace load mean ones save stack sum trapezoid where zeros",
  "matplotlib.pyplot": "bar close colorbar contour contourf figure grid hist imshow legend plot savefig scatter show subplots title xlabel ylabel",
  pandas: "concat date_range merge read_csv to_datetime",
  json: "dump dumps load loads",
  csv: "reader writer",
  io: "open"
};

function pythonEditorCatalog(entries = []) {
  const groups = new Map();
  const kinds = new Map();
  function add(fullName, kind) {
    if (kinds.has(fullName)) return;
    const parts = fullName.split(".");
    const name = parts.pop();
    const parent = parts.join(".");
    if (!groups.has(parent)) groups.set(parent, new Map());
    groups.get(parent).set(name, {name, kind, target: fullName});
    kinds.set(fullName, kind);
  }
  for (const {name, kind} of entries) add(name, kind === "callable" ? "function" : kind);
  for (const {target, kind} of editorBuiltins.values()) add(target, kind);
  for (const [path, methods] of Object.entries(editorCommonMembers)) {
    for (const method of methods.split(" ")) add(path + "." + method, "method");
  }
  for (const [path, functions] of Object.entries(editorCommonFunctions)) {
    for (const fn of functions.split(" ")) add(path + "." + fn, "function");
  }
  for (const name of ["pathlib.Path", "pandas.Series", "pandas.DataFrame", "io.StringIO", "io.BytesIO", "csv.DictReader", "csv.DictWriter", "numpy.ndarray"]) add(name, "class");
  for (const name of ["math.pi", "math.e", "numpy.nan", "numpy.inf", "numpy.ndarray.shape", "numpy.ndarray.dtype", "numpy.ndarray.ndim",
    "numpy.ndarray.size", "numpy.ndarray.T", "pandas.DataFrame.columns", "pandas.DataFrame.shape", "pathlib.Path.name", "pathlib.Path.parent", "pathlib.Path.suffix"]) add(name, "attribute");
  // An indexed child such as numpy.linalg.solve gives numpy.linalg a place in the list.
  for (const path of [...groups.keys(), "matplotlib", "pathlib", "sys", "contextlib", "datetime", "scipy", "sympy", "imageio", "netCDF4"]) {
    for (let current = path; current && !kinds.has(current); current = current.split(".").slice(0, -1).join(".")) add(current, "module");
  }
  return {groups, kinds};
}

const editorArrayFunctions = new Set("array asarray arange copy empty eye full linspace ones reshape zeros".split(" ").map(name => "numpy." + name));

function editorChildren(node) {
  const result = [];
  for (let child = node.firstChild; child; child = child.nextSibling) result.push(child);
  return result;
}

function editorBinding(scope, name, position = Infinity) {
  for (let current = scope; current; current = current.parent) {
    const found = current.names.get(name)?.findLast(candidate => current.isFixture || candidate.position <= position);
    if (found) return found;
  }
  return editorBuiltins.get(name);
}

function editorMember(target, name, catalog) {
  if (typeof target === "string") return catalog.groups.get(target)?.get(name);
  return target?.get(name)?.at(-1);
}

function editorExpressionType(node, scope, source, catalog) {
  if (!node) return;
  switch (node.name) {
    case "String":
    case "FormatString": return "builtins.str";
    case "ArrayExpression":
    case "ArrayComprehensionExpression": return "builtins.list";
    case "TupleExpression": return "builtins.tuple";
    case "DictionaryExpression":
    case "DictionaryComprehensionExpression": return "builtins.dict";
    case "SetExpression":
    case "SetComprehensionExpression": return "builtins.set";
    case "ParenthesizedExpression": return editorExpressionType(node.firstChild?.nextSibling, scope, source, catalog);
    case "VariableName": return editorBinding(scope, source.slice(node.from, node.to), node.from)?.target;
    case "MemberExpression": {
      if (node.firstChild?.nextSibling?.name !== "." || node.lastChild?.name !== "PropertyName") return;
      const base = editorExpressionType(node.firstChild, scope, source, catalog);
      return editorMember(base, source.slice(node.lastChild.from, node.lastChild.to), catalog)?.target;
    }
    case "CallExpression": {
      const callee = editorExpressionType(node.firstChild, scope, source, catalog);
      if (typeof callee !== "string") return callee;
      if (editorArrayFunctions.has(callee)) return "numpy.ndarray";
      if (callee === "pandas.read_csv") return "pandas.DataFrame";
      if (catalog.kinds.get(callee) === "class") return callee;
      if (callee === "pathlib.Path.with_suffix" || callee === "pathlib.Path.with_name") return "pathlib.Path";
      if (callee === "numpy.ndarray.reshape" || callee === "numpy.ndarray.copy") return "numpy.ndarray";
      break;
    }
  }
}

function editorImportNames(node, source, catalog) {
  const children = editorChildren(node);
  const importIndex = children.findIndex(child => child.name === "import");
  if (importIndex === -1) return [];
  const text = child => source.slice(child.from, child.to);
  const from = children[0].name === "from" ? children.slice(1, importIndex).map(text).join("") : "";
  const imports = [];
  let parts = [];
  function record() {
    const as = parts.findIndex(child => child.name === "as");
    const path = (as < 0 ? parts : parts.slice(0, as)).map(text).join("");
    const alias = as < 0 ? undefined : parts[as + 1];
    if (!parts[0] || !path || (as >= 0 && !alias)) return;
    const target = from ? from + "." + path : alias ? path : path.split(".")[0];
    const kind = from ? catalog.kinds.get(target) ?? "imported" : "module";
    imports.push({name: alias ? text(alias) : path.split(".")[0], kind, target, position: (alias ?? parts.at(-1)).from});
  }
  for (const child of children.slice(importIndex + 1)) {
    if (child.name === ",") {
      record();
      parts = [];
    } else if (["VariableName", ".", "as"].includes(child.name)) {
      parts.push(child);
    }
  }
  record();
  return imports;
}

function indexPythonEditor(source, tree, catalog, fixture) {
  const root = {names: new Map(), from: 0, to: source.length, parent: fixture};
  const scopes = [root];
  const text = node => source.slice(node.from, node.to);
  function bind(names, entry) {
    if (!names.has(entry.name)) names.set(entry.name, []);
    names.get(entry.name).push(entry);
  }
  function define(scope, node, kind, target) {
    bind(scope.names, {name: text(node), position: node.from, kind, target});
  }
  function assignment(scope, node, target) {
    if (node.name === "VariableName") {
      define(scope, node, "variable", target);
    } else if (node.name === "MemberExpression" && node.firstChild?.name === "VariableName" && text(node.firstChild) === scope.self && node.lastChild?.name === "PropertyName") {
      const members = editorBinding(scope, scope.self, node.from)?.target;
      if (members instanceof Map) bind(members, {name: text(node.lastChild), kind: "attribute", target, position: node.lastChild.from});
    } else if (["TupleExpression", "ArrayExpression", "ParenthesizedExpression"].includes(node.name)) {
      for (const child of editorChildren(node)) assignment(scope, child);
    }
  }
  function visit(node, scope) {
    const children = editorChildren(node);
    if (node.name === "FunctionDefinition" || node.name === "ClassDefinition") {
      const name = node.getChild("VariableName");
      const body = node.getChild("Body");
      const isClass = node.name === "ClassDefinition";
      const parent = !isClass && scope.isClass ? scope.parent : scope;
      const newScope = {names: new Map(), parent, from: body?.from ?? node.to, to: node.to, isClass};
      if (name) define(scope, name, isClass ? "class" : scope.isClass ? "method" : "function", isClass ? newScope.names : undefined);
      if (body) {
        scopes.push(newScope);
        const args = node.getChild("ParamList");
        if (args) {
          let hasName = false;
          let first = true;
          for (const child of editorChildren(args)) {
            if (child.name === ",") hasName = false;
            if (child.name === "VariableName" && !hasName) {
              const self = first && scope.isClass ? scope.names : undefined;
              if (self) newScope.self = text(child);
              const annotation = child.nextSibling?.name === "TypeDef" ? child.nextSibling.lastChild : undefined;
              define(newScope, child, "parameter", self ?? editorExpressionType(annotation, scope, source, catalog));
              first = false;
              hasName = true;
            }
          }
        }
        visit(body, newScope);
      }
      return;
    }
    if (node.name === "ImportStatement") {
      for (const imported of editorImportNames(node, source, catalog)) bind(scope.names, imported);
    } else if (["AssignStatement", "UpdateStatement", "NamedExpression"].includes(node.name)) {
      const separator = children.findLastIndex(child => child.name === "AssignOp" || child.name === "UpdateOp" || child.name === ":=");
      if (separator !== -1) {
        const value = children[separator + 1];
        const annotation = node.getChild("TypeDef")?.lastChild;
        const target = editorExpressionType(value, scope, source, catalog) ?? editorExpressionType(annotation, scope, source, catalog);
        const firstSeparator = children.findIndex(child => child.name === "AssignOp");
        const tuple = firstSeparator > 0 && children.slice(0, firstSeparator).some(child => child.name === ",");
        const parts = children.slice(0, separator);
        const call = value?.name === "CallExpression" ? editorExpressionType(value.firstChild, scope, source, catalog) : undefined;
        const noArguments = value?.getChild("ArgList")?.firstChild?.nextSibling?.name === ")";
        if (call === "matplotlib.pyplot.subplots" && noArguments && parts.length === 3 && parts[1].name === ",") {
          assignment(scope, parts[0], "matplotlib.figure.Figure");
          assignment(scope, parts[2], "matplotlib.axes.Axes");
        } else {
          for (const name of parts) assignment(scope, name, tuple ? undefined : target);
        }
      }
    } else if (node.name === "ForStatement") {
      const into = children.findIndex(child => child.name === "in");
      if (into >= 0) for (const name of children.slice(1, into)) assignment(scope, name);
    } else if (node.name === "WithStatement" || node.name === "TryStatement") {
      for (const [i, child] of children.entries()) {
        if (child.name === "as" && children[i + 1]?.name === "VariableName") {
          assignment(scope, children[i + 1], editorExpressionType(children[i - 1], scope, source, catalog));
        }
      }
    }
    for (const child of children) visit(child, scope);
  }
  visit(tree.topNode, root);
  return {root, scopes};
}

function pythonEditorHighlights(source, tree) {
  const ranges = [];
  const add = (from, to, kind) => { if (from < to) ranges.push({from, to, kind}); };
  function visit(node) {
    const {name, from, to} = node;
    if (["String", "Comment", "Number", "Boolean", "None", "Ellipsis"].includes(name)) {
      add(from, to, name.toLowerCase());
      return;
    }
    if (name === "FormatString") {
      let start = from;
      for (const child of editorChildren(node)) {
        if (child.name !== "FormatReplacement") continue;
        add(start, child.from, "string");
        visit(child);
        start = child.to;
      }
      add(start, to, "string");
      return;
    }
    const parent = node.parent;
    let kind;
    if (name === "VariableName" || name === "PropertyName") {
      const text = source.slice(from, to);
      if (name === "PropertyName") {
        kind = parent.parent?.name === "CallExpression" && parent.parent.firstChild?.from === parent.from ? "method" : "attribute";
      } else if (parent?.name === "ClassDefinition" || editorBuiltinClasses.includes(text)) {
        kind = "class";
      } else if (["FunctionDefinition", "CallExpression"].includes(parent?.name) || editorBuiltinFunctions.includes(text)) {
        kind = "function";
      }
    } else if (editorKeywords.has(name)) {
      kind = "keyword";
    } else if (name === "[" || name === "]") {
      kind = /^Array/.test(parent?.name ?? "") || parent?.name === "SequencePattern" ? "list" : "bracket";
    } else if (name === "(" || name === ")") {
      kind = ["TupleExpression", "SequencePattern"].includes(parent?.name) ? "tuple" : "bracket";
    } else if (name === ",") {
      if (parent?.name === "TupleExpression") kind = "tuple";
      else if (parent?.name === "ArrayExpression") kind = "list";
    } else if (name === "{" || name === "}") {
      kind = parent?.name === "FormatReplacement" ? "bracket" : "brace";
    } else if (name === "FormatSpec") {
      kind = "string";
    }
    if (kind) add(from, to, kind);
    else for (const child of editorChildren(node)) visit(child);
  }
  visit(tree.topNode);
  return ranges;
}

function pythonEditorSuggestions(source, tree, symbols, catalog, caret, manual = false) {
  const before = source.slice(0, caret);
  const prefix = before.match(/[_\p{ID_Start}][_\p{ID_Continue}]*$/u)?.[0] ?? "";
  const from = caret - prefix.length;
  const suffix = source.slice(caret).match(/^[_\p{ID_Continue}]*/u)[0];
  const to = caret + suffix.length;
  const afterDot = /\.[ \t]*$/.test(source.slice(0, from));
  if (!prefix && !afterDot && !manual) return {from, to, items: []};

  const path = [];
  for (let node = tree.resolveInner(caret, -1); node; node = node.parent) path.push(node);
  for (const {name} of path) {
    if (name === "FormatReplacement") break;
    if (["String", "FormatString", "Comment", "Number"].includes(name)) return {from, to, items: []};
  }
  const scope = symbols.scopes.findLast(item => item.from <= caret && caret <= item.to) ?? symbols.root;
  const candidates = new Map();
  const offer = candidate => {
    if (!candidates.has(candidate.name) && candidate.name.startsWith(prefix) && candidate.name !== prefix + suffix) {
      candidates.set(candidate.name, candidate);
    }
  };

  if (afterDot) {
    const member = path.find(node => node.name === "MemberExpression" &&
      node.firstChild?.nextSibling?.name === "." && node.firstChild.nextSibling.to <= from);
    const target = editorExpressionType(member?.firstChild, scope, source, catalog);
    const members = typeof target === "string" ? catalog.groups.get(target) : target;
    for (const entry of members?.values() ?? []) {
      offer(Array.isArray(entry) ? entry.at(-1) : entry);
    }
  } else {
    for (let current = scope; current; current = current.parent) {
      for (const records of current.names.values()) {
        const entry = records.findLast(candidate => current.isFixture || candidate.position < from);
        if (entry) offer(entry);
      }
    }
    for (const entry of catalog.groups.get("builtins").values()) offer(entry);
  }
  return {from, to, items: [...candidates.values()].slice(0, 12)};
}
