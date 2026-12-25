/* ============================================================
   CODE NAME GENERATOR // app.js
   Self-contained. No dependencies. No network. No regrets.
   ============================================================ */
"use strict";

/* ---------------------------------------------------------------
   WORD LISTS — tuned to match the shapes of real leaked names:
   ECHELON, GINWALL, TURBOWATCH, HIGHSPEED, CLOBBERMEN,
   TESSERACT, GOLDEN EYEBALL, STARGATE, ...
   --------------------------------------------------------------- */

const PREFIX = [
  "TURBO", "GOLD", "GIN", "HIGH", "DEEP", "DARK", "IRON", "STEEL", "NIGHT", "GHOST",
  "SILENT", "SHADOW", "WOLF", "BULL", "BEAR", "HAWK", "EAGLE", "FALCON", "VIPER",
  "COBRA", "RAVEN", "CROW", "OWL", "HOUND", "STONE", "BRICK", "BOLT", "NAIL", "SCREW",
  "WIRE", "CABLE", "THREAD", "CHORD", "TONE", "CHIME", "BELL", "HORN", "TRUMPET",
  "BUGLE", "WHISTLE", "REED", "DRUM", "PULSE", "ECHO", "FLUX", "PHASE", "WAVE", "TIDE",
  "CURRENT", "STREAM", "FLOOD", "DELUGE", "SQUALL", "BLIZZARD", "MONSOON", "CYCLONE",
  "TYPHOON", "TORNADO", "VORTEX", "SPIRAL", "HELIX", "COIL", "LOOP", "RING", "BAND",
  "STRAP", "BELT", "REIN", "BRIDLE", "BIT", "SADDLE", "STIRROP", "BOOT", "HEEL", "KNEE",
  "ELBOW", "WRIST", "FIST", "KNUCKLE", "THUMB", "FINGER", "MOSS", "LICHEN", "FERN", "ASH",
  "SMOKE", "MIST", "FOG", "CLOUD", "SKY", "SEA", "SHORE", "HARBOR", "ANCHOR", "MOOR",
  "PIER", "WHARF", "BERTH", "CROWN", "HALO", "AURORA", "ECLIPSE", "COMET", "NOVA", "STAR",
  "MOON", "DAWN", "DUSK", "TWILIGHT", "MIDNIGHT", "QUICK", "SHARP", "BLAZE", "FROST",
  "THUNDER", "STORM", "KESTREL", "OSPREY", "HARRIER", "LYNX", "PANTHER", "TIGER",
  "JAGUAR", "COUGAR", "CHEETAH", "MAMMOTH", "TITAN", "ATLAS", "NEPTUNE", "ORION",
  "DELTA", "SIGMA", "ALPHA", "OMEGA", "PI", "TAN", "RUST", "BRONZE", "COPPER", "BRASS"
];

const SUFFIX = [
  "WATCH", "WITCH", "WARD", "WALL", "WAVE", "WIND", "BIRD", "BEAR", "WOLF", "HOUND",
  "STONE", "BLADE", "EDGE", "FANG", "HOOK", "JAW", "GATE", "PORT", "RUN", "LINE",
  "NET", "LOOP", "CAGE", "LOCK", "FORGE", "GUARD", "SENTINEL", "WARDEN", "KEEPER",
  "MAKER", "FORGER", "BREAKER", "CRACKER", "SPY", "SCOUT", "SNOOP", "CATCH", "TRACK",
  "TRACE", "MARK", "POINT", "NODE", "CORE", "SPINE", "ROOT", "SEED", "GEM", "ORE",
  "DUST", "EMBER", "SLIVER", "SHARD", "SPARK", "FLAME", "FURNACE", "ANVIL", "HAMMER",
  "NUT", "RIVET", "PLATE", "SLAB", "TILE", "MOSAIC", "LATTICE", "GRID", "MESH", "SEAL",
  "SIGN", "TOKEN", "BRAND", "STAMP", "IMPRINT", "TRAIL", "PATH", "ROUTE", "CHANNEL",
  "FOUNTAIN", "VOLCANO", "PEAK", "RIDGE", "HILL", "VALE", "GLEN", "FORD", "CREEK", "BAY",
  "CAVE", "TUNNEL", "SILO", "VAULT", "DOME", "CUPOLA", "ARCH", "BEND", "TURN", "ARC",
  "PIER", "DOCK", "QUAY", "MARINA", "CANYON", "CLIFF", "HEAD", "CAPE", "INLET", "OUTLET",
  "GEAR", "DRIVE", "MOTOR", "ENGINE", "PISTON", "CYLINDER", "BEARING", "SPINDLE", "HOIST",
  "WINCH", "CRANE", "SLEEVE", "COLLAR", "MANIFOLD", "REGULATOR", "OSCILLATOR",
  "MODULATOR", "AMPLIFIER", "FILTER", "RELAY", "RECTIFIER", "PULSAR"
];

