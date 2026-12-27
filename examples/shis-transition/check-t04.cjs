"use strict";
// Structural/documentary safeguards for T04, not product tests or a gate.
// Struktur-/Dokumentationsprüfungen für T04, keine Produkttests oder Freigabegates.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const root = path.resolve(__dirname, "../..");
const read = p => fs.readFileSync(path.join(root,p), "utf8");
const editions = ["", ".de"];
const review = "decisions/SHIS-T04-REVIEW-2026-12-27";
const profiles = "standard/PROFILES";
const governance = "standard/GOVERNANCE";
const ids = (prefix,n,digits) => Array.from({length:n},(_,i)=>prefix+String(i+1).padStart(digits,"0"));
const rows = (doc,re) => doc.split("\n").filter(l=>re.test(l)).map(l=>l.split("|").slice(1,-1).map(s=>s.trim()));
const pair = name => editions.map(e=>read(name+e+".md"));
const p = pair(profiles), g = pair(governance), r = pair(review);
const requirementIds = ids("SHIS-R-",14,3);

// Check actual rows, not just mentions; labels are descriptive, not normative IDs.
test("T04-01: seven modality labels and staged maturity match",()=>{
  const expected = [["Desktop","CANDIDATE"],["Web","CANDIDATE"],["CLI","TRANSFER"],["TUI","TRANSFER"],["Touch","EXPLORATORY"],["Speech","EXPLORATORY"],["AI","EXPLORATORY"]];
  for(const doc of p){
    const table=rows(doc,/^\| (Desktop|Web|CLI|TUI|Touch|Speech|AI) \|/);
    assert.deepEqual(table.map(c=>[c[0],c[1].split(" ")[0]]),expected);
    assert(table.every(c=>c.length===3&&c[2].length>40));
  }
});

test("T04-02: Desktop/Web matrix traces every unchanged ID, both outcomes and proposed type",()=>{
  const expected=requirementIds.map((id,i)=>[id,i===0?"R":i===12?"V":i===13?"G":"I"]);
  for(const doc of p){
    const table=rows(doc,/^\| SHIS-R-\d{3} \|/);
    assert.deepEqual(table.map(c=>[c[0],c[1].split(" ")[0]]),expected);
    assert(table.every(c=>c.length===4&&c[2].length>30&&c[3].length>30&&c[2]!==c[3]));
  }
  for(const doc of pair("standard/REQUIREMENTS"))
    assert.deepEqual(rows(doc,/^\| SHIS-R-\d{3} \|/).map(c=>c[0]),requirementIds);
});

test("T04-03: CLI/TUI transfer probes cover all candidate topics with matching valid traces",()=>{
  const maps=p.map(doc=>rows(doc,/^\| PF-\d{2} \|/).map(c=>[c[0],c[1].match(/SHIS-R-\d{3}/g)]));
  for(const m of maps){
    assert.deepEqual(m.map(c=>c[0]),ids("PF-",4,2));
    assert.deepEqual([...new Set(m.flatMap(c=>c[1]))].sort(),requirementIds);
  }
  assert.deepEqual(maps[0],maps[1]);
});

test("T04-04: five governance steps and cross-standard role categories are present",()=>{
  for(const doc of g){
    const table=rows(doc,/^\| GVP-\d{2} \|/);
    assert.deepEqual(table.map(c=>c[0]),ids("GVP-",5,2));
    assert(table.every(c=>c[1].length>60));
    for(const s of ["SHIS","SDS","RDS","SQG","SES","SASD UI Toolkit","G10-04","CANDIDATE","PROCEED/HOLD/STOP"]) assert(doc.includes(s),s);
  }
});

test("T04-05: phase handoff matches the actual checklist section boundaries",()=>{
  for(const [i,e] of editions.entries()){
    const tr=read("templates/PRODUCT-TRANSFER-CHECKLIST"+e+".md");
    const phases=tr.split(/^## /m).filter(s=>/^### TR-/m.test(s));
    assert.equal(phases.length,3);
    const ranges=phases.map(s=>[...s.matchAll(/^### (TR-\d{2})$/gm)].map(x=>x[1]));
    assert.deepEqual(ranges,[ids("TR-",6,2),ids("TR-",12,2).slice(6),ids("TR-",15,2).slice(12)]);
    for(const range of ranges) assert(g[i].includes(range[0]+"–"+range.at(-1).slice(3)),range);
  }
});

test("T04-06: critical tensions and paper cases retained in both languages",()=>{
  for(const doc of r){
    const concerns=rows(doc,/^\| T04-C\d{2} /);
    assert.deepEqual(concerns.map(c=>c[0].split(" ")[0]),ids("T04-C",10,2));
    const cases=rows(doc,/^\| T04-CASE-\d{2} \|/);
    assert.deepEqual(cases.map(c=>c[0]),ids("T04-CASE-",12,2));
    assert(cases.every(c=>c.length===3&&c[2].length>60));
  }
  assert(r[0].includes("not actual observed product results"));
  assert(r[1].includes("keine tatsächlichen beobachteten Produktergebnisse"));
});

test("T04-07: pinned neighboring source URLs agree and authority is bounded",()=>{
  const urls=r.map(doc=>[...new Set(doc.match(/https:\/\/github\.com\/[^\s)]+/g))].sort());
  assert.deepEqual(urls[0],urls[1]);
  for(const sha of ["44ccd9a5bfe2f523c678a62651b680d532478aff","9c01dcbf26f3f0b62a6dc3f564c67cb25dcf83ad","f12e2c038205892107440b4a58bfd41f21214036","51f11800cc341ada9cf8b87ea0b76cc933c1a52c","4f535a2c093c10760d54a7a4f15e2e66a47bb555","44966ccd7dcb2f617abefc97ad320ea46755ed12","b4a9cef89aa453b0d69ae340715e864ef93b499c","245feb5f32bd3d047a2b467f4052d98f4fbe069d","4ffc6b02fff11f15fe65b8646bef470471fba58e"]){
    for(const doc of r) assert(doc.includes(sha),sha);
  }
});

test("T04-08: live records link candidate and preserve four transition steps",()=>{
  for(const e of editions){
    for(const f of ["README","STANDARD","ROADMAP","AGENTS","CHANGELOG","decisions/FOUNDATION-DECISIONS"]){
      const doc=read(f+e+".md");
      for(const name of ["PROFILES","GOVERNANCE","SHIS-T04-REVIEW-2026-12-27"])
        assert(doc.includes(name+e+".md"),f+" "+name);
    }
    const tr=read("templates/PRODUCT-TRANSFER-CHECKLIST"+e+".md");
    assert(tr.includes("PROFILES"+e+".md")&&tr.includes("GOVERNANCE"+e+".md"));
    assert.deepEqual(rows(read("ROADMAP"+e+".md"),/^\| SHIS-T\d{2} \|/).map(c=>c[0]),ids("SHIS-T",4,2));
  }
});

test("T04-09: no adoption, product test or gate closure is claimed",()=>{
  assert(p[0].includes("No normative adoption"));
  assert(p[1].includes("Keine normative Übernahme"));
  assert(g[0].includes("not an adopted procedure"));
  assert(g[1].includes("kein verabschiedetes Verfahren"));
  assert(r[0].includes("No new PIMS run or write")&&r[0].includes("G10-04 closure"));
  assert(r[1].includes("Keine neue PIMS-Ausführung oder Schreiboperation")&&r[1].includes("G10-04-Schließung"));
});
