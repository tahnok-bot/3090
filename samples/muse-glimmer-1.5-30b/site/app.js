"use strict";

/* Seeded PRNG: mulberry32 + string hash, so a seed reproduces a sequence. */
function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function makeRng(seedStr) {
  if (!seedStr || !seedStr.trim()) return Math.random.bind(Math);
  return mulberry32(hashSeed(seedStr.trim()));
}

const D = window.CODENAME_DATA;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const int = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
const chance = (rng, p) => rng() < p;
const roman = (n) => ["I","II","III","IV","V","VI","VII","VIII","IX","X"][n - 1] || n;

/* ---------- Codename generation ---------- */
function compound(rng, prefixes, cores) {
  return pick(rng, prefixes) + pick(rng, cores);
}
function genProgram(rng) {
  const r = rng();
  if (r < 0.22) return pick(rng, D.signatureWords);
  if (r < 0.42) return compound(rng, D.prefixes, D.suffixes);
  if (r < 0.62) return pick(rng, D.minerals) + pick(rng, D.suffixes);
  if (r < 0.78) return pick(rng, D.myth) + pick(rng, D.tech);
  if (r < 0.90) return pick(rng, D.greekLetters) + "-" + pick(rng, D.programCores);
  return pick(rng, D.celestial) + pick(rng, D.suffixes);
}
function genOperation(rng) {
  const r = rng();
  if (r < 0.55) return `OPERATION ${pick(rng, D.adjectives)} ${pick(rng, D.nouns)}`;
  if (r < 0.72) return `OPERATION ${pick(rng, D.myth)} ${pick(rng, D.places)}`;
  if (r < 0.86) return `OPERATION ${pick(rng, D.verbs)} ${pick(rng, D.animals)}`;
  return `OPERATION ${pick(rng, D.greekLetters)}-${roman(int(rng, 1, 10))}`;
}
function genDevice(rng) {
  const r = rng();
  if (r < 0.38) return pick(rng, D.animals) + pick(rng, D.suffixes);
  if (r < 0.58) return pick(rng, D.tech) + "-" + int(rng, 2, 99);
  if (r < 0.78) return pick(rng, D.prefixes) + pick(rng, D.animals);
  return pick(rng, D.animals) + " " + int(rng, 2, 12);
}
function genPersona(rng) {
  const r = rng();
  if (r < 0.35) return `THE ${pick(rng, D.animals)}`;
  if (r < 0.60) return `${pick(rng, D.adjectives)} ${pick(rng, D.nouns)}`;
  if (r < 0.80) return pick(rng, D.myth) + "_" + pick(rng, D.animals);
  return pick(rng, D.greekLetters) + pick(rng, D.nouns);
}
function genProject(rng) {
  const r = rng();
  if (r < 0.45) return `PROJECT ${pick(rng, D.adjectives)} ${pick(rng, D.nouns)}`;
  if (r < 0.70) return `PROJECT ${pick(rng, D.myth)}`;
  return `PROJECT ${compound(rng, D.prefixes, D.suffixes)}`;
}
function genFacility(rng) {
  const r = rng();
  if (r < 0.35) return `SITE ${pick(rng, D.facilityNames)}-${int(rng, 2, 19)}`;
  if (r < 0.65) return `STATION ${pick(rng, D.facilityNames)}`;
  return `COMPOUND ${pick(rng, D.places)}`;
}
const GENERATORS = { PROGRAM: genProgram, OPERATION: genOperation, DEVICE: genDevice,
  PERSONA: genPersona, PROJECT: genProject, FACILITY: genFacility };

