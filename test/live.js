// Tester spillet mod de rigtige servere: tre telefoner hopper ind og slår med terningen.
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright-core');
const W=ms=>new Promise(r=>setTimeout(r,ms));
const base=process.env.BASE||'http://localhost:8000/';
if(!process.env.BASE)http.createServer((q,r)=>{const u=q.url.split('?')[0];fs.readFile(path.join(__dirname,'..',u==='/'?'index.html':path.basename(u)),(e,d)=>{r.writeHead(e?404:200,{'content-type':u.endsWith('js')?'text/javascript':'text/html'});r.end(d||'')})}).listen(8000);
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const only of process.env.BASE?['']:['','emqx','hivemq']){
 const pg=async()=>{const p=await(await b.newContext({viewport:{width:384,height:740}})).newPage();p.on('pageerror',e=>{console.log('fejl',e.message);bad++});return p};
 const a=await pg();await a.goto(base+(process.env.BASE?'':'?live=1'+(only?'&only='+only:'')));await a.click('#create');await a.waitForSelector('#name');const url=a.url(),ps=[a,await pg(),await pg()];
 const code=new URL(url).searchParams.get('rum');for(const p of ps.slice(1)){await p.goto(base+(process.env.BASE?'':'?live=1'+(only?'&only='+only:'')));await p.fill('#code',code.toLowerCase());await p.click('#codeform button');await p.waitForSelector('#name')}
 for(const[i,p]of ps.entries()){await p.fill('#name','Test'+i);await p.click('#jbtn')}
 const t0=Date.now();let n;do{await W(500);n=await Promise.all(ps.map(p=>p.locator('#ppl li').count()))}while(!n.every(x=>x===3)&&Date.now()-t0<30000);console.log('alle samlet efter',(Date.now()-t0)/1000,'s, status:',await Promise.all(ps.map(p=>p.textContent('#note'))));
 for(const p of ps)await p.click('#close');
 let ok=n.every(x=>x===3);
 if(ok){await ps[1].click('#act');await W(2500);const r=[];for(const p of ps)if((await p.textContent('#act'))==='Slå med terningerne')r.push(p);
  if(r.length===1){const t=Date.now();await r[0].click('#act');let T;for(let i=0;i<50;i++){await W(500);T=await Promise.all(ps.map(p=>p.textContent('#ctitle')));if(T.every(x=>x&&x===T[0]))break}console.log('kort hos alle efter',(Date.now()-t)/1000,'s');ok=T.every(x=>x&&x===T[0]);console.log(T)
   // en, der kommer sent, skal få hele spillet
   const l=await pg();await l.goto(url);let c=0;for(let i=0;i<50&&c<3;i++){await W(500);c=await l.locator('#ppl li').count()}console.log('sen gæst ser',c);ok=ok&&c===3}else{ok=false;console.log('antal med tur',r.length)}}
 console.log(only||'begge',n,ok?'OK':'FEJL');if(!ok)bad++}
await b.close();process.exit(bad?1:0)})();
