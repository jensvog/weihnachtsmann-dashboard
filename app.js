{
const $=i=>document.getElementById(i),B=2000,H=1324,DAUER=[-870,730],POL={x:1000,y:138};
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const S=STOPPS.map(([cc,ort,x,y,tz,o,t,ex])=>({cc,ort,x,y,tz,o,t,ex}));
const proLand={};S.forEach(s=>(proLand[s.cc]??=[]).push(s));

// ---------- Zeit
const jahr=new Date().getFullYear(),BASIS=Date.UTC(jahr,11,25);
let vorschau=null,tempo=0; // vorschau: simulierte Zeit in ms, sonst live
const jetzt=()=>vorschau??Date.now(),rel=T=>(T-BASIS)/6e4,abs=m=>BASIS+m*6e4;
const fz=new Intl.DateTimeFormat('de-DE',{weekday:'short',hour:'2-digit',minute:'2-digit'}),fk=new Intl.DateTimeFormat('de-DE',{hour:'2-digit',minute:'2-digit'}),fd=new Intl.DateTimeFormat('de-DE',{weekday:'short',day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'}),fo=new Intl.DateTimeFormat('de-DE',{weekday:'short',hour:'2-digit',minute:'2-digit',timeZone:'UTC'});
const zahl=n=>Math.round(n).toLocaleString('de-DE');
const ortszeit=s=>fo.format(abs(s.t+s.o));
const dauer=ms=>{let s=Math.max(0,Math.floor(ms/1000));const d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60;s%=60;return d?`${d} ${d==1?'Tag':'Tage'}, ${h} Std.`:h?`${h} Std. ${m} Min.`:m?`${m} Min. ${s} Sek.`:`${s} Sek.`};

const P=[{x:POL.x,y:POL.y,t:DAUER[0]},...S,{x:POL.x,y:POL.y,t:DAUER[1]}];
function lage(T){ // wo ist er, was macht er
 const r=rel(T);
 if(r<DAUER[0]){const n=Math.floor(T/72e4),a=r>-885?['steigt in den Schlitten','Startbahn, Nordpol',84,70,0]:TAG[((n%TAG.length)+TAG.length)%TAG.length];return{ph:'vor',r,n:0,x:POL.x+a[2],y:POL.y+a[3],tun:a[0],wo:a[1],geht:a[4]}}
 if(r>=DAUER[1])return{ph:'nach',r,n:S.length,x:POL.x+96,y:POL.y-8,tun:'macht Urlaub in der Hängematte',wo:'Irgendwo mit Palmen'};
 let i=1;while(P[i].t<=r)i++;i--;const a=P[i],b=P[i+1],gap=b.t-a.t,reise=i==0?gap:i==P.length-2?45:Math.min(12,gap*.55),ab=b.t-reise;
 if(r<ab)return{ph:'flug',da:a,r,n:i,x:a.x,y:a.y,i,tun:LANDUNG[i%LANDUNG.length],wo:`${a.ort}, ${NAME[a.cc]}`,ri:1,anteil:(r-a.t)/(ab-a.t)};
 const f=(r-ab)/reise,e=f*f*(3-2*f);let dx=b.x-a.x;if(dx>B/2)dx-=B;if(dx<-B/2)dx+=B;
 const h=Math.min(45,Math.abs(dx)*.14);
 return{ph:'flug',r,n:i,i,x:((a.x+dx*e)%B+B)%B,y:a.y+(b.y-a.y)*e-Math.sin(e*Math.PI)*h,ri:dx<0?-1:1,nach:b,tun:b.cc?`fliegt nach ${b.ort}`:'fliegt nach Hause',wo:b.cc?`Über den Wolken, nächster Halt: ${NAME[b.cc]}`:'Alle Geschenke sind verteilt'};
}

// ---------- Karte
const cv=$('welt'),g=cv.getContext('2d'),hin=document.createElement('canvas'),hg=hin.getContext('2d'),tg=document.createElement('canvas').getContext('2d');
const pfad={};for(const k in LAND)pfad[k]=new Path2D(LAND[k][0]);
let vw=1,vh=1,dpr=1,minS=.5,V={x:1010,y:480,s:.5},ziel=null,folgen=false,wahl=null,dreckig='',meins='DE';
const klemme=v=>{v.s=Math.min(9,Math.max(minS,v.s));v.y=Math.min(H-vh/2/v.s,Math.max(vh/2/v.s,v.y));v.x=((v.x%B)+B)%B;return v};
function groesse(){const r=$('karte').getBoundingClientRect();if(!r.width)return;const neu=vw==1;vw=r.width;vh=r.height;dpr=Math.min(2,devicePixelRatio||1);for(const c of [cv,hin]){c.width=vw*dpr;c.height=vh*dpr}minS=Math.max(vh/H,vw/B);if(neu)V={x:1040,y:0,s:minS*1.02};klemme(V);dreckig=''}
const kartenRO=new ResizeObserver(groesse);kartenRO.observe($('karte'));
const sx=(x,y)=>{let d=x-V.x;d-=Math.round(d/B)*B;return[vw/2+d*V.s,vh/2+(y-V.y)*V.s]};
const wx=(px,py)=>[(((V.x+(px-vw/2)/V.s)%B)+B)%B,V.y+(py-vh/2)/V.s];

// Bäume, Palmen und Berge auf das Land streuen
const deko=[];{const c=document.createElement('canvas');c.width=B/2;c.height=H/2;const q=c.getContext('2d',{willReadFrequently:true});q.scale(.5,.5);q.fillStyle='#000';for(const v of [0,-B]){q.save();q.translate(v,0);for(const k in pfad)if(k!='AQ')q.fill(pfad[k]);q.restore()}const d=q.getImageData(0,0,B/2,H/2).data,an=(x,y)=>x>0&&x<B&&d[((y>>1)*(B/2)+(x>>1))*4+3]>200;
 for(let i=0;i<9000&&deko.length<430;i++){const x=zuf(i)*B,y=270+zuf(i+.5)*960;if(!an(x,y)||!an(x+8,y)||!an(x-8,y)||!an(x,y-9))continue;if(deko.some(o=>Math.hypot(o.x-x,o.y-y)<17)||S.some(o=>Math.hypot(o.x-x,o.y-y+3)<9)||SUCHE.some(o=>Math.hypot(o[2]-x,o[3]-y)<34))continue;deko.push({x,y,i,a:zuf(i+9)<.14?'b':y<690||y>1120?'t':'p'})}
 deko.sort((a,b)=>a.y-b.y)}

function hintergrund(n,akt){const key=[V.x,V.y,V.s,n,akt,vw,vh].join();if(key==dreckig)return;dreckig=key;const k=dpr*V.s;
 hg.setTransform(dpr,0,0,dpr,0,0);const o=hg.createLinearGradient(0,vh/2-V.y*V.s,0,vh/2+(H-V.y)*V.s);o.addColorStop(0,'#1c6d7d');o.addColorStop(.3,'#125663');o.addColorStop(.75,'#0d4a5c');o.addColorStop(1,'#1a6676');hg.fillStyle=o;hg.fillRect(0,0,vw,vh);
 const fertig=new Set(S.slice(0,n).map(s=>s.cc)),offen=new Set(S.slice(n).map(s=>s.cc));
 for(const w of [-1,0,1]){const lx=vw/2+(w*B-V.x)*V.s;if(lx>vw||lx+(B+90)*V.s<0)continue;hg.setTransform(k,0,0,k,lx*dpr,(vh/2-V.y*V.s)*dpr);
  for(let i=0;i<170;i++){const x=zuf(i+3)*B,y=250+zuf(i+77)*1050;pf(hg,`M${x|0} ${y|0}q4 -4 8 0q4 -4 8 0`,0,'#ffffff1c',1.4)}
  hg.save();hg.translate(0,4);hg.fillStyle='#0a36425c';for(const c in pfad)hg.fill(pfad[c]);hg.restore();
  hg.save();hg.translate(0,2.2);hg.fillStyle='#86b4bb';for(const c in pfad)hg.fill(pfad[c]);hg.restore();
  hg.lineWidth=Math.max(.35,.8/V.s);hg.lineJoin='round';
  for(const c in pfad){const f=fertig.has(c),z=offen.has(c);hg.fillStyle=c==akt?F.gold:f?(z?'#e58d8a':'#cf3a43'):F.schnee;hg.fill(pfad[c]);hg.strokeStyle=f?'#ffd9cf':'#a9c8cc';hg.stroke(pfad[c])}
  for(const d of deko)bei(hg,d.x,d.y,.42,()=>d.a=='b'?berg(hg,1.3):d.a=='t'?tanne(hg,.85+zuf(d.i)*.4):palme(hg,1,0,d.i));
 }}

function nacht(T){const d=new Date(T),tag=(T-Date.UTC(d.getUTCFullYear(),0,0))/864e5,dek=-.4091*Math.cos(TAU*(tag+10)/365.25)||.001,l0=(12-(T%864e5)/36e5)*15*Math.PI/180,sig=Math.abs(dek)<.02?.02*Math.sign(dek):dek;
 const m=l=>1.25*Math.log(Math.tan(Math.PI/4+.4*l)),M=m(84*Math.PI/180);
 for(const v of [-9,0,9]){g.beginPath();const oben=sig<0;for(let x=0;x<=B;x+=20){const l=(x-1000)/B*TAU,ph=Math.atan(-Math.cos(l-l0)/Math.tan(sig)),y=270+(M-m(ph))*1000/Math.PI+(oben?v:-v);x?g.lineTo(x,y):g.moveTo(x,y)}g.lineTo(B,oben?-9:H+9);g.lineTo(0,oben?-9:H+9);g.closePath();g.fillStyle='#06263f38';g.fill()}
 return(x,y)=>{const l=(x-1000)/B*TAU,ph=Math.atan(-Math.cos(l-l0)/Math.tan(sig)),yy=270+(M-m(ph))*1000/Math.PI;return sig<0?y<yy:y>yy}}

const SCHIFFE=[[[760,690],[940,640],[860,820]],[[1350,900],[1500,960],[1320,1050]],[[180,760],[330,800],[260,1010]],[[1010,980],[960,1080],[860,1030]]];
function verkehr(t,L){
 SCHIFFE.forEach((r,i)=>{const f=(t*.006+i*.3)%1*r.length,a=r[f|0],b=r[((f|0)+1)%r.length],e=f%1,x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e;bei(g,x,y+Math.sin(t+i),.5,()=>{li(g,[[-24,3],[24,3]],'#cfe9ea80',1.6);pf(g,'M-20 -6H22L16 3H-15z',F.rot);re(g,-12,-14,18,8,F.creme,1);re(g,-4,-21,6,7,'#222b30');rauch(g,-1,-21,t+i,2);for(let k=0;k<6;k++)ci(g,-10+k*5,-10,1.2,F.gold)},b[0]<a[0]?-.5:.5)});
 // Ballon und Postflieger
 const bx=(1300+t*3)%B;bei(g,bx,600+Math.sin(t*.3)*14,.62,()=>{pf(g,'M-7 -12Q-22 -28 -20 -42Q-17 -62 0 -62Q17 -62 20 -42Q22 -28 7 -12z',F.rot);pf(g,'M-3 -12Q-10 -30 -8 -44Q-6 -61 0 -62Q6 -61 8 -44Q10 -30 3 -12z',F.creme);li(g,[[-6,-12],[-4,-4]],F.dbraun,1);li(g,[[6,-12],[4,-4]],F.dbraun,1);re(g,-5,-5,10,8,F.braun,2);elfKopf(t)});
 for(let i=0;i<3;i++){const x=((t*(13+i*4)+i*700)%2300)-150,y=[560,820,960][i]+Math.sin(t*.4+i)*10;bei(g,i%2?B-x:x,y,.5,()=>{re(g,-62,-5,34,11,F.creme,2);li(g,[[-28,0],[-18,0]],F.creme,1);g.fillStyle='#a5182a';pf(g,'M-20 -9L-14 0Q-10 6 6 6Q20 6 20 0Q18 -6 8 -6L-14 -3z',F.gold);pf(g,'M-4 0L-12 10H-5L8 0z','#d99a26');ci(g,13,-2,2,'#26505a')},i%2?-.5:.5)}
 // Wunschzettel zum Nordpol, während der Reise Nachschubpakete zum Schlitten
 const flug=L.ph=='flug';if(L.ph!='nach')for(let i=0;i<(flug?5:34);i++){const p=t*(flug?.13:.055)+i*.377+zuf(i),n=Math.floor(p),f=p-n,a=flug?POL:S[Math.floor(zuf(i*13+n*7)*S.length)],b=flug?L:{x:POL.x-140,y:POL.y+4};let dx=b.x-a.x;if(flug){if(dx>B/2)dx-=B;if(dx<-B/2)dx+=B}
  const x=a.x+dx*f,y=a.y+(b.y-a.y)*f-Math.sin(f*Math.PI)*70;g.globalAlpha=Math.min(1,f*8,(1-f)*8);if(flug)geschenk(g,(x+B)%B,y,Math.min(9,13/V.s),i+n);else bei(g,x,y,.85,()=>{g.rotate(Math.sin(t*3+i)*.25);re(g,-6,-4,12,8,F.creme,1);pf(g,'M-6 -4L0 1L6 -4',0,'#c8242f',.9);const w=Math.sin(t*14+i)*4;pf(g,`M-6 0L-12 ${-w-2}L-8 2z`,'#fff');pf(g,`M6 0L12 ${-w-2}L8 2z`,'#fff')})}g.globalAlpha=1}
const elfKopf=t=>bei(g,0,1,.8,()=>{ci(g,0,-9,3.4,F.haut);pf(g,'M-3.8 -11Q0 -12.6 3.8 -11Q2 -17 -4 -18.5z',F.gruen)});

const feuerwerk=[];
function malen(T,t){const L=lage(T),akt=L.da?.cc;hintergrund(L.n,akt);g.setTransform(1,0,0,1,0,0);g.drawImage(hin,0,0);
 const k=dpr*V.s,streifen=[-1,0,1].filter(w=>{const lx=vw/2+(w*B-V.x)*V.s;return lx<vw&&lx+B*V.s>0});
 for(const w of streifen){g.setTransform(k,0,0,k,(vw/2+(w*B-V.x)*V.s)*dpr,(vh/2-V.y*V.s)*dpr);g.save();g.beginPath();g.rect(0,0,B,H);g.clip();
  const dunkel=nacht(T);
  // Polarlicht
  for(let i=0;i<3;i++){const p=g.createLinearGradient(0,20,0,250);p.addColorStop(0,'#5df0b000');p.addColorStop(.6,['#5df0b050','#7be0d845','#d38be040'][i]);p.addColorStop(1,'#5df0b000');g.fillStyle=p;g.beginPath();for(let x=0;x<=B;x+=40)g.lineTo(x,30+i*18+Math.sin(x*.009+t*.35+i*2)*26);for(let x=B;x>=0;x-=40)g.lineTo(x,150+i*22+Math.sin(x*.007+t*.3+i*2)*34);g.fill()}
  // Ortslichter
  const pr=Math.max(1.5,2.4/V.s*.8);S.forEach((s,i)=>{const d=i<L.n;if(dunkel(s.x,s.y)){ci(g,s.x,s.y,pr*2.3,'#ffcb5240');ci(g,s.x,s.y,pr*(.85+Math.sin(t*3+i)*.18),F.gold)}else ci(g,s.x,s.y,pr*.8,d?F.gold:'#5d8c95')});
  // Route: letzte und nächste Stopps
  if(L.ph=='flug'){const linie=(a,z,f,b,d)=>{g.strokeStyle=f;g.lineWidth=b/V.s;g.setLineDash(d.map(q=>q/V.s));g.lineJoin='round';g.beginPath();for(let i=a;i<z;i++){const p=P[i],q=P[i+1];let dx=q.x-p.x;if(Math.abs(dx)>B/2)dx-=Math.sign(dx)*B;const zieh=o=>{g.moveTo(p.x+o,p.y);g.quadraticCurveTo(p.x+o+dx/2,(p.y+q.y)/2-Math.min(45,Math.abs(dx)*.14)*1.6,p.x+o+dx,q.y)};zieh(0);if(p.x+dx<0)zieh(B);if(p.x+dx>B)zieh(-B)}g.stroke();g.setLineDash([])};
   linie(Math.max(0,L.i-45),L.i,'#ffcb52',2,[]);linie(L.i,Math.min(P.length-1,L.i+7),'#ffcb52',2,[3,6])}
  if(wahl&&pfad[wahl]){g.strokeStyle=F.gold;g.lineWidth=3.5/V.s;g.lineJoin='round';g.stroke(pfad[wahl]);g.save();g.translate(-B,0);g.stroke(pfad[wahl]);g.restore()}
  if(wahl)for(const s of proLand[wahl]||[]){const q=(t*.8)%1;g.strokeStyle='#ffcb52';g.globalAlpha=1-q;g.lineWidth=2.5/V.s;g.beginPath();g.arc(s.x,s.y,(4+q*16)/V.s,0,TAU);g.stroke();g.globalAlpha=1}
  bei(g,POL.x,POL.y,1,()=>zentrale(g,t,{weg:L.ph=='flug',fuell:L.ph=='vor'?Math.min(1,Math.max(.15,1+(L.r+885)/900)):0}));
  for(const s of SUCHE)bei(g,s[2],s[3],.72,()=>s[5](g,t));
  verkehr(t,L);
  g.restore()}
 g.setTransform(dpr,0,0,dpr,0,0);
 // Ländernamen
 if(V.s>1.5){g.font='700 14px Figtree,sans-serif';g.textAlign='center';g.lineWidth=3.5;g.lineJoin='round';for(const c in LAND){const l=LAND[c];if(!NAME[c]||l[3]*V.s<NAME[c].length*7)continue;const [x,y]=sx(l[1],l[2]);if(x<-50||x>vw+50||y<0||y>vh)continue;g.strokeStyle='#f7fbfae0';g.strokeText(NAME[c],x,y);g.fillStyle='#17424c';g.fillText(NAME[c],x,y)}}
 // Weihnachtsmann, immer gleich groß
 const [px,py]=sx(L.x,L.y),gr=Math.min(1.15,.75+vw/3000);
 if(L.ph=='flug'){for(let i=0;i<14;i++){const f=(t*.7+i/14)%1;g.globalAlpha=1-f;stern(g,px-L.ri*(15+f*70),py-8+Math.sin(i*3)*9+f*14,4*(1-f)+1,F.gold)}g.globalAlpha=1;
  if(L.da){bei(g,px-L.ri*24,py-4,gr*.62,()=>gespann(g,t*.3,2,0,1-L.n/S.length*.7,0));bei(g,px+9,py+Math.sin(t*3),gr*.95,()=>santa(g,t,{geht:1,sack:1}))}
  else bei(g,px-L.ri*52*gr,py+20+Math.sin(t*2)*3,gr,()=>{g.rotate(-.08);gespann(g,t,3,1,1-L.n/S.length*.7)},gr*L.ri)}
 else if(L.ph=='vor'){const q=L.geht?Math.sin(t*.6)*9:0;bei(g,px+q*V.s*.8,py,Math.max(.75,V.s*.78),()=>santa(g,t,{geht:L.geht}),Math.max(.75,V.s*.78)*(L.geht&&Math.cos(t*.6)<0?-1:1))}
 if(L.ph!='nach'){const tx=L.da?`${L.da.ort}`:L.ph=='flug'?'Ho ho ho!':'Weihnachtsmann';const ty=py-(L.ph=='vor'?Math.max(.75,V.s*.78)*50:68*gr);g.font='700 14px Figtree,sans-serif';g.textAlign='center';const b=g.measureText(tx).width+18;re(g,px-b/2,ty-17,b,23,F.rot,11);pf(g,`M${px-5|0} ${ty+5|0}h10l-5 6z`,F.rot);g.fillStyle=F.creme;g.fillText(tx,px,ty-.5)}
 // Feuerwerk und Schneebälle
 for(let i=feuerwerk.length;i--;){const f=feuerwerk[i],a=(t-f.t)/f.d;if(a>1){feuerwerk.splice(i,1);continue}if(a<0)continue;const [x,y]=sx(f.x,f.y);g.globalAlpha=1-a;if(f.ball){ci(g,x,y,5+a*6,'#fff');for(let q=0;q<9;q++)ci(g,x+Math.cos(q*.7)*a*34,y+Math.sin(q*.7)*a*22+a*a*26,3.4*(1-a),'#fff')}else for(let q=0;q<26;q++){const w=q/26*TAU,r=(q%2?80:52)*(1-(1-a)**3);stern(g,x+Math.cos(w)*r,y+Math.sin(w)*r+a*a*34,5*(1-a)+1,BUNT[(q+f.c)%6])}g.globalAlpha=1}
 if(!ruhig)flocken(g,t,sturm?620:75,sturm?-260:-14,vw,vh);
 return L}

// ---------- Bedienung der Karte
let blase=null;const sag=(x,y,text,ms=5200)=>{blase={x,y,bis:performance.now()+ms};$('blase').textContent=text;$('blase').hidden=false};
function fliege(x,y,s,ms=1100){let dx=x-V.x;dx-=Math.round(dx/B)*B;ziel={a:{...V},x:V.x+dx,y,s:Math.max(minS,s),t0:performance.now(),ms:ruhig?1:ms}}
function zoom(f,px=vw/2,py=vh/2){ziel=null;const s=Math.min(9,Math.max(minS,V.s*f));const ox=(px-vw/2),oy=(py-vh/2);V.x+=ox/V.s-ox/s;V.y+=oy/V.s-oy/s;V.s=s;klemme(V)}
const setFolgen=f=>{folgen=f;$('folgen').setAttribute('aria-pressed',f)};
const POLTIPPS=[[-22,-30,60,30,'Werkstatt: Hier hämmern die Elfen im Dreischichtbetrieb. Pausen gibt es nur mit Kakao.'],[-168,-5,32,28,'Poststelle: Jeder Wunschzettel wird von einem Elfen laut vorgelesen.'],[176,-10,38,25,'Stall: Es riecht nach Heu, Zimt und ein bisschen nach Rentier.'],[96,-42,26,26,'Zuhause beim Weihnachtsmann. Bitte Stiefel abtreten!'],[-70,20,20,40,'Der Weihnachtsbaum: 24.000 Lichter, und eins flackert immer.'],[30,2,10,34,'Der Nordpol. Bitte nicht daran lecken, sonst klebt die Zunge fest.'],[222,30,16,24,'Schneemann Olli: „Mir ist kein bisschen kalt!“'],[-158,46,48,18,'Eisbahn: Elf Mila übt den dreifachen Zipfelmützenaxel.'],[-112,-22,15,14,'Iglu-Sauna: gerade besetzt. Von drei Pinguinen auf Besuch.'],[110,56,46,18,'Startbahn: Schlitten und Rentiere stehen hier bis zum Abflug bereit.'],[10,64,36,14,'Schneeballschlacht! Zielen ist reine Glückssache.']];
function treffer(px,py){const [x,y]=wx(px,py);
 let best=null,bd=1e9;for(const s of SUCHE){const [a,b]=sx(s[2],s[3]-12),d=Math.hypot(a-px,b-py);if(d<Math.max(20,20*V.s)&&d<bd){bd=d;best={art:'suche',s}}}if(best)return best;
 const L=lage(jetzt()),[a,b]=sx(L.x,L.y);if(L.ph!='nach'&&Math.hypot(a-px,(b-20-py))<28)return{art:'santa',L};
 for(const p of POLTIPPS)if(Math.abs(x-POL.x-p[0])<p[2]&&Math.abs(y-POL.y-p[1])<p[3])return{art:'pol',p};
 if(((x-POL.x)/272)**2+((y-POL.y)/94)**2<1)return{art:'pol',p:[x-POL.x,y-POL.y,0,0,'Zentrale am Nordpol: '+(L.ph=='flug'?'Alle Elfen drücken die Daumen.':'Hier geht es rund. Tippe die Gebäude an!')]};
 let c=null;for(const k in pfad)if(NAME[k]&&(tg.isPointInPath(pfad[k],x,y)||tg.isPointInPath(pfad[k],x+B,y))){c=k;break}
 if(!c){let m=16;for(const s of S){const [q,r]=sx(s.x,s.y),d=Math.hypot(q-px,r-py);if(d<m){m=d;c=s.cc}}}
 return c?{art:'land',c}:{art:'meer',x,y}}
function tipp(px,py){const h=treffer(px,py);
 if(h.art=='suche'){const s=h.s,neu=!gefunden.has(s[0]);gefunden.add(s[0]);sag(s[2],s[3]-28,`${s[1]}: ${s[4]}`,6500);if(neu){feuerwerk.push({x:s[2],y:s[3]-10,t:zt,d:1.4,c:gefunden.size});klang([784,988,1175]);album();merke();if(gefunden.size==12){for(let i=0;i<22;i++)feuerwerk.push({x:V.x+(zuf(i)-.5)*vw/V.s,y:V.y+(zuf(i+40)-.5)*vh/V.s*.8,t:zt+i*.3,d:1.8,c:i});funk('Zentrale: Alle zwölf entdeckt! Du bist hiermit Elf ehrenhalber.')}}}
 else if(h.art=='santa')sag(h.L.x,h.L.y-34,h.L.ph=='flug'?'Ho ho ho! Keine Zeit, die Rentiere haben Vorfahrt!':'Ho ho ho! Bist du auch brav gewesen?');
 else if(h.art=='pol')sag(POL.x+h.p[0],POL.y+h.p[1]-h.p[3]*.6,h.p[4]);
 else if(h.art=='land')waehle(h.c);
 else{feuerwerk.push({x:h.x,y:h.y,t:zt,d:.7,ball:1});blase=null;$('blase').hidden=true}}
const fingers=new Map();let zug=0,abst=0;
const po=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,po(e));zug=fingers.size>1?99:0;abst=0;ziel=null;cv.classList.add('greif')});
cv.addEventListener('pointermove',e=>{const n=po(e),a=fingers.get(e.pointerId);if(!a){if(e.pointerType=='mouse')cv.classList.toggle('zeig',treffer(...n).art!='meer');return}
 fingers.set(e.pointerId,n);if(fingers.size==1){zug+=Math.hypot(n[0]-a[0],n[1]-a[1]);if(zug>6){V.x-=(n[0]-a[0])/V.s;V.y-=(n[1]-a[1])/V.s;klemme(V);if(folgen)setFolgen(false)}}
 else{const [p,q]=[...fingers.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(abst)zoom(d/abst,(p[0]+q[0])/2,(p[1]+q[1])/2);abst=d}});
const hoch=e=>{if(!fingers.delete(e.pointerId))return;cv.classList.remove('greif');abst=0;if(e.type=='pointerup'&&zug<=6&&!fingers.size)tipp(...po(e))};
cv.addEventListener('pointerup',hoch);cv.addEventListener('pointercancel',hoch);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.deltaMode?.05:.0016)),...po(e))},{passive:false});
$('plus').onclick=()=>fliege(V.x,V.y,Math.min(9,V.s*1.7),350);$('minus').onclick=()=>fliege(V.x,V.y,V.s/1.7,350);
$('folgen').onclick=()=>{setFolgen(!folgen);if(folgen){const L=lage(jetzt());fliege(L.x,L.y,Math.max(V.s,L.ph=='flug'?1.5:2.4))}};
$('pol').onclick=()=>{setFolgen(false);fliege(POL.x,POL.y,Math.min(vw/580,vh/250))};
$('ganz').onclick=()=>{setFolgen(false);fliege(1040,H/2,minS)};

