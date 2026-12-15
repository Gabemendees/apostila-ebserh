(() => {
  'use strict';
  const zone = 'America/Sao_Paulo';
  function offerDate(date = new Date()) {
    const parts = new Intl.DateTimeFormat('pt-BR', {timeZone:zone,day:'2-digit',month:'2-digit',year:'numeric'}).formatToParts(date);
    const part = type => parts.find(p => p.type === type).value;
    return {text:`${part('day')}/${part('month')}/${part('year')}`,iso:`${part('year')}-${part('month')}-${part('day')}`};
  }
  function wrapOffset(offset, width) { return width > 0 ? ((offset % width) + width) % width : 0; }
  function playbackAllowed({paused, hidden, dragging, focused, hovering, modalOpen, inView}) {
    return !paused && !hidden && !dragging && !focused && !hovering && !modalOpen && inView;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {offerDate,wrapOffset,playbackAllowed};
  if (typeof document === 'undefined') return;
  const dateNode = document.querySelector('#offer-date');
  function updateDate() { if(!dateNode)return; const date = offerDate(); dateNode.textContent = date.text; dateNode.dateTime = date.iso; }
  updateDate(); setInterval(updateDate, 15000);
  document.addEventListener('visibilitychange', updateDate);
  window.addEventListener('pageshow', updateDate);
  const lightbox=document.querySelector('#page-lightbox');
  let trigger;
  const modalOpen=()=>Boolean(document.querySelector('dialog[open]'));
  const lock=()=>document.body.classList.toggle('modal-open',modalOpen());
  function open(dialog,source){trigger=source;dialog.showModal();dialog.scrollTop=0;lock();}
  lightbox.querySelector('button').addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('close',()=>{lock();trigger?.focus({preventScroll:true});});
  lightbox.addEventListener('click',event=>{if(event.target!==lightbox)return;const r=lightbox.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)lightbox.close();});
  const checkout=document.querySelector('#complete-plan');
  if(checkout.dataset.checkoutPendente)checkout.addEventListener('click',event=>{event.preventDefault();alert('Checkout em preparação.');});
  else {const u=new URL(checkout.href);for(const [k,v] of new URLSearchParams(location.search))if(/^(utm_(source|medium|campaign|content|term|id)|fbclid|gclid|src|sck)$/.test(k))u.searchParams.set(k,v);checkout.href=u.href;}
  document.addEventListener('click', event => {
    const button = event.target.closest('.preview-image');
    if (!button || event.defaultPrevented) return;
    const gallery = button.closest('.moving-gallery');
    if (gallery && performance.now() < Number(gallery.dataset.blockClickUntil || 0)) return;
    const image = document.querySelector('#lightbox-image');
    image.src = button.dataset.image; image.alt = button.querySelector('img').alt; document.querySelector('#lightbox-crop').style.cssText=button.dataset.cropStyle;
    open(lightbox, button);
  });
  function gallery(root) {
    const viewport = root.querySelector('.gallery-window');
    const track = root.querySelector('.gallery-track');
    const group = root.querySelector('.gallery-group');
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden','true');
    clone.querySelectorAll('button').forEach(button => { button.tabIndex = -1; });
    track.append(clone);
    const pause = root.querySelector('.gallery-pause');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const manual = root.dataset.gallery === 'conversations';
    let paused = manual || reduced.matches, offset = 0, width = 0, last = 0;
    let dragging = false, focused = false, hovering = false, inView = true;
    let pointerId, startX = 0, startY = 0, startOffset = 0, moved = false;
    function measure() { width = group.getBoundingClientRect().width; offset = wrapOffset(offset,width); draw(); }
    function draw() { track.style.transform = `translate3d(${-offset}px,0,0)`; }
    function state() {
      pause?.setAttribute('aria-pressed', String(paused));
      if (pause) {
        pause.querySelector('.pause-label').textContent = paused ? 'Reproduzir' : 'Pausar';
        pause.querySelector('.pause-symbol').textContent = paused ? '▷' : 'Ⅱ';
      }
      track.setAttribute('aria-live', 'off'); root.dataset.paused = String(paused);
    }
    function step(direction) {
      const card = group.firstElementChild;
      const gap = parseFloat(getComputedStyle(group).gap) || 0;
      const stride = card.getBoundingClientRect().width + gap;
      if (root.dataset.gallery === 'conversations') {
        paused = true;
        offset = wrapOffset((Math.round(offset / stride) + direction) * stride, width);
        state();
      } else offset = wrapOffset(offset + direction * stride, width);
      draw();
    }
    pause?.addEventListener('click', () => { paused = manual || !paused; state(); });
    reduced.addEventListener('change', event => { if (event.matches) { paused = true; state(); } });
    root.querySelector('.gallery-prev')?.addEventListener('click', () => step(-1));
    root.querySelector('.gallery-next')?.addEventListener('click', () => step(1));
    viewport.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1); }
      if (event.key === ' ' && event.target === viewport) { event.preventDefault(); paused = manual || !paused; state(); }
    });
    viewport.addEventListener('focusin', () => { focused = true; });
    viewport.addEventListener('focusout', event => { focused = viewport.contains(event.relatedTarget); });
    viewport.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') hovering = true; });
    viewport.addEventListener('pointerleave', () => { hovering = false; });
    viewport.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      dragging = true; moved = false; pointerId = event.pointerId;
      startX = event.clientX; startY = event.clientY; startOffset = offset;
    });
    viewport.addEventListener('pointermove', event => {
      if (!dragging || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX, dy = event.clientY - startY;
      if (!moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) { dragging = false; return; }
      if (Math.abs(dx) > 8) {
        moved = true; viewport.classList.add('is-dragging');
        if (!viewport.hasPointerCapture(event.pointerId)) viewport.setPointerCapture(event.pointerId);
        offset = wrapOffset(startOffset - dx, width); draw();
      }
    });
    function release(event) {
      if (event.pointerId !== pointerId) return;
      if (moved) root.dataset.blockClickUntil = String(performance.now() + 300);
      dragging = false; viewport.classList.remove('is-dragging');
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    }
    viewport.addEventListener('pointerup', release);
    viewport.addEventListener('pointercancel', release);
    viewport.addEventListener('dragstart', event => event.preventDefault());
    new ResizeObserver(measure).observe(viewport);
    new IntersectionObserver(entries => { inView = entries[0].isIntersecting; }, {rootMargin:'100px'}).observe(root);
    function tick(now) {
      const dt = last ? Math.min((now-last)/1000,0.05) : 0; last = now;
      const playing = playbackAllowed({paused,hidden:document.hidden,dragging,focused,hovering,modalOpen:modalOpen(),inView});
      root.dataset.playing = String(playing);
      if (playing) { offset = wrapOffset(offset + (innerWidth < 700 ? 72 : 40) * dt, width); draw(); }
      requestAnimationFrame(tick);
    }
    measure(); state(); requestAnimationFrame(tick);
  }
  document.querySelectorAll('.moving-gallery').forEach(gallery);
})();

// Compatibilidade para navegadores sem agrupamento nativo de details.
(() => {
  const subjects = document.querySelectorAll('#conteudo details.subject-accordion');
  subjects.forEach(subject => subject.addEventListener('toggle', () => {
    if (!subject.open) return;
    subjects.forEach(other => { if (other !== subject && other.open) other.open = false; });
  }));
})();

// Uma pergunta aberta por vez, inclusive em navegadores antigos.
(() => {
  const questions = document.querySelectorAll('.faq details');
  questions.forEach(question => question.addEventListener('toggle', () => {
    if (!question.open) return;
    questions.forEach(other => { if (other !== question && other.open) other.open = false; });
  }));
})();