function generateOne(rng, forcedType) {
  let type = forcedType && forcedType !== "ANY" ? forcedType : pick(rng, Object.keys(GENERATORS));
  const name = GENERATORS[type](rng);
  const year = int(rng, 1962, 2024);
  const item = {
    name, type, year,
    year2: Math.min(2026, year + int(rng, 1, 14)),
    domain: pick(rng, D.domains),
    classification: pick(rng, D.classifications),
    status: pick(rng, D.statuses),
    count: int(rng, 3, 240),
    signal: pick(rng, ["radio", "satellite", "fiber-optic", "mesh-network", "shortwave", "encrypted data", "voice", "social-media"]),
    target: pick(rng, ["a foreign intelligence service", "state-backed operators", "transnational syndicates", "foreign military networks", "proxy groups", "rogue state actors"]),
    source: pick(rng, ["commercial backbone", "partner-agency feed", "compromised infrastructure", "undersea cable tap", "satellite downlink", "regional exchange points"]),
    cover: pick(rng, ["consumer electronics", "weather equipment", "survey", "telecommunications", "medical", "agricultural", "aviation"]),
    clearance: pick(rng, ["TOP SECRET // SCI", "TOP SECRET // NOFORN", "SECRET // NOFORN", "TOP SECRET // SI"]),
    threat: int(rng, 1, 10),
    seed: null // filled by caller
  };
  item.description = buildDescription(rng, item);
  return item;
}

function buildDescription(rng, item) {
  const templates = D.descriptions[item.type] || D.descriptions.ANY;
  return pick(rng, templates).replace(/\{(\w+)\}/g, (_, k) => item[k] ?? item.name);
}

/* ---------- State / persistence ---------- */
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } }
};
let history = store.get("codename-history-v1", []);
let favorites = store.get("codename-favorites-v1", []);
let generatedCount = store.get("codename-total-v1", 0);
let current = null;
let lastBatch = [];
let currentRng = Math.random.bind(Math);
let lastSeed = "";

