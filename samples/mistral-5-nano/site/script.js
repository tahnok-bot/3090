(() => {
  "use strict";

  const wordBank = {
    operational: {
      prefixes: ["NORTH", "IRON", "RED", "QUIET", "BLACK", "ZERO", "DEAD", "SILENT", "HIGH", "LOW", "COLD", "DARK"],
      nouns: ["STAR", "HARVEST", "RELAY", "VECTOR", "CURTAIN", "SPARROW", "LANTERN", "HORIZON", "SHADOW", "PROTOCOL", "SENTINEL", "OVERWATCH"],
    },
    noir: {
      prefixes: ["VELVET", "MIDNIGHT", "CRIMSON", "HOLLOW", "SILENT", "GLASS", "AFTER", "BLACK", "NEON", "LAST"],
      nouns: ["ORCHID", "MOTEL", "SKYLINE", "MIRROR", "LANTERN", "CITY", "RAIN", "GHOST", "STATIC", "ECHO"],
    },
    abstract: {
      prefixes: ["PALE", "SOFT", "WILD", "OPEN", "SMALL", "STRANGE", "LUCID", "HIDDEN", "MELLOW", "PRIVATE"],
      nouns: ["COMET", "THISTLE", "ANEMONE", "MERIDIAN", "ORBITAL", "EMBER", "CIPHER", "HARMONY", "TIDE", "ORCHID"],
    },
  };

  const samples = [
    { id: "sample-1", name: "GLASS HARVEST", style: "abstract", structure: "double", sample: true },
    { id: "sample-2", name: "NIGHTFALL RELAY", style: "operational", structure: "double", sample: true },
    { id: "sample-3", name: "VELVET STATIC", style: "noir", structure: "double", sample: true },
  ];

  const codename = document.querySelector("#codename");
  const nameMeta = document.querySelector("#name-meta");
  const fileNumber = document.querySelector("#file-number");
  const resultNumber = document.querySelector("#result-number");
  const generateButton = document.querySelector("#generate-button");
  const copyButton = document.querySelector("#copy-button");
  const saveButton = document.querySelector("#save-button");
  const downloadButton = document.querySelector("#download-button");
  const archiveGrid = document.querySelector("#archive-grid");
  const toast = document.querySelector("#toast");

  let currentName = codename.textContent.trim();
  let currentStyle = "operational";
  let currentStructure = "single";
  let generationCount = 1;
  let toastTimer;
  let savedNames = loadSavedNames();

  function randomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function makeName(style, structure) {
    const bank = wordBank[style];
    const prefix = randomItem(bank.prefixes);
    const noun = randomItem(bank.nouns);

    if (structure === "double") return `${prefix} ${noun}`;
    if (style === "operational" || Math.random() > 0.45) return `${prefix}${noun}`;
    return Math.random() > 0.5 ? prefix : noun;
  }

  function selectedValue(name) {
    return document.querySelector(`input[name="${name}"]:checked`).value;
  }

  function setSelected(name, value) {
    const input = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (input) input.checked = true;
  }

  function updateFileNumber() {
    const number = String(generationCount).padStart(4, "0");
    fileNumber.textContent = `GEN–${number}`;
    resultNumber.textContent = number;
  }

  function showName(name, style, structure, animate = true) {
    currentName = name;
    currentStyle = style;
    currentStructure = structure;
    codename.textContent = name;
    nameMeta.textContent = `${style.toUpperCase()} / ${structure === "single" ? "ONE WORD" : "TWO WORDS"}`;
    document.title = `${name} — Codename`;

    if (animate) {
      codename.classList.remove("changing");
      void codename.offsetWidth;
      codename.classList.add("changing");
    }
  }

  function generateName() {
    const style = selectedValue("style");
    const structure = selectedValue("structure");
    let name = makeName(style, structure);

    if (name === currentName) name = makeName(style, structure);

    generationCount += 1;
    updateFileNumber();
    showName(name, style, structure);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  async function copyName() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(currentName);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = currentName;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        const copied = document.execCommand("copy");
        textArea.remove();
        if (!copied) throw new Error("Copy unavailable");
      }
      showToast(`Copied “${currentName}” to clipboard`);
    } catch {
      showToast("Copy unavailable — select the name to copy it");
    }
  }

  function downloadName() {
    const dossier = [
      "CODENAME / OPERATION DOSSIER",
      `Designation: ${currentName}`,
      `Style: ${currentStyle}`,
      `Structure: ${currentStructure === "single" ? "One word" : "Two words"}`,
      `Classification: Public / Unclassified by design`,
      `Generated: ${new Date().toLocaleString()}`,
      "",
      "For creative use only.",
    ].join("\n");

    const blob = new Blob([dossier], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${currentName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-dossier.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Operation dossier downloaded");
  }

  function loadSavedNames() {
    try {
      const stored = JSON.parse(localStorage.getItem("codename-archive") || "[]");
      if (!Array.isArray(stored)) return [];
      return stored.filter((item) => item && typeof item.name === "string" && wordBank[item.style]);
    } catch {
      return [];
    }
  }

  function persistSavedNames() {
    try {
      localStorage.setItem("codename-archive", JSON.stringify(savedNames));
      return true;
    } catch {
      return false;
    }
  }

  function saveCurrentName() {
    const exists = savedNames.some((item) => item.name === currentName);
    if (exists) {
      showToast(`“${currentName}” is already in your archive`);
      return;
    }

    savedNames.unshift({
      id: `saved-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: currentName,
      style: currentStyle,
      structure: currentStructure,
      sample: false,
    });
    const persisted = persistSavedNames();
    renderArchive();
    showToast(persisted ? `Saved “${currentName}” to your local archive` : "Saved for this session (browser storage unavailable)");
  }

  function deleteSavedName(id) {
    const item = savedNames.find((entry) => entry.id === id);
    savedNames = savedNames.filter((entry) => entry.id !== id);
    persistSavedNames();
    renderArchive();
    if (item) showToast(`Removed “${item.name}” from the archive`);
  }

  function useArchivedName(name, style, structure) {
    setSelected("style", style);
    setSelected("structure", structure);
    showName(name, style, structure);
    document.querySelector("#generator").scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(`Loaded “${name}” into the generator`);
  }

  function createArchiveCard(item, index) {
    const card = document.createElement("article");
    card.className = "archive-card";

    if (!item.sample) {
      const remove = document.createElement("button");
      remove.className = "delete-saved";
      remove.type = "button";
      remove.dataset.id = item.id;
      remove.setAttribute("aria-label", `Delete ${item.name} from archive`);
      remove.title = "Remove from archive";
      remove.textContent = "×";
      card.appendChild(remove);
    }

    const top = document.createElement("div");
    top.className = "archive-card-top";
    const file = document.createElement("span");
    file.textContent = item.sample ? `FILE S–0${index + 1}` : `FILE S–${String(index + 1).padStart(2, "0")}`;
    const status = document.createElement("span");
    status.className = `archive-status${item.sample ? "" : " saved"}`;
    status.textContent = item.sample ? "SAMPLE" : "SAVED";
    top.append(file, status);

    const name = document.createElement("h3");
    name.className = "archive-name";
    name.textContent = item.name;

    const bottom = document.createElement("div");
    bottom.className = "archive-card-bottom";
    const type = document.createElement("span");
    type.className = "archive-type";
    type.textContent = `${item.style.toUpperCase()} / ${item.structure === "single" ? "1 WORD" : "2 WORDS"}`;
    const use = document.createElement("button");
    use.className = "use-name";
    use.type = "button";
    use.textContent = "Use name ↗";
    use.addEventListener("click", () => useArchivedName(item.name, item.style, item.structure));
    bottom.append(type, use);

    card.append(top, name, bottom);
    return card;
  }

  function renderArchive() {
    archiveGrid.replaceChildren();
    const allItems = [...savedNames, ...samples];
    allItems.forEach((item, index) => archiveGrid.appendChild(createArchiveCard(item, index)));
  }

  generateButton.addEventListener("click", generateName);
  copyButton.addEventListener("click", copyName);
  saveButton.addEventListener("click", saveCurrentName);
  downloadButton.addEventListener("click", downloadName);

  archiveGrid.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(".delete-saved");
    if (deleteButton) deleteSavedName(deleteButton.dataset.id);
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isInteractive = target instanceof Element && target.closest("button, a, input, select, textarea, [contenteditable='true']");
    if (event.code === "Space" && !isInteractive && !event.repeat) {
      event.preventDefault();
      generateName();
    }
  });

  updateFileNumber();
  renderArchive();
})();
