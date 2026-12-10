(() => {
  if(window.__heroLoadersMounted)return;
  window.__heroLoadersMounted=true;
  const init=()=>{
    const hero=document.querySelector('.hero');
    const cta=Array.from(document.querySelectorAll('main > section')).find(s=>s.querySelector('source[src*="/cta/clock"], img[src*="cta-illustration"]')||s.querySelector('h2')?.textContent?.includes('Join the Movement'))||document.querySelector('main > section:last-child');
    if(!hero)return;
    const tracked=new WeakSet();
    let lastVideo=null;
    const check=()=>{
      const video=Array.from(hero.querySelectorAll('video')).find(v=>
        (v.currentSrc||v.src||'').includes('/hero/hero.') ||
        Array.from(v.querySelectorAll('source')).some(s=>s.src.includes('/hero/hero.')));
      if(!video)return;
      lastVideo=video;
      const state=()=>{
        if(video!==lastVideo||!video.isConnected||hero.dataset.beamState==='ready')return;
        hero.dataset.beamState=video.error?'failed':video.readyState>=2?'ready':'loading';
      };
      if(!tracked.has(video)){
        tracked.add(video);
        for(const name of ['loadeddata','canplay','playing','waiting','stalled','emptied','error'])video.addEventListener(name,state);
      }
      state();
    };
    check();
    const observer=new MutationObserver(check);
    observer.observe(hero,{childList:true,subtree:true});
    const watchdog=setTimeout(()=>{
      if(hero.dataset.beamState!=='ready'&&(!lastVideo||lastVideo.error||lastVideo.readyState<2))hero.dataset.beamState='failed';
      if(cta && cta.dataset.ghostState!=='ready')cta.dataset.ghostState='failed';
    },45000);
    document.querySelectorAll('script[src*="/ghost/ghost.js"]').forEach(s=>s.addEventListener('error',()=>{if(cta)cta.dataset.ghostState='failed';}));
    window.addEventListener('pagehide',e=>{if(!e.persisted){observer.disconnect();clearTimeout(watchdog)}},{once:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
