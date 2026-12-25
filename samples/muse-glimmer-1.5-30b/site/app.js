"use strict";

/* =====================================================================
   CODE NAME FORGE — fictional generator.
   All names are invented at runtime from word banks inspired by the
   *habits* visible in publicly reported codenames. It contains no
   classified, stolen or non-public material.
   ===================================================================== */

/* ---------- Real, publicly reported names: NEVER generate these ---------- */
const BLACKLIST = new Set([
  "MUSCULAR","TEMPORA","PRISM","XKEYSCORE","UPSTREAM","TURMOIL","JEDI MIND TRICKS",
  "TAO","BULLRUN","PINWALE","GUMTAP","ECHELON","EQUATION GROUP","QUANTUMINSERT",
  "EPIC THUNDER","DARK SABRE","MYSTIC","SEALION","BULLFROG","FRANKENSTEIN",
  "AURORA","CHORUS","CRASHOVERRIDE","TRITON","EQUATION","VOLUNTEER","SHADOWBROKER"
]);

/* ---------- Word banks (invented / generic vocabulary) ---------- */
const MEANINGS = {
  DARK:"shadow, low visibility", SILENT:"quiet, noiseless", HOLLOW:"empty shell, disguise",
  IRON:"hard, industrial", CRIMSON:"deep red, alarm", VELVET:"soft, deceptive smoothness",
  WINTER:"cold, dormant season", MIDNIGHT:"deepest night", SOLAR:"sun, energy",
  LUNAR:"moon, night cycles", GLASS:"transparent, brittle", HIDDEN:"concealed",
  QUIET:"low-profile", BRASS:"metal, institutional", COPPER:"signal wire, metal",
  SCARLET:"bright red", ONYX:"black stone", PAPER:"documents, forgery", AMBER:"warning colour",
  IVORY:"pale, official", EMBER:"smouldering coal", FROST:"thin ice, cold",
  MARBLE:"stone, permanence", STEEL:"hardened metal", RUST:"aged, decayed", JADE:"green stone",
  ANCIENT:"old, established", ETERNAL:"enduring", HOLLOWED:"hollowed out",
  HARBOR:"shelter, port of entry", LANTERN:"small light, beacon", FALCON:"fast raptor",
  THUNDER:"loud, sudden force", SABRE:"curved blade", ARCHIVE:"storehouse of records",
  CURRENT:"flow, stream", MIRROR:"reflection, duplication", RELAY:"passing a signal onward",
  BEACON:"signal light", LEDGER:"book of accounts", QUILL:"pen, inscription",
  TEMPEST:"violent weather", VECTOR:"direction of travel", SIGNAL:"message, transmission",
  ENIGMA:"puzzle, cipher", ATLAS:"maps, reference", COMPASS:"navigation", ANCHOR:"holding fast",
  FERRY:"carrying across", WATCH:"vigilance", KEEP:"fortress, retention",
  CHRONICLE:"recorded history", MANUSCRIPT:"handwritten document", LEDGER2:"accounts",
  KESTREL:"small, swift falcon", MANTIS:"ambush predator", COYOTE:"adaptive survivor",
  LYNX:"quiet, sharp-eared hunter", OTTER:"swimmer, diver", RAVEN:"omen, watcher",
  WOLF:"pack hunter", HORNET:"stinging defence", VIPER:"venomous strike", HERON:"wading watcher",
  MARMOT:"burrowing sentinel", BADGER:"digging persistence", FERRET:"narrow passages",
  IBEX:"climber, sure-footed", OCELOT:"spotted, silent hunter", SERVAL:"long-legged hunter",
  MOLE:"underground, unseen", SHREW:"small, persistent", TAPIR:"rare, shy", QUOLL:"nocturnal hunter",
  NET:"web, interconnection", WIRE:"signal path, copper line", PATH:"route of travel",
  LOCK:"secrecy, access control", FATE:"destiny, consequence", EYE:"observation",
  WAVE:"signal, tide", CODE:"cipher, instruction", LINE:"channel, front",
  GATE:"entry point", MARK:"sign, identifier", CRAFT:"workmanship, vessel",
  KEY:"access", SHELL:"outer casing, disguise", FORGE:"making, fabrication",
  STAR:"distant light, guide", BONE:"structure, skeleton", STONE:"hard, permanent",
  LUMEN:"unit of light", AETHER:"classical upper air", VESPER:"evening star",
  NOCTURNE:"night piece", HALCYON:"calm, golden age", BOREAL:"northern", CADENT:"rhythmic",
  TESSERA:"small tile, mosaic piece", UMBRA:"shadow", LUCENT:"glowing",
  SOMNIUM:"dream", FULGUR:"lightning", PULSAR:"pulsing star", QUASAR:"distant quasar",
  HELION:"sun-centred", MERIDIAN:"great circle, noon", PANTHEON:"hall of gods",
  LABYRINTH:"maze", MAELSTROM:"whirlpool", CYGNUS:"constellation", LYRA:"constellation",
  VEGA:"bright star", ORION:"hunter constellation", PHAETHON:"sun-charioteer",
  CALLISTO:"moon", EUROPA:"moon", TITANIA:"moon / fairy queen", OBERON:"king of fairies",
  SKADI:"winter goddess", FREYJA:"goddess of love & war", IDUNN:"keeper of youth",
  SIGYN:"loyalty figure", BRUNHILD:"shieldmaiden", VALKYRIE:"chooser of the slain",
  NIGHTINGALE:"night singer", WHISPER:"barely audible", SILENCE:"absence of sound",
  PHANTOM:"ghostly presence", SPECTER:"haunting figure", SABLE:"black animal / fur",
  RAPTOR:"bird of prey", VESPERTINE:"of the evening", VORTEX:"swirling centre",
  CORONA:"crown, halo", SOLACE:"comfort", LACRIMA:"tear", SERPENS:"serpent constellation",
  HYDRA:"water serpent", PEGASUS:"winged horse", ANDROMEDA:"princess constellation",
  CASSIOPEIA:"vanity constellation", PERSEUS:"hero constellation", ORPHEUS:"musician",
  EURYDICE:"the pursued", DAPHNE:"laurel nymph", CALYPSO:"sea nymph", ARETHUSA:"spring nymph",
  NEMESIS:"retribution", PALLAS:"wise Athena", HEBE:"youth cupbearer", EGERIA:"sibyl",
  CHORUS:"group voice", MIMIR:"wisdom well", NOCT:"night (Latin root)", SOL:"sun (Latin root)",
  LUN:"moon (Latin root)", AETH:"upper air (Latin root)", SOMNI:"dream (Latin root)",
  FULG:"lightning (Latin root)", PULS:"pulse (Latin root)", VORT:"whirl (Latin root)",
  VESPER:"evening (Latin root)", ION:"-ion suffix, charged particle", UM:"-um suffix, thing",
  IS:"-is suffix, feminine form", A:"-a suffix, classical form", ES:"-es suffix, plural / classical",
  INE:"-ine suffix, of a kind"
};

