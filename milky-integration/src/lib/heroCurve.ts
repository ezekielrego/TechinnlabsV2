import { POOL_CENTER_X, POOL_CENTER_Y, POOL_RADIUS_X, POOL_RADIUS_Y, SCENE_WIDTH, SCENE_HEIGHT } from './milkPhysics';

// The hero ends on the dish's lower ellipse, with smooth wings to the page edges.
export function createHeroCurve(hero:HTMLElement,artwork:HTMLElement){
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg');svg.classList.add('hero-dish-boundary');svg.setAttribute('aria-hidden','true');svg.setAttribute('preserveAspectRatio','none');
 const fill=document.createElementNS(ns,'path'),rim=document.createElementNS(ns,'path');
 fill.setAttribute('fill','#f6f6f6');rim.setAttribute('fill','none');rim.setAttribute('stroke','#91a9e3');rim.setAttribute('stroke-opacity','.28');rim.setAttribute('stroke-width','1.5');
 svg.append(fill,rim);hero.append(svg);
 const following=document.querySelector<HTMLElement>('.stay-productive')?.parentElement;
 const oldMargin=following?.style.marginTop||'';
 const update=()=>{
  const h=hero.getBoundingClientRect(),a=artwork.getBoundingClientRect();
  if(!a.width||!a.height||!h.width)return;
  const scale=Math.min(a.width/SCENE_WIDTH,a.height/SCENE_HEIGHT);
  const paddingX=(a.width-SCENE_WIDTH*scale)/2,paddingY=(a.height-SCENE_HEIGHT*scale)/2;
  // Hero is mirrored; convert the dish's screen position into its local SVG coordinates.
  const cx=h.right-(a.left+paddingX+POOL_CENTER_X*scale);
  const cy=a.top-h.top+paddingY+POOL_CENTER_Y*scale+2;
  const rx=POOL_RADIUS_X*scale,ry=POOL_RADIUS_Y*scale;
  const left=cx-rx,right=cx+rx,wing=Math.max(16,ry*1.3),edgeY=cy-wing;
  const boundary=`M0 ${edgeY} C${left*.55} ${edgeY} ${left} ${edgeY} ${left} ${cy} A${rx} ${ry} 0 0 0 ${right} ${cy} C${right} ${edgeY} ${right+(h.width-right)*.45} ${edgeY} ${h.width} ${edgeY}`;
  svg.setAttribute('viewBox',`0 0 ${h.width} ${h.height}`);
  fill.setAttribute('d',`${boundary} L${h.width} ${h.height+1} H0 Z`);rim.setAttribute('d',boundary);
  if(following){
   const color=getComputedStyle(following).backgroundColor;if(color!=='rgba(0, 0, 0, 0)')fill.setAttribute('fill',color);
   following.style.marginTop=`-${Math.max(0,h.height-(cy+ry+2))}px`;
  }
  svg.dataset.dishCenter=String(h.width-cx);svg.dataset.dishBottom=String(cy+ry);
 };
 return {update,dispose:()=>{svg.remove();if(following)following.style.marginTop=oldMargin;}};
}
