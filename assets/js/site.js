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
    // start the circle on the button, end it past the farthest corner
    if (openBtn) {
      var b = openBtn.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      var r1 = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + 2;
      menu.style.setProperty('--cx', cx + 'px'); menu.style.setProperty('--cy', cy + 'px');
      menu.style.setProperty('--r0', (b.width / 2) + 'px'); menu.style.setProperty('--r1', r1 + 'px');
    }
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
    closeTimer = setTimeout(done, 450);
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
  function lerp(a, b, t) { return a + (b - a) * t; }
  // swipe banner: starts like the first carousel image (first half of the line, keyboard cut at the right edge),
  // ends with the whole sentence on one line (two on narrow screens) and the keyboard centred
  var swipes = Array.prototype.map.call(document.querySelectorAll('[data-swipe]'), function (el) {
    el.classList.add('js');
    return { el: el, t1: el.querySelector('.t1'), t2: el.querySelector('.t2'), kb: el.querySelector('.kb') };
  });
  function measureSwipe(sw) {
    var vw = window.innerWidth, fs = parseFloat(getComputedStyle(sw.t1).fontSize) || 40;
    var w1 = sw.t1.offsetWidth, w2 = sw.t2.offsetWidth, gap = fs * 0.24, total = w1 + gap + w2;
    sw.x1a = vw * 0.945 - w1;                // first frame: line ends near the right edge
    sw.x2a = vw * 1.06;                      // second half waits off screen
    if (total <= vw * 0.9) { sw.x1b = (vw - total) / 2; sw.x2b = sw.x1b + w1 + gap; sw.y2 = 0; }
    else { sw.x1b = (vw - w1) / 2; sw.x2b = (vw - w2) / 2; sw.y2 = sw.t1.offsetHeight; }
    sw.vw = vw;
    sw.kScale = Math.min(1, vw * 0.92 / (sw.kb.offsetWidth || vw));   // phones: the wide keyboard settles to fit
  }
  function measureAll() { swipes.forEach(measureSwipe); onScroll(); }
  window.addEventListener('resize', function () { requestAnimationFrame(measureAll); });
  window.addEventListener('load', measureAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureAll);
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
      if (sw.vw !== window.innerWidth) measureSwipe(sw);
      sw.t1.style.transform = 'translate3d(' + lerp(sw.x1a, sw.x1b, s).toFixed(1) + 'px,0,0)';
      sw.t2.style.transform = 'translate3d(' + lerp(sw.x2a, sw.x2b, s).toFixed(1) + 'px,' + sw.y2.toFixed(1) + 'px,0)';
      sw.kb.style.transform = 'translate3d(' + lerp(sw.vw, sw.vw / 2, s).toFixed(1) + 'px,0,0) translate(-50%,-50%) scale(' + lerp(1, sw.kScale, s).toFixed(4) + ')';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Snappy jump to a section for in-page links ---------- */
  var jumpRaf = 0;
  function stopJump() { cancelAnimationFrame(jumpRaf); jumpRaf = 0; }
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, stopJump, { passive: true }); });
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    if (menu && menu.contains(a)) return;              // menu links close the menu and jump
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1), target = id && document.getElementById(id);
      if (!target || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      var start = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      var end = Math.min(max, Math.max(0, target.getBoundingClientRect().top + start)), dist = end - start;
      var done = function () {
        history.pushState(null, '', '#' + id);
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      };
      stopJump();
      if (reduced() || Math.abs(dist) < 2) { window.scrollTo(0, end); done(); return; }
      var dur = Math.min(720, 340 + Math.abs(dist) * 0.12), t0 = performance.now();
      (function step(now) {
        var t = Math.min(1, (now - t0) / dur), k = 1 - Math.pow(1 - t, 4);   // quick start, soft landing
        window.scrollTo(0, start + dist * k);
        if (t < 1) jumpRaf = requestAnimationFrame(step); else { jumpRaf = 0; done(); }
      })(t0);
    });
  });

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