// ---------- Länderkarte (Geschenkanhänger)
const info=c=>{const b=BRAUCH[c];if(b)return b;const sp=(SPRACHE[c]||'').split(','),k=Object.keys(GRUSS).find(q=>sp.includes(q));return[k?GRUSS[k]:'Merry Christmas!',null,REST[[...c].reduce((a,z)=>a+z.charCodeAt(0),0)%REST.length]]};
function standText(c,T){const l=proLand[c],da=lage(T).da;if(da?.cc==c)return`Er ist gerade in ${da.ort}. Psst!`;const s=l.find(q=>abs(q.t)>T);return s?`Landet in ${dauer(abs(s.t)-T)}${l.length>1?` in ${s.ort}`:''}`:'Alle Geschenke sind geliefert'}
function waehle(c,bewege){wahl=c;const l=proLand[c],s=l[0],b=info(c),a=$('anhaenger');blase=null;$('blase').hidden=true;
 a.innerHTML=`<button class="zu" aria-label="Schließen">×</button><h2>${esc(NAME[c])}</h2><p class="gruss">${esc(b[0])}</p><p class="gross">ca. ${ortszeit(s)}</p><p>Ortszeit in ${esc(s.ort)}, bei dir ist es dann ${fz.format(abs(s.t))}.</p><p><b id="anStand"></b></p>${b[1]?`<p>Wer bringt die Geschenke? ${esc(b[1])}.</p>`:''}<p>${esc(b[2])}</p>${l.length>1?`<ul aria-label="Alle Stopps, Ortszeit">${l.map(q=>`<li><span>${esc(q.ort)}</span><b>${ortszeit(q)}</b></li>`).join('')}</ul>`:''}${c!=meins?'<button class="merken">Als mein Land merken</button>':''}`;
 a.hidden=false;a.scrollTop=0;a.querySelector('.zu').onclick=()=>{a.hidden=true;wahl=null};const m=a.querySelector('.merken');if(m)m.onclick=()=>{setMeins(c);m.remove()};
 if(bewege){setFolgen(false);if(innerWidth<=1000)$('karte').scrollIntoView({block:'center',behavior:ruhig?'auto':'smooth'});const w=LAND[c]?.[3]||4;fliege(s.x,s.y+(vh>vw?0:30),Math.min(5,Math.max(1.4,vw*.35/w)))}anzeige()}
