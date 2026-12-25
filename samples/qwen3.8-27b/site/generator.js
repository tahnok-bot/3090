// CODENAME GENERATOR — purely client-side, no network calls.
"use strict";

const WORDS = {
  // First elements: colors, weather, metals, nature, abstract
  first: [
    "QUICK", "SILENT", "RED", "BLUE", "GOLDEN", "SILVER", "BLACK", "WHITE", "GREEN", "IRON",
    "STEEL", "COLD", "WARM", "DEEP", "HIDDEN", "LOST", "FALLEN", "RISING", "BURNING", "FROZEN",
    "PALE", "SHARP", "HOLLOW", "MIDNIGHT", "STORM", "STILL", "WILD", "HUMBLE", "NORTHERN", "DARK",
    "CRIMSON", "IVORY", "AMBER", "COBALT", "EMERALD", "ONYX", "PEARL", "COPPER", "BRONZE", "GRANITE",
    "TIDAL", "GHOST", "ECHO", "LANTERN", "BEACON", "ANCHOR", "BASTION", "SENTRY", "OUTPOST", "RELAY",
    "VELOCITY", "MERIDIAN", "EQUINOX", "SOLSTICE", "ZEPHYR", "BORAGE", "TUNDRA", "SIERRA", "DELTA", "VECTOR"
  ],
  // Second elements: animals, objects, places, tools
  second: [
    "LAKE", "HORSE", "SWAN", "EAGLE", "OWL", "WOLF", "TIGER", "SHARK", "FALCON", "HAWK",
    "ANVIL", "HAMMER", "SIEGE", "FORGE", "KILN", "LANCET", "DAGGER", "BOLT", "WHEEL", "GATE",
    "BRIDGE", "HARBOR", "HARBOUR", "CROSSING", "PASS", "SUMMIT", "RIDGE", "CANYON", "MESAS", "VALE",
    "ORCHID", "SAGE", "MAPLE", "CEDAR", "OAK", "WILLOW", "THISTLE", "LAUREL", "PINE", "SPRUCE",
    "MIRROR", "PRISM", "LENS", "DIAL", "COMPASS", "ASTROLABE", "TELESCOPE", "CIPHER", "LEDGER", "QUARRY",
    "OXIDE", "ISOTOPE", "SPECTRUM", "FREQUENCY", "INTERCEPT", "SIGNAL", "CARRIER", "PULSAR", "RELAY", "STATIC"
  ],
  // Third elements (optional): verbs / actions, for 3-word codenames
  third: [
    "FALL", "RISE", "STRIKE", "WATCH", "RUN", "FIRE", "SWEEP", "BROKEN", "RETURN", "ECHO",
    "DIVIDE", "CONVERGE", "AWAKEN", "RETREAT", "ADVANCE", "PURSUIT", "SILENCE", "GUARD", "SHADOW", "TEMPO"
  ]
};

const TYPE_LABELS = {
  operation: "OPERATION",
  project: "PROJECT",
  program: "PROGRAMME",
  mission: "MISSION",
  agent: "AGENT"
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Build a codename: FIRST SECOND [THIRD] (25% chance of third word)
// Agents get a single-word callsign-ish name.
function generate(type) {
  if (type === "agent") {
    return pick(WORDS.second).replace(/ES$/, "") || "SPY";
  }
  const parts = [pick(WORDS.first), pick(WORDS.second)];
  if (Math.random() < 0.25) parts.push(pick(WORDS.third));
  return parts.join(" ");
}

function refCode() {
  const n = String(Math.floor(Math.random() * 100000)).padStart(5, "0");
  return `NSA-11087-${n}`;
}

function filedDate() {
  const now = new Date();
  return now.toISOString().slice(0, 10);
}

// --- UI wiring ---
const $ = (id) => document.getElementById(id);

function render(type) {
  const name = generate(type);
  $("prefixLine").innerHTML = `<span class="stamp-tag">${TYPE_LABELS[type]}</span>`;
  $("codename").textContent = name;
  $("refcode").textContent = refCode();
  $("fdate").textContent = filedDate();
  $("resultCard").dataset.copy = `${TYPE_LABELS[type]} ${name}`;
}

function renderBatch(type) {
  const ul = $("batchList");
  ul.innerHTML = "";
  for (let i = 0; i < 10; i++) {
    const li = document.createElement("li");
    li.textContent = `${TYPE_LABELS[type]} ${generate(type)}`;
    ul.appendChild(li);
  }
  $("batchSection").hidden = false;
}

function copyResult() {
  const text = $("resultCard").dataset.copy || "";
  navigator.clipboard.writeText(text).then(() => {
    const btn = $("copyBtn");
    btn.textContent = "COPIED";
    setTimeout(() => (btn.textContent = "COPY"), 1200);
  });
}

$("generateBtn").addEventListener("click", () => render($("typeSelect").value));
$("typeSelect").addEventListener("change", (e) => render(e.target.value));
$("batchBtn").addEventListener("click", () => renderBatch($("typeSelect").value));
$("copyBtn").addEventListener("click", copyResult);

// Initial render
render("operation");
