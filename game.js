(function(){
'use strict';
var $=function(id){return document.getElementById(id);};
var app=$('app'),stage=$('stage'),bgc=$('bg'),cv=$('game'),
    bctx=bgc.getContext('2d'),ctx=cv.getContext('2d'),
    inp=$('inp'),bufEl=$('buf'),hintEl=$('hint'),ov=$('overlay'),banner=$('banner'),
    tutorEl=$('tutor'),tutText=$('tuttext'),tutDots=$('tutdots'),emotesEl=$('emotes'),
    bootEl=$('boot'),bootFill=$('bootfill'),bootPct=$('bootpct'),bootTip=$('boottip');
var elScore=$('score'),elBest=$('best'),elLevel=$('level'),elLvlSub=$('lvlsub'),
    elLives=$('lives'),elCombo=$('combo'),elFill=$('fill'),elAcc=$('acc'),elWpm=$('wpm'),
    coopChip=$('coopchip'),coopStat=$('coopstat'),coopNames=$('coopnames'),
    muteBtn=$('mute'),pauseBtn=$('pause'),beatEls=$('beat').getElementsByTagName('i');

var WORDS={
 id:('api air ibu tas teh roti susu kopi gula ayam buku bola meja kursi kain baju topi kaki mata gigi jari daun akar buah apel nasi mie sate tahu ikan uang guru obat pagi sore jam hari batu kayu pasir tanah asap nyala awan laut angin hujan bulan pagar pintu lantai dinding atap taman bunga pohon jeruk mangga pisang anggur sayur wortel tomat cabai bawang bakso tempe telur daging pasar toko warung kelas papan tulis baca hitung gambar musik lagu nyanyi tari film cerita puisi novel berita koran surat paket dompet sepatu celana jaket rambut kepala leher badan perut lutut kulit tulang darah jantung otak sehat sakit dokter perawat siang malam subuh detik menit minggu tahun musim kemarau panas dingin sejuk hangat cerah gelap terang cahaya bayang warna merah biru hijau kuning putih hitam ungu jingga coklat emas perak besi baja lumpur debu bara komputer keyboard monitor jaringan internet aplikasi program kode data server sinyal baterai charger kamera galeri pesan telepon panggilan unduhan unggah tombol layar kursor jendela folder dokumen catatan jadwal tugas ujian nilai rapor ijazah beasiswa kampus kuliah skripsi penelitian perpustakaan laboratorium olahraga sepakbola basket renang lari lompat mendaki berkemah memancing melukis menari menyanyi memasak berkebun membaca menulis belajar bekerja bermain tidur bangun mandi makan minum duduk berdiri berbicara mendengar melihat berpikir ingat lupa paham mengerti percaya ragu yakin berani takut sedih senang gembira kecewa marah tenang sabar ramah jujur adil bijak cerdas pintar rajin malas cepat lambat kuat lemah besar kecil panjang pendek tinggi rendah dalam dangkal luas sempit jauh dekat baru lama muda tua bintang langit gunung jalan kereta pesawat sepeda mobil rumah sekolah matahari').split(' '),
 en:('about act after age agent ahead aircraft alike alter always answer ant any approach around atmosphere award background ball base basic basketball beat beautiful become before being bend better beyond bite bless blue body boil book bound bowl box boy bread break bridge brief bright broken bush button cage camel camera campaign case category center chance change chart chase cheek child chocolate choose circle clean clear clever coach coast coffee come community consider contrast coral corner court cover crab create crown danger dangerous decide decision deep deer degree delicious depth design dial dialogue different difficult dinner dirt dish doctor double down draft dragon draw driver during earn easily east education effect effort either elbow elect else energy engine enough entry envelope escape event every everybody everything excellent exist expect experience expert extra facility factor fail family farmer father favor feel festival figure file finger finish fire firm fist fleet float floor flour flower fold follow forest forget formal free friend friendship fully future game garden gather generation gentle give golden grand grasp green grind ground growth guitar habit hammer handle happen harsh have health heart height helicopter herb hidden hire hold home honest host house hungry ideal important impossible inch incredible information instrument interesting island jacket javascript jungle kill kitchen knee knowledge laboratory ladder lady lane language laptop launch lawyer lead leader leaf lease left legal legend letter light like liquid listen listening literature little lizard logic lonely loss magnet mail major majority make manage marble mark market master matter mean memory message method microphone middle milk minute mirror mobile modern moment money monkey more mother motorcycle mount mountains museum must narrow nation nature navy near nearly necessary needle newsletter night nightmare nobody normal northern notice number object occupation office only open orange orchestra over oxygen packet page palace parallel parent pass passion past pencil people percentage perfectly permission person phase phenomenon piano pile pineapple plan planet player please plot pocket poem polar police policy poor population pose post potato powder prayer press pressure pretty pride prison production profit proof proper proposal protection psychology public pulse punch pure purple puzzle questions rabbit random range rank reason record reduce reflection region register regret regulation relation relax remain remark remove rent repair repeat reply report reputation rescue resistance resolution restaurant result return reveal revolution reward rhythm rider ring rocket roof rubber runner safety salary sample satellite school scientific scope screen search season second secret sector seed select senior serve settle shadow shape shield shock show sign silver simple singer single sister situation skyscraper small smart smoke smooth snow soccer social soft solve something sort specialist speech spirit spread spring squad square stable stage start statistics statue status steady step strawberry stream street stress strike string strong structure struggle studio submit subtle successful sudden suggestion suit summer sunflower supply surely surprised survey switch sword symbol system talent tank target team technical technology telephone television temple tempo temporary territory test text thanks that themselves theory therefore thin thing think this threshold threw throat throughout thumb ticket timber tiny tissue toast tongue total tournament town toxic trail transport travel treaty tremendous trend trial trick truth tube tune tunnel turtle twice understand unique university useful usual valley vault velvet vessel victim video vision vocabulary volume voter wall wallet wander water watermelon weak wealth weapon weave weigh weight widespread wild wildlife wind window winner winter wire wisdom wonder wonderful wood wooden worker world writer yellow yesterday yourself zone').split(' ')
};
var DIFF={
  santai:{spd:.78,spawn:1.35,lives:5,label:'Santai'},
  normal:{spd:1,spawn:1,lives:3,label:'Normal'},
  brutal:{spd:1.34,spawn:.75,lives:2,label:'Brutal'}
};
var BADGE={bonus:'BONUS ×3',heal:'+ NYAWA',bomb:'BOM ✦'};
var KHUE={bonus:42,heal:152,bomb:322};
var MODS=['KATA PANJANG','TEMPO CEPAT','SATU NYAWA'];
var MODDESC=['Semua kata lebih panjang. Jari pemanasan dulu.','Ketukan lebih deras dari awal. Jangan kedip.','Satu nyawa. Satu kesempatan. Jantungmu yang jadi metronom.'];
var RM=false;
try{RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
var API=location.protocol==='file:'?'http://localhost:8080':'';

function lsGet(k,d){try{var v=localStorage.getItem(k);return v===null?d:v;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function jGet(k,d){try{return JSON.parse(lsGet(k,''))||d;}catch(e){return d;}}
function utcDate(off){var d=new Date(Date.now()+(off||0)*86400000);return d.toISOString().slice(0,10);}
function dayNum(){return Math.floor(Date.now()/86400000);}
function mulberry32(a){return function(){a|=0;a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}

var S={mode:'boot',resumeMode:'play',view:'menu',boardTab:'global',lang:'id',diff:'normal',
  words:[],parts:[],floats:[],rings:[],pending:[],
  score:0,best:parseInt(lsGet('rk_best','0'),10)||0,
  lives:3,maxLives:3,level:1,cleared:0,combo:0,nextFocus:10,maxCombo:0,
  typos:0,chars:0,buffer:'',locked:null,
  t:0,playT:0,focus:0,shake:0,flash:0,flashCol:'255,59,92',pulse:0,
  bpm:84,bpmBase:84,beatDur:60/84,beatAcc:0,beatCount:0,spawnAtBeat:999,countT:0,countLast:4,
  lastHeal:-99,muted:false,waveT:40,hbT:0,hbGlow:0,hbLast:-1,
  daily:false,modIdx:0,drand:Math.random,
  coop:false,guest:false,myW:0,paW:0,mh:0,mg:0,
  tutStep:0,tutT:0,
  name:lsGet('rk_name','Pemain'),seen:lsGet('rk_seen','0')==='1',
  streak:parseInt(lsGet('rk_streak','0'),10)||0,lastDaily:lsGet('rk_lastdaily',''),
  dailyBest:jGet('rk_dailybest',null),wid:0};
var N=null; /* {ws,role,code,partner,active,paused,snapT} */

var W=0,H=0,DPR=1,FS=22,dangerY=0,seed=1,heartGrad=null;
function rnd(){seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296;}
function font(px){return '700 '+px+'px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function R(){return S.daily?S.drand():Math.random();}
function isPlay(){return S.mode==='play'||S.mode==='tut';}
function netSend(m){if(N&&N.ws&&N.ws.readyState===1)N.ws.send(JSON.stringify(m));}
function hostNet(){return N&&N.active&&N.role==='h';}

/* ---------------- background statis ---------------- */
function paintBG(){
  var g=bctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#06070f');g.addColorStop(.45,'#0a0a1e');g.addColorStop(1,'#150a26');
  bctx.fillStyle=g;bctx.fillRect(0,0,W,H);
  var blobs=[[.18,.2,265],[.84,.14,192],[.6,.52,318],[.1,.74,224],[.92,.82,282]];
  for(var i=0;i<blobs.length;i++){
    var b=blobs[i],x=b[0]*W,y=b[1]*H,r=Math.max(W,H)*(.32+(i%2)*.14);
    var rg=bctx.createRadialGradient(x,y,0,x,y,r);
    rg.addColorStop(0,'hsla('+b[2]+',88%,58%,.16)');
    rg.addColorStop(.5,'hsla('+b[2]+',88%,48%,.05)');
    rg.addColorStop(1,'hsla('+b[2]+',88%,42%,0)');
    bctx.fillStyle=rg;bctx.fillRect(0,0,W,H);
  }
  seed=20261203;
  for(var j=0;j<150;j++){
    bctx.fillStyle='rgba(202,220,255,'+(.14+rnd()*.3).toFixed(2)+')';
    bctx.beginPath();bctx.arc(rnd()*W,rnd()*H,.5+rnd()*.9,0,6.2832);bctx.fill();
  }
  bctx.strokeStyle='rgba(139,92,255,.05)';bctx.lineWidth=1;bctx.beginPath();
  for(var gx=0;gx<=W;gx+=64){bctx.moveTo(gx,0);bctx.lineTo(gx,H);}
  for(var gy=0;gy<=H;gy+=44){bctx.moveTo(0,gy);bctx.lineTo(W,gy);}
  bctx.stroke();
  var dg=bctx.createLinearGradient(0,dangerY-120,0,H);
  dg.addColorStop(0,'rgba(255,59,92,0)');dg.addColorStop(1,'rgba(255,59,92,.15)');
  bctx.fillStyle=dg;bctx.fillRect(0,dangerY-120,W,142);
  var v=bctx.createRadialGradient(W/2,H*.46,Math.min(W,H)*.24,W/2,H*.5,Math.max(W,H)*.8);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');
  bctx.fillStyle=v;bctx.fillRect(0,0,W,H);
  heartGrad=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.72);
  heartGrad.addColorStop(0,'rgba(255,40,70,0)');heartGrad.addColorStop(1,'rgba(255,40,70,.55)');
}
function resize(){
  var r=stage.getBoundingClientRect();
  var nw=Math.max(240,Math.round(r.width)),nh=Math.max(220,Math.round(r.height));
  var dpr=Math.min(1.75,window.devicePixelRatio||1);
  if(nw===W&&nh===H&&dpr===DPR)return;
  W=nw;H=nh;DPR=dpr;
  bgc.width=cv.width=Math.round(W*dpr);bgc.height=cv.height=Math.round(H*dpr);
  bctx.setTransform(dpr,0,0,dpr,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);
  FS=Math.round(clamp(W/26,17,26));dangerY=H-22;
  paintBG();
  ctx.font=font(FS);
  for(var i=0;i<S.words.length;i++){
    var w=S.words[i];
    w.w=ctx.measureText(w.text).width;
    w.x=clamp(w.x,12,Math.max(12,W-w.w-12));
    w.y=Math.min(w.y,dangerY-FS-10);
  }
}
function fitViewport(){
  var vv=window.visualViewport;
  if(vv){app.style.height=Math.round(vv.height)+'px';app.style.top=Math.round(vv.offsetTop)+'px';}
  resize();
}

/* ---------------- audio ---------------- */
var AC=null,MG=null,NB=null;
function ac(){
  if(!AC){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    AC=new C();MG=AC.createGain();MG.gain.value=S.muted?0:.85;MG.connect(AC.destination);}catch(e){AC=null;}}
  return AC;
}
function tone(f,d,type,vol,delay,f2){
  if(S.muted)return;var a=ac();if(!a)return;
  var t0=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+d);
  g.gain.setValueAtTime(.0001,t0);
  g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol||.06),t0+.012);
  g.gain.exponentialRampToValueAtTime(.0001,t0+d);
  o.connect(g);g.connect(MG);o.start(t0);o.stop(t0+d+.05);
}
function noise(d,vol,hp,delay){
  if(S.muted)return;var a=ac();if(!a)return;
  if(!NB){NB=a.createBuffer(1,Math.floor(a.sampleRate*.5),a.sampleRate);
    var ch=NB.getChannelData(0);for(var i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;}
  var t0=a.currentTime+(delay||0),s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();
  s.buffer=NB;f.type='highpass';f.frequency.value=hp||1200;
  g.gain.setValueAtTime(Math.max(.0002,vol||.05),t0);
  g.gain.exponentialRampToValueAtTime(.0001,t0+d);
  s.connect(f);f.connect(g);g.connect(MG);s.start(t0);s.stop(t0+d+.03);
}
var SCALE=[0,2,4,7,9,12,14,16];
function sfx(k,arg){
  if(k==='key'){var i=clamp((arg||1)-1,0,7);tone(330*Math.pow(2,SCALE[i]/12),.09,'triangle',.05);}
  else if(k==='clear'){tone(660,.1,'triangle',.06);tone(990,.14,'sine',.04,.05);}
  else if(k==='bonus'){[880,1108,1320,1760].forEach(function(f,i){tone(f,.16,'triangle',.05,i*.05);});}
  else if(k==='heal'){tone(523,.14,'sine',.07);tone(784,.22,'sine',.06,.09);}
  else if(k==='bomb'){noise(.4,.13,260);tone(72,.55,'sine',.17,0,28);tone(180,.3,'sawtooth',.05,0,60);}
  else if(k==='typo'){tone(148,.12,'sawtooth',.045);noise(.05,.02,900);}
  else if(k==='miss'){tone(300,.26,'sawtooth',.06,0,110);noise(.22,.05,420);}
  else if(k==='focus'){[660,880,1108,1320,1760].forEach(function(f,i){tone(f,.24,'triangle',.05,i*.06);});}
  else if(k==='level'){[523,659,880].forEach(function(f,i){tone(f,.18,'square',.035,i*.07);});}
  else if(k==='life'){[659,880,1174].forEach(function(f,i){tone(f,.24,'sine',.06,i*.08);});}
  else if(k==='over'){[440,330,247,165].forEach(function(f,i){tone(f,.45,'sine',.07,i*.15);});}
  else if(k==='heart'){tone(52,.11,'sine',.13);tone(46,.1,'sine',.09,.16);}
  else if(k==='emote'){tone(660,.12,'sine',.05);tone(880,.14,'sine',.04,.07);}
  else if(k==='wave'){tone(392,.14,'square',.04);tone(523,.16,'square',.04,.09);}
}
function beatSound(n){
  var q=n%4;
  if(q===0){tone(58,.22,'sine',.16,0,34);noise(.03,.028,3200);}
  else if(q===2){tone(52,.18,'sine',.11,0,32);}
  else{noise(.025,.02,5400);}
  if(q===0||q===2){
    var roots=[110,98,131,87],r=roots[Math.floor(n/8)%4];
    tone(r,.5,'triangle',.045,.01);tone(r*1.5,.4,'sine',.018,.03);
  }
}

/* ---------------- kata ---------------- */
function poolFor(lv){
  var mn=lv<3?3:(lv<6?4:5),mx=Math.min(12,4+Math.floor(lv/1.6));
  if(S.daily&&S.modIdx===0){mn+=2;mx=Math.min(14,mx+2);}
  var p=WORDS[S.lang].filter(function(t){return t.length>=mn&&t.length<=mx;});
  return p.length>12?p:WORDS[S.lang];
}
function mkWord(text,x,vy,kind,hue,freezeY){
  ctx.font=font(FS);
  var w={id:++S.wid,text:text,x:x,y:-FS*.8,w:ctx.measureText(text).width,vy:vy,
    hue:hue,kind:kind,freezeY:freezeY||0,ty:-FS*.8,born:S.t};
  S.words.push(w);return w;
}
function spawn(){
  var pool=poolFor(S.level),kind='normal';
  if(S.level>=5&&R()<.05)kind='bomb';
  else if(S.lives<S.maxLives&&S.playT-S.lastHeal>18&&R()<.2)kind='heal';
  else if(S.level>=3&&R()<.09)kind='bonus';
  if(kind==='heal'||kind==='bomb'){
    var sp=pool.filter(function(t){return t.length<=5;});
    if(sp.length>8)pool=sp;
  }
  var on={},live=[];
  S.words.forEach(function(w){on[w.text]=1;live.push(w.text);});
  var cand=pool.filter(function(t){
    if(on[t])return false;
    return !live.some(function(o){return o.indexOf(t)===0||t.indexOf(o)===0;});
  });
  if(!cand.length)cand=pool.filter(function(t){return !on[t];});
  if(!cand.length)cand=pool;
  var text=cand[(R()*cand.length)|0];
  ctx.font=font(FS);
  var tw=ctx.measureText(text).width,x=12;
  for(var i=0;i<14;i++){
    x=12+R()*Math.max(1,W-tw-24);
    var ok=S.words.every(function(o){return o.y>100||x+tw+20<o.x||x>o.x+o.w+20;});
    if(ok)break;
  }
  var vy=(38+S.level*6.6)*(H/720)*DIFF[S.diff].spd*(.92+R()*.16);
  if(kind!=='normal')vy*=.9;
  var hue=kind==='normal'?188+R()*84:KHUE[kind];
  var w=mkWord(text,x,vy,kind,hue,0);
  if(hostNet())netSend({t:'spawn',w:{id:w.id,text:text,xf:x/W,vyf:vy/H,kind:kind,hue:hue}});
}
function resetBuf(){S.buffer='';S.locked=null;inp.value='';renderBuf();}
function renderBuf(){bufEl.textContent=S.buffer;hintEl.style.display=S.buffer?'none':'inline';}
function pickTarget(){
  if(!S.buffer){S.locked=null;return;}
  if(S.locked&&S.words.indexOf(S.locked)>=0&&S.locked.text.indexOf(S.buffer)===0)return;
  var c=S.words.filter(function(w){return w.text.indexOf(S.buffer)===0;}).sort(function(a,b){return b.y-a.y;});
  if(!c.length){resetBuf();return;}
  S.locked=c[0];
}
function burst(x,y,hue,n){
  if(RM)n=Math.ceil(n/2);
  if(S.parts.length>160)S.parts.splice(0,S.parts.length-160);
  for(var i=0;i<n;i++){
    var a=Math.random()*6.2832,sp=40+Math.random()*230;
    S.parts.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,life:.45+Math.random()*.55,age:0,r:1+Math.random()*2.6,hue:hue});
  }
}
function ring(x,y,max,hue,life,alpha,lw){
  if(S.rings.length>24)S.rings.shift();
  S.rings.push({x:x,y:y,max:max,hue:hue,age:0,life:life,alpha:alpha,lw:lw||2});
}
function float(txt,x,y,col,big){S.floats.push({txt:txt,x:x,y:y,col:col,age:0,life:big?1.4:1,big:!!big});}
function showBanner(t){
  banner.textContent=t;banner.classList.add('show');
  clearTimeout(showBanner._t);
  showBanner._t=setTimeout(function(){banner.classList.remove('show');},1400);
}
function breakCombo(){S.combo=0;S.nextFocus=10;}
function activateFocus(){
  S.focus=6;S.score+=200;
  showBanner('FOKUS ×2 • +200');
  float('COMBO '+S.combo+'!',W/2,H*.34,'#ffb020');
  ring(W/2,H*.42,Math.max(W,H)*.75,190,.8,.45,3);
  sfx('focus');
  if(hostNet())netSend({t:'focus'});
}
function levelUp(nl){
  S.level=nl;S.bpm=Math.min(158,S.bpmBase+(nl-1)*5);
  showBanner('LEVEL '+nl);sfx('level');
  if(nl%5===0){
    if(S.maxLives<6){S.maxLives++;S.lives++;float('+1 NYAWA',W/2,H*.28,'#46f0a0');sfx('life');}
    else{S.score+=500;float('+500',W/2,H*.28,'#ffb020');sfx('bonus');}
  }
  if(hostNet())netSend({t:'level',lv:nl,bpm:S.bpm});
}
function postClear(){
  if(S.combo>=S.nextFocus){S.nextFocus+=10;activateFocus();}
  var nl=1+Math.floor(S.cleared/8);
  if(nl>S.level)levelUp(nl);
}
function detonate(x,y){
  var others=S.words.slice(),gained=0;
  S.words.length=0;
  for(var i=0;i<others.length;i++){
    var o=others[i];
    gained+=Math.round(o.text.length*8*(S.focus>0?2:1));
    S.cleared++;S.combo++;
    if(S.coop)S.mh++;
    burst(o.x+o.w/2,o.y+FS/2,o.hue,8);
    if(hostNet())netSend({t:'clear',id:o.id,by:'h',pts:0,sc:0,cb:0});
  }
  if(S.combo>S.maxCombo)S.maxCombo=S.combo;
  S.score+=gained;
  if(others.length)float('+'+gained+' • '+others.length+' KATA',W/2,H*.4,'#ff3ea5');
  ring(x,y,Math.max(W,H),322,.7,.7,4);
  S.shake=RM?0:22;S.flash=.7;S.flashCol='255,62,165';
  sfx('bomb');
}
function clearWord(w,by){
  var i=S.words.indexOf(w);if(i<0)return;
  S.words.splice(i,1);
  S.cleared++;S.combo++;
  if(S.combo>S.maxCombo)S.maxCombo=S.combo;
  if(S.coop){if(by==='g')S.mg++;else S.mh++;S.myW=S.mh;S.paW=S.mg;}
  var mult=(S.focus>0?2:1)*(w.kind==='bonus'?3:1),cb=1+Math.min(S.combo,20)*.05;
  var pts=Math.round(w.text.length*10*mult*cb);
  S.score+=pts;
  var cx=w.x+w.w/2,cy=w.y+FS/2;
  burst(cx,cy,w.hue,w.kind==='normal'?12:18);
  ring(cx,cy,74,w.hue,.45,.5,2);
  float('+'+pts,cx,w.y-6,w.kind==='bonus'?'#ffb020':'#8ef6ff');
  if(w.kind==='heal'){
    if(S.lives<S.maxLives)S.lives++;
    S.lastHeal=S.playT;
    float('+1 NYAWA',cx,w.y-30,'#46f0a0');sfx('heal');
  }else if(w.kind==='bomb'){detonate(cx,cy);}
  else if(w.kind==='bonus'){sfx('bonus');}
  else sfx('clear');
  if(hostNet())netSend({t:'clear',id:w.id,by:by||'h',pts:pts,sc:S.score,cb:S.combo,mh:S.mh,mg:S.mg,ll:S.lives});
  postClear();resetBuf();
}
function guestClear(w){
  var i=S.words.indexOf(w);if(i<0)return;
  S.words.splice(i,1);
  burst(w.x+w.w/2,w.y+FS/2,w.hue,12);
  ring(w.x+w.w/2,w.y+FS/2,74,w.hue,.45,.5,2);
  sfx('clear');
  netSend({t:'try',id:w.id});
  resetBuf();
}
function typo(){
  if(S.guest){netSend({t:'typo'});}else breakCombo();
  S.typos++;S.shake=RM?0:Math.min(15,S.shake+7);S.flash=.42;S.flashCol='255,59,92';sfx('typo');
}
function miss(w){
  if(S.mode==='tut'){
    float('aman — ini latihan 😄',w.x+w.w/2,dangerY-36,'#46f0a0');
    if(S.locked===w)resetBuf();
    return;
  }
  S.lives=Math.max(0,S.lives-1);breakCombo();
  S.shake=RM?0:19;S.flash=.85;S.flashCol='255,59,92';
  burst(w.x+w.w/2,dangerY,350,16);
  ring(w.x+w.w/2,dangerY,150,350,.5,.6,3);
  float('MISS',w.x+w.w/2,dangerY-36,'#ff3b5c');
  sfx('miss');
  if(S.locked===w)resetBuf();
  if(hostNet())netSend({t:'miss',id:w.id,ll:S.lives});
}

/* ---------------- tick ---------------- */
function beatsPerSpawn(){
  var b=S.level<3?4:(S.level<6?3:2);
  return Math.max(1,Math.round(b*DIFF[S.diff].spawn));
}
function onBeat(n){
  beatSound(n);S.pulse=1;
  if(n%4===0&&!S.guest)ring(W/2,dangerY+8,Math.max(W,H)*.7,265,1.1,.14,2);
  if(S.mode==='play'&&!S.guest&&n>=S.spawnAtBeat){
    if(S.words.length<9)spawn();
    if(S.level>=7&&R()<.2&&S.words.length<9)spawn();
    S.spawnAtBeat=n+beatsPerSpawn();
  }
}
function sendSnap(){
  var ws=[];
  for(var i=0;i<S.words.length;i++)ws.push([S.words[i].id,+(S.words[i].y/H).toFixed(4)]);
  netSend({t:'st',w:ws,sc:S.score,cb:S.combo,lv:S.level,ll:S.lives,ml:S.maxLives,
    fc:+S.focus.toFixed(2),cl:S.cleared,mh:S.mh,mg:S.mg});
}
function tick(dt){
  S.beatDur=60/S.bpm;S.beatAcc+=dt;
  while(S.beatAcc>=S.beatDur){S.beatAcc-=S.beatDur;S.beatCount++;onBeat(S.beatCount);}
  if(S.mode==='count'){
    S.countT-=dt;
    var num=Math.max(0,Math.ceil(S.countT/S.beatDur));
    if(num!==S.countLast){
      S.countLast=num;
      if(num>0)tone(720+(3-num)*140,.1,'square',.05);
      else{tone(880,.18,'triangle',.07);tone(1320,.22,'sine',.05,.06);}
    }
    if(S.countT<=0){S.mode='play';S.spawnAtBeat=S.beatCount+1;showBanner(S.daily?MODS[S.modIdx]+'!':'MULAI!');}
    return;
  }
  if(S.mode==='tut'){tutTick(dt);return;}
  S.playT+=dt;
  if(S.guest){
    if(N&&N.paused)return;
    S.focus=Math.max(0,S.focus-dt);
    for(var g=0;g<S.words.length;g++){
      var gw=S.words[g];
      gw.y+=(gw.ty-gw.y)*Math.min(1,dt*10);
    }
    pickTarget();return;
  }
  var ts=S.focus>0?.45:1;
  if(S.focus>0)S.focus=Math.max(0,S.focus-dt);
  for(var p=S.pending.length-1;p>=0;p--){
    S.pending[p]-=dt;
    if(S.pending[p]<=0){S.pending.splice(p,1);if(S.words.length<9)spawn();}
  }
  S.waveT-=dt;
  if(S.waveT<=0){
    S.waveT=40+R()*10;
    showBanner('GELOMBANG! +3 KATA');sfx('wave');
    S.pending.push(.05,.35,.65);
    if(hostNet())netSend({t:'wave'});
  }
  for(var i=S.words.length-1;i>=0;i--){
    var w=S.words[i];
    w.y+=w.vy*dt*ts;
    if(w.y+FS>=dangerY){S.words.splice(i,1);miss(w);}
  }
  pickTarget();
  if(hostNet()){N.snapT-=dt;if(N.snapT<=0){N.snapT=.12;sendSnap();}}
  if(S.lives<=0)gameOver();
}
function fx(dt){
  S.t+=dt;
  S.shake=Math.max(0,S.shake-dt*42);
  S.flash=Math.max(0,S.flash-dt*2.2);
  S.pulse=Math.max(0,S.pulse-dt*3.4);
  /* detak jantung saat nyawa kritis */
  if(S.mode==='play'&&S.lives===1){
    S.hbT+=dt;
    var cyc=Math.floor(S.hbT/.92);
    if(cyc!==S.hbLast){S.hbLast=cyc;sfx('heart');}
    var ph=S.hbT%.92;
    var b1=ph<.13?1-ph/.13:0, b2=(ph>=.17&&ph<.29)?1-(ph-.17)/.12:0;
    S.hbGlow=Math.max(b1,b2*.6);
    if(!RM&&S.maxLives>1)S.shake=Math.max(S.shake,S.hbGlow*3.2);
  }else{S.hbGlow=Math.max(0,S.hbGlow-dt*3);S.hbT=0;S.hbLast=-1;}
  for(var i=S.parts.length-1;i>=0;i--){
    var p=S.parts[i];p.age+=dt;
    if(p.age>=p.life){S.parts.splice(i,1);continue;}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=380*dt;p.vx*=.985;
  }
  for(var r=S.rings.length-1;r>=0;r--){
    S.rings[r].age+=dt;
    if(S.rings[r].age>=S.rings[r].life)S.rings.splice(r,1);
  }
  for(var j=S.floats.length-1;j>=0;j--){
    var f=S.floats[j];f.age+=dt;f.y-=44*dt;
    if(f.age>=f.life)S.floats.splice(j,1);
  }
}

/* ---------------- render ---------------- */
function rr(x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
function drawWord(w){
  var locked=(w===S.locked),typed=locked?S.buffer.length:0;
  var cx=w.x-10,cy=w.y-8,cw=w.w+20,ch=FS+16,hue=w.hue;
  var near=clamp((w.y+FS-(dangerY-150))/150,0,1);
  ctx.font=font(FS);
  ctx.fillStyle=locked?'rgba(0,229,255,.10)':'hsla('+hue+',80%,55%,.13)';
  rr(cx,cy,cw,ch,10);ctx.fill();
  if(locked){ctx.strokeStyle='rgba(140,246,255,.95)';ctx.lineWidth=1.6;}
  else if(near>.3){
    ctx.strokeStyle='rgba(255,'+Math.round(130-80*near)+','+Math.round(150-70*near)+','+(.35+.45*near).toFixed(2)+')';
    ctx.lineWidth=1.2;
  }else{
    ctx.strokeStyle='hsla('+hue+',90%,72%,'+(.3+.15*S.pulse).toFixed(2)+')';
    ctx.lineWidth=1.2;
  }
  rr(cx,cy,cw,ch,10);ctx.stroke();
  if(w.kind!=='normal'){
    ctx.font='700 10px ui-monospace,Menlo,Consolas,monospace';
    var bt=BADGE[w.kind],bw=ctx.measureText(bt).width+12;
    ctx.fillStyle='hsla('+hue+',90%,55%,.18)';rr(cx,cy-19,bw,15,7);ctx.fill();
    ctx.strokeStyle='hsla('+hue+',95%,68%,.6)';ctx.lineWidth=1;rr(cx,cy-19,bw,15,7);ctx.stroke();
    ctx.fillStyle='hsl('+hue+',95%,76%)';ctx.fillText(bt,cx+6,cy-16);
    ctx.font=font(FS);
  }
  if(locked)ctx.fillStyle='rgba(233,240,255,.92)';
  else ctx.fillStyle='rgba('+Math.round(200+55*near)+','+Math.round(216-126*near)+','+Math.round(238-128*near)+','+(.55+.38*near).toFixed(2)+')';
  ctx.fillText(w.text,w.x,w.y);
  if(typed>0){
    var pre=w.text.slice(0,typed);
    ctx.fillStyle='#b6f8ff';ctx.fillText(pre,w.x,w.y);
    var pw=ctx.measureText(pre).width;
    ctx.fillStyle='rgba(0,229,255,.8)';ctx.fillRect(w.x+pw+1,w.y+1,2,FS-2);
    ctx.fillStyle='rgba(0,229,255,.75)';ctx.fillRect(cx+8,cy+ch-4,(cw-16)*(typed/w.text.length),2);
  }
}
function draw(){
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.clearRect(0,0,W,H);
  ctx.save();
  if(S.shake>0)ctx.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);
  ctx.save();
  ctx.setLineDash([9,9]);ctx.lineDashOffset=RM?0:-(S.t*28)%18;
  ctx.strokeStyle='rgba(255,80,110,'+(.55+.3*S.pulse).toFixed(3)+')';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,dangerY);ctx.lineTo(W,dangerY);ctx.stroke();
  ctx.restore();
  ctx.textBaseline='top';ctx.textAlign='left';
  S.words.sort(function(a,b){return a.y-b.y;});
  for(var k=0;k<S.words.length;k++)drawWord(S.words[k]);
  for(var p=0;p<S.parts.length;p++){
    var q=S.parts[p],a=1-q.age/q.life;
    ctx.fillStyle='hsla('+q.hue+',100%,68%,'+a.toFixed(3)+')';
    ctx.beginPath();ctx.arc(q.x,q.y,q.r*a+.4,0,6.2832);ctx.fill();
  }
  for(var r=0;r<S.rings.length;r++){
    var Rg=S.rings[r],u=Rg.age/Rg.life,e=1-Math.pow(1-u,3);
    ctx.strokeStyle='hsla('+Rg.hue+',100%,70%,'+(Rg.alpha*(1-u)).toFixed(3)+')';
    ctx.lineWidth=Rg.lw*(1-u)+.4;
    ctx.beginPath();ctx.arc(Rg.x,Rg.y,6+Rg.max*e,0,6.2832);ctx.stroke();
  }
  ctx.textAlign='center';
  for(var f=0;f<S.floats.length;f++){
    var F=S.floats[f],fa=1-F.age/F.life;
    ctx.font=font(F.big?Math.round(FS*1.7):Math.round(FS*.8));
    ctx.globalAlpha=Math.max(0,fa);ctx.fillStyle=F.col;
    ctx.fillText(F.txt,F.x,F.y);
  }
  ctx.globalAlpha=1;ctx.textAlign='left';ctx.font=font(FS);
  if(S.focus>0){
    ctx.fillStyle='rgba(0,229,255,.05)';ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(0,229,255,.4)';ctx.lineWidth=3;ctx.strokeRect(2,2,W-4,H-4);
    ctx.fillStyle='rgba(0,229,255,.85)';ctx.fillRect(0,0,W*(S.focus/6),3);
    if(!banner.classList.contains('show')){
      ctx.font=font(13);ctx.fillStyle='rgba(182,248,255,.9)';
      ctx.fillText('FOKUS ×2  '+S.focus.toFixed(1)+'s',12,12);
    }
  }
  if(S.hbGlow>.02&&heartGrad){
    ctx.globalAlpha=S.hbGlow*.8;ctx.fillStyle=heartGrad;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
  }
  if(S.mode==='count'){
    var num=Math.max(1,Math.ceil(S.countT/S.beatDur));
    var frac=1-((S.countT/S.beatDur)%1);
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=font(Math.round(Math.min(W,H)*.22));
    ctx.fillStyle='rgba(220,248,255,'+(.55+.45*(1-frac)).toFixed(2)+')';
    ctx.fillText(String(num),W/2,H*.42);
    ctx.font=font(13);ctx.fillStyle='rgba(141,151,189,.95)';
    ctx.fillText(S.coop?'DUA PEMAIN • SATU RITME':'IKUTI KETUKANNYA',W/2,H*.42+Math.min(W,H)*.16);
    ctx.textAlign='left';ctx.textBaseline='top';
  }
  if(S.flash>0){ctx.fillStyle='rgba('+S.flashCol+','+(S.flash*.3).toFixed(3)+')';ctx.fillRect(0,0,W,H);}
  ctx.restore();
}

