const foundationReview = [0, 1, 2, "kinaco-trace", "kinaco-debug"];
const languageAndFiles = ["reference-0", "reference-1", "reference-2", 19, "reference-3", "reference-4", "reference-5"];
const arrayCourseOrder = ["fundamentals-indexing", 4, "reference-6", "analysis-axis-reduction"];
const plotsAndOutput = ["reference-7", 12, "reference-8", "reference-9", 16, "reference-10"];
const scientificPractice = [6, 7, 8, 9, 10, 20, 11, "analysis-adjacent-difference", "analysis-column-broadcast", 13, 14, 15, 17, 18];
const analysisPreparation = ["kinaco-stamps", "kinaco-shape", "kinaco-binary", "kinaco-grid", "kinaco-mask",
  "kinaco-gradient", "kinaco-mouth", "kinaco-paired", "kinaco-color", "kinaco-frame", "kinaco-persist",
  "kinaco-gif", "kinaco-stream", "kinaco-project-rehearsal"];
const courseLibraries = ["builtins", "pathlib", "json", "csv", "contextlib", "copy", "sys", "os", "re", "math", "warnings",
  "tomllib", "importlib", "argparse", "tempfile", "bisect", "types", "dataclasses", "uuid", "numbers", "collections", "datetime", "numpy", "matplotlib", "imageio", "PIL", "f90nml", "kinaco", "plume"];
const foundationOrder = ["execution", "comment", "names", "name-rules", "reserved-words", "name-style",
  "error-last-line", "error-name", "objects", "print-several", "print-sep-end", "print-end",
  "numbers", "rebind-name", "del-name", "add-values",
  "subtract-values", "negative-number", "multiply-values", "true-division", "floor-division", "remainder",
  "power", "precedence", "augmented-assign", "subtract-update", "multiply-update", "divide-update",
  "int-float-mix", "int-truncate", "round-value", "sci-notation", "abs-min-max", "min-values", "max-values",
  "number-to-text", "join-text-plus", "error-type",
  "strings", "quote-kinds", "triple-quote", "str-concat-repeat", "list-item", "continue-line", "sequences", "error-index-key", "compare-values", "conditions",
  "indent-rule", "error-indent", "error-syntax", "checkpoint-basics", "else-branch", "equal-values", "float-error", "float-tolerance", "zero-division", "checkpoint-numbers",
  "compare-less", "compare-at-most", "compare-greater", "not-equal", "compare-operators", "compare-strings",
  "bool-and", "compare-chain", "bool-or", "bool-not", "short-circuit", "bool-precedence",
  "elif", "elif-order", "nested-if", "truthiness", "or-default", "iteration", "loop-total",
  "range-stop", "range-start-step", "range-descending", "while-loop", "while-update", "break-loop",
  "continue-loop", "loop-else", "while-else", "nested-loop", "count-pattern", "loop-name-after",
  "append-item", "list-set-item", "list-insert", "list-pop", "list-extend", "list-builtins", "str-len", "escape", "escape-tab", "escape-backslash", "str-repr", "raw-string",
  "str-strip", "str-lstrip", "str-rstrip", "range-index", "list-sum",
  "list-extremes", "nested-list", "list-repeat", "references", "nested-list-pitfall", "mapping", "error-key", "dict-store", "dict-membership", "truthy-collections", "in-sequence", "in-text",
  "list-remove", "list-count", "list-index-count", "del-item", "del-slice", "any-all", "all-values",
  "dict-key-loop", "test-none", "is-or-equal", "dict-key-error", "dict-get", "dict-pop-del", "dict-delete",
  "dict-pop-default", "dict-update", "dict-union", "dict-nested", "match-case", "match-default", "checkpoint-conditions", "functions", "return-value", "return-none", "early-return", "positional-arguments",
  "local-names", "keyword-arguments", "function-call", "mutable-default", "scope-read", "scope-assign",
  "global-statement", "function-value", "nested-function", "nonlocal-statement", "lambda", "docstring",
  "type-hints", "type-hint-list", "type-hint-union", "decorator-read", "class-instances", "read-attribute", "self-target",
  "classes", "attributes", "methods", "class-attribute", "class-attribute-shadow", "class-shared-list",
  "method-calls-method", "attribute-error", "hasattr-check", "dunder-str", "dunder-repr",
  "inheritance", "override-method", "super-call", "isinstance", "dunder-eq", "property",
  "dunder-len", "dunder-len-getitem", "digit-text", "integer-text", "error-value", "str-convert", "list-comprehension", "filter-comprehension", "loop-build-list", "loop-mutation-pitfall",
  "comprehensions", "split-label", "str-split-more", "split-empty-field", "str-join",
  "last-item", "index-error", "slice-step", "slice-reverse",
  "str-index", "str-slice", "str-immutable", "str-replace", "str-starts-ends", "str-endswith", "str-find", "str-index-method", "str-lower",
  "tuple-make", "tuple-single", "tuple-immutable", "tuple-or-list", "unpack-assign", "swap-values", "star-unpack",
  "return-several", "args-star", "kwargs-star", "call-unpack", "call-unpack-keywords", "keyword-only", "positional-only", "recursion",
  "classmethod-basic", "staticmethod-basic",
  "dict-key-types", "dict-items", "dict-values", "dict-group", "comprehension-nested",
  "enumerate-loop", "enumerate-start", "zip-loop", "checkpoint-loops", "iterator-start", "iterator-next", "generator-yield", "dunder-iter", "generator-expression", "running-max", "sort-numbers",
  "set-make", "set-ops", "set-union", "set-difference", "set-membership", "set-comprehension",
  "mutable-immutable", "mutable-update", "shallow-copy", "argument-mutation", "checkpoint-functions", "assert-result", "sorting", "lambda-key", "module-basics", "expression-rules", "private-convention",
  "exceptions", "except-as", "raise-error", "finally-block", "except-several", "except-tuple", "try-else", "exception-propagation",
  "reraise", "raise-from", "custom-exception", "broad-except-pitfall", "with-protocol", "with-exit", "from-import", "import-as", "from-import-as", "dataclass-basic", "dataclass-frozen", "checkpoint-classes", "text-template", "fstring-decimals", "fstring-align", "fstring-width", "fstring-group", "fstring-debug", "checkpoint-strings", "imports", "api-map", "deep-copy",
  "write-text-file", "read-text-file", "files", "open-read-mode", "open-modes", "open-append-mode",
  "read-lines", "write-newline", "file-encoding", "own-module", "module-name", "main-guard", "list-sort-method", "sort-reverse-key", "sort-key", "checkpoint-collections",
  "truthy-pitfall", "choose-value", "comprehension-ifelse", "checkpoint-mapping", "contexts", "exit-stack", "checkpoint-errors-files", "ascii-text",
  "next-default", "walrus", "assert-message", "ellipsis-pass", "with-several", "yield-from",
  "bytes-literal", "bytes-encode", "encode-decode", "percent-format", "format-method-read", "if-name-after", "notebook-constants",
  "coroutine-create", "async-run", "async-await-read", "async-yield", "async-for",
  "type-hints-more", "type-hint-callable", "type-hint-typealias", "type-hint-tuple",
  ...researchToolLessons.map(({id}) => id)];
