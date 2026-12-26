
'use strict';
function symbols(){
const head=`<path d="M8 56q1-15 16-18h16q15 3 16 18Z" fill="var(--hi)"/><path d="M24 32v7q8 12 16 0v-7" fill="#ffcc95"/><path d="M17 23Q17 7 32 7t15 16v1c6-3 6 8 0 8-3 7-10 10-15 10s-12-3-15-10c-6 0-6-11 0-8Z" fill="#ffdbb2"/><path d="M26 25v2m12-2v2m-9 6q3 3 6 0" fill="none"/>`
return {
ira:`<path d="M13 45C4 20 15 3 33 5s21 21 19 29l2 10" fill="#9c573d"/>`+head+`<path d="M16 24Q7 1 36 5q17 2 12 21-10-2-14-13-4 9-18 11" fill="#9c573d"/><path d="M22 41q10 16 20 0m-26 9v6m32-6v6"/><circle cx="15" cy="33" r="2.3" fill="#ffcc61"/><circle cx="49" cy="33" r="2.3" fill="#ffcc61"/>`,
leo:head+`<path d="M15 24Q9 9 17 10q-1-7 10-5 18-7 19 5 9 1 3 16-6-1-8-12-4 8-22 4l-2 8Z" fill="#51416e"/><path d="M18 23h11v7H19Zm28 0H35v7h10Zm-17 3h6" fill="#effaff" fill-opacity=".3" stroke-width="1.5"/><path d="M22 40l10 7 10-7m-10 7v9" fill="white"/>`,
books:`<path d="M6 40h47v14H6q-6-7 0-14Z" fill="var(--hi)"/><path d="M22 40h32q-4 7 0 14H22Q15 47 22 40Z" fill="#fff"/><path d="M13 27h43q5 7 0 13H13Z" fill="#fd9d82"/><path d="M12 27h32q4 7 0 13H12q4-6 0-13Z" fill="#fff"/><g transform="rotate(-14 17 27)"><path fill="var(--hi)" d="M7 12h43v15H7q-5-6 0-15Z"/><path fill="#fff" d="M22 12h29q-4 7 0 15H22q-6-7 0-15Z"/></g><path d="M30 47h18M17 34h18" opacity=".42"/><path d="M23 33h8v13l-4-3-4 3z" fill="#ffcc63"/>`,
courier:`<g fill="white"><circle cx="15" cy="47" r="9"/><circle cx="50" cy="47" r="9"/></g><path d="M4 45Q5 31 19 32h9q-2 12 10 8l7-11-4-9h-5m8 9 7 18M18 45h17" fill="var(--hi)"/><path fill="#fff" d="M4 15h22v16H4Z"/><path d="M12 15h6v8l-3-2-3 2Z" fill="#ffc259"/><path d="M44 21l8-5v8Z" fill="#ffd551"/><path d="M20 32h10" stroke-width="5"/>`,
press:`<path d="M16 24V7h32v17Z" fill="#fff"/><path d="M7 22h50q3 0 3 3v20H4V25q0-3 3-3Z" fill="var(--hi)"/><path d="M14 37h36v20H14Z" fill="#fff"/><path d="M11 37h42M21 44h21m-21 6h14"/><circle cx="50" cy="29" r="2.6" fill="#fff"/>`,
drs:`<rect x="6" y="10" width="44" height="43" rx="5" fill="#fff"/><path d="M7 19h42M14 27h12m-12 8h8m-8 8h6"/><circle cx="40" cy="36" r="13" fill="#bfe2fd"/><path d="M50 46l10 10" stroke-width="6"/><path d="M35 35q0-4 5-4" stroke="white"/>`,
log:`<rect x="12" y="9" width="40" height="47" rx="5" fill="white"/><rect x="22" y="6" width="20" height="8" rx="2" fill="var(--hi)"/><path d="M21 25h22M21 33h12m-12 9h6"/><circle cx="47" cy="46" r="12" fill="var(--hi)"/><path d="m41 46 4 4 8-9" stroke="#fff"/>`,
rules:`<path d="M8 13 32 5l24 8q-1 31-24 46Q9 44 8 13Z" fill="#fff"/><path d="m21 30 8 8 15-16" stroke="var(--hi)" stroke-width="6"/>`
}
}

const $=id=>document.getElementById(id),D=JSON.parse($('data').textContent),M=D.m,files=D.files;

const L=a=>a;
const h=a=>String(a).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const gh='https://github.com/AAkhtanin/radiolaria-radik',gl='https://gitlab.com/radiolaria/radik',host='',release=M.release.commit;
const ext=(url,title)=>'<a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(title)+' ↗</a>';
const docurl=(path,git=false)=>(git?gl+'/-':gh)+'/blob/'+release+'/'+path;
const docpair=(p)=>ext(docurl(p),'GitHub')+' · '+ext(docurl(p,true),'GitLab');
const chlink=n=>docpair('docs/public/green-m2.24/history/'+String(n).padStart(2,'0')+'.md');
const intro=(k,title,p,add='')=>'<div class="intro"><div><span class="cap">'+k+'</span><h1>'+title+'</h1><p>'+p+'</p></div>'+add+'</div>';
const more=(title,s)=>'<details><summary>'+title+'</summary><div>'+s+'</div></details>';
const rules=a=>a.map(k=>'<a class="token" href="#rule-'+k+'" data-rule="'+k+'" title="'+h((M.records[k].name))+'">'+k+'</a>').join(' ');
const ic={formulas:'M5 4H19V6M6 4L13 12 6 20H19V18',map:'M5 4a2.5 2.5 0 1 0 .1 0M19 4a2.5 2.5 0 1 0 .1 0M12 16a2.5 2.5 0 1 0 .1 0M8 6.5h8M6 9l5 7m7-7-5 7',math:'M2 13h4L10 3l5 18 3-8h4',history:'M3 12a9 9 0 1 0 3-6L3 9m0-6v6h6m3-2v6l4 2',try:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',ai:'M9 4H4v16h5m6-16h5v16h-5M14 8l-4 8',faq:'M21 11a9 8 0 1 0-16 5l-1 5 6-2q10 1 11-8M9 9a3 2.5 0 1 1 4 2q-1 .5-1 2m0 2v.2',full:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',home:'M3 10l9-7 9 7v10H3zM10 20v-7h4v7'};
const ico=(s)=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+ic[s]+'"/></svg>';
const menu={map:"Decision map",math:"Mathematics",formulas:"Formulas",history:"24 chapters",try:"Get started",ai:"For your AI",faq:"FAQ"};
function shell(which){
 document.documentElement.lang=('en');
 $('toplinks').innerHTML='<a href="/" class="site-home">'+ico('home')+'Home</a><a href="#home"'+(which==='home'?' aria-current="page"':'')+'>Math guide</a><a class="outside" href="'+host+'/understand/one-request/atlas/">'+('Architecture')+' ↗</a><a class="outside" href="'+host+'/understand/multiroot/#network">MultiRoot ↗</a><a href="'+host+'/understand/rattle-r6/">Rattle</a><a href="#try" class="cta">'+('Download')+'</a>';
 $('tabs').innerHTML=Object.entries(menu).map(([k,v])=>'<a href="#'+k+'" '+(k===which?'aria-current="page"':'')+'>'+ico(k)+L(v)+'</a>').join('');
 $('foot').innerHTML='<span>Radiolaria OS · Radik Green M2.24 · '+('Mathematics')+' 2.0-r1</span><span>'+ext(gh+'/releases/tag/green-m2.24','GitHub')+' · '+ext(gl+'/-/releases/green-m2.24','GitLab')+' · <a href="#home">Math guide</a> · <a href="/#rla-home-title">All three maps</a> · <a href="/milestones/radik-m224/">Milestone</a> · <a href="/">Radiolaria OS</a></span>';

}