const ADJECTIVES = ["DARK","SILENT","HOLLOW","IRON","CRIMSON","VELVET","WINTER","MIDNIGHT",
  "SOLAR","LUNAR","GLASS","HIDDEN","QUIET","BRASS","COPPER","SCARLET","ONYX","PAPER",
  "AMBER","IVORY","EMBER","FROST","MARBLE","STEEL","RUST","JADE","ANCIENT","ETERNAL"];

const NOUNS = ["HARBOR","LANTERN","FALCON","THUNDER","SABRE","ARCHIVE","CURRENT","MIRROR",
  "RELAY","BEACON","LEDGER","QUILL","TEMPEST","VECTOR","SIGNAL","ENIGMA","ATLAS","COMPASS",
  "ANCHOR","FERRY","WATCH","KEEP","CHRONICLE","MANUSCRIPT"];

const ANIMALS = ["KESTREL","MANTIS","COYOTE","LYNX","OTTER","RAVEN","WOLF","HORNET","VIPER",
  "HERON","MARMOT","BADGER","FERRET","IBEX","OCELOT","SERVAL","MOLE","SHREW","TAPIR","QUOLL"];

const ROOTS = ["STAR","IRON","GLASS","PAPER","BONE","STONE","WINTER","COPPER","BRASS",
  "LUMEN","AETHER","FROST","EMBER","JADE","STEEL"];

const SUFFIXES = ["NET","WIRE","PATH","LOCK","FATE","EYE","WAVE","CODE","LINE","GATE",
  "MARK","CRAFT","KEY","SHELL","FORGE"];

