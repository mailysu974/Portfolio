/* ═══════════════════════════════════════════════════════════
   Pages détaillées : agrandissement des captures + sommaire actif
═══════════════════════════════════════════════════════════ */
(function () {
  // ── Lightbox : clic sur une capture pour l'agrandir ──
  const shots = document.querySelectorAll('.pd-shot');
  if (shots.length) {
    const box = document.createElement('div');
    box.className = 'pd-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button type="button" aria-label="Fermer">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(box);
    const img = box.querySelector('img');
    const cap = box.querySelector('figcaption');
    const close = () => box.classList.remove('open');

    shots.forEach(fig => {
      fig.tabIndex = 0;
      const open = () => {
        const i = fig.querySelector('img');
        img.src = i.src;
        img.alt = i.alt;
        cap.textContent = fig.querySelector('figcaption')?.innerText.replace(/\n/g, ' — ') || '';
        box.classList.add('open');
      };
      fig.addEventListener('click', open);
      fig.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
    });
    box.addEventListener('click', e => { if (e.target !== img) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  // ── Sommaire : surligne la section visible ──
  const links = document.querySelectorAll('.pd-toc a');
  if (links.length && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.pd-section[id]').forEach(s => obs.observe(s));
  }
})();