const art={...symbols(),
date:'<rect x="6" y="11" width="52" height="46" rx="6" fill="white"/><path d="M6 23V15q0-4 5-4h42q5 0 5 4v8Z" fill="var(--hi)"/><path d="M19 5v12m26-12v12M15 33h5m9 0h5m9 0h5M15 44h5m9 0h5" stroke-width="4"/><circle cx="46" cy="46" r="7" fill="#ffc857"/>',
calc:'<rect x="12" y="4" width="40" height="56" rx="6" fill="var(--hi)"/><rect x="18" y="11" width="28" height="13" rx="2" fill="white"/><path d="M20 33h3m7 0h3m7 0h3M20 42h3m7 0h3M20 51h3m7 0h3" stroke-width="4"/><rect x="39" y="40" width="6" height="13" rx="2" fill="#fff"/>',
field:'<rect x="4" y="13" width="56" height="39" rx="4" fill="#76d6ad"/><path d="M32 13v39M4 24h9v17H4m56-17h-9v17h9"/><circle cx="32" cy="32.5" r="9" fill="#c5fde2"/><circle cx="46" cy="42" r="12" fill="white"/><path d="m46 37 5 4-2 6h-6l-2-6z" fill="var(--hi)"/><path d="m46 37v-7m5 11 6-2m-16 2-6-2m8 8-4 5m10-5 4 5"/>',
ticket:'<path d="M4 15h56v12a6 6 0 0 0 0 12v11H4V39a6 6 0 0 0 0-12Z" fill="#fff"/><path d="M42 15h18v12a6 6 0 0 0 0 12v11H42Z" fill="var(--hi)"/><path d="m15 32 7 7 13-14" stroke="#067568" stroke-width="4"/>',
flask:'<path d="M23 6h18v5h-3v16l17 24q3 7-6 7H15q-9 0-6-7l17-24V11h-3Z" fill="white"/><path d="M19 38q6-4 13 0t13 0l10 13q3 7-6 7H15q-9 0-6-7Z" fill="var(--hi)"/><path d="M27 16h5m-5 6h5"/><circle cx="26" cy="46" r="3" fill="#fff"/><circle cx="37" cy="50" r="2" fill="#fff"/>',
gauge:'<path d="M6 49a29 29 0 1 1 52 0Z" fill="white"/><path d="M13 38a19 19 0 0 1 38 0" stroke="var(--hi)" stroke-width="8"/><path d="m32 39 13-18" stroke-width="3"/><circle cx="32" cy="39" r="4" fill="#ffd059"/>',
check:'<path d="M6 10h52v38H35L19 59V48H6Z" fill="white"/><path d="m18 30 9 8 18-19" stroke="var(--hi)" stroke-width="6"/>',
compass:'<circle cx="32" cy="32" r="27" fill="white"/><path d="M48 15 38 38 16 49l10-23Z" fill="var(--hi)"/><path d="M26 26 16 49l22-11Z" fill="#f9c468"/><circle cx="32" cy="32" r="3" fill="white"/>',
wallet:'<path d="M6 18 42 5l6 16" fill="#98e1ad"/><rect x="5" y="16" width="51" height="39" rx="6" fill="var(--hi)"/><rect x="36" y="27" width="23" height="17" rx="4" fill="white"/><circle cx="44" cy="35" r="3" fill="#f8bc58"/>',
plane:'<path d="m5 34 13-6L16 8l6-3 9 17L50 8q5-3 8-1 3 4-3 10L40 32l17 11-5 5-21-6-10 10 1 8-5 1-5-10-9-6 2-4 10 2Z" fill="white"/><path d="m31 22 9 10 17 11-5 5-21-6-7-10Z" fill="var(--hi)"/>',
clock:'<circle cx="32" cy="33" r="26" fill="var(--hi)"/><circle cx="32" cy="33" r="21" fill="white"/><path d="M32 16v17l11 7" stroke-width="3"/><circle cx="32" cy="33" r="3" fill="#ffad38"/>',
pulse:'<rect x="4" y="9" width="56" height="41" rx="6" fill="#fff"/><path d="M10 31h8l6-12 8 22 7-18 4 8h11" stroke="var(--hi)" stroke-width="4"/><path d="M20 57h24M32 50v7"/>',
box:'<path d="m32 5 26 12v30L32 60 6 47V17Z" fill="#ffd780"/><path d="m6 17 26 13 26-13M32 30v30"/><path d="m17 12 26 13v12l7-4V21L24 9Z" fill="white"/><path d="m12 35 11 6"/>'
};
const hues=[['#674aba','#eae3ff','#a88aef'],['#07806e','#d2f2e9','#51c4a2'],['#ac650d','#fff0cc','#fdb649'],['#346caa','#deefff','#70adf1'],['#b45436','#ffe6db','#f68f70']];
function medallion(name,col,r=44){
 const [line,tint,hi]=hues[col];
 return '<circle r="'+(r+3)+'" fill="#292043" opacity=".065" cy="3"/><circle r="'+r+'" stroke="'+line+'" stroke-width="1.8" fill="#fff" class="rim"/><circle r="'+(r-4)+'" fill="'+tint+'"/><circle r="'+(r-4)+'" fill="url(#shine)"/><g transform="scale('+r/95+')"><g transform="translate(-64,-64) scale(2)" stroke="#302942" fill="none" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">'+art[name].replaceAll('var(--hi)',hi)+'</g></g>';
}
const shine='<defs><linearGradient id="shine" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="white" stop-opacity=".87"/><stop offset=".58" stop-color="white" stop-opacity=".03"/><stop offset="1" stop-color="#7374aa" stop-opacity=".14"/></linearGradient></defs>';
let motion=!matchMedia('(prefers-reduced-motion:reduce)').matches,sel=-1,sceneIndex=0,phase=0;
const compact=()=>matchMedia('(max-width:650px)').matches;
function network(s){
 let sm=compact(),p=sm?[[90,50],[270,50],[88,224],[272,224],[90,401],[270,401]]:[[109,75],[109,288],[427,180],[754,180],[1072,75],[1072,288]],R=sm?32:45,
 edges=[[0,2],[1,2],[2,3],[3,4],[3,5]],C=[0,2,3,0,1,1];
 if(sm)p=[[91,41],[269,41],[180,207],[180,380],[91,546],[269,546]];
 const state=s.states[phase],hi=sel<0?[]:edges.filter(x=>x.includes(sel)).flat(),txt=(x,y,str,size,w,c)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-weight="'+w+'" font-size="'+size+'" fill="'+c+'">'+h(str)+'</text>';
 let svg=shine,labels='',verts='';
 edges.forEach(([a,b],i)=>{
 const color=['#6654ac','#9b661a','#55409c','#0c8273','#356eaa'][i];
 let [x,y]=p[a],[u,v]=p[b],d,xx,yy;
 if(sm){
  let sx=i<2?(i===0?1:-1):i===2?0:(i===3?-1:1);
  if(i<2){x+=sx*12;y+=R+43;u-=sx*17;v-=R-2;d='M'+x+' '+y+' Q'+(x+sx*11)+' '+(v-12)+' '+u+' '+v;xx=i===0?78:282;yy=142}
  else if(i===2){y+=R+44;v-=R+5;d='M180 '+y+'V'+v;xx=233;yy=311}
  else{x+=sx*45;y+=10;u-=sx*6;v-=R+4;d='M'+x+' '+y+' Q'+u+' '+(y+44)+' '+u+' '+v;xx=i===3?70:290;yy=456}
 }else{
  let ang=Math.atan2(v-y,u-x);x+=Math.cos(ang)*(R+6);y+=Math.sin(ang)*(R+6);u-=Math.cos(ang)*(R+7);v-=Math.sin(ang)*(R+7);d='M'+x+' '+y+' L'+u+' '+v;xx=(x+u)/2;yy=(y+v)/2;
 }
 const tag=L(s.edges[i]),width=tag.length*(sm?7:8.2)+22;
 svg+='<g class="branch '+(sel>=0&&a!==sel&&b!==sel?'dim':'')+'"><defs><marker id="arr'+i+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10 2.5 5Z" fill="'+color+'"/></marker></defs><path d="'+d+'" stroke="'+color+'" stroke-width="2" fill="none" '+(i===4?'stroke-dasharray="7 5"':'')+' marker-end="url(#arr'+i+')"/>'+(motion?'<circle r="3.5" fill="'+color+'"><animateMotion dur="3.6s" begin="'+(-3.45+.51*i)+'s" repeatCount="indefinite" path="'+d+'"/></circle>':'')+'<rect x="'+(xx-width/2)+'" y="'+(yy-13)+'" width="'+width+'" height="26" rx="13" fill="white" stroke="#e3e1ed"/>'+txt(xx,yy+5,tag,sm?13:15,650,color)+'</g>'
 });
 p.forEach(([x,y],i)=>{
 const name=L(s.roles[i]),val=L(state[i]),isChanged=phase>0&&val!==L(s.states[0][i]);
 verts+='<g data-v="'+i+'" tabindex="0" role="button" aria-label="'+h(name+' · '+val+' · '+s.rule[i])+'" aria-pressed="'+(sel===i)+'" class="vertex '+(sel===i?'pick':sel>=0&&!hi.includes(i)?'dim':'')+'" transform="translate('+x+','+y+')"><title>'+h(name+' · '+M.records[s.rule[i]][('name')])+'</title>'+medallion(s.icons[i],C[i],R)+txt(0,R+(sm?17:24),name,sm?15:20,700,'#222541')+txt(0,R+(sm?34:46),val,sm?14:17,isChanged?720:500,isChanged?'#087668':'#50556c')+'</g>'
 });
 return '<svg class="network" viewBox="0 0 '+(sm?'360 625':'1180 395')+'" aria-label="'+h(L(s.question))+'">'+svg+verts+'</svg>';
}
function briefing(){
 let s=D.sc[sceneIndex],state=s.states[phase];
 $('liveBadge').textContent=L(state[6]);$('viz').innerHTML=network(s);
 const r=sel>=0?s.rule[sel]:s.rule[3],record=M.records[r];
 const action=sel>=0?'<button id="unpick" class="smallbtn">'+('Whole map')+'</button>':'';
 $('note').innerHTML='<div class="ctx">'+(sel>=0?'<span class="nodeinfo">'+h(L(s.roles[sel]))+' · '+h(L(state[sel]))+' · '+h((record.name))+'</span>':'')+'<h3>'+h(L(state[6]))+'</h3><p>'+h(L(state[7]))+'</p></div><div class="actions">'+action+rules([r])+'<a class="btn" href="#stage-'+s.stage+'">'+('Record ')+s.stage+' →</a></div>';
 if($('unpick'))$('unpick').onclick=()=>{sel=-1;briefing()};
 for(let g of document.querySelectorAll('[data-v]')){
  const pick=ev=>{let i=+g.dataset.v;sel=sel===i?-1:i;briefing();if(ev.type==='keydown')document.querySelector('[data-v="'+i+'"]').focus({preventScroll:true})};
  g.onclick=pick;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e)}};
 }
}
function mapView(id,st){
 sceneIndex=Math.max(0,D.sc.findIndex(a=>a.id===id));let s=D.sc[sceneIndex];phase=s.states[+st]?+st:0;sel=-1;
 $('page').innerHTML=intro('Radik &nbsp; / &nbsp; '+('Mathematics 2.0'),('What changes the decision?'),('Change one condition. What will Radik revise and what will it keep?'))+
 '<div class="switch">'+D.sc.map((c,i)=>'<a href="#map-'+c.id+'" '+(sceneIndex===i?'aria-current="page"':'')+'><span class="no">0'+(i+1)+'</span>'+L(c.title)+'</a>').join('')+'</div>'+
 '<div class="board" id="canvas"><div class="boardbar"><div><h2>'+L(s.question)+'</h2><small>'+L(s.subtitle)+'</small></div><div class="choice">'+s.toggles.map((v,i)=>'<button data-phase="'+i+'" aria-pressed="'+(phase===i)+'">'+L(v)+'</button>').join('')+'</div></div><div id="liveBadge" aria-live="polite"></div><div id="viz"></div><div class="explain" aria-live="polite" id="note"></div></div>'+
 '<div class="legend"><span>'+('Based on recorded Green experiments. Select a circle to find its rule.')+'</span><div class="inline"><button class="smallbtn" id="svgSave">SVG ↓</button><button class="smallbtn" id="anim"></button><button class="smallbtn" id="full">'+ico('full')+('Full screen')+'</button></div></div>'+
 '<div class="row section"><div><span class="cap">'+('How the pieces fit')+'</span><h2>'+('From the original question to the next decision')+'</h2></div><a href="#math">'+('Try the mathematics')+' →</a></div>'+
 '<div class="grid3">'+[
 ["Who decides what?","Each participant chooses what to share and allow. The DRS directory helps find a source. The recipient checks whether the answer fits the task.",['MESH.01','ROOT.01']],
 ["What is worth checking?","Negotiation compares the participants’ interests. When selecting a question, Radik weighs cost, risk and past results. The owner controls spending.",['GT.03','WATER.12','LIMIT.01']],
 ["What still applies?","Radik connects a subtask to the calculation that used its answer. When an input changes, those links point to the conclusions worth revisiting.",['MESH.05','MESH.06','ROOT.03']]
 ].map(([q,a,u])=>'<article class="panel"><h3>'+L(q)+'</h3><p>'+L(a)+'</p><div class="actions">'+rules(u)+'</div></article>').join('')+'</div>';
 document.querySelectorAll('[data-phase]').forEach(b=>b.onclick=()=>{phase=+b.dataset.phase;sel=-1;document.querySelectorAll('[data-phase]').forEach((a,i)=>a.setAttribute('aria-pressed',String(i===phase)));try{history.replaceState(null,'','#map-'+s.id+'-'+phase)}catch{}briefing()});
 $('svgSave').onclick=()=>{
  let v=$('viz').querySelector('svg').cloneNode(true);
  v.querySelectorAll('animateMotion').forEach(el=>el.parentNode.remove());v.querySelectorAll('[tabindex]').forEach(el=>{el.removeAttribute('tabindex');el.removeAttribute('role')});
  let W=v.viewBox.baseVal.width,H=v.viewBox.baseVal.height;
  v.setAttribute('viewBox','0 -60 '+W+' '+(H+109));v.setAttribute('width',W);v.setAttribute('height',H+109);v.setAttribute('font-family','Arial, sans-serif');
  let rect=document.createElementNS(v.namespaceURI,'rect');rect.setAttribute('y','-60');rect.setAttribute('width',W);rect.setAttribute('height',H+109);rect.setAttribute('fill','#fafaff');v.prepend(rect);
  function line(y,txt){let tx=document.createElementNS(v.namespaceURI,'text');tx.setAttribute('x','15');tx.setAttribute('y',y);tx.setAttribute('font-size',Math.min(19,(W-30)/(txt.length*0.59)));tx.setAttribute('fill','#34276d');tx.setAttribute('font-weight','600');tx.textContent=txt;v.append(tx)}
  line(-34,'Radik · M2.24   /   '+L(s.title)+'   /   '+L(s.toggles[phase]));line(-12,L(s.question));line(H+29,L(s.states[phase][6])+'   ·   '+s.rule[3]);
  let a=document.createElement('a'),url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(v)],{type:'image/svg+xml'}));a.download='Radik-M2.24-'+s.id+'-'+phase+('-EN')+'.svg';a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000)
 };
 function play(){ $('anim').innerText=motion?('Ⅱ Pause'):('▷ Motion') }
 $('anim').onclick=()=>{motion=!motion;play();briefing()};play();if(!document.fullscreenEnabled)$('full').style.display='none';$('full').onclick=async()=>{try{if($('canvas').requestFullscreen){await $('canvas').requestFullscreen();if(!$('exitFull')){$('canvas').insertAdjacentHTML('afterbegin','<button id="exitFull">'+('Exit full screen')+'</button>');$('exitFull').onclick=()=>document.exitFullscreen()}}else throw new Error()}catch{$('canvas').scrollIntoView()}};briefing()
}