/* ---------- UI helpers ---------- */
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("show"), 2200);
}
async function copyText(text, label = "Copied to clipboard") {
  try { await navigator.clipboard.writeText(text); toast(label); }
  catch {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
    ta.select(); try { document.execCommand("copy"); toast(label); } catch { toast("Copy failed — select manually"); }
    ta.remove();
  }
}
function saveHistory(item) {
  history.unshift(item); history = history.slice(0, 30);
  store.set("codename-history-v1", history);
}
function isFav(name) { return favorites.some(f => f.name === name); }
function toggleFavorite(item) {
  if (isFav(item.name)) favorites = favorites.filter(f => f.name !== item.name);
  else favorites.unshift(item);
  favorites = favorites.slice(0, 50);
  store.set("codename-favorites-v1", favorites);
  renderFavorites(); renderBatch(); renderMain();
  toast(isFav(item.name) ? `★ Favorited: ${item.name}` : `Removed favorite: ${item.name}`);
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Rendering ---------- */
function renderMain() {
  const body = $("#dossier-body");
  if (!current) { body.innerHTML = `<p class="muted">No codename generated yet. Press GENERATE.</p>`; return; }
  $("#codename").textContent = current.name;
  $("#stamp").textContent = current.classification;
  $("#stamp").className = "stamp " + (current.classification.startsWith("TOP") ? "ts" : current.classification.startsWith("SECRET") ? "sec" : "fouo");
  $("#meta-type").textContent = current.type;
  $("#meta-domain").textContent = current.domain;
  $("#meta-year").textContent = `${current.year} — ${current.year2}`;
  $("#meta-status").textContent = current.status;
  $("#meta-seed").textContent = current.seed || "—";
  $("#threat-fill").style.width = `${current.threat * 10}%`;
  $("#threat-label").textContent = current.threat + " / 10";
  $("#dossier-text").textContent = current.description;
  $$(".fav-btn").forEach(b => b.classList.toggle("active", isFav(current.name)));
}
function renderBatch() {
  const grid = $("#batch-grid");
  if (!lastBatch.length) { grid.innerHTML = `<p class="muted">No batch yet — generate one to see a roster of names.</p>`; return; }
  grid.innerHTML = lastBatch.map((it, i) => `
    <article class="card" data-index="${i}" tabindex="0" role="button" aria-label="Load ${escapeHtml(it.name)}">
      <div class="card-top"><span class="badge">${it.type}</span><span class="year">${it.year}</span></div>
      <h3>${escapeHtml(it.name)}</h3>
      <p class="meta">${escapeHtml(it.domain)} · ${escapeHtml(it.classification)}</p>
      <div class="card-actions">
        <button class="mini copy-btn" data-i="${i}">COPY</button>
        <button class="mini fav-btn ${isFav(it.name) ? "active" : ""}" data-i="${i}" aria-label="Toggle favorite">${isFav(it.name) ? "★" : "☆"}</button>
      </div>
    </article>`).join("");
}
function renderFavorites() {
  const el = $("#favorites-list");
  if (!favorites.length) { el.innerHTML = `<p class="muted">No favorites yet. Star a codename to pin it here.</p>`; return; }
  el.innerHTML = favorites.map((f, i) => `
    <li><button class="fav-item" data-i="${i}">${escapeHtml(f.name)} <span>${f.type} · ${f.year}</span></button></li>`).join("");
}
function renderHistory() {
  const el = $("#history-list");
  if (!history.length) { el.innerHTML = `<p class="muted">Nothing in the log yet.</p>`; return; }
  el.innerHTML = history.map((h, i) => `
    <li><button class="hist-item" data-i="${i}">${escapeHtml(h.name)} <span>${h.type} · ${h.year}</span></button></li>`).join("");
}
function renderStats() {
  $("#stat-total").textContent = generatedCount.toLocaleString();
  $("#stat-favs").textContent = favorites.length;
  $("#stat-batch").textContent = lastBatch.length;
}

/* ---------- Generation flow ---------- */
function newRngFromInput() {
  lastSeed = $("#seed-input").value.trim();
  currentRng = makeRng(lastSeed);
  return currentRng;
}
function generateSingle() {
  const rng = newRngFromInput();
  const type = $("#type-select").value;
  current = generateOne(rng, type);
  current.seed = lastSeed || null;
  generatedCount++; store.set("codename-total-v1", generatedCount);
  saveHistory(current); renderMain(); renderHistory(); renderStats();
}
function generateBatch() {
  const rng = newRngFromInput();
  const type = $("#type-select").value;
  const qty = Math.max(1, Math.min(200, parseInt($("#qty-input").value, 10) || 10));
  const seen = new Set(); const out = [];
  let guard = 0;
  while (out.length < qty && guard++ < qty * 40) {
    const it = generateOne(rng, type);
    if (seen.has(it.name)) continue;
    seen.add(it.name); it.seed = lastSeed || null; out.push(it);
  }
  lastBatch = out;
  generatedCount += out.length; store.set("codename-total-v1", generatedCount);
  out.forEach(saveHistory); // newest first; history capped at 30
  current = out[0] || null;
  renderMain(); renderBatch(); renderHistory(); renderStats();
  toast(`Generated ${out.length} codenames`);
}
function downloadBatch(format = "txt") {
  if (!lastBatch.length) { toast("Generate a batch first"); return; }
  let blob, filename, content;
  if (format === "json") {
    content = JSON.stringify(lastBatch, null, 2); filename = "codenames.json"; blob = new Blob([content], { type: "application/json" });
  } else if (format === "csv") {
    content = "codename,type,domain,classification,year,status,threat\n" +
      lastBatch.map(i => [i.name, i.type, i.domain, i.classification, i.year, i.status, i.threat].map(v => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
    filename = "codenames.csv"; blob = new Blob([content], { type: "text/csv" });
  } else {
    content = "NSA-STYLE CODENAME ROSTER — FICTIONAL / UNCLASSIFIED TRAINING DATA\n" +
      lastBatch.map((i, n) => `${String(n + 1).padStart(3, "0")}. ${i.name}  [${i.type} · ${i.domain} · ${i.classification} · ${i.year} · ${i.status}]`).join("\n");
    filename = "codenames.txt"; blob = new Blob([content], { type: "text/plain" });
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast(`Downloaded ${filename}`);
}

/* ---------- Events ---------- */
function bind() {
  $("#generate-btn").addEventListener("click", generateSingle);
  $("#batch-btn").addEventListener("click", generateBatch);
  $("#random-seed-btn").addEventListener("click", () => {
    $("#seed-input").value = Math.random().toString(36).slice(2, 10).toUpperCase();
    toast("Random seed set");
  });
  $("#copy-btn").addEventListener("click", () => current && copyText(current.name, `Copied: ${current.name}`));
  $("#fav-btn").addEventListener("click", () => current && toggleFavorite(current));
  $("#copy-all-btn").addEventListener("click", () => {
    if (!lastBatch.length) return toast("Generate a batch first");
    copyText(lastBatch.map(i => i.name).join("\n"), `Copied ${lastBatch.length} codenames`);
  });
  $("#download-txt").addEventListener("click", () => downloadBatch("txt"));
  $("#download-csv").addEventListener("click", () => downloadBatch("csv"));
  $("#download-json").addEventListener("click", () => downloadBatch("json"));
  $("#clear-favs").addEventListener("click", () => {
    favorites = []; store.set("codename-favorites-v1", favorites);
    renderFavorites(); renderBatch(); renderMain(); renderStats(); toast("Favorites cleared");
  });
  $("#clear-history").addEventListener("click", () => {
    history = []; store.set("codename-history-v1", history);
    renderHistory(); toast("History cleared");
  });
  // Type pills mirror the <select>
  $$(".type-pill").forEach(btn => btn.addEventListener("click", () => {
    $("#type-select").value = btn.dataset.type;
    $$(".type-pill").forEach(b => b.classList.toggle("active", b === btn));
  }));
  $("#type-select").addEventListener("change", e => {
    $$(".type-pill").forEach(b => b.classList.toggle("active", b.dataset.type === e.target.value));
  });

  $("#batch-grid").addEventListener("click", e => {
    const fav = e.target.closest(".fav-btn");
    if (fav) { e.stopPropagation(); toggleFavorite(lastBatch[+fav.dataset.i]); return; }
    const copy = e.target.closest(".copy-btn");
    if (copy) { e.stopPropagation(); copyText(lastBatch[+copy.dataset.i].name); return; }
    const card = e.target.closest(".card");
    if (card) { current = lastBatch[+card.dataset.index]; renderMain(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  $("#batch-grid").addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.classList.contains("card")) {
      current = lastBatch[+e.target.dataset.index]; renderMain(); window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  $("#favorites-list").addEventListener("click", e => {
    const btn = e.target.closest(".fav-item"); if (!btn) return;
    current = favorites[+btn.dataset.i]; renderMain(); window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("#history-list").addEventListener("click", e => {
    const btn = e.target.closest(".hist-item"); if (!btn) return;
    current = history[+btn.dataset.i]; renderMain(); window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", e => {
    if (e.target.matches("input, select, textarea")) return;
    if (e.key === "g" || e.key === "G" || e.code === "Space") { e.preventDefault(); generateSingle(); }
    else if (e.key === "b" || e.key === "B") generateBatch();
    else if (e.key === "c" || e.key === "C") current && copyText(current.name);
  });
}

/* ---------- Radar decoration ---------- */
function radar() {
  const canvas = $("#radar"); if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let angle = 0;
  function draw() {
    const w = canvas.width = canvas.offsetWidth * devicePixelRatio;
    const h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    const cx = w / 2, cy = h / 2, r = Math.min(cx, cy) - 10 * devicePixelRatio;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(51,255,102,.25)"; ctx.lineWidth = 1;
    [0.33, 0.66, 1].forEach(f => { ctx.beginPath(); ctx.arc(cx, cy, r * f, 0, 7); ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
    // sweep
    const grad = ctx.createConicGradient ? ctx.createConicGradient(angle, cx, cy) : null;
    if (grad) {
      grad.addColorStop(0, "rgba(51,255,102,.45)"); grad.addColorStop(0.12, "rgba(51,255,102,0)"); grad.addColorStop(1, "rgba(51,255,102,0)");
      ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = "#33ff66"; ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r); ctx.stroke();
    // blips
    ctx.fillStyle = "#33ff66";
    [[0.55, 0.4, 0.8], [0.3, 0.7, 1.6], [0.72, 0.2, 2.4]].forEach(([d, a, p]) => {
      const blipA = a + Math.sin(Date.now() / 900 + p) * 0.05;
      ctx.beginPath(); ctx.arc(cx + Math.cos(blipA) * r * d, cy + Math.sin(blipA) * r * d, 2.5 * devicePixelRatio, 0, 7); ctx.fill();
    });
    angle += 0.015;
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  bind(); renderMain(); renderBatch(); renderFavorites(); renderHistory(); renderStats();
  generateSingle();
  radar();
});
