/* ═══════════════════════════════════════════
   OLYMPUS — app
   Programs: data.js (English PPL) and gentle.js (Arabic home program).
═══════════════════════════════════════════ */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buzz = ms => { try { navigator.userActivation && navigator.userActivation.hasBeenActive && navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

  /* ── Text ────────────────────────────── */
  const STR = {
    en: {
      dayShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      dayLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      type: { warmup: 'Warm-up', main: 'Main', bonus: 'Accessory', abs: 'Core', core: 'Core', posture: 'Posture', stretch: 'Stretch' },
      today: 'Today', block: 'Block', start: 'Start workout', cont: 'Continue', done: 'Workout complete',
      moves: n => n + ' exercises', mins: n => '~' + n + ' min', week: (a, b) => a + '/' + b + ' this week',
      sets: 'sets', reps: 'reps', rest: 'rest', how: 'How to', back: 'Back', next: 'Next', finish: 'Finish',
      set: 'Set', restLbl: 'Rest', skip: 'Skip', restOver: 'Rest over — next set',
      complete: t => t + ' done. Strong work.',
      restTitle: 'Rest', restSub: 'Muscle is built between sessions. Sleep, eat, walk.', upNext: 'Up next',
      breatheIn: 'Breathe in', breatheOut: 'Breathe out', note: '',
      video: 'Shorts', swap: 'Swap', swapTitle: 'Swap for an easier fit', original: 'Back to original',
      swapped: n => 'Swapped to ' + n, noSwap: 'No other options for this one',
      kg: 'kg', weight: 'Weight', lastTime: w => 'Last time ' + w + ' kg', firstTime: 'First time — start light',
      tryUp: w => 'Try ' + w + ' kg', perHand: 'per hand', bar: 'total on the bar', saveW: 'Done'
    },
    ar: {
      dayShort: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
      dayLong: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
      type: { warmup: 'إحماء', main: 'أساسي', bonus: 'إضافي', core: 'ثبات', posture: 'قوام', stretch: 'إطالة' },
      today: 'اليوم', block: '', start: 'ابدئي التمرين', cont: 'كمّلي التمرين', done: 'خلصتِ تمرين اليوم',
      moves: n => n + ' تمارين', mins: n => 'حوالي ' + n + ' دقيقة', week: (a, b) => a + ' من ' + b + ' هذا الأسبوع',
      sets: 'مجموعات', reps: 'العدد', rest: 'راحة', how: 'الطريقة', back: 'رجوع', next: 'التالي', finish: 'انتهيت',
      set: 'مجموعة', restLbl: 'راحة', skip: 'تخطّي', restOver: 'انتهت الراحة — يلا المجموعة الجاية',
      complete: () => 'برافو عليكِ! خلصتِ تمرين النهارده 🌸',
      restTitle: 'راحة', restSub: 'يوم هادئ — مشي خفيف ٢٠–٣٠ دقيقة واشربي ماء كثير.', upNext: 'التمرين الجاي',
      breatheIn: 'شهيق', breatheOut: 'زفير',
      note: 'خففي أو توقفي فوراً لو حسيتِ بدوخة أو ألم أو ضيق نفس، واشربي ماء كثير.',
      video: 'فيديو', swap: 'استبدال', swapTitle: 'اختاري تمرين بديل', original: 'رجوع للتمرين الأصلي',
      swapped: n => 'تم الاستبدال: ' + n, noSwap: 'لا يوجد بديل لهذا التمرين'
    }
  };

  /* ── Programs ────────────────────────── */
  const ORDER = [6, 0, 1, 2, 3, 4, 5];               // week starts Saturday

  // Raw day plans: slots hold the original exercise; swaps are applied when days are built.
  const slotsOf = d => (d.rows || []).map(([key, type, sets, reps, rest], i) => ({ uid: d.id + '_' + i, key, type, sets, reps, rest }));
  const olympusPlan = PROGRAM.map(d => {
    const m = /^(\w+)\s*([AB])?\s*(?:—\s*(.+))?$/.exec(d.focus) || [];
    const kind = (m[1] || 'rest').toLowerCase();
    return { id: d.id, kind, title: kind[0].toUpperCase() + kind.slice(1), variant: m[2] || '', sub: m[3] ? m[3][0] + m[3].slice(1).toLowerCase() : '', slots: slotsOf(d) };
  });
  const gentlePlan = GENTLE_DAYS.map(d => ({ id: d.id, kind: d.kind, title: d.title || '', variant: '', sub: d.sub || '', slots: slotsOf(d) }));

  const PROFILES = {
    olympus: { id: 'olympus', lang: 'en', brand: 'OLYMPUS', label: 'Olympus', desc: 'Push · Pull · Legs', plan: olympusPlan, lib: LIB, fams: FAMILIES },
    gentle:  { id: 'gentle',  lang: 'ar', brand: 'سكينة',   label: 'سكينة',   desc: 'تمارين منزلية هادئة', plan: gentlePlan, lib: GENTLE_LIB, fams: GENTLE_FAMILIES, hijab: true }
  };

  /* ── Storage ─────────────────────────── */
  const KEY = 'olympus_v3';
  let store = { log: {}, swaps: {}, wt: {}, profile: 'olympus' };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.log) store = Object.assign(store, s, { swaps: s.swaps || {}, wt: s.wt || {} });
    else { const old = JSON.parse(localStorage.getItem('olympus_v2')); if (old && old.log) for (const k in old.log) store.log['olympus|' + k] = old.log[k]; }
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

  // ?p=gentle (or ?p=olympus) picks a profile from a shared link.
  const qp = new URLSearchParams(location.search).get('p');
  if (qp && PROFILES[qp]) { store.profile = qp; save(); history.replaceState(null, '', location.pathname); }

  let P = PROFILES[store.profile] || PROFILES.olympus;
  let S = STR[P.lang];
  let DAYS = {};

  const now = new Date();
  const weekStart = (() => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ORDER.indexOf(d.getDay())); return d; })();
  const dateOf = id => { const d = new Date(weekStart); d.setDate(d.getDate() + ORDER.indexOf(id)); return d; };
  const wk = ymd(weekStart);
  Object.keys(store.log).forEach(k => { if ((now - new Date(k.split('|')[1])) / 864e5 > 70) delete store.log[k]; });

  const num = v => P.lang === 'ar' ? String(v).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]) : String(v);
  const fmtTime = s => num(Math.floor(s / 60) + ':' + pad2(Math.max(0, Math.floor(s % 60))));

  const dayLog = id => { const k = P.id + '|' + wk + '|' + id; return (store.log[k] = store.log[k] || {}); };
  const setsDone = (id, ex) => (dayLog(id)[ex.uid] || []).filter(Boolean).length;
  const dayProgress = id => {
    const d = DAYS[id]; if (!d || !d.ex.length) return 0;
    let done = 0, total = 0;
    d.ex.forEach(e => { total += e.sets; done += Math.min(e.sets, setsDone(id, e)); });
    return done / total;
  };

  let cur = now.getDay();
  let pi = -1;            // exercise index open in the player

  /* ── Exercises & swaps ───────────────── */
  const famOf = key => P.fams.find(f => f.keys.includes(key)) || null;
  const swapKey = slot => { const k = store.swaps[P.id + '|' + slot.uid]; return k && P.lib[k] ? k : slot.key; };
  const makeEx = slot => {
    const key = swapKey(slot), L = P.lib[key], fam = famOf(slot.key);
    const rx = key === slot.key ? [slot.sets, slot.reps, slot.rest] : (L.rx || (fam && fam.rx) || [slot.sets, slot.reps, slot.rest]);
    return {
      uid: slot.uid, key, orig: slot.key, fam, fig: L.fig || key, name: L.name, en: L.en || L.name, t: L.tEn || L.t || '',
      steps: L.steps, cue: L.cue, type: slot.type, sets: +rx[0] || 1, reps: rx[1], rest: +rx[2] || 0
    };
  };
  const buildDays = () => { DAYS = {}; P.plan.forEach(d => { DAYS[d.id] = Object.assign({}, d, { ex: d.slots.map(makeEx) }); }); };

  // Up to 3 replacements: same group, easiest first, skipping what's already in today's session.
  const swapOptions = e => {
    if (!e.fam) return [];
    const taken = new Set(DAYS[cur].ex.map(x => x.key));
    return e.fam.keys.filter(k => k !== e.orig && !taken.has(k) && P.lib[k]).slice(0, 3);
  };
  const ytUrl = e => 'https://www.youtube.com/results?search_query=' +
    encodeURIComponent((P.lang === 'ar' ? e.en + ' women' : e.name + ' proper form') + ' #shorts');

  /* ── Weights (per exercise, per week) ── */
  // Only loaded moves in the English program get a weight; bodyweight moves don't.
  const weighted = e => { const L = P.lib[e.key]; return P.id === 'olympus' && !!L && !!L.equip && !/bodyweight/i.test(L.equip) && e.key !== 'deficit_pushup'; };
  const wtStep = e => { const L = P.lib[e.key]; return L.inc || (/barbell|ez/i.test(L.equip) ? 2.5 : 2); };
  const perHand = e => /dumbbells/i.test(P.lib[e.key].equip);
  const wtHist = e => store.wt[P.id + '|' + e.key] || {};
  const wtNow = e => wtHist(e)[wk];
  const wtLast = e => { const h = wtHist(e), k = Object.keys(h).filter(x => x < wk).sort().pop(); return k ? h[k] : undefined; };
  const wtShown = e => wtNow(e) !== undefined ? wtNow(e) : wtLast(e);
  const fmtW = v => num(+(+v).toFixed(2));
  const setWt = (e, v) => {
    const k = P.id + '|' + e.key, h = store.wt[k] = store.wt[k] || {};
    v = Math.max(0, Math.round(v * 4) / 4);
    if (v > 0) h[wk] = v; else delete h[wk];
    save();
  };

  /* ── Profile ─────────────────────────── */
  const applyProfile = () => {
    P = PROFILES[store.profile] || PROFILES.olympus;
    S = STR[P.lang];
    buildDays();
    const ar = P.lang === 'ar';
    document.documentElement.lang = P.lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.classList.toggle('ar', ar);
    document.body.dataset.profile = P.id;
    document.title = P.label;
    $('#brand-name').textContent = P.brand;
    $('#island-lbl').textContent = S.restLbl;
    $('#ib-skip').textContent = S.skip;
    $('#switcher').innerHTML = Object.values(PROFILES).map(p =>
      '<button role="menuitem" class="sw' + (p.id === P.id ? ' on' : '') + '" data-profile="' + p.id + '" lang="' + p.lang + '" dir="' + (p.lang === 'ar' ? 'rtl' : 'ltr') + '">' +
      '<b>' + esc(p.label) + '</b><span>' + esc(p.desc) + '</span></button>').join('');
  };

  const switchProfile = id => {
    closeSwitcher();
    if (id === store.profile) return;
    store.profile = id; save();
    stopRest();
    document.body.classList.add('swapping');
    setTimeout(() => {
      applyProfile(); renderAll();
      document.body.classList.remove('swapping');
    }, 220);
  };
  const closeSwitcher = () => { $('#switcher').classList.remove('open'); $('#brand').setAttribute('aria-expanded', 'false'); };

  /* ── Header & rail ───────────────────── */
  const renderHeader = () => {
    const train = ORDER.filter(id => DAYS[id].ex.length);
    $('#week-count').textContent = num(S.week(train.filter(id => dayProgress(id) >= 1).length, train.length));
  };

  const renderRail = () => {
    $('#rail').innerHTML = ORDER.map(id => {
      const d = DAYS[id], p = dayProgress(id);
      return '<button class="pill k-' + d.kind + (id === cur ? ' on' : '') + (id === now.getDay() ? ' today' : '') + '" data-day="' + id + '" aria-pressed="' + (id === cur) + '">' +
        '<span class="pill-d">' + S.dayShort[id] + '</span><span class="pill-n">' + num(dateOf(id).getDate()) + '</span>' +
        (d.ex.length ? '<span class="pill-bar"><i style="transform:scaleX(' + p + ')"></i></span>' : '<span class="pill-bar rest"></span>') + '</button>';
    }).join('') + '<span class="pill-glow" id="pill-glow"></span>';
    placeGlow(false);
  };

  const placeGlow = animate => {
    const on = $('#rail .pill.on'), g = $('#pill-glow');
    if (!on || !g) return;
    if (!animate) g.style.transition = 'none';
    g.style.width = on.offsetWidth + 'px';
    g.style.transform = 'translateX(' + on.offsetLeft + 'px)';
    if (!animate) { void g.offsetWidth; g.style.transition = ''; }
  };

  const refreshCard = i => {
    const e = DAYS[cur].ex[i], sp = document.querySelector('.card[data-i="' + i + '"] .spec'); if (!sp) return;
    sp.innerHTML = num(e.sets) + ' × ' + esc(e.reps) + (weighted(e) && wtShown(e) ? ' · <b>' + fmtW(wtShown(e)) + ' ' + S.kg + '</b>' : '');
  };
  const refreshProgress = () => {
    document.querySelectorAll('#rail .pill').forEach(b => { const i = b.querySelector('.pill-bar i'); if (i) i.style.transform = 'scaleX(' + dayProgress(+b.dataset.day) + ')'; });
    renderHeader();
    const p = dayProgress(cur), fg = $('#ring-fg');
    if (fg) fg.style.strokeDashoffset = 2 * Math.PI * 46 * (1 - p);
    const pct = $('#ring-pct'); if (pct) pct.textContent = num(Math.round(p * 100));
    const l = $('#cta-lbl'); if (l) { l.textContent = ctaLabel(cur); $('#cta').classList.toggle('done', p >= 1); }
    DAYS[cur].ex.forEach((e, i) => {
      const card = document.querySelector('.card[data-i="' + i + '"]'); if (!card) return;
      const arr = dayLog(cur)[e.uid] || [];
      card.querySelectorAll('.segs i').forEach((s, k) => s.classList.toggle('on', !!arr[k]));
      card.classList.toggle('full', setsDone(cur, e) >= e.sets);
    });
  };

  /* ── Day pane ────────────────────────── */
  const estMinutes = d => Math.round(d.ex.reduce((t, e) => t + e.sets * (40 + e.rest), 0) / 60);
  const ctaLabel = id => { const p = dayProgress(id); return p >= 1 ? S.done : p > 0 ? S.cont : S.start; };
  const nextTraining = id => { for (let k = 1; k <= 7; k++) { const n = ORDER[(ORDER.indexOf(id) + k) % 7]; if (DAYS[n].ex.length) return DAYS[n]; } };
  const fig = (e, label) => Figures.render(e.fig, { hijab: !!P.hijab, label: label || e.name });

  const paneHTML = id => {
    const d = DAYS[id];
    const when = id === now.getDay() ? S.today : S.dayLong[id];
    if (!d.ex.length) {
      const nx = nextTraining(id);
      return '<section class="hero rest">' +
        '<div class="kicker">' + when + '</div>' +
        '<h1 class="title"><span>' + S.restTitle + '</span></h1>' +
        '<p class="sub">' + S.restSub + '</p>' +
        '<div class="breath" aria-hidden="true"><i></i><i></i><i></i><span class="b-in">' + S.breatheIn + '</span><span class="b-out">' + S.breatheOut + '</span></div>' +
        (nx ? '<button class="next-up" data-day="' + nx.id + '"><span>' + S.upNext + ' · ' + S.dayLong[nx.id] + '</span><b>' + esc(nx.title + (nx.variant ? ' ' + nx.variant : '') + (nx.sub ? ' — ' + nx.sub : '')) + '</b></button>' : '') +
      '</section>';
    }
    const p = dayProgress(id), r = 46, c = 2 * Math.PI * r;
    return '<section class="hero">' +
      '<div class="hero-main">' +
        '<div class="kicker">' + when + (d.variant ? ' · ' + S.block + ' ' + d.variant : '') + '</div>' +
        '<h1 class="title"><span>' + esc(d.title) + '</span></h1>' +
        '<p class="sub">' + esc(d.sub) + '</p>' +
        '<p class="meta">' + num(S.moves(d.ex.length)) + ' · ' + num(S.mins(estMinutes(d))) + '</p>' +
      '</div>' +
      '<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--a1)"/><stop offset="1" stop-color="var(--a2)"/></linearGradient></defs>' +
        '<circle cx="50" cy="50" r="' + r + '" class="ring-bg"/><circle cx="50" cy="50" r="' + r + '" class="ring-fg" id="ring-fg" style="stroke-dasharray:' + c + ';stroke-dashoffset:' + c * (1 - p) + '"/></svg>' +
        '<div class="ring-txt"><b id="ring-pct">' + num(Math.round(p * 100)) + '</b><span>%</span></div></div>' +
      (S.note ? '<p class="note">' + S.note + '</p>' : '') +
    '</section>' +
    '<ol class="list">' + d.ex.map((e, i) => {
      const n = setsDone(id, e);
      return '<li class="card' + (n >= e.sets ? ' full' : '') + '" style="--i:' + i + '" data-i="' + i + '">' +
        '<button class="card-hit" data-open="' + i + '" aria-label="' + esc(e.name) + '"></button>' +
        '<div class="thumb">' + fig(e) + '</div>' +
        '<div class="card-body">' +
          '<h3>' + esc(e.name) + '</h3>' +
          '<p class="spec">' + num(e.sets) + ' × ' + esc(e.reps) + (weighted(e) && wtShown(e) ? ' · <b>' + fmtW(wtShown(e)) + ' ' + S.kg + '</b>' : '') + '</p>' +
          '<div class="segs">' + Array.from({ length: e.sets }, (_, k) => '<i' + (k < n ? ' class="on"' : '') + '></i>').join('') + '</div>' +
        '</div>' +
        '<span class="card-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span>' +
      '</li>';
    }).join('') + '</ol>';
  };

  // Zoom each thumbnail onto its figure so lying and standing moves fill the tile equally.
  const fitThumbs = root => root.querySelectorAll('.thumb .fig-svg').forEach(svg => {
    try {
      const boxes = ['.fig-live', '.fig-static'].map(q => svg.querySelector(q)).filter(g => g && g.childNodes.length).map(g => g.getBBox());
      const x0 = Math.min(...boxes.map(b => b.x)), y0 = Math.min(...boxes.map(b => b.y));
      const x1 = Math.max(...boxes.map(b => b.x + b.width)), y1 = Math.max(...boxes.map(b => b.y + b.height));
      const w = Math.max(x1 - x0, y1 - y0) + 14;
      svg.setAttribute('viewBox', [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - w / 2, w, w].map(v => v.toFixed(1)).join(' '));
    } catch (e) {}
  });

  const renderPane = dir => {
    const pane = $('#pane');
    document.body.dataset.kind = DAYS[cur].kind;
    const html = paneHTML(cur);
    const dock = $('#dock');
    dock.innerHTML = DAYS[cur].ex.length ? '<button class="cta' + (dayProgress(cur) >= 1 ? ' done' : '') + '" id="cta"><span id="cta-lbl">' + ctaLabel(cur) + '</span><svg class="flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' : '';
    const put = () => { pane.innerHTML = html; fitThumbs(pane); };
    if (!dir || reduceMotion) { put(); return; }
    const out = P.lang === 'ar' ? -dir : dir;
    pane.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-out * 24) + 'px)' }], { duration: 130, easing: 'ease-in' })
      .onfinish = () => { put(); pane.animate([{ opacity: 0, transform: 'translateX(' + (out * 32) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.25,1)' }); };
  };

  const renderAll = () => { renderHeader(); renderRail(); renderPane(); };

  const goDay = id => {
    if (id === cur) return;
    const dir = ORDER.indexOf(id) > ORDER.indexOf(cur) ? 1 : -1;
    cur = id;
    document.querySelectorAll('#rail .pill').forEach(b => { const on = +b.dataset.day === id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    placeGlow(true);
    renderPane(dir);
    buzz(6);
  };

  /* ── Player ──────────────────────────── */
  const player = $('#player'), plBody = $('#pl-body');

  const playerHTML = i => {
    const d = DAYS[cur], e = d.ex[i];
    const [prim, sec] = (e.t || '').split('|').map(s => s.trim());
    const last = i === d.ex.length - 1;
    const opts = swapOptions(e), swapped = e.key !== e.orig, W = weighted(e);
    return '<div class="pl-stage" id="pl-stage"><div class="pl-fig">' + fig(e, S.how + ' — ' + e.name) + '</div>' +
        '<div class="pl-tools">' +
          '<button class="chip" data-panel="how"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/></svg>' + S.how + '</button>' +
          '<a class="chip" href="' + ytUrl(e) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="4"/><path d="M10.5 9.5v5l4-2.5z" class="fill"/></svg>' + S.video + '</a>' +
          (e.fam ? '<button class="chip' + (swapped ? ' marked' : '') + '" data-panel="swap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>' + S.swap + '</button>' : '') +
        '</div>' +
        '<div class="pl-over" id="pl-how"><ol>' + (e.steps || []).map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
          (e.cue ? '<p class="pl-cue">' + esc(e.cue) + '</p>' : '') + '</div>' +
        (e.fam ? '<div class="pl-over pl-swap" id="pl-swap"><h3>' + S.swapTitle + '</h3>' +
          (opts.length ? opts.map(k => {
            const L = P.lib[k];
            const rx = L.rx || (e.fam && e.fam.rx) || [e.sets, e.reps, e.rest];
            return '<button class="opt" data-swap="' + k + '"><span class="thumb">' + Figures.render(L.fig || k, { hijab: !!P.hijab, label: L.name }) + '</span>' +
              '<span class="opt-t"><b>' + esc(L.name) + '</b><span>' + esc(((L.tEn || L.t || '').split('|')[0]).trim()) + ' · ' + num(rx[0]) + ' × ' + esc(num(rx[1])) + '</span></span></button>';
          }).join('') : '<p class="opt-none">' + S.noSwap + '</p>') +
          (swapped ? '<button class="opt opt-reset" data-swap="' + e.orig + '"><span class="opt-t"><b>' + S.original + '</b><span>' + esc(P.lib[e.orig].name) + '</span></span></button>' : '') +
        '</div>' : '') +
        (W ? '<div class="pl-over pl-wt" id="pl-wt"><h3>' + S.weight + ' <span>· ' + (perHand(e) ? S.perHand : S.bar) + '</span></h3>' +
          '<div class="wt-row"><button class="wt-b" data-wt="-1" aria-label="−">−</button>' +
          '<div class="wt-val"><b id="wt-val">' + fmtW(wtShown(e) || 0) + '</b><span>' + S.kg + '</span></div>' +
          '<button class="wt-b" data-wt="1" aria-label="+">+</button></div>' +
          '<p class="wt-hint" id="wt-hint"></p>' +
          '<button class="wt-done" data-panel="wt">' + S.saveW + '</button></div>' : '') +
      '</div>' +
      '<div class="pl-panel">' +
        '<div class="pl-meta"><span class="tag">' + (S.type[e.type] || '') + '</span><span class="pl-count">' + num(pad2(i + 1)) + ' / ' + num(pad2(d.ex.length)) + '</span></div>' +
        '<h2 id="pl-name">' + esc(e.name) + '</h2>' +
        '<p class="pl-target">' + esc(prim || '') + (sec ? ' <span>· ' + esc(sec) + '</span>' : '') + '</p>' +
        '<div class="pl-spec' + (W ? ' has-w' : '') + '"><div><b>' + num(e.sets) + '</b><span>' + S.sets + '</span></div><div><b>' + esc(num(e.reps)) + '</b><span>' + S.reps + '</span></div><div><b>' + (e.rest ? fmtTime(e.rest) : '—') + '</b><span>' + S.rest + '</span></div>' +
          (W ? '<button class="w-tile" data-panel="wt"><b id="wt-tile">' + (wtShown(e) ? fmtW(wtShown(e)) : '+') + '</b><span>' + S.kg + '</span></button>' : '') + '</div>' +
        '<div class="pl-sets" id="pl-sets">' + Array.from({ length: e.sets }, (_, k) =>
          '<button class="set" data-set="' + k + '" aria-label="' + S.set + ' ' + (k + 1) + '"><span>' + num(k + 1) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg></button>').join('') + '</div>' +
        '<div class="pl-nav">' +
          '<button class="pl-prev" data-step="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="' + S.back + '"><svg class="flip" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>' +
          (last ? '<button class="pl-next" data-close>' + S.finish + '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></button>'
                : '<button class="pl-next" data-step="1">' + S.next + '<svg class="flip" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>') +
        '</div>' +
      '</div>';
  };

  const syncPlayer = () => {
    if (pi < 0) return;
    const d = DAYS[cur], e = d.ex[pi], arr = dayLog(cur)[e.uid] || [];
    let nextK = -1;
    document.querySelectorAll('#pl-sets .set').forEach((b, k) => {
      b.classList.toggle('done', !!arr[k]);
      if (!arr[k] && nextK < 0) nextK = k;
      b.classList.toggle('next', k === nextK);
    });
    if (weighted(e) && $('#wt-val')) {
      const v = wtShown(e), last = wtLast(e), step = wtStep(e);
      $('#wt-val').textContent = fmtW(v || 0);
      $('#wt-tile').textContent = v ? fmtW(v) : '+';
      $('#wt-val').parentNode.classList.toggle('carried', wtNow(e) === undefined && !!last);
      $('#wt-hint').innerHTML = last ? S.lastTime(fmtW(last)) + (wtNow(e) === undefined || wtNow(e) <= last ? ' · <button class="wt-up" data-wtset="' + (last + step) + '">' + S.tryUp(fmtW(last + step)) + '</button>' : '') : S.firstTime;
    }
    $('#pl-bars').innerHTML = d.ex.map((x, k) => '<i class="' + (k === pi ? 'cur' : '') + '"><b style="transform:scaleX(' + Math.min(1, setsDone(cur, x) / x.sets) + ')"></b></i>').join('');
  };

  const fillPlayer = (i, dir) => {
    Figures.unmount(plBody);
    pi = i;
    const put = () => { plBody.innerHTML = playerHTML(i); syncPlayer(); fitThumbs(plBody); Figures.mount(plBody.querySelector('.pl-fig')); };
    if (!dir || reduceMotion) { put(); return; }
    const out = P.lang === 'ar' ? -dir : dir;
    plBody.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-out * 30) + 'px)' }], { duration: 120, easing: 'ease-in' })
      .onfinish = () => { put(); plBody.animate([{ opacity: 0, transform: 'translateX(' + (out * 40) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1)' }); };
  };

  const openPlayer = i => {
    fillPlayer(i);
    player.classList.add('open'); player.setAttribute('aria-hidden', 'false');
    document.body.classList.add('playing');
    $('#pl-card').style.transform = '';
    buzz(8);
  };
  const closePlayer = () => {
    if (!player.classList.contains('open')) return;
    player.classList.remove('open'); player.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('playing');
    $('#pl-card').style.transform = '';
    setTimeout(() => { if (!player.classList.contains('open')) { Figures.unmount(plBody); pi = -1; } }, 400);
  };
  // Replace the open exercise; the choice is saved per slot and survives reloads.
  const setSwap = key => {
    const e = DAYS[cur].ex[pi], k = P.id + '|' + e.uid;
    if (key === e.orig) delete store.swaps[k]; else store.swaps[k] = key;
    delete dayLog(cur)[e.uid];
    save(); buildDays();
    const ne = DAYS[cur].ex[pi];
    renderPane(); refreshProgress();
    fillPlayer(pi, 1);
    toast(S.swapped(ne.name)); buzz(10);
  };
  const stepPlayer = dir => { const n = pi + dir; if (n >= 0 && n < DAYS[cur].ex.length) fillPlayer(n, dir); };

  const toggleSet = k => {
    const e = DAYS[cur].ex[pi], log = dayLog(cur);
    const arr = log[e.uid] = (log[e.uid] || []).slice(0, e.sets);
    while (arr.length < e.sets) arr.push(0);
    const was = dayProgress(cur);
    arr[k] = arr[k] ? 0 : 1;
    save(); syncPlayer(); refreshProgress();
    if (!arr[k]) return false;
    buzz(14);
    if (dayProgress(cur) >= 1 && was < 1) { stopRest(); celebrate(); }
    else if (e.rest) startRest(e.rest);
    return true;
  };

  // Gestures inside the player: swipe sideways to change exercise, pull down to close.
  (() => {
    let x0 = 0, y0 = 0, mode = '', t0 = 0, dy = 0;
    const card = $('#pl-card');
    card.addEventListener('touchstart', e => {
      if (e.target.closest('.pl-over.open')) { mode = 'none'; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; mode = ''; t0 = Date.now(); dy = 0;
    }, { passive: true });
    card.addEventListener('touchmove', e => {
      if (mode === 'none') return;
      const dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0;
      if (!mode) mode = Math.abs(dx) > Math.abs(dy) ? 'x' : (dy > 0 ? 'y' : 'none');
      if (mode === 'y' && !matchMedia('(min-width: 900px)').matches) { card.style.transition = 'none'; card.style.transform = 'translateY(' + Math.max(0, dy) + 'px)'; }
    }, { passive: true });
    card.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - x0;
      if (mode === 'x' && Math.abs(dx) > 60) stepPlayer((dx < 0 ? 1 : -1) * (P.lang === 'ar' ? -1 : 1));
      if (mode === 'y') {
        card.style.transition = '';
        if (dy > 130 || (dy > 60 && Date.now() - t0 < 250)) closePlayer(); else card.style.transform = '';
      }
      mode = '';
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
    if (left <= 0) { stopRest(); beep(); buzz([180, 90, 180]); toast(S.restOver); return; }
    $('#island-time').textContent = fmtTime(Math.ceil(left));
    irFg.style.strokeDashoffset = irC * (1 - left / restTotal);
    island.classList.toggle('urgent', left <= 5);
  };
  island.addEventListener('click', e => {
    const b = e.target.closest('[data-rt]'); if (!b) return;
    if (b.dataset.rt === 'skip') { stopRest(); return; }
    restEnd += 15000; restTotal += 15; drawRest();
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
  let lock = null;
  const wakeLock = async () => { try { if ('wakeLock' in navigator && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } } catch (e) {} };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && restEnd) { wakeLock(); drawRest(); } });

  /* ── Toast & confetti ────────────────── */
  let toastT = 0;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400); };

  const celebrate = () => {
    toast(S.complete(DAYS[cur].title));
    buzz([40, 60, 40, 60, 120]);
    if (reduceMotion) return;
    const cv = $('#fx'), ctx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cv.classList.add('on');
    const cs = getComputedStyle(document.body), cols = [cs.getPropertyValue('--a1'), cs.getPropertyValue('--a2'), '#ffc53d'];
    const parts = Array.from({ length: 130 }, () => ({
      x: innerWidth / 2, y: innerHeight * 0.45, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 4,
      r: Math.random() * 5 + 3, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: cols[Math.random() * 3 | 0]
    }));
    const t0 = performance.now();
    const step = t => {
      const k = (t - t0) / 2400;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalAlpha = Math.max(0, 1 - k * k);
      parts.forEach(p => {
        p.vy += 0.42; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2.5, p.r * 2, p.r / 1.25); ctx.restore();
      });
      if (k < 1) requestAnimationFrame(step); else { ctx.clearRect(0, 0, innerWidth, innerHeight); cv.classList.remove('on'); }
    };
    requestAnimationFrame(step);
  };

  /* ── Events ──────────────────────────── */
  $('#brand').addEventListener('click', e => {
    e.stopPropagation();
    const sw = $('#switcher'), open = !sw.classList.contains('open');
    sw.classList.toggle('open', open); $('#brand').setAttribute('aria-expanded', open);
  });
  $('#switcher').addEventListener('click', e => { const b = e.target.closest('[data-profile]'); if (b) switchProfile(b.dataset.profile); });
  document.addEventListener('click', e => { if (!e.target.closest('#switcher')) closeSwitcher(); });

  $('#rail').addEventListener('click', e => { const b = e.target.closest('.pill'); if (b) goDay(+b.dataset.day); });

  $('#pane').addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { openPlayer(+o.dataset.open); return; }
    const nx = e.target.closest('.next-up'); if (nx) { goDay(+nx.dataset.day); return; }
  });

  $('#dock').addEventListener('click', e => {
    if (e.target.closest('#cta')) { const d = DAYS[cur], i = d.ex.findIndex(x => setsDone(cur, x) < x.sets); openPlayer(i < 0 ? 0 : i); }
  });

  player.addEventListener('click', e => {
    if (e.target === player || e.target.closest('[data-close]')) { closePlayer(); return; }
    const s = e.target.closest('[data-set]');
    if (s) { if (toggleSet(+s.dataset.set)) { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); } return; }
    const st = e.target.closest('[data-step]'); if (st) { stepPlayer(+st.dataset.step); return; }
    const sw = e.target.closest('[data-swap]'); if (sw) { setSwap(sw.dataset.swap); return; }
    const wb = e.target.closest('[data-wt],[data-wtset]');
    if (wb) {
      const ex = DAYS[cur].ex[pi];
      setWt(ex, wb.dataset.wtset ? +wb.dataset.wtset : (wtShown(ex) || 0) + (+wb.dataset.wt) * wtStep(ex));
      syncPlayer(); refreshCard(pi); buzz(6);
      const v = $('#wt-val'); v.classList.remove('bump'); void v.offsetWidth; v.classList.add('bump');
      return;
    }
    const pb = e.target.closest('[data-panel]');
    if (pb) {
      if (pb.classList.contains('wt-done')) { const ex = DAYS[cur].ex[pi]; if (wtNow(ex) === undefined && wtLast(ex)) { setWt(ex, wtLast(ex)); syncPlayer(); refreshCard(pi); } }
      const id = 'pl-' + pb.dataset.panel, open = !$('#' + id).classList.contains('open');
      document.querySelectorAll('.pl-over').forEach(o => o.classList.toggle('open', open && o.id === id));
      document.querySelectorAll('[data-panel]').forEach(b => b.classList.toggle('on', open && b === pb));
      return;
    }
    if (e.target.closest('#pl-how')) { $('#pl-how').classList.remove('open'); document.querySelectorAll('[data-panel]').forEach(b => b.classList.remove('on')); }
  });

  addEventListener('keydown', e => {
    const rtl = P.lang === 'ar' ? -1 : 1;
    const dir = e.key === 'ArrowRight' ? rtl : e.key === 'ArrowLeft' ? -rtl : 0;
    if (player.classList.contains('open')) {
      if (e.key === 'Escape') closePlayer();
      if (dir) stepPlayer(dir);
      return;
    }
    if (e.key === 'Escape') closeSwitcher();
    if (dir) { const k = ORDER.indexOf(cur) + dir; if (k >= 0 && k < 7) goDay(ORDER[k]); }
  });

  // Swipe sideways on the main view to change day.
  (() => {
    let x0 = 0, y0 = 0;
    const st = $('#stage');
    st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    st.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        const k = ORDER.indexOf(cur) + (dx < 0 ? 1 : -1) * (P.lang === 'ar' ? -1 : 1);
        if (k >= 0 && k < 7) goDay(ORDER[k]);
      }
    });
  })();

  addEventListener('resize', () => placeGlow(false));

  /* ── Boot ────────────────────────────── */
  applyProfile();
  renderAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => placeGlow(false));
})();
