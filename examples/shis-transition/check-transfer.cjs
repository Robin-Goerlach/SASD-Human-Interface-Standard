"use strict";
// Documentary structure and trace regression only; not semantic translation,
// runtime, accessibility or requirement approval evidence.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const root = path.resolve(__dirname, "../..");
const read = p => fs.readFileSync(path.join(root,p),"utf8");
const editions = ["",".de"];
const ids = (p,n,w=2) => Array.from({length:n},(_,i)=>p+String(i+1).padStart(w,"0"));
const tr = ids("TR-",15);
const sub = tr.flatMap(x=>["a","b","c"].map(y=>x+"."+y));
const requirements = ids("SHIS-R-",14,3);
const checklist = editions.map(e=>read("templates/PRODUCT-TRANSFER-CHECKLIST"+e+".md"));
const priority = editions.map(e=>read("standard/PRIORITY-AND-TRADEOFFS"+e+".md"));
const review = editions.map(e=>read("decisions/SHIS-TRANSFER-REFINEMENT-2026-12-27"+e+".md"));
const matches = (s,re)=>[...s.matchAll(re)].map(m=>m[1]);
const uniq = x=>[...new Set(x)].sort();

test("TRF-01: 15 stable parent IDs and 45 local observation IDs occur once in order",()=>{
 for(const s of checklist){
  assert.deepEqual(matches(s,/^### (TR-\d\d)$/gm),tr);
  assert.deepEqual(matches(s,/^- \*\*(TR-\d\d\.[abc]):\*\*/gm),sub);
 }
});
test("TRF-02: candidate trace parity and original register reverse mapping preserved",()=>{
 const mapping=checklist.map(s=>s.split(/^### TR-/m).slice(1).map(b=>matches(b.split(/^- \*\*/m)[0],/(SHIS-R-\d{3})/g)));
 assert.deepEqual(mapping[0],mapping[1]);
 assert.deepEqual(uniq(mapping[0].flat()),requirements);
 for(const e of editions){
  for(const line of read("standard/REQUIREMENTS"+e+".md").split("\n").filter(l=>/^\| SHIS-R-/.test(l))){
   const id=line.split("|")[1].trim();
   for(const t of matches(line,/(TR-\d{2})\b/g)) assert(mapping[0][tr.indexOf(t)].includes(id),id+" "+t);
  }
 }
});
test("TRF-03: five levels, all thirteen principles and all fourteen candidates traced in both editions",()=>{
 const traces=priority.map(s=>s.split("\n").filter(l=>/^\| H[1-5] \|/.test(l)).map(l=>({level:l.split("|")[1].trim(),refs:matches(l,/(SDP-P\d{2}|SHIS-R-\d{3})/g)})));
 assert.deepEqual(traces[0],traces[1]);
 for(const rows of traces){
  assert.deepEqual(rows.map(x=>x.level),ids("H",5,1));
  assert.deepEqual(uniq(rows.flatMap(r=>r.refs)),uniq([...ids("SDP-P",13),...requirements]));
 }
});
test("TRF-04: status, provenance, scope and distinct review layers explicit",()=>{
 for(const s of checklist) for(const key of ["PASS","FAIL","OPEN","BLOCKED","NOT RUN","N/A","PARTIAL","D =","T =","L =","P =","U =","38f553ca17bdbafca78e2667b989be4877be5242","G10-04","G10-01–07"]) assert(s.includes(key),key);
 for(const [i,s] of checklist.entries()) for(const label of (i===0?["Design specified","Technical verification","Actual product verification","Comparative / empirical validation"]:["Entwurf spezifiziert","Technisch verifiziert","Am tatsächlichen Produkt verifiziert","Vergleich / empirische Validierung"])) assert(s.includes(label),label);
});
test("TRF-05: all fourteen previous concerns and seven paper cases reconciled",()=>{
 for(const s of review){
  assert.deepEqual(matches(s,/^\| (CR-\d{2}) \|/gm),ids("CR-",14));
  assert.deepEqual(matches(s,/^\| (DR-[A-G]) \|/gm),Array.from("ABCDEFG",x=>"DR-"+x));
  for(const k of ["PT-01","PT-02","PT-03","PT-04","129/131","F-03","F-04","F-05","G10-04","D-33"]) assert(s.includes(k),k);
 }
});
test("TRF-06: correct live entry points and roadmap unchanged in identity",()=>{
 for(const e of editions){
  for(const p of ["README","STANDARD","ROADMAP","CHANGELOG","guidelines/PRODUCT-TRANSFER","decisions/FOUNDATION-DECISIONS"]){
   const s=read(p+e+".md");
   assert(s.includes("PRIORITY-AND-TRADEOFFS"+e+".md"),p);
   assert(s.includes("PRODUCT-TRANSFER-CHECKLIST"+e+".md"),p);
  }
  assert(read("guidelines/REVIEW-EVIDENCE-PRACTICE"+e+".md").includes("PRODUCT-TRANSFER-CHECKLIST"+e+".md"));
 }
});