function setMeins(c){meins=c;$('land').value=c;merke();anzeige()}
$('land').innerHTML=Object.keys(proLand).sort((a,b)=>NAME[a].localeCompare(NAME[b],'de')).map(c=>`<option value="${c}">${esc(NAME[c])}</option>`).join('');
$('land').onchange=e=>{setMeins(e.target.value);waehle(meins,1)};

// ---------- Seitenleiste
const setze=(id,t)=>{const e=$(id);if(e.textContent!==t)e.textContent=t};
let standArt='';
function anzeige(){const T=jetzt(),L=lage(T),r=L.r;
 setze('uhrText',L.ph=='vor'?'Abflug in':L.ph=='flug'?'Besucht':'Nächster Abflug');setze('uhr',L.ph=='vor'?dauer(abs(DAUER[0])-T):L.ph=='flug'?`${L.n} von ${S.length} Stopps`:'Heiligabend '+(jahr+1));
 setze('tun','Der Weihnachtsmann '+L.tun);setze('wo',L.wo);
 const s=proLand[meins][0];setze('meinZeit','ca. '+ortszeit(s));setze('meinText',`Ortszeit ${s.ort}. ${standText(meins,T)}`);
 if(wahl&&$('anStand'))setze('anStand',standText(wahl,T));
 const art=L.ph=='vor'?'vor':'flug',st=$('stand');if(art!=standArt){standArt=art;$('standTitel').textContent=art=='vor'?'Vorbereitungen':'Bordbuch';
  st.innerHTML=art=='vor'?['Wunschzettel gelesen','Geschenke verpackt','Rentiere gefüttert','Schlitten beladen','Kakao getrunken'].map(n=>`<div class="zeile"><span>${n}</span><b></b></div><div class="balken"><i></i></div>`).join(''):`<div class="zahlen">${['Geschenke verteilt','Plätzchen gefuttert','Kilometer geflogen','Möhren geknabbert'].map(n=>`<div class="zahl"><b></b>${n}</div>`).join('')}</div>`}
 if(art=='vor'){const h=(DAUER[0]-r)/60,p=[1-h/900,1-h/420,1-h/60,1-h/30,(T/6e5%1)];[...st.querySelectorAll('b')].forEach((b,i)=>{const v=Math.min(100,Math.max(i==4?0:4,p[i]*100));b.textContent=v.toFixed(i<2?1:0).replace('.',',')+' %';st.querySelectorAll('i')[i].style.width=v+'%'})}
 else{const f=L.ph=='nach'?1:Math.min(1,(L.n+(L.da?L.anteil-1:0))/S.length);[2.04e9*f,S.length*3*f,strecke(L)*20,S.length*9*f].forEach((v,i)=>st.querySelectorAll('b')[i].textContent=i==0&&v>1e6?(v/1e6).toLocaleString('de-DE',{maximumFractionDigits:0})+' Mio.':zahl(v))}
 const nx=S.filter(q=>q.t>r).slice(0,6),key=nx.map(q=>q.t).join()+L.ph;if($('tafel').dataset.k!=key){$('tafel').dataset.k=key;$('tafel').innerHTML=nx.length?nx.map(q=>`<li><button data-c="${q.cc}"><span>${esc(q.ort)}, ${esc(NAME[q.cc])}</span><b>${fk.format(abs(q.t))}</b></button></li>`).join(''):'<li>Für dieses Jahr sind alle Landungen geschafft.</li>'}
 $('regler').value=r;setze('zeitText',(vorschau==null?'Jetzt: ':'Vorschau: ')+fd.format(T));
 if(vorschau==null!=($('live').getAttribute('aria-pressed')=='true'))$('live').setAttribute('aria-pressed',vorschau==null);$('spielen').setAttribute('aria-pressed',tempo>0);setze('spielen',tempo?'Anhalten':vorschau!=null&&r<DAUER[1]?'Weiterspulen':'Reise vorspulen')}
