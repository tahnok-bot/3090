/*
 * NSA // Code Name Generator
 *
 * Word pools are drawn from naming conventions reported in the public record
 * (e.g. The Guardian / The Intercept / BBC coverage of the 2013 disclosures):
 *
 *   X-KEY series : X-KEYCALYPTRO, X-KEYCASSIDY, X-KEYMASTER, X-KEYBURNER,
 *                  X-KEYGRUM, X-KEYLUMBER, X-KEYSILVER
 *   Single words : STING, WARRIOR, BLINK, MOSSY, MISTY, PIRATE, FROG
 *   GCHQ-style   : QUARRY, BIRCH, HONEY, PRISM
 *
 * All generated names are random and are NOT actual programs.
 */

"use strict";

/* ------------------------------------------------------------------ */
/* Word pools                                                          */
/* (names marked // pr = present in the public record)                */
/* ------------------------------------------------------------------ */

const XKEY_WORDS = [
  // real X-KEY names (public record)
  "CALYPTRO", "CASSIDY", "MASTER", "BURNER", "GRUM", "LUMBER", "SILVER",
  // personal-name style
  "ASHFORD", "BENTLEY", "CROCKETT", "DUNLAP", "HARGROVE", "IRVINE",
  "KENDALL", "LONGWOOD", "MCCARTHY", "RYLANDS", "SUTTON", "WHITFIELD",
  "HAYES", "FOSTER", "GRIFFIN", "HOLLOWAY", "MACLEAN", "DARLING", "VANCE", "OAKLEY",
  // tool / verb style
  "ANVIL", "BOLT", "CANNON", "FORGE", "HINGE", "KITE", "LANTERN", "LOOM",
  "RIG", "SLED", "TONGUE", "WHEEL", "TAP", "ECHO",
  // material style
  "BRONZE", "COBALT", "COPPER", "IRON", "STEEL", "TITANIUM", "SAND",
  "STONE", "AMBER", "OCHRE",
  // technical style
  "CIPHER", "SPECTRA", "PULSAR", "VECTOR", "MATRIX", "NODE", "CELL",
  "LOOP", "PHASE", "RING", "BEACON", "PRISM",
];

const SINGLE_WORDS = [
  // real programs (public record)
  "STING", "WARRIOR", "BLINK", "MOSSY", "MISTY", "PIRATE", "FROG",
  "QUARRY", "BIRCH", "HONEY", "PRISM",
  // animal style
  "RAVEN", "CROW", "FALCON", "WOLVERINE", "MINK", "LYNX", "TOAD", "HAWK",
  "SABLE", "VULTURE",
  // weather / atmosphere style
  "HAZE", "FOG", "SLEET", "GUST",
  // object / place style
  "ANVIL", "BOLT", "SLED", "RIG", "KITE", "LANTERN", "CANNON", "FORGE",
  "DELTA", "KANSAS", "SARATOGA", "TULSA",
  // name style
  "HARGROVE", "IRVINE", "KENDALL", "SUTTON", "WHITFIELD", "HAYES",
  "FOSTER", "GRIFFIN",
  // misc single words
  "BULLET", "DART", "SHADOW", "WISP", "SILENT", "VEIL", "GHOST",
];

const OFFICES = [
  ["CNC", "Counterintelligence"],
  ["DSS", "Digital Signal Security"],
  ["SAC", "Signals Collection"],
  ["CNSA", "Communications Security"],
  ["SSA", "Signals Intelligence"],
  ["DCO", "Directorate of Cyber Operations"],
  ["CIO", "Computer Intelligence"],
];

const CLASSIFICATIONS = [
  "SECRET",
  "TOP SECRET",
  "TOP SECRET//SCI",
  "SECRET//CUI",
  "TOP SECRET//ORCON",
  "SECRET//SAINT",
  "TOP SECRET//NOFORN",
];

