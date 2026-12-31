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
 data=[["Deksel", "Het metalen deksel beschermt de draaiende schijf tegen stof en aanraking. Een stofje kan al groter zijn dan de ruimte tussen de leeskop en de schijf. Maak een echte harde schijf daarom nooit zelf open.", 51, 452, 114, "Bij dit model kan de luchtdruk binnen en buiten gelijk worden via een kleine opening met een filter. Het filter houdt stof tegen. Plak de opening dus niet af. Sommige andere modellen zijn gevuld met helium en helemaal afgesloten.", "Een klant brengt een gevallen harde schijf met een deuk in het deksel. Sluit hem niet aan. Noteer de schade en vraag of er een back-up is. Laat een specialist beoordelen of de gegevens nog te redden zijn."], ["Koparm", "Aan het uiteinde van de arm zit een kleine lees- en schrijfkop. De arm draait om een vast punt. Zo bereikt de kop de binnenste én de buitenste sporen van de draaiende schijf.", 101, 232, 69, "Zie je de koperen spoel? Die zit tussen magneten. De elektronica verandert de stroom door de spoel om de arm te bewegen. De kop leest speciale markeringen om precies boven het juiste spoor te blijven.", "De schijf tikt ineens hard en blijft dat herhalen. De pc ziet de schijf niet meer. Zet de pc uit en probeer niet steeds opnieuw te starten. Meld het geluid en de ontbrekende schijf aan je begeleider."], ["Schijfplaat", "De glanzende schijf heet ook wel een platter. Onder het gladde oppervlak zit een magnetische laag. Daarop blijven de gegevens bewaard, ook als je de computer uitzet.", 151, 463, 24, "De schrijfkop verandert de magnetische richting van piepkleine gebieden. De leeskop meet het patroon. De elektronica zet dat om in gegevens. De informatie ligt in cirkelvormige sporen, verdeeld in sectoren.", "Bij het openen van een foto krijg je een leesfout. Eén fout bewijst nog geen schade aan de schijfplaat. Noteer de foutmelding en controleer of er een back-up is. Formatteer de schijf niet."], ["Spindelmotor", "De motor zit in de metalen bodem. Hij draait de schijfplaat rond. De arm kiest het spoor en de motor draait de juiste sector onder de kop. Pas dan kan de kop die gegevens lezen.", 229, 283, -49, "Deze motor draait 7.200 keer per minuut. Deel dat door 60 en je krijgt 120 rondjes per seconde. Eén rondje duurt dus ongeveer 8,3 milliseconden. Zelfs met de kop op het juiste spoor moet je soms even wachten.", "Na het aanzetten hoor je een schurend geluid uit de harde schijf. Schakel de pc direct uit. Probeer niet of de schijf na nog een start wel draait. Noteer het geluid en bespreek de vervolgstap met je begeleider."], ["Printplaat", "Kijk naar de twee aansluitingen. De brede SATA-stekker levert stroom. Via de smalle aansluiting wisselt de schijf gegevens uit met het moederbord. De printplaat stuurt de motor en de koparm aan.", 294, 468, -109, "De computer vraagt een blok gegevens op. De controller bepaalt waar dat blok staat en stuurt de kop ernaartoe. Hij controleert de gelezen gegevens op fouten en geeft ze via SATA door aan de computer.", "Na het inbouwen ziet de pc de schijf niet. Zet de pc uit en haal de stekker uit het stopcontact. Controleer of de stroomkabel én de datakabel goed vastzitten. Let op de L-vorm van de stekkers. Forceer niets."]];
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
$('p').textContent=i<0?'Open een echte harde schijf nooit zelf. Hier kan het veilig! Schuif de regelaar naar links voor de hele schijf of kies een onderdeel.':data[i][[1,5,6][k]];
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
group.setAttribute('transform','translate('+([-36, 111, -57, 72, -59][i]*(1-v))+' '+dy+')');
let end=[53, 114, 155, 222, 300][i]+dy, start=left?20+btn.offsetWidth:680-btn.offsetWidth;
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