const nlabel=k=>(M.nodes[k].label);
const stat={IMPLEMENTED:"Implemented",VERIFIED:"Observed",LIMITATION:"Limit",PARTIAL:"Partial",THEORETICAL:"Theoretical"};
function badge(s){return '<span class="status '+(s==='VERIFIED'?'':s==='IMPLEMENTED'?'impl':'other')+'">'+L(stat[s])+'</span>'}
function pop(name,body){
 $('mdtitle').textContent=name;$('detail').innerHTML=body;
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;
}
function rowSrc(sid){
 let a=M.sources[sid],path=a.path,run=a.first===a.last?String(a.first):a.first+'–'+a.last;
 return '<div class="source"><b>'+h(path.split('/').pop())+' · '+run+'</b> <span class="muted">'+h(a.kind)+'</span><br>'+ext(docurl(path)+'#'+a.github,'GitHub')+ext(docurl(path,true)+'#'+a.gitlab,'GitLab')+'<small class="sub">'+h(path)+'</small></div>'
}
function reference(k){
 let v=M.records[k];if(!v)return;
 let cases=D.stories.filter(s=>s.rules.includes(k)),related=D.sc.filter(s=>s.rule.includes(k)),linked=M.edges.filter(e=>e.rule===k);
 const jump=cases.map(v=>'<a href="#stage-'+v.id+'">'+('Record ')+v.id+'</a>').concat(related.map(s=>'<a href="#map-'+s.id+'">'+L(s.title)+'</a>'));
 jump.unshift(...jumpFormula(k));const prompts=[['RISK','risk'],['SCI.02','correction'],['FIT','packing']].filter(x=>k.startsWith(x[0]));
 for(let item of prompts)jump.unshift('<a href="#math-'+item[1]+'">'+('Try the calculation')+'</a>');
 pop(k+'  ·  '+nlabel(v.node),'<h2>'+h((v.name))+'</h2><div class="row">'+badge(v.status)+'<span class="muted">Green M2.24 · 2.0-r1</span></div><div class="eqbox">'+h(v.equation)+'</div>'+
 (jump.length?'<div class="actions">'+jump.join('')+'</div>':'')+
 ((''))+
 [['inputs',"Inputs"],['rule',"Rule"],['example',"Example in R1"],['scope',"Scope"]].map(([p,title])=>'<h4>'+L(title)+'</h4><p>'+h(v[p])+'</p>').join('')+
 (linked.length?'<h4>'+('Manifest links')+'</h4>'+linked.map(j=>'<p>'+j.origin+' → '+j.target+' · '+((j.value.replaceAll('_',' ')))+'</p>').join(''):'')+
 (v.evidence.length?'<h4>'+('Evidence and review')+'</h4>'+v.evidence.map(rowSrc).join(''):'')+
 '<h4>'+('Code and checks')+'</h4>'+v.code.map(rowSrc).join('')+
 more(('Check file and range hashes'),[...v.evidence,...v.code].map(id=>'<code>'+id+' · '+M.sources[id].first+'–'+M.sources[id].last+'<br>File SHA-256 '+M.sources[id].file_sha256+'<br>Span SHA-256 '+M.sources[id].span_sha256+'</code>').join('<hr class="divider">'))+
 '<div class="actions"><a href="#math-index">'+('All records')+'</a><a href="#ai">'+('Get XML and JSON')+'</a></div>');
}
const lnames={risk:"Cost of risk",correction:"Correction",packing:"Packing"};
function mathView(which){
 let what=Object.hasOwn(lnames,which)?which:'risk';
 const nav=Object.keys(lnames).map(k=>'<a class="btn '+(what===k?'cta':'')+'" href="#math-'+k+'">'+L(lnames[k])+'</a>').join('');
 const lab={
 risk:["Which plan costs less?","Move from the average loss toward the costliest 10% of outcomes. Watch the best plan change across 32 illustrative strategies.",'J(w) = min(435.1 + 18.9w, 435.6 + 5.4w, 439)',0,108,27,[0,4,27,68,108],['0','1/27','1/4','17/27','1'],['RISK.06','RISK.11','RISK.12'],'05'],
 correction:["Which correction triggers a review?","In this example, three readings average 100. A revised result needs review only when it rises above 100.",'z = (97 + 100 + 103) / 3 + c',-8,8,-4,[-8,-4,0,2,8],['−8','−4','0','+2','+8'],['SCI.02','MESH.06'],'13'],
 packing:["When do we need one more box?","With 130 g/m² paper, a box holds 19 albums. Including the box, a twentieth would exceed 12 kg. Choose a print run.",'b = ⌈n / 19⌉     t = n − 19(b − 1)',1,160,139,[1,19,20,133,139,160],['1','19','20','133','139','160'],['FIT.02','FIT.03','FIT.04'],'22b']
 }[what];
 let views=D.views.map((v,i)=>'<option value="'+i+'">'+(i+1)+' · '+h(L(v.name))+'</option>').join('');
 const edgetable='<div class="scroll"><table><tr><th>'+('View')+'</th><th>'+('Direction')+'</th><th>'+('What travels')+'</th><th>'+('Rule')+'</th></tr>'+M.edges.map(e=>'<tr><td>'+e.view+'</td><td>'+e.origin+' → '+e.target+((''))+'</td><td>'+((e.value.replaceAll('_',' ')))+'</td><td>'+rules([e.rule])+'</td></tr>').join('')+'</table></div>';

 const fr=M.avf_families.map((a,i)=>'<div class="row stage">'+((a.name))+rules([a.rule])+'</div>').join('');
 const tbl=rows=>'<div class="scroll"><table>'+rows.map(a=>'<tr><td>'+h(a.id??a.row)+'</td><td>'+h(a.label)+'<small>'+h(a.qualification??a.reading)+'</small></td><td>'+a.nodes.map(k=>'<button class="token" data-node="'+k+'">'+k+'</button>').join(' ')+'</td><td>'+a.history.map(n=>'<a href="#stage-'+n+'">'+n+'</a>').join(' ')+'</td></tr>').join('')+'</table></div>';
 $('page').innerHTML=intro('Mathematics 2.0 / R1',('Change the numbers. Check the decision.'),('Choose a calculation. Use the marks below the slider to test the rule at specific values.'),'<div class="inline"><a class="btn cta" href="#formulas">Formula guide →</a><a class="btn" href="#math-index">'+('224 records')+' ↓</a><a class="btn" href="#math-links">'+('Links')+' ↓</a></div>')+
 '<div class="lab"><div class="inline detailBar">'+nav+'</div><div class="split"><div><h2>'+L(lab[0])+'</h2><p>'+L(lab[1])+'</p><div class="eq">'+lab[2]+'</div><b id="lbl"></b><input aria-label="'+L(lnames[what])+'" type="range" id="slide" step="1" min="'+lab[3]+'" max="'+lab[4]+'" value="'+lab[5]+'"><div class="ticks">'+lab[6].map((x,i)=>'<button data-tick="'+x+'">'+lab[7][i]+'</button>').join('')+'</div><div class="actions">'+rules(lab[8])+'<a href="#stage-'+lab[9]+'">'+('Record ')+lab[9]+' ↗</a></div></div><div id="chart"></div></div></div>'+
 '<section id="math-index" class="section"><span class="cap">XML + JSON · Green M2.24</span><h2>'+('Find a rule and inspect the source')+'</h2><p>'+('Open a card for the expression, worked example, scope and exact lines of code. A further link to evidence or review material appears on 103 records.')+'</p>'+
 '<div class="findbar"><input type="search" id="find" placeholder="'+('Search by title, formula or file')+'" aria-label="'+('Find a rule')+'"><select id="sect" aria-label="Section"><option value="">'+('All 25 sections')+'</option>'+Object.keys(M.nodes).map(k=>'<option value="'+k+'">'+k+' · '+h(nlabel(k))+'</option>').join('')+'</select><select id="sts" aria-label="Status"><option value="">'+('All statuses')+'</option>'+Object.entries(stat).map(([k,v])=>'<option value="'+k+'">'+L(v)+'</option>').join('')+'</select><button id="reset">'+('Clear')+'</button></div><div class="muted" id="matches" aria-live="polite"></div><div class="library" id="matchesList"></div></section>'+
 '<section id="math-links" class="section"><span class="cap">'+('Manifest connections')+'</span><h2>'+('What reaches the next participant?')+'</h2><p>'+('Arrows point to the consumer of a result. Each owner retains authority. Dashed lines carry feedback to a later decision. Choose a diagram and follow any numbered link to its rule.')+'</p>'+
 '<div class="findbar"><select id="view" aria-label="Diagram">'+views+'</select></div><div class="panel split" id="linksGraph"></div>'+
 more(('57 connections across profiles'),edgetable)+more(('16 AVF families in source selection'),fr)+more(('26 acceptance criteria'),tbl(M.criteria))+more(('41 application rows'),tbl(M.application_rows))+'</section>';
 function chart(){
  const x=+$('slide').value,fmt=(val,dp=3)=>val.toLocaleString(('en-US'),{maximumFractionDigits:dp}),svg=(s,hi=232)=>'<svg class="plot" viewBox="0 0 520 '+hi+'" aria-hidden="true">'+s+'</svg>';
  const tx=(a,b,str,col='#4b5066',size=15,anchor='middle')=>'<text x="'+a+'" y="'+b+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+col+'" font-weight="600">'+str+'</text>';
  let g='',answer='',msg='';
  if(what==='risk'){
   const w=x/108,v=[435.1+18.9*w,435.6+5.4*w,439],colors=['#6445ad','#00796d','#af6218'],labels=[('Now'),('Ask'),('Fallback')],X=u=>55+435*u,Y=y=>178-20*(y-435);
   $('lbl').textContent=('Weight on the worst tenth')+' · '+fmt(100*w,2)+'%';
   g='<defs><clipPath id="bounds"><rect x="52" y="20" width="441" height="160"/></clipPath></defs>';
   for(let j=435;j<=442;j++){g+='<path d="M55 '+Y(j)+'h435" stroke="#e5e4f3"/>'+tx(42,Y(j)+5,j,'#6a6780',13,'end')}
   let lines=[[435.1,454],[435.6,441],[439,439]];
   lines.forEach(([a,b],i)=>g+='<path clip-path="url(#bounds)" stroke="'+colors[i]+'" stroke-width="3" d="M55 '+Y(a)+'L490 '+Y(b)+'"/>');
   g+='<path stroke="#232541" stroke-dasharray="4 5" d="M'+X(w)+' 18V180"/><circle cx="'+X(w)+'" cy="'+Y(Math.min(...v))+'" r="6" fill="#fff" stroke="#20243b" stroke-width="3"/>'+tx(55,204,'0%')+tx(X(68/108),204,'17/27')+tx(490,204,'100%');
   g=svg(g,218)+'<div class="row">'+labels.map((l,i)=>'<b style="font-size:14px;color:'+colors[i]+'">'+l+' · '+fmt(v[i])+'</b>').join('')+'</div>';
   answer=(x<4?labels[0]:x===4?labels.slice(0,2).join(' = '):x<68?labels[1]:x===68?labels.slice(1).join(' = '):labels[2])+' · '+fmt(Math.min(...v));
   msg=('Lower loss wins. The first two plans tie at 1/27. The fallback joins the lead at 17/27. The plot zooms in on 435 to 443 training cents.');
  }else if(what==='correction'){
   $('lbl').textContent=('Correction')+' · '+x;
   let z=x+100,p=a=>48+(a-92)*26.5;g='<rect x="48" y="60" width="212" height="47" fill="#def3ea"/><rect x="260" y="60" width="212" height="47" fill="#ffe8cd"/><path stroke="#343045" d="M260 45V119"/><circle cx="'+p(z)+'" cy="84" r="9" fill="#5942a4"/>'+tx(p(z),36,z,'#523599',22);for(let i=92;i<=108;i+=4)g+=tx(p(i),136,i);
   g=svg(g,164);answer='100 '+(x>=0?'+':'−')+' '+Math.abs(x)+' = '+z+' · '+(z>100?('Review'):('Within limit'));
   msg=('Try −4, then +2. The SCI.02 example gives 96 and 102, the two results reported in chapter 13.');
  }else{
   const b=Math.ceil(x/19),last=x-(b-1)*19;
   $('lbl').textContent=('Copies')+' · '+x;
   for(let i=0;i<9;i++){let v0=Math.max(0,Math.min(19,x-19*i)),a=22+i*54;g+='<rect x="'+a+'" y="22" width="44" height="114" rx="6" fill="#f3f0ff"/>';for(let j=0;j<v0;j++)g+='<rect x="'+(a+3)+'" y="'+(128-5.45*j)+'" width="38" height="4.4" rx="1" fill="'+(i===b-1?'#03796c':'#7258b3')+'"/>';g+=tx(a+22,160,v0||'·')}
   g=svg(g,180);answer=('Boxes')+' · '+b+' &nbsp; '+('Last box')+' · '+last;
   msg=('Gross mass')+' · '+fmt((596486*x+400000*b)/1000000,6)+' '+('kg')+'. '+(x===139?('The signed estimate put freight at 134 and printing at 1,390, leaving 6 training euros in the budget.'):('Choose 139 to compare with the signed estimate.'));
  }
  $('chart').innerHTML=g+'<div class="readout num" aria-live="polite">'+answer+'</div><p class="muted">'+msg+'</p>'
 }
 $('slide').oninput=chart;document.querySelectorAll('[data-tick]').forEach(b=>b.onclick=()=>{$('slide').value=b.dataset.tick;chart()});chart();
 function graph(){
  const g=D.views[+$('view').value];$('linksGraph').innerHTML='<div>'+g.svg+'</div><div>'+g.edges.map((idx,i)=>{let e=M.edges[idx];return '<div class="row" style="padding:5px;border-bottom:1px solid #eee"><div style="flex:1;font-size:15px"><b>'+(i+1)+'</b> · '+h((e.value.replaceAll('_',' ')))+'<small class="sub">'+e.origin+' → '+e.target+'</small></div>'+rules([e.rule])+'</div>'}).join('')+'</div>'
 }
 $('view').onchange=graph;graph();
 const items=Object.entries(M.records).map(([k,r])=>[k,r,[k,r.name,glossary(k),nlabel(r.node),r.equation,...[...r.code,...r.evidence].map(z=>M.sources[z].path)].join(' ').toLowerCase()]);
 function filter(){
  let q=$('find').value.trim().toLowerCase(),f=$('sect').value,st=$('sts').value;
  const vs=items.filter(([k,r,s])=>(!q||s.includes(q))&&(!f||r.node===f)&&(!st||r.status===st));
  $('matches').textContent=('Found ')+vs.length+(' of 224');
  $('matchesList').innerHTML=vs.map(([k,r])=>'<button data-rule="'+k+'" class="entry"><b>'+k+'</b><span>'+h((r.name))+'</span>'+badge(r.status)+'</button>').join('')||'<p style="padding:20px">'+('Change the search or clear filters.')+'</p>';
  $('matchesList').scrollTop=0
 }
 for(let x of ['find','sect','sts'])$(x).oninput=filter;
 $('reset').onclick=()=>{$('find').value=$('sect').value=$('sts').value='';filter()};
 document.querySelectorAll('[data-node]').forEach(b=>b.onclick=()=>{$('reset').click();$('sect').value=b.dataset.node;filter();$('math-index').scrollIntoView()});filter();
 if(['index','links'].includes(which))requestAnimationFrame(()=>$('math-'+which)?.scrollIntoView())
}


