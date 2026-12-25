// Alle Zeichnungen. g = Canvas-Kontext, t = Sekunden. Ursprung jeder Figur: Bodenmitte.
const TAU=Math.PI*2,_p={};
const pf=(g,d,f,s,w=1)=>{const p=_p[d]||(_p[d]=new Path2D(d));if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(p)}};
const el=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const ci=(g,x,y,r,f)=>el(g,x,y,r,r,f);
const re=(g,x,y,w,h,f,r=0)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const li=(g,a,s,w)=>{g.strokeStyle=s;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();a.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()};
const bei=(g,x,y,s,fn,sx=s)=>{g.save();g.translate(x,y);g.scale(sx,s);fn();g.restore()};
const zuf=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const F={rot:'#c8242f',drot:'#8f1420',creme:'#fff5e1',gold:'#ffcb52',haut:'#f6c49c',braun:'#8a5430',dbraun:'#5c3520',schnee:'#f7fbfa',schatten:'#b9d5d8',gruen:'#1f7a52',dgruen:'#14573b'};
const BUNT=['#c8242f','#1f7a52','#ffcb52','#3f86b8','#e86f8d','#f28c38'];

function geschenk(g,x,y,s,i){const f=BUNT[i%6],b=BUNT[(i+2)%6];re(g,x-s/2,y-s,s,s,f,s*.08);re(g,x+s*.2,y-s,s*.3,s,'#0002');re(g,x-s*.1,y-s,s*.2,s,b);re(g,x-s/2,y-s*.62,s,s*.18,b);el(g,x-s*.17,y-s*1.08,s*.18,s*.1,b,.5);el(g,x+s*.17,y-s*1.08,s*.18,s*.1,b,-.5)}
function tanne(g,s=1,t=0,licht){g.save();g.scale(s,s);el(g,2,0,11,3,'#3d6b7740');re(g,-2,-6,4,6,F.dbraun);
 for(const [y,w] of [[-4,13],[-13,10],[-22,7]]){pf(g,`M0 ${y-14}L${w} ${y}Q0 ${y+4} ${-w} ${y}z`,F.gruen);pf(g,`M0 ${y-14}L${w} ${y}Q${w/2} ${y+3} ${w*.2} ${y+2}z`,F.dgruen);pf(g,`M0 ${y-14}L${w*.45} ${y-7.5}Q1 ${y-5} ${-w*.5} ${y-7}z`,F.schnee)}
 if(licht){for(let i=0;i<14;i++){const y=-5-i*2.1,w=(1-i/15)*10;ci(g,Math.sin(i*2.3)*w,y,1.2,Math.sin(t*3+i*1.7)>-.2?BUNT[i%6]:'#0b3a2a')}stern(g,0,-37,4.5,F.gold)}g.restore()}
function stern(g,x,y,r,f){g.fillStyle=f;g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()}
function palme(g,s,t,i){g.save();g.scale(s,s);el(g,2,0,8,2,'#3d6b7740');pf(g,'M-1 0Q0 -12 3 -20L5 -19Q3 -10 3 0z',F.braun);const w=Math.sin(t+i)*.08;for(const a of [-2.7,-2.1,-1.2,-.4,.2]){g.save();g.translate(4,-20);g.rotate(a+w);pf(g,'M0 0Q8 -5 15 2Q7 0 0 2z',F.gruen);g.restore()}ci(g,3,-18,1.3,BUNT[i%6]);ci(g,6,-17,1.3,BUNT[(i+1)%6]);g.restore()}
function berg(g,s){g.save();g.scale(s,s);pf(g,'M-16 0L-3 -20L3 -14L7 -18L18 0z','#87a9b1');pf(g,'M7 -18L18 0H5L3 -14z','#678c97');pf(g,'M-3 -20L3 -14L1 -10L-2 -12L-5 -9L-8 -12z',F.schnee);g.restore()}

function rentier(g,t,{lauf=0,rot=0,fell='#9a6239',kopf=0,mampf=0}={}){ // ca. 44 x 46, schaut nach rechts
 const bein=(x,ph,f)=>{const a=lauf?Math.sin(t*11+ph)*.75:0,b=lauf?Math.max(0,Math.sin(t*11+ph+1.2))*1.1:0;const kx=x+Math.sin(a)*8,ky=-16+Math.cos(a)*8;const fx=kx+Math.sin(a-b)*8,fy=ky+Math.cos(a-b)*8;li(g,[[x,-17],[kx,ky],[fx,fy]],f,2.6);ci(g,fx,fy,1.7,F.dbraun)};
 bein(-9,2,'#6d4226');bein(8,.6,'#6d4226');
 pf(g,'M-14 -24Q-18 -26 -18 -21Q-15 -20 -13 -21z',F.creme);
 el(g,0,-21,14,7.5,fell);el(g,0,-17.5,10,3.5,'#c89766');
 bein(-7,0,fell);bein(10,3.6,fell);
 g.save();g.translate(11,-24);g.rotate(kopf+(mampf?.9+Math.sin(t*5)*.06:0));
 pf(g,'M-5 4Q0 -8 3 -14L10 -11Q7 -2 4 6z',fell);
 li(g,[[4,-16],[1,-24],[-4,-29]],F.dbraun,1.7);li(g,[[1,-24],[4,-30]],F.dbraun,1.5);li(g,[[1.5,-21],[-3.5,-22]],F.dbraun,1.3);
 li(g,[[7,-16],[8,-24],[5,-30]],F.dbraun,1.7);li(g,[[8,-23],[13,-28]],F.dbraun,1.5);
 el(g,8,-13,7,4.6,fell,.25);el(g,1,-16,4,1.7,fell,.5);el(g,13,-11,3.4,3,'#c89766',.2);ci(g,8,-14.5,1.1,'#26120c');
 if(rot){ci(g,16,-12,5+Math.sin(t*6),'#ff3b3040');ci(g,16,-12,2.4,'#ff3b30');ci(g,15.4,-12.8,.7,'#fff')}else ci(g,16,-12,1.6,'#26120c');
 pf(g,'M-3 3L5 6L4 9L-4 6z',F.rot);ci(g,2,9,1.8,F.gold);g.restore()}
