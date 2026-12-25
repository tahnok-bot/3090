/*
 * SIGINT Codename Generator
 * Original word banks modeled on naming conventions seen in publicly
 * documented signals-intelligence material (leaked target directories,
 * program designations, exploit/tool names): terse alliterative pairs,
 * hard adjective + animal/mineral/object nouns, and occasional one-word
 * XKEYSCORE-style composites.
 */

const ADJECTIVES = [
  "SILENT", "CRIMSON", "BITTER", "HOLLOW", "FROZEN", "ELECTRIC",
  "BLACK", "WHITE", "GREY", "RED", "BLUE", "BURNING", "QUIET",
  "RESTLESS", "CROOKED", "SLY", "IRON", "STEEL", "GLASS", "VELVET",
  "THUNDER", "NORTH", "PALE", "SOUR", "SHATTERED", "WITHERING",
  "ANCIENT", "FERAL", "GILDED", "HASTY", "ICELAND", "KEEN",
  "LONE", "MOLTEN", "NIMBLE", "OPAL", "PRICKING", "QUICK",
  "RUSTED", "SALT", "TALLOW", "VIOLET", "WANDERING", "YELLOW",
  "ZINC", "AMBER", "BRASS", "COBALT", "DUST", "EMBER"
];

const NOUNS = [
  "ANCHOR", "BADGER", "FALCON", "HORNET", "LYNX", "ORCA", "RAVEN",
  "SPARTAN", "TITAN", "VIPER", "WOLF", "CONDOR", "JACKAL", "MANTIS",
  "OSPREY", "HERON", "FERRET", "GANNET", "MARLIN", "PIKE", "STURGEON",
  "TERN", "ANVIL", "BEACON", "COMPASS", "CYPRESS", "HAMMER", "LANCE",
  "MIRROR", "PYRE", "SABLE", "SPECTRE", "TALON", "WARDEN", "GHOST",
  "HARROW", "CINDER", "GLACIER", "MONSOON", "QUARTZ", "RAPTOR",
  "SANDMAN", "THISTLE", "VESSEL", "WRECK", "ZEPHYR", "ORACLE",
  "BASTION", "CITADEL", "DRIFT", "EMBER", "FJORD", "GRANITE",
  "HARBOR", "KETTLE", "LANTERN", "MERIDIAN", "NIGHTJAR", "OBSIDIAN",
  "PYLON", "RIFT", "SIGNAL", "TUNDRA", "UMBER", "VAULT", "WINTER"
];

/* Per-initial word banks for alliterative pair generation. */
const ALLITERATIVE = {
  A: ["ANGEL", "ANCHOR", "AZURE", "ARROW", "ASPID"],
  B: ["BADGER", "BLAZE", "BRONZE", "BRIAR", "BASALT"],
  C: ["CINDER", "COBALT", "CYPRESS", "CORAL", "CIRRUS"],
  D: ["DELTA", "DUSK", "DRIFT", "DAGGER", "DORADO"],
  E: ["EMBER", "ECHO", "ELDER", "EBB"],
  F: ["FALCON", "FERRY", "FJORD", "FLINT", "FERNS"],
  G: ["GANNET", "GHOST", "GRANITE", "GULL", "GROVE"],
  H: ["HERON", "HARBOR", "HOLLOW", "HAYES", "HALCYON"],
  I: ["INDIGO", "IRONS", "IVORY"],
  J: ["JACANA", "JUNCO", "JETTY"],
  K: ["KESTREL", "KRAIT", "KEEL"],
  L: ["LYNX", "LANCE", "LUPINE", "LARK"],
  M: ["MARTEN", "MARLIN", "MAGMA", "MIRROR", "MOSS"],
  N: ["NIGHTJAR", "NEREID", "NORTH", "NEBULA"],
  O: ["OSPREY", "OBSIDIAN", "ORCA", "ONYX"],
  P: ["PIKE", "PETREL", "PINE", "PYRE", "PULSE"],
  Q: ["QUARTZ", "QUILL", "QUARRY"],
  R: ["RAVEN", "RIFT", "RUST", "ROOK", "RAPTOR"],
  S: ["SABLE", "SPARROW", "SILT", "STORM", "SUTRA"],
  T: ["TERN", "TALON", "TITAN", "THISTLE", "TUNDRA"],
  U: ["UMBER", "USHER"],
  V: ["VIPER", "VESSEL", "VULTURE", "VIOLET"],
  W: ["WOLF", "WANDER", "WHITAKER", "WINTER"],
  X: ["XENON", "XERIC"],
  Y: ["YARROW", "YOUNG"],
  Z: ["ZEPHYR", "ZINC", "ZENITH"]
};

/* Parts for XKEYSCORE-style composites: PREFIX + CORE. */
const COMPOSITE_PREFIX = [
  "STEEL", "NIGHT", "DARK", "WIRE", "GRID", "ECHO", "IRON",
  "STORM", "BLOOM", "FROST", "SIGNAL", "SHADOW", "CIPHER",
  "SPECTR", "TIDE", "GLAZE", "BURN", "DEEP", "HOLLOW", "RUNE"
];
const COMPOSITE_CORE = [
  "WATCH", "FRONT", "LIGHT", "GATE", "FALL", "WAKE", "SCAPE",
  "WORK", "WEAVE", "TRACE", "FIRE", "BAND", "MAW", "WALL",
  "SONG", "STRIKE", "PORT", "HOLD", "KEY", "SHEET"
];

const PROFILES = ["classic", "alliterative", "fauna", "composite"];

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

function generateClassic() {
  return `${rand(ADJECTIVES)} ${rand(NOUNS)}`;
}

