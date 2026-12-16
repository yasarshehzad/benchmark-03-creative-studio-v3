// Benchmark 03 showcase — small progressive enhancements. No dependencies.
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // Top scroll progress
  const prog = $('.scroll-progress');
  const navLinks = $$('.nav a');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    const de = document.documentElement;
    const max = de.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = `${Math.max(0, Math.min(1, window.scrollY / (max || 1))) * 100}%`;
    let cur = sections[0];
    for (const s of sections) { if (s.getBoundingClientRect().top <= 140) cur = s; }
    navLinks.forEach(a => a.classList.toggle('active', cur && a.getAttribute('href') === '#' + cur.id));
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Comparison sliders (accessible range inputs over layered before/after images)
  $$('.compare').forEach(cmp => {
    const range = $('input[type=range]', cmp);
    const set = v => { cmp.style.setProperty('--pos', `${v}%`); if (range) range.setAttribute('aria-valuetext', `${v}% of the newer image revealed`); };
    if (range) { range.addEventListener('input', () => set(Number(range.value))); set(Number(range.value)); }
  });

  // Lightbox for gallery images marked data-lightbox
  const lb = $('#lightbox'); if (!lb) return;
  const lbImg = $('img', lb), lbCap = $('.lb-cap', lb);
  const open = (src, cap, alt) => { lbImg.src = src; lbImg.alt = alt || cap || ''; lbCap.textContent = cap || ''; lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('.lb-close', lb).focus(); };
  const close = () => { lb.classList.remove('open'); lbImg.src = ''; document.body.style.overflow = ''; };
  $$('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => open(el.dataset.lightbox || el.currentSrc || el.src, el.dataset.cap || el.getAttribute('alt') || '', el.getAttribute('alt')));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    el.style.cursor = 'zoom-in';
  });
  $('.lb-close', lb).addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });

  // Pause other videos when one starts playing (avoid audio collisions)
  const vids = $$('video');
  vids.forEach(v => v.addEventListener('play', () => vids.forEach(o => { if (o !== v && !o.paused) o.pause(); })));
})();
