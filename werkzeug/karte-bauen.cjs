// Erzeugt ../karte.js: Länderumrisse, Stopps, Reihenfolge und Ankunftszeiten.
// Aufruf in diesem Ordner: npm install && npm run karte
// Braucht /usr/share/zoneinfo/zone.tab (Linux oder macOS, Paket tzdata).
const ZIEL=require('path').join(__dirname,'..','karte.js');
const fs=require('fs'),topo=require('topojson-client'),ts=require('topojson-simplify');
const W=require('world-countries');let T=structuredClone(require('world-atlas/countries-50m.json'));
T=ts.presimplify(T);T=ts.simplify(T,0.03);
const R=1000/Math.PI, m=l=>1.25*Math.log(Math.tan(Math.PI/4+.4*l*Math.PI/180)), M84=m(84);
const px=l=>1000+l/360*2000, py=l=>270+(M84-m(l))*R, f1=v=>Math.round(v*10)/10;
const by3={},by2={};W.forEach(c=>{by3[c.ccn3]=c;by2[c.cca2]=c});
const alias={Somaliland:'SO',Kosovo:'XK','N. Cyprus':'CY','Siachen Glacier':'_1','Indian Ocean Ter.':'_2'};
const geo={};
for(const g of T.objects.countries.geometries){const cc=g.id?by3[g.id]?.cca2:alias[g.properties.name];if(!cc){console.log('?',g.properties);continue}
 const f=topo.feature(T,g).geometry;if(!f)continue;const ps=f.type=='Polygon'?[f.coordinates]:f.coordinates;
 
 for(const p of ps){const krim=cc=='RU'&&p[0].every(([a,b])=>a>32&&a<37&&b>44&&b<46.5);const o=geo[krim?'UA':cc]??={d:'',big:0};if(krim)console.log('Krim zu UA');for(const [ri,r] of p.entries()){
  let vor=null,sch=0;const roh=r.map(([a,b])=>{if(cc!='AQ'&&vor!==null){if(a-vor>180)sch-=360;if(a-vor<-180)sch+=360}vor=a;return[a+sch,b]});if(cc!='AQ'&&Math.min(...roh.map(p=>p[0]))<-180.01)roh.forEach(p=>p[0]+=360);const q=roh.map(([a,b])=>[f1(px(a)),f1(py(Math.max(b,-85)))]);
  let A=0,cx=0,cy=0;for(let i=0;i<q.length-1;i++){const k=q[i][0]*q[i+1][1]-q[i+1][0]*q[i][1];A+=k;cx+=(q[i][0]+q[i+1][0])*k;cy+=(q[i][1]+q[i+1][1])*k}
  A/=2;if(Math.abs(A)<.15)continue;
  let d='',lx,ly;q.forEach(([x,y],i)=>{if(!i){d+=`M${x} ${y}`;}else{const dx=f1(x-lx),dy=f1(y-ly);if(!dx&&!dy)return;d+=(i==1||1?'l':'')+dx+' '+dy}lx=x;ly=y});o.d+=d+'z';
  if(!ri&&Math.abs(A)>o.big){o.big=Math.abs(A);o.c=[f1(cx/6/A),f1(cy/6/A)];const xs=q.map(p=>p[0]);o.w=f1(Math.max(...xs)-Math.min(...xs))}
 }}}
