import { POOL_CENTER_X, POOL_CENTER_Y, POOL_RADIUS_X, POOL_RADIUS_Y } from './milkPhysics';
// Blue atmospheric light built from the lettering's alpha, with no rectangular backplate.
export interface MilkContour {path:Path2D;length:number;start:number;}
export interface MilkAura {smoke:HTMLCanvasElement;rim:HTMLCanvasElement;contours:MilkContour[];length:number;}
const W=1536,H=1024,STEP=4;
function sheet(){const c=document.createElement('canvas');c.width=W/2;c.height=H/2;return c;}
export function createMilkAura(letters:HTMLCanvasElement):MilkAura {
 const tint=sheet(),t=tint.getContext('2d')!;
 t.drawImage(letters,0,0,tint.width,tint.height);t.globalCompositeOperation='source-in';t.fillStyle='#7297ff';t.fillRect(0,0,tint.width,tint.height);
 const smoke=sheet(),s=smoke.getContext('2d')!;
 // Precompute soft, irregular wisps once; animation only drifts this transparent texture.
 const cloud=s.createImageData(smoke.width,smoke.height),grid=new Float32Array(4096);
 let seed=3187;for(let i=0;i<grid.length;i++){seed=(seed*1664525+1013904223)>>>0;grid[i]=seed/4294967296;}
 const noise=(x:number,y:number)=>{const ix=Math.floor(x),iy=Math.floor(y);let a=x-ix,b=y-iy;a=a*a*(3-2*a);b=b*b*(3-2*b);const at=(dx:number,dy:number)=>grid[((iy+dy)&63)*64+((ix+dx)&63)];return (at(0,0)*(1-a)+at(1,0)*a)*(1-b)+(at(0,1)*(1-a)+at(1,1)*a)*b;};
 for(let y=0;y<smoke.height;y++)for(let x=0;x<smoke.width;x++){
  const nx=(x-384)/355,ny=(y-243)/270;
  const envelope=Math.pow(Math.max(0,1-.7*nx*nx-.7*ny*ny),1.6);
  const n=noise(x/110,y/100)*.53+noise(x/51+8,y/43)*.28+noise(x/22,y/27+12)*.19;
  const edge=Math.min(1,x/45,y/45,(smoke.width-x-1)/50,(smoke.height-y-1)/45);
  const i=(y*smoke.width+x)*4;cloud.data[i]=67;cloud.data[i+1]=101;cloud.data[i+2]=218;
  cloud.data[i+3]=Math.max(0,(n-.18)*155*envelope*edge);
 }
 s.putImageData(cloud,0,0);

 for(const blur of [20,48,80]){s.shadowColor=blur===80?'#325cb7':'#5674ee';s.shadowBlur=blur;s.globalAlpha=.5;s.drawImage(tint,0,0);}
 s.globalCompositeOperation='destination-out';s.globalAlpha=1;s.drawImage(letters,0,0,smoke.width,smoke.height);
 // Fade the haze before the cropped dish edge so it cannot produce a visible box.
 s.globalCompositeOperation='destination-in';const fade=s.createLinearGradient(0,0,smoke.width,0);
 fade.addColorStop(0,'transparent');fade.addColorStop(.102,'transparent');fade.addColorStop(.18,'white');fade.addColorStop(.86,'white');fade.addColorStop(1,'transparent');s.fillStyle=fade;s.fillRect(0,0,smoke.width,smoke.height);
 const rim=sheet(),r=rim.getContext('2d')!;r.shadowColor='#789dff';r.shadowBlur=8;r.drawImage(tint,0,0);r.globalCompositeOperation='destination-out';r.drawImage(letters,0,0,rim.width,rim.height);
 // Trace closed pixel-boundary loops at quarter resolution, including separate letters.
 const sample=document.createElement('canvas');sample.width=W/STEP;sample.height=H/STEP;const sc=sample.getContext('2d')!;sc.drawImage(letters,0,0,sample.width,sample.height);
 const pixels=sc.getImageData(0,0,sample.width,sample.height).data;
 const solid=(x:number,y:number)=>x>=0&&y>=0&&x<sample.width&&y<sample.height&&pixels[(y*sample.width+x)*4+3]>100;
 type Edge={x:number;y:number;ex:number;ey:number};const edges=new Map<string,Edge[]>();
 const edge=(x:number,y:number,ex:number,ey:number)=>{const k=x+','+y;const a=edges.get(k)||[];a.push({x,y,ex,ey});edges.set(k,a);};
 for(let y=0;y<sample.height;y++)for(let x=0;x<sample.width;x++){if(!solid(x,y))continue;
  if(!solid(x,y-1))edge(x,y,x+1,y);if(!solid(x+1,y))edge(x+1,y,x+1,y+1);
  if(!solid(x,y+1))edge(x+1,y+1,x,y+1);if(!solid(x-1,y))edge(x,y+1,x,y);
 }
 const contours:MilkContour[]=[];let total=0;
 while(edges.size){const key=edges.keys().next().value!;let k=key;const points:{x:number;y:number}[]=[];
  for(let guard=0;guard<20000;guard++){const a=edges.get(k);if(!a?.length)break;const e=a.pop()!;if(!a.length)edges.delete(k);points.push({x:e.x*STEP,y:e.y*STEP});k=e.ex+','+e.ey;if(k===key)break;}
  if(points.length<24)continue;
  const path=new Path2D(),n=points.length;
  path.moveTo((points[n-1].x+points[0].x)/2,(points[n-1].y+points[0].y)/2);
  for(let i=0;i<n;i++){const p=points[i],next=points[(i+1)%n];path.quadraticCurveTo(p.x,p.y,(p.x+next.x)/2,(p.y+next.y)/2);}path.closePath();
  const length=n*STEP;contours.push({path,length,start:total});total+=length;
 }
 const dish=new Path2D();dish.ellipse(POOL_CENTER_X,POOL_CENTER_Y,POOL_RADIUS_X,POOL_RADIUS_Y,0,0,Math.PI*2);
 const dishLength=Math.PI*(3*(POOL_RADIUS_X+POOL_RADIUS_Y)-Math.sqrt((3*POOL_RADIUS_X+POOL_RADIUS_Y)*(POOL_RADIUS_X+3*POOL_RADIUS_Y)));
 contours.push({path:dish,length:dishLength,start:total});total+=dishLength;
 return {smoke,rim,contours,length:total};
}
export function renderMilkAura(ctx:CanvasRenderingContext2D,time:number,aura:MilkAura){
 ctx.save();ctx.globalCompositeOperation='screen';
 const drift=Math.sin(time*.23)*9;
 ctx.globalAlpha=.72+Math.sin(time*.4)*.08;ctx.drawImage(aura.smoke,0,drift,W,H);
 ctx.globalAlpha=.42;ctx.drawImage(aura.rim,0,0,W,H);
 // Two highlights travel exclusively on the alpha contours: no connector across the artwork.
 for(let i=0;i<2;i++){
  const position=(time*aura.length/24+i*aura.length*.5)%Math.max(1,aura.length);
  const c=aura.contours.find(c=>position>=c.start&&position<c.start+c.length);if(!c)continue;
  const tail=Math.min(180,c.length*.65);ctx.setLineDash([tail,c.length+300]);ctx.lineDashOffset=-(position-c.start);
  ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=.85;
  ctx.strokeStyle='#7fa2ff';ctx.lineWidth=7;ctx.shadowColor='#4c72ff';ctx.shadowBlur=24;ctx.stroke(c.path);
  ctx.strokeStyle='#f0f5ff';ctx.lineWidth=2;ctx.shadowBlur=9;ctx.stroke(c.path);
 }
 ctx.restore();
}