function santaKopf(g,t){ // Mittelpunkt Gesicht, Radius ca. 7
 ci(g,0,0,6.5,F.haut);pf(g,'M-7 -1Q-8 10 0 12Q8 10 7 -1Q4 3 0 2Q-4 3 -7 -1z','#fff');ci(g,0,1.4,1.7,'#e98f78');ci(g,-2.5,-1.4,.9,'#26120c');ci(g,2.8,-1.4,.9,'#26120c');
 pf(g,'M-3.6 3.4Q0 5.4 3.8 3.4Q0 7 -3.6 3.4z','#a5182a');pf(g,'M-7 -4Q-5 -15 3 -15Q-5 -11 -11 -3Q-10 -1 -7 -3Q2 -5 7 -4Q6 -13 1 -15z',F.rot);re(g,-7.8,-6,15.6,3.6,'#fff',1.8);ci(g,-11,-2,2.4,'#fff')}
function santa(g,t,{geht=0,sack=0}={}){ // ca. 24 x 44 stehend
 const a=geht?Math.sin(t*7)*4:0;g.save();if(geht)g.translate(0,-Math.abs(Math.sin(t*7))*1.3);
 if(sack){pf(g,'M-9 -8Q-24 -8 -21 -22Q-17 -31 -7 -27z',F.braun);geschenk(g,-15,-25,6,2)}
 re(g,-7+a/2,-7,5.6,7,'#26120c',2);re(g,1.6-a/2,-7,5.6,7,'#26120c',2);
 pf(g,'M-10 -5Q-13 -26 0 -27Q13 -26 10 -5z',F.rot);pf(g,'M4 -26Q13 -24 10 -5H4z',F.drot);re(g,-10.5,-8,21,4,'#fff',2);re(g,-10.6,-15,21.2,3.2,'#26120c');re(g,-2.4,-15.8,4.8,4.8,F.gold,1);
 li(g,[[-9,-22],[-13,-15+a*.6]],F.rot,5);li(g,[[9,-22],[13,-15-a*.6]],F.rot,5);ci(g,-13,-13+a*.6,2.7,'#fff');ci(g,13,-13-a*.6,2.7,'#fff');
 bei(g,0,-32,1,()=>santaKopf(g,t));g.restore()}
function schlitten(g,t,fuell=1,mitSanta=1){ // ca. 60 x 45, faehrt nach rechts
 li(g,[[-26,0],[22,0],[29,-4],[30,-9]],F.gold,2.4);li(g,[[-16,0],[-15,-8]],F.gold,2);li(g,[[12,0],[11,-8]],F.gold,2);
 if(fuell>0){pf(g,'M-28 -20Q-34 -42 -16 -46Q0 -44 -3 -20z',F.braun);const n=Math.round(fuell*7);for(let i=0;i<n;i++)geschenk(g,-26+(i%4)*6.6+(i>3?3:0),(i>3?-44:-36)+(i%2)*2,8,i)}
 if(mitSanta)bei(g,7,-10,.92,()=>santa(g,t));
 pf(g,'M-31 -27Q-24 -26 -22 -19Q0 -14 13 -16Q22 -18 21 -27Q29 -28 26 -16Q22 -5 8 -5H-18Q-31 -6 -31 -27z',F.rot);pf(g,'M-28 -13Q-24 -5 -18 -5H8Q22 -5 26 -16Q14 -8 0 -9Q-18 -9 -28 -13z',F.drot);pf(g,'M-29 -25Q-23 -17 -8 -14Q12 -13 21 -18',0,F.gold,1.8)}
function gespann(g,t,n=3,lauf=1,fuell=1,mitSanta=1){ // Schlitten mit Rentieren
 const w=i=>Math.sin(t*5+i)*1.5*lauf;li(g,[[24,-16],[60,-22+w(1)],[60+(n-1)*36,-22+w(n)]],F.gold,1.2);
 bei(g,0,w(0),1,()=>schlitten(g,t,fuell,mitSanta));for(let i=0;i<n;i++)bei(g,56+i*36,w(i+1),.88,()=>rentier(g,t+i*.4,{lauf,rot:i==n-1,fell:i%2?'#a56a3d':'#8e5833'}))}
