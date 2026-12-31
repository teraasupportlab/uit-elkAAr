const $=s=>document.querySelector(s), slider=$('#range'),play=$('#play');
function fit(){$('main').style.transform='translate(-50%,-50%) scale('+Math.min(1,innerWidth/1000,innerHeight/500)+')'}
onresize=fit;fit();
const data=[
['Bovenkap','De knoppen in de kap drukken op kleine schakelaars. Kijk eens naar de sleuf tussen de knoppen. Welk onderdeel steekt daar doorheen?',65,483,102],
['Scrollwiel','Draai je aan het wiel, dan meet een encoder de richting en het aantal stapjes. De twee schakelaars ernaast registreren je linker- en rechterklik.',151,265,1],
['Printplaat','De chip op de printplaat verwerkt bewegingen, klikken en scrollen. Via de USB-kabel gaan die gegevens naar je computer.',188,476,-14],
['Lens','De lens helpt de sensor op de printplaat om de ondergrond scherp te zien. Door beelden te vergelijken bepaalt de muis hoe ver je hem beweegt.',248,316,-54],
['Bodemplaat','De bodemplaat houdt de onderdelen op hun plek. Door de opening in het midden kijkt de sensor naar je bureau. De glijvoetjes zitten aan de onderkant.',302,502,-84]
];
let selected=-1,frame=0,target=0;
function svg(parent,tag,attrs){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)el.setAttribute(k,attrs[k]);parent.append(el);return el}
for(let j=0;j<8;j++){
let x=313+j*13;
svg($('#tracks'),'path',{d:'M'+x+' 185l-12 5h-20l-28 14m'+(j*2+30)+' 0l11 9 90 5',fill:'none',stroke:'#9bdd9d','stroke-width':.85});
for(let y of [187,215])svg($('#tracks'),'circle',{cx:x,cy:y,r:2,fill:'#f8d480'});
}
const parts=data.map(([title,desc,y,x,shift],i)=>{
let group=$('[data-i="'+i+'"]'),btn=document.createElement('button'),left=i===1||i===3;
btn.innerHTML='<b>0'+(i+1)+'</b>'+title;
btn.style.cssText='top:'+(y-17)+'px;'+(left?'left':'right')+':20px';
$('#labels').append(btn);
let line=svg($('#model'),'path',{stroke:'#81bdca',fill:'none','pointer-events':'none'}),dot=svg($('#model'),'circle',{r:4,fill:'#ffae40',stroke:'#172537','pointer-events':'none'});
btn.onclick=group.onclick=()=>choose(i);
return {group,btn,line,dot,left}
});
function info(i){
selected=i;
$('#counter').textContent=i<0?'DE WERKPLAATS':'ONDERDEEL 0'+(i+1)+' / 05';
$('h2').textContent=i<0?'Welkom bij sjAAk!':i===1?'Wiel en schakelaars':data[i][0];
$('p').textContent=i<0?'Schuif de regelaar naar links om de muis in elkaar te zetten. Schuif terug en klik op een onderdeel. Ik vertel je hoe het werkt!':data[i][1];
$('#next').textContent=i<0?'Start rondleiding →':i===4?'Afronden ✓':'Volgende →';
$('#prev').hidden=i<0;
parts.forEach(({group,btn},j)=>{group.classList.toggle('on',i===j);btn.classList.toggle('active',i===j);btn.setAttribute('aria-pressed',j===i)})
}
function draw(value){
slider.value=value;let v=slider.value/100;
 document.querySelector('#shadow').setAttribute('cy',244+71*v);
 document.querySelector('#end').textContent=v===1?'Sluiten':'Uit elkaar';
$('#percent').textContent=slider.value+'%';
$('#guides').style.opacity=v*.52;
$('#wheel').style.opacity=Math.max(0,1-v*4);
parts.forEach(({group,btn,line,dot,left},i)=>{
let [,,y,x,shift]=data[i],dy=shift*(1-v)-[13,26,0,9,0][i]*v;
group.setAttribute('transform','translate(0 '+dy+')');
let end=[71,181,203,255,300][i]+dy, start=left?20+btn.offsetWidth:680-btn.offsetWidth;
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
$('#next').onclick=()=>choose(selected===4?-1:selected+1);
$('#prev').onclick=()=>choose(selected-1);
$('#reset').onclick=()=>{stop();info(-1);draw(100)};
info(-1);draw(100)