// ---- Stopps
const iso=s=>{const g=s.match(/^([+-])(\d{2,3})(\d\d)(\d\d)?$/);return (g[1]=='-'?-1:1)*(+g[2]+g[3]/60)};
const zone={};fs.readFileSync('/usr/share/zoneinfo/zone.tab','utf8').split('\n').filter(l=>l&&l[0]!='#').forEach(l=>{const [cc,c,tz]=l.split('\t');const k=c.match(/([+-]\d+)([+-]\d+)/);const la=iso(k[1]),lo=iso(k[2].replace(/^([+-])(\d{5})$/,'$1$2'));(zone[cc]??=[]).push([la,lo,tz])});
const multi=`KI Kiritimati 1.87 -157.4 Pacific/Kiritimati|KI Tarawa 1.42 173 Pacific/Tarawa|NZ Auckland -36.9 174.8 Pacific/Auckland|NZ Christchurch -43.5 172.6 Pacific/Auckland
AU Sydney -33.9 151.2 Australia/Sydney|AU Melbourne -37.8 145 Australia/Melbourne|AU Brisbane -27.5 153 Australia/Brisbane|AU Adelaide -34.9 138.6 Australia/Adelaide|AU Darwin -12.5 130.8 Australia/Darwin|AU Alice Springs -23.7 133.9 Australia/Darwin|AU Perth -31.9 115.9 Australia/Perth
RU Petropawlowsk 53 158.7 Asia/Kamchatka|RU Magadan 59.6 150.8 Asia/Magadan|RU Wladiwostok 43.1 131.9 Asia/Vladivostok|RU Jakutsk 62 129.7 Asia/Yakutsk|RU Irkutsk 52.3 104.3 Asia/Irkutsk|RU Nowosibirsk 55 82.9 Asia/Novosibirsk|RU Jekaterinburg 56.8 60.6 Asia/Yekaterinburg|RU Moskau 55.8 37.6 Europe/Moscow|RU Sankt Petersburg 59.9 30.3 Europe/Moscow
PG Port Moresby -9.5 147.2 Pacific/Port_Moresby|FM Palikir 6.9 158.2 Pacific/Pohnpei|ID Jayapura -2.5 140.7 Asia/Jayapura|ID Bali -8.7 115.2 Asia/Makassar|ID Jakarta -6.2 106.8 Asia/Jakarta
CN Shanghai 31.2 121.5 Asia/Shanghai|CN Peking 39.9 116.4 Asia/Shanghai|CN Chengdu 30.6 104.1 Asia/Shanghai|CN Lhasa 29.7 91.1 Asia/Shanghai|MN Ulaanbaatar 47.9 106.9 Asia/Ulaanbaatar|MY Kuala Lumpur 3.1 101.7 Asia/Kuala_Lumpur
JP Tokio 35.7 139.7 Asia/Tokyo|JP Sapporo 43.1 141.4 Asia/Tokyo|IN Kolkata 22.6 88.4 Asia/Kolkata|IN Delhi 28.6 77.2 Asia/Kolkata|IN Mumbai 19.1 72.9 Asia/Kolkata|IN Bengaluru 13 77.6 Asia/Kolkata
KZ Astana 51.2 71.4 Asia/Almaty|UZ Taschkent 41.3 69.2 Asia/Tashkent|UA Kyjiw 50.4 30.5 Europe/Kyiv|CY Nikosia 35.2 33.4 Asia/Nicosia|TR Ankara 39.9 32.9 Europe/Istanbul|SA Riad 24.7 46.7 Asia/Riyadh
CD Kinshasa -4.3 15.3 Africa/Kinshasa|CD Lubumbashi -11.7 27.5 Africa/Lubumbashi|PS Bethlehem 31.7 35.2 Asia/Hebron|ZA Kapstadt -33.9 18.4 Africa/Johannesburg|ZA Johannesburg -26.2 28 Africa/Johannesburg
DE Berlin 52.5 13.4 Europe/Berlin|DE Hamburg 53.6 10 Europe/Berlin|DE Köln 50.9 7 Europe/Berlin|DE Frankfurt 50.1 8.7 Europe/Berlin|DE München 48.1 11.6 Europe/Berlin
ES Madrid 40.4 -3.7 Europe/Madrid|ES Teneriffa 28.3 -16.5 Atlantic/Canary|PT Lissabon 38.7 -9.1 Europe/Lisbon|PT Azoren 37.7 -25.7 Atlantic/Azores|FR Paris 48.9 2.4 Europe/Paris|FR Marseille 43.3 5.4 Europe/Paris
BR Recife -8.1 -34.9 America/Recife|BR Rio de Janeiro -22.9 -43.2 America/Sao_Paulo|BR São Paulo -23.6 -46.6 America/Sao_Paulo|BR Brasília -15.8 -47.9 America/Sao_Paulo|BR Manaus -3.1 -60 America/Manaus
AR Buenos Aires -34.6 -58.4 America/Argentina/Buenos_Aires|AR Ushuaia -54.8 -68.3 America/Argentina/Ushuaia|CL Santiago -33.4 -70.7 America/Santiago|CL Osterinsel -27.1 -109.4 Pacific/Easter|EC Quito -0.2 -78.5 America/Guayaquil|EC Galápagos -0.7 -90.3 Pacific/Galapagos
GL Nuuk 64.2 -51.7 America/Nuuk
CA St. John’s 47.6 -52.7 America/St_Johns|CA Halifax 44.6 -63.6 America/Halifax|CA Montréal 45.5 -73.6 America/Toronto|CA Toronto 43.7 -79.4 America/Toronto|CA Iqaluit 63.7 -68.5 America/Iqaluit|CA Winnipeg 49.9 -97.1 America/Winnipeg|CA Calgary 51 -114.1 America/Edmonton|CA Vancouver 49.3 -123.1 America/Vancouver
US Boston 42.4 -71.1 America/New_York|US New York 40.7 -74 America/New_York|US Washington 38.9 -77 America/New_York|US Miami 25.8 -80.2 America/New_York|US Chicago 41.9 -87.6 America/Chicago|US New Orleans 30 -90.1 America/Chicago|US Houston 29.8 -95.4 America/Chicago|US Denver 39.7 -105 America/Denver|US Phoenix 33.4 -112.1 America/Phoenix|US Las Vegas 36.2 -115.1 America/Los_Angeles|US Los Angeles 34.1 -118.2 America/Los_Angeles|US Seattle 47.6 -122.3 America/Los_Angeles|US Anchorage 61.2 -149.9 America/Anchorage|US Honolulu 21.3 -157.9 Pacific/Honolulu
MX Cancún 21.2 -86.8 America/Cancun|MX Mexiko-Stadt 19.4 -99.1 America/Mexico_City|MX Tijuana 32.5 -117 America/Tijuana|PF Tahiti -17.5 -149.6 Pacific/Tahiti|MH Majuro 7.1 171.4 Pacific/Majuro|SJ Longyearbyen 78.2 15.6 Arctic/Longyearbyen|CX Flying Fish Cove -10.4 105.7 Indian/Christmas`.split(/[\n|]/).map(s=>{const g=s.match(/^(..) (.+) (-?[\d.]+) (-?[\d.]+) (\S+)$/);if(!g)throw s;return{cc:g[1],city:g[2],la:+g[3],lo:+g[4],tz:g[5]}});
const done=new Set(multi.map(s=>s.cc)),skip=new Set('AQ BV HM TF GS UM IO CC TK BQ YT PN AX SX MF BL'.split(' '));
const capDe={Vienna:'Wien',Warsaw:'Warschau',Prague:'Prag',Rome:'Rom',Copenhagen:'Kopenhagen',Brussels:'Brüssel',Athens:'Athen',Bucharest:'Bukarest',Belgrade:'Belgrad',Cairo:'Kairo',Algiers:'Algier',Tunis:'Tunis',Tripoli:'Tripolis',Baghdad:'Bagdad',Tehran:'Teheran',Kabul:'Kabul',Dhaka:'Dhaka',Singapore:'Singapur',Seoul:'Seoul',Havana:'Havanna','Addis Ababa':'Addis Abeba',Khartoum:'Khartum',Mogadishu:'Mogadischu',Damascus:'Damaskus',Beirut:'Beirut',Tbilisi:'Tiflis',Yerevan:'Jerewan',Baku:'Baku',Bishkek:'Bischkek',Dushanbe:'Duschanbe',Ashgabat:'Aschgabat',Kathmandu:'Kathmandu',Muscat:'Maskat',Luxembourg:'Luxemburg','Vatican City':'Vatikanstadt','Guatemala City':'Guatemala-Stadt','Panama City':'Panama-Stadt','Kuwait City':'Kuwait-Stadt',"N'Djamena":'N’Djamena',Chișinău:'Chișinău','City of San Marino':'San Marino','City of Victoria':'Hongkong',Amsterdam:'Amsterdam',Jerusalem:'Jerusalem',Sofia:'Sofia',Lisbon:'Lissabon',Reykjavik:'Reykjavík',"Sana'a":'Sanaa',Doha:'Doha',Rangoon:'Naypyidaw',Hanoi:'Hanoi',Djibouti:'Dschibuti',Asmara:'Asmara',Nicosia:'Nikosia',Moscow:'Moskau'};
const coords={CH:[46.95,7.45],VN:[21,105.8],LI:[47.14,9.52],IL:[31.8,35.2],MM:[19.8,96.1],LK:[6.9,79.9],NG:[9.1,7.4],TZ:[-6.2,35.7],BO:[-16.5,-68.1],MA:[34,-6.8],PK:[33.7,73.1],BJ:[6.5,2.6],SM:[43.9,12.45],BZ:[17.25,-88.8]};
const off=tz=>{const d=new Date(Date.UTC(2026,11,25));const s=new Intl.DateTimeFormat('en',{timeZone:tz,timeZoneName:'longOffset'}).format(d).match(/GMT(?:([+-])(\d\d):(\d\d))?/);return s[1]?(s[1]=='-'?-1:1)*(s[2]*60+ +s[3]):0};
const stops=[...multi];
for(const c of W){const cc=c.cca2;if(done.has(cc)||skip.has(cc))continue;const z=zone[cc]?.[0]||(cc=='XK'?[42.7,21.2,'Europe/Belgrade']:0);if(!z){console.log('nozone',cc);continue}
 const cap=c.capital?.[0]||c.translations.deu?.common||c.name.common;const co=coords[cc]||z;stops.push({cc,city:capDe[cap]||cap,la:co[0],lo:co[1],tz:z[2]})}
