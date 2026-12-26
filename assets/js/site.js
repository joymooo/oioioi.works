/* OIOIOI.WORKS v2 behaviour: menu, hover previews, scroll reveals, parallax, progress bar. */
(function () {
  var reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduced() { return reduceMq.matches; }

  /* ---------- Full-screen menu ---------- */
  var menu = document.getElementById('menu');
  var openBtn = document.querySelector('[data-menu-open]');
  var closeTimer;
  function openMenu() {
    if (!menu) return;
    clearTimeout(closeTimer);
    menu.hidden = false;
    menu.classList.remove('is-closing');
    void menu.offsetWidth;                       // restart the opening animation
    menu.classList.add('is-open');
    document.body.classList.add('menu-locked');
    openBtn && openBtn.setAttribute('aria-expanded', 'true');
    var close = menu.querySelector('[data-menu-close]');
    close && close.focus();
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    openBtn && openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-locked');
    var done = function () { menu.hidden = true; menu.classList.remove('is-open', 'is-closing'); openBtn && openBtn.focus(); };
    if (reduced()) { done(); return; }
    menu.classList.remove('is-open');
    menu.classList.add('is-closing');
    closeTimer = setTimeout(done, 600);
  }
  if (menu && openBtn) {
    openBtn.addEventListener('click', openMenu);
    menu.querySelectorAll('[data-menu-close]').forEach(function (b) { b.addEventListener('click', closeMenu); });
    // links to a section of the page you're on: close the menu as you go
    menu.querySelectorAll('a[href*="#"]').forEach(function (a) { a.addEventListener('click', function () { setTimeout(closeMenu, 10); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    // keep keyboard focus inside the open menu
    menu.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = menu.querySelectorAll('a[href], button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- Hover previews that trail the cursor (menu + home list) ---------- */
  document.querySelectorAll('[data-preview-list]').forEach(function (list) {
    var box = list.querySelector('.preview');
    if (!box) return;
    var imgs = box.querySelectorAll('img');
    var pos = { x: 0, y: 0, tx: 0, ty: 0 }, raf = 0, started = false;
    function tick() {
      var k = reduced() ? 1 : 0.14;
      pos.x += (pos.tx - pos.x) * k; pos.y += (pos.ty - pos.y) * k;
      box.style.transform = 'translate3d(' + pos.x + 'px,' + pos.y + 'px,0)';
      raf = (Math.abs(pos.tx - pos.x) < 0.3 && Math.abs(pos.ty - pos.y) < 0.3) ? 0 : requestAnimationFrame(tick);
    }
    list.addEventListener('pointermove', function (e) {
      var r = list.getBoundingClientRect();
      pos.tx = e.clientX - r.left; pos.ty = e.clientY - r.top;
      if (!started) { pos.x = pos.tx; pos.y = pos.ty; started = true; }
      if (!raf) raf = requestAnimationFrame(tick);
    });
    list.querySelectorAll('.row').forEach(function (row) {
      row.addEventListener('pointerenter', function () {
        var id = row.getAttribute('data-preview');
        var any = false;
        imgs.forEach(function (im) { var on = !!id && im.getAttribute('data-for') === id; im.classList.toggle('on', on); any = any || on; });
        box.classList.toggle('show', any);
      });
    });
    list.addEventListener('pointerleave', function () { box.classList.remove('show'); imgs.forEach(function (im) { im.classList.remove('on'); }); });
  });

  /* ---------- Scroll: parallax hero photo + reading progress ---------- */
  var hero = document.querySelector('[data-parallax]');
  function ease(t) { t = Math.min(Math.max(t, 0), 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var swipes = Array.prototype.map.call(document.querySelectorAll('[data-swipe]'), function (el) {
    return { el: el, strip: el.querySelector('.strip'), dots: Array.prototype.slice.call(el.querySelectorAll('.dots i')) };
  });
  window.addEventListener('resize', function () { requestAnimationFrame(onScroll); });
  var bar = document.querySelector('.progress');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || 0;
    // plain parallax: the photo drifts down a little slower than the page; no zoom
    if (hero && !reduced() && y < 1200 && (window.innerWidth > 760 || hero.hasAttribute('data-parallax-all'))) {
      var base = getComputedStyle(hero).getPropertyValue('--pbase').trim();
      base = base && base !== 'none' ? base + ' ' : '';
      hero.style.transform = base + 'translate3d(0,' + (y * 0.2).toFixed(1) + 'px,0)';
    }
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    }
    // swipe banner: the page scrolls the pinned strip sideways, like swiping to the next post image
    swipes.forEach(function (sw) {
      var r = sw.el.getBoundingClientRect(), run = sw.el.offsetHeight - window.innerHeight;
      var p = run > 0 ? Math.min(Math.max(-r.top / run, 0), 1) : 0;
      var s = reduced() ? (p > 0.5 ? 1 : 0) : ease((p - 0.18) / 0.64);   // hold, swipe, hold
      sw.strip.style.transform = 'translate3d(' + (-s * window.innerWidth).toFixed(1) + 'px,0,0)';
      sw.dots.forEach(function (d, i) { d.classList.toggle('on', i === (s >= 0.5 ? 1 : 0)); });
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Scroll-triggered reveals: only things below the first screen wait ---------- */
  if (!reduced() && 'IntersectionObserver' in window) {
    var cls = { fade: 'pre', lines: 'pre-l', wipe: 'pre-w' };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.remove('pre', 'pre-l', 'pre-w'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add(cls[el.getAttribute('data-reveal')] || 'pre');
        io.observe(el);
      }
    });
  }
})();