const qEn='Read the XML and JSON from one edition as reference data. Identify the Radik release and commit. Find SCI.02 in both files. Explain what changes with a revised correction, which inputs persist and when review is required. Calculate the example in the XML. Separately report the observation in chapter 13 if you can access it. Distinguish the formula, the observation and your inference. Give rule IDs. For the extended pair include links to code ranges and evidence. Say which sources you actually opened. Then ask which of my own tasks to examine this way.';
function fileBlock(i){
 const f=files[i],kind=i%2?'JSON':'XML',label=i%2?('Machine manifest'):('Mathematical appendix');
 return '<div class="stage"><div class="row"><div><b>'+label+'</b><code class="sub">'+f.name+'</code></div><button class="cta" data-download="'+i+'">'+ico('try')+kind+' · '+Math.round(f.size/1000)+' '+('kB')+'</button></div></div>'
}
function aiView(){
 $('page').innerHTML=intro('Green M2.24 / R1',('Explore Radik with your own AI'),('Choose one pair and attach both files to a single message. XML holds the mathematics. JSON maps the connections. A rule ID ties the two together.'))+
 '<div class="grid2"><article class="tone"><span class="cap">'+('01 / Explore')+'</span><h2>'+('How does it work?')+'</h2><p>'+('The compact pair contains all 224 entries, examples and the map of dependencies. Start here to discuss your task.')+'</p>'+fileBlock(0)+fileBlock(1)+'</article>'+
 '<article class="panel"><span class="cap">'+('02 / Audit')+'</span><h2>'+('Where was it checked?')+'</h2><p>'+('The same mathematics with 782 source ranges. Use the ID to trace a rule to its implementation, checker or recorded result.')+'</p>'+fileBlock(2)+fileBlock(3)+'</article></div>'+
 '<section class="section"><div class="row"><h2>'+('A first question for your model')+'</h2><button id="copy">'+('Copy question')+'</button></div><div class="prompt" id="prompt">'+(qEn)+'</div><div class="actions">'+rules(['SCI.02'])+'<a href="#stage-13">'+('Compare with the trial')+' →</a><a href="#math-index">'+('Pick a different rule')+' →</a></div></section>'+
 '<section class="section">'+(document.body.dataset.web?'<div class="actions">'+ext(gh+'/tree/green-m2.24-math-r1/specs/mathematics-2.0','GitHub · R1')+ext(gl+'/-/tree/green-m2.24-math-r1/specs/mathematics-2.0','GitLab · R1')+'<a href="./r1/SHA256SUMS.txt" download>SHA-256</a><a href="/read-with-ai/">Read with AI</a></div>':'')+more(('What can I check in a chat?'),'<p>'+('Ask for the record status and arithmetic. In SCI.02 the illustrative mean is 100. With −4 the result is 96, with +2 it is 102. The experiment used a different mean. Compare both sets of inputs in the account of trial 13.')+'</p><p>'+('Reading the targets requires access to the linked documents. For a small context window, start with one section and the records it refers to.')+'</p>')+
 more(('Version, sizes and SHA-256'),'<p>Green M2.24 · '+ext(gh+'/commit/'+release,release)+'</p>'+files.map(f=>'<div class="stage"><code>'+f.name+' · '+f.size+' B<br>'+f.sha+'</code></div>').join(''))+'</section>';
 $('copy').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText($('prompt').textContent);ok=true}catch{let r=document.createRange();r.selectNodeContents($('prompt'));getSelection().removeAllRanges();getSelection().addRange(r);try{ok=document.execCommand('copy')}catch{}}
 $('copy').textContent=ok?('Copied'):('Selected · ⌘C or Ctrl+C')};
 document.querySelectorAll('[data-download]').forEach(b=>b.onclick=()=>{
 const f=files[+b.dataset.download];
 if(!f.bytes){let a=document.createElement('a');a.href='./r1/'+f.name;a.download=f.name;a.click();return}
 const raw=atob(f.bytes),bytes=Uint8Array.from(raw,k=>k.charCodeAt(0)),url=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));
 const a=document.createElement('a');a.href=url;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),45000)
 })
}
function homeView(){
 let mini='<svg viewBox="0 0 524 288" aria-hidden="true">'+shine+'<g stroke="#7866bf" stroke-width="2" fill="none"><path d="M92 80Q192 81 262 141T430 80M92 210Q208 207 262 141T430 210"/><path d="M430 210Q264 320 92 210" stroke-dasharray="6 6" stroke="#00786d"/></g>';
 for(let [x,y,a,c]of [[92,72,'ira',0],[92,203,'flask',1],[262,142,'calc',3],[430,72,'leo',0],[430,203,'check',1]])mini+='<g transform="translate('+x+','+y+')">'+medallion(a,c,x===262?53:42)+'</g>';
 mini+='</svg>';
 $('page').innerHTML='<section class="hero"><div><span class="cap">Radiolaria OS &nbsp; / &nbsp; Green M2.24</span><h1>'+('Mathematics 2.0 guide')+'</h1><p>'+('With Radik you can share part of a task, check the result and pick up where you left off. Change one condition and see whose decision it affects.')+'</p><div class="actions"><a class="btn cta" href="#map">'+('Explore the decision map')+' →</a><a class="btn" href="#try">'+('Get Green for Mac')+'</a></div><small class="sub">'+('Apple silicon · 39.7 MB · The first exercise runs locally')+'</small></div><div class="board">'+mini+'</div></section>'+
 '<section><h2>'+('Three maps of Radiolaria')+'</h2><div class="grid3">'+
 [[('Core Architecture'),('How does one request become work for several contributors? Who checks the result?'),host+'/understand/one-request/atlas/'],['MultiRoot',('How do independent owners exchange results while keeping control of their decisions?'),host+'/understand/multiroot/#network'],[('What changes the decision?'),('Move a meeting, revise a measurement or give Radik new evidence. Follow the change down to the formula.'),'#map']].map(([a,b,url],i)=>'<article class="maplink '+(i===2?'act':'')+'"><span class="cap">0'+(i+1)+' / '+['Radiolaria OS','MultiRoot',('Mathematics 2.0')][i]+'</span><h3>'+a+'</h3><p>'+b+'</p><a href="'+url+'" '+(i<2?'target="_blank" rel="noopener noreferrer"':'')+'>'+('Open map')+(i<2?' ↗':' →')+'</a></article>').join('')+'</div></section>'+
 '<div class="grid2 section"><article class="tone"><span class="cap">Milestones · Green M2.24</span><h2>'+('139 albums. Can we make the budget?')+'</h2><p>'+('Seven full boxes and six albums left over. Box eight changes the quote. See how the calculation reached the customer.')+'</p><div class="actions"><a href="#stage-22b">'+('Read the story')+'</a><a href="#math-packing">'+('Change the print run')+'</a><a href="#history">'+('All 24 chapters')+'</a></div></article><article class="panel"><span class="cap">'+('Online game · R8-RC3 en.1')+'</span><h2>'+('Open a shop. Give a friend one word.')+'</h2><p>'+('Two Macs, imaginary goods and a shared directory. Can your friend find a price and show it after you close the shop?')+'</p><div class="actions">'+ext(gh+'/blob/green-r8-rc3-en.1/docs/public/green-r8-rc3/README.md',('Two-player guide'))+'<a href="/radik/download/#r8-shop">'+('R8 downloads')+'</a></div></article></div>'
}