const X_CORES = ["PHANTOM","SPECTER","VECTOR","HARBOR","LEDGER","SABLE","QUILL","TEMPEST",
  "RAPTOR","ENIGMA","SIGNAL","VESPER","ONYX","KESTREL","ARCHIVE","RELAY","COMPASS","FERRY",
  "MIRROR","ANCHOR","BEACON","LANTERN","WATCH","MARBLE","CHRONICLE","SERVAL"];

const STANDALONE = ["LUMEN","VESPER","HALCYON","BOREAL","CADENT","TESSERA","UMBRA","LUCENT",
  "NOCTURNE","AETHER","SOMNIUM","FULGUR","PULSAR","QUASAR","HELION","MERIDIAN","PANTHEON",
  "LABYRINTH","MAELSTROM","CYGNUS","LYRA","VEGA","ORION","PHAETHON","CALLISTO","EUROPA",
  "TITANIA","OBERON","SKADI","FREYJA","IDUNN","SIGYN","BRUNHILD","VALKYRIE","NIGHTINGALE",
  "WHISPER","SILENCE","MIMIR"];

const LATIN_WORDS = ["NOCTURNE","VESPERTINE","AETHER","SOMNIUM","FULGUR","LUCENT","VORTEX",
  "CORONA","SOLACE","LACRIMA","SERPENS","HYDRA","PEGASUS","ANDROMEDA","CASSIOPEIA","PERSEUS",
  "ORPHEUS","EURYDICE","DAPHNE","CALYPSO","ARETHUSA","NEMESIS","PALLAS","HEBE","EGERIA","MIMIR"];

const LATIN_ROOTS = [
  {root:"NOCT", suffixes:["URNE","ION","US","AL"]},
  {root:"VESPER", suffixes:["INE","US","AL"]},
  {root:"SOL", suffixes:["UM","IS","INE"]},
  {root:"LUN", suffixes:["AR","A","INE"]},
  {root:"AETH", suffixes:["ER","UM"]},
  {root:"SOMNI", suffixes:["UM","US","A"]},
  {root:"FULG", suffixes:["UR","OR","INE"]},
  {root:"PULS", suffixes:["AR","ION","US"]},
  {root:"VORT", suffixes:["EX","ICE"]},
];

const COMPARTMENTS = ["TOP SECRET // SI (SIMULATED)","SECRET // REL TO FVEY (SIMULATED)",
  "TOP SECRET // NOFORN (SIMULATED)","SECRET // EYES ONLY (SIMULATED)","UNCLASSIFIED // FICT (SIMULATED)"];
const STATUSES = ["ACTIVE (SIMULATED)","DORMANT (SIMULATED)","EYES ONLY (SIMULATED)","LEGACY (SIMULATED)","UNDER REVIEW (SIMULATED)"];

const PATTERNS = [
  { id:"single", label:"SINGLE WORD", formula:"ONE evocative word",
    desc:"One abstract, Latin-flavoured or mythic noun doing all the work.",
    examples:["MUSCULAR","TEMPORA","PINWALE","QUANTUM"], note:"single evocative word" },
  { id:"pair", label:"TWO-WORD PAIR", formula:"ADJECTIVE + NOUN",
    desc:"A colour, mood or material bolted onto a concrete object — blade, lantern, harbour.",
    examples:["DARK SABRE","JEDI MIND TRICKS","EPIC THUNDER"], note:"two-word adjective–noun pairing" },
  { id:"xword", label:"X-PREFIX", formula:"X + core word",
    desc:"An X in front turns an ordinary word into a project. The most recognisable shorthand in the record.",
    examples:["XKEYSCORE"], note:"X-prefixed shorthand" },
  { id:"mashup", label:"ANIMAL / TECH MASHUP", formula:"ANIMAL (or material) + tech suffix",
    desc:"Nature fused with engineering: a bird, beast or mineral plus NET, WIRE, GATE, LOCK.",
    examples:["PINWALE","GUMTAP","WINTERS"], note:"animal or material fused with technology" },
  { id:"latin", label:"LATIN / CLASSICAL", formula:"Latin root + classical suffix",
    desc:"Borrowed antiquity — evenings, dreams, lightning and gods, used to sound timeless and unthreatening.",
    examples:["TEMPORA","MUSCULAR"], note:"Latin / classical abstraction" },
];