function elf(g,t,i=0,{geht=1,traegt=0,hammer=0}={}){ // ca. 12 x 24
 const f=[F.gruen,'#c8242f','#3f86b8','#f28c38'][i%4],a=geht?Math.sin(t*9+i):0;g.save();g.translate(0,-Math.abs(a)*1.2);
 li(g,[[-1.6,-6],[-1.8+a*2,-.8],[a*2+.4,-.8]],F.dbraun,1.8);li(g,[[1.6,-6],[1.8-a*2,-.8],[4-a*2,-.8]],F.dbraun,1.8);
 pf(g,'M-3.6 -5Q-4 -13 0 -13Q4 -13 3.6 -5z',f);re(g,-3.7,-8.4,7.4,1.3,F.dbraun);
 if(traegt){li(g,[[-3,-11],[-3,-19]],f,1.7);li(g,[[3,-11],[3,-19]],f,1.7)}else if(hammer){const h=Math.sin(t*10+i)*.7;li(g,[[3,-11],[7,-12-h*4]],f,1.7);li(g,[[7,-12-h*4],[9,-17-h*5]],F.braun,1);re(g,6.6,-20-h*5,5,2.6,'#6f8790',.6)}else{li(g,[[-3,-11],[-5,-8+a]],f,1.7);li(g,[[3,-11],[5,-8-a]],f,1.7)}
 ci(g,0,-15.5,3.4,F.haut);pf(g,'M-3 -16L-6 -17.5L-3 -14.6z',F.haut);pf(g,'M3 -16L6 -17.5L3 -14.6z',F.haut);ci(g,-1,-15.6,.5,'#26120c');ci(g,1.3,-15.6,.5,'#26120c');
 pf(g,'M-3.8 -17Q0 -18.6 3.8 -17Q2 -23 -4 -24.5Q-1.6 -21 -3.8 -17z',f);ci(g,-4,-24.5,1,F.gold);if(traegt)geschenk(g,0,-19,9,traegt);g.restore()}
function haus(g,b,h,wand,dach,t,o={}){const y=-h;el(g,4,0,b*.62,5,'#3d6b7738');re(g,-b/2,y,b,h,wand);re(g,b*.28,y,b*.22,h,'#0002');
 const r=h*.75;if(o.kamin){re(g,b*.2,y-r*.95,b*.1,r*.7,F.drot);rauch(g,b*.25,y-r*.95,t,b*.07)}
 pf(g,`M${-b*.6} ${y+3}L0 ${y-r}L${b*.6} ${y+3}z`,dach);pf(g,`M${-b*.6} ${y+3}L0 ${y-r}L${b*.6} ${y+3}Q${b*.5} ${y+5} ${b*.42} ${y-2}Q${b*.3} ${y-1} ${b*.27} ${y-r*.32}Q${b*.1} ${y-r*.3} 0 ${y-r*.55}Q${-b*.1} ${y-r*.3} ${-b*.27} ${y-r*.32}Q${-b*.3} ${y-1} ${-b*.42} ${y-2}Q${-b*.5} ${y+5} ${-b*.6} ${y+3}z`,F.schnee);
 const n=o.fenster??2;for(let i=0;i<n;i++){const x=-b/2+b*(i+.5)/n;if(n%2&&i==(n>>1)&&!o.ohneTuer)continue;const an=zuf(i+b+Math.floor(t/3+i*.4))>.12;re(g,x-4.5,y+h*.24,9,10,F.creme,1);re(g,x-3.6,y+h*.24+.9,7.2,8.2,an?F.gold:'#b8743a');re(g,x-.4,y+h*.24+.9,.8,8.2,F.creme)}
 if(!o.ohneTuer){re(g,-5,-16,10,16,F.dbraun,[5,5,0,0]);ci(g,0,-11,2.6,F.gruen);ci(g,0,-11,1.3,F.dbraun);ci(g,3,-6,.8,F.gold)}
 for(let i=0;i<=b/7;i++)ci(g,-b/2+i*7,y+5+(i%2)*1.2,1.1,Math.sin(t*4+i*2)>-.3?BUNT[i%6]:'#5c3520');
 if(o.schild){g.font='800 8px Grandstander,sans-serif';const w=g.measureText(o.schild).width+8;re(g,-w/2,y-r*.42,w,11,F.creme,2);g.fillStyle=F.tinte||'#3a1016';g.textAlign='center';g.fillText(o.schild,0,y-r*.42+8.6)}}
function rauch(g,x,y,t,r){for(let i=0;i<4;i++){const f=(t*.25+i/4)%1;g.globalAlpha=(1-f)*.75;ci(g,x+Math.sin(f*5+i)*r*1.2,y-f*r*7,r*(.6+f*1.3),'#e8f1ef')}g.globalAlpha=1}
function schneemann(g,t){el(g,2,0,11,3,'#3d6b7738');ci(g,0,-8,9,'#fff');ci(g,0,-21,6.5,'#fff');ci(g,0,-31,4.8,'#fff');pf(g,'M0 -31L8 -29.5L0 -28.8z','#f28c38');ci(g,-1.6,-32.4,.8,'#26120c');ci(g,2,-32.4,.8,'#26120c');re(g,-5,-37,10,2,'#26120c');re(g,-3.4,-43,6.8,7,'#26120c');re(g,-5,-28,10,2.6,F.rot,1);li(g,[[6,-22],[13,-27-Math.sin(t*4)*3]],F.dbraun,1.3);li(g,[[-6,-22],[-12,-19]],F.dbraun,1.3)}