stops.forEach(s=>{s.o=off(s.tz);s.x=f1((px(s.lo)));s.y=f1(py(s.la))});
// ---- Reihenfolge und Zeiten (Minuten relativ zum 25.12. 00:00 UTC)
const EX='FI EE LV LT PL SK HU AT CZ DE LI CH LU DK SE NO IS'.split(' ');
const exp=stops.filter(s=>EX.includes(s.cc)).sort((a,b)=>EX.indexOf(a.cc)-EX.indexOf(b.cc));exp.forEach(s=>s.ex=1);
const G={};stops.filter(s=>!s.ex).forEach(s=>(G[s.o]??=[]).push(s));
let groups=Object.entries(G).map(([o,l])=>({st:({420:-375,390:-356,360:-350})[o]??-o,l}));groups.push({st:-460,l:exp,ex:1});groups.sort((a,b)=>a.st-b.st);
const dist=(a,b)=>{let d=Math.abs(a.x-b.x);d=Math.min(d,2000-d);return Math.hypot(d,a.y-b.y)};
let last={x:0,y:900},out=[];
groups.forEach((g,i)=>{const e=groups[i+1]?.st??700;let l=g.l;if(!g.ex){const r=[],p=[...l];while(p.length){p.sort((a,b)=>dist(last,a)-dist(last,b));last=p.shift();r.push(last)}l=r}else last=l.at(-1);
 l.forEach((s,k)=>{s.t=f1(g.st+(e-g.st)*k/l.length);out.push(s)})});
