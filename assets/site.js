(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- reveal on scroll ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => rio.observe(el));

  /* ---------- staggered word reveal for the principles quote ---------- */
  const q = $('.quote');
  if (q) {
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => {
          if (!t.trim()) { frag.append(t); return; }
          const s = document.createElement('span');
          s.className = 'wd'; s.style.setProperty('--i', i++); s.textContent = t;
          frag.append(s);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1) {
        const before = i; walk(c);
        if (c.classList.contains('hl')) $$('.wd', c).forEach(w => w.classList.add('a'));
      }
    });
    walk(q); rio.observe(q);
  }

  /* ---------- rolling numbers ---------- */
  $$('[data-count]').forEach(el => {
    const val = String(el.dataset.count);
    el.textContent = '';
    const cols = [];
    [...val].forEach(ch => {
      const r = document.createElement('span'); r.className = 'roll';
      const col = document.createElement('div');
      for (let d = 0; d <= 9; d++) { const n = document.createElement('i'); n.textContent = d; col.append(n); }
      r.append(col); el.append(r); cols.push([col, +ch]);
    });
    if (el.dataset.suffix) { const s = document.createElement('span'); s.textContent = el.dataset.suffix; el.append(s); }
    const go = () => cols.forEach(([c, d], k) => { c.style.transitionDelay = (k * 90) + 'ms'; c.style.transform = `translateY(${-d}em)`; });
    if (reduce) go();
    else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { setTimeout(go, 350); o.disconnect(); } }, { threshold: .6 }).observe(el);
  });

  /* ---------- agent console (illustrative pipeline) ---------- */
  const con = $('#console');
  if (con) {
    const steps = $$('.step', con);
    const label = $('#consoleState');
    const orb = $('#consoleOrb') && $('#consoleOrb').__handle;
    const map = [['connecting', 'Connecting…'], ['searching', 'Searching…'], ['working', 'Working…'], ['solving', 'Solving…'], ['composing', 'Composing…']];
    let n = 0, timer;
    const paint = k => {
      steps.forEach((s, j) => { s.classList.toggle('done', j < k); s.classList.toggle('active', j === k); });
      if (k < map.length) { label.textContent = map[k][1]; orb && orb.setState(map[k][0]); }
    };
    const loop = () => {
      if (n > steps.length) { n = 0; }
      if (n === steps.length) {
        steps.forEach(s => { s.classList.remove('active'); s.classList.add('done'); });
        label.textContent = 'Brief ready — awaiting review';
        orb && orb.setState('breathing');
        n++; timer = setTimeout(loop, 3200); return;
      }
      paint(n++); timer = setTimeout(loop, 2300);
    };
    if (reduce) { steps.forEach(s => s.classList.add('done')); label.textContent = 'Brief ready — awaiting review'; orb && orb.setState('breathing'); }
    else {
      new IntersectionObserver(([e]) => { clearTimeout(timer); if (e.isIntersecting) loop(); }, { threshold: .25 }).observe(con);
    }
  }

  /* ---------- reactive dot field (hero background) ---------- */
  const fc = $('#field');
  if (fc && !reduce) {
    const ctx = fc.getContext('2d');
    let w, h, dpr, pts = [], mx = -999, my = -999, vis = true, raf;
    const gap = 30, R = 120;
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      const r = fc.getBoundingClientRect(); w = r.width; h = r.height;
      fc.width = w * dpr; fc.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) pts.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
    };
    const frame = () => {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(236,229,219,.34)';
      for (const p of pts) {
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < R * R && d2 > .01) { const d = Math.sqrt(d2), f = (1 - d / R) * 3.2; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx += (p.ox - p.x) * .06; p.vy += (p.oy - p.y) * .06; p.vx *= .8; p.vy *= .8;
        p.x += p.vx; p.y += p.vy;
        const lift = Math.min(1, Math.hypot(p.x - p.ox, p.y - p.oy) / 18);
        ctx.globalAlpha = .5 + lift * .5;
        ctx.fillRect(p.x - .8, p.y - .8, 1.6 + lift * 1.2, 1.6 + lift * 1.2);
      }
      ctx.globalAlpha = 1;
      if (vis && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    size(); kick();
    addEventListener('resize', () => { size(); kick(); });
    fc.parentElement.addEventListener('pointermove', e => { const r = fc.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    fc.parentElement.addEventListener('pointerleave', () => { mx = my = -999; });
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; kick(); }).observe(fc);
    document.addEventListener('visibilitychange', kick);
  }

  /* ---------- pointer spotlight on cards ---------- */
  if (fine) $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* ---------- dock: proximity magnification + scroll-spy ---------- */
  const dock = $('.dock');
  if (dock) {
    const items = $$('a', dock);
    if (fine && !reduce) {
      dock.addEventListener('pointermove', e => items.forEach(a => {
        const r = a.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2));
        const s = 1 + Math.max(0, 1 - d / 110) * .55;
        a.style.transform = `scale(${s})`;
        a.style.margin = `0 ${(s - 1) * 10}px`;
      }));
      dock.addEventListener('pointerleave', () => items.forEach(a => { a.style.transform = ''; a.style.margin = ''; }));
    }
    const secs = items.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const spy = () => {
      const y = scrollY + innerHeight * .4; let cur = secs[0];
      secs.forEach(s => { if (s.offsetTop <= y) cur = s; });
      items.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur.id));
    };
    addEventListener('scroll', spy, { passive: true }); spy();
  }

  /* ---------- credentials: filter + copy ---------- */
  const pills = $$('.pill[data-f]');
  const rows = $$('.cred');
  pills.forEach(p => p.addEventListener('click', () => {
    pills.forEach(x => x.setAttribute('aria-pressed', x === p));
    const f = p.dataset.f;
    rows.forEach(r => { r.hidden = !(f === 'all' || r.dataset.cat.split(' ').includes(f)); });
  }));
  $$('.copy').forEach(b => b.addEventListener('click', async () => {
    const t = b.dataset.copy; const sp = $('span', b); const old = sp.textContent;
    try { await navigator.clipboard.writeText(t); } catch (_) { /* clipboard blocked */ }
    b.classList.add('ok'); sp.textContent = 'Copied';
    setTimeout(() => { b.classList.remove('ok'); sp.textContent = old; }, 1400);
  }));

  /* ---------- command menu ---------- */
  const cmd = $('#cmd'), cin = $('#cmdInput'), clist = $('#cmdList');
  const I = n => `<svg class="icon"><use href="#i-${n}"/></svg>`;
  const cmds = [
    ['Navigate', 'Home', 'home', '#top'], ['Navigate', 'About', 'user', '#about'], ['Navigate', 'Work', 'layers', '#work'],
    ['Navigate', 'Experience', 'briefcase', '#experience'], ['Navigate', 'Credentials', 'award', '#credentials'],
    ['Navigate', 'Stack', 'cpu', '#stack'], ['Navigate', 'Principles', 'quote', '#principles'], ['Navigate', 'Contact', 'mail', '#contact'],
    ['Links', 'GitHub', 'arrow', 'https://github.com/ScriptKiddie913', 'github.com'],
    ['Links', 'LinkedIn', 'arrow', 'https://www.linkedin.com/in/sagnik-saha-7ba227237/', 'linkedin.com'],
    ['Links', 'HackTheBox', 'arrow', 'https://app.hackthebox.com/users/2003556', 'hackthebox.com'],
    ['Links', 'SoTaNik_AI', 'arrow', 'https://sotanikai.in', 'sotanikai.in'],
    ['Links', 'SoTaNik Security Labs', 'arrow', 'https://labs.sotanikai.in', 'labs.sotanikai.in'],
  ];
  let sel = 0, shown = [], lastFocus;
  const render = () => {
    const t = cin.value.trim().toLowerCase();
    shown = cmds.filter(c => !t || (c[1] + ' ' + c[0]).toLowerCase().includes(t));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    if (!shown.length) { clist.innerHTML = '<li class="cmd-empty" role="presentation">No results</li>'; return; }
    let g = '', html = '';
    shown.forEach((c, i) => {
      if (c[0] !== g) { g = c[0]; html += `<li class="grp" role="presentation">${g}</li>`; }
      html += `<li role="option" id="co${i}" data-i="${i}" aria-selected="${i === sel}">${I(c[2])}<span>${c[1]}</span><small>${c[4] || ''}</small></li>`;
    });
    clist.innerHTML = html;
    cin.setAttribute('aria-activedescendant', 'co' + sel);
  };
  const run = c => {
    close();
    if (c[3][0] === '#') { const t = c[3] === '#top' ? document.body : $(c[3]); (t === document.body ? scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) : t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })); }
    else open_(c[3]);
  };
  const open_ = u => window.open(u, '_blank', 'noopener,noreferrer');
  function openMenu() { lastFocus = document.activeElement; cmd.classList.add('open'); cin.value = ''; sel = 0; render(); cin.focus(); document.body.style.overflow = 'hidden'; }
  function close() { cmd.classList.remove('open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); }
  $$('[data-cmd]').forEach(b => b.addEventListener('click', openMenu));
  cmd.addEventListener('click', e => { if (e.target === cmd) close(); });
  cin.addEventListener('input', () => { sel = 0; render(); });
  clist.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) run(shown[+li.dataset.i]); });
  clist.addEventListener('pointermove', e => { const li = e.target.closest('[data-i]'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; $$('[role=option]', clist).forEach((o, i) => o.setAttribute('aria-selected', i === sel)); } });
  addEventListener('keydown', e => {
    const isK = (e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey);
    if (isK) { e.preventDefault(); cmd.classList.contains('open') ? close() : openMenu(); return; }
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !cmd.classList.contains('open')) { e.preventDefault(); openMenu(); return; }
    if (!cmd.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!shown.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length;
      $$('[role=option]', clist).forEach((o, i) => o.setAttribute('aria-selected', i === sel));
      cin.setAttribute('aria-activedescendant', 'co' + sel);
      const el = $('#co' + sel); el && el.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') { e.preventDefault(); shown[sel] && run(shown[sel]); }
    else if (e.key === 'Tab') { e.preventDefault(); cin.focus(); }
  });

  /* ---------- smooth in-page links ---------- */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault(); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); history.replaceState(null, '', id);
  }));

  /* ---------- contact form (posts to /api/send-email) ---------- */
  const form = $('#contactForm');
  if (form) {
    const live = $('#live'), msg = $('#liveText'), btn = $('#sendBtn'), btnTxt = $('#btnText');
    const co = $('#liveOrb') && $('#liveOrb').__handle;
    const set = (cls, text, orbState) => { live.className = 'live ' + cls; msg.textContent = text; if (orbState && co) co.setState(orbState); };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if ($('[name=website]', form).value) return;                    // honeypot
      const data = { name: form.name.value.trim(), email: form.email.value.trim(), subject: form.subject.value.trim(), message: form.message.value.trim() };
      btn.disabled = true; btnTxt.textContent = 'Sending…';
      set('', 'Connecting…', 'connecting');
      try {
        const res = await fetch('/api/send-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(out.error || 'failed');
        form.reset(); set('ok', 'Message delivered. I’ll reply soon.', 'breathing');
      } catch (err) {
        console.error('contact form:', err);
        set('err', 'Couldn’t deliver that. Try again, or reach out on LinkedIn.', 'shaping');
      } finally { btn.disabled = false; btnTxt.textContent = 'Send message'; }
    });
  }
})();