// ---- Die Zentrale am Nordpol, Mittelpunkt der Eisinsel
function zentrale(g,t,s){
 el(g,0,20,276,96,'#0a37424d');el(g,0,8,272,96,'#8fc0c8');el(g,0,0,272,94,F.schnee);el(g,40,14,200,64,'#e3f0ef');
 for(let i=0;i<9;i++){const a=i*.7+.2;el(g,Math.cos(a)*305,Math.sin(a)*112+Math.sin(t+i)*1.5,14+i%3*5,5,'#cfe6e8')}
 for(let i=0;i<21;i++){const x=-205+i*20.5;if(Math.abs(x+22)<70)continue;bei(g,x,-44-Math.sqrt(Math.max(0,1-(x/262)**2))*24+(i%3)*6,.9+zuf(i)*.5,()=>tanne(g))}
 pf(g,'M-60 -10Q-10 24 70 40Q130 56 190 40',0,'#cfe3e4',11);pf(g,'M-175 22Q-90 40 -10 14',0,'#cfe3e4',9);
 for(let i=0;i<12;i++)ci(g,70+i*14,62+Math.sin(i*.5)*3,1.6,(Math.floor(t*6)-i)%12?'#c98':'#ff5040');
 bei(g,96,-26,1,()=>haus(g,50,28,'#d98b4f',F.rot,t,{kamin:1,fenster:3,schild:'SANTA'}));
 bei(g,-22,-14,1,()=>{haus(g,122,40,F.rot,F.drot,t,{kamin:1,fenster:7,schild:'WERKSTATT'});for(const [x,y,r,d] of [[-40,-52,8,1],[-29,-58,5,-1.6]]){g.save();g.translate(x,y);g.rotate(t*d);for(let i=0;i<8;i++){g.rotate(TAU/8);re(g,-1.3,-r-2,2.6,4,F.gold)}ci(g,0,0,r,F.gold);ci(g,0,0,r*.45,F.drot);g.restore()}});
 bei(g,-168,8,1,()=>{haus(g,54,30,'#3f86b8','#2c6188',t,{fenster:3,schild:'POST'});for(let i=0;i<9;i++)bei(g,34+(i%4)*5-(i>5?-3:0),-(i/4|0)*4,1,()=>{re(g,-4,-5,8,5,F.creme,.5);pf(g,'M-4 -5L0 -2L4 -5',0,'#c8242f',.7)})});
 bei(g,176,2,1,()=>haus(g,70,30,F.braun,F.dbraun,t,{fenster:3,schild:'STALL'}));
 bei(g,-112,-14,.8,()=>{pf(g,'M-17 0Q-17 -20 0 -20Q17 -20 17 0z','#fff');pf(g,'M4 -20Q17 -17 17 0H8z',F.schatten);pf(g,'M-6 0Q-6 -10 0 -10Q6 -10 6 0z','#26505a');rauch(g,0,-20,t,3)});
 // Nordpol-Stange
 bei(g,30,30,1,()=>{el(g,0,0,9,3,'#3d6b7738');for(let i=0;i<8;i++){re(g,-2.6,-6*(i+1),5.2,6,i%2?F.rot:'#fff')}ci(g,0,-52,5,F.gold);ci(g,-1.6,-53.6,1.5,'#fff')});
 bei(g,-70,48,1.75,()=>tanne(g,1,t,1));
 // Eisbahn
 el(g,-158,48,48,16,'#8fcbd6');el(g,-158,47,45,14,'#b8e2e8');
 for(let i=0;i<4;i++){const a=t*.7+i*TAU/4+Math.sin(i);bei(g,-158+Math.cos(a)*34,49+Math.sin(a)*9,.85,()=>elf(g,t*.3,i,{geht:1}),.85*(Math.sin(a)>0?-1:1))}
 bei(g,222,44,.9,()=>schneemann(g,t));
 for(let i=0;i<3;i++)bei(g,150+i*30,24+(i%2)*9,.62,()=>s.weg?0:rentier(g,t+i*2,{mampf:(t*.15+i*.4)%1<.6?1:0}));
 if(!s.weg)bei(g,102,64,.72,()=>gespann(g,t*.2,2,0,s.fuell,0));
 // Elfen: hin mit Geschenk, zurück ohne
 for(let i=0;i<11;i++){const f=(t*.045+i/11)%1,hin=f<.5,q=hin?f*2:2-f*2,x=-20+q*108,y=-6+Math.sin(q*1.57)*62+(i%3-1)*5;bei(g,x,y,.82,()=>elf(g,t,i,{traegt:hin?i+1:0}),hin?.82:-.82)}
 for(let i=0;i<5;i++){const f=(t*.05+i/5)%1,hin=f<.5,q=hin?f*2:2-f*2;bei(g,-140+q*92,18+Math.sin(q*3)*9,.82,()=>elf(g,t,i+2,{traegt:0}),hin?.82:-.82)}
 for(let i=0;i<3;i++)bei(g,-62+i*17,2,.8,()=>elf(g,t,i,{geht:0,hammer:1}));
 { // Schneeballschlacht
  bei(g,-20,70,.8,()=>elf(g,t,1,{geht:0}));bei(g,38,74,.8,()=>elf(g,t,3,{geht:0}),-.8);const f=(t*.8)%1,r=Math.floor(t*.8)%2;ci(g,-16+(r?1-f:f)*50,60-Math.sin(f*Math.PI)*18,2,'#fff');if(f<.15)ci(g,r?-20:38,62,5*f*7,'#ffffffaa')}
}

