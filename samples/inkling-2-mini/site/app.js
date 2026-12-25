'use strict';

/* ------------------------------------------------------------------ */
/*  CODENAME FORGE — simulated NSA-style code name generator           */
/*  All generated names are fictional and are not official NSA material. */
/* ------------------------------------------------------------------ */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* ---------- word banks, inspired by the public-record style --------- */
const LEADS = [
  'STORM', 'NIGHT', 'OAK', 'IRON', 'VAULT', 'EMBER', 'CIPHER', 'GRID',
  'TRACE', 'SHADOW', 'SIGNAL', 'ECHO', 'VEIL', 'BEACON', 'STATIC', 'STRATA',
  'ZEPHYR', 'COMET', 'THORN', 'ORBIT', 'TIDE', 'MIRROR', 'SABLE', 'KITE',
  'HELIX', 'HAIL', 'WARDEN', 'VESSEL', 'NIMBUS', 'KESTREL', 'CRIMSON', 'GLACIER'
];

const TAILS = [
  'SCORE', 'BREW', 'STAR', 'THIEF', 'WAY', 'CORE', 'VEIL', 'FIRE',
  'MIR', 'RIFT', 'DEW', 'CALL', 'FLO', 'WALE', 'VOID', 'MIND',
  'FORGE', 'DRIFT', 'WHEEL', 'MAZE', 'HAIL', 'LIGHT', 'TRACE', 'WEAVE'
];

const PLAIN = [
  'PRISM', 'ECHELON', 'SHAMROCK', 'MINARET', 'PROMIS', 'BLARNEY',
  'FAIRVIEW', 'MARINA', 'CINDER', 'HALCYON', 'ORBIS', 'VELUM',
  'ASTRAL', 'LUMEN', 'KEROSENE', 'NOCTURE', 'HARBOUR', 'VANTAGE',
  'TIDE', 'STORM', 'EMBER', 'CIPHER', 'VESSEL', 'STRATA', 'WARDEN'
];

const ADJS = [
  'Stellar', 'Silent', 'Iron', 'Dark', 'Hidden', 'Noble', 'Quiet', 'Cold',
  'Deep', 'Bright', 'Distant', 'Heavy', 'Pale', 'Sharp', 'Ashen', 'Vast',
  'Keen', 'Sleek', 'Hollow', 'Frozen', 'Crimson', 'Veiled', 'Faint', 'Tattered'
];

const NOUNS = [
  'Wind', 'Core', 'Array', 'Signal', 'Shard', 'Vault', 'Hold', 'Mesh',
  'Chain', 'Eye', 'Hand', 'Crown', 'Watch', 'Key', 'Lattice', 'Horizon',
  'Circuit', 'Anchor', 'Lantern', 'Throne', 'Static', 'Harbor', 'Edge', 'Signal'
];

const X_PREFIXES = ['X', 'AX', 'IX', 'X'];
const SUFFIX_LETTERS = ['A', 'B', 'C', 'D', 'E', 'K', 'X', 'V', '9', '7'];
const SUFFIX_ROMANS = ['II', 'III', 'IV', 'VII', 'IX', 'X'];

/* ---------- patterns ------------------------------------------------- */
const PATTERNS = {
  compound(sel) {
    return {
      name: pick([...LEADS, ...PLAIN]) + pick(TAILS),
      tag: 'ALL-CAPS COMPOUND',
      fmt: 'ALL-CAPS'
    };
  },
  xprefix() {
    return {
      name: pick(X_PREFIXES) + pick(PLAIN),
      tag: 'X-PREFIX',
      fmt: 'ALL-CAPS'
    };
  },
  plain() {
    return {
      name: pick(PLAIN),
      tag: 'SINGLE-WORD',
      fmt: 'ALL-CAPS'
    };
  },
  twoword() {
    const adj = pick(ADJS);
    const noun = pick(NOUNS);
    return {
      name: adj + ' ' + noun,
      tag: 'TWO-WORD',
      fmt: 'TITLE CASE'
    };
  },
  suffixed() {
    const base = pick([...PLAIN, ...LEADS.map((w) => w)]);
    if (Math.random() < 0.55) {
      return {
        name: base + '-' + pick(SUFFIX_LETTERS),
        tag: 'HYPHEN SUFFIX',
        fmt: 'ALL-CAPS + SUFFIX'
      };
    }
    return {
      name: base + ' ' + pick(SUFFIX_ROMANS),
      tag: 'ROMAN SUFFIX',
      fmt: 'ALL-CAPS + SUFFIX'
    };
  }
};

const PATTERN_LIST = ['compound', 'xprefix', 'plain', 'twoword', 'suffixed'];
const WEIGHTS = [30, 12, 28, 20, 10]; // compound, xprefix, plain, twoword, suffixed

function weightedPick() {
  const total = WEIGHTS.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < PATTERN_LIST.length; i++) {
    r -= WEIGHTS[i];
    if (r <= 0) return PATTERN_LIST[i];
  }
  return 'plain';
}

