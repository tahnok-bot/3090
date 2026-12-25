/* ============================================================
   PROJECT CODENAME — application logic
   =========================================================== */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const store = {
    load() {
      try { return JSON.parse(localStorage.getItem("codenames.records") || "[]"); }
      catch (e) { return []; }
    },
    save(records) {
      try { localStorage.setItem("codenames.records", JSON.stringify(records)); }
      catch (e) { /* storage unavailable */ }
    }
  };

  /* ---------- crypto-random helpers ---------- */
  function randomInt(max) {
    if (max <= 0) return 0;
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      // rejection sampling to avoid modulo bias
      const limit = Math.floor(0xffffffff / max) * max;
      let n;
      do {
        window.crypto.getRandomValues(buf);
        n = buf[0];
      } while (n >= limit);
      return n % max;
    }
    return Math.floor(Math.random() * max);
  }
  const pick = (arr) => arr[randomInt(arr.length)];

  function makeCodeName(format) {
    const pools = window.WORD_POOLS;
    const adjective = pick(pools.adjectives);
    let noun = pick(pools.nouns);
    let noun2 = pick(pools.nouns);
    while (noun2 === noun && pools.nouns.length > 1) noun2 = pick(pools.nouns);
    const codeword = pick(pools.singleCodewords);
    const actionNoun = pick(pools.actionNouns);
    const number = 1 + randomInt(99);
    return format.make({ adjective, noun, noun2, codeword, actionNoun, number });
  }

  /* ---------- element refs ---------- */
  const els = {
    bannerTopText: $("bannerTopText"),
    bannerBottomText: $("bannerBottomText"),
    bannerTop: $("bannerTop"),
    clock: $("clock"),
    classification: $("classification"),
    count: $("count"),
    wrap: $("wrap"),
    formatGrid: $("formatGrid"),
    generateBtn: $("generateBtn"),
    saveBtn: $("saveBtn"),
    codename: $("codename"),
    outputMeta: $("outputMeta"),
    metaFormat: $("metaFormat"),
    metaId: $("metaId"),
    outputClassLine: $("outputClassLine"),
    copyBtn: $("copyBtn"),
    copyAllBtn: $("copyAllBtn"),
    outputActions: $("outputActions"),
    outputBatch: $("outputBatch"),
    recordsList: $("recordsList"),
    clearRecordsBtn: $("clearRecordsBtn"),
    stamp: document.querySelector(".stamp")
  };

  const state = {
    formats: window.FORMATS.map((f) => f),
    selectedFormat: window.FORMATS[0],
    classifications: window.CLASSIFICATIONS,
    classification: window.CLASSIFICATIONS[3],
    current: null,           // { names: string[], formatId, classificationId, ref }
    records: store.load()
  };

  /* ---------- UI builders ---------- */
  function buildClassifications() {
    els.classification.innerHTML = "";
    for (const c of state.classifications) {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.label;
      els.classification.appendChild(opt);
    }
    els.classification.value = state.classification.id;
    applyClassification();
    els.classification.addEventListener("change", () => {
      state.classification = state.classifications.find((c) => c.id === els.classification.value);
      applyClassification();
    });
  }

  function applyClassification() {
    const c = state.classification;
    const text = c.banner;
    els.bannerTopText.textContent = text;
    els.bannerBottomText.textContent = text;
    els.bannerTop.style.background = c.color;
    document.querySelector(".banner-bottom").style.background = c.color;
    els.outputClassLine.textContent = text;
    const stamp = els.stamp;
    stamp.textContent = c.label;
    stamp.style.color = c.id === "unclassified" ? "rgba(125,219,138,0.22)" : "rgba(255,90,78,0.22)";
    stamp.style.borderColor = c.id === "unclassified" ? "rgba(125,219,138,0.32)" : "rgba(255,90,78,0.32)";
  }

  function buildFormats() {
    els.formatGrid.innerHTML = "";
    state.formats.forEach((f, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "format-chip";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", idx === 0 ? "true" : "false");
      btn.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
      btn.innerHTML =
        '<span class="format-chip-name">' + escapeHtml(f.label) + "</span>" +
        '<span class="format-chip-blurb">' + escapeHtml(f.blurb) + "</span>";
      btn.addEventListener("click", () => {
        selectFormat(f);
      });
      els.formatGrid.appendChild(btn);
    });
  }

  function selectFormat(f) {
    state.selectedFormat = f;
    const chips = els.formatGrid.querySelectorAll(".format-chip");
    chips.forEach((chip) => {
      const isSel = chip.querySelector(".format-chip-name").textContent === f.label;
      chip.setAttribute("aria-pressed", isSel ? "true" : "false");
      chip.setAttribute("aria-checked", isSel ? "true" : "false");
    });
  }

  /* ---------- generation ---------- */
  function padNumber(n) {
    const s = String(n);
    return s.padStart(3, "0");
  }

  function generate() {
    const batchSize = Math.max(1, Math.min(20, parseInt(els.count.value, 10) || 1));
    const formatId = state.selectedFormat.id;
    const createdAt = new Date();
    const ref = "REF-" + createdAt.getUTCFullYear() + "-" +
      padNumber(Math.floor(Math.random() * 900) + 100);

    const names = [];
    for (let i = 0; i < batchSize; i++) {
      names.push(makeCodeName(state.selectedFormat));
    }

    let finalNames = names;
    if (els.wrap.checked) {
      const banner = state.classification.banner;
      finalNames = names.map((n) => banner + " — " + n);
    }

    state.current = {
      names: finalNames,
      rawNames: names,
      formatId,
      classificationId: state.classification.id,
      classificationLabel: state.classification.label,
      ref,
      createdAt: createdAt.toISOString()
    };

    renderResult();
  }

  function renderResult() {
    const cur = state.current;
    if (!cur) {
      els.codename.textContent = "— AWAITING GENERATION —";
      els.codename.classList.add("idle");
      els.metaFormat.textContent = "FORMAT: —";
      els.metaId.textContent = "REF: —";
      els.outputActions.hidden = true;
      els.outputBatch.hidden = true;
      els.saveBtn.disabled = true;
      return;
    }
    const primary = cur.names[0];
    els.codename.classList.remove("idle");
    els.codename.textContent = primary;
    els.codename.classList.remove("revealing");
    void els.codename.offsetWidth; // restart animation
    els.codename.classList.add("revealing");

    els.metaFormat.textContent = "FORMAT: " + cur.formatId.toUpperCase();
    els.metaId.textContent = "REF: " + cur.ref;

    els.outputActions.hidden = false;
    els.saveBtn.disabled = false;

    if (cur.names.length > 1) {
      els.outputBatch.hidden = false;
      els.outputBatch.innerHTML = "";
      cur.names.forEach((name, i) => {
        const item = document.createElement("div");
        item.className = "batch-item";
        const idx = document.createElement("span");
        idx.className = "bi-idx";
        idx.textContent = "#" + (i + 1);
        const nm = document.createElement("span");
        nm.className = "bi-name";
        nm.textContent = name;
        const cp = document.createElement("button");
        cp.type = "button";
        cp.className = "bi-copy";
        cp.textContent = "COPY";
        cp.addEventListener("click", () => copyText(name, "COPIED"));
        item.appendChild(idx);
        item.appendChild(nm);
        item.appendChild(cp);
        els.outputBatch.appendChild(item);
      });
      els.copyAllBtn.hidden = false;
    } else {
      els.outputBatch.hidden = true;
      els.outputBatch.innerHTML = "";
      els.copyAllBtn.hidden = true;
    }
  }

  /* ---------- clipboard ---------- */
  function copyText(text, label) {
    const done = () => showToast(label || "COPIED TO CLIPBOARD");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); }
    catch (e) { showToast("COPY FAILED — SELECT MANUALLY"); }
    document.body.removeChild(ta);
  }

  let toastTimer = null;
  function showToast(msg) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  /* ---------- records (saved) ---------- */
  function saveRecord() {
    const cur = state.current;
    if (!cur) return;
    const record = {
      id: cur.ref + "-" + Date.now(),
      names: cur.rawNames.slice(),
      namesJoined: cur.rawNames.join(", "),
      formatId: cur.formatId,
      classification: cur.classificationLabel,
      ref: cur.ref,
      createdAt: cur.createdAt
    };
    state.records.unshift(record);
    if (state.records.length > 50) state.records = state.records.slice(0, 50);
    store.save(state.records);
    renderRecords();
    showToast("RECORD SAVED TO ARCHIVE");
  }

  function renderRecords() {
    els.recordsList.innerHTML = "";
    if (state.records.length === 0) {
      const li = document.createElement("li");
      li.className = "records-empty";
      li.textContent = "No records on file. Generate and save a codename.";
      els.recordsList.appendChild(li);
      return;
    }
    for (const rec of state.records) {
      const li = document.createElement("li");
      const main = document.createElement("div");
      main.className = "rec-main";
      const nm = document.createElement("div");
      nm.className = "rec-name";
      nm.textContent = rec.namesJoined;
      const meta = document.createElement("div");
      meta.className = "rec-meta";
      const d = new Date(rec.createdAt);
      meta.textContent = rec.classification + " · " + rec.formatId.toUpperCase() +
        " · " + d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      main.appendChild(nm);
      main.appendChild(meta);
      const actions = document.createElement("div");
      actions.className = "rec-actions";
      const cp = document.createElement("button");
      cp.type = "button";
      cp.className = "rec-copy";
      cp.textContent = "COPY";
      cp.addEventListener("click", () => copyText(rec.namesJoined, "COPIED RECORD"));
      const del = document.createElement("button");
      del.type = "button";
      del.className = "rec-del";
      del.textContent = "DEL";
      del.addEventListener("click", () => {
        state.records = state.records.filter((r) => r.id !== rec.id);
        store.save(state.records);
        renderRecords();
      });
      actions.appendChild(cp);
      actions.appendChild(del);
      li.appendChild(main);
      li.appendChild(actions);
      els.recordsList.appendChild(li);
    }
  }

  /* ---------- clock ---------- */
  function tickClock() {
    const now = new Date();
    const hh = String(now.getUTCHours()).padStart(2, "0");
    const mm = String(now.getUTCMinutes()).padStart(2, "0");
    const ss = String(now.getUTCSeconds()).padStart(2, "0");
    els.clock.textContent = hh + ":" + mm + ":" + ss;
  }

  /* ---------- helpers ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  /* ---------- wiring ---------- */
  els.generateBtn.addEventListener("click", generate);
  els.saveBtn.addEventListener("click", saveRecord);
  els.copyBtn.addEventListener("click", () => {
    if (state.current) copyText(state.current.names[0], "COPIED TO CLIPBOARD");
  });
  els.copyAllBtn.addEventListener("click", () => {
    if (state.current) copyText(state.current.names.join("\n"), "COPIED ALL LINES");
  });
  els.clearRecordsBtn.addEventListener("click", () => {
    if (!state.records.length) return;
    state.records = [];
    store.save(state.records);
    renderRecords();
    showToast("RECORDS CLEARED");
  });
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (e.key === "Enter" && tag !== "TEXTAREA" && tag !== "SELECT" && tag !== "BUTTON") {
      e.preventDefault();
      generate();
    }
  });

  /* ---------- init ---------- */
  buildClassifications();
  buildFormats();
  applyClassification();
  renderRecords();
  tickClock();
  setInterval(tickClock, 1000);
  renderResult();
})();
