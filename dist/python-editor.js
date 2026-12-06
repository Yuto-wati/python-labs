const pythonIndentWidth = 4;

function pythonIndentBackspaceStart(source, caret, selectionEnd) {
  if (caret !== selectionEnd || caret === 0) return null;
  const lineStart = source.lastIndexOf("\n", caret - 1) + 1;
  if (caret === lineStart) return null;
  let column = 0;
  let previousStop = lineStart;
  for (let index = lineStart; index < caret; index++) {
    const char = source[index];
    if (char !== " " && char !== "\t") return null;
    column += char === "\t" ? pythonIndentWidth - column % pythonIndentWidth : 1;
    if (index + 1 < caret && column % pythonIndentWidth === 0) previousStop = index + 1;
  }
  return previousStop;
}

function insertPythonSymbol(input, token, pair) {
  const {selectionStart: start, selectionEnd: end} = input;
  const value = pair ? token[0] + input.value.slice(start, end) + token[1] : token;
  input.focus({preventScroll: true});
  input.setRangeText(value, start, end, "end");
  if (pair) input.setSelectionRange(start + 1, end + 1);
  input.dispatchEvent(new Event("input"));
}

function createPythonEditor(input, paint, suggestions, trigger) {
  const surface = input.parentElement;
  let catalog = pythonEditorCatalog();
  let fixtureSource = "";
  let fixtureTree;
  let fixtureScope;
  let source;
  let tree;
  let symbols;
  let composing = false;
  let current;
  let active = -1;

  function syncScroll() {
    const width = input.clientWidth;
    const height = input.clientHeight;
    if (width && height) {
      paint.style.width = width + "px";
      paint.style.height = height + "px";
    }
    paint.scrollTop = input.scrollTop;
    paint.scrollLeft = input.scrollLeft;
  }

  function redraw() {
    if (composing) return;
    const next = input.value;
    if (source === next) {
      syncScroll();
      return;
    }
    const fragment = document.createDocumentFragment();
    const parsed = pythonGrammar.parser.parse(next);
    let last = 0;
    for (const {from, to, kind} of pythonEditorHighlights(next, parsed)) {
      if (last < from) fragment.append(next.slice(last, from));
      const span = document.createElement("span");
      span.className = "py-" + kind;
      span.textContent = next.slice(from, to);
      fragment.append(span);
      last = to;
    }
    if (last < next.length) fragment.append(next.slice(last));
    if (next.endsWith("\n")) fragment.append("\u200b");
    paint.replaceChildren(fragment);
    source = next;
    tree = parsed;
    symbols = undefined;
    surface.classList.add("python-highlighted");
    syncScroll();
  }

  function closeSuggestions() {
    suggestions.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    current = undefined;
    active = -1;
    input.removeAttribute("aria-activedescendant");
  }

  function markSuggestion() {
    for (const [index, option] of [...suggestions.children].entries()) {
      option.setAttribute("aria-selected", String(index === active));
    }
    const option = suggestions.children[active];
    input.setAttribute("aria-activedescendant", option.id);
    option.scrollIntoView?.({block: "nearest", inline: "nearest"});
  }

  function insertCandidate(index) {
    const item = current?.items[index];
    if (!item || input.value !== source || input.selectionStart !== current.caret || input.selectionEnd !== current.caret) return;
    const {from, to} = current;
    const before = input.value;
    input.focus({preventScroll: true});
    input.setSelectionRange(from, to);
    closeSuggestions();
    // Native insertion is undoable in browsers that support it.
    try { document.execCommand?.("insertText", false, item.name); } catch {}
    if (input.value === before) input.setRangeText(item.name, from, to, "end");
    if (input.value !== source) input.dispatchEvent(new Event("input", {bubbles: true}));
    closeSuggestions();
  }

  function showSuggestions(manual = false) {
    if (composing || input.selectionStart !== input.selectionEnd) {
      closeSuggestions();
      return;
    }
    redraw();
    symbols ??= indexPythonEditor(source, tree, catalog, fixtureScope);
    const caret = input.selectionStart;
    const {items, from, to} = pythonEditorSuggestions(source, tree, symbols, catalog, caret, manual);
    if (!items.length) {
      closeSuggestions();
      return;
    }
    active = -1;
    input.removeAttribute("aria-activedescendant");
    current = {items, from, to, caret};
    const buttons = items.map(({name, kind}, index) => {
      const option = document.createElement("button");
      option.id = "code-suggestion-" + index;
      option.type = "button";
      option.tabIndex = -1;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      const label = document.createElement("code");
      label.textContent = name;
      const category = document.createElement("span");
      category.textContent = editorKinds[kind] ?? "名前";
      option.append(label, category);
      option.addEventListener("pointerdown", event => event.preventDefault());
      option.addEventListener("click", () => insertCandidate(index));
      return option;
    });
    suggestions.replaceChildren(...buttons);
    suggestions.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    suggestions.scrollLeft = 0;
  }

  function rebuildFixture() {
    if (!fixtureSource) {
      fixtureScope = undefined;
      return;
    }
    fixtureScope = indexPythonEditor(fixtureSource, fixtureTree, catalog).root;
    fixtureScope.isFixture = true;
  }

  function openSuggestions() {
    input.focus({preventScroll: true});
    showSuggestions(true);
  }

  input.addEventListener("input", event => {
    if (event.isComposing || composing) return;
    redraw();
    showSuggestions();
  });
  input.addEventListener("compositionstart", () => {
    composing = true;
    surface.classList.add("python-composing");
    closeSuggestions();
  });
  input.addEventListener("compositionend", () => {
    composing = false;
    surface.classList.remove("python-composing");
    redraw();
    showSuggestions();
  });
  input.addEventListener("scroll", syncScroll);
  input.addEventListener("blur", closeSuggestions);
  input.addEventListener("click", closeSuggestions);
  input.addEventListener("keyup", event => {
    if (["Home", "End", "ArrowLeft", "ArrowRight"].includes(event.key)) closeSuggestions();
  });
  input.addEventListener("keydown", event => {
    if (composing || event.isComposing || event.keyCode === 229) return;
    if (event.key === "Backspace" && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const start = pythonIndentBackspaceStart(input.value, input.selectionStart, input.selectionEnd);
      // Let the browser delete the selected indentation in one undoable edit.
      if (start !== null) input.setSelectionRange(start, input.selectionStart);
      return;
    }
    if (event.ctrlKey && (event.key === " " || event.code === "Space")) {
      event.preventDefault();
      openSuggestions();
      return;
    }
    if (!current || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeSuggestions();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const count = current.items.length;
      const next = event.key === "ArrowDown" ? active + 1 : active < 0 ? count - 1 : active - 1;
      active = (next + count) % count;
      markSuggestion();
    } else if (event.key === "Tab" || (event.key === "Enter" && active >= 0)) {
      event.preventDefault();
      insertCandidate(active < 0 ? 0 : active);
    }
  });
  input.addEventListener("beforeinput", event => {
    if (event.defaultPrevented || !event.cancelable || composing || event.isComposing ||
        event.inputType !== "deleteContentBackward") return;
    const start = pythonIndentBackspaceStart(input.value, input.selectionStart, input.selectionEnd);
    if (start === null) return;
    // Touch keyboards can send a deletion without a corresponding keydown.
    event.preventDefault();
    input.setRangeText("", start, input.selectionStart, "end");
    input.dispatchEvent(new InputEvent("input", {bubbles: true, inputType: "deleteContentBackward"}));
  });
  trigger.addEventListener("pointerdown", event => event.preventDefault());
  trigger.addEventListener("click", () => {
    if (current) closeSuggestions();
    else openSuggestions();
  });
  if (typeof ResizeObserver === "function") new ResizeObserver(syncScroll).observe(input);
  window.addEventListener("resize", syncScroll);

  return {
    reset(fixture = "") {
      closeSuggestions();
      if (composing) {
        composing = false;
        surface.classList.remove("python-composing");
      }
      if (fixture !== fixtureSource) {
        fixtureSource = fixture;
        fixtureTree = fixture ? pythonGrammar.parser.parse(fixture) : undefined;
        rebuildFixture();
      }
      symbols = undefined;
      redraw();
    },
    loadCatalog(entries) {
      catalog = pythonEditorCatalog(entries);
      rebuildFixture();
      symbols = undefined;
      if (document.activeElement === input && current) showSuggestions();
    },
    syncScroll
  };
}