// ---- Suchspiel: [Schlüssel, Name, Welt-x, Welt-y, Spruch, Zeichnung]
const SUCHE=[
['pinguin','Pinguin-Chor',1180,1262,'Stille Nacht, eisige Nacht … und jetzt alle Flossen hoch!',(g,t)=>{for(let i=-1;i<2;i++)bei(g,i*13,Math.abs(i)*2,1,()=>{const w=Math.sin(t*3+i)*.08;g.rotate(w);el(g,0,-10,6.5,10,'#1d2f3a');el(g,1,-8.5,4.4,7.6,'#fff');ci(g,0,-20,4.8,'#1d2f3a');ci(g,1.6,-20.6,.9,'#fff');const m=Math.max(0,Math.sin(t*5+i));pf(g,'M3 -20L9 -19L3 -17.6z','#f28c38');el(g,5,-17.6,2,m*1.4,'#a5182a');re(g,-4,-16,8.6,2.4,BUNT[i+1]);el(g,-2,0,3,1.3,'#f28c38');el(g,3,0,3,1.3,'#f28c38')})}],
['kaenguru','Känguru Kurt',1745,1060,'Im Beutel ist noch Platz für ein Päckchen!',(g,t)=>{g.translate(0,-Math.abs(Math.sin(t*3))*8);pf(g,'M-5 -8Q-15 -2 -22 -2',0,'#b8733f',3.4);el(g,0,-12,7,10,'#c98549',.3);el(g,3,-10,4,5,'#e5b27f');geschenk(g,4,-9,6,1);li(g,[[-2,-5],[-4,-1],[6,0]],'#b8733f',3);ci(g,7,-25,4.3,'#c98549');el(g,11,-24,3,2,'#e5b27f');el(g,4,-31,1.6,4,'#c98549',-.3);ci(g,8,-26,.8,'#26120c');pf(g,'M4 -28Q8 -31 11 -28L4 -37z',F.rot);ci(g,4,-37,1.6,'#fff')}],
['yeti','Yeti Yolanda',1478,722,'Psst! Ich stricke seit 300 Jahren an diesem Schal.',(g,t)=>{el(g,-5,-3,5,3.6,'#cfe3e6');el(g,5,-3,5,3.6,'#cfe3e6');el(g,0,-15,11,13,'#eef7f7');ci(g,0,-28,8,'#eef7f7');el(g,0,-27,5.6,5,'#8fb9c6');ci(g,-2,-28,1,'#26120c');ci(g,2.4,-28,1,'#26120c');li(g,[[-2,-25],[0,-24],[2.4,-25]],'#26120c',.9);li(g,[[9,-20],[15,-28-Math.sin(t*4)*4]],'#eef7f7',5);li(g,[[-9,-20],[-13,-11]],'#eef7f7',5);for(let i=0;i<6;i++)re(g,-9+i*3,-22,3,4,i%2?F.rot:F.gold);for(let i=0;i<4;i++)re(g,5,-18+i*4,4,4,i%2?F.gold:F.rot)}],
['nessie','Nessie',935,535,'Nicht weitersagen. Ich bin offiziell gar nicht da.',(g,t)=>{const y=Math.sin(t)*2;g.save();g.beginPath();g.rect(-40,-50,80,50);g.clip();g.translate(0,y+3);el(g,-20,0,6,6,'#2f8a72');el(g,-7,0,8,10,'#2f8a72');pf(g,'M4 4Q4 -14 9 -22Q14 -30 22 -24L21 -20Q14 -22 13 -12Q14 0 15 4z','#2f8a72');ci(g,16,-24,1,'#fff');ci(g,16.4,-24,.6,'#000');pf(g,'M9 -25Q13 -30 17 -28L10 -36z',F.rot);ci(g,10,-36,1.7,'#fff');g.restore();li(g,[[-28,0],[20,0]],'#cfe9ea',1.4)}],
['eisbaer','Eisbär Björn',772,332,'Hab ich hier irgendwo meine Fäustlinge verloren?',(g,t)=>{for(const x of [-9,-3,6,11])re(g,x-2.6,-8,5.4,8,'#dcebeb',2);el(g,0,-13,15,8.5,'#fdfefe');el(g,16,-17+Math.sin(t*2),6,5,'#fdfefe');el(g,21,-15.6+Math.sin(t*2),3.4,2.6,'#e6f0ef');ci(g,23.5,-16.4+Math.sin(t*2),1.2,'#26120c');ci(g,17.5,-19+Math.sin(t*2),.9,'#26120c');ci(g,13,-22+Math.sin(t*2),2,'#fdfefe');re(g,9,-17,3.6,10,'#3f86b8',1.5)}],
['wal','Wal Walburga',905,1065,'Fröhliche Wal-nachten!',(g,t)=>{const y=Math.sin(t*.8)*2;g.translate(0,y);pf(g,'M-24 -4Q-30 -14 -36 -15Q-29 -17 -25 -13Q-22 -18 -17 -18Q-20 -11 -19 -6z','#2e6f92');pf(g,'M-22 -5Q-8 -20 10 -19Q26 -18 26 -5Q24 3 8 3Q-10 4 -22 -5z','#3f86b8');pf(g,'M26 -5Q24 3 8 3Q2 3 -4 2Q12 -1 26 -5z','#dcebeb');ci(g,18,-8,1.1,'#26120c');const f=(t*.6)%1;for(let i=0;i<5;i++)ci(g,8+(i-2)*3*f*1.6,-20-Math.sin(f*2.6)*12+Math.abs(i-2)*2,1.4*(1-f*.5),'#e2f4f5');pf(g,'M11 -18Q16 -20 20 -16L14 -27z',F.rot);ci(g,14,-27,1.8,'#fff')}],
['kamel','Kamel Karim',1118,806,'Lichterkette statt Sattel. Steht mir, oder?',(g,t)=>{for(const x of [-9,-5,6,10])li(g,[[x,-14],[x+.5,0]],'#c08a4a',2.6);el(g,0,-17,14,6.5,'#d9a45f');el(g,-5,-24,5,6,'#d9a45f');el(g,6,-24,5,6,'#d9a45f');pf(g,'M10 -18Q17 -14 17 -30L21 -30Q22 -10 11 -13z','#d9a45f');el(g,21,-31,5,2.8,'#d9a45f',.15);ci(g,20,-32,.8,'#26120c');for(let i=0;i<9;i++)ci(g,-12+i*3.2,-21+Math.sin(i*1.2)*3,1.4,Math.sin(t*4+i)>-.2?BUNT[i%6]:'#7a4a20')}],
['panda','Panda Pim',1590,705,'Bambus ist auch nur eine sehr schlanke Tanne.',(g,t)=>{el(g,-6,-3,4.4,3.4,'#222b30');el(g,7,-3,4.4,3.4,'#222b30');el(g,0,-10,9,9,'#fff');ci(g,-6.4,-27,3,'#222b30');ci(g,6.4,-27,3,'#222b30');ci(g,0,-21,8,'#fff');el(g,-3,-21,2,2.6,'#222b30',.4);el(g,3.4,-21,2,2.6,'#222b30',-.4);ci(g,-3,-21,.7,'#fff');ci(g,3.4,-21,.7,'#fff');ci(g,0,-17.6,1.1,'#222b30');li(g,[[-7,-12],[3,-13+Math.sin(t*4)]],'#222b30',4);li(g,[[4,-4],[9,-20+Math.sin(t*4)]],F.gruen,2);el(g,11,-21,4,1.5,F.gruen,-.4);el(g,6,-23,4,1.5,F.gruen,.6)}],
['pirat','Käpt’n Glühbart',742,800,'Arrr! Wir kapern heute nur Plätzchen.',(g,t)=>{g.rotate(Math.sin(t*1.3)*.06);li(g,[[0,-6],[0,-38]],F.dbraun,2);li(g,[[-11,-6],[-11,-28]],F.dbraun,1.6);pf(g,'M1 -35Q15 -28 13 -13Q6 -15 1 -12z',F.creme);pf(g,'M-10 -27Q0 -21 -2 -11Q-6 -13 -10 -11z',F.creme);re(g,2,-26,11,3,F.rot);re(g,-9,-20,7.6,2.4,F.rot);pf(g,'M0 -44H9L7 -41L9 -38H0z','#222b30');pf(g,'M-20 -12Q-19 0 -10 2H12Q20 0 23 -11Q6 -5 -20 -12z',F.braun);for(let i=0;i<4;i++)ci(g,-9+i*7,-4,1.3,Math.sin(t*4+i)>-.2?BUNT[i]:F.gold);li(g,[[-24,3],[-10,2],[0,4],[12,2],[25,3]],'#cfe9ea',1.5)}],
['ufo','UFO Zorp',282,900,'Wir kommen in Frieden. Und wegen der Lebkuchen.',(g,t)=>{g.translate(Math.sin(t*.7)*8,Math.sin(t*1.4)*3);pf(g,'M-7 -14L-15 6H15L7 -14z','#ffe99a40');ci(g,0,-20,8,'#a7e0e4');ci(g,0,-19,3.6,'#7cc46a');ci(g,-1.4,-20,1,'#000');ci(g,1.5,-20,1,'#000');pf(g,'M-3.4 -22Q0 -24 3.4 -22L-1 -29z',F.rot);el(g,0,-14,18,5.5,'#8fa6b2');el(g,0,-15.4,18,3.6,'#c7d6dc');for(let i=0;i<6;i++)ci(g,-13+i*5.2,-13,1.3,(Math.floor(t*5)+i)%3?F.gold:F.rot)}],
['faultier','Faultier Flora',662,930,'Ich … packe … gerade … das … Geschenk … von … 2019 … aus.',(g,t)=>{li(g,[[-22,-32],[22,-34]],F.dbraun,3.4);el(g,-19,-34,6,2.6,F.gruen,.4);el(g,19,-37,6,2.6,F.gruen,-.4);g.translate(0,-33);g.rotate(Math.sin(t*.5)*.05);li(g,[[-9,0],[-8,14]],'#8d7a5e',4);li(g,[[9,0],[8,14]],'#8d7a5e',4);el(g,0,17,12,7,'#a8937a');ci(g,-11,12,6.6,'#a8937a');el(g,-11.6,12,4.8,4.4,'#e9d8bb');li(g,[[-15,11.4],[-12.8,12]],'#5b4a38',1.7);li(g,[[-10.6,12],[-8.4,11.4]],'#5b4a38',1.7);ci(g,-11.6,13.6,.9,'#26120c');li(g,[[-13.4,15],[-11.6,15.8],[-9.6,15]],'#5b4a38',.8);pf(g,'M-17 8Q-12 3 -6 7L-15 -2z',F.rot);ci(g,-15,-2,1.6,'#fff')}],
['post','Flaschenpost',1420,1040,'„Lieber Weihnachtsmann, bitte ein Boot. Dringend. Dein Robinson“',(g,t)=>{g.translate(0,Math.sin(t*1.5)*2);g.rotate(-.35+Math.sin(t*1.2)*.12);re(g,-13,-12,20,10,'#7cc0a3cc',4);re(g,6,-9.4,8,4.6,'#7cc0a3cc',1);re(g,13,-9.6,3.4,5,F.braun,1);re(g,-10,-10,13,6,F.creme,1);re(g,-4.6,-10,2,6,F.rot);re(g,-10,-10.6,14,1.4,'#fff8',1);g.rotate(.35);li(g,[[-18,1],[-6,0],[4,2],[16,0]],'#cfe9ea',1.5)}]
];