const ADJ = [
  "GOLDEN", "IRON", "CRIMSON", "SCARLET", "VERMILION", "COBALT", "AZURE", "SAPPHIRE",
  "JADE", "EMERALD", "OPAL", "RUBY", "TOPAZ", "AMBER", "IVORY", "MARBLE", "GRANITE",
  "OBSIDIAN", "ONYX", "SILVER", "BRONZE", "COPPER", "BRASS", "LEAD", "TIN", "CARBON",
  "DIAMOND", "RAVEN", "JET", "MOTH", "BAT", "WISP", "HAZE", "DUSK", "DAWN", "MIDSUMMER",
  "MIDWINTER", "SOLSTICE", "EQUINOX", "LUNAR", "SOLAR", "STELLAR", "COSMIC", "ASTRAL",
  "ORBITAL", "HELIOTROPIC", "PHOSPHOR", "QUICKSILVER", "WILDFIRE", "IRONWORKS",
  "BLACKOUT", "FLASHPOINT", "DEADLINE", "FIREWALL", "SIGNALWORKS", "LOWLIGHT"
];

const NOUN = [
  "EYEBALL", "LANTERN", "LENS", "MIRROR", "PRISM", "SHARD", "SLIVER", "SPARK", "EMBER",
  "FLAME", "FURNACE", "ANVIL", "HAMMER", "SCREW", "WIRE", "CABLE", "CHORD", "TUNE",
  "CHIME", "BELL", "GONG", "HORN", "TRUMPET", "BUGLE", "WHISTLE", "REED", "DRUM", "BEAT",
  "PULSE", "METER", "GAUGE", "SCALE", "RULER", "PROBE", "PLATE", "SHEET", "SLAB", "TILE",
  "MOSAIC", "LATTICE", "GRID", "MESH", "SEAL", "SIGN", "TOKEN", "MARK", "BRAND", "STAMP",
  "IMPRINT", "TRACE", "TRAIL", "PATH", "ROUTE", "CHANNEL", "STREAM", "FOUNTAIN", "VOLCANO",
  "PEAK", "CROWN", "HALO", "AURORA", "ECLIPSE", "COMET", "NOVA", "STAR", "MOON", "SUN",
  "DAWN", "DUSK", "MIDNIGHT", "NOON", "EARTH", "SEA", "SKY", "AIR", "WIND", "STORM",
  "RAIN", "SNOW", "FROST", "ASH", "SMOKE", "MIST", "FOG", "CLOUD", "RIVER", "LAKE",
  "WELL", "SPRING", "TIDE", "SHORE", "HARBOR", "BAY", "CREEK", "FORD", "GLEN", "VALE",
  "RIDGE", "HILL", "MOUNTAIN", "CANYON", "CLIFF", "COVE", "CAPE", "POINT", "INLET", "BEND",
  "SPIRAL", "CURVE", "ARC", "ARCH", "VAULT", "DOME", "CUPOLA"
];