/* ---------------- hud ---------------- */
var prev={};
function setTxt(el,v){if(prev[el.id]!==v){prev[el.id]=v;el.textContent=v;}}
function hud(){
  setTxt(elScore,String(S.score));
  setTxt(elBest,String(Math.max(S.best,S.score)));
  setTxt(elLevel,String(S.level));
  setTxt(elLvlSub,(S.cleared%8)+'/8');
  var lost=Math.max(0,S.maxLives-S.lives);
  var lh=new Array(Math.max(0,S.lives)+1).join('♥')+'<span class="dim">'+new Array(lost+1).join('♥')+'</span>';
  if(prev.lives!==lh){prev.lives=lh;elLives.innerHTML=lh;}
  var crit=(S.mode==='play'&&S.lives===1)?'critical':'';
  if(prev.crit!==crit){prev.crit=crit;elLives.className=crit;}
  setTxt(elCombo,String(S.combo));
  var pct=S.focus>0?100:clamp((S.combo-(S.nextFocus-10))*10,0,100);
  var fk=pct+'|'+(S.focus>0?1:0);
  if(prev.fill!==fk){prev.fill=fk;elFill.style.width=pct+'%';elFill.className=S.focus>0?'hot':'';}
  var tot=S.chars+S.typos;
  setTxt(elAcc,(tot?Math.round(S.chars/tot*100):100)+'%');
  setTxt(elWpm,String(S.playT>3?Math.round(S.chars/5/(S.playT/60)):0));
  var bi=S.beatCount%4,bk=bi+'|'+S.mode;
  if(prev.beat!==bk){
    prev.beat=bk;
    var live=(S.mode==='play'||S.mode==='count');
    for(var i=0;i<beatEls.length;i++)beatEls[i].className=(live&&i===bi)?'on':'';
  }
  var pk=S.mode+'|'+(S.muted?1:0);
  if(prev.pk!==pk){
    prev.pk=pk;
    pauseBtn.textContent=(S.mode==='pause')?'▶':'⏸';
    pauseBtn.disabled=(S.mode==='menu'||S.mode==='over'||S.mode==='boot');
    muteBtn.textContent=S.muted?'🔇':'🔊';
    muteBtn.setAttribute('aria-pressed',S.muted?'true':'false');
  }
  var ck=(S.coop&&S.mode!=='menu')?'1':'0';
  if(prev.ck!==ck){prev.ck=ck;coopChip.hidden=ck==='0';emotesEl.hidden=!(ck==='1'&&S.mode==='play');}
  if(S.coop){
    setTxt(coopStat,S.myW+' • '+S.paW);
    setTxt(coopNames,'kamu • '+((N&&N.partner)||'partner'));
  }
}

