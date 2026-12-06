(() => {
  'use strict';

  // A downloaded review copy can also be opened directly in a browser.
  if (location.protocol === 'file:') {
    for (const link of document.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href');
      if (/^(?:\.\.\/)+[a-z-]*\/?$/.test(href)) link.setAttribute('href', href + 'index.html');
    }
  }

  const measurementId = 'G-51PRRH8Y3M';
  const {pageType, guideId} = document.documentElement.dataset;
  const context = guideId ? {page_type: pageType, guide_id: guideId} : {page_type: pageType};
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  // Preview interactions must not alter the live property's visitor counts.
  if (location.hostname !== 'arielesc.github.io') window['ga-disable-' + measurementId] = true;
  gtag('js', new Date());
  gtag('config', measurementId, context); // The configuration sends the initial page_view.
  function track(event, parameters = {}) {
    gtag('event', event, {...context, ...parameters});
  }

  function buttonLocation(element) {
    if (element.dataset.location) return element.dataset.location;
    if (element.closest('.hero-photo,header')) return 'hero';
    if (element.closest('#order,.home-closing,footer')) return 'footer';
    return 'middle';
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const location = {button_location: buttonLocation(link)};
    if (link.dataset.event) track(link.dataset.event, location);
    if (pageType === 'home' && link.dataset.guide) {
      track('guide_card_click', {...location, guide_id: link.dataset.guide.replace(/-/g, '_')});
    }
    if (['instagram.com', 'www.instagram.com'].includes(link.hostname)) track('instagram_click', location);
  });

  for (const faq of document.querySelectorAll('details')) {
    faq.addEventListener('toggle', () => {
      if (faq.open) track('faq_open', {question: faq.querySelector('summary').textContent.trim()});
    });
  }

  const thresholds = [25, 50, 75, 90];
  let nextThreshold = 0;
  let pendingFrame = false;
  function checkDepth() {
    pendingFrame = false;
    const documentHeight = document.documentElement.scrollHeight;
    const bottom = window.scrollY + window.innerHeight;
    const depth = 100 * bottom / documentHeight;
    while (nextThreshold < thresholds.length && depth >= thresholds[nextThreshold]) {
      track('scroll_depth', {scroll_percentage: thresholds[nextThreshold++]});
    }
  }
  function scheduleDepthCheck() {
    if (pendingFrame || nextThreshold === thresholds.length) return;
    pendingFrame = true;
    requestAnimationFrame(checkDepth);
  }
  window.addEventListener('load', scheduleDepthCheck);
  window.addEventListener('scroll', scheduleDepthCheck, {passive: true});
  window.addEventListener('resize', scheduleDepthCheck);


const gal=document.querySelector('.photo-dialog'); let current=[],idx=0;
function showPhoto(){let b=current[idx],im=b.querySelector('img'),caption=b.querySelector('.photo-label').textContent;gal.querySelector('img').src=im.currentSrc||im.src;gal.querySelector('img').alt=caption;gal.querySelector('.photo-name').textContent=caption;gal.querySelector('.gallery-back').disabled=idx===0;gal.querySelector('.gallery-next').disabled=idx>=current.length-1}
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{current=[...b.closest('.travel-grid,.cro-photo-grid').querySelectorAll('[data-photo]')].filter(e=>!e.closest('figure').hidden);idx=current.indexOf(b);showPhoto();gal.showModal()}));function move(dir){const next=idx+dir;if(next>=0&&next<current.length){idx=next;showPhoto()}}
gal.querySelector('.gallery-back').onclick=()=>move(-1);gal.querySelector('.gallery-next').onclick=()=>move(1);gal.querySelector('.gallery-close').onclick=()=>gal.close();gal.addEventListener('click',e=>{if(e.target===gal)gal.close()});gal.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?1:-1)}});


  const dlg=document.querySelector('.guide-sample-dialog');
  if(dlg){
    const scroll=dlg.querySelector('.sample-scroll'), zoom=dlg.querySelector('.sample-zoom'), frame=scroll.querySelector('iframe');
    let opener;
    const resize=new ResizeObserver(es=>{for(const {target,contentRect} of es)target.style.setProperty('--guide-scale',contentRect.width/794)});
    document.querySelectorAll('.sample-window').forEach(e=>resize.observe(e));
    function setZoom(on){dlg.classList.toggle('is-zoomed',on);zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'התאמה למסך':'הגדלת הטקסט';scroll.scrollTop=0;scroll.scrollLeft=0}
    document.querySelectorAll('[data-sample-page]').forEach(a=>a.addEventListener('click',e=>{
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();opener=a;dlg.querySelector('strong').textContent=a.querySelector('figcaption').innerText.replace(/\n+/g,' · ');
      frame.onload=()=>{scroll.scrollTop=0};frame.src=a.href;dlg.showModal();setZoom(false);dlg.querySelector('.sample-close').focus({preventScroll:true});
    }));
    zoom.onclick=()=>setZoom(!dlg.classList.contains('is-zoomed'));
    dlg.querySelector('.sample-close').onclick=()=>dlg.close();
    dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
    dlg.addEventListener('close',()=>opener?.focus({preventScroll:true}));
  }

  const modal=document.getElementById('purchaseModal');
  if(!modal)return;
  const form=modal.querySelector('#purchaseForm'),status=modal.querySelector('#purchaseStatus'),submit=form.querySelector('button[type=submit]');
  const defaultLabel=submit.textContent; status.tabIndex=-1;status.setAttribute('role','status');
  let opener,started=false,submitted=false,previousOverflow;
  function locationForOpen(){return {button_location:opener?buttonLocation(opener):'middle'}}
  document.querySelectorAll('[data-purchase-open]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();if(modal.open)return;opener=button;
    track('purchase_click',locationForOpen());previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';modal.showModal();
    (submitted?status:form.querySelector('input:not([type=hidden])')).focus({preventScroll:true});
    track('purchase_modal_open',locationForOpen());
  }));
  modal.querySelector('[data-purchase-close]').onclick=()=>modal.close();
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  modal.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;opener?.focus({preventScroll:true})});
  function markStarted(){if(!started){started=true;track('form_start',locationForOpen())}}
  form.addEventListener('input',markStarted);
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(submit.disabled||submitted)return;
    markStarted();const parameters=locationForOpen();
    const payload=new FormData(form);payload.set('guide_id',guideId);
    submit.disabled=true;submit.textContent='שולח...';
    try{
      const response=await fetch(form.action,{method:'POST',body:payload,headers:{Accept:'application/json'}});
      if(!response.ok)throw new Error('Submission rejected');
      submitted=true;form.classList.add('hidden');status.classList.add('show');
      if(modal.open)status.focus({preventScroll:true});
      track('purchase_lead_submitted',parameters);
    }catch{
      submit.disabled=false;submit.textContent=defaultLabel;
      window.alert('לא הצלחנו לשלוח כרגע. נסו שוב בעוד רגע.');
    }
  });

})();