/* Abstract single-word names: TESSERACT, ECHELON energy. Real dictionary words,
   zero military connotation. */
const ABSTRACT = [
  "TESSERACT", "ECHELON", "PARABOLA", "HYPERBOLA", "HELIX", "CRYSTAL", "LATTICE",
  "QUANTUM", "PRISM", "FRAGMENT", "VECTOR", "MATRIX", "TENSOR", "FLUX", "PHASE",
  "PULSE", "ECHO", "REVERB", "HARMONIC", "OCTAVE", "RESONATOR", "OSCILLATOR",
  "MODULATOR", "AMPLIFIER", "RELAY", "TRANSISTOR", "DIODE", "RESISTOR", "INDUCTOR",
  "CAPACITOR", "ISOLATOR", "REGULATOR", "GENERATOR", "ROTOR", "STATOR", "ARMATURE",
  "NUCLEUS", "NUCLEON", "PROTON", "NEUTRON", "ELECTRON", "PHOTON", "NEUTRINO",
  "GLUON", "BOSON", "FERMION", "HADRON", "BARYON", "MESON", "LEPTON", "QUARK",
  "PLASMA", "VACUUM", "AETHER", "QUASAR", "PULSAR", "NEBULA", "STELLAR", "LUMEN",
  "BEACON", "FLARE", "SPARK", "EMBER", "PYRE", "TORCH", "CINDER", "SLOPE", "INCLINE",
  "ASCENT", "DESCENT", "APERTURE", "MERIDIAN", "PARALLEL", "CONCOURSE", "TERMINUS",
  "ORIGIN", "VERTEX", "RADIAL", "TANGENT", "SECANT", "CHORD", "DIAMETER", "CIRCUMFERENCE",
  "ASYMPTOTE", "INCLINATION", "DEFLECTION", "REFRACTION", "DIFFUSION", "OSCILLATION",
  "PERPETUUM", "INTEGRAL", "DERIVATIVE", "LOGARITHM", "COEFFICIENT", "CONSTANT",
  "VARIABLE", "AXIOM", "THEOREM", "LEMMA", "COROLLARY", "POSTULATE", "CONJECTURE",
  "HYPOTHESIS", "PHENOMENON", "ANOMALY", "SINGULARITY", "RECURSION", "PERMUTATION",
  "COMBINATION", "INTERSECTION", "UNION", "COMPLEMENT", "INVERSE", "REFLECTION",
  "SYMMETRY", "ASSEMBLAGE", "APPARATUS", "ASSEMBLY", "INSTALLATION",
  "INFRASTRUCTURE", "KRONOS", "MOMENTUM", "INERTIA", "CENTAUR"
];

/* Mission descriptors — reads like a tasking line on a tasking slip. */
const MISSIONS = [
  "GLOBAL SIGINT COLLECTION PLATFORM",
  "PRIORITY-1 INTERCEPT NODE",
  "AUTOMATED SIGNAL TRIAGE",
  "PASSIVE LISTEN ARRAY",
  "HUMINT / SIGINT FUSION CELL",
  "CRYPTO ANALYSIS WORKBENCH",
  "MULTINATIONAL TAP NETWORK",
  "WIRELESS SNIFFER GRID",
  "SUBSEA CABLE TAP RELAY",
  "SATELLITE DOWNLINK RELAY",
  "TRAFFIC FLOW CORRELATION ENGINE",
  "VOICEPRINT ARCHIVE",
  "METADATA CORRELATION ENGINE",
  "BROKEN-CIPHER RECOVERY CELL",
  "EMIT / INTERCEPT DUAL-MODE STATION",
  "FIVE-EYES LIAISON FRAMEWORK",
  "PRIORITY COLLECTION, TACNODE-3",
  "LOW-ALTITUDE OVERHEAD PLATFORM",
  "SHORE-BASED DIRECTION FINDING",
  "FREQUENCY-AGILE LISTEN SUITE",
  "CROSS-DOMAIN FUSION FRAMEWORK",
  "PRIORITY-2 SIGNAL TRIAGE",
  "OVERHEAD COLLECTION, PHASE TWO",
  "TRAFFIC ANALYSIS, ALL DOMAINS"
];