const THEMES = [
  { id:"any", label:"FULL ARCHIVE", desc:"Any pattern, any flavour. The full mash-up menu.",
    patterns:["single","pair","xword","mashup","latin"], prefix:"GEN", focus:"targets somewhere in the dark" },
  { id:"classic", label:"LEAKED CLASSIC (2013)", desc:"The 2013-disclosure sound: big programmes, abstractions and X-prefixed projects.",
    patterns:["single","pair","xword","latin"], prefix:"2013", focus:"large-scale collection and analysis programmes" },
  { id:"tao", label:"TAO / ACCESS", desc:"Tailored-access flavour: animals, materials and tools built for getting in and staying in.",
    patterns:["mashup","pair","xword","single"], prefix:"TAO", focus:"gaining trusted access to a target network" },
  { id:"collection", label:"COLLECTION / UPSTREAM", desc:"Bulk signals traffic: harbours, currents, relays and other plumbing metaphors.",
    patterns:["pair","single","latin","xword"], prefix:"COL", focus:"collecting and sorting bulk signals traffic" },
  { id:"implant", label:"IMPLANT / MALWARE", desc:"Resident software with animal names: quiet, persistent, hard to spot.",
    patterns:["mashup","single","xword"], prefix:"IMP", focus:"persistent, low-profile residence inside a system" },
  { id:"vault7", label:"VAULT 7 STYLE", desc:"Tooling-and-exploit flavour from the 2017 release era: punchy pairs and fused compounds.",
    patterns:["pair","mashup","single","xword"], prefix:"V7", focus:"hands-on exploitation and tooling" },
  { id:"mythic", label:"MYTHIC / CLASSICAL", desc:"Gods, constellations and evening stars. Timeless, vague, deniable.",
    patterns:["pair","latin","single"], prefix:"MYTH", focus:"long-running, semi-legendary operations" },
];

const RECORD = [
  { name:"MUSCULAR", year:"2013", kind:"Collection", note:"Publicly reported as a bulk-collection operation using internet infrastructure." },
  { name:"TEMPORA", year:"2013", kind:"Collection", note:"Reported as a GCHQ / NSA programme for intercepting internet traffic." },
  { name:"PRISM", year:"2013", kind:"Programme", note:"Widely reported programme name tied to compelled data requests from US tech firms." },
  { name:"XKEYSCORE", year:"2013", kind:"Search system", note:"Reported as a vast intelligence-search system with access to intercepted traffic." },
  { name:"UPSTREAM", year:"2013", kind:"Collection", note:"Reported as the name for bulk upstream internet collection." },
  { name:"TURMOIL", year:"2013", kind:"Programme", note:"Reported as a programme supplying mass-surveillance tools to agencies." },
  { name:"JEDI MIND TRICKS", year:"2013", kind:"Exploit team", note:"Reported as the name of an NSA exploit-development group." },
  { name:"TAO", year:"2013", kind:"Unit", note:"Tailored Access Operations — reported as the unit for targeted intrusion operations." },
  { name:"BULLRUN", year:"2013", kind:"Programme", note:"Reported as a programme aiming to weaken or bypass encryption." },
  { name:"PINWALE", year:"2013", kind:"Implant", note:"One of several implants named in reporting on NSA capabilities." },
  { name:"GUMTAP", year:"2013", kind:"Implant", note:"Another implant named in the same body of reporting." },
  { name:"ECHELON", year:"1990s–2013", kind:"Network", note:"Long-standing public name for an allied signals-intelligence network." },
  { name:"EQUATION GROUP", year:"2015+", kind:"Hacking group", note:"Group publicly identified by researchers; widely attributed in reporting to NSA-linked activity." },
];

