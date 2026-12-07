const publicMemberGuides = {
  contextlib: {
    AbstractContextManager: ["class AbstractContextManager の派生クラス", "with で使えるクラスを自分で作るときの土台です。with に入るときは既定で自分自身を渡します。出るときの処理 __exit__ は作る側で定義します。"],
    AbstractAsyncContextManager: ["class AbstractAsyncContextManager の派生クラス", "async with 用のクラスを作るときの土台です。入るときは既定で自分自身を渡し、出るときの処理 __aexit__ は作る側で定義します。"],
    ContextDecorator: ["class ContextDecorator の派生クラス", "例として、計測を始める処理と終える処理を1組にします。with timer: でも、関数の定義に @timer と書いて毎回の呼び出しを囲む形でも使えます。"],
    AsyncExitStack: ["async with contextlib.AsyncExitStack() as stack:", "async with が必要な処理もまとめて登録できます。出るときには、後から登録した終了処理から順に待ち合わせます。"],
    ExitStack: ["with contextlib.ExitStack() as stack:", "引数なしで、片付けを登録するための空の値を1個作ります。as stack でその値に stack という名前を付け、with の出口で登録分を逆順に実行します。"],
    contextmanager: ["@contextlib.contextmanager", "yield を1回だけ通る関数の定義の上に書きます。できた関数を呼んで with に渡すと、yield までが準備、yield の値が as に入り、その先が片付けになります。"],
    asynccontextmanager: ["@contextlib.asynccontextmanager", "yield を1回だけ通る async def の上に書きます。できた関数を呼んで async with に渡すと、待機を挟める準備と片付けを1組にできます。"],
    closing: ["with contextlib.closing(resource) as value:", "close() を持つ resource を渡します。中では value が resource を指し、with から出ると resource.close() が呼ばれます。"],
    aclosing: ["async with contextlib.aclosing(resource) as value:", "aclose() を待てる resource を渡します。たとえば非同期ジェネレーターを渡すと、途中で読み終えても出口で await resource.aclose() が実行されます。"],
    nullcontext: ["with contextlib.nullcontext(10) as n:", "指定した 10 をそのまま n に入れます。引数を省略すると n は None になります。準備や片付けの仕事はありません。"],
    suppress: ["with contextlib.suppress(FileNotFoundError):", "中で指定した種類のエラーが起きると、その行で中の処理をやめ、with の次の行へ進みます。指定した種類のエラーが起きなければ、通常どおりに進みます。"],
    redirect_stdout: ["with contextlib.redirect_stdout(stream):", "中で print('海') と書くと、通常の表示先の代わりに stream へ書きます。io.StringIO() を使えば、後で stream.getvalue() で文字列として読めます。出口で表示先が戻ります。"],
    redirect_stderr: ["with contextlib.redirect_stderr(stream):", "中で sys.stderr に送った警告などの文字を stream へ向けます。with が終わると、元のエラー出力先に戻ります。"],
    chdir: ["with contextlib.chdir('data'):", "この Python の作業フォルダを data に切り替えます。中では open('log.txt') が data 内を探し、出口で元の作業フォルダに戻ります。"]
  },
  "contextlib.ExitStack": {
    callback: ["stack.callback(items.append, '海')", "items が指すリストに '海' を追加する仕事を1件登録します。1番目には丸括弧を付けずに処理そのものを渡し、2番目以降にはその処理に後で渡す値を書きます。登録時は受け取った処理を返し、リストは出口で更新します。"],
    enter_context: ["file = stack.enter_context(io.StringIO('海'))", "with に渡せる値を1つ渡します。すぐに開始処理を行い、通常の with で as の名前が受け取る値を返します。この例では file に読み書き用の値が入り、出口で閉じます。"],
    push: ["stack.push(file)", "自分ですでに準備した file など、__exit__ を持つ値を渡すと、終了処理だけを登録し、file を返します。エラーの型・内容・発生場所の情報を受け取る3引数の関数も渡せます。登録した終了処理が真を返すと、処理中のエラーを扱い済みにできます。"],
    pop_all: ["other = stack.pop_all()", "引数はありません。登録した仕事を新しい ExitStack に全部移し、その値を返します。移した時点では仕事は実行されません。元の stack は空になり、other.close() などで移した仕事を実行できます。"],
    close: ["stack.close()", "引数はありません。登録した仕事を、最後の登録からその場で実行します。仕事を実行すると取り除かれ、呼び出し結果は None です。"]
  },
  "builtins.list": {
    append: ["items.append('海')", "受け取った値1個を右端に加えます。[] なら ['海'] になります。追加は items 自体に起き、戻り値は None です。"],
    extend: ["items.extend(['海', '湾'])", "受け取った並びから値を1個ずつ取り出し、右端に加えます。[] なら ['海', '湾'] になります。戻り値は None です。"],
    insert: ["items.insert(1, '海')", "位置の番号と追加する値を渡します。位置は左から0、1、2です。番号1なら2番目に '海' が入り、もともとそこにいた値以降は右へずれます。戻り値は None です。"],
    remove: ["items.remove('海')", "左から探して、'海' と等しい最初の値を1個だけ取り除きます。戻り値は None です。見つからなければ ValueError になります。"],
    pop: ["last = items.pop() または items.pop(0)", "指定した位置の値を取り除き、その値を返します。引数なしでは右端、0なら左端です。空のリストなど、位置が存在しない場合は IndexError です。"],
    clear: ["items.clear()", "全要素を取り除き、items を [] にします。引数はなく、戻り値は None です。"],
    index: ["i = items.index('海')", "左から探して、'海' と等しい最初の位置番号を返します。たとえば ['湾', '海', '海'] なら 1 です。見つからなければ ValueError です。"],
    count: ["n = items.count('海')", "'海' と等しい値が何個あるかを返します。たとえば ['湾', '海', '海'] なら 2、空のリストなら 0 です。"],
    sort: ["numbers.sort() または items.sort(key=len)", "元のリストを小さい順に並べ替えます。数なら [10, 2, 1] が [1, 2, 10] になります。key=len なら、要素を1個ずつ len に渡して得た長さで比べます。戻り値は None です。"],
    reverse: ["items.reverse()", "現在の順番を反転します。['海', '湾'] なら ['湾', '海'] になります。戻り値は None です。"],
    copy: ["copied = items.copy()", "要素を同じ順番で入れた新しいリストを返します。copied に append しても items に要素は増えません。中にリストなどを入れていた場合、その中の値は両方から同じものを指します。"]
  },
  json: {
    dumps: ["text = json.dumps({'depth': 10})", "辞書を JSON の文字列に変換します。この例で text に入るのは '{\"depth\": 10}' です。文字にした結果を渡したいときに使います。"],
    dump: ["json.dump({'depth': 10}, file)", "1番目に変換したい値、2番目に文字を書き込めるファイルなどを渡します。変換した JSON をその書き込み先へ送り、戻り値は None です。"],
    loads: ["data = json.loads('{\"depth\": 10}')", "受け取った JSON 文字列を読み、Python の値に戻します。この例では辞書が返り、data['depth'] で整数 10 を読めます。"],
    load: ["data = json.load(file)", "読み取り用に開いたファイルなどを渡します。そこから JSON を読み、Python の値に変換して返します。"],
    JSONDecoder: ["decoder = json.JSONDecoder()", "JSON から Python の値を作る道具です。decoder.decode('[10, 20]') と書くとリスト [10, 20] が返ります。"],
    JSONEncoder: ["encoder = json.JSONEncoder(ensure_ascii=False)", "Python の値から JSON の文字列を作る道具です。encoder.encode(['海']) なら、'海' が読める形の JSON 文字列を返します。"],
    JSONDecodeError: ["except json.JSONDecodeError as error:", "JSON として読めないときのエラーを受け取ります。たとえば json.loads('{') は閉じる記号がなく失敗し、error.lineno や error.colno で問題の位置を読めます。"]
  }
};

