/* ═══════════════════════════════════════════
   OLYMPUS — Push · Pull · Legs
   One program, one screen. Data lives in data.js, figures in figures.js / poses.js.
═══════════════════════════════════════════ */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  const fmtTime = s => Math.floor(s / 60) + ':' + pad2(Math.max(0, Math.floor(s % 60)));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

  /* ── Program ─────────────────────────── */
  const ORDER = [6, 0, 1, 2, 3, 4, 5];               // week starts Saturday
  const SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const TYPE = { warmup: 'Warm-up', main: 'Main lift', bonus: 'Accessory', abs: 'Core', posture: 'Posture' };

  const DAYS = {};
  PROGRAM.forEach(d => {
    const m = /^(\w+)\s*([AB])?\s*(?:—\s*(.+))?$/.exec(d.focus) || [];
    const kind = (m[1] || 'rest').toLowerCase();
    DAYS[d.id] = {
      id: d.id, day: d.day, kind,
      title: kind[0].toUpperCase() + kind.slice(1),
      variant: m[2] || '',
      sub: m[3] ? m[3][0] + m[3].slice(1).toLowerCase() : '',
      ex: (d.rows || []).map(([lib, type, sets, reps, rest], i) => Object.assign({}, LIB[lib], {
        uid: d.id + '_' + i, lib, type, sets: +sets || 1, reps, rest
      }))
    };
  });

  /* ── Storage ─────────────────────────── */
  const KEY = 'olympus_v2';
  let store = { log: {}, w: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.log) store = Object.assign(store, s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

  const now = new Date();
  const weekStart = (() => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ORDER.indexOf(d.getDay())); return d; })();
  const dateOf = id => { const d = new Date(weekStart); d.setDate(d.getDate() + ORDER.indexOf(id)); return d; };
  const wk = ymd(weekStart);
  const dayLog = id => (store.log[wk + '|' + id] = store.log[wk + '|' + id] || {});
  const setsDone = (id, ex) => (dayLog(id)[ex.uid] || []).filter(Boolean).length;
  const dayProgress = id => {
    const d = DAYS[id]; if (!d.ex.length) return 0;
    let done = 0, total = 0;
    d.ex.forEach(e => { total += e.sets; done += Math.min(e.sets, setsDone(id, e)); });
    return done / total;
  };
  // Drop logs older than ~10 weeks so storage never grows unbounded.
  Object.keys(store.log).forEach(k => { if ((now - new Date(k.split('|')[0])) / 864e5 > 70) delete store.log[k]; });

  let cur = now.getDay();
  let sheetIdx = -1;

  /* ── Theme per day ───────────────────── */
  const applyKind = kind => { document.body.dataset.kind = kind; };

  /* ── Header & rail ───────────────────── */
  const renderHeader = () => {
    $('#date-label').textContent = now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' });
    const trainDays = ORDER.filter(id => DAYS[id].ex.length);
    const done = trainDays.filter(id => dayProgress(id) >= 1).length;
    $('#streak').innerHTML = '<b>' + done + '</b>/' + trainDays.length + ' this week';
  };

  const renderRail = () => {
    const rail = $('#rail');
    rail.innerHTML = ORDER.map(id => {
      const d = DAYS[id], p = dayProgress(id), isToday = id === now.getDay();
      return '<button class="pill k-' + d.kind + (id === cur ? ' on' : '') + (isToday ? ' today' : '') + (p >= 1 ? ' full' : '') + '" data-day="' + id + '" aria-pressed="' + (id === cur) + '">' +
        '<span class="pill-d">' + SHORT[id] + '</span>' +
        '<span class="pill-n">' + dateOf(id).getDate() + '</span>' +
        '<span class="pill-k">' + (d.ex.length ? d.title[0] + d.variant : '·') + '</span>' +
        (d.ex.length ? '<span class="pill-bar"><i style="transform:scaleX(' + p + ')"></i></span>' : '') + '</button>';
    }).join('') + '<span class="pill-glow" id="pill-glow"></span>';
    placeGlow(false);
  };

  const placeGlow = animate => {
    const on = $('#rail .pill.on'), g = $('#pill-glow');
    if (!on || !g) return;
    g.style.transition = animate ? '' : 'none';
    g.style.width = on.offsetWidth + 'px';
    g.style.transform = 'translateX(' + on.offsetLeft + 'px)';
    if (!animate) { void g.offsetWidth; g.style.transition = ''; }
    on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: animate ? 'smooth' : 'auto' });
  };

  const refreshRailProgress = () => {
    document.querySelectorAll('#rail .pill').forEach(b => {
      const id = +b.dataset.day, p = dayProgress(id), bar = b.querySelector('.pill-bar i');
      b.classList.toggle('full', p >= 1);
      if (bar) bar.style.transform = 'scaleX(' + p + ')';
    });
    renderHeader();
  };

  /* ── Day pane ────────────────────────── */
  const estMinutes = d => Math.round(d.ex.reduce((t, e) => t + e.sets * (40 + e.rest), 0) / 60);

  const cardHTML = (d, e, i) => {
    const n = setsDone(d.id, e), full = n >= e.sets;
    const muscles = (e.tEn || '').split('|')[0].trim();
    return '<li class="card' + (full ? ' full' : '') + '" style="--i:' + i + '" data-i="' + i + '">' +
      '<button class="card-hit" data-open="' + i + '" aria-label="Open ' + esc(e.name) + '"></button>' +
      '<div class="thumb">' + Figures.render(e.lib, { label: e.name }) + '</div>' +
      '<div class="card-body">' +
        '<div class="card-top"><span class="idx">' + pad2(i + 1) + '</span><span class="tag t-' + e.type + '">' + TYPE[e.type] + '</span></div>' +
        '<h3>' + esc(e.name) + '</h3>' +
        '<p class="muscles">' + esc(muscles) + '</p>' +
        '<div class="spec"><b>' + e.sets + '</b> × ' + esc(e.reps) + (e.rest ? '<span class="dot"></span>' + fmtTime(e.rest) + ' rest' : '') + '</div>' +
        '<div class="segs">' + Array.from({ length: e.sets }, (_, k) => '<i' + (k < n ? ' class="on"' : '') + '></i>').join('') + '</div>' +
      '</div>' +
      '<button class="quick" data-quick="' + i + '" aria-label="Log a set of ' + esc(e.name) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg></button>' +
    '</li>';
  };

  const heroRing = p => {
    const r = 46, c = 2 * Math.PI * r;
    return '<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--a1)"/><stop offset="1" stop-color="var(--a2)"/></linearGradient></defs>' +
      '<circle cx="50" cy="50" r="' + r + '" class="ring-bg"/><circle cx="50" cy="50" r="' + r + '" class="ring-fg" id="ring-fg" style="stroke-dasharray:' + c + ';stroke-dashoffset:' + c * (1 - p) + '"/></svg>' +
      '<div class="ring-txt"><b id="ring-pct">' + Math.round(p * 100) + '</b><span>%</span></div></div>';
  };

  const nextTraining = id => {
    for (let k = 1; k <= 7; k++) { const nid = ORDER[(ORDER.indexOf(id) + k) % 7]; if (DAYS[nid].ex.length) return DAYS[nid]; }
  };

  const paneHTML = id => {
    const d = DAYS[id], isToday = id === now.getDay();
    const when = isToday ? 'Today' : d.day;
    if (!d.ex.length) {
      const nx = nextTraining(id);
      return '<section class="hero rest">' +
        '<div class="kicker">' + when + ' · Recovery</div>' +
        '<h1 class="title"><span>Rest</span></h1>' +
        '<p class="sub">Muscle is built between sessions. Sleep, eat, walk.</p>' +
        '<div class="breath" aria-hidden="true"><i></i><i></i><i></i><span class="b-in">Breathe in</span><span class="b-out">Breathe out</span></div>' +
        (nx ? '<button class="next-up" data-day="' + nx.id + '"><span>Up next · ' + nx.day + '</span><b>' + nx.title + ' ' + nx.variant + ' — ' + nx.sub + '</b><em>→</em></button>' : '') +
      '</section>';
    }
    const p = dayProgress(id), totalSets = d.ex.reduce((t, e) => t + e.sets, 0);
    return '<section class="hero">' +
      '<div class="hero-main">' +
        '<div class="kicker">' + when + (d.variant ? ' · Block ' + d.variant : '') + '</div>' +
        '<h1 class="title"><span>' + d.title + '</span></h1>' +
        '<p class="sub">' + esc(d.sub) + '</p>' +
      '</div>' +
      heroRing(p) +
      '<div class="stats"><div><b>' + d.ex.length + '</b><span>moves</span></div><div><b>' + totalSets + '</b><span>sets</span></div><div><b>~' + estMinutes(d) + '</b><span>min</span></div></div>' +
      '<button class="cta" id="cta"><span id="cta-lbl">' + ctaLabel(id) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' +
    '</section>' +
    '<ol class="list">' + d.ex.map((e, i) => cardHTML(d, e, i)).join('') + '</ol>';
  };

  const ctaLabel = id => { const p = dayProgress(id); return p >= 1 ? 'Session complete' : p > 0 ? 'Continue session' : 'Start session'; };

  // Zoom each thumbnail onto its figure (+ equipment) so lying and standing moves fill the tile equally.
  const fitThumbs = root => root.querySelectorAll('.thumb .fig-svg').forEach(svg => {
    try {
      const boxes = ['.fig-live', '.fig-static'].map(q => svg.querySelector(q)).filter(g => g && g.childNodes.length).map(g => g.getBBox());
      const x0 = Math.min(...boxes.map(b => b.x)), y0 = Math.min(...boxes.map(b => b.y));
      const x1 = Math.max(...boxes.map(b => b.x + b.width)), y1 = Math.max(...boxes.map(b => b.y + b.height));
      const ar = 84 / 72, w = Math.max(x1 - x0, (y1 - y0) * ar) + 14, h = w / ar;
      svg.setAttribute('viewBox', [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h].map(v => v.toFixed(1)).join(' '));
    } catch (e) {}
  });

  const renderPane = dir => {
    const pane = $('#pane');
    applyKind(DAYS[cur].kind);
    const html = paneHTML(cur);
    if (!dir || reduceMotion) { pane.innerHTML = html; fitThumbs(pane); return; }
    pane.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-dir * 28) + 'px)' }], { duration: 140, easing: 'ease-in' })
      .onfinish = () => {
        pane.innerHTML = html; fitThumbs(pane);
        pane.animate([{ opacity: 0, transform: 'translateX(' + (dir * 36) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.25,1)' });
      };
  };

  const goDay = id => {
    if (id === cur) return;
    const dir = ORDER.indexOf(id) > ORDER.indexOf(cur) ? 1 : -1;
    cur = id;
    document.querySelectorAll('#rail .pill').forEach(b => { const on = +b.dataset.day === id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    placeGlow(true);
    renderPane(dir);
    buzz(6);
  };

  /* ── Logging ─────────────────────────── */
  const toggleSet = (i, k) => {
    const d = DAYS[cur], e = d.ex[i], log = dayLog(cur);
    const arr = log[e.uid] = (log[e.uid] || []).slice(0, e.sets);
    while (arr.length < e.sets) arr.push(0);
    const was = dayProgress(cur);
    arr[k] = arr[k] ? 0 : 1;
    save();
    const added = !!arr[k];
    updateCard(i);
    updateHero();
    refreshRailProgress();
    if (added) {
      buzz(14);
      const p = dayProgress(cur);
      if (p >= 1 && was < 1) { stopRest(); celebrate(); }
      else if (e.rest) startRest(e.rest);
    }
    return added;
  };

  const logNext = i => {
    const e = DAYS[cur].ex[i], arr = dayLog(cur)[e.uid] || [];
    let k = 0; while (k < e.sets && arr[k]) k++;
    if (k >= e.sets) { openSheet(i); return; }
    toggleSet(i, k);
    const btn = document.querySelector('.card[data-i="' + i + '"] .quick');
    if (btn) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
  };

  const updateCard = i => {
    const card = document.querySelector('.card[data-i="' + i + '"]'); if (!card) return;
    const e = DAYS[cur].ex[i], arr = dayLog(cur)[e.uid] || [];
    card.querySelectorAll('.segs i').forEach((s, k) => s.classList.toggle('on', !!arr[k]));
    card.classList.toggle('full', setsDone(cur, e) >= e.sets);
    if (sheetIdx === i) syncSheetSets();
  };

  const updateHero = () => {
    const p = dayProgress(cur), fg = $('#ring-fg');
    if (fg) { const c = 2 * Math.PI * 46; fg.style.strokeDashoffset = c * (1 - p); }
    const pct = $('#ring-pct'); if (pct) pct.textContent = Math.round(p * 100);
    const l = $('#cta-lbl'); if (l) l.textContent = ctaLabel(cur);
  };

  /* ── Exercise sheet ──────────────────── */
  const wrap = $('#sheet-wrap'), sheet = $('#sheet'), scroller = $('#sheet-scroll');

  const sheetHTML = i => {
    const d = DAYS[cur], e = d.ex[i];
    const [prim, sec] = (e.tEn || '').split('|').map(s => s.trim());
    const w = store.w[e.lib];
    const yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(e.name + ' proper form');
    return '<div class="sh-head">' +
        '<button class="sh-x" data-close aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>' +
        '<span class="sh-count"><b>' + pad2(i + 1) + '</b> / ' + pad2(d.ex.length) + '</span>' +
        '<a class="sh-yt" href="' + yt + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>Form video</a>' +
      '</div>' +
      '<div class="sh-stage">' + Figures.render(e.lib, { label: 'How to do ' + e.name }) + '</div>' +
      '<div class="sh-info">' +
        '<div class="sh-tags"><span class="tag t-' + e.type + '">' + TYPE[e.type] + '</span><span class="eq">' + esc(e.equip || '') + '</span></div>' +
        '<h2 id="sh-name">' + esc(e.name) + '</h2>' +
        '<p class="sh-target"><b>' + esc(prim || '') + '</b>' + (sec ? ' <span>+ ' + esc(sec) + '</span>' : '') + '</p>' +
        '<div class="sh-grid"><div><span>Sets</span><b>' + e.sets + '</b></div><div><span>Reps</span><b>' + esc(e.reps) + '</b></div><div><span>Rest</span><b>' + (e.rest ? fmtTime(e.rest) : '—') + '</b></div></div>' +
        '<div class="sets" id="sets">' + Array.from({ length: e.sets }, (_, k) =>
          '<button class="set" data-set="' + k + '"><span class="set-n">' + (k + 1) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg><span class="set-l">Set ' + (k + 1) + '</span></button>').join('') + '</div>' +
        (e.inc ? '<div class="load"><span class="load-l">Working weight</span><div class="stepper"><button data-w="-1" aria-label="Less weight">−</button><output id="w-out">' + (w != null ? w : '—') + '</output><span class="kg">kg</span><button data-w="1" aria-label="More weight">+</button></div></div>' : '') +
        '<h4>How to</h4><ol class="steps">' + (e.steps || []).map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
        (e.cue ? '<div class="cue"><span>Focus</span>' + esc(e.cue) + '</div>' : '') +
        '<div class="sh-nav">' +
          '<button data-step="-1"' + (i === 0 ? ' disabled' : '') + '><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>Prev</button>' +
          (i < d.ex.length - 1
            ? '<button class="primary" data-step="1">Next: ' + esc(d.ex[i + 1].name) + '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>'
            : '<button class="primary" data-close>Done<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></button>') +
        '</div>' +
      '</div>';
  };

  const syncSheetSets = () => {
    const e = DAYS[cur].ex[sheetIdx], arr = dayLog(cur)[e.uid] || [];
    let nextK = -1;
    document.querySelectorAll('#sets .set').forEach((b, k) => {
      b.classList.toggle('done', !!arr[k]);
      if (!arr[k] && nextK < 0) nextK = k;
      b.classList.toggle('next', k === nextK);
    });
  };

  const fillSheet = (i, dir) => {
    Figures.unmount(scroller);
    sheetIdx = i;
    const put = () => { scroller.innerHTML = sheetHTML(i); scroller.scrollTop = 0; syncSheetSets(); Figures.mount(scroller); };
    if (!dir || reduceMotion) { put(); return; }
    scroller.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-dir * 30) + 'px)' }], { duration: 130, easing: 'ease-in' })
      .onfinish = () => { put(); scroller.animate([{ opacity: 0, transform: 'translateX(' + (dir * 40) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1)' }); };
  };

  const openSheet = i => {
    fillSheet(i);
    wrap.classList.add('open');
    wrap.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    sheet.style.transform = '';
    buzz(8);
  };
  const closeSheet = () => {
    if (!wrap.classList.contains('open')) return;
    wrap.classList.remove('open');
    wrap.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    sheet.style.transform = '';
    setTimeout(() => { if (!wrap.classList.contains('open')) { Figures.unmount(scroller); sheetIdx = -1; } }, 400);
  };

  // Drag the sheet down to dismiss (only when scrolled to the top).
  (() => {
    let y0 = null, dy = 0, t0 = 0;
    sheet.addEventListener('touchstart', e => {
      if (scroller.scrollTop > 0 || matchMedia('(min-width: 900px)').matches) { y0 = null; return; }
      y0 = e.touches[0].clientY; dy = 0; t0 = Date.now();
    }, { passive: true });
    sheet.addEventListener('touchmove', e => {
      if (y0 == null) return;
      dy = e.touches[0].clientY - y0;
      if (dy > 0) { sheet.style.transition = 'none'; sheet.style.transform = 'translateY(' + dy + 'px)'; }
      else if (dy < -8) y0 = null;
    }, { passive: true });
    sheet.addEventListener('touchend', () => {
      if (y0 == null) return;
      sheet.style.transition = '';
      const fast = dy > 60 && Date.now() - t0 < 250;
      if (dy > 130 || fast) closeSheet(); else sheet.style.transform = '';
      y0 = null;
    });
  })();

  /* ── Rest timer ──────────────────────── */
  const island = $('#island'), irFg = $('#ir-fg'), irC = 2 * Math.PI * 19;
  let restEnd = 0, restTotal = 0, restTick = 0;
  const startRest = sec => {
    restTotal = sec; restEnd = Date.now() + sec * 1000;
    island.classList.add('show');
    clearInterval(restTick); restTick = setInterval(drawRest, 250); drawRest();
    wakeLock();
  };
  const stopRest = () => { clearInterval(restTick); restEnd = 0; island.classList.remove('show', 'urgent'); };
  const drawRest = () => {
    const left = (restEnd - Date.now()) / 1000;
    if (left <= 0) { stopRest(); beep(); buzz([180, 90, 180]); toast('Rest over — next set'); return; }
    $('#island-time').textContent = fmtTime(Math.ceil(left));
    irFg.style.strokeDashoffset = irC * (1 - left / restTotal);
    island.classList.toggle('urgent', left <= 5);
  };
  island.addEventListener('click', e => {
    const b = e.target.closest('[data-rt]'); if (!b) return;
    const v = b.dataset.rt;
    if (v === 'skip') { stopRest(); return; }
    restEnd += +v * 1000; restTotal = Math.max(restTotal + +v, 1);
    if (restEnd <= Date.now()) stopRest(); else drawRest();
  });

  let actx = null;
  const beep = () => {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.18].forEach((t, k) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = k ? 1046 : 784;
        g.gain.setValueAtTime(0.0001, actx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.25, actx.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t + 0.25);
        o.connect(g).connect(actx.destination); o.start(actx.currentTime + t); o.stop(actx.currentTime + t + 0.3);
      });
    } catch (e) {}
  };
  // Keep the screen awake while training (where supported).
  let lock = null;
  const wakeLock = async () => { try { if ('wakeLock' in navigator && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } } catch (e) {} };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && restEnd) { wakeLock(); drawRest(); } });

  /* ── Toast & confetti ────────────────── */
  let toastT = 0;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); };

  const celebrate = () => {
    toast(DAYS[cur].title + ' day complete. Strong work.');
    buzz([40, 60, 40, 60, 120]);
    if (reduceMotion) return;
    const cv = $('#fx'), ctx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cv.classList.add('on');
    const cs = getComputedStyle(document.body), cols = [cs.getPropertyValue('--a1'), cs.getPropertyValue('--a2'), '#ffffff'];
    const P = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2, y: innerHeight * 0.42, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 4,
      r: Math.random() * 5 + 3, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: cols[Math.random() * 3 | 0]
    }));
    const t0 = performance.now();
    const step = t => {
      const k = (t - t0) / 2400;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalAlpha = Math.max(0, 1 - k * k);
      P.forEach(p => {
        p.vy += 0.42; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2.5, p.r * 2, p.r / 1.25); ctx.restore();
      });
      if (k < 1) requestAnimationFrame(step); else { ctx.clearRect(0, 0, innerWidth, innerHeight); cv.classList.remove('on'); }
    };
    requestAnimationFrame(step);
  };

  /* ── Events ──────────────────────────── */
  $('#rail').addEventListener('click', e => { const b = e.target.closest('.pill'); if (b) goDay(+b.dataset.day); });

  $('#pane').addEventListener('click', e => {
    const q = e.target.closest('[data-quick]'); if (q) { logNext(+q.dataset.quick); return; }
    const o = e.target.closest('[data-open]'); if (o) { openSheet(+o.dataset.open); return; }
    const nx = e.target.closest('.next-up'); if (nx) { goDay(+nx.dataset.day); return; }
    if (e.target.closest('#cta')) {
      const d = DAYS[cur];
      let i = d.ex.findIndex(x => setsDone(cur, x) < x.sets);
      openSheet(i < 0 ? 0 : i);
    }
  });

  wrap.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) { closeSheet(); return; }
    const s = e.target.closest('[data-set]');
    if (s) {
      const added = toggleSet(sheetIdx, +s.dataset.set);
      if (added) { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); }
      return;
    }
    const st = e.target.closest('[data-step]');
    if (st) { const n = sheetIdx + +st.dataset.step; if (n >= 0 && n < DAYS[cur].ex.length) fillSheet(n, +st.dataset.step); return; }
    const wb = e.target.closest('[data-w]');
    if (wb) {
      const ex = DAYS[cur].ex[sheetIdx], inc = ex.inc || 2.5;
      const base = store.w[ex.lib] != null ? store.w[ex.lib] : 0;
      const v = Math.max(0, Math.round((base + +wb.dataset.w * inc) * 100) / 100);
      store.w[ex.lib] = v; save();
      const out = $('#w-out'); out.textContent = v;
      out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump');
      buzz(5);
    }
  });

  addEventListener('keydown', e => {
    if (!wrap.classList.contains('open')) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const k = ORDER.indexOf(cur) + (e.key === 'ArrowRight' ? 1 : -1); if (k >= 0 && k < 7) goDay(ORDER[k]); }
      return;
    }
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'ArrowRight' && sheetIdx < DAYS[cur].ex.length - 1) fillSheet(sheetIdx + 1, 1);
    if (e.key === 'ArrowLeft' && sheetIdx > 0) fillSheet(sheetIdx - 1, -1);
  });

  // Swipe sideways on the main view to change day.
  (() => {
    let x0 = 0, y0 = 0, on = false;
    const st = $('#stage');
    st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; on = true; }, { passive: true });
    st.addEventListener('touchend', e => {
      if (!on) return; on = false;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        const k = ORDER.indexOf(cur) + (dx < 0 ? 1 : -1);
        if (k >= 0 && k < 7) goDay(ORDER[k]);
      }
    });
  })();

  addEventListener('resize', () => placeGlow(false));

  /* ── Boot ────────────────────────────── */
  renderHeader();
  renderRail();
  renderPane();
  requestAnimationFrame(() => document.body.classList.add('ready'));
})();
