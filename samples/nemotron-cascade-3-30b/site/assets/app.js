(() => {
  "use strict";

  const THEME_KEY = "nullsector:theme";
  const SAVED_KEY = "nullsector:saved";

  const FIRST_WORDS = [
    "amber",
    "basalt",
    "cinder",
    "cobalt",
    "crimson",
    "dynamo",
    "eclipse",
    "falcon",
    "frost",
    "granite",
    "halcyon",
    "hollow",
    "indigo",
    "iron",
    "juniper",
    "kerosene",
    "midnight",
    "muted",
    "mosaic",
    "northstar",
    "obsidian",
    "onyx",
    "paper",
    "quantum",
    "riven",
    "saffron",
    "silver",
    "starling",
    "tarragon",
    "umber",
    "vector",
    "waterline",
    "wren",
    "zero",
    "zephyr",
    "zenith"
  ];

  const SECOND_WORDS = [
    "bastion",
    "beacon",
    "breaker",
    "caldera",
    "channel",
    "citadel",
    "comet",
    "corridor",
    "covenant",
    "cradle",
    "decoy",
    "enclave",
    "fortress",
    "fracture",
    "gateway",
    "glass",
    "grid",
    "harbor",
    "horizon",
    "index",
    "kestrel",
    "knell",
    "labyrinth",
    "lantern",
    "lattice",
    "lever",
    "loom",
    "maelstrom",
    "manifest",
    "mirror",
    "net",
    "observatory",
    "palisade",
    "pearl",
    "phalanx",
    "plateau",
    "precinct",
    "quarry",
    "relay",
    "restraint",
    "signal",
    "siren",
    "solar",
    "substrate",
    "summit",
    "switch",
    "tapestry",
    "telemetry",
    "threshold",
    "tidal",
    "tower",
    "tranquil",
    "tripod",
    "trench",
    "vessel",
    "vesper",
    "voyage",
    "warhead",
    "whisper",
    "winter",
    "wolf",
    "yard"
  ];

  const FORMATS = [
    { id: "operation", label: "Operation", codePrefix: "OPER" },
    { id: "project", label: "Project", codePrefix: "PROJ" },
    { id: "station", label: "Station", codePrefix: "STA" },
    { id: "directive", label: "Directorate", codePrefix: "DIR" },
    { id: "task-force", label: "Task Force", codePrefix: "TF" },
    { id: "initiative", label: "Initiative", codePrefix: "INI" }
  ];

  const elements = {
    callSignCount: document.querySelector("[data-call-sign-count]"),
    formatButtons: Array.from(document.querySelectorAll("[data-format]")),
    formatWord: document.querySelector("#formatWord"),
    generatedName: document.querySelector("#generatedName"),
    callSignWords: document.querySelector("#callSignWords"),
    designation: document.querySelector("#designation"),
    generate: document.querySelector("#generateBtn"),
    copy: document.querySelector("#copyBtn"),
    save: document.querySelector("#saveBtn"),
    savedList: document.querySelector("#savedList"),
    emptySaved: document.querySelector("#emptySaved"),
    savedCount: document.querySelector("#savedCount"),
    themeToggle: document.querySelector("#themeToggle"),
    themeColor: document.querySelector("#themeColor"),
    saveStatus: document.querySelector("#saveStatus")
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = {
    formatId: "operation",
    callSign: "",
    designation: ""
  };

  let savedDesignations = [];
  let recentCallsigns = [];
  let copyTimer = 0;
  let announceTimer = 0;

  function readStorage(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : raw;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Storage can be unavailable in private browsing or file:// contexts.
    }
  }

  function formatCount(count) {
    return String(count).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function randomInt(min, max) {
    const range = max - min + 1;

    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      try {
        const bucket = new Uint32Array(1);
        const limit = Math.floor(4294967296 / range) * range;
        let value;

        do {
          window.crypto.getRandomValues(bucket);
          value = bucket[0];
        } while (value >= limit);

        return min + (value % range);
      } catch {
        // Fall through to the math-random fallback.
      }
    }

    return Math.floor(Math.random() * range) + min;
  }

  function pick(list) {
    return list[randomInt(0, list.length - 1)];
  }

  function randomString(length) {
    let value = "";

    for (let index = 0; index < length; index += 1) {
      value += String.fromCharCode(65 + randomInt(0, 25));
    }

    return value;
  }

  function makeCallSign() {
    const first = pick(FIRST_WORDS);
    const second = pick(SECOND_WORDS);
    const hyphenated = randomInt(0, 100) < 13;

    return hyphenated ? `${first}-${second}` : `${first} ${second}`;
  }

  function generateUniqueCallSign() {
    let candidate = "";

    for (let attempt = 0; attempt < 30; attempt += 1) {
      candidate = makeCallSign();

      if (!recentCallsigns.includes(candidate)) {
        break;
      }
    }

    recentCallsigns.unshift(candidate);

    if (recentCallsigns.length > 12) {
      recentCallsigns.length = 12;
    }

    return candidate;
  }

  function formatFor(id) {
    return FORMATS.find((format) => format.id === id) || FORMATS[0];
  }

  function makeDesignation(format) {
    const number = String(randomInt(1000, 9999));
    const letter = String.fromCharCode(65 + randomInt(0, 25));

    return `${format.codePrefix}-${number}-${letter}`;
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      try {
        return window.crypto.randomUUID();
      } catch {
        // Fall through to the timestamp-based identifier.
      }
    }

    return `saved-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function formatSavedDate(isoDate) {
    const date = new Date(isoDate);

    if (Number.isNaN(date.getTime())) {
      return "Saved recently";
    }

    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric"
    }).format(date);
  }

  function announce(message) {
    if (!elements.saveStatus) {
      return;
    }

    window.clearTimeout(announceTimer);
    elements.saveStatus.textContent = "";

    announceTimer = window.setTimeout(() => {
      elements.saveStatus.textContent = message;
    }, 40);
  }

  function titleFor(format) {
    return `${format.label} ${state.callSign}`;
  }

  function updateSaveButton() {
    const format = formatFor(state.formatId);
    const title = titleFor(format);
    const isSaved = savedDesignations.some(
      (item) => item.format === state.formatId && item.callSign === state.callSign
    );

    elements.save.setAttribute("aria-pressed", String(isSaved));
    elements.save.setAttribute(
      "aria-label",
      isSaved ? `Remove ${title} from saved designations` : `Save ${title} to saved designations`
    );
    elements.save.classList.toggle("is-saved", isSaved);

    const saveLabel = elements.save.querySelector(".btn-label");
    if (saveLabel) {
      saveLabel.textContent = isSaved ? "Saved" : "Save";
    }

    elements.copy.setAttribute("aria-label", `Copy ${title}`);
  }

  function render({ animate = true } = {}) {
    const format = formatFor(state.formatId);

    elements.formatWord.textContent = format.label;
    elements.callSignWords.textContent = state.callSign;
    elements.designation.textContent = state.designation;

    elements.formatButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.format === state.formatId)
      );
    });

    document.title = `${format.label} ${state.callSign} — NULL SECTOR`;

    if (animate && !reducedMotion.matches) {
      elements.generatedName.classList.remove("is-entering");
      void elements.generatedName.offsetWidth;
      elements.generatedName.classList.add("is-entering");
    }

    updateSaveButton();
  }

  function generateNew({ animate = true } = {}) {
    state.callSign = generateUniqueCallSign();
    state.designation = makeDesignation(formatFor(state.formatId));
    render({ animate });
  }

  function setFormat(formatId) {
    const format = formatFor(formatId);

    if (!format || format.id === state.formatId) {
      return;
    }

    state.formatId = format.id;
    state.designation = makeDesignation(format);
    render();
  }

  function normalizeSavedItem(value) {
    if (!value || typeof value !== "object") {
      return null;
    }

    const formatId = typeof value.format === "string" ? value.format : "";
    const format = FORMATS.find((entry) => entry.id === formatId);

    if (!format) {
      return null;
    }

    const callSign = typeof value.callSign === "string" ? value.callSign.trim() : "";

    if (!callSign) {
      return null;
    }

    const designation =
      typeof value.designation === "string" && value.designation
        ? value.designation
        : makeDesignation(format);
    let savedAt = typeof value.savedAt === "string" && value.savedAt ? value.savedAt : "";

    if (!savedAt || Number.isNaN(new Date(savedAt).getTime())) {
      savedAt = new Date().toISOString();
    }

    return {
      id:
        typeof value.id === "string" && value.id
          ? value.id
          : createId(),
      format: format.id,
      formatLabel: format.label,
      callSign,
      designation,
      savedAt
    };
  }

  function loadSavedItems() {
    const raw = readStorage(SAVED_KEY, "[]");

    try {
      const parsed = JSON.parse(raw);

      if (!Array.isArray(parsed)) {
        return [];
      }

      const seenIds = new Set();
      const normalized = [];

      parsed.forEach((value) => {
        const item = normalizeSavedItem(value);

        if (!item || seenIds.has(item.id)) {
          return;
        }

        seenIds.add(item.id);
        normalized.push(item);
      });

      return normalized;
    } catch {
      return [];
    }
  }

  function createSavedItem(item) {
    const listItem = document.createElement("li");
    listItem.className = "saved-item";
    listItem.dataset.id = item.id;

    const card = document.createElement("article");
    card.className = "saved-card";

    const loadButton = document.createElement("button");
    loadButton.type = "button";
    loadButton.className = "saved-load";
    loadButton.dataset.action = "load";
    loadButton.setAttribute(
      "aria-label",
      `Load ${item.formatLabel} ${item.callSign}, designation ${item.designation}`
    );

    const savedFormat = document.createElement("span");
    savedFormat.className = "saved-format";
    savedFormat.textContent = `${item.formatLabel} · ${item.designation}`;

    const savedName = document.createElement("span");
    savedName.className = "saved-name";
    savedName.textContent = item.callSign;

    const savedMeta = document.createElement("span");
    savedMeta.className = "saved-meta";
    const savedTime = document.createElement("time");
    savedTime.dateTime = item.savedAt;
    savedTime.textContent = formatSavedDate(item.savedAt);
    savedMeta.append(savedTime);

    loadButton.append(savedFormat, savedName, savedMeta);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "saved-remove";
    removeButton.dataset.action = "remove";
    removeButton.setAttribute(
      "aria-label",
      `Remove ${item.formatLabel} ${item.callSign} from saved designations`
    );
    removeButton.textContent = "×";

    card.append(loadButton, removeButton);
    listItem.append(card);

    return listItem;
  }

  function renderSavedList() {
    elements.savedList.replaceChildren();

    if (!savedDesignations.length) {
      elements.savedList.hidden = true;
      elements.emptySaved.hidden = false;
    } else {
      elements.savedList.hidden = false;
      elements.emptySaved.hidden = true;
      elements.savedList.append(...savedDesignations.map(createSavedItem));
    }

    elements.savedCount.textContent = `${savedDesignations.length} saved`;
    updateSaveButton();
  }

  function removeSaved(id) {
    const item = savedDesignations.find((entry) => entry.id === id);

    if (!item) {
      return;
    }

    savedDesignations = savedDesignations.filter((entry) => entry.id !== id);
    writeStorage(SAVED_KEY, JSON.stringify(savedDesignations));
    renderSavedList();
    announce(`Removed ${item.formatLabel} ${item.callSign} from saved designations.`);
  }

  function toggleSave() {
    const format = formatFor(state.formatId);
    const title = titleFor(format);
    const existing = savedDesignations.find(
      (item) => item.format === state.formatId && item.callSign === state.callSign
    );

    if (existing) {
      removeSaved(existing.id);
      return;
    }

    const item = {
      id: createId(),
      format: format.id,
      formatLabel: format.label,
      callSign: state.callSign,
      designation: state.designation,
      savedAt: new Date().toISOString()
    };

    savedDesignations.unshift(item);
    writeStorage(SAVED_KEY, JSON.stringify(savedDesignations));
    renderSavedList();
    announce(`${title} saved to designations.`);
  }

  function loadSavedItem(item) {
    if (!savedDesignations.some((entry) => entry.id === item.id)) {
      return;
    }

    state.formatId = item.format;
    state.callSign = item.callSign;
    state.designation = item.designation;
    render({ animate: true });

    window.setTimeout(() => {
      const target = document.getElementById("generator");

      if (!target) {
        return;
      }

      target.focus({ preventScroll: true });
      target.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start"
      });
    }, 0);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall through to the legacy copy path.
    }

    try {
      return legacyCopy(text);
    } catch {
      return false;
    }
  }

  function legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();

    try {
      const copied = document.execCommand("copy");
      return copied;
    } finally {
      area.remove();
    }
  }

  function copyCurrent() {
    const format = formatFor(state.formatId);
    const text = `${format.label} ${state.callSign}`;
    const label = elements.copy.querySelector(".btn-label");

    elements.copy.classList.remove("is-success");
    if (label) {
      label.textContent = "Copy";
    }

    copyText(text).then((copied) => {
      if (!copied) {
        announce("Copy failed. Select the designation and copy it manually.");
        return;
      }

      window.clearTimeout(copyTimer);
      elements.copy.classList.add("is-success");

      if (label) {
        label.textContent = "Copied";
      }

      announce(`Copied ${text} to the clipboard.`);

      copyTimer = window.setTimeout(() => {
        elements.copy.classList.remove("is-success");
        if (label) {
          label.textContent = "Copy";
        }
      }, 1800);
    });
  }

  function handleShortcut(event) {
    if (
      event.defaultPrevented ||
      event.repeat ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey
    ) {
      return;
    }

    if (event.key.toLowerCase() !== "r") {
      return;
    }

    const target = event.target;

    if (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
    ) {
      return;
    }

    event.preventDefault();
    generateNew();
  }

  function handleSavedListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const button = target && target.closest("button[data-action]");

    if (!button || !elements.savedList.contains(button)) {
      return;
    }

    const item = savedDesignations.find(
      (entry) => entry.id === button.closest(".saved-item")?.dataset.id
    );

    if (!item) {
      return;
    }

    if (button.dataset.action === "load") {
      loadSavedItem(item);
    } else if (button.dataset.action === "remove") {
      removeSaved(item.id);
    }
  }

  function setTheme(theme, persist = true) {
    const normalized = theme === "dark" ? "dark" : "light";

    document.documentElement.dataset.theme = normalized;
    elements.themeToggle.setAttribute("aria-pressed", String(normalized === "dark"));
    elements.themeToggle.setAttribute(
      "aria-label",
      normalized === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );

    if (elements.themeColor) {
      elements.themeColor.setAttribute(
        "content",
        normalized === "dark" ? "#0b100d" : "#f1eee5"
      );
    }

    if (persist) {
      writeStorage(THEME_KEY, normalized);
    }
  }

  function init() {
    if (!document.documentElement.dataset.theme) {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "dark" : "light", false);
    } else {
      setTheme(document.documentElement.dataset.theme, false);
    }

    if (elements.callSignCount) {
      elements.callSignCount.textContent = formatCount(
        FIRST_WORDS.length * SECOND_WORDS.length
      );
    }

    savedDesignations = loadSavedItems();

    state.callSign = generateUniqueCallSign();
    state.designation = makeDesignation(formatFor(state.formatId));
    render({ animate: false });
    renderSavedList();
    bindEvents();
  }

  function bindEvents() {
    elements.generate.addEventListener("click", () => generateNew());
    elements.copy.addEventListener("click", copyCurrent);
    elements.save.addEventListener("click", toggleSave);

    elements.formatButtons.forEach((button) => {
      button.addEventListener("click", () => setFormat(button.dataset.format));
    });

    elements.savedList.addEventListener("click", handleSavedListClick);

    elements.themeToggle.addEventListener("click", () => {
      setTheme(getTheme() === "dark" ? "light" : "dark");
    });

    document.addEventListener("keydown", handleShortcut);

    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    if (systemTheme.addEventListener) {
      systemTheme.addEventListener("change", (event) => {
        if (!readStorage(THEME_KEY, null)) {
          setTheme(event.matches ? "dark" : "light", false);
        }
      });
    }
  }

  function getTheme() {
    return document.documentElement.dataset.theme || "light";
  }

  init();
})();