function generateAlliterative() {
  const keys = Object.keys(ALLITERATIVE);
  const key = rand(keys);
  const bank = ALLITERATIVE[key];
  const a = rand(bank);
  // Retry until we get a distinct word (banks are small, so loop instead
  // of re-rolling once).
  let b = a;
  for (let i = 0; i < 20 && b === a; i++) b = rand(bank);
  if (b === a) return generateClassic(); // tiny letter bank, no distinct pair
  return `${a} ${b}`;
}

/* Fauna profile: animal noun only, optionally qualified. */
const FAUNA = [
  "BADGER", "FALCON", "HORNET", "LYNX", "ORCA", "RAVEN", "VIPER",
  "WOLF", "CONDOR", "JACKAL", "MANTIS", "OSPREY", "HERON", "FERRET",
  "GANNET", "MARLIN", "PIKE", "STURGEON", "TERN", "KESTREL", "KRAIT",
  "MARTEN", "NIGHTJAR", "ROOK", "PETREL", "JACANA", "VULTURE", "IBIS",
  "SHIKRA", "ADDAX", "CARACAL", "DINGO", "FERRET"
];
const FAUNA_QUALIFIERS = ["NORTH", "PALE", "IRON", "SILENT", "CROOKED", "BITTER", "SALT", "FERAL"];

function generateFauna() {
  const animal = rand(FAUNA);
  // 60% plain, 40% qualified (NORTH BADGER, IRON OSprey-style).
  if (Math.random() < 0.4) return `${rand(FAUNA_QUALIFIERS)} ${animal}`;
  return animal;
}

function generateComposite() {
  return `${rand(COMPOSITE_PREFIX)}${rand(COMPOSITE_CORE)}`;
}

const GENERATORS = {
  classic: generateClassic,
  alliterative: generateAlliterative,
  fauna: generateFauna,
  composite: generateComposite
};

function currentProfile() {
  const el = document.querySelector('input[name="profile"]:checked');
  return el ? el.value : "mixed";
}

function generate(profile = currentProfile()) {
  if (profile === "mixed") {
    return { name: rand(PROFILES.map((p) => GENERATORS[p]())) , profile: "mixed" };
  }
  return { name: GENERATORS[profile](), profile };
}

/* ---------- UI ---------- */

const els = {
  codename: document.getElementById("codename"),
  codenameClass: document.getElementById("codename-class"),
  generate: document.getElementById("generate"),
  copy: document.getElementById("copy"),
  batch: document.getElementById("batch"),
  batchPanel: document.getElementById("batch-panel"),
  batchList: document.getElementById("batch-list"),
  history: document.getElementById("history"),
  clear: document.getElementById("clear"),
  serial: document.getElementById("serial"),
  toast: document.getElementById("toast")
};

let history = [];
try { history = JSON.parse(localStorage.getItem("codename-history") || "[]"); } catch (e) { history = []; }

function saveHistory() {
  try { localStorage.setItem("codename-history", JSON.stringify(history.slice(0, 25))); } catch (e) { /* ignore */ }
}

function renderHistory() {
  els.history.innerHTML = "";
  if (!history.length) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "NO ASSIGNMENTS ON RECORD";
    els.history.appendChild(li);
    return;
  }
  for (const entry of history) {
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = entry.name;
    const ts = document.createElement("span");
    ts.className = "ts";
    ts.textContent = `${entry.ts} / ${entry.profile.toUpperCase()}`;
    li.append(name, ts);
    els.history.appendChild(li);
  }
}

function logAssignment(name, profile) {
  const now = new Date();
  const ts = now.toTimeString().slice(0, 8);
  history.unshift({ name, profile, ts });
  if (history.length > 25) history.length = 25;
  saveHistory();
  renderHistory();
}

function stampSerial() {
  els.serial.textContent = "SERIAL #" + String(Math.floor(Math.random() * 900000) + 100000);
}

function showCodename(name, profile) {
  els.codename.textContent = name;
  els.codename.classList.add("classified-stamp");
  const profileLabel = {
    classic: "PROFILE: CLASSIC DESIGNATION",
    alliterative: "PROFILE: ALLITERATIVE DESIGNATION",
    fauna: "PROFILE: FAUNA DESIGNATION",
    composite: "PROFILE: COMPOSITE DESIGNATION",
    mixed: "PROFILE: MIXED ASSIGNMENT"
  }[profile] || "";
  els.codenameClass.textContent = profileLabel;
  logAssignment(name, profile);
}

function doGenerate() {
  const { name, profile } = generate();
  showCodename(name, profile);
}

function doBatch() {
  const profile = currentProfile();
  els.batchList.innerHTML = "";
  const items = [];
  for (let i = 0; i < 10; i++) {
    const { name } = generate(profile === "mixed" ? "mixed" : profile);
    const li = document.createElement("li");
    li.textContent = name;
    els.batchList.appendChild(li);
    items.push(name);
    logAssignment(name, profile);
  }
  els.batchPanel.classList.remove("hidden");
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.add("hidden"), 1400);
}

els.generate.addEventListener("click", doGenerate);

els.copy.addEventListener("click", async () => {
  const text = els.codename.textContent;
  if (!text || text === "—") { showToast("NOTHING TO COPY"); return; }
  try {
    await navigator.clipboard.writeText(text);
    showToast("COPIED TO CLIPBOARD");
  } catch (e) {
    showToast("COPY FAILED");
  }
});

els.batch.addEventListener("click", doBatch);

els.clear.addEventListener("click", () => {
  history = [];
  saveHistory();
  renderHistory();
  showToast("LOG PURGED");
});

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && e.target === document.body) {
    e.preventDefault();
    doGenerate();
  }
});

/* Init */
stampSerial();
renderHistory();
doGenerate();