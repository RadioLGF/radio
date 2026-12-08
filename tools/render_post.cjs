// uso: node tools/render_post.cjs  (lê ganhadora.json, gera social/ganhadora-<ciclo>.png)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const g=JSON.parse(fs.readFileSync(path.join(__dirname,'..','ganhadora.json'),'utf8'));
if(!g.ganhadora){console.log('sem votos neste ciclo');process.exit(0)}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const u='file://'+path.join(__dirname,'post_ganhadora.html')+'?id='+encodeURIComponent(g.ganhadora.id)+'&t='+encodeURIComponent(g.ganhadora.titulo)+'&v='+g.ganhadora.votos;
await p.goto(u);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const out=path.join(__dirname,'..','social','ganhadora-'+g.ciclo+'.png');await p.screenshot({path:out});console.log(out);await b.close()})();