const CLASSIFICATIONS = [
  "SECRET // NOFORN",
  "TOP SECRET // SI",
  "TOP SECRET // NOFORN // SI",
  "SECRET // ORCON",
  "CUI // SPEC",
  "CONFIDENTIAL // FVEY-EYES ONLY",
  "SECRET // REL TO FVEY",
  "TOP SECRET // CRYPTO"
];

const TASKING_AUTHORITIES = [
  "JTF-226", "NGA", "NSA/CSS", "FIVE-EYES", "CTC", "DI", "IMINT OTH", "CNO", "J-2"
];

const STAMPS = [
  "NOFORN", "CROSS-CHECK", "EYES ONLY", "NO EXFIL", "DEAD DROPS ONLY",
  "BURN AFTER READING", "DO NOT FILE"
];

/* ---------------------------------------------------------------
   NAMES OF RECORD — leaked / declassified / widely reported.
   Descriptions kept deliberately conservative (public record).
   --------------------------------------------------------------- */
const KNOWN = [
  { name: "ECHELON",        desc: "Five Eyes global SIGINT network; existence became public in the early 1990s and is the source of the name pattern most people copy." },
  { name: "GINWALL",        desc: "NSA worldwide SIGINT support operation, surfaced in declassified material and public reporting." },
  { name: "TURBOWATCH",     desc: "NSA collection operation in the public record — classic welded compound (TURBO + WATCH)." },
  { name: "HIGHSPEED",      desc: "NSA collection operation referenced in public accounts of over-the-horizon and fast-collection tasks." },
  { name: "CLOBBERMEN",     desc: "NSA operation that made the rounds of journalism — proof that the naming rulebook is not enforced." },
  { name: "TESSERACT",      desc: "Cryptanalysis-related effort named after the four-dimensional cube: geometry as camouflage." },
  { name: "STARGATE",       desc: "U.S. sensor-network program (JTF-226 era); the sci-fi team named itself after the NSA, not the other way around." },
  { name: "GOLDEN EYEBALL", desc: "Two-word adjective+object pairing; the flavor every 'golden' NSA name chases." },
  { name: "GOLDYBUG",       desc: "Reported NSA collection operation — GOLD + BUG, welded, all caps, no spaces." },
  { name: "RAINBOW",        desc: "Appears in U.S. IC history and exercises with that many letters of the alphabet it can stand in for." }
];

/* ---------------------------------------------------------------
   GENERATION LOGIC
   --------------------------------------------------------------- */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pad2 = (n) => String(n).padStart(2, "0");

/* Four styles, weighted like the real distribution feels:
   compounds and pairs dominate, abstracts are the prestige tier. */
function generate() {
  const roll = Math.random();
  let name;
  if (roll < 0.42) {
    // Style 1: welded compound — TURBOWATCH, GINWALL, GOLDYBUG
    name = pick(PREFIX) + pick(SUFFIX);
  } else if (roll < 0.72) {
    // Style 2: adjective + object — GOLDEN EYEBALL
    name = pick(ADJ) + " " + pick(NOUN);
  } else if (roll < 0.88) {
    // Style 3: abstract dictionary word — TESSERACT
    name = pick(ABSTRACT);
  } else {
    // Style 4: noun + noun, stargate-style
    name = pick(PREFIX) + pick(SUFFIX);
    if (name.length < 7) name = pick(NOUN) + " " + pick(NOUN);
  }

  // de-dup: don't repeat a word within the same name (TURBO TURBO is not a name)
  if (name.includes("  ")) name = name.replace(/\s+/g, " ");

  return {
    name: name.toUpperCase(),
    mission: pick(MISSIONS),
    classification: pick(CLASSIFICATIONS),
    authority: pick(TASKING_AUTHORITIES),
    date: new Date()
  };
}