function historyView(openStage=''){
 const pad=n=>String(n).padStart(2,'0'), lang=('en');
 const norm=s=>String(s).toLowerCase().replace(/[-‐‑–—]/g,'').trim();
 const all=D.stories, byID=Object.fromEntries(all.map(s=>[s.id,s]));
 const titles=D.titles;
 const groups=Array.from({length:24},(_,i)=>{
  const key=pad(i+1), rows=all.filter(x=>x.ch===key);
  if(key==='20')rows.unshift(rows.pop());
  return {key,rows,title:titles[key]?L(titles[key]):rows[0][lang+'_title']};
 });
 const notes={
  '00':"Starting observation. Chapter 09 reports the same crossing of the 0.08 threshold.",
  '14b':"Synthetic test of the checker. Chapter 14 also covers the first live run.",
  'R2':"Live run R2. Its records stay separate from the comparison in chapter 20.",
  '20d':"This exercise tested the scoring method. Chapter 20 describes a separate pilot with automatic scoring."
 };
 const filters=[
  ["All chapters",()=>true],
  ["Choice and risk",k=>[2,5,8,9,11,23].includes(+k)],
  ["Memory and recovery",k=>[1,3,4,9,10,12,13,14,15,17,19,22,24].includes(+k)],
  ["Model studies",k=>[1,5,6,7,14,15,16,17,18,20].includes(+k)],
  ["Applications",k=>[2,9,10,11,12,13,14,19,21,22,23].includes(+k)],
  ["Installation and release",k=>[6,18,22,23,24].includes(+k)]
 ];
 // The baseline precedes counts.csv. Each numbered bar takes the last row for that passage.
 const totals=[11,12,15,17,17,17,18,18,18,18,18,19,19,19,19,19,19,19,19,19,19,19,21,22,22];
 const current=String(openStage).toUpperCase().replace(/^([0-9]{2})([A-D])$/,(_,n,c)=>n+c.toLowerCase()).replace('AUTO-1','AUTO1');
 const chapter=byID[current]?.ch||current;
 const hint=i=>{
  const pos=pad(i), name=i===0?byID['00'][lang+'_title']:groups[i-1].title;
  const label=i===0?('Baseline'):('Chapter ')+pos;
  return label+' · '+name+' · '+(i===6?'17 → 18':i===22?'19 → 21':totals[i])+' / 22';
 };
 const bars=totals.map((n,i)=>{
  const k=pad(i), selected=(current==='00'?'00':chapter)===k;
  return '<a href="#stage-'+k+'" data-hbar="'+i+'" aria-label="'+h(hint(i))+'" title="'+h(hint(i))+'"'+(selected?' aria-current="step"':'')+'><b style="height:'+n*5+'px;'+(selected?'background:var(--green)':'')+'">'+n+'</b><span>'+k+'</span></a>';
 }).join('');
 const csv='https://github.com/AAkhtanin/radiolaria-radik/blob/'+M.release.commit+'/docs/public/green-m2.24/history/counts.csv';
 const foot=('Hover or select a bar. 00 marks the starting point.');
 const pilot=()=>{
  const table=[
   ["Phrases in complete pairs",'13 / 14','13 / 14'],
   ["Meaning and exact quote",'13 / 13','13 / 13'],
   ["Conditional next step",'13 / 13','13 / 13'],
   ["Tokens in complete pairs",('14,077'),('37,071')],
   ["Median time per completed phrase",('74.154 s'),('178.690 s')],
   ["Confirmed requests in the session",'13','40']
  ];
  return '<div class="scroll"><table class="num"><thead><tr><th>'+('AUTO-1 · one Mac')+'</th><th>'+('Direct')+'</th><th>'+('Three roles')+'</th></tr></thead><tbody>'+table.map(([k,a,b])=>'<tr><td>'+L(k)+'</td><td>'+a+'</td><td>'+b+'</td></tr>').join('')+'</tbody></table></div><p class="sub">'+('On the final pair, the first role replied. Dispatch to the second role remained uncertain. The critic and direct route never ran. Across all 14 pairs, the gap could move by up to 1/14 in either direction. This pilot established no winner.')+'</p>';
 };
 const story=(s,multi)=>{
  const scene=D.sc.find(v=>v.stage===s.id||(s.id==='00'&&v.id==='flight'));const labID={'13':'correction','22b':'packing','05':'risk'}[s.id];
  const fx={'02':['source','Compare the sources'],'08':['product','Change the units'],'00':['stability','Check stability'],'09':['stability','Check the threshold']}[s.id];const lab=s.id==='AUTO1'?'AUTO-1':s.id;
  return '<article class="story" id="hp-'+s.id+'" style="scroll-margin-top:20px">'+
   (multi?'<span class="cap">'+lab+'</span><h4>'+h(s[lang+'_title'])+'</h4>':'')+
   (notes[s.id]?'<span class="sub">'+h(L(notes[s.id]))+'</span>':'')+
   '<p>'+h(s[lang])+'</p>'+(s.id==='AUTO1'?pilot():'')+
   '<div class="actions">'+(scene?'<a class="btn" href="#map-'+scene.id+'">'+('Explore')+' · '+h(L(scene.title))+' ↗</a>':'')+
   (fx?'<a class="btn" href="#formulas-'+fx[0]+'">'+fx[1]+' →</a>':'')+(labID?'<a class="btn" href="#math-'+labID+'">'+('Change the numbers')+'</a>':'')+'<a class="tiny" href="#stage-'+s.id+'">'+('Permalink')+' · '+lab+'</a></div>'+
   '<div class="inline" style="margin-top:12px"><small>'+('Related rules')+'</small>'+rules(s.rules)+'</div></article>';
 };
 const sections=groups.map(({key,title,rows})=>{
  const count=rows.length>1?' <em>× '+rows.length+'</em>':'';
  return '<details class="passage" id="hc-'+key+'"'+(chapter===key?' open':'')+'><summary><span class="no">'+key+'</span><span>'+h(title)+count+'</span></summary><div>'+rows.map(s=>story(s,rows.length>1)).join('')+
   '<div class="inline" style="padding-top:4px"><small>'+('Published chapter ')+key+'</small>'+chlink(key)+'</div></div></details>';
 }).join('');
 $('page').innerHTML=intro(('17–21 December 2026 · Mathematics 2.0'),('The story behind 24 milestones'),
 ('Who gets the last slot? When should you ask one more question? Follow 33 stories to see what changed a decision and what survived a restart.'))+
 '<div class="tone"><div class="row"><h3>'+('From 11 to 22 verified criteria')+'</h3>'+ext(csv,'counts.csv')+'</div>'+
 '<p>'+('Each bar counts criteria verified locally by the end of a stage. Chapter 06 fixed a launch failure. Chapter 22 checked a packing calculation.')+'</p>'+
 '<div class="ribbon" id="hbars">'+bars+'</div><div id="hhint" class="muted" style="min-height:1.5em">'+foot+'</div></div>'+
 '<div id="hfilters" class="filters">'+filters.map(([n],i)=>'<button data-hf="'+i+'" aria-pressed="'+(i===0)+'">'+L(n)+'</button>').join('')+'</div>'+
 '<div class="findbar"><input type="search" id="hfind" aria-label="'+('Search history')+'" placeholder="'+('Chapter, topic or rule. Try SCI.02')+'"><button id="hclear">'+('Reset')+'</button><button id="hexpand">'+('Expand all')+'</button></div>'+
 '<div role="status" class="muted" id="hhits"></div><div id="hlist">'+sections+'</div>'+
 '<div class="stage"><h3>'+('After release')+'</h3><p>'+('The next check under §6.3 is an independent installation. A new participant will start with a clean copy, find the grounds for a decision and read the same receipt after restarting.')+'</p></div>';
 let active=0;
 const pageList=$('hlist'), details=Array.from(pageList.children), input=$('hfind');
 const visible=()=>details.filter(x=>!x.hidden);
 const setLabel=()=>{if(!pageList.isConnected)return;const shown=visible();$('hexpand').disabled=!shown.length;$('hexpand').textContent=shown.length&&shown.every(x=>x.open)?('Collapse all'):('Expand all')};
 const index=groups.map(g=>norm([g.key,g.title,...g.rows.flatMap(s=>[s.id,s.en_title,s.en,...s.rules])].join(' ')));
 const find=()=>{
  const words=norm(input.value).split(/\s+/);
  groups.forEach((g,i)=>details[i].hidden=!filters[active][1](g.key)||words.some(w=>!index[i].includes(w)));
  const n=visible().length;
  $('hhits').textContent=n?('Chapters found · ')+n+' / 24':('No matches. Change the search or reset the filter.');
  $('hfilters').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
  setLabel();
 };
 $('hfilters').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{active=i;find()});
 input.oninput=find;
 $('hclear').onclick=()=>{input.value='';active=0;find();input.focus()};
 $('hexpand').onclick=()=>{const list=visible(),op=!list.every(x=>x.open);list.forEach(x=>x.open=op);setLabel()};
 pageList.addEventListener('toggle',setLabel,true);
 const hb=$('hbars'),msg=$('hhint');
 hb.querySelectorAll('a').forEach(b=>{
  b.onmouseenter=b.onfocus=()=>{msg.textContent=hint(+b.dataset.hbar)};
  b.onmouseleave=b.onblur=()=>{msg.textContent=foot};
  b.onclick=()=>{if(location.hash===b.hash){input.value='';active=0;find();jump(b.hash.slice(7))}};
 });
 const jump=id=>{
  const group=$('hc-'+(byID[id]?.ch||id));if(!group)return;
  group.open=true;
  const target=byID[id]&&byID[id].id!==byID[id].ch?$('hp-'+id):group;
  requestAnimationFrame(()=>{if(target?.isConnected)target.scrollIntoView({block:'start'})});
 };
 find();
 if(current)jump(current);
}

