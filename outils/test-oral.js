const fs=require('fs');const R=require('path').join(__dirname,'..')+'/';const src=fs.readFileSync(R+'app.js','utf8');
global.window={}; fs.readdirSync(R).filter(f=>/^data-.*\.js$/.test(f)).forEach(f=>require(R+f));
const VOC=()=>window.VOCAB, VERB=()=>window.VERBES, esc=s=>String(s), judge=()=>false, DB={display:'int'};
const grab=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);if(i<0||j<0)throw a;return src.slice(i,j)};
eval(grab('  const AR2L = {','  const toLat')+grab('  const AR_DIAC','  const WHY = {')+';global.J=voiceJudge;global.H=diffHtml;global.arNorm=arNorm;global.arSkel=arSkel');
// --- toutes les cibles orales, comme dans l'app
const C=[];
VOC().forEach(w=>w.eg&&w.eg.ar&&C.push({k:'vocab',id:w.id,V:{targets:[w.eg.ar],src:w.dz&&w.dz.ar}}));
VERB().forEach(v=>v.eg.pastAr&&C.push({k:'verbe',id:v.id,V:{targets:[v.eg.pastAr+' '+v.eg.presAr],src:((v.dz||{}).pastAr||'')+' '+((v.dz||{}).presAr||'')}}));
const PK=['ana','inta','inti','huwa','hiya','i7na','intu','humma'];
VERB().forEach(v=>v.conj&&Object.keys(v.conj).forEach(t=>{const P=Object.keys(v.conj[t]);P.forEach(p=>{const f=v.conj[t][p];if(P.some(q=>q!==p&&arSkel(v.conj[t][q].ar)===arSkel(f.ar)&&v.conj[t][q].l!==f.l))return;
  C.push({k:'conj',id:v.id+'-'+t+'-'+p,V:{targets:[f.ar],strict:true,others:P.filter(q=>q!==p&&v.conj[t][q].l!==f.l).map(q=>v.conj[t][q].ar)}})})}));
[].concat(window.EX1||[],window.EX1_MA||[]).forEach(q=>{const g=q.options.find(o=>o.ok);g.egAr&&C.push({k:'phrase1',id:q.id,V:{targets:[g.egAr],others:q.options.filter(o=>!o.ok).map(o=>o.egAr).filter(Boolean),src:q.dzAr}})});
[].concat(window.EX2||[],window.EX2_MA||[]).forEach(q=>C.push({k:'phrase2',id:q.id,V:{targets:[q.answer.map(w=>w.ar).join(' ')],traps:q.traps.map(x=>x.ar).filter(Boolean)}}));
module.exports={C,J:global.J,H:global.H,arNorm,arSkel};
if(process.env.LONG){C.filter(c=>c.k==='phrase2').map(c=>[c.id,c.V.targets[0],arSkel(c.V.targets[0]).replace(/[اوي]/g,'').length]).filter(x=>x[2]>=14).forEach(x=>console.log(x.join(' | ')));process.exit()}
if(require.main===module){
const NEARS={'ح':'ه','ص':'س','ق':'ك','ط':'ت','ض':'د','ظ':'ز','ع':''};
const far=c=>c!=='ر'?'ر':'ل';
const stat={};const bad=[];const add=(k,cat,ok)=>{stat[k]=stat[k]||{};const s=stat[k][cat]=stat[k][cat]||[0,0];s[ok?0:1]++};
for(const c of C){const t=c.V.targets[0];const n=arNorm(t);
  // 1. juste
  const r0=c.V.price!=null?{r:'exact'}:J([t],c.V);add(c.k,'1 juste accepté',r0.r==='exact');if(r0.r!=='exact')bad.push(['juste refusé',c.id,t,JSON.stringify(r0)]);
  const chars=[...n];
  chars.forEach((ch,i)=>{ if(ch===' ')return;
    const mk=rep=>chars.slice(0,i).join('')+rep+chars.slice(i+1).join('');
    if(!'اوي'.includes(ch)&&!(i===0&&ch==='ا')){ // consonne forte remplacée par une lettre éloignée
      const h=mk(far(ch)), r=J([h],c.V); add(c.k,'2 consonne fausse refusée',!r.r); if(r.r&&bad.filter(b=>b[0]==='consonne').length<40)bad.push(['consonne',c.id,t,h,r.r]);
      if(r.r!=='exact'&&!/<li>/.test(H(t,h)))bad.push(['pas d\'explication',c.id,t,h]);
    }
    if(NEARS[ch]!==undefined&&!(ch==='ح'&&/-fut-/.test(c.id)&&i===0)){const h=mk(NEARS[ch]),r=J([h],c.V);add(c.k,'3 '+ch+' mal prononcé ≠ juste',r.r!=='exact');if(r.r==='exact')bad.push(['proche '+ch,c.id,t,h]);}
    if('قثذظ'.includes(ch)){const h=mk({'ق':'أ','ث':'ت','ذ':'د','ظ':'ض'}[ch]),r=J([h],c.V);add(c.k,'5 prononciation du Caire acceptée',!!r.r);if(!r.r)bad.push(['caire refusé '+ch,c.id,t,h,JSON.stringify(r)]);}
    if(ch==='ي'||ch==='و'){const h=mk(ch==='ي'?'و':'ي'),r=J([h],c.V);add(c.k,'4 voyelle longue ī/ū ≠ juste',r.r!=='exact');if(r.r)bad.push(['voyelle acceptée',c.id,t,h,r.r]);}
  });
}
for(const k in stat){console.log('\n'+k);for(const cat of Object.keys(stat[k]).sort()){const[o,f]=stat[k][cat];console.log(`  ${cat.padEnd(30)} ${o}/${o+f}  (${Math.round(100*o/(o+f))} %)`)}}
const g={};bad.forEach(b=>(g[b[0]]=g[b[0]]||[]).push(b));for(const k in g){console.log('\n#',k,g[k].length);g[k].slice(0,8).forEach(b=>console.log('  ',b.slice(1).join(' | ')))}
}
