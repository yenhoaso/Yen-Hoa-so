/* Yên Hòa Số 2.2.1 – ảnh địa phương, tự chuyển và điều khiển thủ công.
   Chỉ bổ sung phần trình bày trên #home, không gửi dữ liệu hay tác động đồng bộ. */
(() => {
  'use strict';
  const SLIDES = [
    {src:'hero-yen-hoa.webp',caption:'Chùa Ngọc Quán',position:'50% 47%'},
    {src:'hero-vincom.webp',caption:'Vincom Center Trần Duy Hưng',position:'50% 50%',contain:true},
    {src:'hero-dinh-ha-yen-quyet.webp',caption:'Đình Hạ Yên Quyết',position:'50% 42%'},
    {src:'hero-pho-co-hoa.webp',caption:'Đường phố rực rỡ cờ hoa',position:'50% 48%'},
    {src:'hero-goc-chuyen-doi-so.webp',caption:'Góc chuyển đổi số tại cộng đồng',position:'50% 45%'}
  ];
  const PERIOD=6000;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let controller=null;
  let chosen=0;
  let userPaused=media.matches;
  const el=(tag,className,text)=>{const v=document.createElement(tag);v.className=className;if(text)v.textContent=text;return v;};
  function mount(hero){
    if (!hero || hero.classList.contains('yh-hero-rotating'))return;
    const text=el('div','yh-hero-copy');
    // Preserve the actual title and summary from the running app.
    for (const child of Array.from(hero.children)) {
      if (child.matches('.eyebrow,h1,p'))text.append(child);
    }
    const photo=el('div','yh-photo');
    photo.setAttribute('role','region');
    photo.setAttribute('aria-label','Hình ảnh phường Yên Hòa');
    const pictures=SLIDES.map((s,i)=>{
      const img=el('img','yh-photo-slide');
      img.alt=s.caption; img.decoding='async'; img.style.objectPosition=s.position;
      if(s.contain)img.classList.add('yh-photo-contain');
      if(i===chosen){img.src=s.src;img.fetchPriority='high';img.classList.add('yh-active');}
      else {img.src=s.src;img.setAttribute('aria-hidden','true');}
      photo.append(img);return img;
    });
    const credit=el('div','yh-photo-caption');
    photo.append(credit);
    const controls=el('div','yh-photo-controls');
    const makeButton=(label,symbol)=>{const b=el('button','yh-photo-button',symbol);b.type='button';b.setAttribute('aria-label',label);b.title=label;return b;};
    const back=makeButton('Ảnh trước','‹');
    const pause=makeButton('Tạm dừng chuyển ảnh','Ⅱ');
    const next=makeButton('Ảnh sau','›');
    controls.append(back,pause,next);
    photo.append(controls);
    const dots=el('div','yh-photo-dots');
    dots.setAttribute('aria-hidden','true');
    const markers=SLIDES.map(()=>{const d=el('span','yh-photo-dot');dots.append(d);return d;});
    photo.append(dots);
    hero.classList.add('yh-hero-rotating');
    hero.append(text,photo);
    let timer=0, near=true, hover=false,focus=false,failed=new Set();
    const clear=()=>{if(timer)window.clearTimeout(timer);timer=0;};
    function label(){
      pause.textContent=userPaused?'▶':'Ⅱ';
      const msg=userPaused?'Tiếp tục tự chuyển ảnh':'Tạm dừng chuyển ảnh';
      pause.setAttribute('aria-label',msg);pause.title=msg;
    }
    function schedule(){
      clear();
      if(!hero.isConnected||document.hidden||userPaused||hover||focus||!near||failed.size>=SLIDES.length-1)return;
      timer=window.setTimeout(()=>move(1,false),PERIOD);
    }
    function show(){
      for(let i=0;i<pictures.length;i++){
        pictures[i].classList.toggle('yh-active',i===chosen);
        if(i===chosen)pictures[i].removeAttribute('aria-hidden');
        else pictures[i].setAttribute('aria-hidden','true');
        markers[i].classList.toggle('yh-active',i===chosen);
      }
      credit.textContent=SLIDES[chosen].caption;
      label();
    }
    function move(step,manual){
      for(let count=0;count<SLIDES.length;count++) {
        chosen=(chosen+step+SLIDES.length)%SLIDES.length;
        if(!failed.has(chosen))break;
      }
      if(manual){userPaused=true;credit.setAttribute('aria-live','polite');}
      else credit.removeAttribute('aria-live');
      show();schedule();
    }
    back.addEventListener('click',()=>move(-1,true));
    next.addEventListener('click',()=>move(1,true));
    pause.addEventListener('click',()=>{userPaused=!userPaused;label();schedule();});
    controls.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1,true);}
    });
    photo.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule();}});
    photo.addEventListener('pointerleave',()=>{hover=false;schedule();});
    photo.addEventListener('focusin',()=>{focus=true;schedule();});
    photo.addEventListener('focusout',e=>{if(!photo.contains(e.relatedTarget)){focus=false;schedule();}});
    let start=null;
    photo.addEventListener('touchstart',e=>{if(e.touches.length===1)start={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
    photo.addEventListener('touchend',e=>{
      if(!start||!e.changedTouches.length)return;
      const t=e.changedTouches[0], dx=t.clientX-start.x, dy=t.clientY-start.y;start=null;
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx>0?-1:1,true);
    },{passive:true});
    photo.addEventListener('touchcancel',()=>{start=null;});
    pictures.forEach((img,i)=>{
      const onError=()=>{
        failed.add(i);
        if(failed.size===SLIDES.length){clear();photo.hidden=true;return;}
        if(chosen===i)move(1,false);
      };
      img.addEventListener('error',onError,{once:true});
      if(img.complete&&!img.naturalWidth)onError();
    });
    const onVisibility=()=>schedule();
    const onPreference=e=>{if(e.matches){userPaused=true;label();schedule();}};
    document.addEventListener('visibilitychange',onVisibility);
    media.addEventListener?.('change',onPreference);
    const intersection='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
      near=entries.some(x=>x.isIntersecting);schedule();
    },{threshold:.1}) : null;
    intersection?.observe(hero);
    show();schedule();
    controller={hero,dispose(){clear();intersection?.disconnect();document.removeEventListener('visibilitychange',onVisibility);media.removeEventListener?.('change',onPreference);}};
  }
  function check(){
    const hero=document.querySelector('#view .hero');
    if(controller?.hero===hero)return;
    controller?.dispose();controller=null;
    if(hero)mount(hero);
  }
  function start(){
    const view=document.querySelector('#view');
    if(!view)return;
    check();
    new MutationObserver(check).observe(view,{childList:true,subtree:false});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
