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
 data=[["Bovenkap", "Als je links klikt, buigt de knop een stukje mee. Een nokje aan de binnenkant drukt op de kleine schakelaar op de printplaat. Het veertje in die schakelaar zorgt voor de klik die je voelt.", 55, 438, 91, "Bij het indrukken raakt een metalen contact een tweede contact. De spanning op een ingang van de chip verandert. Laat je los, dan veert het contact terug. Zo kan de computer ook zien hoelang je een knop vasthoudt.", "Een bestand valt tijdens het slepen telkens weg. Teken in Paint een lange lijn met de linkerknop ingedrukt. Zie je gaten? Herhaal de test met een andere muis. Alleen gaten bij deze muis wijzen op een probleem met de knop of schakelaar."], ["Scrollwiel", "De as van het wiel draait in een encoder. Dat is een onderdeel dat een draai omzet in elektrische signalen. Druk je het wiel omlaag, dan bedien je een aparte schakelaar voor de middelste muisknop.", 128, 216, 32, "De encoder van deze muis heeft twee contacten, A en B. Bij vooruit draaien verandert A eerst en daarna B. Draai je terug, dan komt B eerst. De chip leest die volgorde en telt de stapjes.", "Je scrolt rustig omlaag, maar de pagina springt soms omhoog. Test het wiel in een ander programma en op een tweede pc. Gaat het daar ook mis? Vuil of slijtage in de encoder kan de volgorde van de signalen verstoren."], ["Printplaat", "De dunne koperen banen verbinden de schakelaars, de sensor en de besturingschip. Via de USB-kabel krijgt de printplaat stroom. Dezelfde kabel brengt de meetgegevens naar de computer.", 180, 444, -6, "Schuif je de muis schuin terwijl je klikt? De chip meldt tegelijk welke knoppen je indrukt en hoeveel de muis horizontaal en verticaal bewoog. Zo’n USB-bericht heet een HID-rapport. De pc verwerkt het tot een sleepbeweging.", "De aanwijzer staat stil en ook klikken lukt niet. Test een andere USB-poort. Sluit daarna een werkende muis aan op de eerste poort. Werkt die wel? Controleer de kabel en stekker van de eerste muis voordat je de printplaat verdenkt."], ["Lens", "Een led verlicht een klein stukje van je bureau. De lens bundelt het teruggekaatste licht en vormt een scherp beeld op de sensor. Zelfs op een glad lijkend bureau ziet die kleine verschillen tussen lichte en donkere plekjes.", 240, 216, -52, "Beweeg de muis naar rechts. In de beelden van de sensor schuift het patroon op je bureau naar links. De sensor vergelijkt opeenvolgende beelden en berekent daaruit hoe ver de muis naar rechts bewoog.", "De aanwijzer hapert op een glazen tafel, maar klikken werkt nog. Probeer een mat vel papier. Beweegt de aanwijzer nu soepel? Dan bood het glas deze sensor waarschijnlijk te weinig herkenbare details."], ["Bodemplaat", "De bodemplaat houdt de printplaat en de lens op hun plek. Onder de muis zitten gladde voetjes. Die laten de muis soepel glijden en helpen om de afstand tussen lens en bureau gelijk te houden.", 293, 447, -91, "Til de muis tijdens het bewegen langzaam op. Op een bepaald moment stopt de aanwijzer. De sensor kan het patroon op je bureau dan niet meer goed volgen. Die grens heet de lift-off distance.", "Na montage wiebelt de muis en hapert de aanwijzer. Haal de USB-stekker los. Zet de muis op een vlakke tafel en druk zacht op elke hoek. Controleer of een voetje ontbreekt, dubbel zit of aan één kant loslaat."]];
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
$('p').textContent=i<0?'Schuif de regelaar naar links om de muis in elkaar te zetten. Schuif terug en klik op een onderdeel. Ik vertel je hoe het werkt!':data[i][[1,5,6][k]];
$('#next').textContent=i<0?'Start rondleiding →':i===4&&k===2?'Afronden ✓':'Volgende →';
$('#prev').hidden=i<0;
parts.forEach(({group,btn},j)=>{group.classList.toggle('on',i===j);btn.classList.toggle('active',i===j);btn.setAttribute('aria-pressed',j===i)})
}
function draw(value){
slider.value=value;let v=slider.value/100;
 document.querySelector('#shadow').setAttribute('cy',257+67*v);
 document.querySelector('#end').textContent=v===1?'Sluiten':'Uit elkaar';
$('#percent').textContent=slider.value+'%';
$('#guides').style.opacity=v*.52;
const blend=Math.min(1,v*5);
$('#assembled').style.opacity=1-blend;
$('#assembled').setAttribute('transform','translate(355 175) scale('+(1-.36*blend)+') translate(-355 -175)');
parts.forEach(({group,btn,line,dot,left},i)=>{
let [,,y,x,shift]=data[i],dy=shift*(1-v);
group.style.opacity=blend;
group.style.pointerEvents=v<.2?'none':'auto';
group.setAttribute('transform','translate('+([0,47,0,112,0][i]*(1-v))+' '+dy+')');
let end=[51, 128, 171, 240, 284][i]+dy, start=left?20+btn.offsetWidth:680-btn.offsetWidth;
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