const exitStackExampleSteps = [
  ["items = []", "値が0個のリストを作り、items という名前を付けます。"],
  ["with ExitStack() as stack:", "引数なしで片付け用の値を作ります。with がその値の __enter__() を呼ぶと同じ値が返り、それが stack に入ります。"],
  ["stack.callback(items.append, '先に登録')", "1番目に items の末尾へ値を追加する処理、2番目に文字列 '先に登録' を渡します。stack は、終了時に items.append('先に登録') を行う仕事を覚えます。この行の後も items は [] です。"],
  ["stack.callback(items.append, '後に登録')", "同じリストへ '後に登録' を追加する仕事を、同じ stack へ足します。まだ追加処理は始まっていないので、items は [] のままです。"],
  ["with の外へ進む", "Python が stack の __exit__() を呼びます。まず後から登録した items.append('後に登録') が動き、items は ['後に登録'] になります。次に items.append('先に登録') が動き、['後に登録', '先に登録'] になります。"]
];

let lessonMemberRequest;
let memberSearchRequest;
let activeMemberSearchIndex;
const memberSearchMaps = new WeakMap();

function loadLessonMembers() {
  lessonMemberRequest ??= loadDictionaryJson("lesson-members.json?v=23").catch(error => {
    lessonMemberRequest = undefined;
    throw error;
  });
  return lessonMemberRequest;
}