/* ---------- RNG (seeded, deterministic) ---------- */
function fnv1a(str){
  let h = 0x811c9dc5;
  for (let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}
function mulberry32(seed){
  let a = seed >>> 0;
  return function(){
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randomSeed(){ return Math.random().toString(16).slice(2,10).toUpperCase(); }
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const pickDistinct = (arr, rng, exclude) => {
  let v; do { v = pick(arr, rng); } while (v === exclude && arr.length > 1);
  return v;
};
const meaning = (word, fallback) => MEANINGS[word] || fallback || "evocative vocabulary";

function syllabify(word){
  const parts = word.match(/[^AEIOU]*[AEIOU][^AEIOU]*/g) || [word];
  return parts.join("-").toLowerCase();
}

/* ---------- Generation ---------- */
function generateCore(patternId, rng){
  switch(patternId){
    case "single": {
      const w = pick(STANDALONE, rng);
      return { name:w, kind:"PROGRAMME",
        parts:[{ text:w, meaning: meaning(w, "evocative standalone noun") }] };
    }
    case "pair": {
      const a = pick(ADJECTIVES, rng), n = pickDistinct(NOUNS, rng, a);
      return { name:`${a} ${n}`, kind:"OPERATION",
        parts:[{ text:a, meaning:meaning(a) }, { text:n, meaning:meaning(n) }] };
    }
    case "xword": {
      const c = pick(X_CORES, rng);
      return { name:`X${c}`, kind:"PROJECT",
        parts:[{ text:"X", meaning:"shorthand / project prefix, as in publicly reported X-named systems" },
               { text:c, meaning:meaning(c) }] };
    }
    case "mashup": {
      const base = rng() < 0.6 ? pick(ANIMALS, rng) : pick(ROOTS, rng);
      const suf = pickDistinct(SUFFIXES, rng, base);
      return { name:`${base}${suf}`, kind:"IMPLANT",
        parts:[{ text:base, meaning:meaning(base, "animal or material — the nature half") },
               { text:suf, meaning:meaning(suf) }] };
    }
    case "latin": {
      if (rng() < 0.5){
        const w = pick(LATIN_WORDS, rng);
        return { name:w, kind:"PROGRAMME",
          parts:[{ text:w, meaning:meaning(w, "Latin / classical abstraction") }] };
      }
      const r = pick(LATIN_ROOTS, rng);
      const suf = pick(r.suffixes, rng);
      const name = `${r.root}${suf}`;
      return { name, kind:"PROGRAMME",
        parts:[{ text:r.root, meaning:meaning(r.root, "Latin / classical root") },
               { text:suf, meaning:meaning(suf, "classical suffix") }] };
    }
    default: return generateCore("single", rng);
  }
}

function describe(result, theme, pattern){
  const templates = [
    `Assessed (fictionally) as a ${result.kind.toLowerCase()} oriented toward ${theme.focus}. Its name borrows the ${pattern.note} — the sort of label that appears in public reporting, but this one was invented just now by a word-mashing script.`,
    `No record of ${result.name} exists in any public source this tool knows about — because the Forge made it up. In a story, it could be a ${result.kind.toLowerCase()} for ${theme.focus}; the ${pattern.note} gives it instant, deniable plausibility.`,
    `Filed under ${result.kind} with a ${pattern.note}. Public reporting loves names like this: suggestive, classical or animal-flavoured, and vague enough that nobody can tell what it does from the label alone. This one does nothing at all.`,
    `A ${result.kind.toLowerCase()} in the ${theme.label.toLowerCase()} style. ${pattern.desc} This instance is freshly minted fiction — useful for fiction, tabletop campaigns, and screenshotting under a REDACT button.`
  ];
  return pick(templates, Math.random);
}

function generate(themeId, patternId, seedStr){
  const theme = THEMES.find(t=>t.id===themeId) || THEMES[0];
  const allowed = patternId === "any" ? theme.patterns : [patternId];
  const seed = (seedStr || "").trim() || randomSeed();
  const rng = mulberry32(fnv1a(`${theme.id}|${patternId}|${seed}`));

  let core, usedPatternId = allowed[0], tries = 0;
  do {
    usedPatternId = pick(allowed, rng);
    core = generateCore(usedPatternId, rng);
    tries++;
  } while (BLACKLIST.has(core.name) && tries < 60);
  const pattern = PATTERNS.find(p=>p.id===usedPatternId) || PATTERNS[0];

  const hex = () => Math.floor(rng()*0xFFFF).toString(16).toUpperCase().padStart(4,"0");
  const designation = `${theme.prefix}-${hex()}-${String(Math.floor(rng()*90)+10)}${Math.floor(rng()*10)}`;

  return {
    name: core.name, kind: core.kind, theme: theme.id, themeLabel: theme.label,
    pattern: pattern.id, patternLabel: pattern.label, parts: core.parts,
    pronunciation: core.parts.map(p=>p.text).map(syllabify).join(" · "),
    description: describe(core, theme, pattern),
    designation, fileNo: `NSA-SIM/${theme.prefix}/${designation}`,
    compartment: pick(COMPARTMENTS, rng), status: pick(STATUSES, rng),
    seed, time: new Date().toLocaleString()
  };
}

/* ---------- State & DOM ---------- */
const $ = id => document.getElementById(id);
let currentTheme = "any", currentPattern = "any", currentResult = null, redacted = false;
let history = [];
try { history = JSON.parse(localStorage.getItem("cnf-history") || "[]"); } catch(e){ history = []; }

function saveHistory(){
  try { localStorage.setItem("cnf-history", JSON.stringify(history.slice(0,20))); } catch(e){}
}

function toast(msg){
  const t = $("toast"); t.textContent = msg; t.hidden = false; t.classList.add("show");
  clearTimeout(t._timer); t._timer = setTimeout(()=>{ t.classList.remove("show"); setTimeout(()=>t.hidden=true, 200); }, 2200);
}

async function copyText(text, msg){
  try { await navigator.clipboard.writeText(text); }
  catch(e){
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch(_){}
    ta.remove();
  }
  $("copy-status").textContent = msg || `Copied: ${text}`;
  toast(msg || "Copied to clipboard");
}

function renderThemeList(){
  const wrap = $("theme-list"); wrap.innerHTML = "";
  THEMES.forEach(t=>{
    const b = document.createElement("button");
    b.type = "button"; b.className = "theme-opt" + (t.id===currentTheme ? " selected":"");
    b.setAttribute("role","radio"); b.setAttribute("aria-checked", t.id===currentTheme ? "true":"false");
    b.innerHTML = `<span class="dot" aria-hidden="true"></span><span><b>${t.label}</b><span>${t.desc}</span></span>`;
    b.addEventListener("click", ()=>{
      currentTheme = t.id;
      const theme = THEMES.find(x=>x.id===currentTheme);
      if (currentPattern !== "any" && !theme.patterns.includes(currentPattern)) currentPattern = "any";
      renderThemeList(); renderPatternSeg();
    });
    wrap.appendChild(b);
  });
  $("theme-desc").textContent = THEMES.find(t=>t.id===currentTheme).desc;
}

function renderPatternSeg(){
  const seg = $("pattern-seg"); seg.innerHTML = "";
  const theme = THEMES.find(t=>t.id===currentTheme);
  const options = [{id:"any", label:"ANY"}].concat(
    PATTERNS.filter(p=>theme.patterns.includes(p.id)).map(p=>({id:p.id, label:p.label})));
  options.forEach(o=>{
    const b = document.createElement("button");
    b.type = "button"; b.textContent = o.label;
    b.setAttribute("role","radio"); b.setAttribute("aria-checked", o.id===currentPattern ? "true":"false");
    if (o.id===currentPattern) b.classList.add("selected");
    b.addEventListener("click", ()=>{ currentPattern = o.id; renderPatternSeg(); });
    seg.appendChild(b);
  });
}

function renderResult(r){
  currentResult = r;
  $("file-stamp").textContent = `FILE // ${r.fileNo}`;
  $("status-chip").textContent = `STATUS: ${r.status}`;
  const h = $("codename-output");
  h.textContent = r.name;
  h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
  $("pronounce").textContent = `≈ ${r.pronunciation}  ·  ${r.kind}`;
  $("chips").innerHTML = "";
  [[r.themeLabel,"hot"],[r.patternLabel,""],[`SEED ${r.seed}`, ""], ["FICTIONAL","hot"]].forEach(([txt, cls])=>{
    const s = document.createElement("span"); s.className = "chip "+cls; s.textContent = txt; $("chips").appendChild(s);
  });
  $("etymology-list").innerHTML = "";
  r.parts.forEach(p=>{
    const li = document.createElement("li");
    li.innerHTML = ""; const b = document.createElement("b"); b.textContent = p.text;
    li.append(b, ` — ${p.meaning}`);
    $("etymology-list").appendChild(li);
  });
  const d = $("dossier-text"); d.textContent = r.description; d.classList.toggle("redacted", redacted);
  $("meta-designation").textContent = r.designation;
  $("meta-compartment").textContent = r.compartment;
  $("meta-seed").textContent = r.seed;
  $("meta-time").textContent = r.time;
  $("copy-status").textContent = "";
}

function pushHistory(r){
  history = [r, ...history.filter(x=>x.seed!==r.seed || x.name!==r.name)].slice(0,20);
  saveHistory(); renderHistory();
}

function renderHistory(){
  const ol = $("history-list"); ol.innerHTML = "";
  if (!history.length){ ol.innerHTML = `<li class="muted">Nothing forged yet in this session.</li>`; return; }
  history.slice(0,12).forEach(r=>{
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.innerHTML = "";
    const n = document.createElement("span"); n.className="h-name"; n.textContent = r.name;
    const m = document.createElement("span"); m.className="h-meta"; m.textContent = `${r.themeLabel} · ${r.patternLabel} · ${r.seed}`;
    btn.append(n, m);
    btn.addEventListener("click", ()=>{ renderResult(r); $("codename-output").focus({preventScroll:true}); });
    li.appendChild(btn); ol.appendChild(li);
  });
}

function renderPatterns(){
  const grid = $("pattern-grid"); grid.innerHTML = "";
  PATTERNS.forEach((p,i)=>{
    const card = document.createElement("article");
    card.className = "pattern-card";
    card.innerHTML = `<p class="num">PATTERN ${String(i+1).padStart(2,"0")}</p><h3>${p.label}</h3><p>${p.desc}</p>
      <ul class="examples">${p.examples.map(e=>`<li>${e}</li>`).join("")}</ul>
      <p class="formula">FORMULA — ${p.formula}</p>`;
    grid.appendChild(card);
  });
}

function renderRecord(){
  const body = $("record-body"); body.innerHTML = "";
  RECORD.forEach(r=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><span class="name">${r.name}</span></td><td><span class="year">${r.year}</span></td>
      <td><span class="kind">${r.kind}</span></td><td>${r.note}</td>`;
    body.appendChild(tr);
  });
}

function doGenerate(){
  const seed = $("seed-input").value.trim();
  const r = generate(currentTheme, currentPattern, seed);
  renderResult(r); pushHistory(r);
}

function doBatch(){
  const base = $("seed-input").value.trim();
  const wrap = $("batch-wrap"); wrap.hidden = false;
  const grid = $("batch-grid"); grid.innerHTML = "";
  const items = [];
  for (let i=0;i<6;i++){
    const r = generate(currentTheme, currentPattern, base ? `${base}-${i+1}` : "");
    items.push(r);
    const b = document.createElement("button");
    b.className = "batch-item";
    b.innerHTML = ""; const n = document.createElement("b"); n.textContent = r.name;
    const s = document.createElement("span"); s.textContent = `${r.kind} · ${r.patternLabel} · ${r.seed}`;
    b.append(n, s);
    b.addEventListener("click", ()=>{ renderResult(r); pushHistory(r); document.getElementById("generator").scrollIntoView({behavior:"smooth"}); });
    grid.appendChild(b);
  }
  wrap._items = items;
  $("copy-batch-btn").onclick = ()=> copyText(items.map(x=>x.name).join("\n"), `Copied ${items.length} codenames`);
}

/* ---------- Wiring ---------- */
$("controls").addEventListener("submit", e=>{ e.preventDefault(); doGenerate(); });
$("batch-btn").addEventListener("click", doBatch);
$("dice-btn").addEventListener("click", ()=>{ $("seed-input").value = randomSeed(); $("seed-input").focus(); });
$("copy-btn").addEventListener("click", ()=>{ if (currentResult) copyText(currentResult.name); else toast("Generate a codename first"); });
$("redact-btn").addEventListener("click", ()=>{
  redacted = !redacted;
  $("redact-btn").setAttribute("aria-pressed", String(redacted));
  $("redact-btn").textContent = redacted ? "UNREDACT" : "REDACT";
  $("dossier-text").classList.toggle("redacted", redacted);
});
$("clear-history").addEventListener("click", ()=>{ history=[]; saveHistory(); renderHistory(); toast("History cleared"); });
document.addEventListener("keydown", e=>{
  if ((e.key==="g" || e.key==="G") && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
    e.preventDefault(); doGenerate();
  }
});

/* ---------- Init ---------- */
renderThemeList(); renderPatternSeg(); renderPatterns(); renderRecord(); renderHistory();
$("stat-themes").textContent = THEMES.length;
$("stat-patterns").textContent = PATTERNS.length;
$("stat-banks").textContent = (ADJECTIVES.length+NOUNS.length+ANIMALS.length+ROOTS.length+SUFFIXES.length+X_CORES.length+STANDALONE.length+LATIN_WORDS.length).toLocaleString();
doGenerate();