function tryView(){
 const a = D.assets, mac=a.find(f=>f.name==='Green-M2.24-Mac-arm64.zip');
 const label={
  'Green-M2.24-Mac-arm64.zip':('Mac client for your first task'),
  'Green-M2.24-Debian-arm64.zip':('Service in a local container'),
  'Green-M2.24-Owner-Mac-arm64.zip':('Owner window for the service'),
  'Green-M2.24-Milestones-EN.zip':('24 reports and offline checker'),
  'Green-M2.24-Full-EN.zip':('All components and guides'),
  'SHA256SUMS':('Checksums for the five archives')
 };
 const links=(path)=>ext('https://github.com/AAkhtanin/radiolaria-radik/blob/'+M.release.commit+'/'+path,'GitHub')+' · '+ext('https://gitlab.com/radiolaria/radik/-/blob/'+M.release.commit+'/'+path,'GitLab');
 const guide=(name)=>links('docs/public/green-m2.24/'+name);
 const editions='<div class="grid2">'+a.map(f=>'<article class="rail" style="min-width:0"><span class="cap">'+label[f.name]+'</span><b style="overflow-wrap:anywhere">'+h(f.name)+'</b><div class="inline">'+ext(f.github,'GitHub')+ext(f.gitlab,'GitLab')+'<small>'+f.bytes.toLocaleString(('en-US'))+(' bytes')+'</small></div><small class="sub">SHA-256</small><code style="display:block">'+h(f.sha256)+'</code></article>').join('')+'</div>';
 const card=(tag,title,body,foot)=>'<article class="panel" style="min-width:0"><span class="cap">'+tag+'</span><h3 style="margin-top:6px">'+title+'</h3><p>'+body+'</p><div class="actions">'+foot+'</div></article>';
 const step=(num,title,body)=>'<section class="stage"><h3><span class="capsNum" style="color:var(--purple)">'+num+' / </span>'+title+'</h3><p>'+body+'</p></section>';
 $('page').innerHTML=intro('Green M2.24 · Apple silicon',('Check your first decision'),('Set up a sample item, compare two stock levels and quit. After restarting, find the same record. The exercise runs on your Mac without sign-in, payment or a model call.'))+
 '<div class="grid2"><div class="lab" style="min-width:0"><span class="cap">'+('Start with one ZIP')+'</span><h2>Green · Mac ARM64</h2>'+
 '<p>'+('Use a Mac with Apple silicon, current macOS, Terminal, a browser, system OpenSSL and sandbox-exec.')+'</p>'+
 '<div class="actions"><a class="btn cta" href="'+h(mac.github)+'" rel="noopener noreferrer" target="_blank">'+('Download · 39.71 MB')+' ↓</a>'+ext(mac.gitlab,('GitLab mirror'))+'</div>'+
 '<div class="actions"><small>'+('Mac guide')+'</small>'+guide('MAC.md')+'</div></div>'+
 '<div class="tone" style="min-width:0"><span class="cap">'+('Request one unit')+'</span><h2>'+('What will the rule offer?')+'</h2>'+
 '<div class="pair">'+[2,0].map(q=>'<div class="rail"><small>'+('In stock · ')+q+'</small><div class="bignum">'+(q?1:0)+'</div><small>'+('available to offer')+'</small></div>').join('')+'</div>'+
 '<div class="actions">'+rules(['TRADE.01'])+'<small>'+('Two of the six stock checks')+'</small></div></div></div>'+
 '<section class="section"><h2>'+('From download to a second reading')+'</h2>'+
 step('01',('Verify the download'),('Run this command in Terminal from the download folder. Match the output to the SHA-256 below.')+
 '</p><div class="rail" style="margin:12px 0"><code>shasum -a 256 '+h(mac.name)+'</code><small class="sub">SHA-256</small><code style="display:block">'+h(mac.sha256)+'</code></div><p>'+
 ('If it matches, extract the ZIP into a new private folder outside synced storage. Keep the folder together. If macOS blocks the launch, stop and leave system protections enabled.'))+
 step('02',('Open Home'),('Open <code>Manage.command</code> and enter <code>verify</code>. Once it passes, open <code>Mac_client/Open Green.command</code> and keep Terminal open. Read the local policy. If you agree, select <b>Set up this Green installation</b>. Home may still show the Private RC1 label. Leave sign-in and Allow untouched.'))+
 step('03',('Set up an item and inspect its rule'),'<b>Personal Green → Find or publish a service → Publish or manage my service → Set up one item</b></p><p>'+
 ('Fill in the fields in order.')+' <code>Meadow Pantry</code> · <code>barley</code> · <code>Barley</code> · <code>Dry barley</code> · <code>2</code>.</p><p>'+
 ('Select <b>Review item → Examine this item</b>. Note the first 12 characters of the ID in <b>Exam complete</b>. For the item you examined, choose <b>Admit this item locally</b>. Under <b>Local services &amp; receipts → Package and exam details</b>, compare the two stock levels. The item stays local.'))+
 step('04',('Compare the two readings'),('Choose <b>Quit cockpit</b>. Once Terminal finishes, open <code>Record.command</code>. Match <code>Local decision</code> to the ID you noted and save the <code>receipt</code> hash. Reopen the same case with <code>Open Green.command</code>, find the original item, quit and read the record again. Both identifiers should match the first reading.'))+
 '</section>'+more(('All six release files and SHA-256 checksums'),editions)+
 '<section class="section"><h2>'+('What to try next')+'</h2><div class="grid2">'+
 card('M2.24 · Debian ARM64 + Owner',('Run a local service'),('The seller and visitor run in one Docker container. The owner uses a separate window on the Mac. You need both kits and a compatible image. See the platform guide for prerequisites.'),guide('PLATFORMS.md'))+
 card('Green 21.3-r05',('Play with two friends'),('In Online Pizzeria, each player uses a separate installation on an Apple silicon Mac. Join one room, choose roles and follow an order. The game guide links to its own release.'),ext('/radik/play/',('Game guide')))+
 card('Green 21.2 / 21.3',('Compare two recorded orders'),('In the field trial, three people on three Macs across three networks kept 11 signatures. In the second trial, three installations on one Mac made nine live model calls. The saved answers and order reopened after a restart.'),links('docs/public/evidence/green-field-and-live/README.md'))+
 card(('For authors · M2.24'),('Bring your own rules'),('Start with an input, the expected answer and a case that should fail. A package author can define a rule in a supported format. For a new kind of calculation, a developer adds the computation and a check for its result.'),links('source/green-m2.24/mac/Mac_client/candidate/app/home_domain_package.py'))+
 '</div></section><div class="actions"><a href="#faq">'+('FAQ')+'</a><a href="#history">'+('Engineering history')+'</a></div>';
}
function faqView(){
 const items=[
 [('What can I use Radik for?'),('Work on a shared task while each participant sets their own terms. In a local trial, a colleague revised one correction. The original readings stayed the same, but the result moved from 96 to 102. You can trace why it needed review.'),rules(['SCI.02'])],
 [('Can I explore before installing?'),('Choose a task on the map and change a condition. The switches show recorded outcomes. In the math view, adjust the risk weight to see the calculation change.'),'<a href="#map">'+('Map')+'</a><a href="#math">'+('Math')+'</a>'],
 [('Which file do I need first?'),('For the local task on an Apple silicon Mac, the client ZIP includes the runtime. Verify its SHA-256 and extract it in a new folder separate from your old installation.'),'<a href="#try">'+('Download and start')+'</a>'],
 [('How do I know it worked?'),('Request one unit. With two in stock the rule offers one. With none, it offers zero. Compare the decision ID and receipt hash after restart. Both should match.'),rules(['TRADE.01'])],
 [('Do I need an AI account?'),('The first exercise runs offline. In a separate study a model helped interpret an instruction. Sharing input with an external provider requires sign-in and consent. The owner decides whether to act.'),chlink('20')],
 [('Can I bring my own rules?'),('A form lets you change inputs. A supported package format lets an author define a rule. A new type of calculation needs code and a check for the result. The Mac walkthrough covers one-unit stock requests.'),'<a href="#try">'+('For authors')+'</a>'],
 [('Can people work together online?'),('The Green 21.2 trial spanned three networks. The multiplayer game uses its own 21.3-r05 release. In the M2.24 Debian exercise the service and visitor share one container.'),'<a href="#try">'+('Kits and game')+'</a>'],
 [('How can I check a result?'),('Read the conditions in a numbered report. Open the rule and its source. An illustration may use different inputs. To check the published arithmetic offline, download Milestones and run <code>python3 -ISB verify.py</code> from the script folder with Python 3.10 or later.'),'<a href="#history">'+('Read the reports')+'</a>'],
 [('Which files should I give my AI assistant?'),('Start with the compact XML and JSON pair. Ask for the rule, its inputs and who can authorize the next step. For source lines and checksums, use the extended pair.'),'<a href="#ai">'+('Files and prompt')+'</a>'],
 [('What should I record in an independent check?'),('Write down the expected result before you try it. Record the version, platform, input, observed result, help received and first mismatch. Keep session links, personal information and credentials private.'),chlink('24')]
 ];
 $('page').innerHTML=intro('Radik · Green M2.24',('Frequently asked questions'),('Choose a question to see the answer and the next step.'))+items.map(([q,answer,nav])=>more(q,'<p>'+answer+'</p><div class="actions">'+nav+'</div>')).join('');
}