const stageOrders = {3: languageAndFiles, 6: arrayCourseOrder, 8: plotsAndOutput, 9: scientificPractice};

function baseLessonStage(lesson) {
  const {id, group} = lesson;
  if (id === "fundamentals-indexing") return 6;
  if (id === "fundamentals-project") return 1;
  if (typeof id === "string" && id.startsWith("fundamentals-")) return 0;
  if (foundationReview.includes(id)) return 2;
  if (languageAndFiles.includes(id) || /^(?:Python組み込みと文字列|Path・JSON・CSV)$/.test(group)) return 3;
  if (id === 3) return 4;
  if (arrayCourseOrder.includes(id) || /^NumPyの/.test(group)) return 6;
  if (id === 5 || group === "Matplotlibと描画") return 7;
  if (plotsAndOutput.includes(id) || group === "GIFと実験設定") return 8;
  if (scientificPractice.includes(id)) return 9;
  if (analysisPreparation.includes(id) || group === "ノートブックで定義した関数" || id === "reference-11") return 10;
  if (frResearchOrder.includes(id)) return 11;
  return 12;
}

function includeResearchPreparation(study, api) {
  const entries = new Map(api.map(entry => [entry.name, entry]));
  const moved = new Set();
  function gather(name, additions) {
    const entry = entries.get(name);
    if (!entry || moved.has(name)) return;
    const parent = entries.get(name.slice(0, name.lastIndexOf(".")));
    if (parent && ["class", "module", "attribute"].includes(parent.kind)) gather(parent.name, additions);
    moved.add(name);
    additions.push(entry);
  }
  const grid = [];
  const research = [];
  gather("f90nml.read", grid);
  for (const name of Object.keys(frAddedPracticeEntries)) {
    if (name === "contourpy.contour_generator") gather("matplotlib.pyplot.contour", research);
    gather(name, research);
  }
  return [
    ...study.flatMap(lesson => {
      if (lesson.id === "kinaco-grid") return [lesson, ...grid];
      if (lesson.id === "kinaco-fr-step-path-priority") return [...research, lesson];
      return [lesson];
    }),
    ...api.filter(entry => !moved.has(entry.name))
  ];
}

function buildLessonCourse(courseLessons, apiEntries = []) {
  const study = courseLessons.filter(lesson => !lesson.processing)
    .sort((left, right) => {
      const stage = baseLessonStage(left);
      const difference = stage - baseLessonStage(right);
      if (difference) return difference;
      if (stage === 0) return foundationOrder.indexOf(String(left.id).slice(13)) -
        foundationOrder.indexOf(String(right.id).slice(13));
      if (stage === 11) return frResearchOrder.indexOf(left.id) - frResearchOrder.indexOf(right.id);
      const order = stageOrders[stage];
      if (!order) return 0;
      const position = lesson => order.includes(lesson.id) ? order.indexOf(lesson.id) : order.length;
      return position(left) - position(right);
    });
  const processing = courseLessons.filter(lesson => lesson.processing)
    .sort((left, right) => Number(Boolean(left.training?.project)) - Number(Boolean(right.training?.project)));
  const api = [...apiEntries].sort((left, right) => {
    const leftLibrary = courseLibraries.indexOf(left.name.split(".")[0]);
    const rightLibrary = courseLibraries.indexOf(right.name.split(".")[0]);
    if (leftLibrary !== rightLibrary) return leftLibrary - rightLibrary;
    // A library, a module and a class precede their own members.
    return left.name.toLowerCase().localeCompare(right.name.toLowerCase(), "en", {numeric: true}) || left.name.localeCompare(right.name, "en");
  });
  return {study: includeResearchPreparation(study, api), processing};
}
