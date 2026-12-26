"use strict";
// Structural checks for the T02 review record, not normative or product acceptance.
// IDs and classifications are the reviewed 2026-12-26 snapshot. If a later,
// explicitly approved review supersedes it, retain the dated record and adapt
// the live-reference check rather than rewriting the historical proposal.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const root = path.resolve(__dirname, "../..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const editions = ["", ".de"];
const ids = Array.from({length: 14}, (_, i) => "SHIS-R-" + String(i + 1).padStart(3, "0"));
const kinds = ["R", ...Array(11).fill("I"), "V", "G"];
const review = editions.map(e => read("standard/SHIS-T02-REVIEW" + e + ".md"));
const sections = review.map(s => [...s.matchAll(/^### (SHIS-R-\d{3}) — [^\n]+ \(([IRVG])\)$/gm)].map(m => ({id:m[1], kind:m[2]})));
// Delimit on headings, not blank lines, so all four labeled paragraphs are seen.
const blocks = review.map(s => s.split(/^### /m).slice(1, 15).map(b => b.split(/^## /m)[0]));
const rows = s => s.split("\n").filter(l => /^\| SHIS-R-\d{3} \|/.test(l)).map(l => l.split("|").slice(1,-1).map(c=>c.trim()));
const matrix = review.map(s=>rows(s).filter(c=>c.length===9));
const overlap = review.map(s=>rows(s).filter(c=>c.length===3));
const modality = review.map(s=>rows(s).filter(c=>c.length===4));

test("T02-01: every original candidate reviewed once, in order, same proposed kind", () => {
  for (const r of sections) {
    assert.deepEqual(r.map(x=>x.id), ids);
    assert.deepEqual(r.map(x=>x.kind), kinds);
  }
  for (const e of editions) {
    const initial = rows(read("standard/REQUIREMENTS"+e+".md"));
    assert.deepEqual(initial.map(c=>c[0]),ids);
    assert.deepEqual(initial.map(c=>c[1]),["E",...Array(11).fill("I"),"E","I"]);
  }
});
test("T02-02: every candidate has critique, revised wording, subchecks and evidence/effort", () => {
  for (const [i,lang] of blocks.entries()) {
    assert.equal(lang.length,14);
    const labels = i===0 ? ["Critique","Proposed text","Subchecks","Evidence/effort"] : ["Kritik","Vorschlag","Teilprüfungen","Evidenz/Aufwand"];
    for (const [j,b] of lang.entries()) {
      for (const label of labels) assert(b.includes("- **"+label+":**"), ids[j]+" "+label);
      for (const step of ["a.","b.","c."]) assert(new RegExp("(?:^|\\s)"+step.replace(".","\\.")+"(?:\\s|$)").test(b),ids[j]+" "+step);
    }
  }
});
test("T02-03: all seven profiles aligned, applicability only, kinds match headings", () => {
  for (const mat of matrix) {
    assert.deepEqual(mat.map(c=>c[0]),ids);
    assert.deepEqual(mat.map(c=>c[1]),kinds);
    for (const c of mat) assert(c.slice(2).every(x=>["X","F","Q"].includes(x)));
  }
  assert.deepEqual(matrix[0],matrix[1]);
  for (const m of modality) {
    assert.deepEqual(m.map(c=>c[0]),ids);
    for (const c of m) assert(c.slice(1).every(Boolean));
  }
});
test("T02-04: all 14 desktop overlap traces have identical references in both languages", () => {
  for (const mapping of overlap) {
    assert.deepEqual(mapping.map(c=>c[0]),ids);
    assert(mapping.every(c=>c[1] && c[2]));
  }
  assert.deepEqual(overlap[0].map(c=>c.slice(0,2)),overlap[1].map(c=>c.slice(0,2)));
});
test("T02-05: six paper cases and eight cross-cutting tensions present in both languages", () => {
  for (const [prefix,count] of [["DR",6],["TC",8]]) {
    const expected=Array.from({length:count},(_,i)=>prefix+"-"+String(i+1).padStart(2,"0"));
    for (const r of review) assert.deepEqual([...r.matchAll(new RegExp("^\\| ("+prefix+"-\\d{2}) ","gm"))].map(m=>m[1]),expected);
  }
});
test("T02-06: pinned source URLs and technical evidence IDs align across editions", () => {
  const sources = s => [...new Set([...s.matchAll(/https:\/\/github\.com\/Robin-Goerlach\/[^\s)]+/g)].map(m=>m[0]))].sort();
  assert.deepEqual(sources(review[0]), sources(review[1]));
  for (const token of ["PT-02","PT-03","PT-04","129/131","51993874192","G10-04","RDS-CORE-001","D-33"]) {
    for (const r of review) assert(r.includes(token),token);
  }
});
test("T02-07: explicit candidate status, decision open and live entry points in both languages", () => {
  assert(review[0].includes("All 14 original rows remain CANDIDATE"));
  assert(review[1].includes("Alle 14 ursprünglichen Zeilen bleiben CANDIDATE"));
  for (const e of editions) {
    for (const file of ["README","ROADMAP","STANDARD","CHANGELOG","standard/REQUIREMENTS","decisions/FOUNDATION-DECISIONS"]) {
      assert(read(file+e+".md").includes("SHIS-T02-REVIEW"+e+".md"),file+e);
    }
  }
});