const km=[0];for(let i=1;i<P.length;i++){let d=Math.abs(P[i].x-P[i-1].x);d=Math.min(d,B-d);km.push(km[i-1]+Math.hypot(d,P[i].y-P[i-1].y))}
const strecke=L=>L.ph=='nach'?km.at(-1):km[L.i]+(L.nach?(km[L.i+1]-km[L.i])*Math.min(1,Math.hypot(Math.min(Math.abs(L.x-P[L.i].x),B-Math.abs(L.x-P[L.i].x)),L.y-P[L.i].y)/Math.max(1,km[L.i+1]-km[L.i])):0);
$('tafel').onclick=e=>{const b=e.target.closest('button');if(b)waehle(b.dataset.c,1)};
$('live').onclick=()=>{vorschau=null;tempo=0;letzterStopp=-1;anzeige()};
$('spielen').onclick=()=>{if(tempo)tempo=0;else{const r=rel(jetzt());if(vorschau==null||r>=DAUER[1])vorschau=abs(r>DAUER[0]&&r<DAUER[1]-60?r:DAUER[0]-4);tempo=420}anzeige()};
$('regler').oninput=e=>{vorschau=abs(+e.target.value);anzeige()};

// Rentiere
const satt=RENTIERE.map((_,i)=>55+zuf(i+4)*35);
$('stall').innerHTML=RENTIERE.map((n,i)=>`<button data-i="${i}"><canvas width="156" height="120" aria-hidden="true"></canvas><span>${n}</span><div class="balken"><i style="width:${satt[i]}%"></i></div></button>`).join('');
const stallG=[...$('stall').querySelectorAll('canvas')].map(c=>c.getContext('2d')),futter=RENTIERE.map(()=>-9);
$('stall').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;futter[i]=zt;satt[i]=Math.min(100,satt[i]+9);b.querySelector('i').style.width=satt[i]+'%';const s=b.querySelector('span');s.textContent=satt[i]>=100?'Pappsatt!':MAMPF[Math.floor(Math.random()*MAMPF.length)];clearTimeout(b._t);b._t=setTimeout(()=>s.textContent=RENTIERE[i],1800);klang([330+i*30,280+i*30],.06)};
function stallMalen(t){stallG.forEach((q,i)=>{q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,156,120);const f=t-futter[i];q.translate(66,116-(f<1.2?Math.abs(Math.sin(f*7))*12:0));q.scale(2.05,2.05);rentier(q,t+i*1.3,{rot:i==8,kopf:Math.sin(t*1.2+i)*.1,fell:['#9a6239','#a56a3d','#8e5833'][i%3]});if(f<1.2){pf(q,'M19 -14L30 -17L29 -12z','#f28c38');el(q,31,-15,3,1.6,F.gruen)}})}