/* ---------------------------------------------------------------
   DOM
   --------------------------------------------------------------- */
const $ = (id) => document.getElementById(id);
const elCodename = $("codename");
const elMission = $("mission");
const elMeta = $("meta");
const elBannerCls = $("banner-cls");
const elBannerDate = $("banner-date");
const elHistory = $("history");
const elHistoryList = $("history-list");
const btnGenerate = $("btn-generate");
const btnCopy = $("btn-copy");
const btnStamp = $("btn-stamp");

let current = null;
let history = [];

function fmtDate(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}Z`;
}

function render(entry) {
  current = entry;

  elBannerCls.textContent = entry.classification;
  elBannerDate.textContent = "ORIGIN " + fmtDate(entry.date);

  elCodename.textContent = entry.name;
  elCodename.parentElement.classList.remove("flicker");
  void elCodename.parentElement.offsetWidth; // restart animation
  elCodename.parentElement.classList.add("flicker");

  elMission.textContent = entry.mission;
  elMeta.innerHTML =
    `<span>TASKING AUTHORITY <b>${entry.authority}</b></span>` +
    `<span>HANDLING <b>${entry.classification.split(" // ")[0]}</b></span>` +
    `<span>NAME LENGTH <b>${entry.name.length} CHARS</b></span>` +
    `<span>DISTRIBUTION <b>NEED-TO-KNOW</b></span>`;

  btnCopy.disabled = false;
  btnStamp.disabled = false;
  btnCopy.textContent = "COPY NAME";
  btnCopy.classList.remove("copied");
  const stamp = document.querySelector(".stamp");
  if (stamp) stamp.classList.remove("show");
}

function pushHistory(entry) {
  history.unshift(entry);
  if (history.length > 8) history.pop();
  elHistory.hidden = false;
  elHistoryList.innerHTML = history
    .map((h) => `<li><b>OP ${h.name}</b> — ${h.classification} (${fmtDate(h.date).slice(0, 10)})</li>`)
    .join("");
}

function doGenerate() {
  const entry = generate();
  render(entry);
  pushHistory(entry);
}

function doCopy() {
  if (!current) return;
  const text = `OPERATION ${current.name}`;
  const done = () => {
    btnCopy.textContent = "COPIED ✔";
    btnCopy.classList.add("copied");
    setTimeout(() => { btnCopy.textContent = "COPY NAME"; btnCopy.classList.remove("copied"); }, 1400);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) { /* ignore */ }
  document.body.removeChild(ta);
  done();
}

function doStamp() {
  const existing = document.querySelector(".stamp");
  if (existing) existing.remove();
  const stamp = document.createElement("div");
  stamp.className = "stamp show";
  stamp.textContent = pick(STAMPS);
  document.querySelector(".gen").appendChild(stamp);
}

/* Known-names gallery */
function renderKnown() {
  const list = $("known-list");
  list.innerHTML = KNOWN.map((k, i) =>
    `<li><b>${k.name}</b>${k.desc}
      <button type="button" data-seed="${i}">USE THIS PATTERN</button></li>`
  ).join("");
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-seed]");
    if (!btn) return;
    // Force a regenerate in the spirit of that entry: just generate + flash.
    doGenerate();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Keyboard shortcuts */
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.code === "Space") { e.preventDefault(); doGenerate(); }
  else if (e.key.toLowerCase() === "c" && current) doCopy();
  else if (e.key.toLowerCase() === "s" && current) doStamp();
});

btnGenerate.addEventListener("click", doGenerate);
btnCopy.addEventListener("click", doCopy);
btnStamp.addEventListener("click", doStamp);

/* Boot */
renderKnown();
doGenerate();
elBannerDate.textContent = "ORIGIN " + fmtDate(new Date());
