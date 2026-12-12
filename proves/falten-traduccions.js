// Executa: python3 -m http.server 8765 (a l'arrel) i després node proves/falten-traduccions.js
// Llista la teoria, les regles, les explicacions i els enunciats d'anglés que encara no tenen traducció a i18n-eng.js.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.addInitScript(()=>{sessionStorage.setItem('rl-who','1')});
await p.goto('http://localhost:8765/index.html#prova');await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const I=window.I18N,out=[];const ok=s=>I.t(s,'eng')!==s||I.t(s,'back')!==s;
 for(const t of window.__t.T){if(t.lang!=='eng')continue;
  for(const x of (window.TEORIA[t.id]||[]))if(!(x in I.eng)&&!(x in I.back))out.push('teoria '+t.id+': '+x);
  if(t.rule&&!ok(t.rule))out.push('regla '+t.id+': '+t.rule);
  for(const i of t.items){if(i.e&&!ok(i.e))out.push('explicació '+t.id+': '+i.e);if(i.ins&&!ok(i.ins))out.push('enunciat '+t.id+': '+i.ins)}}
 return [...new Set(out)]});
console.log(r.join('\n'));console.log('falten',r.length);await b.close()})();