// Elfenfunk
function funk(text){const li=document.createElement('li'),z=document.createElement('time');z.textContent=fk.format(Date.now());li.append(z,text);$('funk').prepend(li);while($('funk').children.length>5)$('funk').lastChild.remove()}
let fi=Math.floor(Math.random()*9);const funkNeu=()=>{const l=FUNK[lage(jetzt()).ph];funk(l[fi++%l.length])};for(let i=0;i<4;i++)funkNeu();setInterval(()=>document.hidden||funkNeu(),11000);

// Brav-O-Meter
$('brav').onsubmit=e=>{e.preventDefault();const n=$('bravName').value.trim();if(!n){$('bravText').textContent='Ohne Namen kann der Prüfelf nur raten.';return}
 let h=7;for(const c of n.toLowerCase())h=(h*31+c.codePointAt(0))%99991;const w=81+h%20;$('bravBalken').style.width='12%';$('bravText').textContent='Der Prüfelf blättert …';setTimeout(()=>{$('bravBalken').style.width=w+'%';$('bravText').textContent=`${n}: ${w} % brav. ${LOB[h%LOB.length]}`;klang([523,659,784,1047])},900)};

// Suchspiel-Album
function album(){setze('gefunden',''+gefunden.size);$('album').innerHTML=SUCHE.map(s=>`<div class="${gefunden.has(s[0])?'':'aus'}"><canvas width="150" height="130"></canvas>${gefunden.has(s[0])?esc(s[1]):'?'}</div>`).join('');[...$('album').querySelectorAll('canvas')].forEach((c,i)=>{const q=c.getContext('2d');q.translate(75,i==10?112:114);q.scale(2.1,2.1);SUCHE[i][5](q,1)})}

