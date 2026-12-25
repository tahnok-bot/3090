/* ============================================================
   NSA-STYLE CODENAME GENERATOR
   All names are fictional.
   ============================================================ */

"use strict";

const ADJECTIVES = [
  "IRON", "SILENT", "CRIMSON", "TEMPORAL", "SHADOW", "ELECTRIC",
  "PHANTOM", "ARCTIC", "SOLAR", "OBSIDIAN", "QUANTUM", "VELVET",
  "RENEGADE", "FORGE", "COBALT", "EMBER", "GLACIAL", "STORM",
  "HOLLOW", "RADIANT", "VENOM", "STEELE", "NOMAD", "ZER0",
  "LUNAR", "SABLE", "BRUTAL", "FRACTURED", "MOLTEN", "AZURE",
  "GHOST", "RUSTED", "PRISMATIC", "IRONCLAD", "SPECTRAL", "KINETIC",
  "MIRAGE", "TITAN", "WILDFIRE", "ANODINE", "BASTION", "CIPHER",
  "DAWN", "DUSK", "ECHO", "FERAL", "GRANITE", "HAVOC",
  "INFINITE", "JADE", "KESTREL", "LODESTAR", "MERCURY", "NIGHT",
  "ONYX", "PALADIN", "RAZOR", "SCRAPYARD", "TANGO", "ULTRA",
  "VULTURE", "WARP", "XENON", "YELLOWSTONE", "ZENITH", "ASCENDANT",
  "BLACKOUT", "CHROME", "DELTA", "EMINENT", "FALLEN", "GARGANTUA",
  "HALCYON", "IMMOLATE", "JACANA", "KILOWATT", "LIMINAL", "MAELSTROM",
  "NEBULA", "OCTANE", "PARALLAX", "QUARRY", "REDSTONE", "SERRATED",
  "TEFLON", "UNBROKEN", "VANGUARD", "WARPATH", "XYLEM", "YIELD",
  "ZODIAC", "ABATTOIR", "BROADCAST", "COLDSTORE", "DARKWATER", "ENGRAM",
];

const NOUNS = [
  "FALCON", "HAMMER", "SENTINEL", "ORACLE", "VIPER", "LANCE",
  "SPECTER", "MAVERICK", "RAVEN", "TALON", "COBRA", "WARDEN",
  "PHOENIX", "SPARROWHAWK", "JACKAL", "GRIFFIN", "BADGER", "HORNET",
  "GHOST", "SABER", "CONDOR", "WOLF", "STORM", "EAGLE",
  "RENEGADE", "ANVIL", "BULLET", "CHARIOT", "DAGGER", "EXODUS",
  "FURY", "GAUNTLET", "HUNTER", "IVORY", "JAVELIN", "KNIGHT",
  "LIBERTY", "MANTIS", "NIGHTFALL", "OVERLORD", "PIKE", "QUASAR",
  "RANGER", "SABRE", "TITAN", "VALKYRIE", "WRAITH", "YEGOR",
  "ZULU", "ARCHER", "BISHOP", "CANNON", "DRAGON", "ELEPHANT",
  "FORTRESS", "GIANT", "HAWK", "IGUANA", "JUNGLE", "KINGPIN",
  "LOBO", "MAMMOTH", "NOVA", "OPTIC", "PANTHER", "QUAKE",
  "ROGUE", "SERPENT", "THUNDER", "URBAN", "VAMPIRE", "WYVERN",
  "XRAY", "YAKUZA", "ZEBRA", "ANCHOR", "BLIZZARD", "CIPHER",
  "DOLDRUM", "EMBER", "FATHOM", "GLIDER", "HARBINGER", "ICEBREAKER",
  "JUGGERNAUT", "KODIAK", "LEMURE", "MONGOOSE", "NIGHTINGALE", "ORCA",
  "PARIAH", "RICOCHET", "SENTRY", "TORCH", "UNICORN", "VORTEX",
  "WARLOCK", "YOUNGSTER", "ZEPHYR", "ABACUS", "BARRICADE", "CATACOMB",
  "DOGFIGHT", "EPICENTER", "FREEFALL", "GATEKEEPER", "HELIX", "INFERNO",
  "JUNCTION", "KNOCKOUT", "LATTICE", "MERIDIAN", "NEXUS", "OBSIDIAN",
];

