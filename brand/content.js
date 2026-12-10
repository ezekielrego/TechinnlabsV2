(() => {
  if(window.__techinnCopyMounted)return;
  window.__techinnCopyMounted=true;
  const labels={Pricing:'Explore Apps',Resources:'Roadmap & Resources',Download:'Videos','Star Us':'View Projects','Sign In':'Contribute','Sign Up':'Support Us'};
  const primaryLinks={'/pricing':'/#apps','/download':'/#videos','/login':'/#community','/signup':'/#support','https://github.com/hcengineering/platform':'/projects','https://github.com/ezekielrego':'/projects'};
  const setText=(node,value)=>{if(node&&node.textContent!==value)node.textContent=value;};
  function swapProjectsIcon(link){
    if(link.dataset.projectsIconApplied==='1')return;
    const svg=link.querySelector('svg');
    if(!svg)return;
    link.dataset.projectsIconApplied='1';
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('fill','none');
    svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','2');
    svg.setAttribute('stroke-linecap','round');
    svg.setAttribute('stroke-linejoin','round');
    svg.innerHTML='<rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/>';
  }
  function update(){
    for(const header of document.querySelectorAll('header,body > nav')){
      const walker=document.createTreeWalker(header,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const node=walker.currentNode,old=node.nodeValue.trim();
        if(labels[old])node.nodeValue=node.nodeValue.replace(old,labels[old]);
      }
      header.querySelectorAll('a[href]').forEach(a=>{
        const href=a.getAttribute('href');if(primaryLinks[href])a.setAttribute('href',primaryLinks[href]);
        if(a.getAttribute('href')==='/projects'){
          a.removeAttribute('target');
          a.removeAttribute('rel');
          swapProjectsIcon(a);
        }
      });
    }
    const hero=document.querySelector('.hero');
    if(!hero)return;
    setText(hero.querySelector('h1'),'Discover. Build. Share.');
    setText(hero.querySelector(':scope > .container > p'),'Free applications, clever shortcuts, and experimental tools. Discover what we’re building and help shape what comes next.');
    const cta=hero.querySelector(':scope > .container > div:nth-child(3) a');
    if(cta){cta.setAttribute('href','/#apps');setText(cta.querySelector('span'),'Explore Apps');}
    const anchors={'.stay-productive':'apps','.work-together':'videos','.source-of-truth':'roadmap','.knowledge':'documentation'};
    for(const [selector,id] of Object.entries(anchors)){const el=document.querySelector(selector);if(el)el.id=id;}
    const joinSection=Array.from(document.querySelectorAll('main > section')).find(s=>s.querySelector('h2')?.textContent?.includes('Join the Movement'));
    if(joinSection)joinSection.id='support';
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('header a,body > nav a,.hero a');
    if(!link)return;
    const url=new URL(link.href,location.href);
    if(url.origin===location.origin&&url.pathname.startsWith('/projects')){
      event.preventDefault();event.stopImmediatePropagation();
      document.querySelector('button[aria-label="Close menu"]')?.click();
      location.assign(url.pathname+url.search+url.hash);
      return;
    }
    if(url.origin!==location.origin||!url.hash)return;
    const target=document.getElementById(url.hash.slice(1));
    if(!target)return;
    event.preventDefault();event.stopImmediatePropagation();
    document.querySelector('button[aria-label="Close menu"]')?.click();
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  },true);
  setTimeout(()=>{
    update();
    let queued=false;
    new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;update();});}}).observe(document.body,{childList:true,subtree:true});
  },1300);
})();
