(()=>{
  const header=document.querySelector('.signature-header');
  const spacer=document.querySelector('.signature-spacer');
  if(!header||!spacer)return;
  let compact=false,queued=false;
  const sync=()=>{
    queued=false;
    const y=Math.max(0,window.scrollY);
    // A small hysteresis prevents flicker near the threshold.
    const next=compact?y>28:y>70;
    if(next!==compact){compact=next;header.classList.toggle('is-compact',compact);}
  };
  const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(sync);}};
  // Reserve the expanded header's actual height without changing it on scroll.
  const measure=()=>{
    const clone=header.cloneNode(true);
    clone.classList.remove('is-compact');
    clone.style.cssText='visibility:hidden;pointer-events:none;transition:none!important';
    clone.setAttribute('aria-hidden','true');clone.inert=true;
    document.body.append(clone);
    spacer.style.height=Math.ceil(clone.getBoundingClientRect().height)+'px';
    clone.remove();
  };
  measure();sync();
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',()=>{measure();schedule();},{passive:true});
  document.fonts?.ready.then(measure);
  // New tabs open at their beginning, so the previous tab's scroll is not inherited.
  header.querySelectorAll('nav [data-page]').forEach(button=>button.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'instant'});schedule();}));
})();
