#!/usr/bin/env node
/** Source-preserving Task03 derivative preparation. No downloads or image generation.
 * Usage: node scripts/prepare-task03-assets.mjs /path/to/task03-inputs
 * Requires the already locked Sharp dependency; sources stay outside public.
 */
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const input=process.argv[2];
if(!input) throw new Error('Usage: node scripts/prepare-task03-assets.mjs /path/to/task03-inputs');
const sourceDir=resolve(input);
const sourceMap=JSON.parse(await readFile(join(sourceDir,'ASSET_MAP.json'),'utf8'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const outDir=join(root,'public/assets');
await mkdir(outDir,{recursive:true});
const sourceRecords=[];
for(const s of sourceMap.assets){
 if(!/^assets\/source\/[a-z0-9-]+\.jpg$/.test(s.source_path)) throw new Error('Unexpected source path');
 const b=await readFile(join(sourceDir,s.source_path));const m=await sharp(b).metadata();
 if(hash(b)!==s.sha256||b.length!==s.bytes||m.format!=='jpeg'||m.width!==s.dimensions.width||m.height!==s.dimensions.height) throw new Error('Source identity mismatch: '+s.source_path);
 sourceRecords.push({id:s.source_path.split('/').pop().replace('.jpg',''),source_path:s.source_path,original_filename:s.original_uploaded_name,bytes:s.bytes,sha256:s.sha256,width:m.width,height:m.height,format:'JPEG',used:['logo-96472.jpg','sculpture-96554.jpg','wright-98952.jpg'].some(n=>s.source_path.endsWith(n))});
}
function inside(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])) c=!c;}return c;}
function segmentDistance(x,y,a,b){const vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/(vx*vx+vy*vy)));return Math.hypot(x-a[0]-vx*t,y-a[1]-vy*t);}
function polygonAlpha(x,y,poly,feather=1){let d=Infinity;for(let i=0;i<poly.length;i++)d=Math.min(d,segmentDistance(x,y,poly[i],poly[(i+1)%poly.length]));return inside(x,y,poly)?1:Math.max(0,1-d/feather);}
function lineAlpha(x,y,line,width=3){let d=Infinity;for(let i=1;i<line.length;i++) d=Math.min(d,segmentDistance(x,y,line[i-1],line[i]));return Math.max(0,Math.min(1,(width-d)/1.5));}
// Hand-traced source coordinates are selection masks only. RGB detail is never drawn.
const sculptureOutline=[[573,156],[581,203],[596,237],[618,257],[641,282],[657,315],[680,307],[682,283],[674,324],[714,321],[747,325],[783,325],[811,321],[846,308],[825,335],[814,365],[810,394],[793,423],[775,444],[799,465],[772,471],[797,493],[816,524],[824,554],[832,586],[864,625],[826,614],[792,618],[759,628],[729,632],[701,648],[713,669],[691,654],[670,688],[642,712],[617,732],[597,758],[580,800],[575,805],[565,781],[554,756],[534,732],[502,712],[472,686],[451,659],[435,673],[443,648],[414,640],[383,630],[351,621],[322,617],[282,625],[306,597],[321,567],[327,538],[341,507],[367,480],[347,466],[378,458],[357,435],[339,405],[331,376],[318,342],[292,311],[327,323],[362,327],[395,326],[425,324],[457,329],[469,310],[470,286],[482,315],[503,287],[530,257],[547,226],[559,191]];
const wingTop=[[208,315],[395,270],[667,207],[1003,143],[1280,95],[1336,85],[1417,85],[1478,92],[1477,99],[1279,135],[992,192],[727,239],[470,295],[278,331],[232,324]];
const wingBottom=[[230,514],[365,486],[610,448],[836,414],[1039,381],[1220,357],[1391,345],[1474,345],[1505,349],[1504,356],[1326,376],[1088,413],[850,451],[608,486],[366,526],[279,533],[227,524]];
const leftFigure=[[137,412],[155,407],[164,416],[161,431],[158,443],[174,447],[198,430],[218,412],[221,391],[233,390],[235,414],[225,445],[212,457],[183,470],[184,490],[191,510],[191,544],[209,595],[218,641],[214,658],[191,666],[184,657],[199,649],[187,614],[168,577],[153,552],[143,581],[150,608],[162,638],[165,650],[144,660],[130,658],[132,650],[145,643],[133,613],[120,584],[119,562],[127,536],[139,513],[131,514],[124,537],[112,538],[111,528],[122,510],[127,478],[128,461],[140,448],[134,432]];
const centerFigure=[[654,367],[671,355],[692,354],[700,366],[706,375],[727,372],[751,380],[770,391],[786,395],[795,407],[795,416],[813,424],[861,423],[879,429],[889,431],[894,440],[876,445],[859,445],[856,452],[838,450],[831,443],[810,450],[788,466],[774,462],[752,448],[719,451],[702,444],[686,435],[681,409],[668,403],[666,384],[656,379]];
const rightFigure=[[1383,285],[1398,278],[1423,277],[1434,285],[1445,288],[1444,296],[1429,301],[1425,312],[1442,323],[1456,336],[1467,351],[1469,380],[1461,402],[1464,422],[1460,449],[1465,478],[1483,510],[1493,524],[1490,540],[1494,551],[1502,558],[1506,571],[1487,576],[1474,572],[1471,559],[1457,544],[1445,531],[1431,514],[1423,544],[1421,559],[1423,567],[1414,580],[1400,581],[1389,574],[1396,562],[1404,557],[1405,526],[1406,491],[1406,458],[1402,428],[1401,404],[1395,380],[1391,353],[1379,340],[1365,331],[1357,318],[1358,307],[1368,304],[1371,315],[1388,321],[1397,313],[1396,304],[1386,298],[1376,298],[1383,291]];
const frameLines=[[[219,320],[230,514]],[[334,322],[355,495]],[[445,255],[467,484]],[[565,256],[585,469]],[[641,233],[659,441]],[[757,221],[780,420]],[[786,191],[807,415]],[[1006,146],[1026,389]],[[1124,147],[1144,372]],[[1340,94],[1363,344]],[[1458,107],[1477,346]],[[439,417],[467,453],[550,446],[723,421]],[[518,429],[541,443],[562,448]],[[446,419],[673,204]],[[519,430],[752,190]],[[357,429],[634,390]],[[773,207],[994,222]],[[849,217],[995,222]],[[1009,250],[1016,439],[988,444],[933,439],[855,420]]];
const outputs=[];
async function sourcePixels(name,crop){const b=await readFile(join(sourceDir,'assets/source',name+'.jpg'));return sharp(b).extract({left:crop[0],top:crop[1],width:crop[2],height:crop[3]}).removeAlpha().raw().toBuffer();}
async function prepare({id,source,crop,widths,process,alpha,background='transparent',css,description}){
 const pixels=await sourcePixels(source,crop),rgba=Buffer.alloc(crop[2]*crop[3]*4);
 for(let y=0;y<crop[3];y++)for(let x=0;x<crop[2];x++){
  const i=y*crop[2]+x, rgb=[pixels[i*3],pixels[i*3+1],pixels[i*3+2]], a=alpha(x+crop[0],y+crop[1],rgb);
  rgba[i*4]=rgb[0];rgba[i*4+1]=rgb[1];rgba[i*4+2]=rgb[2];rgba[i*4+3]=Math.round(a*255);
 }
 for(const width of widths){
  const height=Math.round(width*crop[3]/crop[2]);const filename=`${id}-${width}.webp`;
  let img=sharp(rgba,{raw:{width:crop[2],height:crop[3],channels:4}}).resize(width,height,{kernel:'lanczos3'});
  if(background==='white') img=img.flatten({background:'#ffffff'});
  const data=await img.webp({lossless:true,effort:6}).toBuffer();await writeFile(join(outDir,filename),data);
  outputs.push({id:`${id}-${width}`,source_id:source,local_route:`/assets/${filename}`,filename,width,height,bytes:data.length,sha256:hash(data),media_type:'image/webp',has_alpha:background==='transparent',background,intended_css_width:css,processing:process,crop:{left:crop[0],top:crop[1],width:crop[2],height:crop[3]},description});
 }
}
await prepare({id:'radiolaria-lockup',source:'logo-96472',crop:[64,25,1408,554],widths:[190,380],css:190,process:'Crop the single original lockup; near-white paper fade mask (RGB retained); Lanczos3 downsample; lossless WebP.',alpha:(_x,_y,rgb)=>Math.max(0,Math.min(1,(241-Math.min(...rgb))/16)),description:'Selected original long-ray Radiolaria OS lockup, without an alternate icon or reference sheet.'});
await prepare({id:'radiolaria-sculpture',source:'sculpture-96554',crop:[215,105,720,720],widths:[320,640],css:320,background:'white',process:'Crop primary sculpture; source-coordinate outline mask excludes labels, wordmark, secondary icon, sheet rules, exterior construction guides and six endpoint markers; soft 5px mask edge; original RGB and internal shading retained; white flatten; Lanczos3; lossless WebP.',alpha:(x,y)=>{ const endMarkers=[[464,282],[683,281],[346,467],[800,467],[432,676],[715,671]]; const markerKeep=Math.min(...endMarkers.map(([mx,my])=>Math.max(0,Math.min(1,(Math.hypot(x-mx,y-my)-3)/2)))); return polygonAlpha(x,y,sculptureOutline,5)*markerKeep; },description:'Original six-ray porous sculpture with central ring, selected from the supplied board; a decorative image, not a runtime diagram.'});
await prepare({id:'wright-cameo',source:'wright-98952',crop:[100,70,1428,612],widths:[140,280],css:140,process:'Source-coordinate masks select both wings, original frame/struts and three figures; exclude earth and surrounding sky; near-white sky fade; original RGB retained; Lanczos3; lossless WebP.',alpha:(x,y,rgb)=>{let a=Math.max(...[wingTop,wingBottom,leftFigure,centerFigure,rightFigure].map(p=>polygonAlpha(x,y,p,1.8)),...frameLines.map(p=>lineAlpha(x,y,p,4.5)));return a*Math.max(0,Math.min(1,(231-Math.min(...rgb))/15));},description:'Small monochrome glider-and-figures cameo from the owner-provided photograph, with no inferred historical caption.'});
const manifest={version:'radiolaria-task03-assets-v1',date:'2026-10-02',source_map:'ASSET_MAP.json from the owner-provided Task03 package',rights_basis:'Owner-provided visual sources authorised for this local site preparation; no additional historic attribution inferred.',processing_script:'scripts/prepare-task03-assets.mjs',runtime:{node:process.version,sharp:sharp.versions.sharp,vips:sharp.versions.vips,webp:sharp.versions.webp},source_files_unchanged:true,generated_artwork:false,sources:sourceRecords,assets:outputs,total_derivative_bytes:outputs.reduce((n,a)=>n+a.bytes,0)};
await writeFile(join(root,'src/data/assets.generated.json'),JSON.stringify(manifest,null,2)+'\n');
await writeFile(join(root,'review/task03-assets-processing.json'),JSON.stringify({...manifest,scope:'Local pixel processing only. Visual inspection recorded separately; no browser PASS implied.'},null,2)+'\n');
console.log(outputs.map(x=>`${x.filename}: ${x.width}x${x.height}, ${x.bytes} bytes`).join('\n'));
