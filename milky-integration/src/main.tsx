import React from 'react';
import { createRoot } from 'react-dom/client';
import LiquidMilkTypography from './components/LiquidMilkTypography';
import { createHeroCurve } from './lib/heroCurve';
function mount(){
 const image=document.querySelector<HTMLImageElement>('.hero img[src*="hero-illustration"]');
 if(!image||document.querySelector('.milky-hero-stage'))return;
 const stage=document.createElement('div');stage.className='milky-hero-stage';
 const root=document.createElement('div');root.className='milky-hero-root';stage.append(root);
 const experimental=/^\/dev2\/?$/.test(location.pathname);
 if(experimental)document.querySelector('.hero')!.append(stage);
 else image.insertAdjacentElement('afterend',stage);
 const hero=document.querySelector<HTMLElement>('.hero')!;
 const boundary=createHeroCurve(hero,root);
 const alignCentered=()=>{
  if(!stage.isConnected)return;
  if(experimental){boundary.update();return;}
  const offset=parseFloat(stage.style.getPropertyValue('--milk-center-x'))||0;
  const bounds=root.getBoundingClientRect();const heroBounds=hero.getBoundingClientRect();
  const originalCenter=bounds.left+bounds.width/2-offset;
  stage.style.setProperty('--milk-center-x',`${heroBounds.left+heroBounds.width/2-80-originalCenter}px`);
  boundary.update();

 };
 alignCentered();
 const layout=new ResizeObserver(alignCentered);layout.observe(stage);
 const resize=()=>requestAnimationFrame(alignCentered);
 window.addEventListener('resize',resize);document.fonts.ready.then(alignCentered);

 createRoot(root).render(<LiquidMilkTypography ariaLabel="Useful software. Built differently. Techinn Labs — interactive milky lettering and splash pool"/>);
 let impactTimer=0;
 const observer=new IntersectionObserver(([entry])=>stage.dataset.visible=String(entry.isIntersecting));observer.observe(stage);
 const pulse=setInterval(()=>{
  const video=document.querySelector<HTMLVideoElement>('.hero video');
  if(document.hidden||stage.dataset.visible!=='true'||!video||video.paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  impactTimer=window.setTimeout(()=>window.dispatchEvent(new Event('techinn:beam-impact')),1000);
 },5000);
 window.addEventListener('pagehide',event=>{if(!event.persisted){clearInterval(pulse);clearTimeout(impactTimer);observer.disconnect();layout.disconnect();boundary.dispose();window.removeEventListener('resize',resize);}},{once:true});
}
setTimeout(mount,1600);