// ---------- Musik (Jingle Bells, gemeinfrei) und Klänge
let ac=null,musikAn=false,mt=0,mi=0;const NOTEN=[[659,1],[659,1],[659,2],[659,1],[659,1],[659,2],[659,1],[784,1],[523,1.5],[587,.5],[659,4],[698,1],[698,1],[698,1.5],[698,.5],[698,1],[659,1],[659,1],[659,.5],[659,.5],[659,1],[587,1],[587,1],[659,1],[587,2],[784,2],[659,1],[659,1],[659,2],[659,1],[659,1],[659,2],[659,1],[784,1],[523,1.5],[587,.5],[659,4],[698,1],[698,1],[698,1.5],[698,.5],[698,1],[659,1],[659,1],[659,.5],[659,.5],[784,1],[784,1],[698,1],[587,1],[523,4]];
function ton(f,w,v=.09){for(const [m,q] of [[1,1],[2.01,.4],[3.98,.16]]){const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f*m*2;a.gain.setValueAtTime(0,w);a.gain.linearRampToValueAtTime(v*q,w+.006);a.gain.exponentialRampToValueAtTime(.0004,w+1.1/m+.3);o.connect(a).connect(ac.destination);o.start(w);o.stop(w+1.6)}}
function klang(l,v=.05){if(!musikAn||!ac)return;l.forEach((f,i)=>ton(f,ac.currentTime+i*.1,v))}
setInterval(()=>{if(!musikAn||!ac)return;if(document.hidden){mt=ac.currentTime+.3;return}while(mt<ac.currentTime+1.2){const [f,d]=NOTEN[mi++%NOTEN.length];ton(f,mt,.06);if(d>=1)ton(f/2,mt,.02);mt+=d*.29;if(mi%NOTEN.length==0)mt+=1.6}},400);
$('musik').onclick=()=>{try{ac??=new AudioContext();ac.resume();musikAn=!musikAn;mt=ac.currentTime+.1}catch{musikAn=false}$('musik').setAttribute('aria-pressed',musikAn);$('musik').textContent=musikAn?'Musik aus':'Musik an'};
let sturm=false;$('sturm').onclick=()=>{sturm=!sturm;$('sturm').setAttribute('aria-pressed',sturm);if(sturm)funk('Wetterelf: Wer hat den Schneesturm-Knopf gedrückt?!')};

