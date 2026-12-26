(() => {
  'use strict';
  const $ = (s,base=document) => base.querySelector(s);
  const all = (s,base=document) => [...base.querySelectorAll(s)];
  // Preserve incoming links from earlier corporate pages.
  const legacyLinks={'#leadership':'company.html#leadership','#approach':'./#capabilities','#performance':'past-performance.html'};
  if (document.body.classList.contains('home-page') && Object.hasOwn(legacyLinks,location.hash)) {
    location.replace(new URL(legacyLinks[location.hash],document.currentScript.src).href);
  }
  const header = $('.main-header');
  const toggle = $('.mobile-toggle');
  const menus = all('.nav-item[aria-controls]');
  const onScroll = () => header.classList.toggle('scrolled',scrollY>12);
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});
  function openGroup(active) {
    for(const item of menus) {
      item.setAttribute('aria-expanded',String(active===item));
      document.getElementById(item.getAttribute('aria-controls')).hidden=active!==item;
    }
  }
  function mobile(open) {
    header.classList.toggle('expanded',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    openGroup(null);
  }
  menus.forEach(item => item.addEventListener('click', () => {
    openGroup(item.getAttribute('aria-expanded')==='true'?null:item);
  }));
  toggle.addEventListener('click',e=>{
    const opening=toggle.getAttribute('aria-expanded')==='false';
    mobile(opening);
    if(opening && e.detail===0)menus[0].focus();
  });
  header.addEventListener('focusin',e=>{
    if(header.classList.contains('expanded') && e.target.matches('.nav-ask, .brand')) mobile(false);
  });
  document.addEventListener('click',e=>{
    if(!header.contains(e.target) || e.target.closest('a,[data-open]')) mobile(false);
    else if(!e.target.closest('.group'))openGroup(null);
  });
  header.addEventListener('focusout',e=>{
    if(!header.contains(e.relatedTarget) && e.relatedTarget) mobile(false);
    else if(!e.target.closest('.group')?.contains(e.relatedTarget) && e.relatedTarget)openGroup(null);
  });
  window.matchMedia('(max-width: 960px)').addEventListener('change',()=>mobile(false));
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||$('dialog[open]'))return;
    const active=menus.find(item=>item.getAttribute('aria-expanded')==='true');
    if(active) {openGroup(null);active.focus();}
    else if(header.classList.contains('expanded')){mobile(false);toggle.focus();}
  });

  const cinema = $('#cinema');
  const video = $('video',cinema);
  const contact = $('#contact-form');
  const form = $('#draft');
  const topic = $('#topic');
  const status = $('.confirmation');
  const fallback = $('.copy-fallback');
  const clearNotice = () => {status.textContent='';fallback.hidden=true;};
  const updateForm = () => {
    const type=topic.value;
    $('#inquiry-title').textContent = type==='partner'?'Partner with Domani':type==='contact'?'Contact Domani':'Request a demo';
    $('.inquiry-intro').textContent=(['demo','finance'].includes(type)?'Tell us what you’d like to see. ':'')+'Your email app will open with a draft for you to review and send.';
    form.elements.message.placeholder=type==='partner'?'Tell us about a teaming opportunity.':type==='contact'?'How can we help?':'What workflow would you like to discuss?';
    clearNotice();
  };
  topic.addEventListener('change',updateForm);
  form.addEventListener('input',clearNotice);
  let filmTrigger, contactTrigger;
  const canOpen=(e,dialog)=>typeof dialog.showModal==='function' &&
    !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  all('[data-film]').forEach(b=>b.addEventListener('click',e=>{
    if(!canOpen(e,cinema))return;
    e.preventDefault();
    filmTrigger=b;
    cinema.showModal();
    video.play().catch(()=>{ /* Native controls remain available. */ });
  }));
  cinema.addEventListener('close',()=>{video.pause();video.currentTime=0;});
  all('dialog').forEach(d=>{
    $('.close-dialog',d).addEventListener('click',()=>d.close());
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const r = d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
    });
  });
  contact.addEventListener('close',()=>contactTrigger?.focus({preventScroll:true}));
  all('[data-open]').forEach(b=>b.addEventListener('click',e=>{
    if(!canOpen(e,contact))return;
    e.preventDefault();
    contactTrigger=cinema.open?filmTrigger:b;
    if(b.closest('.drop')){
      contactTrigger=header.classList.contains('expanded')?toggle:b.closest('.group').querySelector('.nav-item');
    }
    if(cinema.open)cinema.close();
    mobile(false);
    topic.value=b.dataset.open;
    updateForm();
    contact.showModal();
    contact.scrollTop=0;
  }));
  function draft() {
    const obj = Object.fromEntries(new FormData(form));
    const name = obj.name.trim(), org = obj.org.trim(), message = obj.message.trim();
    const subject = topic.selectedOptions[0].textContent+(org?' — '+org:'');
    const intro = {
      demo:'I’d like to request a Deleg8 demonstration.',
      finance:'I’d like to see a demonstration of Deleg8 financial drills.',
      partner:'I’d like to discuss teaming and contracting opportunities with Domani Group.',
      contact:'I’d like to speak with the Domani Group team.'
    }[obj.topic];
    const sign = ['Thank you,',name,org].filter(Boolean).join('\n');
    const body = ['Hello Domani Group,',intro,message,sign].filter(Boolean).join('\n\n');
    return {subject,body,recipient:'info@domanigroup.ai'};
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const {subject,body,recipient}=draft();
    location.href='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    status.textContent='Send the draft in your email app. If it didn’t open, copy your inquiry and email us directly.';
  });
  $('[data-copy]').addEventListener('click',async()=>{
    const {subject,body,recipient}=draft();
    const content='To: '+recipient+'\nSubject: '+subject+'\n\n'+body;
    try {
      await navigator.clipboard.writeText(content);
      status.textContent='Inquiry copied. Paste it into your email app to send.';
    }catch{
      fallback.value=content;fallback.hidden=false;
      fallback.select();
      status.textContent='Copy the selected inquiry into your email app.';
    }
  });

  const format = value => Number(value).toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  const slider = $('#obligations');
  if(slider) {
    function updateBudget() {
      const amount=Number(slider.value);
      slider.style.setProperty('--amount',(amount/Number(slider.max)*100)+'%');
      slider.setAttribute('aria-valuetext',format(amount)+' obligated');
      $('#spent').textContent=format(amount);
      $('#balance').textContent=format(Number(slider.max)-amount);
    }
    slider.addEventListener('input',updateBudget);updateBudget();
  }
  const entries = all('.point');
  function inspect(entry) {
    for(const point of entries){
      point.classList.toggle('show-values',point===entry);
    }
  }
  entries.forEach((point,i)=>{
    point.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')inspect(point);});
    point.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')inspect(null);});
    point.addEventListener('click',()=>inspect(point));
    point.addEventListener('focus',()=>inspect(point));
    point.addEventListener('blur',()=>inspect(null));
    point.addEventListener('keydown',e=>{
      const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:entries.length-1}[e.key];
      if(Number.isInteger(next)){
        e.preventDefault();
        entries[Math.max(0,Math.min(entries.length-1,next))].focus();
      }
    });
  });
  if(entries.length){
    document.addEventListener('keydown',e=>{if(e.key==='Escape')inspect(null);});
    document.addEventListener('pointerdown',e=>{if(!e.target.closest('.point'))inspect(null);});
  }

  const panel = $('#demo-body');
  if(panel) {
    const demo = $('.demo-shell');
    const action=(name,to,style='small-action')=>'<button class="'+style+'" type="button" data-step="'+to+'">'+name+'</button>';
    const reset=action('Reset demo','start','reset');
    const line = '<div class="request"><span>Training <small>Flight crew qualification</small></span><strong>$45,000</strong></div>';
    const question = '<p class="field-name">What happens if this goes unfunded?</p>';
    const steps={
      start:'<div class="sample-row"><b>Awaiting director review</b></div>'+line+'<div class="request"><span>Equipment <small>Simulator upgrades</small></span><strong>$30,000</strong></div><div class="sample-actions"><span>Try changing this drill</span>'+action('Add a question','question')+'</div>',
      question:'<div class="sample-row"><b>New question</b>'+reset+'</div>'+question+'<p>Ask all 12 teams for an answer, or make the question optional and keep the current reviews moving.</p><div class="sample-actions decisions">'+action('Ask all teams','return')+action('Continue reviews','continue','reset')+'</div>',
      return:'<div class="sample-row"><b>Teams can update their entries</b>'+reset+'</div>'+line+question+'<p>All 12 requests are back with their teams. Existing answers and prior approvals remain in the history.</p><div class="sample-actions">'+action('View training response','answered')+'</div>',
      continue:'<div class="sample-row"><b>Optional question added</b>'+reset+'</div>'+line+question+'<p>All 10 approvals stand. The director can keep reviewing both open requests, and teams can supply the additional detail.</p><div class="sample-actions">'+action('View training response','optional')+'</div>',
      answered:'',optional:''
    };
    const response='<div class="sample-row"><b>Training team response</b>'+reset+'</div>'+line+question+'<p class="response">“Six flight crews would miss their training window.”</p><div class="sample-actions"><span>Original request and history retained</span>'+action('Try again','start','reset')+'</div>';
    steps.answered=response;
    steps.optional=response;
    function render(step) {
      const back=step==='return'||step==='answered';
      const answered=step==='answered';
      $('#approved').textContent=answered?'1':back?'0':'10';
      $('#review-label').textContent=back?'Awaiting input':'In review';
      $('#review').textContent=answered?'11':back?'12':'2';
      $('.stats div:nth-child(3) span').textContent=back?'Updated':'Approved';
      demo.style.setProperty('--percent',answered?'8.33%':back?'0%':'83.33%');
      panel.innerHTML=steps[step];
    }
    render('start');
    panel.addEventListener('click',e=>{
      const btn=e.target.closest('[data-step]');
      if(!btn)return;
      render(btn.dataset.step);
      const next=$('.small-action',panel)||$('.reset',panel);
      next.focus({preventScroll:true});
      const rect=next.getBoundingClientRect();
      if(rect.top<90||rect.bottom>window.innerHeight)next.scrollIntoView({block:'center'});
    });
  }
})();

// Switch among equivalent views of the illustrative budget.
document.querySelectorAll('.chart-controls button').forEach(button => {
  button.addEventListener('click', () => {
    for (const option of button.parentElement.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option===button));
      document.getElementById(option.getAttribute('aria-controls')).hidden=option!==button;
    }
  });
});
