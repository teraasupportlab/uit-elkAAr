const $=s=>document.querySelector(s), slider=$('#range'),play=$('#play');
async function start(){
let data;
try{
 if(location.protocol==='file:')throw Error();
 const response=await fetch('onderdelen.json');
 if(!response.ok)throw Error();
 data=(await response.json()).map(o=>[o.naam,o.uitleg,o.y,o.x,o.verschuiving,o.techniek,o.praktijk]);
}catch{
 // Lokale kopie voor rechtstreeks openen zonder webserver.
 data=[["Toetsen", "Druk de spatiebalk eens aan de zijkant in. Ook dan zakt het midden mee. Onder de lange toets zit een beugeltje dat de druk verdeelt. Zo kun je met beide duimen een spatie typen.", 43, 463, 122, "Het bovenframe houdt elke toets op zijn plek. Aan de onderkant van de toets zit een kunststof pennetje. Het schuift door een opening in het frame en drukt precies op de rubberen koepel eronder.", "De spatiebalk werkt in het midden, maar hapert links. Trek de USB-stekker los. Druk links en rechts even zacht. Kantelt de toets? Dan kan de beugel loszitten. Trek de toets er niet zomaar af."], ["Rubbermat", "Onder elke toets zit een hol bolletje van soepel rubber. Druk je de toets in, dan klapt dat bolletje in. Laat je los, dan veert het terug en duwt het de toets weer omhoog.", 114, 225, 56, "Voel hoe de weerstand verandert als je heel langzaam een toets indrukt. Eerst biedt de koepel weerstand. Zodra de wand knikt, zakt je vinger verder en drukt de koepel de folies tegen elkaar.", "De E blijft laag staan en je krijgt een hele rij e’s. Koppel het toetsenbord los. Vergelijk hoe snel de E en de R terugveren. Komt de E traag omhoog? Vuil in de geleiding of een beschadigde koepel kan de oorzaak zijn."], ["Contactfolie", "Kijk naar de zilveren lijntjes. Ze lopen van de ronde contactpunten naar de aansluiting op de printplaat. Druk je een toets in, dan raken twee contactpunten elkaar en kan er stroom lopen.", 179, 471, -4, "Tussen de twee folies met geleidende banen zit een derde folie. Bij elke toets zit daarin een gaatje. Alleen op die plek kan de bovenste folie doorbuigen en de onderste raken.", "Een groep toetsen werkt niet meer. Typ in Kladblok alle letters per rij en noteer welke ontbreken. Test ook op een andere pc. Vallen dezelfde toetsen uit? Ze kunnen een beschadigde baan op de folie delen."], ["Printplaat", "De chip op dit printplaatje is de controller. Hij controleert steeds welke toetsen je indrukt of loslaat. Via de USB-kabel geeft hij die informatie door aan de computer.", 239, 241, -59, "De banen vormen een rooster van rijen en kolommen. De chip zet per rij een signaal op de baan en leest de kolommen uit. Komt het signaal van rij 2 terug op kolom 3? Dan weet de chip welk kruispunt actief is.", "Je drukt op de Y en krijgt een Z. Controleer eerst de toetsenbordindeling. Wissel in Windows met de Windows-toets en de spatiebalk van indeling als er meerdere zijn. Test de Y opnieuw in Kladblok."], ["Bodemplaat", "De bodemplaat ondersteunt de folies als je typt. Draai het toetsenbord om. Zie je de rubberen voetjes? Die geven grip. Met de uitklapbare pootjes verander je de hoek van het toetsenbord.", 301, 457, -116, "De ribben maken de dunne kunststof bodem stijver. De ronde busjes zijn bedoeld voor schroeven. Daarmee klem je de lagen op hun plek, zodat de contactpunten recht onder de toetsen blijven liggen.", "Het toetsenbord wiebelt na montage. Leg het op een vlakke tafel en klap beide pootjes in. Druk zacht op elke hoek. Controleer of alle voetjes aanwezig zijn en of de naad van de behuizing overal sluit."]];
}
let selected=-1,frame=0,target=0;
function svg(parent,tag,attrs){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)el.setAttribute(k,attrs[k]);parent.append(el);return el}
const zoom=$('#zoom'),detail=$('#detail');
zoom.onclick=()=>{detail.hidden=false;detail.focus()};
detail.onclick=()=>{detail.hidden=true;zoom.focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!detail.hidden)detail.click()});
const parts=data.map(([title,desc,y,x,shift],i)=>{
let group=$('[data-i="'+i+'"]'),btn=document.createElement('button'),left=i===1||i===3;
btn.innerHTML='<b>0'+(i+1)+'</b>'+title;
btn.style.cssText='top:'+(y-17)+'px;'+(left?'left':'right')+':20px';
$('#labels').append(btn);
let line=svg($('#model'),'path',{stroke:'#81bdca',fill:'none','pointer-events':'none'}),dot=svg($('#model'),'circle',{r:4,fill:'#ffae40',stroke:'#172537','pointer-events':'none'});
btn.onclick=group.onclick=()=>choose(i);
return {group,btn,line,dot,left}
});
let page=0;
const tabs=[...document.querySelectorAll('#tabs button')];
tabs.forEach((b,k)=>b.onclick=()=>info(selected,k));
function info(i,k=0){
 page=k;
 document.querySelector('aside').classList.toggle('reading',i>=0);
 $('#tabs').hidden=i<0;
 tabs.forEach((b,n)=>{b.classList.toggle('active',n===k);b.setAttribute('aria-pressed',n===k)});

if(selected!==i)detail.hidden=true;
selected=i;
zoom.hidden=i<0;
if(i>=0){$('#detail img').src=$('[data-i="'+i+'"] image').getAttribute('href');$('#detail img').alt=data[i][0]}
$('#counter').textContent=i<0?'DE WERKPLAATS':'ONDERDEEL 0'+(i+1)+' / 05';
$('h2').textContent=i<0?'Welkom bij sjAAk!':data[i][0];
$('p').textContent=i<0?'Schuif de regelaar naar links om het toetsenbord in elkaar te zetten. Schuif terug en klik op een onderdeel. Ik vertel je hoe het werkt!':data[i][[1,5,6][k]];
$('#next').textContent=i<0?'Start rondleiding →':i===4&&k===2?'Afronden ✓':'Volgende →';
$('#prev').hidden=i<0;
parts.forEach(({group,btn},j)=>{group.classList.toggle('on',i===j);btn.classList.toggle('active',i===j);btn.setAttribute('aria-pressed',j===i)})
}
function draw(value){
slider.value=value;let v=slider.value/100;
 document.querySelector('#shadow').setAttribute('cy',247+82*v);
 document.querySelector('#end').textContent=v===1?'Sluiten':'Uit elkaar';
$('#percent').textContent=slider.value+'%';
$('#guides').style.opacity=v*.52;
const blend=Math.min(1,v*5);
$('#assembled').style.opacity=1-blend;
$('#assembled').setAttribute('transform','translate(355 175) scale('+(1-.42*blend)+') translate(-355 -175)');
parts.forEach(({group,btn,line,dot,left},i)=>{
let [,,y,x,shift]=data[i],dy=shift*(1-v);
group.style.opacity=blend;
group.style.pointerEvents=v<.2?'none':'auto';
group.setAttribute('transform','translate('+([-30, 46, -34, 121, -12][i]*(1-v))+' '+dy+')');
let end=[41, 120, 181, 239, 303][i]+dy, start=left?20+btn.offsetWidth:680-btn.offsetWidth;
line.setAttribute('d','M'+start+' '+y+' H'+(x+(left?-38:38))+' L'+x+' '+end);
dot.setAttribute('cx',x);dot.setAttribute('cy',end);
dot.style.opacity=line.style.opacity=Math.max(0,(v-.5)*2)
});
if(!frame)play.textContent=v>.5?'▶︎  In elkaar':'▶︎  Uit elkaar';
}
function stop(){cancelAnimationFrame(frame);frame=0;draw(+slider.value)}
function move(to){
stop();target=to;let from=+slider.value,start=performance.now(),duration=Math.max(300,Math.abs(to-from)*22);
if(matchMedia('(prefers-reduced-motion: reduce)').matches||from===to)return draw(to);
play.textContent='Ⅱ  Pauze';
function tick(now){let t=Math.min(1,Math.max(0,(now-start)/duration));if(t===1)frame=0;draw(from+(to-from)*(.5-.5*Math.cos(t*Math.PI)));if(t<1)frame=requestAnimationFrame(tick)}
frame=requestAnimationFrame(tick)
}
function choose(i){info(i);if(i>=0)move(100);else stop()}
slider.oninput=()=>{stop();if(selected>=0)info(-1)};
play.onclick=()=>{if(frame){stop();play.textContent='▶︎  Verder';return}let resume=play.textContent.includes('Verder');info(-1);move(resume?target:+slider.value>50?0:100)};
$('#end').onclick=()=>{info(-1);stop();draw(+slider.value===100?0:100)};
$('#next').onclick=()=>selected>=0&&page<2?info(selected,page+1):choose(selected===4?-1:selected+1);
$('#prev').onclick=()=>page?info(selected,page-1):selected>0?info(selected-1,2):choose(-1);
$('#reset').onclick=()=>{stop();info(-1);draw(100)};
info(-1);draw(100)

}
start();