// ---------- Schlittenkamera
const kc=$('kamera'),kg=kc.getContext('2d');const kamRO=new ResizeObserver(()=>{const w=kc.clientWidth*Math.min(2,devicePixelRatio||1);kc.width=w;kc.height=w*9/16});kamRO.observe(kc);
function kamera(L,t){const k=kc.width/640;kg.setTransform(k,0,0,k,0,0);const f=1-L.n/S.length*.75;
 if(L.ph=='vor')KAM.werkstatt(kg,t,{pakete:zahl(2.04e9*Math.max(.04,1-(DAUER[0]-L.r)/60/420)+t*37%99999)});else if(L.ph=='nach')KAM.urlaub(kg,t);else if(L.da&&(!tempo||L.anteil<2&&L.n%4==0))KAM.dach(kg,t,{fuell:f});else KAM.flug(kg,t,{fuell:f,warm:L.y>700&&L.y<1010});
 kg.setTransform(k,0,0,k,0,0);re(kg,14,14,190,30,'#1e0a0ecc',15);ci(kg,32,29,6,Math.sin(t*4)>0?'#ff3b30':'#8f1420');kg.fillStyle='#fff5e1';kg.textAlign='left';kg.font='700 17px Figtree,sans-serif';kg.fillText(L.ph=='vor'?'Werkstattkamera':L.ph=='nach'?'Urlaubskamera':'Schlittenkamera',45,35)}