const CLASSIFICATION_CODES = [
  "TOP SECRET", "SECRET", "CONFIDENTIAL", "TOP SECRET//SI",
  "CLASSIFIED", "EYES ONLY", "NOFORN", "SCI//TK",
];

const SUFFIX_CODES = [
  "ALPHA", "BRAVO", "CHARLIE", "DELTA", "ECHO", "FOXTROT",
  "GOLF", "HOTEL", "INDIA", "JULIET", "KILO", "LIMA",
  "MIKE", "NOVEMBER", "OSCAR", "PAPA", "QUEBEC", "ROMEO",
  "SIERRA", "TANGO", "UNIFORM", "VICTOR", "WHISKEY", "X-RAY",
  "YANKEE", "ZULU", "ONE", "SEVEN", "NINE", "ELEVEN",
];

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateCodeName({ suffix = false, code = false } = {}) {
  const adj = rand(ADJECTIVES);
  const noun = rand(NOUNS);
  let name = `${adj} ${noun}`;

  if (code && Math.random() < 0.35) {
    name += `-${String(Math.floor(Math.random() * 90) + 10)}`;
  }
  if (suffix && Math.random() < 0.5) {
    name += ` ${rand(SUFFIX_CODES)}`;
  }
  return name;
}

function classification() {
  return rand(CLASSIFICATION_CODES);
}

/* ---------------- DOM wiring ---------------- */

const el = {
  codename: document.getElementById("codename"),
  codenameText: document.getElementById("codenameText"),
  meta: document.getElementById("meta"),
  generateBtn: document.getElementById("generateBtn"),
  copyBtn: document.getElementById("copyBtn"),
  batchBtn: document.getElementById("batchBtn"),
  batchList: document.getElementById("batchList"),
  clock: document.getElementById("clock"),
};

let currentName = "";

function reveal(text, options) {
  currentName = text;
  el.codenameText.classList.remove("idle", "reveal");
  // force reflow so the animation restarts
  void el.codenameText.offsetWidth;
  el.codenameText.classList.add("reveal");
  el.codenameText.textContent = text;
  el.meta.textContent =
    `REF: ${classification()} // GENERATED ${new Date().toISOString().slice(0, 10)}`;
  el.copyBtn.disabled = false;
  return options;
}

function handleGenerate() {
  reveal(generateCodeName({ suffix: true, code: true }));
}

async function handleCopy(text) {
  const value = text ?? currentName;
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement("textarea");
    ta.value = value;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

function handleBatch() {
  el.batchList.hidden = false;
  el.batchList.innerHTML = "";
  const used = new Set();
  let guard = 0;

  while (el.batchList.children.length < 6 && guard < 60) {
    guard++;
    const name = generateCodeName({ suffix: true });
    if (used.has(name)) continue;
    used.add(name);

    const item = document.createElement("div");
    item.className = "batch-item";

    const span = document.createElement("span");
    span.textContent = name;

    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "COPY";
    copy.addEventListener("click", () => {
      handleCopy(name);
      copy.textContent = "COPIED";
      setTimeout(() => (copy.textContent = "COPY"), 1200);
    });

    const use = document.createElement("button");
    use.type = "button";
    use.textContent = "SELECT";
    use.addEventListener("click", () => {
      reveal(name);
      el.batchList.hidden = true;
    });

    item.append(span, copy, use);
    el.batchList.appendChild(item);
  }
}

/* Clock (Zulu time) */
function tickClock() {
  const d = new Date();
  const z = d.toISOString().slice(11, 19) + "Z";
  el.clock.textContent = z;
}
setInterval(tickClock, 1000);
tickClock();

/* Events */
el.generateBtn.addEventListener("click", handleGenerate);
el.copyBtn.addEventListener("click", () => handleCopy());
el.batchBtn.addEventListener("click", handleBatch);

/* Keyboard shortcut: G to generate */
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA") handleGenerate();
  }
});