"use strict";
// Documentary checks for the dated T03 proposal. These do not run PIMS,
// establish GitHub ancestry, approve an obligation or close a readiness gate.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const root = path.resolve(__dirname, "../..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const editions = ["", ".de"];
const slug = "SHIS-T03-PIMS-DISPOSITION-2026-12-27";
const docs = editions.map(e => read("decisions/" + slug + e + ".md"));
const checklists = editions.map(e => read("templates/PRODUCT-TRANSFER-CHECKLIST" + e + ".md"));
const seq = (prefix,n,digits) => Array.from({length:n},(_,i) => prefix+String(i+1).padStart(digits,"0"));
const rows = (doc, regex) => doc.split("\n").map(line => line.match(regex)).filter(Boolean).map(m => m[1]);

test("T03-01: precedence is separate from original principles/incident severity", () => {
  for (const doc of docs) {
    assert.deepEqual(rows(doc,/^\| (H[1-5]) \|/),seq("H",5,1));
    assert(doc.includes("H1–H5"));
    assert(doc.includes("H1"));
  }
});

test("T03-02: each prior PIMS finding and adjacent restore risk has a disposition", () => {
  for (const doc of docs) {
    assert.deepEqual(rows(doc,/^\| (F-\d{2}|CR-14) \|/),["F-01","F-02","F-04","F-03","F-05","CR-14"]);
    for (const x of ["PT-01","PT-02","PT-03","PT-04","129/131","51993874192"]) assert(doc.includes(x),x);
  }
});

test("T03-03: eight acceptance observations are proposed, not product results", () => {
  for (const doc of docs) {
    assert.deepEqual(rows(doc,/^\| (T03-P\d{2}) \|/),seq("T03-P",8,2));
    for (const x of ["OPEN / NOT RUN","G10-04","NVDA","SQLite"]) assert(doc.includes(x),x);
  }
  assert(docs[0].includes("No new execution of PIMS"));
  assert(docs[1].includes("Keine neue PIMS-Ausführung"));
});

test("T03-04: pinned SHIS/PIMS references and open PIMS PRs remain visible", () => {
  for (const doc of docs) {
    for (const token of ["38f553ca17bdbafca78e2667b989be4877be5242","9c01dcbf26f3f0b62a6dc3f564c67cb25dcf83ad","61b221d27eb9c96b5b14300b8a12c4778091dd98","10e2cda172fa5632dd597747014289da21b0c8fc","/SASD-PIMS/pull/8","/SASD-PIMS/pull/9","/SASD-Quality-Gates"]) assert(doc.includes(token),token);
  }
});

test("T03-05: original TR rows retained and all 15 have three proposed subchecks", () => {
  for (const c of checklists) {
    const [base,refine] = c.split(/^## SHIS-T03/m);
    assert(base && refine);
    assert.deepEqual(rows(base,/^\| (TR-\d{2}) \|/),seq("TR-",15,2));
    assert.deepEqual(rows(refine,/^\| (TR-\d{2}) \|/),seq("TR-",15,2));
    for (const line of refine.split("\n").filter(l=>/^\| TR-\d{2} \|/.test(l)))
      for (const marker of ["a. ","b. ","c. "]) assert(line.includes(marker),line.slice(0,20)+marker);
    for (const status of ["PASS","FAIL","OPEN","BLOCKED","NOT RUN","N/A","PARTIAL"]) assert(refine.includes(status),status);
  }
});

test("T03-06: branch audit is aligned and records no unique commits, not deletion", () => {
  const expected = [["review/shis-t02-requirement-candidates-2026-12-26","22","26d499270c17867f1fea92a5beaa3a1cc2e89db5","2"],["docs/shis-content-transition-2026-12-26","21","4cd3a9ccd42b33acd3151fd03c39b7d803e5f663","8"],["docs/pims-product-transfer-2026-12-26","20","4860ec4e49ef12655cf781b4c1e2c4020fdc43a6","7"],["test/rm-18-consolidation-2026-12-26","19","547cb6b15a0cc8eb43bf9e523eadff988ab6b00d","11"],["test/rm-17-notice-management-2026-12-26","18","db11a6db19544e13761716259463bf3ac698d6f0","13"]];
  for (const doc of docs) {
    const entries = [...doc.matchAll(/^\| `([^`]+)` \| #(\d+) \| `([0-9a-f]{40})` \| 0 \| (\d+) \|/gm)].map(m=>m.slice(1));
    assert.deepEqual(entries,expected);
  }
  assert(docs[0].includes("was not performed"));
  assert(docs[1].includes("wurde nicht durchgeführt"));
});

test("T03-07: explicit scope, no normative or product acceptance, and live entry points", () => {
  assert(docs[0].includes("PIMS is deliberately left unchanged"));
  assert(docs[1].includes("PIMS bleibt bewusst unverändert"));
  for (const e of editions) {
    for (const f of ["README","ROADMAP","STANDARD","CHANGELOG","AGENTS","decisions/FOUNDATION-DECISIONS","decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26","research/PIMS-PRODUCT-TRANSFER-2026-12-26","guidelines/PRODUCT-TRANSFER","templates/PRODUCT-TRANSFER-CHECKLIST"])
      assert(read(f+e+".md").includes(slug+e+".md"),f+e);
    assert(read("standard/REQUIREMENTS"+e+".md").includes("CANDIDATE"));
  }
});