// ---------- Merken
const gefunden=new Set();
const merke=()=>{try{localStorage.setItem('weihnachtsmann',JSON.stringify({meins,gefunden:[...gefunden]}))}catch{}};
function start(d){let m={};try{m=JSON.parse(localStorage.getItem('weihnachtsmann'))||{}}catch{}m={...m,...d};for(const s of m.gefunden||[])if(SUCHE.some(q=>q[0]==s))gefunden.add(s);
 const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;meins=proLand[m.meins]?m.meins:S.find(s=>s.tz==tz)?.cc||'DE';$('land').value=meins;if(typeof m.name=='string')$('bravName').value=m.name;album();anzeige();requestAnimationFrame(bild)}

// ---------- Hauptschleife
let zt=5,vorher=performance.now(),letzteAnzeige=0,letzterStopp=-1,letzterStall=0;
function bild(n){requestAnimationFrame(bild);const dt=Math.min(.1,(n-vorher)/1000);if(ruhig&&n-letzteAnzeige<120&&!ziel&&!fingers.size&&!feuerwerk.length&&!tempo)return;vorher=n;zt+=ruhig?(feuerwerk.length?dt:0):dt;
 if(vorschau!=null&&tempo){vorschau+=dt*1000*tempo;if(rel(vorschau)>DAUER[1]+20)tempo=0}
 const T=jetzt();
 if(ziel){const f=Math.min(1,(n-ziel.t0)/ziel.ms),e=f<.5?4*f**3:1-((-2*f+2)**3)/2,a=ziel.a;V.x=a.x+(ziel.x-a.x)*e;V.y=a.y+(ziel.y-a.y)*e;V.s=a.s*(ziel.s/a.s)**e;const s=V.s;klemme(V);V.s=s;if(f==1)ziel=null}
 else if(folgen){const L=lage(T);let dx=L.x-V.x;dx-=Math.round(dx/B)*B;const q=Math.min(1,dt*3);V.x+=dx*q;V.y+=(L.y-V.y)*q;klemme(V)}
 if(vw>1){const L=malen(T,zt);kamera(L,zt);
  if(L.ph=='flug'&&L.da&&L.n!=letzterStopp){if(letzterStopp>=0&&(!tempo||L.n%9==0))funk(`Gelandet in ${L.da.ort}, ${NAME[L.da.cc]}!`);letzterStopp=L.n}}
 if(n-letzterStall>45){letzterStall=n;stallMalen(zt)}
 if(blase){if(n>blase.bis){blase=null;$('blase').hidden=true}else{const b=$('blase'),[x,y]=sx(blase.x,blase.y),w=b.offsetWidth,h=b.offsetHeight;b.style.transform=`translate(${Math.min(vw-w-8,Math.max(8,x-w/2))}px,${Math.min(vh-h-8,Math.max(26,y-h-8))}px)`}}
 if(n-letzteAnzeige>(tempo?120:400)){letzteAnzeige=n;anzeige()}}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({meins,gefunden:[...gefunden],name:$('bravName').value}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
