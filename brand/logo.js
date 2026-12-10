(() => {
if(window.__techinnLogoMounted)return;window.__techinnLogoMounted=true;
const fit=()=>{
const img=document.querySelector('header a[href="/"] > img');
document.querySelectorAll('link[rel="icon"],link[rel="shortcut icon"]').forEach(icon=>{
if(!icon.href.includes('/brand/favicon.svg'))icon.href='/brand/favicon.svg';
icon.type='image/svg+xml';icon.sizes='any';
});
if(!img)return;
if(!img.src.includes('/brand/logo.svg'))img.src='/brand/logo.svg';
if(img.alt!=='Techinn Labs')img.alt='Techinn Labs';
const link=img.parentElement;if(link.getAttribute('aria-label')!=='Techinn Labs home')link.setAttribute('aria-label','Techinn Labs home');
const label=link.querySelector('.sr-only');if(label&&label.textContent!=='Techinn Labs')label.textContent='Techinn Labs';
};
setTimeout(()=>{fit();const header=document.querySelector('header');if(header)new MutationObserver(fit).observe(header,{childList:true,subtree:true});},1200);
})();