// ---- Schlittenkamera, Zeichenfläche 640 x 360
const KAM={
 werkstatt(g,t,v){re(g,0,0,640,360,'#7a4428');for(let i=0;i<9;i++)re(g,i*74,0,3,250,'#683821');re(g,0,250,640,110,'#5c3520');
  for(const x of [70,430]){re(g,x,38,130,96,F.creme,8);re(g,x+8,46,114,80,'#0f3f5c');for(let i=0;i<9;i++)ci(g,x+12+((zuf(i+x)*106+t*6)%106),50+(zuf(i)*72+t*22*(.6+zuf(i)))%72,2,'#fff');re(g,x+62,46,6,80,F.creme);re(g,x+8,82,114,6,F.creme)}
  re(g,238,24,160,66,F.creme,8);g.fillStyle='#a5182a';g.textAlign='center';g.font='800 18px Grandstander,sans-serif';g.fillText('Verpackt',318,48);g.font='800 23px Grandstander,sans-serif';g.fillText(v.pakete,318,78);
  for(let i=0;i<22;i++){const x=i*31,y=6+Math.sin(i*1.05)*8;ci(g,x,y,6,Math.sin(t*3+i*2)>-.3?BUNT[i%6]:'#4a2716')}
  for(let i=0;i<4;i++)bei(g,95+i*145,236,4.1,()=>elf(g,t+i*.3,i,{geht:0,hammer:i!=2}));
  const m=(t*46)%116;re(g,0,268,640,26,'#2b3f47');for(let i=0;i<14;i++){g.save();g.translate(24+i*48,281);g.rotate(t*3);ci(g,0,0,10,'#8fa6b2');re(g,-8,-1.4,16,2.8,'#4d656f');g.restore()}
  for(let i=-1;i<6;i++){const x=i*116+m,n=i-Math.floor(t*46/116)+6000;x>300?geschenk(g,x,268,46+(n%3)*8,n):re(g,x-24,220,48,48,'#c79a63',3)}
  re(g,262,160,76,110,F.rot,10);re(g,272,212,56,58,'#26120c',6);g.save();g.translate(300,186);g.rotate(t*2);for(let i=0;i<8;i++){g.rotate(TAU/8);re(g,-4,-20,8,9,F.gold)}ci(g,0,0,14,F.gold);g.restore();rauch(g,300,160,t*2,8);
  for(let i=0;i<3;i++){const x=((t*52+i*260)%800)-80;bei(g,x,356,3,()=>elf(g,t,i+1,{traegt:i+2}))}},
 himmel(g,t,d){const v=g.createLinearGradient(0,0,0,360);v.addColorStop(0,'#08283f');v.addColorStop(1,d?'#a8536a':'#2b7a8c');g.fillStyle=v;g.fillRect(0,0,640,360);for(let i=0;i<50;i++){g.globalAlpha=.4+.6*Math.abs(Math.sin(t+i));ci(g,zuf(i)*640,zuf(i+90)*210,1+zuf(i+7),'#fff')}g.globalAlpha=1;ci(g,530,74,36,'#fff3cf');ci(g,520,66,6,'#f0dfae');ci(g,540,86,9,'#f0dfae')},
 flug(g,t,v){KAM.himmel(g,t);for(const [sp,y,f,k] of [[14,250,'#1b5b6e',0],[30,285,'#174e60',9]]){g.fillStyle=f;g.beginPath();g.moveTo(0,360);for(let x=0;x<=640;x+=16)g.lineTo(x,y+Math.sin((x+t*sp)*.012+k)*26+Math.sin((x+t*sp)*.03)*9);g.lineTo(640,360);g.fill()}
  const w=132,sp=95,o=Math.floor(t*sp/w);for(let i=-1;i<7;i++){const n=i+o,x=i*w-(t*sp)%w+60,h=.9+zuf(n)*.5;if(v.warm&&zuf(n+3)>.45)bei(g,x+50,352,2.4,()=>palme(g,1,t,n&7));else if(zuf(n+3)>.55)bei(g,x+52,356,2,()=>tanne(g,1));bei(g,x,356,1.7*h,()=>haus(g,48,24,BUNT[n%6===2?5:Math.abs(n%6)],'#5c3520',t,{kamin:1,fenster:3}))}
  for(let i=0;i<16;i++){const f=(t*.5+i/16)%1;g.globalAlpha=1-f;stern(g,170-f*190,190+Math.sin(i*2+t)*26+f*30,5*(1-f)+1,F.gold)}g.globalAlpha=1;
  bei(g,190,205+Math.sin(t*1.6)*12,2.25,()=>{g.rotate(-.05+Math.sin(t*1.1)*.03);gespann(g,t,4,1,v.fuell)});const f=(t*.45)%1;bei(g,150-f*60,205+f*130,1,()=>{pf(g,'M-20 -30Q0 -56 20 -30z',F.creme);li(g,[[-19,-30],[0,-14],[19,-30]],F.creme,1.4);geschenk(g,0,4,20,Math.floor(t*.45))});flocken(g,t,60,-60)},
 dach(g,t,v){KAM.himmel(g,t);for(let i=0;i<6;i++)bei(g,30+i*118,372,1.5,()=>haus(g,50,26,'#1d5a6b','#123f4c',t,{fenster:3}));
  pf(g,'M-20 380L200 214H470L680 380z','#5c3520');pf(g,'M-20 380L200 214H470L680 380Q640 360 600 336Q560 352 520 312Q470 322 440 280Q400 300 350 270Q290 298 250 276Q200 316 160 306Q100 350 60 346z',F.schnee);
  bei(g,112,252,1.7,()=>gespann(g,t*.12,0,0,v.fuell*.9,0));bei(g,60,300,1.6,()=>rentier(g,t,{rot:1,mampf:1}));
  re(g,372,140,76,120,'#a33b34');for(let y=0;y<6;y++)for(let x=0;x<3;x++)re(g,374+x*26-(y%2)*2,142+y*20,23,17,'#b9483f',2);
  const p=(t%9)/9,ab=p<.3?0:p<.45?(p-.3)/.15:p<.75?1:1-(p-.75)/.25;g.save();g.beginPath();g.rect(300,0,220,142);g.clip();bei(g,410,160+ab*150,2.9,()=>{if(ab>0&&ab<1)g.rotate(Math.sin(t*22)*.06);santa(g,t,{sack:p<.45})});g.restore();re(g,364,132,92,16,F.schnee,8);
  if(ab==1){g.globalAlpha=.9;re(g,470,84,140,44,F.creme,22);g.globalAlpha=1;g.fillStyle='#3a1016';g.textAlign='center';g.font='800 19px Grandstander,sans-serif';g.fillText(['mampf mampf','ho … ho … hust','raschel raschel'][Math.floor(t/9)%3],540,112)}flocken(g,t,60,-10)},
 urlaub(g,t){const v=g.createLinearGradient(0,0,0,260);v.addColorStop(0,'#2f9fb5');v.addColorStop(1,'#ffd9a0');g.fillStyle=v;g.fillRect(0,0,640,360);ci(g,120,90,40,'#fff1b8');re(g,0,210,640,60,'#1d8096');for(let i=0;i<8;i++)li(g,[[i*90+Math.sin(t+i)*12,226+(i%3)*12],[i*90+30+Math.sin(t+i)*12,226+(i%3)*12]],'#bfe8ea',3);re(g,0,258,640,102,'#f0d29a');bei(g,190,320,8.5,()=>palme(g,1,t,1));bei(g,560,320,8.5,()=>palme(g,1,t,3),-8.5);g.save();g.translate(374,180);g.rotate(Math.sin(t)*.05);pf(g,'M-140 -20Q0 120 150 -20Q0 160 -140 -20z',F.rot);g.save();g.rotate(-1.35);g.translate(-52,36);g.scale(3,3);santa(g,0);g.restore();g.restore();bei(g,90,340,2,()=>rentier(g,t,{rot:1,mampf:1}))}
};
function flocken(g,t,n,w,b=640,h=360){g.fillStyle='#fff';for(let i=0;i<n;i++){const s=.5+zuf(i),x=((zuf(i+50)*b+t*w*s+Math.sin(t+i)*9)%b+b)%b,y=(zuf(i+20)*h+t*38*s)%h;g.globalAlpha=.4+s*.35;g.beginPath();g.arc(x,y,.8+s*1.4,0,TAU);g.fill()}g.globalAlpha=1}
