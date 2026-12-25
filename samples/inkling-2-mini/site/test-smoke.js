/* Smoke test: load the real page in jsdom and exercise the UI. */
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const root = __dirname;
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const dataSrc = fs.readFileSync(path.join(root, "js/data.js"), "utf8");
const appSrc = fs.readFileSync(path.join(root, "js/app.js"), "utf8");

const dom = new JSDOM(html, {
  url: "http://localhost/",
  runScripts: "outside-only",
  pretendToBeVisual: true
});
const { window } = dom;
const errors = [];
window.addEventListener("error", (e) => errors.push("window error: " + (e.message || e)));

// inject scripts in order like the page does
try {
  window.eval(dataSrc);
  window.eval(appSrc);
} catch (e) {
  console.error("FATAL during script eval:", e.message);
  process.exit(1);
}

const $ = (id) => window.document.getElementById(id);

const results = [];
const check = (name, cond) => {
  results.push({ name, pass: !!cond });
  console.log((cond ? "PASS" : "FAIL") + "  " + name);
};

// --- build UI sanity ---
check("classifications populated", $("classification").options.length === 4);
check("format chips built", window.document.querySelectorAll(".format-chip").length === 8);
check("classification banner text", $("bannerTopText").textContent.includes("TOP SECRET"));
check("stamp reflects classification", window.document.querySelector(".stamp").textContent === "TOP SECRET");

// --- generation ---
$("count").value = "3";
$("generateBtn").click();
const out = $("codename").textContent;
check("primary codename generated", out && out.length > 3 && !out.includes("AWAITING"));
check("batch items rendered", $("outputBatch").children.length === 3);
check("meta format set", $("metaFormat").textContent.startsWith("FORMAT:"));
check("meta ref set", $("metaId").textContent.startsWith("REF:"));
check("save button enabled", !$("saveBtn").disabled);
check("copy all visible", !$("copyAllBtn").hidden);

// change classification and regenerate
$("classification").value = "secret";
$("classification").dispatchEvent(new window.Event("change", { bubbles: true }));
$("generateBtn").click();
check("banner updates on classification change", $("bannerTopText").textContent === "SECRET // NOFORN");
check("stamp updates on classification change", window.document.querySelector(".stamp").textContent === "SECRET");

// wrap toggle
$("wrap").checked = false;
$("generateBtn").click();
const wrapped = $("codename").textContent;
check("no banner prefix when wrap off", !wrapped.startsWith("SECRET"));
$("wrap").checked = true;
$("generateBtn").click();
check("banner prefix when wrap on", $("codename").textContent.startsWith("SECRET // NOFORN"));

// format selection
const chips = window.document.querySelectorAll(".format-chip");
chips[4].click(); // CODEWORD
$("generateBtn").click();
check("codeword format generates", $("codename").textContent.length > 0);
check("chip aria-pressed for codeword", chips[4].getAttribute("aria-pressed") === "true");

// save record
$("saveBtn").click();
const listCount = $("recordsList").querySelectorAll("li:not(.records-empty)").length;
check("record saved", listCount === 1);
check("records persisted to localStorage", (JSON.parse(window.localStorage.getItem("codenames.records") || "[]")).length === 1);

// delete record via DEL button
const delBtn = $("recordsList").querySelector(".rec-del");
delBtn.click();
check("record deleted", $("recordsList").querySelectorAll("li:not(.records-empty)").length === 0);
check("empty state shown", $("recordsList").textContent.includes("No records"));

// clear button safety (nothing to clear)
$("clearRecordsBtn").click();
check("clear with empty records is safe", $("recordsList").textContent.includes("No records"));

// toast element appears after save
$("generateBtn").click();
$("saveBtn").click();
check("toast shown after save", !!window.document.querySelector(".toast.show"));

// keyboard Enter regenerates
window.document.body.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
check("Enter regenerates", $("codename").textContent.length > 3);

console.log(errors.length ? "\nPAGE ERRORS:\n" + errors.join("\n") : "\nNo page errors.");

const failed = results.filter((r) => !r.pass);
console.log("\n" + results.filter(r => r.pass).length + "/" + results.length + " checks passed");
if (failed.length || errors.length) process.exit(1);