function memberSearchMap(index) {
  if (!index) return {names: new Map(), children: new Map()};
  if (!memberSearchMaps.has(index)) {
    const names = new Map();
    const children = new Map();
    for (const entry of index.entries ?? []) {
      names.set(entry.name, entry);
      const separator = entry.name.lastIndexOf(".");
      if (separator < 0) continue;
      const owner = entry.name.slice(0, separator);
      if (!children.has(owner)) children.set(owner, []);
      children.get(owner).push(entry);
    }
    memberSearchMaps.set(index, {names, children});
  }
  return memberSearchMaps.get(index);
}

function findMemberEntry(name, names) {
  return names.get(name) ?? names.get(prerequisiteCanonicalName(name)) ??
    names.get(name.replace(/^matplotlib\.(axes\.Axes|figure\.Figure)\./g, match => "matplotlib.pyplot." + match.split(".").at(-2) + "."));
}

function memberName(name) {
  return name.replace(/^(?:builtins|local)\./, "");
}

function memberDirectoryLabel(owner) {
  return owner === "builtins.list" ? "list（リスト）" : memberName(owner);
}

function memberLink(entry) {
  const link = dictionaryElement("a", memberName(entry.name) + " の使い方・例題");
  link.href = "index.html?" + new URLSearchParams({lesson: "api-lesson", api: entry.name, kind: entry.kind});
  return link;
}

function describeMember([, receiver, owner, name, usage], entry) {
  const short = name.split(".").at(-1);
  const action = usage.replace(/^module-/, "");
  const type = owner.startsWith("builtins.") ? memberDirectoryLabel(owner) : memberName(owner);
  const mod = usage.startsWith("module-") || entry?.kind === "module";
  const selected = receiver + " の右にドットと " + short + " を書いて選びます。";
  if (usage === "import") {
    if (owner.startsWith(receiver + ".")) {
      return owner + " を読み込みます。まず " + receiver + " という名前が使えるようになります。" + owner + " までドットをつなぐと、読み込んだモジュールを選べます。";
    }
    return owner === receiver
      ? owner + " というモジュール（道具を集めたもの）を読み込み、" + receiver + " という名前で使えるようにします。中の機能を選ぶには、名前の後にドットと機能名を書きます。"
      : owner + " というモジュール（道具を集めたもの）を読み込みます。この例で使う名前は " + receiver + " です。その名前からドットをつなぐと、中の機能や値を選べます。";
  }
  if (usage === "from-import") {
    return owner + " から " + short + " を取り出し、このコードでは " + receiver + " という名前で使えるようにします。取り出した名前は、そのまま書いて使えます。";
  }
  if (usage === "star-import") {
    return owner + " が公開している名前をまとめて、このコードの中で使えるようにします。";
  }
  if (usage === "direct-call") {
    return receiver + " を丸括弧付きで呼びます。" + (entry?.kind === "class" || name.startsWith("local.")
      ? "この名前はクラス（値を作るための型）を指し、ここで新しい " + short + " の値を作ります。"
      : "丸括弧の中に書いた値が、この処理に渡ります。");
  }
  if (usage === "exit-stack-with") {
    return "with に入ると Python が __enter__() を呼び、同じ ExitStack の値が返ります。as があればその名前が値を指します。字下げが終わる位置で __exit__() が呼ばれ、最後に登録した仕事から順に実行されます。中でエラーが起きた場合も、抜けるときに片付けが始まります。";
  }
  if (usage === "definition") {
    return "このコードで作るクラス " + type + " の中のメソッドの定義です。括弧に、受け取る値の名前を並べます。先頭が self の場合、作った値から呼ぶとその値が自動で self に入ります。";
  }
  const left = type ? (mod ? receiver + " は " + type + " を指します。" :
    "左の " + receiver + " が指す対象は " + type + " です。") : "左の " + receiver + " で得られる値が、操作の対象です。";
  if (action === "call") return left + selected + "その直後の丸括弧で呼び、括弧の中の値を順に渡します。";
  if (action === "write") return left + selected + "この名前の場所に、= の右で計算した値を入れます。";
  if (action === "delete") return left + selected + "del により、この名前に結び付いた値を取り除きます。";
  const callable = ["method", "function", "class", "callable"].includes(entry?.kind) || name === "builtins.list.append";
  if (action === "pass") {
    return left + selected + (callable
      ? "直後に丸括弧がないので、処理そのものを外側の呼び出しに渡します。たとえば items.append なら、後で呼んだときに追加する先も items の指すリストに決まっています。"
      : "選んだ値を、外側の呼び出しの引数として渡します。");
  }
  return left + selected + (callable ? "丸括弧を付けずに、処理そのものを取り出します。" : "丸括弧を付けずに、その名前の値を読み取ります。");
}