const names={};for(const s of out)names[s.cc]??=by2[s.cc].translations.deu?.common||by2[s.cc].name.common;
Object.assign(names,{HK:'Hongkong',MO:'Macau',GB:'Großbritannien',US:'USA',CD:'DR Kongo',CG:'Republik Kongo',PS:'Palästina',SJ:'Spitzbergen',GF:'Französisch-Guayana',CI:'Elfenbeinküste',KN:'St. Kitts und Nevis',CV:'Kap Verde',AE:'Ver. Arab. Emirate',CX:'Weihnachtsinsel'});
const lang={};for(const c in names)lang[c]=Object.keys(by2[c].languages||{}).join();
const reg={};for(const c in names)reg[c]=by2[c].subregion||by2[c].region;
const G2={};for(const k in geo)G2[k]=[geo[k].d,geo[k].c?.[0],geo[k].c?.[1],geo[k].w];
const row=o=>'{\n'+Object.entries(o).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}';
fs.writeFileSync(ZIEL,`// Kartendaten (Natural Earth 1:50m, gemeinfrei), Miller-Projektion auf 2000 Einheiten Breite.
// LAND: Kürzel -> [SVG-Pfad, Label-x, Label-y, Breite]
const LAND=${row(G2)};
const NAME=${JSON.stringify(names)};
const SPRACHE=${JSON.stringify(lang)};
const REGION=${JSON.stringify(reg)};
// STOPPS: [Land, Ort, x, y, Zeitzone, Versatz in min, Ankunft in min relativ zum 25.12. 00:00 UTC, Bescherungstour]
const STOPPS=[
${out.map(s=>JSON.stringify([s.cc,s.city,s.x,s.y,s.tz,s.o,s.t,s.ex||0])).join(',\n')}
];
`);
console.log(out.length,Object.keys(names).length,fs.statSync(ZIEL).size);
console.log(out.map(s=>s.cc+' '+s.city+' '+s.o+' '+s.t).join(' | '));
