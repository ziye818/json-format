(() => {
  "use strict";

  const SAMPLE = {
    mission: "JSON//LAB",
    status: "online",
    version: "1.0.0",
    features: ["format", "validate", "minify", "visualize"],
    telemetry: {
      latency_ms: 12,
      secure: true,
      region: "ap-east-1",
      uptime: "99.99%"
    },
    operators: [
      { id: "OP-01", callsign: "Nova", active: true, clearance: 5 },
      { id: "OP-02", callsign: "Cipher", active: false, clearance: 3 }
    ],
    meta: null
  };

  const LANG_KEY = "jsonlab.lang";

  const I18N = {
    zh: {
      "doc.title": "JSON//LAB — 在线 JSON 格式化工作台",
      "doc.description": "JSON//LAB — 一个具有科技感的在线 JSON 格式化、校验与结构可视化工作台。所有数据仅在浏览器本地处理。",
      "brand.home": "JSON LAB 首页",
      "header.shortcuts": "查看快捷键",
      "hero.title": "把混乱的数据，<br><span class=\"gradient-text\">整理成秩序。</span>",
      "hero.desc": "一个为开发者打造的 JSON 工作台。<br>格式化、压缩、校验与结构预览，全部在浏览器本地完成。",
      "hero.metricsLabel": "产品特性",
      "workbench.label": "JSON 工作台",
      "file.nameLabel": "文件名",
      "indent.label": "缩进大小",
      "action.format": "格式化",
      "action.minify": "压缩",
      "action.validate": "校验",
      "action.copy": "复制",
      "action.download": "下载",
      "action.clear": "清空",
      "action.import": "导入",
      "action.copyTitle": "复制结果",
      "action.downloadTitle": "下载 JSON",
      "action.clearTitle": "清空工作区",
      "input.label": "JSON 输入",
      "input.areaLabel": "JSON 输入区域",
      "input.placeholder": "<span class=\"prompt\">&gt;</span> 在此粘贴或输入 JSON ...",
      "input.drop": "松开以导入 JSON 文件",
      "validity.title": "实时语法状态",
      "input.importTitle": "导入 JSON 文件",
      "output.label": "JSON 输出",
      "output.viewLabel": "输出视图",
      "output.copyTitle": "复制结果",
      "tree.expand": "全部展开",
      "tree.collapse": "全部收起",
      "tree.array": "数组 · {count}",
      "tree.object": "对象 · {count}",
      "tree.arrayPreview": "[ {count} 项 ]",
      "tree.objectPreview": "{ {count} 个键 }",
      "tree.emptyArray": "[ 空数组 ]",
      "tree.emptyObject": "{ 空对象 }",
      "tree.noData": "// 暂无结构化数据",
      "empty.title": "等待结构化数据",
      "empty.text": "粘贴 JSON 后点击「格式化」<br>或载入一段示例数据开始探索。",
      "empty.sample": "载入示例",
      "error.title": "JSON 解析失败",
      "error.close": "关闭错误提示",
      "error.end": "输入意外结束：JSON 不完整，请检查括号、方括号或引号是否闭合。",
      "error.expected": "语法错误：缺少必需的逗号、冒号或闭合符号。",
      "error.token": "语法错误：存在无效字符或多余的符号。",
      "error.location": "第 {line} 行 · 第 {col} 列",
      "meta.input": "{chars} 字符 · {size}",
      "meta.inputTitle": "{lines} 行 · {bytes} 字节",
      "cursor": "行 {line}, 列 {col}",
      "meta.waiting": "等待输出",
      "meta.output": "{lines} 行 · {size}",
      "meta.stats": "{nodes} 个节点 · 深度 {depth}",
      "meta.statsZero": "0 个节点 · 深度 0",
      "status.ready": "READY // 等待输入",
      "status.analyzing": "ANALYZING INPUT...",
      "status.formatOk": "FORMAT OK // {ms}MS // {size}",
      "status.minifyOk": "MINIFY OK // {ms}MS // {size}",
      "status.parseError": "PARSE ERROR // LINE {line}, COL {col}",
      "status.valid": "VALID JSON // {nodes} NODES // DEPTH {depth}",
      "status.validReady": "VALID JSON // {nodes} NODES // READY TO FORMAT",
      "status.invalid": "INVALID JSON // LINE {line}, COL {col}",
      "status.sample": "SAMPLE LOADED // READY TO EXPLORE",
      "status.file": "FILE LOADED // {name}",
      "status.stale": "STALE · 按 Ctrl+Enter 更新",
      "toast.needInput": "请先输入或粘贴 JSON 内容",
      "toast.parseFailed": "解析失败 · 第 {line} 行，第 {col} 列",
      "toast.formatDone": "格式化完成 · {nodes} 个节点",
      "toast.minifyDone": "压缩完成 · {nodes} 个节点",
      "toast.nothingToValidate": "当前没有可校验的内容",
      "toast.valid": "JSON 有效 · {nodes} 个节点 · 深度 {depth}",
      "toast.nothingToCopy": "暂无可复制的输出结果",
      "toast.copied": "已复制 · {size}",
      "toast.copiedFallback": "结果已复制到剪贴板",
      "toast.copyFailed": "复制失败，请手动选择输出内容",
      "toast.nothingToDownload": "暂无可下载的输出结果",
      "toast.downloaded": "已下载 {name}",
      "toast.emptyAlready": "工作区已经是空的",
      "toast.cleared": "工作区已清空",
      "toast.sampleLoaded": "示例数据已载入",
      "toast.fileTooLarge": "文件超过 5 MB，请使用更小的 JSON 文件",
      "toast.imported": "已导入 {name}",
      "toast.importedInvalid": "已导入 {name} · 存在语法错误",
      "toast.readFailed": "文件读取失败",
      "toast.sortOn": "已启用键名排序",
      "toast.sortOff": "已恢复原始键序",
      "toast.langChanged": "已切换为中文",
      "statusbar.format": "格式化",
      "statusbar.minify": "压缩",
      "statusbar.help": "所有快捷键",
      "capabilities.label": "核心能力",
      "cap.local": "所有解析与格式化均在浏览器本地完成。你的数据不会上传到任何服务器，也不会离开当前标签页。",
      "cap.structure": "在格式化文本与树状结构之间一键切换，逐层展开嵌套对象，快速定位深层字段与异常值。",
      "cap.friction": "实时语法校验、精确到行列的错误定位、拖拽导入与快捷键操作，让数据处理保持高速。",
      "dialog.title": "键盘快捷键",
      "dialog.close": "关闭快捷键面板",
      "dialog.format": "格式化 JSON",
      "dialog.minify": "压缩 JSON",
      "dialog.open": "打开本地文件",
      "dialog.clear": "清空工作区",
      "dialog.indent": "缩进 / 代码编辑",
      "dialog.mac": "MAC 用户可将 Ctrl 替换为 ⌘",
      "lang.label": "切换语言"
    },
    en: {
      "doc.title": "JSON//LAB — Online JSON Formatter & Validator",
      "doc.description": "JSON//LAB — a tech-styled online JSON formatter, validator and structure visualizer. All data is processed locally in your browser.",
      "brand.home": "JSON LAB home",
      "header.shortcuts": "View shortcuts",
      "hero.title": "From messy data,<br><span class=\"gradient-text\">to clear order.</span>",
      "hero.desc": "A JSON workbench built for developers.<br>Format, minify, validate and visualize — all locally in your browser.",
      "hero.metricsLabel": "Product highlights",
      "workbench.label": "JSON workbench",
      "file.nameLabel": "File name",
      "indent.label": "Indent size",
      "action.format": "Format",
      "action.minify": "Minify",
      "action.validate": "Validate",
      "action.copy": "Copy",
      "action.download": "Download",
      "action.clear": "Clear",
      "action.import": "Import",
      "action.copyTitle": "Copy result",
      "action.downloadTitle": "Download JSON",
      "action.clearTitle": "Clear workspace",
      "input.label": "JSON input",
      "input.areaLabel": "JSON input area",
      "input.placeholder": "<span class=\"prompt\">&gt;</span> Paste or type JSON here ...",
      "input.drop": "Drop to import a JSON file",
      "validity.title": "Live syntax status",
      "input.importTitle": "Import JSON file",
      "output.label": "JSON output",
      "output.viewLabel": "Output view",
      "output.copyTitle": "Copy result",
      "tree.expand": "Expand all",
      "tree.collapse": "Collapse all",
      "tree.array": "ARRAY · {count}",
      "tree.object": "OBJECT · {count}",
      "tree.arrayPreview": "[ {count} items ]",
      "tree.objectPreview": "{ {count} keys }",
      "tree.emptyArray": "[ empty array ]",
      "tree.emptyObject": "{ empty object }",
      "tree.noData": "// no structured data available",
      "empty.title": "Waiting for structured data",
      "empty.text": "Paste JSON and click “Format”<br>or load a sample to start exploring.",
      "empty.sample": "Load sample",
      "error.title": "JSON parse failed",
      "error.close": "Dismiss error",
      "error.end": "Unexpected end of input: the JSON is incomplete. Check brackets, braces and quotes.",
      "error.expected": "Syntax error: a required comma, colon or closing symbol is missing.",
      "error.token": "Syntax error: invalid character or extra symbol.",
      "error.location": "LINE {line} · COL {col}",
      "meta.input": "{chars} chars · {size}",
      "meta.inputTitle": "{lines} lines · {bytes} bytes",
      "cursor": "Ln {line}, Col {col}",
      "meta.waiting": "WAITING",
      "meta.output": "{lines} lines · {size}",
      "meta.stats": "{nodes} nodes · depth {depth}",
      "meta.statsZero": "0 nodes · depth 0",
      "status.ready": "READY // AWAITING INPUT",
      "status.analyzing": "ANALYZING INPUT...",
      "status.formatOk": "FORMAT OK // {ms}MS // {size}",
      "status.minifyOk": "MINIFY OK // {ms}MS // {size}",
      "status.parseError": "PARSE ERROR // LINE {line}, COL {col}",
      "status.valid": "VALID JSON // {nodes} NODES // DEPTH {depth}",
      "status.validReady": "VALID JSON // {nodes} NODES // READY TO FORMAT",
      "status.invalid": "INVALID JSON // LINE {line}, COL {col}",
      "status.sample": "SAMPLE LOADED // READY TO EXPLORE",
      "status.file": "FILE LOADED // {name}",
      "status.stale": "STALE · press Ctrl+Enter to refresh",
      "toast.needInput": "Enter or paste JSON first",
      "toast.parseFailed": "Parse failed · line {line}, col {col}",
      "toast.formatDone": "Formatted · {nodes} nodes",
      "toast.minifyDone": "Minified · {nodes} nodes",
      "toast.nothingToValidate": "Nothing to validate",
      "toast.valid": "Valid JSON · {nodes} nodes · depth {depth}",
      "toast.nothingToCopy": "Nothing to copy yet",
      "toast.copied": "Copied · {size}",
      "toast.copiedFallback": "Result copied to clipboard",
      "toast.copyFailed": "Copy failed — select the output manually",
      "toast.nothingToDownload": "Nothing to download yet",
      "toast.downloaded": "Downloaded {name}",
      "toast.emptyAlready": "Workspace is already empty",
      "toast.cleared": "Workspace cleared",
      "toast.sampleLoaded": "Sample data loaded",
      "toast.fileTooLarge": "File exceeds 5 MB — use a smaller JSON file",
      "toast.imported": "Imported {name}",
      "toast.importedInvalid": "Imported {name} · syntax error found",
      "toast.readFailed": "Failed to read file",
      "toast.sortOn": "Key sorting enabled",
      "toast.sortOff": "Original key order restored",
      "toast.langChanged": "Switched to English",
      "statusbar.format": "Format",
      "statusbar.minify": "Minify",
      "statusbar.help": "All shortcuts",
      "capabilities.label": "Core capabilities",
      "cap.local": "Everything is parsed and formatted locally in your browser. Your data is never uploaded to a server and never leaves this tab.",
      "cap.structure": "Switch between formatted text and a tree view, expand nested objects layer by layer, and pinpoint deep fields and anomalies fast.",
      "cap.friction": "Live syntax validation, precise line-and-column error locations, drag-and-drop import and keyboard shortcuts keep your workflow fast.",
      "dialog.title": "Keyboard shortcuts",
      "dialog.close": "Close shortcuts panel",
      "dialog.format": "Format JSON",
      "dialog.minify": "Minify JSON",
      "dialog.open": "Open local file",
      "dialog.clear": "Clear workspace",
      "dialog.indent": "Indent / edit code",
      "dialog.mac": "On Mac, use ⌘ instead of Ctrl",
      "lang.label": "Switch language"
    }
  };

  function detectLanguage() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (error) {
      /* storage unavailable */
    }
    const navigatorLang = String(navigator.language || "zh").toLowerCase();
    return navigatorLang.indexOf("zh") === 0 ? "zh" : "en";
  }

  let lang = detectLanguage();

  function t(key, vars) {
    const table = I18N[lang] || I18N.zh;
    let text = Object.prototype.hasOwnProperty.call(table, key) ? table[key] : I18N.zh[key];
    if (text === undefined) text = key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        text = text.split(`{${name}}`).join(String(vars[name]));
      });
    }
    return text;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const els = {
    workbench: $("#workbench"),
    fileName: $("#fileName"),
    indentSelect: $("#indentSelect"),
    sortKeys: $("#sortKeys"),
    formatBtn: $("#formatBtn"),
    minifyBtn: $("#minifyBtn"),
    validateBtn: $("#validateBtn"),
    copyBtn: $("#copyBtn"),
    downloadBtn: $("#downloadBtn"),
    clearBtn: $("#clearBtn"),
    inputPane: $("#inputPane"),
    inputEditor: $("#inputEditor"),
    inputHighlight: $("#inputHighlight"),
    inputLineNumbers: $("#inputLineNumbers"),
    inputPlaceholder: $("#inputPlaceholder"),
    inputSize: $("#inputSize"),
    cursorPosition: $("#cursorPosition"),
    validityBadge: $("#validityBadge"),
    validityText: $("#validityText"),
    openFileBtn: $("#openFileBtn"),
    fileInput: $("#fileInput"),
    dropOverlay: $("#dropOverlay"),
    outputPane: $("#outputPane"),
    outputShell: $(".output-shell"),
    outputModeTag: $("#outputModeTag"),
    outputLineNumbers: $("#outputLineNumbers"),
    outputHighlight: $("#outputHighlight"),
    outputMeta: $("#outputMeta"),
    outputStats: $("#outputStats"),
    prettyView: $("#prettyView"),
    treeView: $("#treeView"),
    treeRoot: $("#treeRoot"),
    expandTreeBtn: $("#expandTreeBtn"),
    collapseTreeBtn: $("#collapseTreeBtn"),
    outputEmpty: $("#outputEmpty"),
    loadSampleBtn: $("#loadSampleBtn"),
    outputCopyBtn: $("#outputCopyBtn"),
    viewTabs: $$(".view-tab"),
    errorPanel: $("#errorPanel"),
    errorMessage: $("#errorMessage"),
    errorLocation: $("#errorLocation"),
    errorClose: $("#errorClose"),
    statusLight: $("#statusLight"),
    statusText: $("#statusText"),
    footerHelp: $("#footerHelp"),
    shortcutsBtn: $("#shortcutsBtn"),
    langSwitch: $("#langSwitch"),
    langButtons: $$(".lang-btn"),
    shortcutsDialog: $("#shortcutsDialog"),
    closeShortcutsBtn: $("#closeShortcutsBtn"),
    toastStack: $("#toastStack")
  };

  const state = {
    parsed: undefined,
    hasValue: false,
    hasOutput: false,
    output: "",
    outputSource: "",
    minified: "",
    outputMode: "PRETTY",
    activeView: "pretty",
    indent: 2,
    sortKeys: false,
    liveResult: null,
    lastError: null,
    lastStats: null,
    status: { kind: null, key: "status.ready", params: null },
    treeDirty: true,
    dragDepth: 0,
    toastTimers: new Set()
  };

  const TOKEN_RE = /"(?:\\.|[^"\\])*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\b(?:true|false|null)\b|[{}[\],:]/g;

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => {
      switch (char) {
        case "&": return "&amp;";
        case "<": return "&lt;";
        case ">": return "&gt;";
        case "\"": return "&quot;";
        case "'": return "&#39;";
        default: return char;
      }
    });
  }

  function highlightJson(source) {
    if (!source) return "";
    if (source.length > 300000) return escapeHtml(source);

    let result = "";
    let lastIndex = 0;
    let match;

    TOKEN_RE.lastIndex = 0;
    while ((match = TOKEN_RE.exec(source)) !== null) {
      result += escapeHtml(source.slice(lastIndex, match.index));
      const token = match[0];
      let tokenClass = "tok-punctuation";

      if (token.charCodeAt(0) === 34) {
        const rest = source.slice(TOKEN_RE.lastIndex);
        tokenClass = /^\s*:/.test(rest) ? "tok-key" : "tok-string";
      } else if (/^-?\d/.test(token)) {
        tokenClass = "tok-number";
      } else if (token === "true" || token === "false") {
        tokenClass = "tok-boolean";
      } else if (token === "null") {
        tokenClass = "tok-null";
      }

      result += `<span class="${tokenClass}">${escapeHtml(token)}</span>`;
      lastIndex = TOKEN_RE.lastIndex;
    }

    result += escapeHtml(source.slice(lastIndex));
    return result;
  }

  function parseJson(source) {
    if (!source.trim()) {
      return { status: "empty" };
    }

    const started = performance.now();
    try {
      const value = JSON.parse(source);
      return {
        status: "valid",
        value,
        duration: performance.now() - started
      };
    } catch (error) {
      return {
        status: "invalid",
        error: normalizeError(error, source),
        duration: performance.now() - started
      };
    }
  }

  function locateJsonError(source) {
    let index = 0;
    const length = source.length;

    const fail = (at = index) => {
      throw { location: Math.max(0, Math.min(at, length)) };
    };

    const skipWhitespace = () => {
      while (index < length && /\s/.test(source[index])) index += 1;
    };

    const parseString = () => {
      index += 1;
      while (index < length) {
        const char = source[index];
        if (char === "\"") {
          index += 1;
          return;
        }
        if (char === "\\") {
          index += 2;
          continue;
        }
        if (char.charCodeAt(0) < 32) fail(index);
        index += 1;
      }
      fail(length);
    };

    const parseNumber = () => {
      const match = source.slice(index).match(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/);
      if (!match) fail(index);
      index += match[0].length;
    };

    const parseValue = () => {
      skipWhitespace();
      if (index >= length) fail(length);
      const char = source[index];

      if (char === "\"") {
        parseString();
        return;
      }
      if (char === "{") {
        parseObject();
        return;
      }
      if (char === "[") {
        parseArray();
        return;
      }
      if (char === "-" || (char >= "0" && char <= "9")) {
        parseNumber();
        return;
      }
      if (source.startsWith("true", index)) {
        index += 4;
        return;
      }
      if (source.startsWith("false", index)) {
        index += 5;
        return;
      }
      if (source.startsWith("null", index)) {
        index += 4;
        return;
      }
      fail(index);
    };

    const parseArray = () => {
      index += 1;
      skipWhitespace();
      if (source[index] === "]") {
        index += 1;
        return;
      }
      while (index < length) {
        parseValue();
        skipWhitespace();
        if (source[index] === ",") {
          index += 1;
          skipWhitespace();
          if (source[index] === "]") fail(index);
          continue;
        }
        if (source[index] === "]") {
          index += 1;
          return;
        }
        fail(index);
      }
      fail(length);
    };

    const parseObject = () => {
      index += 1;
      skipWhitespace();
      if (source[index] === "}") {
        index += 1;
        return;
      }
      while (index < length) {
        skipWhitespace();
        if (source[index] !== "\"") fail(index);
        parseString();
        skipWhitespace();
        if (source[index] !== ":") fail(index);
        index += 1;
        parseValue();
        skipWhitespace();
        if (source[index] === ",") {
          index += 1;
          skipWhitespace();
          if (source[index] === "}") fail(index);
          continue;
        }
        if (source[index] === "}") {
          index += 1;
          return;
        }
        fail(index);
      }
      fail(length);
    };

    try {
      parseValue();
      skipWhitespace();
      if (index < length) fail(index);
      return null;
    } catch (caught) {
      return typeof caught.location === "number" ? caught.location : index;
    }
  }

  function normalizeError(error, source) {
    const raw = String(error && error.message ? error.message : error);
    let position = null;
    let line = null;
    let column = null;

    const positionMatch = raw.match(/position\s+(\d+)/i);
    if (positionMatch) position = Number(positionMatch[1]);

    const lineMatch = raw.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lineMatch) {
      line = Number(lineMatch[1]);
      column = Number(lineMatch[2]);
    }

    const isUnexpectedEnd = /unexpected end|end of json input|unterminated/i.test(raw);
    if (position === null && isUnexpectedEnd) {
      position = source.length;
    }

    if (line === null && position === null) {
      const fallbackPosition = locateJsonError(source);
      if (fallbackPosition !== null) position = fallbackPosition;
    }

    if (line === null && position !== null) {
      const before = source.slice(0, Math.max(0, position));
      const lineStart = before.lastIndexOf("\n");
      line = before.split("\n").length;
      column = position - lineStart;
    }

    const message = raw
      .replace(/\s*\(line\s+\d+\s+column\s+\d+\)/i, "")
      .replace(/\s+in JSON at position\s+\d+.*$/i, "")
      .replace(/\s+at line\s+\d+\s+column\s+\d+.*$/i, "")
      .trim();

    let code = "raw";
    if (isUnexpectedEnd) {
      code = "end";
    } else if (/expected .* after .* in json/i.test(raw)) {
      code = "expected";
    } else if (/unexpected token/i.test(raw)) {
      code = "token";
    }

    return {
      code,
      message,
      raw,
      line: line || 1,
      column: column || 1,
      position
    };
  }

  function sortValue(value) {
    if (Array.isArray(value)) return value.map(sortValue);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value)
          .sort(([a], [b]) => a.localeCompare(b, "en"))
          .map(([key, child]) => [key, sortValue(child)])
      );
    }
    return value;
  }

  function analyze(value) {
    let nodes = 0;
    let objects = 0;
    let arrays = 0;
    let depth = 0;

    const walk = (node, level) => {
      nodes += 1;
      depth = Math.max(depth, level);

      if (Array.isArray(node)) {
        arrays += 1;
        node.forEach((child) => walk(child, level + 1));
      } else if (node && typeof node === "object") {
        objects += 1;
        Object.values(node).forEach((child) => walk(child, level + 1));
      }
    };

    if (value !== undefined) walk(value, 1);
    return { nodes, objects, arrays, depth };
  }

  function byteLength(value) {
    return new Blob([value]).size;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function lineCount(value) {
    return value ? value.split("\n").length : 1;
  }

  function buildLineNumbers(count, errorLine = 0) {
    let html = "";
    for (let i = 1; i <= count; i += 1) {
      const errorClass = i === errorLine ? " is-error" : "";
      html += `<span class="line-number${errorClass}">${i}</span>`;
    }
    return html;
  }

  function applyStatus() {
    const status = state.status;
    els.statusLight.classList.remove("is-ok", "is-error", "is-busy");
    if (status.kind) els.statusLight.classList.add(`is-${status.kind}`);
    els.statusText.textContent = status.key ? t(status.key, status.params) : "";
    els.statusText.style.color = status.kind === "error" ? "rgba(251,113,133,.85)" : status.kind === "ok" ? "rgba(94,234,212,.8)" : "";
  }

  function setStatus(kind, key, params = null) {
    state.status = { kind, key, params };
    applyStatus();
  }

  function setValidity(kind, label) {
    els.validityBadge.classList.remove("validity--idle", "validity--valid", "validity--invalid");
    els.validityBadge.classList.add(`validity--${kind}`);
    els.validityText.textContent = label;
  }

  function syncEditorScroll() {
    const editor = els.inputEditor;
    els.inputHighlight.scrollTop = editor.scrollTop;
    els.inputHighlight.scrollLeft = editor.scrollLeft;
    els.inputLineNumbers.style.transform = `translateY(${-editor.scrollTop}px)`;
  }

  function syncOutputScroll() {
    els.outputLineNumbers.style.transform = `translateY(${-els.outputHighlight.scrollTop}px)`;
  }

  function updateCursor() {
    const editor = els.inputEditor;
    const before = editor.value.slice(0, editor.selectionStart);
    const lines = before.split("\n");
    const line = lines.length;
    const column = lines[lines.length - 1].length + 1;
    els.cursorPosition.textContent = t("cursor", { line, col: column });
  }

  function updateInputMeta() {
    const value = els.inputEditor.value;
    const lines = lineCount(value);
    const bytes = byteLength(value);
    els.inputSize.textContent = t("meta.input", {
      chars: value.length.toLocaleString(lang === "zh" ? "zh-CN" : "en-US"),
      size: formatBytes(bytes)
    });
    els.inputSize.title = t("meta.inputTitle", { lines, bytes });
    els.inputPlaceholder.hidden = value.length > 0;
  }

  function updateInputGutter(errorLine = 0) {
    els.inputLineNumbers.innerHTML = buildLineNumbers(lineCount(els.inputEditor.value), errorLine);
    syncEditorScroll();
  }

  function resetEditorViewport() {
    els.inputEditor.setSelectionRange(0, 0);
    els.inputEditor.scrollTop = 0;
    els.inputEditor.scrollLeft = 0;
    syncEditorScroll();
    updateCursor();
  }

  function renderInput() {
    const value = els.inputEditor.value;
    els.inputHighlight.innerHTML = highlightJson(value);
    updateInputMeta();
    updateInputGutter(state.liveResult && state.liveResult.status === "invalid" ? state.liveResult.error.line : 0);
    updateCursor();
    syncEditorScroll();
  }

  function clearErrorPanel() {
    els.errorPanel.hidden = true;
    state.lastError = null;
  }

  function errorMessage(error) {
    if (!error) return "";
    if (error.code && I18N[lang] && I18N[lang][`error.${error.code}`]) {
      return t(`error.${error.code}`);
    }
    return error.message || error.raw || "";
  }

  function renderErrorPanel() {
    if (!state.lastError) {
      els.errorPanel.hidden = true;
      return;
    }
    els.errorMessage.textContent = errorMessage(state.lastError);
    els.errorLocation.textContent = t("error.location", {
      line: state.lastError.line,
      col: state.lastError.column
    });
    els.errorPanel.hidden = false;
  }

  function showError(error, options = {}) {
    state.lastError = error;
    renderErrorPanel();

    setValidity("invalid", "INVALID");
    setStatus("error", "status.parseError", { line: error.line, col: error.column });
    updateInputGutter(error.line);

    if (options.shake && els.inputPane) {
      els.inputPane.classList.remove("is-shaking");
      void els.inputPane.offsetWidth;
      els.inputPane.classList.add("is-shaking");
      window.setTimeout(() => els.inputPane.classList.remove("is-shaking"), 360);
    }

    if (options.toast !== false) {
      showToast(t("toast.parseFailed", { line: error.line, col: error.column }), "error");
    }
  }

  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    const icon = document.createElement("span");
    icon.className = "toast-icon";
    icon.setAttribute("aria-hidden", "true");

    const icons = {
      success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>',
      warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v5M12 17.2h.01"/></svg>',
      error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.2h.01"/></svg>',
      info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8h.01"/></svg>'
    };

    icon.innerHTML = icons[type] || icons.success;
    const label = document.createElement("span");
    label.textContent = message;
    toast.append(icon, label);
    els.toastStack.appendChild(toast);

    while (els.toastStack.children.length > 4) {
      els.toastStack.firstElementChild.remove();
    }

    const timer = window.setTimeout(() => {
      toast.classList.add("is-leaving");
      const removeTimer = window.setTimeout(() => toast.remove(), 260);
      state.toastTimers.add(removeTimer);
    }, 2600);

    state.toastTimers.add(timer);
  }

  function withMacShortcutLabels() {
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    if (!isMac) return;
    $$("kbd").forEach((key) => {
      if (key.textContent.trim() === "Ctrl") key.textContent = "⌘";
    });
  }

  function renderPrettyOutput(text) {
    els.outputHighlight.innerHTML = highlightJson(text);
    els.outputLineNumbers.innerHTML = buildLineNumbers(lineCount(text));
    els.outputHighlight.scrollTop = 0;
    els.outputHighlight.scrollLeft = 0;
    syncOutputScroll();
  }

  function clearOutput() {
    state.hasOutput = false;
    state.output = "";
    state.outputSource = "";
    state.minified = "";
    state.parsed = undefined;
    state.hasValue = false;
    state.treeDirty = true;
    els.outputHighlight.innerHTML = "";
    els.outputLineNumbers.innerHTML = buildLineNumbers(1);
    els.treeRoot.innerHTML = "";
    els.outputModeTag.textContent = "PRETTY";
    els.outputMeta.textContent = t("meta.waiting");
    els.outputStats.textContent = t("meta.statsZero");
    state.lastStats = null;
    els.outputEmpty.hidden = false;
    clearErrorPanel();
    switchView("pretty", false);
  }

  function formatOutput(value) {
    const indent = state.indent === "tab" ? "\t" : Number(state.indent);
    const pretty = JSON.stringify(value, null, indent);
    const minified = JSON.stringify(value);
    return { pretty, minified };
  }

  function formatJson(options = {}) {
    const minify = Boolean(options.minify);
    const notify = options.notify !== false;
    const source = els.inputEditor.value;

    if (!source.trim()) {
      clearOutput();
      setValidity("idle", "IDLE");
      setStatus(null, "status.ready");
      if (notify) showToast(t("toast.needInput"), "warning");
      els.inputEditor.focus();
      return false;
    }

    const result = parseJson(source);
    state.liveResult = result;

    if (result.status !== "valid") {
      showError(result.error, { toast: notify, shake: true });
      if (notify) els.outputPane.classList.add("is-flashing");
      if (notify) window.setTimeout(() => els.outputPane.classList.remove("is-flashing"), 600);
      return false;
    }

    let value = result.value;
    if (state.sortKeys) value = sortValue(value);

    const { pretty, minified } = formatOutput(value);
    const output = minify ? minified : pretty;
    const outputBytes = byteLength(output);
    const stats = analyze(value);

    state.parsed = value;
    state.hasValue = true;
    state.hasOutput = true;
    state.output = output;
    state.outputSource = source;
    state.minified = minified;
    state.outputMode = minify ? "MINIFIED" : "PRETTY";
    state.treeDirty = true;
    state.lastError = null;
    state.lastStats = stats;

    clearErrorPanel();
    setValidity("valid", "VALID");
    renderPrettyOutput(output);

    els.outputModeTag.textContent = state.outputMode;
    els.outputMeta.textContent = t("meta.output", {
      lines: lineCount(output),
      size: formatBytes(outputBytes)
    });
    els.outputStats.textContent = t("meta.stats", { nodes: stats.nodes, depth: stats.depth });
    els.outputEmpty.hidden = true;

    if (state.activeView === "tree") renderTree();

    const duration = result.duration < 0.1
      ? "<0.1"
      : result.duration < 10
        ? result.duration.toFixed(1)
        : String(Math.round(result.duration));
    setStatus("ok", minify ? "status.minifyOk" : "status.formatOk", {
      ms: duration,
      size: formatBytes(outputBytes)
    });

    els.outputShell.classList.remove("is-flashing");
    void els.outputShell.offsetWidth;
    els.outputShell.classList.add("is-flashing");
    window.setTimeout(() => els.outputShell.classList.remove("is-flashing"), 600);

    if (notify) {
      showToast(t(minify ? "toast.minifyDone" : "toast.formatDone", { nodes: stats.nodes }), "success");
    }
    return true;
  }

  function validateJson() {
    const source = els.inputEditor.value;
    if (!source.trim()) {
      clearOutput();
      setValidity("idle", "IDLE");
      setStatus(null, "status.ready");
      showToast(t("toast.nothingToValidate"), "warning");
      return;
    }

    const result = parseJson(source);
    state.liveResult = result;

    if (result.status === "valid") {
      const stats = analyze(result.value);
      setValidity("valid", "VALID");
      setStatus("ok", "status.valid", { nodes: stats.nodes, depth: stats.depth });
      updateInputGutter(0);
      clearErrorPanel();
      showToast(t("toast.valid", { nodes: stats.nodes, depth: stats.depth }), "success");
    } else {
      showError(result.error, { toast: true, shake: true });
    }
  }

  function createTreeLeaf(keyLabel, value, typeClass, displayValue) {
    const row = document.createElement("div");
    row.className = "tree-leaf";

    const caret = document.createElement("span");
    caret.className = "tree-caret tree-caret--leaf";
    caret.setAttribute("aria-hidden", "true");

    const key = document.createElement("span");
    key.className = "tree-key";
    key.textContent = keyLabel;

    const colon = document.createElement("span");
    colon.className = "tree-colon";
    colon.textContent = ":";

    const val = document.createElement("span");
    val.className = `tree-value tree-value--${typeClass}`;
    val.textContent = displayValue;

    row.append(caret, key, colon, val);
    return row;
  }

  function createTreeBranch(keyLabel, value, depth) {
    const isArray = Array.isArray(value);
    const entries = isArray ? value.map((item, index) => [index, item]) : Object.entries(value);

    const details = document.createElement("details");
    details.className = "tree-branch";
    details.open = depth < 2;

    const summary = document.createElement("summary");
    summary.className = "tree-summary";

    const caret = document.createElement("span");
    caret.className = "tree-caret";
    caret.setAttribute("aria-hidden", "true");

    const key = document.createElement("span");
    key.className = `tree-key${depth === 0 ? " tree-key--root" : ""}`;
    key.textContent = keyLabel;

    const colon = document.createElement("span");
    colon.className = "tree-colon";
    colon.textContent = ":";

    const badge = document.createElement("span");
    badge.className = "tree-badge";
    badge.textContent = t(isArray ? "tree.array" : "tree.object", { count: entries.length });

    const preview = document.createElement("span");
    preview.className = "tree-preview";
    preview.textContent = entries.length
      ? t(isArray ? "tree.arrayPreview" : "tree.objectPreview", { count: entries.length })
      : (isArray ? "[ ]" : "{ }");

    summary.append(caret, key, colon, badge, preview);

    const children = document.createElement("div");
    children.className = "tree-children";

    if (entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "tree-empty";
      empty.textContent = isArray ? t("tree.emptyArray") : t("tree.emptyObject");
      children.appendChild(empty);
    } else {
      entries.forEach(([childKey, childValue]) => {
        const childLabel = isArray ? `[${childKey}]` : JSON.stringify(childKey);
        if (childValue !== null && typeof childValue === "object") {
          children.appendChild(createTreeBranch(childLabel, childValue, depth + 1));
        } else {
          let typeClass = "null";
          let display = "null";
          if (typeof childValue === "string") {
            typeClass = "string";
            display = JSON.stringify(childValue);
          } else if (typeof childValue === "number") {
            typeClass = "number";
            display = String(childValue);
          } else if (typeof childValue === "boolean") {
            typeClass = "boolean";
            display = String(childValue);
          } else if (typeof childValue === "undefined") {
            typeClass = "null";
            display = "undefined";
          }
          children.appendChild(createTreeLeaf(childLabel, childValue, typeClass, display));
        }
      });
    }

    details.append(summary, children);
    return details;
  }

  function renderTree() {
    els.treeRoot.innerHTML = "";
    if (!state.hasValue) {
      const empty = document.createElement("div");
      empty.className = "tree-empty";
      empty.textContent = t("tree.noData");
      els.treeRoot.appendChild(empty);
      state.treeDirty = false;
      return;
    }

    const value = state.parsed;
    if (value !== null && typeof value === "object") {
      els.treeRoot.appendChild(createTreeBranch("$", value, 0));
    } else {
      const rootType = value === null ? "null" : typeof value;
      const rootDisplay = typeof value === "string" ? JSON.stringify(value) : String(value);
      els.treeRoot.appendChild(createTreeLeaf("$", value, rootType, rootDisplay));
    }
    state.treeDirty = false;
  }

  function switchView(view, render = true) {
    state.activeView = view;
    els.viewTabs.forEach((tab) => {
      const active = tab.dataset.view === view;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    els.prettyView.hidden = view !== "pretty";
    els.treeView.hidden = view !== "tree";
    els.prettyView.classList.toggle("is-active", view === "pretty");
    els.treeView.classList.toggle("is-active", view === "tree");

    if (view === "tree" && render && (!state.hasValue || state.treeDirty)) {
      renderTree();
    }
    if (view === "pretty") syncOutputScroll();
  }

  function setTreeOpen(open) {
    $$("details", els.treeRoot).forEach((details) => {
      details.open = open;
    });
  }

  async function copyOutput() {
    if (!state.hasOutput || !state.output) {
      showToast(t("toast.nothingToCopy"), "warning");
      return;
    }

    try {
      await navigator.clipboard.writeText(state.output);
      showToast(t("toast.copied", { size: formatBytes(byteLength(state.output)) }), "success");
    } catch (error) {
      const helper = document.createElement("textarea");
      helper.value = state.output;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        showToast(t("toast.copiedFallback"), "success");
      } catch (fallbackError) {
        showToast(t("toast.copyFailed"), "error");
      }
      helper.remove();
    }
  }

  function sanitizeFileName(name) {
    let result = (name || "untitled.json").trim().replace(/[\\/:*?"<>|]+/g, "-");
    if (!result) result = "untitled.json";
    if (!/\.json$/i.test(result)) result += ".json";
    return result;
  }

  function downloadOutput() {
    if (!state.hasOutput || !state.output) {
      showToast(t("toast.nothingToDownload"), "warning");
      return;
    }

    const blob = new Blob([state.output], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = sanitizeFileName(els.fileName.value);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(t("toast.downloaded", { name: link.download }), "success");
  }

  function clearWorkspace() {
    if (!els.inputEditor.value && !state.hasOutput) {
      showToast(t("toast.emptyAlready"), "info");
      els.inputEditor.focus();
      return;
    }

    els.inputEditor.value = "";
    els.fileName.value = "untitled.json";
    state.liveResult = null;
    state.lastError = null;
    clearOutput();
    setValidity("idle", "IDLE");
    setStatus(null, "status.ready");
    renderInput();
    els.inputEditor.focus();
    resetEditorViewport();
    showToast(t("toast.cleared"), "info");
  }

  function loadSample() {
    els.inputEditor.value = JSON.stringify(SAMPLE, null, 2);
    els.fileName.value = "telemetry.json";
    state.liveResult = null;
    clearErrorPanel();
    renderInput();
    formatJson({ notify: false });
    setStatus("ok", "status.sample");
    els.inputEditor.focus();
    resetEditorViewport();
    showToast(t("toast.sampleLoaded"), "info");
  }

  function loadFile(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast(t("toast.fileTooLarge"), "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      els.inputEditor.value = String(reader.result || "");
      els.fileName.value = file.name || "untitled.json";
      state.liveResult = null;
      clearOutput();
      renderInput();
      resetEditorViewport();

      const parsed = parseJson(els.inputEditor.value);
      state.liveResult = parsed;
      if (parsed.status === "valid") {
        setValidity("valid", "VALID");
        formatJson({ notify: false });
        setStatus("ok", "status.file", { name: file.name.toUpperCase() });
        showToast(t("toast.imported", { name: file.name }), "success");
      } else if (parsed.status === "invalid") {
        showError(parsed.error, { toast: false, shake: false });
        showToast(t("toast.importedInvalid", { name: file.name }), "warning");
      } else {
        setValidity("idle", "IDLE");
        clearOutput();
      }
      updateInputGutter(parsed.status === "invalid" ? parsed.error.line : 0);
    };
    reader.onerror = () => showToast(t("toast.readFailed"), "error");
    reader.readAsText(file, "utf-8");
  }

  let liveValidationTimer = 0;

  function scheduleLiveValidation() {
    window.clearTimeout(liveValidationTimer);
    setStatus("busy", "status.analyzing");

    liveValidationTimer = window.setTimeout(() => {
      const result = parseJson(els.inputEditor.value);
      state.liveResult = result;

      if (result.status === "empty") {
        setValidity("idle", "IDLE");
        updateInputGutter(0);
        setStatus(null, "status.ready");
        return;
      }

      if (result.status === "valid") {
        setValidity("valid", "VALID");
        updateInputGutter(0);
        const stats = analyze(result.value);
        setStatus("ok", "status.validReady", { nodes: stats.nodes });
      } else {
        setValidity("invalid", "INVALID");
        updateInputGutter(result.error.line);
        setStatus("error", "status.invalid", { line: result.error.line, col: result.error.column });
      }
    }, 170);
  }

  function reformatIfReady() {
    if (state.hasOutput && state.liveResult && state.liveResult.status === "valid") {
      formatJson({ notify: false });
    }
  }

  function openShortcuts() {
    if (typeof els.shortcutsDialog.showModal === "function") {
      els.shortcutsDialog.showModal();
    } else {
      els.shortcutsDialog.setAttribute("open", "");
    }
  }

  function closeShortcuts() {
    if (typeof els.shortcutsDialog.close === "function") {
      els.shortcutsDialog.close();
    } else {
      els.shortcutsDialog.removeAttribute("open");
    }
  }

  function applyStaticI18n() {
    $$("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    $$("[data-i18n-html]").forEach((node) => {
      node.innerHTML = t(node.dataset.i18nHtml);
    });
    $$("[data-i18n-title]").forEach((node) => {
      node.title = t(node.dataset.i18nTitle);
    });
    $$("[data-i18n-aria]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAria));
    });

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("doc.title");

    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t("doc.description");

    els.langButtons.forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function refreshLocalizedContent() {
    updateInputMeta();
    updateCursor();
    applyStatus();

    if (state.lastError) renderErrorPanel();

    if (state.hasOutput) {
      if (state.outputSource !== els.inputEditor.value) {
        els.outputMeta.textContent = t("status.stale");
      } else {
        els.outputMeta.textContent = t("meta.output", {
          lines: lineCount(state.output),
          size: formatBytes(byteLength(state.output))
        });
      }
      const stats = state.lastStats || analyze(state.parsed);
      els.outputStats.textContent = t("meta.stats", { nodes: stats.nodes, depth: stats.depth });
    } else {
      els.outputMeta.textContent = t("meta.waiting");
      els.outputStats.textContent = t("meta.statsZero");
    }

    if (state.activeView === "tree") renderTree();
  }

  function setLanguage(next) {
    if ((next !== "zh" && next !== "en") || next === lang) return;
    lang = next;
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (error) {
      /* storage unavailable */
    }
    applyStaticI18n();
    refreshLocalizedContent();
    showToast(t("toast.langChanged"), "info");
  }

  function bindEvents() {
    els.inputEditor.addEventListener("input", () => {
      clearErrorPanel();
      renderInput();
      scheduleLiveValidation();
      if (state.hasOutput && state.outputSource !== els.inputEditor.value) {
        els.outputMeta.textContent = t("status.stale");
      }
    });

    els.inputEditor.addEventListener("scroll", syncEditorScroll, { passive: true });
    els.inputEditor.addEventListener("keyup", updateCursor);
    els.inputEditor.addEventListener("click", updateCursor);
    els.inputEditor.addEventListener("select", updateCursor);
    els.inputEditor.addEventListener("focus", updateCursor);

    els.inputEditor.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      event.preventDefault();
      const start = els.inputEditor.selectionStart;
      const end = els.inputEditor.selectionEnd;
      const insert = state.indent === "tab" ? "\t" : " ".repeat(Number(state.indent));
      els.inputEditor.setRangeText(insert, start, end, "end");
      clearErrorPanel();
      renderInput();
      scheduleLiveValidation();
    });

    els.outputHighlight.addEventListener("scroll", syncOutputScroll, { passive: true });

    els.formatBtn.addEventListener("click", () => formatJson({ notify: true }));
    els.minifyBtn.addEventListener("click", () => formatJson({ minify: true, notify: true }));
    els.validateBtn.addEventListener("click", validateJson);
    els.copyBtn.addEventListener("click", copyOutput);
    els.outputCopyBtn.addEventListener("click", copyOutput);
    els.downloadBtn.addEventListener("click", downloadOutput);
    els.clearBtn.addEventListener("click", clearWorkspace);
    els.loadSampleBtn.addEventListener("click", loadSample);
    els.errorClose.addEventListener("click", clearErrorPanel);

    els.indentSelect.addEventListener("change", () => {
      state.indent = els.indentSelect.value === "tab" ? "tab" : Number(els.indentSelect.value);
      reformatIfReady();
    });

    els.sortKeys.addEventListener("change", () => {
      state.sortKeys = els.sortKeys.checked;
      reformatIfReady();
      if (state.hasOutput) {
        showToast(t(state.sortKeys ? "toast.sortOn" : "toast.sortOff"), "info");
      }
    });

    els.viewTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        switchView(tab.dataset.view);
      });
    });

    els.expandTreeBtn.addEventListener("click", () => setTreeOpen(true));
    els.collapseTreeBtn.addEventListener("click", () => setTreeOpen(false));

    els.openFileBtn.addEventListener("click", () => els.fileInput.click());
    els.fileInput.addEventListener("change", () => {
      const file = els.fileInput.files && els.fileInput.files[0];
      loadFile(file);
      els.fileInput.value = "";
    });

    els.fileName.addEventListener("change", () => {
      els.fileName.value = sanitizeFileName(els.fileName.value);
    });

    els.footerHelp.addEventListener("click", openShortcuts);
    els.shortcutsBtn.addEventListener("click", openShortcuts);
    els.closeShortcutsBtn.addEventListener("click", closeShortcuts);
    els.shortcutsDialog.addEventListener("click", (event) => {
      if (event.target === els.shortcutsDialog) closeShortcuts();
    });

    els.langButtons.forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });

    bindDragAndDrop();

    document.addEventListener("keydown", (event) => {
      const mod = event.ctrlKey || event.metaKey;
      if (!mod) return;
      const key = event.key.toLowerCase();

      if (key === "enter") {
        event.preventDefault();
        formatJson({ notify: true });
      } else if (event.shiftKey && key === "m") {
        event.preventDefault();
        formatJson({ minify: true, notify: true });
      } else if (!event.shiftKey && key === "o") {
        event.preventDefault();
        els.fileInput.click();
      } else if (event.shiftKey && key === "k") {
        event.preventDefault();
        clearWorkspace();
      }
    });
  }

  function bindDragAndDrop() {
    const target = els.inputPane;

    ["dragenter", "dragover"].forEach((type) => {
      target.addEventListener(type, (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (type === "dragenter") state.dragDepth += 1;
        els.dropOverlay.hidden = false;
      });
    });

    target.addEventListener("dragleave", (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.dragDepth = Math.max(0, state.dragDepth - 1);
      if (state.dragDepth === 0) els.dropOverlay.hidden = true;
    });

    target.addEventListener("drop", (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.dragDepth = 0;
      els.dropOverlay.hidden = true;
      const file = event.dataTransfer && event.dataTransfer.files
        ? event.dataTransfer.files[0]
        : null;
      loadFile(file);
    });

    window.addEventListener("dragover", (event) => event.preventDefault());
    window.addEventListener("drop", (event) => {
      event.preventDefault();
      state.dragDepth = 0;
      els.dropOverlay.hidden = true;
    });
  }

  function init() {
    applyStaticI18n();
    withMacShortcutLabels();
    bindEvents();

    els.inputEditor.value = JSON.stringify(SAMPLE, null, 2);
    els.fileName.value = "telemetry.json";
    renderInput();
    formatJson({ notify: false });
    state.liveResult = parseJson(els.inputEditor.value);
    state.outputSource = els.inputEditor.value;
    els.outputMeta.textContent = t("meta.output", {
      lines: lineCount(state.output),
      size: formatBytes(byteLength(state.output))
    });
    resetEditorViewport();
  }

  init();
})();