function memberMeaning(name, owner, entry, index, usage) {
  const short = name.split(".").at(-1);
  if (usage === "import" || usage === "star-import") {
    return prerequisiteExplanation("library:" + name, index)?.[1] ?? prerequisiteExplanation("api:" + name, index)?.[1];
  }
  if (usage === "exit-stack-with" || usage === "definition" || name.startsWith("local.")) return;
  const authored = publicMemberGuides[owner]?.[short];
  if (Array.isArray(authored)) return authored[1];
  if (owner) return prerequisiteExplanation("api:" + (entry?.name ?? name), index)?.[1];
  if (short === "__name__") return prerequisiteNameAttribute[1];
  const kind = usage === "call" ? "method" : "attribute";
  const meaning = prerequisiteExplanation(kind + ":" + short, index)?.[1];
  if (meaning) return "同じ名前でも対象ごとに働きは変わります。この名前の代表的な働きは次のとおりです。 " + meaning;
}

function memberExampleRows(data, rows, index) {
  const {names} = memberSearchMap(index);
  return rows.map(([term, spot]) => {
    const row = data.terms[term];
    const [code, , owner, name, usage] = row;
    const entry = findMemberEntry(name, names);
    const label = dictionaryElement("div");
    label.append(dictionaryCode(code), dictionaryElement("small", spot % 10_000 + "行目", "dictionary-line"));
    const content = dictionaryElement("div");
    content.append(dictionaryElement("p", describeMember(row, entry)));
    const meaning = memberMeaning(name, owner, entry, index, usage);
    if (meaning) content.append(dictionaryElement("p", meaning));
    if (entry) content.append(memberLink(entry));
    return [label, content];
  });
}

function appendMemberDirectories(panel, owners, index, openOwner) {
  const {names, children} = memberSearchMap(index);
  const library = dictionaryDetails("名前ごとに、ほかの機能も一覧で見る");
  for (const [owner, definitions] of owners) {
    const curated = Object.hasOwn(publicMemberGuides, owner) ? publicMemberGuides[owner] : undefined;
    const local = owner.startsWith("local.");
    const alias = owner === "matplotlib.axes.Axes" || owner === "matplotlib.figure.Figure"
      ? "matplotlib.pyplot." + owner.split(".").at(-1) : owner;
    const registered = children.get(owner) ?? children.get(alias) ?? [];
    const entries = curated ? Object.entries(curated).map(([short, guide]) => [findMemberEntry(owner + "." + short, names), guide]) :
      registered.map(entry => [entry, undefined]);
    if (!entries.length && !definitions.size) continue;
    const title = curated ? "の公開機能" : local ? "で定義したメソッド" : "の辞書に収録した機能";
    const section = dictionaryDetails(memberDirectoryLabel(owner) + title + "（" + (entries.length || definitions.size) + "件）");
    if (curated && owner === "contextlib.ExitStack") section.append(dictionaryElement("p",
      "下の5件は、作った ExitStack にドットでつなげて呼べる公開メソッドです。with に入る・出るときには、Python が __enter__ と __exit__ を自動で使います。"));
    function populate() {
      if (!section.open) return;
      section.removeEventListener("toggle", populate);
      const rows = entries.map(([entry, guide]) => {
        const summary = dictionaryElement("div");
        const meaning = guide?.[1] ?? memberMeaning(entry.name, owner, entry, index);
        if (meaning) summary.append(dictionaryElement("p", meaning));
        if (entry) summary.append(memberLink(entry));
        const call = guide?.[0] ?? beginnerCallPattern(entry.name, entry.kind, index?.notes?.[entry.name]?.[2], index?.notes);
        return [dictionaryCode(call), summary];
      });
      for (const definition of definitions) {
        rows.push([dictionaryCode(definition), "左の書き方で作る処理です。def の後ろの名前をドットの右に書いて、必要な値を丸括弧に渡すと、字下げした中身が動きます。"]);
      }
      section.append(dictionaryTable(["書き方", "働き・実行結果"], rows, "member-table"));
    }
    if (owner === openOwner) {
      library.open = true;
      section.open = true;
      populate();
    } else {
      section.addEventListener("toggle", populate);
    }
    library.append(section);
  }
  if (library.children.length > 1) panel.append(library);
}

