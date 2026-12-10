(() => {
 if(window.__techinnDev2)return;window.__techinnDev2=true;
 // Keep the experiment's navigation anchors on this version.
 const prepare=()=>{
  document.querySelectorAll('a[href^="/#"]').forEach(a=>a.setAttribute('href','/dev2'+a.getAttribute('href').slice(1)));
  document.querySelectorAll('.hero video').forEach(v=>{v.pause();v.removeAttribute('autoplay');});
 };
 document.addEventListener('play',event=>{
  const video=event.target;
  if(video instanceof HTMLVideoElement && (video.closest('.hero')||video.querySelector('source[src*="/cta/clock"]')))video.pause();
 },true);
 setTimeout(prepare,2200);
})();
