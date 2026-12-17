(()=>{
"use strict"
function symbols(){
const head=`<path d="M8 56q1-15 16-18h16q15 3 16 18Z" fill="var(--hi)"/><path d="M24 32v7q8 12 16 0v-7" fill="#ffcc95"/><path d="M17 23Q17 7 32 7t15 16v1c6-3 6 8 0 8-3 7-10 10-15 10s-12-3-15-10c-6 0-6-11 0-8Z" fill="#ffdbb2"/><path d="M26 25v2m12-2v2m-9 6q3 3 6 0" fill="none"/>`
const awning=`<path d="M8 23H56V55H8z" fill="#fffdfa"/><path d="M12 10H52l8 12H4Z" fill="#fff"/><path d="M12 10l-8 12h11l5-12m8 0-1 12h10l-1-12m8 0 5 12h11L52 10" fill="var(--hi)" stroke="none"/><path d="M4 22l8-12h40l8 12m-45 0 5-12m7 12 1-12m9 12-1-12m13 12-5-12"/><path d="M4 22h56q0 10-11 5-6 5-12 0-5 5-10 0-6 5-12 0-11 5-11-5Z" fill="#fff"/><path d="M4 22h11v5q-11 5-11-5Zm23 0h10v5q-5 5-10 0Zm22 0h11q0 10-11 5Z" fill="var(--hi)"/><path d="M4 55H60"/>`
const bank=`<path d="M6 24h52v4H6ZM7 50h50v5H7Z" fill="#fff"/><path d="M11 28h6v22h-6zm18 0h6v22h-6zm18 0h6v22h-6z" fill="#fffaf0"/><path d="M4 24 32 7l28 17ZM3 55h58v4H3Z" fill="var(--hi)"/>`
return {
ira:`<path d="M13 45C4 20 15 3 33 5s21 21 19 29l2 10" fill="#9c573d"/>`+head+`<path d="M16 24Q7 1 36 5q17 2 12 21-10-2-14-13-4 9-18 11" fill="#9c573d"/><path d="M22 41q10 16 20 0m-26 9v6m32-6v6"/><circle cx="15" cy="33" r="2.3" fill="#ffcc61"/><circle cx="49" cy="33" r="2.3" fill="#ffcc61"/>`,
leo:head+`<path d="M15 24Q9 9 17 10q-1-7 10-5 18-7 19 5 9 1 3 16-6-1-8-12-4 8-22 4l-2 8Z" fill="#51416e"/><path d="M18 23h11v7H19Zm28 0H35v7h10Zm-17 3h6" fill="#effaff" fill-opacity=".3" stroke-width="1.5"/><path d="M22 40l10 7 10-7m-10 7v9" fill="white"/>`,
flora:`<path d="M27 43L9 21M34 41l19-22M32 40V11" fill="none"/><path fill="#80ce93" d="M29 38Q9 40 7 26q16 0 22 12Zm4 2q6-16 24-15-4 12-24 15Z"/>`+[[14,19,'#ff9480'],[48,16,'#ffd070'],[31,12,'#f7769a']].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><path d="M-9-6l5 3 4-5 4 5 5-3Q9 8 0 9-9 8-9-6Z" fill="${c}"/></g>`).join('')+`<path d="M14 32q20 7 36 0l-13 25H25Z" fill="#fff8ea"/><path d="M19 40l23 6m-15 1L13 54m23-7 12 8" fill="none"/>`,
books:`<path d="M6 40h47v14H6q-6-7 0-14Z" fill="var(--hi)"/><path d="M22 40h32q-4 7 0 14H22Q15 47 22 40Z" fill="#fff"/><path d="M13 27h43q5 7 0 13H13Z" fill="#fd9d82"/><path d="M12 27h32q4 7 0 13H12q4-6 0-13Z" fill="#fff"/><g transform="rotate(-14 17 27)"><path fill="var(--hi)" d="M7 12h43v15H7q-5-6 0-15Z"/><path fill="#fff" d="M22 12h29q-4 7 0 15H22q-6-7 0-15Z"/></g><path d="M30 47h18M17 34h18" opacity=".42"/><path d="M23 33h8v13l-4-3-4 3z" fill="#ffcc63"/>`,
pizza:awning+`<path d="M20 51l6-18q11-2 19 7Z" fill="#ffcf61"/><path d="M26 34q10-3 19 6" stroke="#bb6436" stroke-width="4"/><g fill="#eb583f" stroke-width="1.3"><circle cx="30" cy="39" r="2.5"/><circle cx="35" cy="42" r="2.25"/><circle cx="26" cy="46" r="1.6"/></g>`,
bake:awning+`<path d="M14 46c-4-10 9-13 15-10 12-6 27 1 21 11l-4 4H18Z" fill="#ffbf61"/><path d="m21 36 3 6m6-6 3 6m6-6 3 6"/>`,
north:bank+`<path d="M29 19l3-7 3 7-3-1Z" fill="#fff"/>`,
south:bank+`<circle cx="32" cy="18" r="3.3" fill="#fff"/>`,
courier:`<g fill="white"><circle cx="15" cy="47" r="9"/><circle cx="50" cy="47" r="9"/></g><path d="M4 45Q5 31 19 32h9q-2 12 10 8l7-11-4-9h-5m8 9 7 18M18 45h17" fill="var(--hi)"/><path fill="#fff" d="M4 15h22v16H4Z"/><path d="M12 15h6v8l-3-2-3 2Z" fill="#ffc259"/><path d="M44 21l8-5v8Z" fill="#ffd551"/><path d="M20 32h10" stroke-width="5"/>`,
press:`<path d="M16 24V7h32v17Z" fill="#fff"/><path d="M7 22h50q3 0 3 3v20H4V25q0-3 3-3Z" fill="var(--hi)"/><path d="M14 37h36v20H14Z" fill="#fff"/><path d="M11 37h42M21 44h21m-21 6h14"/><circle cx="50" cy="29" r="2.6" fill="#fff"/>`,
mill:`<path d="m24 24-9 32h34l-9-32-8-12Z" fill="#fffdf6"/><path fill="var(--hi)" d="M15 28 32 10l17 18Z"/><path fill="#c28955" d="M28 56v-9a4 4 0 0 1 8 0v9Z"/><path d="M10 56h44"/>`+[0,90,180,270].map(n=>`<g transform="rotate(${n+38} 32 26)"><path d="M32 26V0"/><path d="M32 3h9l-4 16h-5Z" fill="var(--hi)"/></g>`).join('')+`<circle cx="32" cy="26" r="4" fill="#fff"/>`,
drs:`<rect x="6" y="10" width="44" height="43" rx="5" fill="#fff"/><path d="M7 19h42M14 27h12m-12 8h8m-8 8h6"/><circle cx="40" cy="36" r="13" fill="#bfe2fd"/><path d="M50 46l10 10" stroke-width="6"/><path d="M35 35q0-4 5-4" stroke="white"/>`,
kitchen:`<path d="M17 41v-9Q0 31 5 19q4-10 15-7 11-16 24 0 12-2 15 8 2 12-12 13v8Z" fill="#fff"/><path d="M17 41h30v10H17Z" fill="var(--hi)"/><path d="M25 38v-9m14 9v-9M12 54h40"/>`,
log:`<rect x="12" y="9" width="40" height="47" rx="5" fill="white"/><rect x="22" y="6" width="20" height="8" rx="2" fill="var(--hi)"/><path d="M21 25h22M21 33h12m-12 9h6"/><circle cx="47" cy="46" r="12" fill="var(--hi)"/><path d="m41 46 4 4 8-9" stroke="#fff"/>`,
rules:`<path d="M8 13 32 5l24 8q-1 31-24 46Q9 44 8 13Z" fill="#fff"/><path d="m21 30 8 8 15-16" stroke="var(--hi)" stroke-width="6"/>`
}
}

function model(){
const labels={
ira:[0,'Anna','Picks a bouquet','She can order flowers and ask for a book price separately. Shops do not see her payment history.'],
leo:[0,'Mark','Chooses dinner','He compares offers. He decides what to order and how much to approve.'],
flora:[1,'Florist','Makes the bouquet','Checks its own stock. It may share an address with the courier while keeping payment details private.'],
north:[2,'North Bank','Checks payment','Decides whether to post Anna’s payment. Its confirmation says nothing about whether the flowers are ready.'],
books:[1,'Bookshop','Sets book prices','Quotes Anna a price. In another task it orders bookmarks from the printer.'],
pizza:[3,'Pizzeria','Accepts the order','A seller to Mark, a customer of the mill and the printer. Its kitchen works within this same Root.'],
south:[2,'Beacon Bank','Decides payment','The bank can confirm payment. The pizzeria still decides whether its kitchen can take the order.'],
bake:[1,'Bakery','Plans the bake','Uses the same mill as the pizzeria. Another buyer’s order gives it no claim to that flour.'],
courier:[4,'Courier','Chooses a route','An independent courier can take a parcel of books and decline an urgent flower delivery.'],
press:[4,'Print shop','Allocates capacity','Prints bookmarks for the bookshop and boxes for the pizzeria. Each job has its own capacity and deadline checks.'],
mill:[4,'Mill','Offers flour','Quotes terms to two buyers. The mill controls its offers. Each buyer uses its own selection criteria.'],
drs:[5,'DRS directory','Returns a pointer','Finds a source. The seller answers for the current offer. A pointer does not authorize a purchase.'],
rye:[1,'Rye','3.65 GAME EUR','A lower total only helps if the required seller class is confirmed.'],
oak:[2,'Oak','4.25 GAME EUR','Meets the seller requirement. The total must still be within the kitchen’s limit.'],
cook:[0,'Kitchen owner','Selects a supplier','The circle represents the owner whose kitchen requests terms. Choosing a quote does not reserve a bag.']
}
let actors={}
for(const [id,[col,name,rule,hint]]of Object.entries(labels))actors[id]={id,col,name,rule,hint,icon:({rye:'mill',oak:'mill',cook:'kitchen'})[id]||id}
const edges=[
['ira','flora','Bouquet order','Confirmed'],
['ira','north','Pay florist','Receipt'],
['ira','books','Book price?','Book price'],
['flora','north','Paid?','Statement'],
['leo','pizza','Pizza order','Ticket'],
['leo','south','Pay seller','Receipt'],
['leo','bake','Any bread?','In stock'],
['pizza','south','Fee?','Terms'],
['flora','courier','Send flowers','Time slot'],
['books','courier','Send books','Accepted'],
['books','press','Bookmarks','Print date'],
['pizza','press','Boxes','Print quote'],
['pizza','mill','Flour price?','Terms'],
['bake','mill','Flour left?','Quantity']
]
const nav=(['Network','One order','DRS discovery','Choosing a supplier','Inside a Root','What crosses'])
const intro=(['A circle is one owner’s decision boundary (Root). Participants share information. Each keeps its own authority.','The customer chooses, the bank decides on payment and the pizzeria handles acceptance. Change the pizzeria’s decision.','How do you find a mill without its address? A directory returns a reference. The mill quotes current terms.','Now the kitchen owner is buying flour from one of two mills. Change one condition to see how the kitchen chooses.','Zoom in on the pizzeria. Several services work within one owner’s decision boundary.','The bank reports a payment. What can the florist verify with a digest alone? What changes when the statement arrives?'])
return {actors,edges,nav,intro}
}

function diagram(S){
const {scene,choice,m}=S,{actors:A,edges:edges,nav}=model()
const W=m?400:1320,H=(m?[918,558,554,588,640,580]:[604,546,544,540,562,556])[scene]
const C=[['#6348bd','#ebe6ff','#9072ef'],['#087f70','#d7f6eb','#37bb98'],['#a6600b','#fff0c9','#ffb438'],['#c2482e','#ffe5dc','#ff8060'],['#2a65ac','#dfedff','#62aafa'],['#536581','#eff2fa','#95accb']]
const dark='#232442',light='#5b6079',vio='#6044b6',sea='#06756b',ochre='#965711',red='#b13c2e',pathcol='#8177a8',ans=scene===0&&choice===1
let icons=symbols(),out='',pts={},front='',flow='',seq=0
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')
const txt=(x,y,s,size=16,weight=560,fill=dark,anchor='middle',other='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${other}>${esc(s)}</text>`
const circle=(x,y,r,f,stroke='none',w=1,s='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${stroke}" stroke-width="${w}" ${s}/>`
const box=(x,y,w,h,r,fill='#fff',st='none',add='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${st}" ${add}/>`
const line=(d,col,sz=2,more='')=>`<path d="${d}" stroke="${col}" stroke-width="${sz}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`
const art=(id,x,y,r,col)=>`<g transform="translate(${x-r/2} ${y-r/2}) scale(${r/64})" style="--hi:${C[col][2]}" stroke="#302942" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[id].replaceAll("var(--hi)",C[col][2])}</g>`
let titles=nav[scene],defs=`<defs><pattern id="grid" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".85" fill="#cccede" opacity=".63"/></pattern><linearGradient id="paper" x2=".8" y2="1"><stop stop-color="#faf9ff"/><stop offset=".5" stop-color="#fdfdff"/><stop offset="1" stop-color="#f4f8ff"/></linearGradient>`+C.map(([ink,pale,bright],i)=>`<radialGradient id="orb${i}" cx="33%" cy="19%" r="89%"><stop stop-color="#fff"/><stop offset=".63" stop-color="${pale}"/><stop offset="1" stop-color="${bright}" stop-opacity=".52"/></radialGradient>`).join('')+`</defs>`
function badge(x,y,str,color=vio,size=15,fill='#ffffff',border='#dbd9ea',w=null){
let width=w||Math.ceil(str.length*size*.59+size*1.36)
return box(x-width/2,y-size*.91,width,size*1.82,size*.91,fill,border)+txt(x,y+size*.345,str,size,600,color)
}
function node(id,x,y,r,rule=null,opts={}){
const a=A[id],c=a.col,[ink,pale,hi]=C[c],name=opts.name||a.name,sub=rule===null?a.rule:rule
pts[id]={x,y,r}
let inside=circle(0,3,r+2,pale)+circle(0,0,r+1,'white',ink,1.8)+circle(0,0,r-4,`url(#orb${c})`)+art(a.icon,0,.8,r*1.34,c)
let titleY=r+(m?18:26),cap=opts.color||light
let words=txt(0,titleY,name,m?(id==='cook'?13.1:14.5):21,690,dark,'middle','letter-spacing="-.38"')+(sub?txt(0,titleY+(m?16:21),sub,m?12:15.5,opts.color?660:470,cap):'')
if(opts.tag)words+=badge(0,-r-(m?22:32),opts.tag,ink,m?12:15.5,'#fff',hi)
const tip=opts.hint||a.hint
front+=`<g transform="translate(${x} ${y})" class="owner" role="button" tabindex="0" aria-label="${esc(name+'. '+tip)}" data-name="${esc(name)}" data-key="${id}" data-tip="${esc(tip)}" style="--tint:${ink}"><circle class="ring" r="${r+7}" fill="none" stroke="${hi}" stroke-width="2" stroke-dasharray="4 6" opacity="0"/><g class="orb">${inside}</g>${words}<rect x="${-r-3}" y="${-r-3}" width="${r*2+6}" height="${r*2+(m?29:45)}" rx="${r}" fill="transparent"/></g>`
}
function arrow(a,b,coords,label,tx,ty,opt={}){
const color=opt.c||(ans?sea:vio),stroke=opt.stroke||(ans?'#419689':pathcol),sw=m?1.65:2.05
let pairs=coords.reduce((r,v,i)=>{if(i%2===0)r.push([v,coords[i+1]]);return r},[])
if(opt.reverse)pairs.reverse()
const d='M'+pairs[0].join(' ')+['','','L','Q','C'][pairs.length]+pairs.slice(1).flat().join(' ')
const [x,y]=pairs.at(-1),[u,v]=pairs.at(-2),ang=Math.atan2(y-v,x-u)*180/Math.PI
let k='rel'+seq++,fs=opt.size||(m?11.7:15.5)
const arrowEnd=`<path d="M1.5 0-10 -5-7.7 0-10 5Z" fill="${color}" transform="translate(${x} ${y}) rotate(${ang}) scale(${m?.85:1.13})"/>`
const backing=opt.dash?'stroke-dasharray="5 6"':''
flow+=`<g class="edge" data-a="${a}" data-b="${b}" ${scene===0?`role="button" data-link="${edges.findIndex(([p,q])=>p===(ans?b:a)&&q===(ans?a:b))}" tabindex="0" aria-label="${esc(A[a].name+' → '+A[b].name+' · '+label)}"`:''} style="--col:${color}"><title>${esc((A[a]?.name||a)+' → '+(A[b]?.name||b)+' · '+label)}</title>`+line(d,stroke,sw,`id="${k}" class="road" ${backing}`)+arrowEnd+(scene===0?line(d,'transparent',18):'')+`<circle r="${m?3:4}" class="parcel" fill="${color}" opacity="0"><animateMotion begin="indefinite" dur="2s" repeatCount="indefinite" path="${d}"/></circle>`+(label?badge(tx,ty,label,color,fs,'#ffffff',opt.dash?'#c2dedb':'#e2e0ed',opt.w):'')+`</g>`
}
const head=(x,y,s)=>txt(x,y,s,m?12:14,700,light,'middle','letter-spacing="1.15"')
if(scene===0){
let coords=m?{ira:[200,46],books:[53,192],north:[200,217],flora:[347,192],courier:[200,358],press:[53,447],mill:[347,447],pizza:[53,610],south:[200,661],bake:[347,610],leo:[200,849]}:
{ira:[317,73],leo:[1003,73],flora:[94,245],north:[307,296],books:[525,245],pizza:[795,245],south:[1013,296],bake:[1226,245],courier:[308,490],press:[660,490],mill:[1012,490]}
for(const [id,[x,y]] of Object.entries(coords))node(id,x,y,m?30:52,m?'':null)
let connections=m?[
[[229,61,323,85,341,156],311,100],[[200,106,200,181],200,142],[[171,61,77,85,59,156],89,100],
[[314,198,236,211],275,180],
[[170,838,64,805,53,669],93,762],[[200,813,200,719],200,769],[[230,838,336,805,347,669],307,762],[[86,613,167,650],131,609],
[[319,215,263,239,270,303,228,336],282,286],[[81,215,137,239,130,303,172,336],118,286],
[[53,251,53,411],53,323],[[53,574,53,504],53,540],
[[82,593,216,572,282,491,318,468],217,538],[[347,574,347,504],347,540]
]:[
[[272,103,185,119,127,197],176,143],[[317,183,309,236],313,210],[[362,103,448,119,491,197],462,154],
[[149,257,249,282],201,243],
[[958,103,872,119,829,197],858,154],[[1003,183,1011,236],1007,210],[[1048,103,1135,119,1193,197],1147,143],
[[850,257,955,282],902,243],
[[139,279,219,326,212,424,258,460],218,421],
[[481,280,397,339,409,419,355,455],393,421],
[[560,289,622,345,610,401,638,435],614,380],
[[760,289,698,345,710,401,682,435],707,380],
[[839,280,923,339,911,419,965,455],927,421],
[[1181,279,1101,326,1108,424,1062,460],1102,421]]
edges.forEach(([a,b,q,p],i)=>{
 let [points,x,y]=connections[i],name=ans?p:q
 if(m){
 const small=([['Bouquet','Accepted'],['Pay','Receipt'],['Price?','Price'],['Paid?','Proof'],['Pizza','Ticket'],['Pay','Receipt'],['Bread?','In stock'],['Fee?','Terms'],['Flowers','Time'],['Books','Booked'],['Bookmarks','Date'],['Boxes','Price'],['Flour quote?','Terms'],['Flour?','Stock']])
 name=small[i][+ans]
 }else if(i===10||i===11){y=i===10?364:398}
 const from=ans?b:a,to=ans?a:b
 arrow(from,to,points,name,x,y,{reverse:ans,dash:ans,size:m?12:15.3})
})
}else{
const ctx={S,m,W,H,A,C,dark,light,vio,sea,red,ochre,head,txt,line,circle,box,badge,art,node,arrow,overlay:item=>front+=item}
out+=scenes(ctx)
}
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="group" aria-labelledby="figure-title figure-desc" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" class="net"><title id="figure-title">MultiRoot · ${esc(titles)}</title><desc id="figure-desc">${esc(model().intro[scene])}</desc>${defs}<rect width="${W}" height="${H}" fill="url(#paper)"/><rect width="${W}" height="${H}" fill="url(#grid)"/>${out}<g class="flows">${flow}</g><g class="owners">${front}</g></svg>`
}

function scenes(ctx){
let {S,m,W,H,A,C,dark,light,vio,sea,red,ochre,head,txt,line,circle,box,badge,art,node,arrow}=ctx
const i=S.choice,s=S.scene,f=m?13:18
let out=''
const reply={dash:true,c:sea,stroke:'#288f84'}
const foot=(s1,s2,color=vio)=>{
let height=m?66:82
out+=box(m?12:185,H-height-13,m?376:950,height,16,'#fff','#dcdce9')+txt(W/2,H-height+(m?14:21),s1,m?16:23,690,color)+txt(W/2,H-(m?27:28),s2,m?12.6:16.6,480,dark)
}
if(s===1){
const state=['PASS','MIXED','INCOMPLETE'][i],col=[sea,red,ochre][i],status=(['Accepted','Declined','No decision'])[i]
const stat=(['All three accepted','Different decisions','A decision is missing'])[i]
node('leo',m?200:655,m?55:99,m?39:70,('Order approved'),{color:sea})
node('pizza',m?81:235,m?329:302,m?42:73,status,{color:col})
node('south',m?319:1085,m?329:302,m?42:73,('Payment approved'),{color:sea})
arrow('leo','pizza',m?[163,78,79,124,81,280]:[582,116,365,138,283,234],('Order + S'),m?97:395,m?165:162)
arrow('leo','south',m?[237,78,321,124,319,280]:[728,116,945,138,1037,234],('Payment'),m?303:915,m?165:162)
arrow('south','leo',m?[284,295,246,223,228,139]:[1013,261,847,235,736,151],('Statement S'),m?262:855,m?231:212,reply)
out+=txt(m?200:660,m?433:344,('S · merchant statement'),m?12:16,510,light)
if(i<2)arrow('pizza','leo',m?[116,295,154,223,172,139]:[307,261,473,235,574,151],i?('Decline'):('Ticket'),m?141:473,m?231:212,i?{...reply,c:red,stroke:'#bc5647'}:reply)
else out+=txt(m?200:660,m?239:243,('No kitchen reply'),f,600,ochre)
foot(state+'   ·   '+stat,(['The summary cannot authorize a new action.','A refusal by the kitchen leaves the bank’s record intact.','Two approvals cannot supply the missing decision.'])[i],col)
}else if(s===2){
let direct=i===1,yy=direct?(m?220:202):(m?329:300)
node('cook',m?67:223,yy,m?39:74,('Needs flour'))
node('mill',m?333:1097,yy,m?39:74,('Sets terms'))
if(!direct){
const x=m?200:660,y=m?73:91,w=m?182:276,h=m?98:117
out+=`<g class="owner" role="button" data-name="${A.drs.name}" aria-label="${A.drs.name}" data-key="drs" data-tip="${A.drs.hint}" style="--tint:${vio}" tabindex="0">`+box(x-w/2,y-h/2,w,h,18,'#f2f3fb','#74819e','stroke-width="1.6" stroke-dasharray="7 5"')+art('drs',m?140:571,y,m?40:62,5)+txt(m?226:693,y-3,A.drs.name,m?15:20,660)+txt(m?226:693,y+(m?16:23),('Find a source'),m?12.2:16,480,light)+'</g>'
arrow('mill','drs',m?[333,283,363,92,299,73]:[1062,227,978,86,806,90],('1 · Listing'),m?330:966,m?163:122)
arrow('cook','drs',m?[49,286,31,88,102,73]:[242,217,320,90,512,88],('2 · Search'),m?58:343,m?148:123)
arrow('drs','cook',m?[165,128,139,218,95,288]:[575,155,443,215,303,267],('3 · Pointer'),m?122:475,m?222:201,reply)
}
arrow('cook','mill',m?[107,yy-19,289,yy-19]:[301,yy-19,1019,yy-19],(direct?'':'4 · ')+('Price today?'),W/2,yy-19)
arrow('mill','cook',m?[293,yy+17,111,yy+17]:[1019,yy+23,301,yy+23],(direct?'':'5 · ')+('Mill’s reply'),W/2,yy+(m?17:23),reply)
foot(direct?('Address already known'):('The mill supplies the price'),direct?('Both owners still check the terms.'):('The directory helps find the seller.'))
}else if(s===3){
const cap=[500,500,424,425][i],rye=i===0 && cap>=365,oak=cap>=425,budget=(cap/100).toFixed(2),cost=(budget)
const limit=('Limit ')+cost
node('rye',m?86:227,m?108:198,m?45:73,null,{tag:(rye?'Retail':'Wholesale')})
node('oak',m?314:1093,m?108:198,m?45:73,null,{tag:('Retail')})
node('cook',m?200:660,m?390:309,m?43:73,limit,{color:vio})
let color=rye?sea:light,style=on=>({c:on?sea:light,stroke:on?'#128a74':'#87899d',dash:!on})
arrow('rye','cook',m?[86,196,81,288,160,360]:[312,200,492,199,591,261],(rye?'Eligible':'Not retail'),m?92:454,m?266:213,style(rye))
arrow('oak','cook',m?[314,196,319,288,240,360]:[1008,200,828,199,729,261],(!oak?'Over limit':'Eligible'),m?303:866,m?266:213,style(oak))
out+=head(W/2,m?222:104,('RETAIL REQUIRED'))
foot(('Kitchen’s choice')+'   ·   '+(rye?'Rye':oak?'Oak':('neither')),(['Both qualify. Rye has the lower total.','Rye is a wholesaler. Neither price has changed.','The kitchen is one GAME EUR cent short of Oak.','The kitchen can now afford Oak.'])[i],i===2?ochre:sea)
}else if(s===4){
const cx=W/2,cy=m?332:266,R=m?167:233
out+=`<g class="owner" role="button" tabindex="0" data-key="pizza" data-tip="${A.pizza.hint}" data-name="${A.pizza.name}" aria-label="${A.pizza.name}" style="--tint:${red}">`+circle(cx,cy,R+9,'#ffede4','#f5caba',1.1)+circle(cx,cy,R,'#fffdfa','#c45a3a',2)+txt(cx,cy-R+(m?37:49),('Pizzeria  ·  Root'),m?18:25,720,'#ae4429')
let list=([['Local policy','Which orders may we accept?'],['Kitchen','Checks an order and issues a ticket'],['Local records','Keeps decisions and receipts']])
for(let j=0;j<3;j++){
let y=cy+(j-1)*(m?75:103)+(m?9:10),x=cx-(m?98:135)
if(j)out+=line('M'+(cx-(m?132:183))+' '+(y-(m?37:51))+'h'+(m?264:366),'#ebded9',1.1)
out+=art(['rules','kitchen','log'][j],x,y,m?37:56,3)+txt(x+(m?31:47),y-4,list[j][0],m?15.6:20,675,dark,'start')+txt(x+(m?31:47),y+(m?15:20),list[j][1],m?12.4:16.2,445,light,'start')
}
node('leo',m?55:188,m?61:264,m?36:70,m?'':('Customer'))
node('mill',m?342:1132,m?568:264,m?36:70,m?'':('Supplier'))
out+='</g>'
arrow('leo','pizza',m?[96,50,182,52,198,151]:[267,234,406,234],('Order'),m?170:336,m?74:234)
arrow('pizza','leo',m?[126,169,101,141,79,97]:[406,290,268,290],('Ticket'),m?94:336,m?139:290,reply)
arrow('pizza','mill',m?[179,512,224,575,297,568]:[914,234,1053,234],('Flour price?'),m?206:985,m?548:234)
arrow('mill','pizza',m?[353,526,354,463,302,481]:[1053,290,914,290],('Terms'),m?354:985,m?502:290,reply)
}else if(s===5){
let yes=i===1,height=m?580:556,c= yes?sea:ochre
node('north',m?200:230,m?59:229,m?41:83,('Keeps its ledger'),{hint:('The bank issues a statement for one payment and retains its ledger.')})
node('flora',m?200:1090,m?399:229,m?41:83,('Decides on release'))
let x=m?200:660,y=m?244:229,w=m?228:324,h=m?119:169
arrow('north','flora',m?[200,146,200,354]:[324,229,994,229],'',0,0,{c,stroke:c,dash:!yes})
frontPanel()
function frontPanel(){
 const info=(['SHA-256 only','Signed statement'])[i]
 const body=(['A reference for comparison','Amount and order ID'])[i]
 const add=box(x-w/2,y-h/2,w,h,16,'#fff',c)+art(yes?'log':'rules',x,y-(m?27:37),m?46:60,yes?1:2)+txt(x,y+(m?16:21),info,m?15:21,650,c)+txt(x,y+(m?37:49),body,m?12.8:17,480,light)
 ctx.overlay(add)
}
if(!m)out+=head(x,90,('ONE PAYMENT'))
foot(yes?('The bank’s claim can be checked'):('The contents are still unknown'),yes?('No permission to repeat the payment.'):('The digest alone gives no amount or signature check.'),c)
}
return out
}

function pageText(S){
const {scene:i,choice:n,m}=S,{nav,intro,actors:A,edges}=model()
const options=([['Requests','Replies'],['Accepted','Declined','No decision'],['Via DRS','Known address'],['Both retail','Rye wholesale','Limit 4.24','Limit 4.25'],[],['Digest only','Digest and statement']])[i]
const hints=(['Direction of exchange','Pizzeria decision','Finding a supplier','Selection criteria','One owner · three functions','Held by the florist'])
const reading=([n?'Arrows point from the responder to the recipient.':'Arrows point from the requester to the decision maker.','Solid lines show requests. Dashed lines carry replies.','Dashed lines show the information returned in reply.','A solid line shows an eligible seller. A dashed line marks an excluded offer.','Requests and replies cross the boundary. The pizzeria retains its internal records.','The arrow shows what the bank disclosed to the shop in this example.'])
const below=([
['One owner can change roles','Select the pizzeria and switch from requests to replies. It sells to Mark and buys from the mill and the printer. Select an arrow to see both sides of the exchange. The mill has no reason to see what Mark ordered for dinner.'],
['Reading the outcome','Here the customer takes the bank statement S to the kitchen. This example expects three local decisions, linked by a common case identifier. With valid inputs any missing decision yields INCOMPLETE. A complete set with any non-acceptance yields MIXED. All accepted gives PASS. This summary describes decisions. The relevant resource owner still authorizes each action.'],
['The reference and the offer','The seller publishes a pointer. The buyer selects an eligible directory, finds a listing and checks it is current. The seller provides current terms on request. A known address may allow the lookup to be skipped if local rules permit. The public R8 example below rechecks the listing. The addressee does not tell us the physical route.'],
['From price to choice','Four comparisons from the M3 experiment use saved offers. The kitchen needs one kilogram of flour for pickup from a verified retailer. The initial budget is 5.00 GAME EUR. Rye remains a wholesaler in the last two cases. Neither quote changes. Selecting a supplier makes no payment or reservation.'],
['What counts as a Root?','The kitchen can issue a ticket with its own key while remaining a pizzeria service. A separate process, key or machine does not in itself create another decision owner. The mill controls its own flour and terms, so it sits outside the pizzeria.'],
['The shop still decides','Here the digest comes from a trusted source. It allows a comparison once the document is available. With the document, the verification rules and a trusted public key, the florist can check the bank signature, amount and order reference. The florist gets neither the full bank ledger nor permission to repeat the payment. The florist decides whether to release the flowers.']
])[i]
const hint=('Select a circle to highlight its connections.')
const status=(['Illustrative exchanges','Illustrative case','Discovery model','Radik · M3','Illustrative structure','Disclosure model'])[i]
const names=(['Buyer','Shop','Bank','Supplier or service'])
const sourceLinks=[['https://radiolaria.dev/understand/one-request/',('Radiolaria architecture')],['https://github.com/AAkhtanin/hedgehog-os/blob/0012aa19568e852d68498813a90a1f8854e09fb2/hedgehog/kernel/multiroot_v01.py#L846-L889',('Kernel outcomes')],['https://radiolaria.dev/milestones/mill-discovery-choice/',('The mill experiments')],['https://radiolaria.dev/milestones/green-21-2-three-macs/',('The three-Mac purchase')]]
const title=('MultiRoot · How owners interact')
const general=('A Root is where an owner decides how its resources may be used. In MultiRoot several owners work on a shared task. A request or a piece of evidence does not give one participant the power to decide for another. Each keeps its own records and disclosure rules.')
const scope=('The map combines possible exchanges across different tasks. Arrows identify senders and recipients. They do not establish physical connections, sequencing or complete archives.')
return {title,general,scope,hint,names,status,sourceLinks,options,nav,intro,below,reading:reading[i],hints:hints[i]}
}

function ui(S){
const d=pageText(S)
let nav=d.nav.map((v,j)=>`<button type="button" aria-controls="canvas" data-scene="${j}" aria-pressed="${j===S.scene}"><span>0${j+1}</span>${v}</button>`).join('')
let opts=d.options.map((v,k)=>`<button type="button" aria-controls="canvas" data-opt="${k}" aria-pressed="${k===S.choice}">${v}</button>`).join('')
const note=d.hints
let wrap=`<div class="explain"><div class="how"><span class="symbol">${S.scene===0&&S.choice===1?'⤏':'→'}</span>${d.reading}</div><span class="hover-text">${d.hint}</span></div>`
let desc=`<div class="inside"><b>${d.below[0]}</b><p>${d.below[1]}</p></div><details><summary>${('How to read the diagram and explore the records')}</summary><p>${d.general}</p><p>${d.scope}</p><div class="links"><a href="#radik">${('Radik experiments')} ↓</a><a href="#otlp">${('18 OTLP spans')} ↓</a>${d.sourceLinks.map(([url,name])=>`<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`).join('')}</div></details>`
return {nav,opts,note,wrap,desc}
}

function exportSvg(S){
const d=pageText(S),value=diagram({...S,m:false}),h=Number(value.match(/viewBox="0 0 1320 (\d+)/)[1])
const title='MultiRoot    /    '+d.nav[S.scene],option=d.options[S.choice]||d.hints,extra=('Task-specific exchange · Decisions stay local')
const inner=value.slice(value.indexOf('>')+1,-6).replace(/<circle [^>]*class="parcel"[^>]*>.*?<\/circle>/g,'').replace(/ tabindex="0" role="button"| tabindex="0"| role="button"/g,'').replace(/<g transform="([^"]+)" style="--hi:([#a-z0-9]+)"(.*?)<\/g>/gs,(a,b,col)=>a.replaceAll('var(--hi)',col))
return `<svg xmlns="http://www.w3.org/2000/svg" width="1320" height="${h+180}" viewBox="0 0 1320 ${h+180}" font-family="Arial,Helvetica,sans-serif" fill="#242543"><rect width="1320" height="${h+180}" fill="white"/><text x="34" y="44" font-size="28" font-weight="bold">${title}</text><text x="1286" y="44" font-size="19" text-anchor="end" fill="#6348bd">${option}</text><text x="34" y="80" font-size="17">${d.intro[S.scene]}</text><g transform="translate(0 107)">${inner}</g><text x="34" y="${h+151}" font-size="17">${d.reading}</text><text x="1286" y="${h+151}" text-anchor="end" font-size="15" fill="#5b6079">${extra}</text></svg>`
}
const recorded=({"phases":[["Whole purchase","Three owners, different paths","Circles mark decision owners. The directory on the left returns a menu pointer. The room on the right carries settlement to the seller. The bank controls payment and tariff."],["Publish","The pizzeria publishes a pointer","The seller signs a pointer with the revision and menu digest. DRS registers it and signs an ACK. The menu stays with the seller. The 21.2 field archive contains two publications and both acknowledgements."],["Discover","The buyer asks for CURRENT","DRS returns FOUND with the seller’s signed pointer. The client checks the request, recipient, freshness and signatures. Three Macs used revision 2. The separate 21.3 trace shows five discoveries."],["Menu","The seller decides whether to release the menu","With the pointer, the buyer contacts the pizzeria. STATUS checks freshness. FETCH asks for content. The seller releases a BUNDLE if allowed. The buyer checks the digest and rechecks the offer before paying."],["Payment","The buyer approves the exact basket","The buyer binds order O to the offer and a single-use mandate. The bank checks POST and records its result. The first reply did not reach the buyer. Silence alone cannot establish that no debit occurred."],["Original result","Recover the result without a second debit","The buyer sends RECONCILE for the same order. The bank returns the original POSTED result and signed merchant statement S. The two bank spans carry the same signed document digest."],["Ticket","The buyer takes the statement to the kitchen","The buyer supplies O, S and the order evidence. The pizzeria’s kitchen checks them and signs ticket T with the ID and digest of S. The ticket confirms acceptance. Cooking and delivery were not recorded."],["Settlement","Settlement F takes another path","Independently of the ticket, the bank sends order O and signed settlement F to the room. The pizzeria reads both and checks its tariff. This path is reconstructed from code. Its position in the list does not imply that it follows the ticket."]],"data":[{"id":"9fba89c56a2f7bfd","idx":1,"parent":0,"phase":0,"rev":"","role":"Customer","name":"purchase","detail":"Entire observation, including pauses.","start":"+0.000000 s","dur":"953246.671 ms"},{"id":"3b32e3a609ebc7d2","idx":2,"parent":1,"phase":3,"rev":"","role":"Customer","name":"menu.read","detail":"The first menu read includes one lookup.","start":"+7.298800 s","dur":"1115.282 ms"},{"id":"8f3ac11a91a848ae","idx":3,"parent":2,"phase":2,"rev":"R2","role":"Customer","name":"drs.discover","detail":"This first pointer differs from the next four.","start":"+7.302335 s","dur":"288.357 ms"},{"id":"79ae35afa79c9ae1","idx":4,"parent":1,"phase":3,"rev":"","role":"Customer","name":"menu.read","detail":"Reading the newly published menu.","start":"+358.116623 s","dur":"1101.619 ms"},{"id":"bdb84278be2dbc2f","idx":5,"parent":4,"phase":2,"rev":"R3","role":"Customer","name":"drs.discover","detail":"The remaining lookups refer to this same pointer.","start":"+358.122009 s","dur":"273.048 ms"},{"id":"bc8b3e167bddf8a5","idx":6,"parent":1,"phase":3,"rev":"","role":"Customer","name":"cart.review","detail":"The cart review includes two lookups.","start":"+712.502114 s","dur":"1671.618 ms"},{"id":"d680d6513f6f8c8f","idx":7,"parent":6,"phase":2,"rev":"R3","role":"Customer","name":"drs.discover","detail":"First lookup during cart review.","start":"+712.506519 s","dur":"283.021 ms"},{"id":"c9f42b54b9044c44","idx":8,"parent":6,"phase":2,"rev":"R3","role":"Customer","name":"drs.discover","detail":"Second lookup during cart review.","start":"+713.602043 s","dur":"265.752 ms"},{"id":"5a5e264ba8cd0d64","idx":9,"parent":1,"phase":4,"rev":"","role":"Customer","name":"payment.confirm","detail":"The offer is checked again before the bank call.","start":"+886.809399 s","dur":"7304.417 ms"},{"id":"88eb9380102c041b","idx":10,"parent":9,"phase":2,"rev":"R3","role":"Customer","name":"drs.discover","detail":"Final DRS call before POST, measured by the customer.","start":"+886.817316 s","dur":"370.863 ms"},{"id":"e4e8bb2405b1dd8b","idx":11,"parent":9,"phase":4,"rev":"","role":"Customer","name":"bank.post","detail":"Original bank request. The first reply was lost.","start":"+889.234906 s","dur":"4877.949 ms"},{"id":"116ba304049b6789","idx":12,"parent":11,"phase":4,"rev":"","role":"Bank","name":"bank.post.handle","detail":"The bank handled POST. Its record was recovered at reconciliation.","start":"+889.330457 s","dur":"4738.915 ms"},{"id":"180c90def1ca28a3","idx":13,"parent":1,"phase":5,"rev":"","role":"Customer","name":"payment.read_original","detail":"The customer reads the original payment result.","start":"+934.485448 s","dur":"403.072 ms"},{"id":"e16fbb5e39ce5df3","idx":14,"parent":13,"phase":5,"rev":"","role":"Customer","name":"bank.reconcile","detail":"RECONCILE instead of a new POST.","start":"+934.748999 s","dur":"138.742 ms"},{"id":"135f9ece6886ecae","idx":15,"parent":14,"phase":5,"rev":"","role":"Bank","name":"bank.reconcile.handle","detail":"The bank returned a document with the same digest as span 12.","start":"+934.799262 s","dur":"34.990 ms"},{"id":"2f711ed5a34e4d66","idx":16,"parent":1,"phase":6,"rev":"","role":"Customer","name":"kitchen.request_ticket","detail":"The customer requests a ticket.","start":"+951.906130 s","dur":"1340.207 ms"},{"id":"b026f98873317824","idx":17,"parent":16,"phase":6,"rev":"","role":"Customer","name":"kitchen.request","detail":"The customer supplies order, statement and evidence.","start":"+952.183758 s","dur":"1058.110 ms"},{"id":"6514ce0b7ecf8b79","idx":18,"parent":17,"phase":6,"rev":"","role":"Kitchen","name":"kitchen.request.handle","detail":"Kitchen processing. Its signed ticket digest matches the purchase record.","start":"+952.275941 s","dur":"911.572 ms"}]})
;(function journey(){
const box=document.querySelector('#mr-work')
if(!box||box.dataset.loaded)return
box.dataset.loaded='true'
const $=s=>box.querySelector(s),all=s=>[...box.querySelectorAll(s)]
const sectionKeys=['pizza','otlp','two','linux','move']
const ids=['network','map-order','map-drs','map-mills','map-inside','map-disclosure']
const accent=(el,yes)=>yes?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current')
let last=''
function indicate(){
const edge=$('.mr-journey').getBoundingClientRect().bottom+Math.min(window.innerHeight*.24,220)
const inRecords=$('#radik').getBoundingClientRect().top<=edge
let chapter='pizza'
for(const id of sectionKeys)if($('#'+id).getBoundingClientRect().top<=edge)chapter=id
if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3&&inRecords)chapter='move'
const scene=+$('#multiroot').dataset.scene||0
const hash=inRecords?chapter:ids[scene]
if(last!==hash){
last=hash
accent($('a[href="#network"]'),!inRecords)
accent($('a[href="#radik"]'),inRecords)
for(const e of all('.mr-index a'))accent(e,inRecords&&e.getAttribute('href')==='#'+chapter)
}
}
function remember(k){
try{history.replaceState(null,'','#'+k)}catch{}
last=''
indicate()
}
function activate(){
let q=id=>document.getElementById(id),root=q('multiroot'),narrow=matchMedia('(max-width:800px)'),s={scene:0,choice:0,m:narrow.matches},pin='',active=''
const getSection=()=>[...root.querySelectorAll('#tabs button[data-scene]')]
function reset(){
pin='';active=''
for(const anim of q('canvas').querySelectorAll('.edge.on animateMotion'))anim.endElement?.()
q('canvas').querySelectorAll('.near,.picked,.on').forEach(el=>el.classList.remove('near','picked','on'))
q('canvas').classList.remove('focused');q('inspect').hidden=true
for(const e of q('canvas').querySelectorAll('.owner,[data-link]'))e.setAttribute('aria-pressed','false')
}
function focus(id){
if(!id)return reset()
let pair=id.startsWith('e-')
let el=q('canvas').querySelector(pair?'[data-link="'+id.slice(2)+'"]':'[data-key="'+id+'"]')
if(!el)return
active=id
const near=new Set([id])
for(const edge of q('canvas').querySelectorAll('.edge')){
let {a,b}=edge.dataset,on=pair?el===edge:a===id||b===id
if(!root.classList.contains('still') && edge.classList.contains('on')!==on){
const a=edge.querySelector('animateMotion')
if(on)a?.beginElement?.()
else a?.endElement?.()
}
edge.classList.toggle('on',on);if(edge.hasAttribute('data-link'))edge.setAttribute('aria-pressed',String(pair&&on&&pin===id))
if(on)near.add(a),near.add(b)
}
for(const e of q('canvas').querySelectorAll('.owner')){
 e.classList.toggle('near',near.has(e.dataset.key));e.classList.toggle('picked',id===e.dataset.key);e.setAttribute('aria-pressed',String(pin===e.dataset.key))
}
q('canvas').classList.add('focused')
q('inspect').hidden=false
if(pair){
const {actors,edges}=model(),[a,b,x,y]=edges[+id.slice(2)]
q('who').textContent=actors[a].name+'  /  '+actors[b].name
q('about').textContent=actors[a].name+' → '+actors[b].name+'  ·  '+x+'\n'+actors[b].name+' → '+actors[a].name+'  ·  '+y
}else{q('who').textContent=el.dataset.name;q('about').textContent=el.dataset.tip}
q('inspect').classList.toggle('pinned',!!pin)
q('inspect').classList.toggle('side',s.scene!==0)
}
function wire(){
for(const g of q('canvas').querySelectorAll('.owner,[data-link]')){
g.setAttribute('aria-pressed','false')
const id=g.dataset.key||'e-'+g.dataset.link
let pick=()=>{if(pin===id){reset();return}pin=id;focus(id)}
g.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pin&&!narrow.matches)focus(id)})
g.addEventListener('pointerleave',()=>{if(!pin&&active===id)reset()})
g.addEventListener('focus',()=>{if(g.matches(':focus-visible')&&!pin)focus(id)})
g.addEventListener('blur',()=>{if(!pin)reset()})
g.addEventListener('click',e=>{e.stopPropagation();pick()})
g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}})
}
}
function update(type){
const keep=type==='opt'&&s.scene===0?pin:''
const data=pageText(s),items=ui(s)
root.classList.add('ready')
for(const b of root.querySelectorAll('[data-bridge]'))b.hidden=Number(b.dataset.bridge)!==s.scene
q('sub').textContent=data.intro[s.scene]
q('status').textContent=data.status
q('expand').setAttribute('aria-label',('Full screen'))
q('expand').title=q('expand').getAttribute('aria-label')
q('save').title=('Save diagram as SVG');q('save').setAttribute('aria-label',q('save').title)
q('quit').setAttribute('aria-label',('Close'))
q('tabs').setAttribute('aria-label',('Diagram views'))
q('tabs').innerHTML=items.nav
q('mode').innerHTML=items.opts;q('mode').hidden=!data.options.length
q('mode').setAttribute('aria-label',items.note)
q('mode-label').textContent=items.note
q('foot').innerHTML=items.wrap
q('footnote').innerHTML=items.desc
root.dataset.scene=s.scene
reset()
q('canvas').innerHTML=diagram(s);wire()
if(keep){pin=keep;focus(keep)}
q('speak').textContent=data.nav[s.scene]+' · '+(data.options[s.choice]||items.note)+' · '+data.reading
if(type==='tab')getSection()[s.scene].focus({preventScroll:true})
if(type==='opt')q('mode').querySelectorAll('button')[s.choice].focus({preventScroll:true})
}
const parts=['network','map-order','map-drs','map-mills','map-inside','map-disclosure']
q('tabs').onclick=e=>{let b=e.target.closest('[data-scene]');if(b){s.scene=+b.dataset.scene;s.choice=0;update('tab');remember(parts[s.scene])}}
q('mode').onclick=e=>{let b=e.target.closest('[data-opt]');if(b){s.choice=+b.dataset.opt;update('opt')}}
const motion=q('motion')
function pauseMotion(b){motion.setAttribute('aria-pressed',String(b)); root.classList.toggle('still',b)
motion.title=(((b?'Play motion':'Pause motion')))}
pauseMotion(matchMedia('(prefers-reduced-motion: reduce)').matches)
motion.onclick=()=>pauseMotion(!root.classList.contains('still'))
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>pauseMotion(e.matches))
function optionKeys(evt){
if(!['ArrowLeft','ArrowRight','Home','End'].includes(evt.key))return
const list=[...evt.currentTarget.querySelectorAll('button')],j=list.indexOf(evt.target)
if(j===-1)return
evt.preventDefault()
list[evt.key==='Home'?0:evt.key==='End'?list.length-1:(j+(evt.key==='ArrowRight'?1:-1)+list.length)%list.length].click()
}
for(const k of ['mode','tabs'])q(k).addEventListener('keydown',optionKeys)
q('quit').onclick=()=>{reset();getSection()[s.scene].focus({preventScroll:true})}
q('canvas').addEventListener('click',reset)
document.addEventListener('keydown',e=>{if(e.key==='Escape'){reset();root.classList.remove('expanded')}})
q('save').onclick=()=>{
 const str=exportSvg(s),a=document.createElement('a'),blob=URL.createObjectURL(new Blob([str],{type:'image/svg+xml;charset=utf-8'}))
 a.href=blob;a.download='MultiRoot-en-0'+(s.scene+1)+'-'+(s.choice+1)+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(blob),5000)
}
q('expand').onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(root.classList.contains('expanded')){root.classList.remove('expanded');return}
 try{await root.requestFullscreen()}catch{root.classList.add('expanded');window.scrollTo(0,0)}
}
function restore(){
const j=parts.indexOf(location.hash.slice(1))
if(j>-1&&j!==s.scene){s.scene=j;s.choice=0;update()}
}
narrow.addEventListener('change',()=>{s.m=narrow.matches;update()})
update();restore()
window.addEventListener('hashchange',restore)
}
function attach(){
const q=id=>document.getElementById(id),Q=s=>[...document.querySelectorAll(s)],{phases,data}=recorded
function illuminate(index,span){
const active=span?span.phase:index
Q('#chart0 .part').forEach(g=>{
const on=g.dataset.steps.split(' ').includes(String(active))
g.classList.toggle('dim',!!active&&!on);g.classList.toggle('lit',!!active&&on)
})
Q('button[data-phase]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.phase===active)))
Q('button[data-span]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.span===span?.idx)))
q('modehead').textContent=span?'21.3  /  '+span.idx+' · '+span.name+(span.rev?' · '+span.rev:'')+'  /  '+span.dur:phases[active][1]
q('modecopy').textContent=span?[span.role,span.start,span.parent?('inside')+' '+data[span.parent-1].name:''].filter(Boolean).join(' · ')+'. '+span.detail:phases[active][2]
q('clear').hidden=!(index||span);q('clear').textContent=span?('To spans ↓'):('Show all ×');q('clear').dataset.trace=span?'1':''
if(span){q('map').scrollIntoView({block:'start'});q('clear').focus({preventScroll:true})}
}
Q('.step').forEach(b=>b.onclick=()=>{illuminate(+b.dataset.phase);remember('pizza')})
Q('button[data-span]').forEach(b=>b.onclick=()=>{remember('pizza');illuminate(0,data[+b.dataset.span-1])})
Q('#chart0 .part.tag').forEach(g=>g.onclick=()=>illuminate(+g.dataset.steps))
q('clear').onclick=()=>{let sel=q('clear').dataset.trace==='1'?document.querySelector('.tele button[aria-pressed="true"]'):null; illuminate(0); if(sel){remember('otlp');sel.scrollIntoView({block:'center'});sel.focus({preventScroll:true})}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&q('mr-routes').contains(document.activeElement))illuminate(0)})
}
activate();attach()
const sticky=$('.mr-journey')
function sizes(){
box.style.setProperty('--offset',Math.ceil(sticky.getBoundingClientRect().height+14)+'px')
indicate()
}
window.addEventListener('resize',sizes)
window.addEventListener('scroll',indicate,{passive:true})
window.addEventListener('hashchange',indicate)
if(typeof ResizeObserver!=='undefined')new ResizeObserver(sizes).observe(sticky)
sizes()
for(const e of all('a[href^="#"]')){
e.addEventListener('click',()=>{
const target=e.getAttribute('href').slice(1)
if(target==='network'&&location.hash==='#network')$('#tabs button[data-scene="0"]').click()
if(target==='otlp')document.querySelector('#otlp details').open=true
})
}
const dest=document.getElementById(location.hash.slice(1))
if(dest&&box.contains(dest)){
if(dest.id==='otlp')$('#otlp details').open=true
requestAnimationFrame(()=>{dest.scrollIntoView({block:'start'});indicate()})
}
})()
})();