function renderMemberInventory(panel, data, rows, index, name, exampleType) {
  const owners = new Map();
  const {names, children} = memberSearchMap(index);
  const remember = owner => {
    if (owner && !owners.has(owner)) owners.set(owner, new Set());
  };
  if (name) {
    remember(name);
    const parent = name.slice(0, name.lastIndexOf("."));
    if (parent !== "builtins") remember(parent);
  }
  for (const [term] of rows) {
    const [code, , owner, target, usage] = data.terms[term];
    remember(owner);
    const entry = findMemberEntry(target, names);
    if (["class", "module"].includes(entry?.kind) || children.has(target) || Object.hasOwn(publicMemberGuides, target)) remember(target);
    if (usage === "definition") owners.get(owner).add(code);
  }
  if (exampleType === "ExitStack") {
    panel.append(dictionaryTable(["どの名前か", "何を指すか"], [
      ["contextlib", "Pythonに付いてくるモジュールです。with の始まりと終わりで使う道具をまとめています。"],
      ["ExitStack と stack", "ExitStack は contextlib に入っている、片付けの管理役を作るクラスです。ExitStack() で1個作り、その値をこのコードでは stack と呼びます。callback は stack が持つメソッド（その値のために用意された処理）です。"],
      ["items と items.append", "items は別に作ったリストです。items.append と書くだけで、このリストの末尾に1個追加する処理を取り出せます。items.append('海') と括弧まで書くとその場で追加し、戻り値は None です。"]
    ], "member-table"));
  }
  const example = rows.filter(([, spot]) => spot < 10_000);
  if (example.length) {
    panel.append(dictionaryElement("h4", "このコードで使う道具"), dictionaryTable(
      ["コードの書き方", "何を対象に、どう使うか"], memberExampleRows(data, example, index), "member-table"));
  }
  for (const [mode, title] of [[1, "練習用コードで新しく出る機能"], [2, "解答例で新しく出る機能"]]) {
    const added = rows.filter(([, spot]) => Math.floor(spot / 10_000) === mode);
    if (!added.length) continue;
    const details = dictionaryDetails(title + "（" + added.length + "件）");
    details.addEventListener("toggle", function populate() {
      if (!details.open) return;
      details.removeEventListener("toggle", populate);
      details.append(dictionaryTable(["コードの書き方", "何を対象に、どう使うか"],
        memberExampleRows(data, added, index), "member-table"));
    });
    panel.append(details);
  }
  if (exampleType === "ExitStack") {
    panel.append(dictionaryElement("h4", "値の変化を順に追う"),
      dictionaryTerms(exitStackExampleSteps, ["書き方", "この時点の処理と items の中身"]));
  }
  appendMemberDirectories(panel, owners, index, exampleType === "ExitStack" ? "contextlib.ExitStack" : undefined);
}

function appendTypeExampleInventory(parent, type) {
  const panel = dictionaryElement("section", undefined, "member-inventory");
  parent.append(panel);
  const search = activeMemberSearchIndex ?? (memberSearchRequest ??= loadLessonIndex());
  Promise.all([loadLessonMembers(), search]).then(([data, index]) => {
    renderMemberInventory(panel, data, data.examples[type] ?? [], index, undefined, type);
  }).catch(() => {
    panel.append(dictionaryElement("p", "機能の一覧を読み込めませんでした。"));
  });
}