const REGIONS = [
  "the Middle East", "East Asia", "Western Europe", "South America",
  "West Africa", "the Pacific Rim", "the Caribbean", "Northern Europe",
  "Central Asia", "Southeast Asia",
];

const TARGETS = [
  "foreign diplomatic traffic", "commercial cloud providers",
  "mobile phone networks", "unclassified web traffic",
  "encrypted messaging platforms", "satellite downlinks",
  "financial transaction metadata", "foreign government radio",
];

const PROTOCOLS = [
  "SSL/TLS", "IPsec", "S/MIME", "VoIP", "SMS", "IMAP", "DTLS", "IKEv2",
];

const TASKING_TEMPLATES = [
  (r) => `Passive collection of IP traffic across ${r}.`,
  (r, t) => `Signals intelligence collection targeting ${t}.`,
  (r) => `Cryptanalysis of ${pick(PROTOCOLS)} traffic in ${r}.`,
  (r) => `Metadata retention of communications from ${r}.`,
  (r, t) => `Passive collection of ${t} in ${r}.`,
  (r, t) => `Interception and retention of ${t} across ${r}.`,
  (r, t) => `Long-term storage of metadata for ${t} in ${r}.`,
];

const DISTRO = ["CNC", "DSS", "SAC", "NSA", "DIA", "CIA", "FBI", "DoD", "GCHQ", "NRO"];