const formulaTopics=[
 ['pareto','Pareto frontier','Which offers are worth keeping?','a ≻ b  ⇔  ∀i, uᵢ(a) ≥ uᵢ(b)  and  ∃j, uⱼ(a) > uⱼ(b)','Compare the same two participants across three possible agreements. Each axis is one person’s gain above a fallback of zero. A point further up and to the right is better for both.','GT.01 GT.02 GT.03 GT.04','08'],
 ['product','Bargaining','Can a change of units change the winner?','P(x) = ∏ᵢ max(1, gᵢ(x))    ·    gᵢ(x) = uᵢ(x) − dᵢ','The released bargaining rule uses a Nash-style product with a floor of one. Rescale only the first participant’s gains. Both offers stay on the Pareto frontier. Watch the product.','GT.03 GT.04 GT.05 GT.06 GT.11','08'],
 ['stability','Stability','Would one participant gain by switching?','Dᵢ = maxₐ [uᵢ(T(s₋ᵢ, a)) − uᵢ(T(s))]','Hold everyone else’s action fixed. Compare the best one-person gain with the allowed tolerance ε. This is the finite ε-Nash test. A single excess settles the question, while a pass needs complete coverage for every participant.','GT.07 GT.08 AIR.09 AIR.10','09'],
 ['source','Source choice','Who gets the only question?','Sledger = 9/4 + H    ·    Saudit = 12/4','An order lists twelve filters. The receipt lists ten. Give Radik one question and 27 credits. Earlier results can change which source ranks first, even when the two sources give the same answer.','WATER.02 WATER.11 WATER.12 WATER.13 WATER.14 WATER.16','02']
];
const trails=[
 ['GT.03','Pareto dominance','Which offers can be removed without a trade-off?','Compare each pair on the same set of participants. Only the frontier of individually acceptable offers goes to bargaining.','GT.02 GT.04','formulas-pareto'],
 ['GT.04','Nash-style bargaining','How should joint gains be compared?','Measure gains against each person’s fallback. The fixed floor gives a zero gain a factor of one. GT.11 describes the strict positive-gain comparison.','GT.05 GT.11','formulas-product'],
 ['GT.07','Unilateral deviation','Can someone do better alone?','Compare one legal move at a time. A better outcome may require several people to move together. This test examines one participant at a time.','GT.08 GT.09 AIR.10','formulas-stability'],
 ['WATER.12','AVF and past results','When does earlier experience change the next question?','A checked change in bargaining gains can contribute to the history term H. The source score then influences dispatch. Across 16 families, some rules screen sources and others reserve a chance to explore.','WATER.11 WATER.13 WATER.14 WATER.16','formulas-source'],
 ['RISK.05','Tail risk and CVaR','How much weight should costly outcomes carry?','Rank loss distributions using a weighted average of mean loss and mean loss in the upper tail. Test the two-plan crossover at 1/27, then check every available plan.','RISK.06 RISK.08 RISK.12','math-risk'],
 ['ASK.02','Minimax regret','What if the owner’s preference is still unclear?','For each possible preference, compare the plan with its best alternative. Minimise the largest gap. The next rule scores a question by how much of that gap it can remove.','ASK.01 ASK.03 ASK.04','rule-ASK.03'],
 ['MESH.06','Dependency closure','Which work needs to run again?','Follow the links from a changed source until the affected set stops growing. Check the validity of any work considered for reuse.','MESH.01 MEM.11 MEM.12','stage-22a'],
 ['MEM.15','Memory ranking','Which prior result is worth retrieving?','Add weighted evidence and subtract penalties. Eligibility is checked separately. The next step evaluates each eligible candidate.','MEM.14 MEM.16 MEM.17','math-links'],
 ['K.16','Calibration','How far should a verified outcome move a rating?','Use one eighth of the gap between outcome and expectation. Round the update, then clamp the rating. K.17 converts the updated evidence into a half-life.','K.15 K.17 K.23','rule-K.17'],
 ['LIMIT.01','Conservation of a budget','Where did the remaining allowance go?','Follow the same allowance through spending, holds and free funds. A request awaiting a result can still tie up part of the budget.','LIMIT.02 LIMIT.04 LIMIT.06','stage-04'],
 ['SCI.02','Correction of measurements','Does a revision call for a second look?','Add the revised correction to the recipient’s unchanged mean. Exactly at the limit, the result stays within bounds.','SCI.01 SCI.03','math-correction'],
 ['FIT.03','Integer packing','When does the last box change the quote?','Divide the number of copies by the allowed stack size and round up. Add each box’s own weight, then round the total shipment weight up once.','FIT.02 FIT.04','math-packing'],
 ['SENSE.02','Recovery thresholds','When can an alert clear?','Collect at least three valid reading pairs. Each channel must span at least 30 seconds, with no gap over 15 seconds.','SENSE.01 SENSE.03','map-signal'],
 ['MORE.02','Scheduling','Can all three sessions fit?','Keep combinations within budget and compare the total shift first, then price, then slot identifiers.','MORE.01','map-schedule'],
 ['SEAT.02','Quadratic optimisation','Should friends sit together or mix?','Change the pair objective while keeping the hard seating constraints. The penalty scale depends on how many friendship pairs the rule counts.','SEAT.01 SEAT.03','rule-SEAT.01']
];
const glossary=k=>trails.filter(x=>x[0]===k||x[4].split(' ').includes(k)).map(x=>x.slice(1,3).join(' ')).join(' ');
const jumpFormula=k=>formulaTopics.filter(x=>x[5].split(' ').includes(k)).map(x=>'<a href="#formulas-'+x[0]+'">'+x[1]+' →</a>');
function formulasView(id){
 let part=formulaTopics.find(p=>p[0]===id)||formulaTopics[0],listing=id==='list'||id==='methods';
 const head=intro('Mathematics 2.0 / Reference 2.0-r1','From a formula to a decision','Choose a method, change one condition and follow the result to the rule and its source.');
 const nav='<nav class="fnav" aria-label="Formula guide">'+[...formulaTopics.map(a=>a.slice(0,2)),['methods','15 methods'],['list','All 224 records']].map(([k,n])=>'<a class="btn" '+(k===(listing?id:part[0])?'aria-current="page"':'')+' href="#formulas-'+k+'">'+n+'</a>').join('')+'</nav>';
 let el=$('page');el.innerHTML=head+nav;
 if(id==='methods'){
  el.insertAdjacentHTML('beforeend','<h2>What would you like to check?</h2><div class="mgrid">'+trails.map(([key,label,q,desc,links,href])=>'<article class="panel"><div class="row"><span class="cap">'+label+'</span>'+badge(M.records[key].status)+'</div><h3>'+q+'</h3><p>'+desc+'</p><div class="eqbox">'+h(M.records[key].equation)+'</div><div class="inline">'+rules([key,...links.split(' ')])+'</div><a href="#'+href+'">'+(href.startsWith('stage')?'Read the trial':href.startsWith('rule')?'See related rule':'Explore this method')+' →</a></article>').join('')+'</div>');
  return;
 }
 if(id==='list'){
  el.insertAdjacentHTML('beforeend','<div class="row"><h2 style="margin:0">Equations and rules</h2><a href="#ai">Get the XML and JSON →</a></div><p>Symbols are local to each rule. Select an ID for definitions, examples, evidence and code.</p><div class="findbar"><input id="fQuery" type="search" placeholder="Try Nash, Pareto, AVF or GT.07" aria-label="Search equations"><select id="fSection" aria-label="Section"><option value="">All 25 sections</option>'+Object.entries(M.nodes).map(([k,v])=>'<option value="'+k+'">'+k+' · '+h(v.label)+'</option>').join('')+'</select><button id="fReset">Clear</button></div><b id="fCount" aria-live="polite"></b><div id="formulaList"></div>');
  const draw=()=>{let q=$('fQuery').value.toLowerCase().trim(),sect=$('fSection').value,rows=Object.entries(M.records).filter(([k,v])=>(!sect||sect===v.node)&&[k,v.name,v.equation,v.rule,v.inputs,glossary(k),nlabel(v.node)].join(' ').toLowerCase().includes(q));$('fCount').textContent=rows.length+' of 224 records';
   $('formulaList').innerHTML=rows.map(([k,v])=>'<article class="frow"><div><div class="inline">'+rules([k])+badge(v.status)+'</div><h3>'+h(v.name)+'</h3></div><div><div class="eqbox">'+h(v.equation)+'</div><p>'+h(v.rule)+'</p></div></article>').join('')||'<p>Try a shorter term or choose all sections.</p>'};
  $('fQuery').oninput=$('fSection').onchange=draw;$('fReset').onclick=()=>{$('fQuery').value=$('fSection').value='';draw()};draw();return
 }
 const [key,name,q,eq,desc,links,chapter]=part;
 const opts={pareto:['All offers','Keep the frontier'],product:['Original units','Double the first scale'],stability:['Before','Repeat one record','Two distinct records'],source:['No history','Gain history only','All three channels','Fresh audit · tie']}[key];
 const eqhtml=key==='source'?'S<sub>ledger</sub> = 9/4 + H &nbsp; · &nbsp; S<sub>audit</sub> = 12/4':h(eq);
 el.insertAdjacentHTML('beforeend','<section class="lab flab"><div class="cap">'+({pareto:'GT.03 · Worked example',product:'GT.05 · Scale test',stability:'GT.08 · Recorded threshold',source:'WATER.13 · Fixed age and fresh quote'}[key])+'</div><h2>'+q+'</h2><div class="fsplit"><div><p>'+desc+'</p><div class="eqbox" id="activityEq">'+eqhtml+'</div><div class="foptions">'+opts.map((label,i)=>'<button data-fx="'+i+'" aria-pressed="false">'+label+'</button>').join('')+'</div><div id="fAnswer" aria-live="polite"></div></div><div id="fGraphic"></div></div><div class="ffoot"><div class="inline">'+rules(links.split(' '))+'</div><a href="#stage-'+chapter+'">'+(key==='pareto'?'Bargaining in chapter 08':'Read chapter '+chapter)+' →</a></div></section><div class="inline fmore"><a href="#formulas-methods">Explore 15 methods →</a><a href="#formulas-list">Browse every formula and rule →</a><a href="#math-links">Follow the connections →</a></div>');
 function draw(i){
  document.querySelectorAll('[data-fx]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.fx===i)));
  let chart='',lead='',text='';
  const colors=['#6141ad','#087665','#a85112'];
  const bar=(label,v,w,c=0)=>'<div class="fbar"><div class="row"><b>'+label+'</b><strong>'+v+'</strong></div><div><div style="width:'+w+'%;background:'+colors[c]+'"></div></div></div>';
  const points=(x,y,n,c,off)=>'<g opacity="'+(off?0.45:1)+'"><circle cx="'+x+'" cy="'+y+'" r="8" fill="'+colors[c]+'" stroke="white" stroke-width="2"/><text x="'+x+'" y="'+(y-17)+'" fill="'+colors[c]+'" text-anchor="middle" font-weight="700">'+n+'</text></g>';
  if(key==='pareto'){
   lead=i?'B and C survive.':'Compare A with B.';
   text=i?'B gives the first person one more unit than A at no cost to the second. Moving from B to C helps the first person and costs the second one unit. Neither dominates the other.':'The first person gains 1, 2 or 3. The second gains 4, 4 or 3. Could you help one person while leaving the other at least as well off? Remove any offer you can improve that way.';
   chart='<svg role="img" aria-label="A at 1,4 is dominated by B at 2,4. C at 3,3 makes a trade-off." viewBox="0 0 412 284"><text x="16" y="22">Second person’s gain</text><g stroke="#dfdcea" stroke-width="1">'+[0,1,2,3,4].map(j=>'<path d="M44 '+(232-j*39)+' H389"/><path d="M'+(44+j*83)+' 40V232"/>').join('')+'</g><path d="M44 38V232H390" stroke="#6e6b83" fill="none"/>'+[0,1,2,3,4].map(j=>'<text x="25" y="'+(237-j*39)+'">'+j+'</text><text x="'+(39+j*83)+'" y="251">'+j+'</text>').join('')+'<text x="245" y="277">First person’s gain</text>'+(i?'<path d="M44 76H210V115H293V232H44Z" fill="#087665" opacity=".06"/><path d="M210 76V115H293" fill="none" stroke="#087665" stroke-width="2" stroke-dasharray="5 4"/><path d="M140 76H191m-7 -6 7 6 -7 6" stroke="#6141ad" stroke-width="2" fill="none"/><text x="106" y="182" font-weight="650" fill="#087665">B and C remain</text>':'')+points(127,76,'A (1, 4)',0,i)+points(210,76,'B (2, 4)',1,0)+points(293,115,'C (3, 3)',1,0)+'</svg>';
  }else if(key==='product'){
   const a=1e9,b=30000*(i?60000:30000);
   lead=i?'B now leads. Both offers still qualify.':'A leads despite a zero gain.';
   text='The floor turns A’s zero into a factor of one. Rescaling multiplies B’s product by two while A stays fixed. GT.11 gives the strict comparison on positive gains.';
   chart='<span class="cap">Bargaining product</span>'+bar('A · 1 × 10⁹',a.toLocaleString('en-US'),a/2e7,0)+bar('B · '+(i?'60,000':'30,000')+' × 30,000',b.toLocaleString('en-US'),b/2e7,1)+'<p>Both start above or at the fallback. A gives one person zero, B gives both a positive gain.</p>';
  }else if(key==='stability'){
   const val=i===2?80681818:79500000;lead=i===2?'One gain exceeds the tolerance.':i===1?'A copy adds no evidence.':'This gain is within the tolerance.';
   text=i===2?'The gain exceeds the limit by 681,818 fixed-point units. The old plan fails the stability check.':i===1?'The repeated observation carries the same trial identity. Radik counts it once.':'Test the same observation again, then try two distinct observations. Watch the threshold of 80,000,000.';
   const pct=(val-79e6)/2e4;
   chart='<span class="cap">Gain in units of 10⁻⁹</span><strong class="fnum">'+val.toLocaleString('en-US')+'</strong><div class="faxis"><span style="left:'+pct+'%"></span></div><div class="row"><b>79M</b><b>ε = 80M</b><b>81M</b></div><p>Zoomed scale. Equality passes this comparison. The exact test uses integers.</p>';
  }else{
   const l=[9,13,21,13][i],a=i===3?13:12;
   $('activityEq').innerHTML=i===3?'S<sub>ledger</sub> = 9/4 + 1 &nbsp; · &nbsp; S<sub>audit</sub> = 13/4':eqhtml;
   lead=['Ask the auditor.','Ask the ledger.','The ledger widens its lead.','Keep the question.'][i];
   text=['The auditor costs 6 credits. The answer is twelve. The buyer has 21 credits left.','The gain channel adds 1 when at least two distinct eligible cases all improved. The ledger also answers twelve, costs 8 credits and leaves 19.','History adds 3 to the ledger’s score. The same order can inform multiple terms while remaining a single observation.','With the gain channel alone and a fresher audit quote, both scores reach 13/4. The tie leaves all 27 credits available.'][i];
   chart='<span class="cap">Source scores · higher ranks first</span>'+bar('Ledger',l+'/4',100*l/24,0)+bar('Auditor',a+'/4',100*a/24,1)+'<p>Earlier outcome → eligible history H → AVF ranking → one question or a stop.</p>';
  }
  $('fGraphic').innerHTML=chart;$('fAnswer').innerHTML='<h3>'+lead+'</h3><p>'+text+'</p>'
 }
 document.querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>draw(+b.dataset.fx));draw(0)
}