/* ---------------- layar ---------------- */
function seg(act,opts,cur){
  return '<div class="seg">'+opts.map(function(o){
    return '<button data-act="'+act+'" data-val="'+o[0]+'" class="'+(cur===o[0]?'on':'')+'">'+o[1]+'</button>';
  }).join('')+'</div>';
}
function esc(s){return String(s).replace(/[<>&"]/g,'');}
function renderWelcome(){
  S.view='welcome';ov.classList.remove('hide');
  var fine=false;
  try{fine=window.matchMedia('(pointer:fine)').matches&&!('ontouchstart' in window);}catch(e){}
  var kb=fine
    ?'<div class="kbdcheck ok">✓ <b>Keyboard fisik terdeteksi.</b> Jari siap, ritme siap. Gas!</div>'
    :'<div class="kbdcheck warn">⌨ <b>Disarankan pakai keyboard fisik.</b> Layar sentuh bisa dipakai, tapi combo panjang jauh lebih enak di keyboard sungguhan.</div>';
  ov.innerHTML='<div class="card"><div class="logo">RITME<span>KETIK</span></div>'+
   '<p class="tag">Selamat datang, pemain baru 👋<br>Kata jatuh mengikuti ketukan drum. Tugasmu sederhana: ketik lebih cepat dari gravitasi.</p>'+
   '<div class="row"><span>nama pemain</span><input id="wname" class="nameinp" maxlength="16" value="'+esc(S.name)+'" placeholder="Pemain"></div>'+
   kb+
   '<button class="btn" data-act="welcome-tut">MULAI TUTORIAL (60 DETIK)</button>'+
   '<button class="btn ghost" data-act="welcome-skip">LEWATI — LANGSUNG MAIN</button>'+
   '<div class="foot">tutorial bisa diulang kapan saja dari menu</div></div>';
}
function renderMenu(){
  S.view='menu';ov.classList.remove('hide');
  var today=utcDate(0);
  var db=(S.dailyBest&&S.dailyBest.date===today)?S.dailyBest.score:0;
  var mod=MODS[dayNum()%3];
  ov.innerHTML='<div class="card"><div class="logo">RITME<span>KETIK</span></div>'+
   '<div class="row"><span>pemain</span><input id="nameInp" class="nameinp" maxlength="16" value="'+esc(S.name)+'"></div>'+
   '<div class="dailycard" data-act="daily"><b>🗓 TANTANGAN HARIAN — '+mod+'</b>'+
   '<p>'+MODDESC[dayNum()%3]+'<br>Rekor hari ini: <b>'+(db||'—')+'</b'+'> • streak: <b>🔥 '+S.streak+'</b> • kata yang sama untuk semua orang</p></div>'+
   '<button class="btn" data-act="start">MAIN SOLO ⏎</button>'+
   '<div class="btnrow"><button class="btn ghost duo" data-act="coop">👥 CO-OP</button>'+
   '<button class="btn ghost duo" data-act="board">🏆 PAPAN SKOR</button></div>'+
   '<div class="row"><span>bahasa</span>'+seg('lang',[['id','Indonesia'],['en','English']],S.lang)+'</div>'+
   '<div class="row"><span>mode</span>'+seg('diff',[['santai','Santai'],['normal','Normal'],['brutal','Brutal']],S.diff)+'</div>'+
   '<div class="foot">terbaik '+S.best+' • '+DIFF[S.diff].label+' • '+DIFF[S.diff].lives+' nyawa • <a data-act="tut">ulangi tutorial</a></div></div>';
}
function renderCoop(err){
  S.view='coop';ov.classList.remove('hide');
  var body='';
  var stat='<div class="netstat chk" id="netstat">memeriksa server…</div>';
  if(N&&N.code&&N.role==='h'&&!N.active){
    body='<p class="tag">Bagikan kode ini ke partnermu:</p>'+
     '<div class="codebig">'+N.code+'</div>'+
     '<button class="btn ghost" data-act="coop-copy">SALIN KODE</button>'+
     (N.partner
       ?'<p class="tag" style="margin-top:14px">🤝 <b style="color:var(--gr)">'+esc(N.partner)+'</b> bergabung!</p><button class="btn" data-act="coop-start">MULAI BARENG ⏎</button>'
       :'<p class="waitpulse" style="margin-top:14px">menunggu partner masuk…</p>')+
     '<button class="btn ghost" data-act="coop-cancel">BATAL</button>';
  }else if(N&&N.code&&N.role==='g'&&!N.active){
    body='<p class="tag">Room <b style="color:var(--gr)">'+N.code+'</b> • host: <b>'+esc(N.partner||'?')+'</b></p>'+
     '<p class="waitpulse">menunggu host memulai…</p>'+
     '<button class="btn ghost" data-act="coop-cancel">KELUAR ROOM</button>';
  }else{
    body='<p class="tag">Satu layar kata, dua pemain, nyawa bareng. Siapa cepat dia dapat poin — kontribusi masing-masing dihitung.</p>'+
     '<button class="btn" data-act="coop-create">BUAT ROOM BARU</button>'+
     '<p class="tag" style="margin:14px 0 8px">— atau gabung dengan kode —</p>'+
     '<input id="roomInp" class="roominp" maxlength="4" placeholder="KODE">'+
     '<button class="btn ghost" data-act="coop-join">GABUNG ROOM</button>';
  }
  ov.innerHTML='<div class="card"><div class="logo">CO-OP<span>BERDUA</span></div>'+stat+body+
   '<div class="errline" id="cooperr">'+esc(err||'')+'</div>'+
   '<button class="btn ghost" data-act="menu">← MENU</button>'+
   '<div class="foot">butuh server.js berjalan • solo tetap bisa offline</div></div>';
  checkHealth();
}
function boardRows(list){
  if(!list.length)return '<div class="empty">Belum ada skor di papan ini.<br>Jadilah yang pertama — main satu ronde sekarang! 🎯</div>';
  var h='<table class="board"><tr><th>#</th><th>pemain</th><th>skor</th><th>level</th><th>combo</th><th>mode</th></tr>';
  for(var i=0;i<list.length;i++){
    var e=list[i];
    h+='<tr class="r'+(i+1)+'"><td>'+(i<3?['🥇','🥈','🥉'][i]:i+1)+'</td>'+
     '<td>'+esc(e.name)+'</td><td class="num">'+e.score+'</td><td>'+e.level+'</td><td>'+e.combo+'</td>'+
     '<td><span class="mbadge '+esc(e.mode||'solo')+'">'+esc((e.mode||'solo').toUpperCase())+'</span></td></tr>';
  }
  return h+'</table>';
}
function renderBoard(){
  S.view='board';ov.classList.remove('hide');
  ov.innerHTML='<div class="card"><div class="logo">PAPAN<span>SKOR</span></div>'+
   '<div class="row" style="justify-content:center;margin-top:12px">'+
   seg('board-tab',[['global','🌐 Global'],['daily','🗓 Harian'],['local','📱 Lokal']],S.boardTab)+'</div>'+
   '<div class="scrollbox" id="boardbody"><div class="empty">memuat…</div></div>'+
   '<button class="btn ghost" data-act="menu">← MENU</button></div>';
  loadBoard();
}
function loadBoard(){
  var body=$('boardbody');if(!body)return;
  if(S.boardTab==='local'){body.innerHTML=boardRows(jGet('rk_board',[]));return;}
  body.innerHTML='<div class="empty">memuat dari server…</div>';
  var tab=S.boardTab;
  fetchTimeout(API+'/api/leaderboard?board='+(tab==='daily'?'daily':'global'),2500)
   .then(function(r){return r.json();})
   .then(function(d){
     if(S.view!=='board'||S.boardTab!==tab)return;
     body.innerHTML=boardRows(d.entries||[]);
   })
   .catch(function(){
     if(S.view!=='board'||S.boardTab!==tab)return;
     body.innerHTML='<div class="empty">Server offline — jalankan <b>node server.js</b> untuk papan global.<br><br>Menampilkan skor lokal:</div>'+boardRows(jGet('rk_board',[]));
   });
}
function fetchTimeout(url,ms){
  return new Promise(function(res,rej){
    var done=false;
    var t=setTimeout(function(){if(!done){done=true;rej(new Error('timeout'));}},ms);
    fetch(url).then(function(r){if(!done){done=true;clearTimeout(t);res(r);}})
     .catch(function(e){if(!done){done=true;clearTimeout(t);rej(e);}});
  });
}
function renderPause(){
  ov.classList.remove('hide');
  var coopBtns='';
  if(S.coop&&!S.guest)coopBtns='<button class="btn ghost" data-act="coop-leave">KELUAR ROOM (LANJUT SOLO)</button>';
  if(S.coop&&S.guest)coopBtns='<button class="btn ghost" data-act="coop-leave">KELUAR ROOM</button>';
  ov.innerHTML='<div class="card"><div class="logo">JEDA<span>···</span></div>'+
   '<p class="tag">'+(S.coop&&!S.guest?'Partner ikut menunggu. Jangan lama-lama 😄':'Tarik napas dulu. Kata-katanya nungguin di tempat.')+'</p>'+
   '<div class="grid"><div class="cell"><b>'+S.score+'</b><span>skor</span></div>'+
   '<div class="cell"><b>'+S.combo+'</b><span>combo</span></div>'+
   '<div class="cell"><b>'+S.level+'</b><span>level</span></div></div>'+
   '<button class="btn" data-act="resume">LANJUT ⏎</button>'+
   (!S.coop&&!S.daily?'<button class="btn ghost" data-act="start">ULANG DARI AWAL</button>':'')+
   coopBtns+
   (!S.coop?'<button class="btn ghost" data-act="menu">MENU UTAMA</button>':'')+'</div>';
}
function renderOver(remote){
  var tot=S.chars+S.typos,accu=tot?Math.round(S.chars/tot*100):100;
  var wpm=S.playT>3?Math.round(S.chars/5/(S.playT/60)):0;
  var isNew=S.score>=S.best&&S.score>0&&!S.coop;
  var lastCell=S.coop
    ?'<div class="cell"><b>'+S.myW+' • '+S.paW+'</b><span>kamu • partner</span></div>'
    :'<div class="cell"><b>'+S.typos+'</b><span>typo</span></div>';
  var dailyLine='';
  if(S.daily){
    dailyLine='<div class="foot">🗓 '+MODS[S.modIdx]+' • streak 🔥 '+S.streak+' • rekor harian '+
      ((S.dailyBest&&S.dailyBest.date===utcDate(0))?S.dailyBest.score:S.score)+'</div>';
  }
  ov.classList.remove('hide');
  ov.innerHTML='<div class="card"><div class="logo">'+(S.coop?'RITME<span>BERDUA</span>':'GAME<span>OVER</span>')+'</div>'+
   '<div class="big">'+S.score+'</div>'+
   (isNew?'<div class="new">★ REKOR BARU ★</div>':'<div class="foot">terbaik '+S.best+'</div>')+
   '<div class="grid"><div class="cell"><b>'+S.cleared+'</b><span>kata</span></div>'+
   '<div class="cell"><b>'+S.maxCombo+'</b><span>combo maks</span></div>'+
   '<div class="cell"><b>'+S.level+'</b><span>level</span></div>'+
   '<div class="cell"><b>'+accu+'%</b><span>akurasi</span></div>'+
   '<div class="cell"><b>'+wpm+'</b><span>wpm</span></div>'+lastCell+'</div>'+
   '<div class="foot" id="rankline">'+(remote?'skor dikirim oleh host…':'menyimpan skor…')+'</div>'+dailyLine+
   '<button class="btn" data-act="'+(S.coop?'coop-again':'start')+'">MAIN LAGI ⏎</button>'+
   '<div class="btnrow"><button class="btn ghost duo" data-act="board">🏆 PAPAN SKOR</button>'+
   '<button class="btn ghost duo" data-act="menu">MENU</button></div>'+
   '<div class="foot">mode '+(S.daily?'Harian':DIFF[S.diff].label)+' • '+(S.lang==='id'?'Indonesia':'English')+'</div></div>';
}

/* ---------------- skor ---------------- */
function pushLocal(){
  var b=jGet('rk_board',[]);
  b.push({name:S.coop?(S.name+' & '+((N&&N.partner)||'?')):S.name,
    score:S.score,level:S.level,combo:S.maxCombo,
    mode:S.coop?'coop':(S.daily?'daily':'solo'),date:utcDate(0)});
  b.sort(function(a,b2){return b2.score-a.score;});
  if(b.length>20)b.length=20;
  lsSet('rk_board',JSON.stringify(b));
}
function submitScore(){
  pushLocal();
  var rl=$('rankline');
  var payload={name:S.coop?(S.name+' & '+((N&&N.partner)||'?')):S.name,
    score:S.score,level:S.level,combo:S.maxCombo,
    mode:S.coop?'coop':(S.daily?'daily':'solo')};
  fetchTimeout(API+'/api/score',2500).catch(function(){throw new Error('off');});
  fetch(API+'/api/score',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
   .then(function(r){return r.json();})
   .then(function(d){
     var el=$('rankline');if(!el)return;
     el.innerHTML=d.ok?('✓ terkirim ke server — peringkat <b style="color:var(--am)">#'+d.rank+'</b>'):('tersimpan lokal ✓');
   })
   .catch(function(){var el=$('rankline');if(el)el.textContent='tersimpan lokal ✓ (server offline)';});
}
function finishDaily(){
  var today=utcDate(0);
  if(S.lastDaily!==today){
    S.streak=(S.lastDaily===utcDate(-1))?S.streak+1:1;
    S.lastDaily=today;
    lsSet('rk_streak',String(S.streak));lsSet('rk_lastdaily',today);
  }
  if(!S.dailyBest||S.dailyBest.date!==today||S.score>S.dailyBest.score){
    S.dailyBest={date:today,score:S.score};
    lsSet('rk_dailybest',JSON.stringify(S.dailyBest));
  }
}

/* ---------------- mulai / jeda ---------------- */
function baseStart(){
  var a=ac();if(a&&a.state==='suspended'){try{a.resume();}catch(e){}}
  S.words=[];S.parts=[];S.floats=[];S.rings=[];S.pending=[];
  S.score=0;S.level=1;S.cleared=0;S.combo=0;S.nextFocus=10;S.maxCombo=0;
  S.typos=0;S.chars=0;S.playT=0;S.focus=0;S.shake=0;S.flash=0;S.pulse=0;
  S.lastHeal=-99;S.waveT=40;S.hbT=0;S.hbGlow=0;S.hbLast=-1;
  S.myW=0;S.paW=0;S.mh=0;S.mg=0;
  S.beatAcc=0;S.beatCount=0;S.spawnAtBeat=999;S.countLast=4;
  resetBuf();ov.classList.add('hide');banner.classList.remove('show');
  tutorEl.hidden=true;
  inp.focus();last=performance.now();
}
function start(opts){
  opts=opts||{};
  baseStart();
  S.daily=!!opts.daily;S.coop=!!opts.coop;S.guest=!!opts.guest;
  S.modIdx=dayNum()%3;
  S.drand=S.daily?mulberry32(dayNum()*2654435761>>>0):Math.random;
  S.bpmBase=(S.daily&&S.modIdx===1)?100:84;
  S.bpm=S.bpmBase;S.beatDur=60/S.bpm;S.countT=3*S.beatDur;
  var lv=DIFF[S.diff].lives+(S.coop?1:0);
  if(S.daily)lv=S.modIdx===2?1:3;
  S.maxLives=lv;S.lives=lv;
  if(S.daily)S.diff='normal';
  S.mode='count';S.resumeMode='count';
}
function startTutorial(){
  baseStart();
  S.daily=false;S.coop=false;S.guest=false;S.drand=Math.random;
  S.maxLives=3;S.lives=3;S.bpm=84;S.bpmBase=84;S.beatDur=60/84;
  S.mode='tut';S.resumeMode='tut';S.tutStep=-1;S.tutT=0;
  tutorEl.hidden=false;
  nextTutStep();
}
function pause(){
  if(S.mode!=='play'&&S.mode!=='count'&&S.mode!=='tut')return;
  S.resumeMode=S.mode;S.mode='pause';inp.blur();renderPause();
  if(hostNet())netSend({t:'pause'});
}
function resume(){
  if(S.mode!=='pause')return;
  S.mode=S.resumeMode||'play';ov.classList.add('hide');
  inp.focus();last=performance.now();
  if(hostNet())netSend({t:'resume'});
}
function toMenu(){
  S.mode='menu';S.words=[];S.coop=false;S.guest=false;S.daily=false;
  resetBuf();banner.classList.remove('show');tutorEl.hidden=true;emotesEl.hidden=true;
  renderMenu();
}
function gameOver(){
  S.mode='over';inp.blur();
  if(S.score>S.best){S.best=S.score;lsSet('rk_best',String(S.best));}
  if(S.daily)finishDaily();
  if(hostNet()){
    netSend({t:'over',sc:S.score,lv:S.level,mc:S.maxCombo,cl:S.cleared,mh:S.mh,mg:S.mg});
    N.active=false;
  }
  var wasGuest=S.guest;
  resetBuf();sfx('over');renderOver(false);
  if(!wasGuest)submitScore();
}
function gameOverRemote(m){
  S.mode='over';inp.blur();
  S.score=m.sc;S.level=m.lv;S.maxCombo=m.mc;S.cleared=m.cl;
  S.myW=m.mg;S.paW=m.mh;
  if(N)N.active=false;
  resetBuf();sfx('over');renderOver(true);
  pushLocal();
  var el=$('rankline');if(el)el.textContent='skor dikirim oleh host ✓ • tersimpan lokal ✓';
}

/* ---------------- tutorial ---------------- */
var TUT=[
 {html:'Kata jatuh dari atas. <b>Ketik sampai habis</b> — nggak perlu Enter. Coba ketik: <b>bola</b>',
  setup:function(){mkWord('bola',W*.42,H*.055,'normal',200,H*.45);},
  check:function(){return S.cleared>=1;}},
 {html:'Ketik huruf pertama → target <b>otomatis terkunci</b> ke kata paling bawah (kotak menyala). Habiskan keduanya: <b>buku</b> & <b>baju</b>',
  setup:function(){mkWord('baju',W*.2,H*.05,'normal',265,H*.3);mkWord('buku',W*.55,H*.06,'normal',200,H*.48);},
  check:function(){return S.cleared>=3;}},
 {html:'Kena <b>garis merah</b> = nyawa hilang & jantung berdebar 💓. <b>10 kata tanpa typo</b> = mode FOKUS: waktu melambat, poin ×2. Coba rasakan FOKUS ini!',
  setup:function(){S.focus=4;mkWord('api',W*.45,H*.09,'normal',42,0);},
  check:function(){return S.cleared>=4||S.tutT>7;}}
];
function nextTutStep(){
  S.tutStep++;S.tutT=0;
  if(S.tutStep>=TUT.length){
    S.seen=true;lsSet('rk_seen','1');
    tutorEl.hidden=true;S.mode='pause';
    ov.classList.remove('hide');
    ov.innerHTML='<div class="card"><div class="logo">SIAP<span>TEMPUR 🎉</span></div>'+
     '<p class="tag">Itu semua dasarnya. Sisanya: ritme, nyali, dan jari yang makin cepat.<br>Selamat datang di Ritme Ketik, '+esc(S.name)+'!</p>'+
     '<button class="btn" data-act="start">MAIN SUNGGUHAN ⏎</button>'+
     '<button class="btn ghost" data-act="menu">KE MENU</button></div>';
    return;
  }
  var st=TUT[S.tutStep];
  tutText.innerHTML=st.html;
  var dots='';
  for(var i=0;i<TUT.length;i++)dots+='<i class="'+(i<=S.tutStep?'on':'')+'"></i>';
  tutDots.innerHTML=dots;
  st.setup();
}
function tutTick(dt){
  S.playT+=dt;S.tutT+=dt;
  if(S.focus>0)S.focus=Math.max(0,S.focus-dt);
  for(var i=S.words.length-1;i>=0;i--){
    var w=S.words[i];
    if(w.freezeY&&w.y>=w.freezeY){w.y=w.freezeY;}
    else w.y+=w.vy*dt;
    if(w.y+FS>=dangerY){S.words.splice(i,1);miss(w);}
  }
  pickTarget();
  if(TUT[S.tutStep]&&TUT[S.tutStep].check())nextTutStep();
}

/* ---------------- co-op / jaringan ---------------- */
function checkHealth(){
  var el=$('netstat');if(!el)return;
  el.className='netstat chk';el.textContent='memeriksa server…';
  fetchTimeout(API+'/api/health',2200)
   .then(function(r){return r.json();})
   .then(function(){var e=$('netstat');if(e){e.className='netstat on';e.textContent='● server online — siap main bareng';}})
   .catch(function(){var e=$('netstat');if(e){e.className='netstat off';e.textContent='○ server offline — jalankan: node server.js';}});
}
function coopErr(msg){
  var e=$('cooperr');if(e)e.textContent=msg;else showBanner(msg);
}
function netConnect(cb){
  if(N&&N.ws&&N.ws.readyState===1){cb();return;}
  var url=(API||location.origin).replace(/^http/,'ws')+'/ws';
  var ws;
  try{ws=new WebSocket(url);}catch(e){coopErr('Tidak bisa menghubungi server.');return;}
  N={ws:ws,role:null,code:null,partner:null,active:false,paused:false,snapT:0};
  var opened=false;
  ws.onopen=function(){opened=true;cb();};
  ws.onmessage=function(ev){
    var m;try{m=JSON.parse(ev.data);}catch(e){return;}
    netMsg(m);
  };
  ws.onclose=function(){
    var wasActive=N&&N.active,role=N&&N.role;
    if(wasActive){
      if(role==='h'){N=null;S.coop=false;emotesEl.hidden=true;showBanner('KONEKSI TERPUTUS — LANJUT SOLO');}
      else{N=null;toMenu();showBanner('KONEKSI TERPUTUS');}
    }else{
      N=null;
      if(S.view==='coop')renderCoop('Koneksi ke server terputus.');
    }
  };
  ws.onerror=function(){if(!opened)coopErr('Server tidak merespons. Jalankan node server.js dulu.');};
}
function netMsg(m){
  if(m.t==='created'){N.role='h';N.code=m.code;renderCoop();return;}
  if(m.t==='joined'){
    N.partner=m.partner;if(m.code)N.code=m.code;
    renderCoop();sfx('heal');return;
  }
  if(m.t==='err'){coopErr(m.msg);return;}
  if(m.t==='go'){
    S.diff=DIFF[m.diff]?m.diff:'normal';
    S.lang=m.lang==='en'?'en':'id';
    N.partner=N.role==='h'?m.guestName:m.hostName;
    N.active=true;N.paused=false;
    start({coop:true,guest:N.role==='g'});
    return;
  }
  if(m.t==='peer_left'){
    if(N&&N.role==='h'){
      N.partner=null;
      if(N.active){N.active=false;N=null;S.coop=false;emotesEl.hidden=true;showBanner('PARTNER KELUAR — LANJUT SOLO');}
      else renderCoop('Partner keluar dari room.');
    }else{
      if(N){try{N.ws.close();}catch(e){}}
      N=null;toMenu();showBanner('ROOM DITUTUP HOST');
    }
    return;
  }
  if(m.t==='left')return;
  /* pesan gameplay */
  if(!N)return;
  if(N.role==='g'){
    if(m.t==='spawn'){
      ctx.font=font(FS);
      var w={id:m.w.id,text:m.w.text,x:m.w.xf*W,y:-FS*.8,ty:-FS*.8,
        w:ctx.measureText(m.w.text).width,vy:0,hue:m.w.hue,kind:m.w.kind,freezeY:0,born:S.t};
      w.x=clamp(w.x,12,Math.max(12,W-w.w-12));
      S.words.push(w);return;
    }
    if(m.t==='st'){
      S.score=m.sc;S.combo=m.cb;S.level=m.lv;S.lives=m.ll;S.maxLives=m.ml;
      S.focus=m.fc;S.cleared=m.cl;S.myW=m.mg;S.paW=m.mh;
      if(S.combo>S.maxCombo)S.maxCombo=S.combo;
      var map={};
      for(var i=0;i<m.w.length;i++)map[m.w[i][0]]=m.w[i][1]*H;
      for(var j=S.words.length-1;j>=0;j--){
        var gw=S.words[j];
        if(map[gw.id]!==undefined)gw.ty=map[gw.id];
        else if(S.t-gw.born>1.5)S.words.splice(j,1);
      }
      return;
    }
    if(m.t==='clear'){
      if(m.sc)S.score=m.sc;
      if(m.cb!==undefined)S.combo=m.cb;
      if(m.mh!==undefined){S.myW=m.mg;S.paW=m.mh;}
      if(m.ll!==undefined)S.lives=m.ll;
      if(S.combo>S.maxCombo)S.maxCombo=S.combo;
      if(m.by==='h'){
        for(var k=S.words.length-1;k>=0;k--){
          if(S.words[k].id===m.id){
            var hw=S.words[k];S.words.splice(k,1);
            burst(hw.x+hw.w/2,hw.y+FS/2,hw.hue,10);
            if(m.pts)float('+'+m.pts,hw.x+hw.w/2,hw.y-6,'#46f0a0');
            if(S.locked===hw)resetBuf();
            sfx('clear');break;
          }
        }
      }
      return;
    }
    if(m.t==='miss'){
      S.lives=m.ll;
      for(var q=S.words.length-1;q>=0;q--){
        if(S.words[q].id===m.id){
          var mw=S.words[q];S.words.splice(q,1);
          burst(mw.x+mw.w/2,dangerY,350,14);
          float('MISS',mw.x+mw.w/2,dangerY-36,'#ff3b5c');
          if(S.locked===mw)resetBuf();break;
        }
      }
      S.shake=RM?0:15;S.flash=.7;S.flashCol='255,59,92';sfx('miss');
      return;
    }
    if(m.t==='focus'){S.focus=6;showBanner('FOKUS ×2!');sfx('focus');return;}
    if(m.t==='level'){S.level=m.lv;S.bpm=m.bpm;showBanner('LEVEL '+m.lv);sfx('level');return;}
    if(m.t==='wave'){showBanner('GELOMBANG! +3 KATA');sfx('wave');return;}
    if(m.t==='pause'){N.paused=true;showBanner('⏸ HOST MENJEDA');return;}
    if(m.t==='resume'){N.paused=false;showBanner('LANJUT!');return;}
    if(m.t==='over'){gameOverRemote(m);return;}
    if(m.t==='emote'){float(m.e,W*.25+Math.random()*W*.5,H*.3,'#ffb020',true);sfx('emote');return;}
  }else if(N.role==='h'){
    if(m.t==='try'){
      if(S.mode!=='play')return;
      for(var t=0;t<S.words.length;t++){
        if(S.words[t].id===m.id){clearWord(S.words[t],'g');return;}
      }
      return;
    }
    if(m.t==='typo'){breakCombo();S.flash=.3;S.flashCol='255,59,92';sfx('typo');return;}
    if(m.t==='emote'){float(m.e,W*.25+Math.random()*W*.5,H*.3,'#ffb020',true);sfx('emote');return;}
  }
}
function coopLeave(){
  netSend({t:'leave'});
  if(N){try{N.ws.close();}catch(e){}}
  N=null;S.coop=false;S.guest=false;
  toMenu();
}

/* ---------------- input & aksi ---------------- */
document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('[data-act]'):null;
  if(!b)return;
  var act=b.getAttribute('data-act'),val=b.getAttribute('data-val');
  if(act==='lang'){S.lang=val;renderMenu();}
  else if(act==='diff'){S.diff=val;renderMenu();}
  else if(act==='start')start();
  else if(act==='daily')start({daily:true});
  else if(act==='resume')resume();
  else if(act==='menu'){if(S.coop)coopLeave();else toMenu();}
  else if(act==='tut')startTutorial();
  else if(act==='tut-skip'){S.seen=true;lsSet('rk_seen','1');toMenu();}
  else if(act==='welcome-tut'){S.seen=true;lsSet('rk_seen','1');startTutorial();}
  else if(act==='welcome-skip'){S.seen=true;lsSet('rk_seen','1');toMenu();}
  else if(act==='coop')renderCoop();
  else if(act==='board')renderBoard();
  else if(act==='board-tab'){S.boardTab=val;renderBoard();}
  else if(act==='coop-create'){netConnect(function(){N.role='h';netSend({t:'create',name:S.name});});}
  else if(act==='coop-join'){
    var ri=$('roomInp'),code=ri?ri.value.trim().toUpperCase():'';
    if(code.length!==4){coopErr('Kode room 4 huruf/angka.');return;}
    netConnect(function(){N.role='g';N.code=code;netSend({t:'join',code:code,name:S.name});});
  }
  else if(act==='coop-cancel')coopLeave();
  else if(act==='coop-leave')coopLeave();
  else if(act==='coop-start'){netSend({t:'start',diff:S.diff,lang:S.lang});}
  else if(act==='coop-again'){
    if(N&&N.ws&&N.ws.readyState===1&&N.role==='h'){N.active=false;netSend({t:'start',diff:S.diff,lang:S.lang});}
    else if(N&&N.role==='g'){showBanner('MENUNGGU HOST MULAI ULANG…');}
    else start();
  }
  else if(act==='coop-copy'){
    if(N&&N.code){
      try{navigator.clipboard.writeText(N.code).then(function(){coopErr('');showBanner('KODE TERSALIN ✓');});}
      catch(err){showBanner('KODE: '+N.code);}
    }
  }
  else if(act==='emote'){
    netSend({t:'emote',e:val});
    float(val,W*.25+Math.random()*W*.5,H*.35,'#ffb020',true);sfx('emote');
    if(S.mode==='play')inp.focus();
  }
});
document.addEventListener('change',function(e){
  if(e.target&&(e.target.id==='nameInp'||e.target.id==='wname')){
    var v=e.target.value.replace(/[<>&"]/g,'').trim().slice(0,16)||'Pemain';
    S.name=v;lsSet('rk_name',v);e.target.value=v;
  }
});
inp.addEventListener('input',function(){
  if(!isPlay()){inp.value='';return;}
  if(S.guest&&N&&N.paused){inp.value=S.buffer;return;}
  var v=inp.value.toLowerCase().replace(/[^a-z]/g,'');
  if(v===S.buffer){inp.value=S.buffer;renderBuf();return;}
  if(v.length<S.buffer.length&&S.buffer.indexOf(v)===0){S.buffer=v;pickTarget();inp.value=v;renderBuf();return;}
  var cand=S.words.filter(function(w){return w.text.indexOf(v)===0;});
  if(!cand.length){typo();inp.value=S.buffer;renderBuf();return;}
  S.chars+=Math.max(0,v.length-S.buffer.length);
  S.buffer=v;
  if(S.locked&&cand.indexOf(S.locked)>=0){
    if(S.locked.text===v){if(S.guest)guestClear(S.locked);else clearWord(S.locked,'h');return;}
    inp.value=v;renderBuf();sfx('key',v.length);return;
  }
  var exact=cand.filter(function(w){return w.text===v;}).sort(function(a,b){return b.y-a.y;});
  if(exact.length){if(S.guest)guestClear(exact[0]);else clearWord(exact[0],'h');return;}
  pickTarget();inp.value=v;renderBuf();sfx('key',v.length);
});
window.addEventListener('keydown',function(e){
  var ae=document.activeElement;
  if(ae&&(ae.id==='nameInp'||ae.id==='wname')){
    if(e.key==='Enter')ae.blur();
    return;
  }
  if(ae&&ae.id==='roomInp'){
    if(e.key==='Enter'){var jb=document.querySelector('[data-act="coop-join"]');if(jb)jb.click();}
    return;
  }
  if(e.key==='Escape'){
    if(S.mode==='play'||S.mode==='count'||S.mode==='tut')pause();
    else if(S.mode==='pause')resume();
    else if(S.mode==='over'||S.view==='board'||S.view==='coop'){if(S.coop)coopLeave();else toMenu();}
    e.preventDefault();return;
  }
  if(e.key==='Enter'){
    if(S.mode==='menu'&&S.view==='menu')start();
    else if(S.mode==='over'){var ab=document.querySelector('[data-act="coop-again"]');if(ab)ab.click();else start();}
    else if(S.mode==='pause')resume();
    e.preventDefault();return;
  }
  if((isPlay()||S.mode==='count')&&ae!==inp&&e.key.length===1)inp.focus();
});
cv.addEventListener('pointerdown',function(){if(isPlay()||S.mode==='count')inp.focus();});
$('typebar').addEventListener('pointerdown',function(){
  if(isPlay()||S.mode==='count')setTimeout(function(){inp.focus();},0);
});
pauseBtn.addEventListener('click',function(){if(S.mode==='pause')resume();else pause();});
muteBtn.addEventListener('click',function(){
  S.muted=!S.muted;
  var a=ac();
  if(a&&MG){try{MG.gain.setTargetAtTime(S.muted?0:.85,a.currentTime,.02);}catch(e2){MG.gain.value=S.muted?0:.85;}}
  if(isPlay()||S.mode==='count')inp.focus();
});
window.addEventListener('blur',function(){if((S.mode==='play'||S.mode==='count')&&!S.guest)pause();});
document.addEventListener('visibilitychange',function(){if(document.hidden&&(S.mode==='play'||S.mode==='count')&&!S.guest)pause();});
window.addEventListener('resize',fitViewport);
window.addEventListener('orientationchange',function(){setTimeout(fitViewport,220);});
if(window.visualViewport){
  window.visualViewport.addEventListener('resize',fitViewport);
  window.visualViewport.addEventListener('scroll',fitViewport);
}

/* ---------------- boot & loop ---------------- */
var TIPS=['TIPS: keyboard fisik = combo lebih panjang','TIPS: 10 kata tanpa typo → mode FOKUS ×2',
  'TIPS: kata BOM menyapu bersih satu layar','TIPS: tantangan harian — kata yang sama untuk semua orang',
  'TIPS: co-op — nyawa bareng, poin rebutan 😄'];
function boot(){
  var t0=performance.now(),tipI=0;
  var tipT=setInterval(function(){tipI=(tipI+1)%TIPS.length;bootTip.textContent=TIPS[tipI];},420);
  bootTip.textContent=TIPS[0];
  function step(now){
    var p=Math.min(1,(now-t0)/1100);
    var e=1-Math.pow(1-p,3);
    bootFill.style.width=Math.round(e*100)+'%';
    bootPct.textContent=Math.round(e*100)+'%';
    if(p<1)requestAnimationFrame(step);
    else{
      clearInterval(tipT);
      bootEl.classList.add('gone');
      S.mode='menu';
      if(!S.seen)renderWelcome();else renderMenu();
    }
  }
  requestAnimationFrame(step);
}
var last=0;
function frame(now){
  var dt=(now-last)/1000;last=now;
  if(!(dt>0))dt=0;
  if(dt>.05)dt=.05;
  if(S.mode==='play'||S.mode==='count'||S.mode==='tut')tick(dt);
  fx(dt);draw();hud();
  requestAnimationFrame(frame);
}
fitViewport();renderBuf();hud();
ov.classList.add('hide');
requestAnimationFrame(function(t){last=t;requestAnimationFrame(frame);});
boot();
})();