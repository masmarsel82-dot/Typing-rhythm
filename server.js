// RITME KETIK — server co-op + leaderboard
// Jalankan:  npm i ws   →   node server.js   →   http://localhost:8080
'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const PORT=process.env.PORT||8080,ROOT=__dirname;
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8','.json':'application/json',
  '.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};

let DB={global:[],daily:[]};
try{const d=JSON.parse(fs.readFileSync(path.join(ROOT,'scores.json'),'utf8'));
  if(d&&Array.isArray(d.global)&&Array.isArray(d.daily))DB=d;}catch(e){}
let saveT=null;
function save(){clearTimeout(saveT);
  saveT=setTimeout(()=>fs.writeFile(path.join(ROOT,'scores.json'),JSON.stringify(DB),()=>{}),1500);}
const today=()=>new Date().toISOString().slice(0,10);
function pruneDaily(){DB.daily=DB.daily.filter(e=>e.date===today());}
function json(res,code,obj){
  res.writeHead(code,{'Content-Type':'application/json','Access-Control-Allow-Origin':'*'});
  res.end(JSON.stringify(obj));
}
function readBody(req,cb){
  let b='';
  req.on('data',c=>{b+=c;if(b.length>4096)req.destroy();});
  req.on('end',()=>{try{cb(JSON.parse(b||'{}'));}catch(e){cb(null);}});
}
const lastPost=new Map();
const rooms=new Map();

const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://x');
  if(u.pathname==='/api/health')return json(res,200,{ok:true,rooms:rooms.size});
  if(u.pathname==='/api/leaderboard'){
    pruneDaily();
    const board=u.searchParams.get('board')==='daily'?'daily':'global';
    return json(res,200,{ok:true,board,entries:DB[board].slice(0,50)});
  }
  if(u.pathname==='/api/score'&&req.method==='POST'){
    const ip=req.socket.remoteAddress||'?';const now=Date.now();
    if(now-(lastPost.get(ip)||0)<3000)return json(res,429,{ok:false,msg:'pelan-pelan 😄'});
    return readBody(req,d=>{
      if(!d)return json(res,400,{ok:false});
      const name=String(d.name||'Pemain').replace(/[<>&"]/g,'').trim().slice(0,24)||'Pemain';
      const score=Math.max(0,Math.min(9999999,Math.floor(+d.score||0)));
      const level=Math.max(1,Math.min(99,Math.floor(+d.level||1)));
      const combo=Math.max(0,Math.min(9999,Math.floor(+d.combo||0)));
      const mode=['solo','coop','daily'].includes(d.mode)?d.mode:'solo';
      const e={name,score,level,combo,mode,date:today(),ts:now};
      const arr=mode==='daily'?DB.daily:DB.global;
      arr.push(e);arr.sort((a,b)=>b.score-a.score||b.combo-a.combo);
      if(arr.length>200)arr.length=200;
      lastPost.set(ip,now);pruneDaily();save();
      return json(res,200,{ok:true,rank:arr.indexOf(e)+1});
    });
  }
  if(u.pathname==='/api/score'&&req.method==='OPTIONS'){
    res.writeHead(204,{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST',
      'Access-Control-Allow-Headers':'Content-Type'});
    return res.end();
  }
  if(u.pathname.startsWith('/api/'))return json(res,404,{ok:false});
  let p=decodeURIComponent(u.pathname);if(p==='/')p='/index.html';
  const file=path.normalize(path.join(ROOT,p));
  if(!file.startsWith(ROOT))return json(res,403,{ok:false});
  fs.readFile(file,(err,buf)=>{
    if(err){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('404');}
    res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream'});
    res.end(buf);
  });
});

const wss=new WebSocketServer({server,path:'/ws'});
const CODECH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode(){
  let c;
  do{c=Array.from({length:4},()=>CODECH[Math.floor(Math.random()*CODECH.length)]).join('');}
  while(rooms.has(c));
  return c;
}
function send(ws,m){if(ws&&ws.readyState===1)ws.send(JSON.stringify(m));}
const HOST_RELAY=new Set(['spawn','st','clear','miss','focus','level','over','wave','emote','pause','resume']);
const GUEST_RELAY=new Set(['try','typo','emote']);
function leaveRoom(ws){
  const meta=ws.meta;if(!meta||!meta.room)return;
  const r=rooms.get(meta.room);
  if(r){
    if(meta.role==='h'){send(r.guest,{t:'peer_left'});rooms.delete(meta.room);}
    else{r.guest=null;send(r.host,{t:'peer_left'});}
  }
  meta.room=null;meta.role=null;
}
wss.on('connection',ws=>{
  ws.meta={room:null,role:null,name:'Pemain'};
  ws.on('message',raw=>{
    let m;try{m=JSON.parse(raw);}catch(e){return;}
    const meta=ws.meta;
    if(m.t==='create'){
      leaveRoom(ws);
      const code=newCode();
      rooms.set(code,{host:ws,guest:null,playing:false});
      meta.room=code;meta.role='h';meta.name=String(m.name||'Pemain').slice(0,24);
      return send(ws,{t:'created',code});
    }
    if(m.t==='join'){
      const code=String(m.code||'').toUpperCase().trim();
      const r=rooms.get(code);
      if(!r)return send(ws,{t:'err',msg:'Room tidak ditemukan.'});
      if(r.guest)return send(ws,{t:'err',msg:'Room sudah penuh.'});
      if(r.playing)return send(ws,{t:'err',msg:'Room sedang bermain.'});
      leaveRoom(ws);
      r.guest=ws;meta.room=code;meta.role='g';meta.name=String(m.name||'Pemain').slice(0,24);
      send(r.host,{t:'joined',partner:meta.name});
      return send(ws,{t:'joined',partner:r.host.meta.name,code});
    }
    if(m.t==='start'){
      const r=rooms.get(meta.room);
      if(!r||meta.role!=='h')return;
      if(!r.guest)return send(ws,{t:'err',msg:'Tunggu partner masuk dulu.'});
      r.playing=true;
      const payload={t:'go',diff:m.diff,lang:m.lang,hostName:r.host.meta.name,guestName:r.guest.meta.name};
      send(r.host,payload);send(r.guest,payload);return;
    }
    if(m.t==='leave'){leaveRoom(ws);return send(ws,{t:'left'});}
    const r=rooms.get(meta.room);
    if(!r)return;
    const peer=meta.role==='h'?r.guest:r.host;
    const allowed=meta.role==='h'?HOST_RELAY:GUEST_RELAY;
    if(allowed.has(m.t)){m.from=meta.role;send(peer,m);}
  });
  ws.on('close',()=>leaveRoom(ws));
  ws.on('error',()=>{});
});
setInterval(()=>{wss.clients.forEach(c=>{try{c.ping();}catch(e){}});},25000);
server.listen(PORT,()=>console.log('🎮 Ritme Ketik server → http://localhost:'+PORT));