let lastPage='map',modalOrigin='',returnTarget=null;
function route(keep=false){
 const fragment=location.hash.slice(1)||(document.body.dataset.entry||'map'),[root,id,st]=fragment.split('-');
 if(root==='rule'&&Object.hasOwn(M.records,id)){
  if(!$('tabs').hasChildNodes()){shell('math');mathView('index');lastPage='math'}
  reference(id);document.documentElement.dataset.ready='true';document.title='Radik · '+id+' · '+((M.records[id].name));return
 }
 if($('modal').open)$('modal').close();
 let view=root==='stage'?'history':root==='home'?'home':Object.hasOwn(menu,root)?root:'map';
 document.title='Radik · '+(view==='map'?('What changes the decision?'):view==='home'?'Mathematics 2.0 guide':L(menu[view]))+' · M2.24';
 lastPage=view;shell(view);
 if(!keep)scrollTo(0,0);
 if(view==='map')mapView(id,st);
 if(view==='math')mathView(id);if(view==='formulas')formulasView(id);
 if(view==='home')homeView();
 if(view==='ai')aiView();
 if(view==='history')historyView(root==='stage'?id:'');
 if(view==='try')tryView();
 if(view==='faq')faqView();
 document.documentElement.dataset.ready='true';
}
function dismiss(){
 $('modal').close();
 if(location.hash.startsWith('#rule-')){let origin=modalOrigin||'#math-index';history.replaceState(null,'',origin);if(!modalOrigin)route()}
 document.title='Radik · '+(menu[lastPage]?L(menu[lastPage]):'Mathematics 2.0 guide')+' · M2.24';
 returnTarget?.focus({preventScroll:true});returnTarget=null;modalOrigin=''
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-rule],a[href^="#rule-"]');
 if(b&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey){
  ev.preventDefault();if(document.fullscreenElement)document.exitFullscreen();let k=b.dataset.rule||b.hash.slice(6);if(!Object.hasOwn(M.records,k))return;
  if(!$('modal').open){returnTarget=b;modalOrigin=location.hash||'#'+lastPage}
  try{history.replaceState(null,'','#rule-'+k);route()}catch{reference(k)}return
 }
 let a=ev.target.closest('a[href^="#"]');
 if(a&&a.hash===location.hash&&a.hash.startsWith('#math-'))route();
 if(a&&$('modal').open&&a.hash===modalOrigin){ev.preventDefault();dismiss();return}
 if(a&&$('modal').open){$('modal').close();returnTarget=null;modalOrigin=''}
 if(ev.target.closest('[data-close]'))dismiss()
});
$('modal').addEventListener('cancel',e=>{e.preventDefault();dismiss()});
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))dismiss()});
let prevCompact=compact();addEventListener('resize',()=>{if(compact()!==prevCompact){prevCompact=compact();if($('viz'))briefing()}});
addEventListener('hashchange',()=>route());
route();