function generate(patternKey) {
  const key = patternKey && patternKey !== 'auto' ? patternKey : weightedPick();
  const { name, tag, fmt } = PATTERNS[key]();
  return { key, name, tag, fmt, serial: 'FORGE-' + String(Math.floor(1000 + Math.random() * 9000)) };
}

/* ---------- public-record data -------------------------------------- */
const RECORD = [
  { name: 'PRISM', tag: 'DISCLOSED 2013', desc: 'Collects internet data from companies such as Facebook and Microsoft.' },
  { name: 'XKEYSCORE', tag: 'DISCLOSED 2013', desc: 'Global search and analysis tool over vast intercept databases.' },
  { name: 'BULLRUN', tag: 'DISCLOSED 2013', desc: 'NSA cryptanalysis program targeting internet encryption.' },
  { name: 'ECHELON', tag: 'UKUSA-ERA', desc: 'Cold War-era legacy interception system shared under UKUSA.' },
  { name: 'SHAMROCK', tag: '1970s', desc: 'Long-running telephone toll-records collection program.' },
  { name: 'THINTHREAD', tag: 'POST-9/11', desc: 'Data-mining system; surveillance was stored encrypted.' },
  { name: 'TRAILBLAZER', tag: '2002', desc: 'Ramped up in 2002; canceled 2004 after internal complaints.' },
  { name: 'TURBULENCE', tag: '2005', desc: 'Test-driven program that also included offensive cyber capabilities.' },
  { name: 'REAL TIME REGIONAL GATEWAY', tag: '2005', desc: 'Iraq-era program; gathered and analyzed electronic communications.' },
  { name: 'UPSTREAM COLLECTION', tag: '2012', desc: 'Mass techniques to collect and store data directly from the Internet backbone.' },
  { name: 'STELLAR WIND', tag: '2001–2011', desc: 'NSA metadata collection for email and internet usage; later terminated.' },
  { name: 'MINARET', tag: '1960s', desc: 'Vietnam War-era secret operation tied to the Gulf of Tonkin incident.' },
  { name: 'KARMA POLICE', tag: 'GCHQ 2013', desc: 'Data-mining operation profiling Internet browsing habits.' },
  { name: 'DISHFIRE', tag: '2013', desc: 'Mass database storing hundreds of millions of text messages daily.' },
  { name: 'SQUEAKY DOLPHIN', tag: '2012', desc: 'GCHQ real-time monitoring of social media features and traffic.' },
  { name: 'BOUNDLESS INFORMANT', tag: '2013', desc: 'Collected and bulk-analyzed intelligence — over 97 billion records in 30 days.' },
  { name: 'TEMPORA', tag: '2013', desc: 'GCHQ fiber-optic interception shared with the NSA.' },
  { name: 'MASTERING THE INTERNET', tag: 'TEMPORA', desc: 'Core component of Tempora, alongside Global Telecoms Exploitation.' },
  { name: 'RAMPART-A', tag: '2014', desc: 'Third-party countries secretly allowing NSA to tap fiber-optic cables.' },
  { name: 'FAIRVIEW', tag: '2013', desc: 'Harvested telephone metadata and texts from a billion-plus subscribers.' },
  { name: 'ICREACH', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'MYSTIC', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'PINWALE', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'MARINA', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'MAIN CORE', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'MAINWAY', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'TRAFFICTHIEF', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'STORMBREW', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'OAKSTAR', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'BLARNEY', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'PROMIS', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'GENOA', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'GENOA II', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'STATEROOM', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'DROPMIRE', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' },
  { name: 'MUSCULAR', tag: 'DISCLOSED', desc: 'Publicly disclosed codename not extensively detailed in public sources.' }
];

const REAL_SET = new Set(RECORD.map((r) => r.name.toUpperCase().replace(/\s+/g, '')));

/* ---------- state ---------------------------------------------------- */
let current = null;
let patternFilter = 'auto';
let history = [];

const els = {
  codename: $('#codename'),
  matchBadge: $('#matchBadge'),
  regSerial: $('#regSerial'),
  regPattern: $('#regPattern'),
  regChars: $('#regChars'),
  regFormat: $('#regFormat'),
  status: $('.t-status'),
  history: $('#history'),
  historyEmpty: $('#historyEmpty'),
  batch: $('#batch'),
  grid: $('#recordGrid'),
  count: $('#recordCount'),
  search: $('#recordSearch'),
  chips: $$('.chip')
};

/* ---------- scramble animation -------------------------------------- */
const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SCR_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+';

function scramble(el, final, duration = 700) {
  if (reduceMotion) { el.textContent = final; return; }
  const start = performance.now();
  const total = final.length;
  function frame(now) {
    const p = Math.min(1, (now - start) / duration);
    const reveal = Math.floor(p * total);
    let out = '';
    for (let i = 0; i < total; i++) {
      const c = final[i];
      if (c === ' ') { out += ' '; continue; }
      out += i < reveal ? c : SCR_CHARS[Math.floor(Math.random() * SCR_CHARS.length)];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(frame);
    else el.textContent = final;
  }
  requestAnimationFrame(frame);
}

/* ---------- rendering ------------------------------------------------ */
function renderResult(result) {
  current = result;
  scramble(els.codename, result.name);
  els.regSerial.textContent = result.serial;
  els.regPattern.textContent = result.tag;
  els.regChars.textContent = String(result.name.replace(/\s/g, '').length);
  els.regFormat.textContent = result.fmt;
  els.status.textContent = 'STATUS: LOCKED — SIMULATED';

  const key = result.name.toUpperCase().replace(/\s+/g, '');
  if (REAL_SET.has(key)) {
    els.matchBadge.textContent = 'MATCH — REAL DISCLOSED NAME';
    els.matchBadge.hidden = false;
  } else {
    els.matchBadge.hidden = true;
  }
  history.unshift({ name: result.name, tag: result.tag, serial: result.serial, ts: Date.now() });
  history = history.slice(0, 14);
  renderHistory();
  persist();
}

function renderHistory() {
  els.history.innerHTML = '';
  if (!history.length) {
    els.historyEmpty.hidden = false;
    els.history.hidden = true;
    return;
  }
  els.historyEmpty.hidden = true;
  els.history.hidden = false;
  const now = Date.now();
  history.forEach((item, idx) => {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'history-name';
    name.textContent = item.name;
    const time = document.createElement('span');
    time.className = 'history-time';
    const diff = Math.max(1, Math.round((now - item.ts) / 1000));
    time.textContent = idx === 0 ? 'JUST NOW' : diff < 60 ? diff + 's AGO' : Math.round(diff / 60) + 'm AGO';
    li.append(name, time);
    li.title = 'Click to copy';
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    li.addEventListener('click', () => copyName(item.name, time));
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copyName(item.name, time); } });
    els.history.appendChild(li);
  });
}