const PATTERN_INFO = {
  xkey: "X-KEY series — signals interception",
  project: "Project — foreign signals intelligence",
  bare: "Single-word program — signals collection",
  random: "Random — pattern unknown",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const $ = (id) => document.getElementById(id);

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN(arr, n) {
  const copy = [...arr];
  const out = [];
  while (out.length < n && copy.length) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function randomDate() {
  // 2001–2013, the era most discussed in the public record
  const start = Date.UTC(2001, 0, 1);
  const end = Date.UTC(2013, 11, 31);
  const d = new Date(start + Math.random() * (end - start));
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/* ------------------------------------------------------------------ */
/* Name generation                                                     */
/* ------------------------------------------------------------------ */

function generateName(pattern, suffix) {
  let name;

  switch (pattern) {
    case "xkey":
      name = `X-KEY${pick(XKEY_WORDS)}`;
      break;
    case "project":
      name = `PROJECT ${pick(SINGLE_WORDS)}`;
      break;
    case "bare":
      name = pick(SINGLE_WORDS);
      break;
    default:
      // "random" is resolved by generateDossier before this is called
      name = pick(SINGLE_WORDS);
      break;
  }

  if (suffix === "num") name += pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  if (suffix === "hex") name += pick(["A", "B", "C", "D", "E", "F"]);

  return name;
}

function generateDossier(pattern, suffix) {
  const resolved = pattern === "random" ? pick(["xkey", "project", "bare"]) : pattern;
  const name = generateName(resolved, suffix);

  const [office, officeFull] = pick(OFFICES);
  const region = pick(REGIONS);
  const target = pick(TARGETS);

  const tasking = pick(TASKING_TEMPLATES)(region, target);

  return {
    name,
    pattern: PATTERN_INFO[resolved],
    classification: pick(CLASSIFICATIONS),
    office: `${office} — ${officeFull}`,
    tasking,
    date: randomDate(),
    distro: pickN(DISTRO, 2 + Math.floor(Math.random() * 3)).join(", "),
  };
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

let currentDossier = null;
let scramblingTimer = null;

function renderDossier(d) {
  currentDossier = d;
  const nameEl = $("name");

  // brief scramble effect before the final name resolves
  cancelAnimationFrame(scramblingTimer);
  const final = d.name;
  const chars = "XKQWZMTPRSLVGHBFN73590";
  let ticks = 0;
  const total = 18;

  nameEl.classList.add("scrambling");
  scramblingTimer = requestAnimationFrame(function tick() {
    ticks++;
    if (ticks >= total) {
      nameEl.textContent = final;
      nameEl.classList.remove("scrambling");
      return;
    }
    const resolved = Math.floor((ticks / total) * final.length);
    let out = "";
    for (let i = 0; i < final.length; i++) {
      out += i < resolved ? final[i] : chars[Math.floor(Math.random() * chars.length)];
    }
    nameEl.textContent = out;
    requestAnimationFrame(tick);
  });

  $("f-pattern").textContent = d.pattern;
  $("f-class").textContent = d.classification;
  $("f-office").textContent = d.office;
  $("f-task").textContent = d.tasking;
  $("f-date").textContent = d.date;
  $("f-dist").textContent = d.distro;
  $("dossier").querySelector(".dossier-id").textContent =
    `REF: NSA//GEN/${Math.floor(Math.random() * 900000 + 100000)}`;
}

function addToLog(d) {
  const log = $("log");
  const li = document.createElement("li");
  const time = new Date();
  const t = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;

  const timeEl = document.createElement("span");
  timeEl.className = "time";
  timeEl.textContent = t;

  const nmEl = document.createElement("span");
  nmEl.className = "nm";
  nmEl.textContent = d.name;

  const metaEl = document.createElement("span");
  metaEl.className = "meta";
  metaEl.textContent = `${d.classification} // ${d.office.split(" — ")[0]}`;

  li.append(timeEl, nmEl, metaEl);
  log.prepend(li);
  while (log.children.length > 20) log.lastChild.remove();
}

function generate() {
  const pattern = document.querySelector("#patternSelect .opt.selected").dataset.pattern;
  const suffix = document.querySelector("#suffixSelect .opt.selected").dataset.suffix;
  const d = generateDossier(pattern, suffix);
  renderDossier(d);
  addToLog(d);
}

/* ------------------------------------------------------------------ */
/* Actions                                                             */
/* ------------------------------------------------------------------ */

function copyName() {
  if (!currentDossier) return;
  const text = currentDossier.name;
  const done = () => {
    const btn = $("btnCopy");
    const orig = btn.textContent;
    btn.textContent = "COPIED ✓";
    setTimeout(() => { btn.textContent = orig; }, 1200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(done);
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    done();
  }
}

function downloadFile() {
  if (!currentDossier) return;
  const d = currentDossier;
  const slug = d.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
  const body = [
    "NSA // CODE NAME GENERATOR — GENERATED FILE",
    "==================================================",
    `NAME:           ${d.name}`,
    `PATTERN:        ${d.pattern}`,
    `CLASSIFICATION: ${d.classification}`,
    `ORIGIN:         ${d.office}`,
    `TASKING:        ${d.tasking}`,
    `TASKING DATE:   ${d.date}`,
    `DISTRIBUTION:   ${d.distro}`,
    "",
    "NOTE: Generated name. Not an actual NSA or other",
    "intelligence agency program. For entertainment only.",
  ].join("\n");
  const blob = new Blob([body], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `codename-${slug}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ------------------------------------------------------------------ */
/* Wiring                                                              */
/* ------------------------------------------------------------------ */

function bindOptionGroup(id) {
  const group = $(id);
  group.addEventListener("click", (e) => {
    const btn = e.target.closest(".opt");
    if (!btn) return;
    group.querySelectorAll(".opt").forEach((o) => {
      o.classList.remove("selected");
      o.setAttribute("aria-checked", "false");
    });
    btn.classList.add("selected");
    btn.setAttribute("aria-checked", "true");
  });
}

bindOptionGroup("patternSelect");
bindOptionGroup("suffixSelect");

$("btnGen").addEventListener("click", generate);
$("btnCopy").addEventListener("click", copyName);
$("btnDownload").addEventListener("click", downloadFile);

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !["INPUT", "TEXTAREA", "BUTTON"].includes(document.activeElement.tagName)) {
    e.preventDefault();
    generate();
  }
});

/* init */
generate();