function persist() {
  try {
    localStorage.setItem('codename-forge-history', JSON.stringify(history.slice(0, 14)));
  } catch { /* storage unavailable */ }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem('codename-forge-history');
    if (raw) history = JSON.parse(raw) || [];
  } catch { history = []; }
  renderHistory();
}

/* ---------- batch ---------------------------------------------------- */
function renderBatch() {
  els.batch.classList.add('is-visible');
  const names = [];
  for (let i = 0; i < 10; i++) names.push(generate(patternFilter).name);
  els.batch.innerHTML = '';
  names.forEach((n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'batch-item';
    b.textContent = n;
    b.title = 'Click to copy';
    b.addEventListener('click', () => copyName(n, b));
    els.batch.appendChild(b);
  });
  if (!reduceMotion) {
    $$('.batch-item').forEach((el, i) => setTimeout(() => scramble(el, el.textContent, 420), i * 45));
  }
}

/* ---------- record grid ---------------------------------------------- */
function renderRecord(filter = '') {
  const q = filter.trim().toLowerCase();
  const list = RECORD.filter((r) => !q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q));
  els.grid.innerHTML = '';
  els.count.textContent = list.length + ' / ' + RECORD.length + ' NAMES';
  list.forEach((r) => {
    const card = document.createElement('article');
    card.className = 'record-card';
    const tagClass = r.tag === 'DISCLOSED' ? 'record-tag dim' : 'record-tag';
    card.innerHTML = `
      <h3 class="record-name">${escapeHtml(r.name)}</h3>
      <span class="${tagClass}">${escapeHtml(r.tag)}</span>
      <p class="record-desc">${escapeHtml(r.desc)}</p>
      <span class="record-era">PUBLIC RECORD</span>
    `;
    els.grid.appendChild(card);
  });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- clipboard ------------------------------------------------- */
async function copyName(text, el) {
  const done = () => {
    if (el) {
      const prev = el.textContent;
      el.textContent = 'COPIED';
      el.style.color = 'var(--green)';
      setTimeout(() => { el.textContent = prev; el.style.color = ''; }, 900);
    }
  };
  try {
    await navigator.clipboard.writeText(text);
    done();
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* noop */ }
    ta.remove();
    done();
  }
}

/* ---------- events ----------------------------------------------------- */
$('#generateBtn').addEventListener('click', () => renderResult(generate(patternFilter)));
$('#copyBtn').addEventListener('click', () => { if (current) copyName(current.name, $('#copyBtn')); });
$('#batchBtn').addEventListener('click', renderBatch);
$('#clearBtn').addEventListener('click', () => {
  history = [];
  renderHistory();
  persist();
});
$('#filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  patternFilter = btn.dataset.pattern;
  els.chips.forEach((c) => {
    const on = c === btn;
    c.classList.toggle('is-active', on);
    c.setAttribute('aria-pressed', String(on));
  });
});
$('#recordSearch').addEventListener('input', (e) => renderRecord(e.target.value));
document.addEventListener('keydown', (e) => {
  if ((e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    e.preventDefault();
    renderResult(generate(patternFilter));
  }
});

/* ---------- boot ------------------------------------------------------- */
renderRecord();
loadHistory();
renderResult(generate('auto'));
