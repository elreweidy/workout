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
      type: { warmup: 'Warm-up', main: 'Main', bonus: 'Accessory', abs: 'Core', core: 'Core', posture: 'Posture', stretch: 'Stretch' }, opt: 'Optional',
      today: 'Today', block: 'Block', start: 'Start workout', cont: 'Continue', done: 'Workout complete',
      moves: n => n + ' exercises', mins: n => '~' + n + ' min', week: (a, b) => a + '/' + b,
      sets: 'sets', reps: 'reps', rest: 'rest', how: 'How to', back: 'Back', next: 'Next', finish: 'Finish',
      set: 'Set', restLbl: 'Rest', skip: 'Skip', restOver: 'Rest over — next set',
      complete: t => t + ' done. Strong work.',
      restTitle: 'Rest', restSub: 'Muscle is built between sessions. Sleep, eat, walk.', upNext: 'Up next',
      breatheIn: 'Breathe in', breatheOut: 'Breathe out', note: '',
      video: 'Shorts', swap: 'Swap', swapTitle: 'Swap for an easier fit', original: 'Back to original',
      swapped: n => 'Swapped to ' + n, noSwap: 'No other options for this one',
      kg: 'kg', weight: 'Weight', lastTime: w => 'Last time ' + w + ' kg', firstTime: 'First time — start light',
      tryUp: w => 'Try ' + w + ' kg', perHand: 'per hand', bar: 'total on the bar', saveW: 'Done',
      soundOn: 'Sound on', soundOff: 'Sound off',
      saveFail: 'Could not save on this device — check storage space', progress: 'Progress', streak: 'Day streak', workouts: 'Workouts done', setsWeek: 'Sets this week',
      weeks: 'Last 10 weeks', lifts: 'Your weights', noLifts: 'Tap the kg tile during an exercise to start tracking your weights.',
      lgDone: 'Done', lgPart: 'Started', lgRest: 'Rest', since: (d, w) => (d > 0 ? '+' : '') + d + ' kg in ' + w + (w === 1 ? ' week' : ' weeks'),
      timer: 'Timer', ready: 'Get ready', holdLbl: 'Hold', stop: 'Stop', mon: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    },
    ar: {
      dayShort: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
      dayLong: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
      type: { warmup: 'إحماء', main: 'أساسي', bonus: 'إضافي', core: 'ثبات', posture: 'قوام', stretch: 'إطالة' }, opt: 'اختياري',
      stage: n => 'المرحلة ' + n, stDay: n => 'يوم ' + n, saveFail: 'تعذّر الحفظ على الجهاز — تأكدي من مساحة التخزين', stagePick: 'اختاري المرحلة', stageSet: n => 'تم التغيير إلى المرحلة ' + n + ' — التمارين اتعدّلت', optHint: 'التمارين الاختيارية لا تدخل في نسبة الإنجاز',
      today: 'اليوم', block: '', start: 'ابدئي التمرين', cont: 'كمّلي التمرين', done: 'خلصتِ تمرين اليوم',
      moves: n => n + ' تمارين', mins: n => 'حوالي ' + n + ' دقيقة', week: (a, b) => a + '/' + b,
      sets: 'مجموعات', reps: 'العدد', rest: 'راحة', how: 'الطريقة', back: 'رجوع', next: 'التالي', finish: 'انتهيت',
      set: 'مجموعة', restLbl: 'راحة', skip: 'تخطّي', restOver: 'انتهت الراحة — يلا المجموعة الجاية',
      complete: () => 'برافو عليكِ! خلصتِ تمرين النهارده 🌸',
      restTitle: 'راحة', restSub: 'يوم هادئ — مشي خفيف ٢٠–٣٠ دقيقة واشربي ماء كثير.', upNext: 'التمرين الجاي',
      breatheIn: 'شهيق', breatheOut: 'زفير',
      note: 'خففي أو توقفي فوراً لو حسيتِ بدوخة أو ألم أو ضيق نفس، واشربي ماء كثير.',
      video: 'فيديو', swap: 'استبدال', swapTitle: 'اختاري تمرين بديل', original: 'رجوع للتمرين الأصلي',
      swapped: n => 'تم الاستبدال: ' + n, noSwap: 'لا يوجد بديل لهذا التمرين',
      soundOn: 'الصوت شغّال', soundOff: 'الصوت مقفول',
      progress: 'تقدّمكِ', streak: 'أيام متتالية', workouts: 'تمارين مكتملة', setsWeek: 'مجموعات هذا الأسبوع',
      weeks: 'آخر ١٠ أسابيع', lifts: '', noLifts: '',
      lgDone: 'مكتمل', lgPart: 'بدأتِ', lgRest: 'راحة', since: () => '',
      timer: 'مؤقّت', ready: 'استعدّي', holdLbl: 'اثبتي', stop: 'إيقاف', mon: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']
    }
  };

  /* ── Programs ────────────────────────── */
  const ORDER = [6, 0, 1, 2, 3, 4, 5];               // week starts Saturday

  // Raw day plans: slots hold the original exercise; swaps are applied when days are built.
  const slotsOf = (d, pre) => (d.rows || []).map(([key, type, sets, reps, rest, opt], i) => ({ uid: d.id + (pre || '') + '_' + i, key, type, sets, reps, rest, opt: !!opt }));
  const olympusPlan = PROGRAM.map(d => {
    const m = /^(\w+)\s*([AB])?\s*(?:—\s*(.+))?$/.exec(d.focus) || [];
    const kind = (m[1] || 'rest').toLowerCase();
    return { id: d.id, kind, title: kind[0].toUpperCase() + kind.slice(1), variant: m[2] || '', sub: m[3] ? m[3][0] + m[3].slice(1).toLowerCase() : '', slots: slotsOf(d) };
  });
  const gentlePlan = st => gentleDays(st).map(d => ({ id: d.id, kind: d.kind, title: d.title || '', variant: '', sub: d.sub || '', slots: slotsOf(d, '_s' + st) }));

  const PROFILES = {
    olympus: { id: 'olympus', lang: 'en', brand: 'OLYMPUS', label: 'Olympus', desc: 'Push · Pull · Legs', plan: olympusPlan, lib: LIB, fams: FAMILIES },
    gentle:  { id: 'gentle',  lang: 'ar', brand: 'سكينة',   label: 'سكينة',   desc: 'تمارين منزلية هادئة', get plan() { return gentlePlan(stageNow()); }, staged: true, lib: GENTLE_LIB, fams: GENTLE_FAMILIES, hijab: true }
  };

  /* ── Storage ─────────────────────────── */
  const KEY = 'olympus_v3';
  let store = { log: {}, swaps: {}, wt: {}, sound: true, profile: 'olympus' };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.log) store = Object.assign(store, s, { swaps: s.swaps || {}, wt: s.wt || {} });
    else { const old = JSON.parse(localStorage.getItem('olympus_v2')); if (old && old.log) for (const k in old.log) store.log['olympus|' + k] = old.log[k]; }
  } catch (e) {}
  store.done = store.done || {};
  let saveWarned = false;
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(store)); return true; }
    catch (e) { if (!saveWarned) { saveWarned = true; setTimeout(() => toast(S.saveFail), 0); } return false; }
  };
  // Ask the browser not to evict our data when space runs low.
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(v => { if (!v) navigator.storage.persist(); }); } catch (e) {}
  addEventListener('pagehide', save);

  /* ── Stages: follow the calendar from a start date ── */
  const parseYmd = v => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  const addMonths = (d, k) => {
    const y = d.getFullYear(), m = d.getMonth() + k, last = new Date(y, m + 1, 0).getDate();
    return new Date(y, m, Math.min(d.getDate(), last));
  };
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  // {stage, day}: whole months since the start date pick the stage; day counts inside it.
  const stageInfo = () => {
    const a = parseYmd(store.gs);
    if (!a) return { stage: Math.min(9, Math.max(1, +store.stage || 1)), day: 0, start: null };
    const t = today0();
    let m = (t.getFullYear() - a.getFullYear()) * 12 + t.getMonth() - a.getMonth();
    if (addMonths(a, m) > t) m--;
    m = Math.max(0, m);
    const start = addMonths(a, m), day = Math.round((t - start) / 864e5) + 1;
    return m >= 9 ? { stage: 9, day: 0, start } : { stage: m + 1, day, start };
  };
  const stageNow = () => stageInfo().stage;
  // Set today as day D of stage N (D defaults to keeping the current day count).
  const setStageStart = (n, dday) => {
    const t = today0(), inf = stageInfo();
    const d = dday || (inf.start && inf.day ? inf.day : 1);
    const st = new Date(t); st.setDate(st.getDate() - (d - 1));
    store.gs = ymd(addMonths(st, -(n - 1))); store.stage = n;
  };

  // ?p=gentle (or ?p=olympus) picks a profile from a shared link.
  const qp = new URLSearchParams(location.search).get('p');
  const qat = /^(\d)-(\d{1,2})$/.exec(new URLSearchParams(location.search).get('at') || '');
  if (qat && +qat[1] >= 1 && +qat[1] <= 9 && +qat[2] >= 1 && +qat[2] <= 31) { setStageStart(+qat[1], +qat[2]); save(); }
  if (qp && PROFILES[qp]) { store.profile = qp; save(); }
  if (qp || qat) history.replaceState(null, '', location.pathname);

  let P = PROFILES[store.profile] || PROFILES.olympus;
  let S = STR[P.lang];
  let DAYS = {};

  const now = new Date();
  const weekStart = (() => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ORDER.indexOf(d.getDay())); return d; })();
  const dateOf = id => { const d = new Date(weekStart); d.setDate(d.getDate() + ORDER.indexOf(id)); return d; };
  const wk = ymd(weekStart);

  const num = v => P.lang === 'ar' ? String(v).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]) : String(v);
  const fmtTime = s => num(Math.floor(s / 60) + ':' + pad2(Math.max(0, Math.floor(s % 60))));

  const dayLog = id => { const k = P.id + '|' + wk + '|' + id; return (store.log[k] = store.log[k] || {}); };
  const setsDone = (id, ex) => (dayLog(id)[ex.uid] || []).filter(Boolean).length;
  const dayProgress = id => {
    const d = DAYS[id]; if (!d || !d.ex.length) return 0;
    let done = 0, total = 0;
    d.ex.forEach(e => { if (e.opt) return; total += e.sets; done += Math.min(e.sets, setsDone(id, e)); });
    return total ? done / total : 0;
  };

  const weekKey = n => { const d = new Date(weekStart); d.setDate(d.getDate() - 7 * n); return ymd(d); };
  const dayDate = (wkey, id) => { const d = parseYmd(wkey); d.setDate(d.getDate() + ORDER.indexOf(id)); return ymd(d); };
  const progressAt = (wkey, id) => {
    const sn = store.done[P.id + '|' + dayDate(wkey, id)];
    if (sn) return sn[1] ? Math.min(1, sn[0] / sn[1]) : 0;
    const d = DAYS[id]; if (!d || !d.ex.length) return 0;
    const log = store.log[P.id + '|' + wkey + '|' + id] || {};
    let done = 0, total = 0;
    d.ex.forEach(e => { if (e.opt) return; total += e.sets; done += Math.min(e.sets, (log[e.uid] || []).filter(Boolean).length); });
    return total ? done / total : 0;
  };

  // Record how much of a day was done, by date, the moment a set is ticked.
  const snap = id => {
    const d = DAYS[id]; if (!d || !d.ex.length) return;
    let done = 0, total = 0, any = 0;
    d.ex.forEach(e => { const n = setsDone(id, e); any += n; if (e.opt) return; total += e.sets; done += Math.min(e.sets, n); });
    const k = P.id + '|' + ymd(dateOf(id));
    if (any) store.done[k] = [done, total]; else delete store.done[k];
  };

  // One-time: turn existing logs into dated snapshots so the calendar keeps them.
  if (!store.mig2) {
    const OLD = { 6: 12, 1: 12, 3: 11, 5: 10 };
    Object.keys(store.log).forEach(k => {
      const [prof, wkey, sid] = k.split('|'), id = +sid, log = store.log[k] || {};
      if (!parseYmd(wkey)) return;
      const dk = prof + '|' + dayDate(wkey, id);
      if (store.done[dk]) return;
      let done = 0, total = 0, any = 0;
      if (prof === 'olympus') {
        const d = olympusPlan.find(x => x.id === id); if (!d) return;
        d.slots.forEach(sl => { const n = (log[sl.uid] || []).filter(Boolean).length; any += n; total += sl.sets; done += Math.min(sl.sets, n); });
      } else {
        Object.keys(log).forEach(u => {
          const n = (log[u] || []).filter(Boolean).length; if (!n) return; any += n;
          const m = /_s(\d)_(\d+)$/.exec(u);
          if (m) { const row = ((gentleDays(+m[1]).find(x => x.id === id) || {}).rows || [])[+m[2]]; if (row && !row[5]) done += Math.min(row[2], n); }
          else done += n;
        });
        const stg = Object.keys(log).map(u => /_s(\d)_/.exec(u)).find(Boolean);
        if (stg) { const d = gentleDays(+stg[1]).find(x => x.id === id); total = d && d.rows ? d.rows.filter(r => !r[5]).reduce((t, r) => t + r[2], 0) : 0; }
        else total = OLD[id] || 0;
        done = Math.min(done, total);
      }
      if (any && total) store.done[dk] = [done, total];
    });
    store.mig2 = 1; save();
  }

  let cur = now.getDay();
  let pi = -1;            // exercise index open in the player

  /* ── Exercises & swaps ───────────────── */
  const famOf = key => P.fams.find(f => f.keys.includes(key)) || null;
  const swapKey = slot => { const k = store.swaps[P.id + '|' + slot.uid]; return k && P.lib[k] && (!P.staged || gentleAllowed(stageNow()).has(k)) ? k : slot.key; };
  const makeEx = slot => {
    const key = swapKey(slot), L = P.lib[key], fam = famOf(slot.key);
    const rx = key === slot.key ? [slot.sets, slot.reps, slot.rest] : (L.rx || (fam && fam.rx) || [slot.sets, slot.reps, slot.rest]);
    return {
      uid: slot.uid, key, orig: slot.key, fam, fig: L.fig || key, name: L.name, en: L.en || L.name, t: L.tEn || L.t || '',
      steps: L.steps, cue: L.cue, type: slot.type, opt: slot.opt, sets: +rx[0] || 1, reps: rx[1], rest: +rx[2] || 0
    };
  };
  const buildDays = () => { DAYS = {}; P.plan.forEach(d => { DAYS[d.id] = Object.assign({}, d, { ex: d.slots.map(makeEx) }); }); };

  // Up to 3 replacements: same group, easiest first, skipping what's already in today's session.
  const swapOptions = e => {
    if (!e.fam) return [];
    const taken = new Set(DAYS[cur].ex.map(x => x.key));
    const ok = P.staged ? gentleAllowed(stageNow()) : null;
    return e.fam.keys.filter(k => k !== e.orig && !taken.has(k) && P.lib[k] && (!ok || ok.has(k))).slice(0, 3);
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
    paintBg();
    $('#brand-name').textContent = P.brand;
    $('#island-lbl').textContent = S.restLbl;
    $('#ib-skip').textContent = S.skip;
    $('#switcher').innerHTML = Object.values(PROFILES).map(p =>
      '<button role="menuitem" class="sw' + (p.id === P.id ? ' on' : '') + '" data-profile="' + p.id + '" lang="' + p.lang + '" dir="' + (p.lang === 'ar' ? 'rtl' : 'ltr') + '">' +
      '<b>' + esc(p.label) + '</b><span>' + esc(p.desc) + '</span></button>').join('');
  };

  /* ── Background: slow floating shapes in the day's colours ── */
  const SHAPES = {
    circle: '<circle cx="12" cy="12" r="9"/>',
    ring: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="3.5"/>',
    plus: '<path d="M12 4v16M4 12h16" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',
    tri: '<path d="M12 4.5l8 14h-16z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>',
    squircle: '<rect x="4" y="4" width="16" height="16" rx="5"/>',
    spark: '<path d="M12 2.5l2.4 7.1 7.1 2.4-7.1 2.4-2.4 7.1-2.4-7.1L2.5 12l7.1-2.4z"/>',
    petal: '<path d="M12 2.5c4.5 4.5 4.5 14.5 0 19-4.5-4.5-4.5-14.5 0-19z"/>',
    heart: '<path d="M12 20.5s-8-4.9-8-10.6A4.5 4.5 0 0 1 12 7.2a4.5 4.5 0 0 1 8 2.7c0 5.7-8 10.6-8 10.6z"/>'
  };
  const paintBg = () => {
    const kinds = P.id === 'gentle' ? ['petal', 'heart', 'circle', 'spark', 'petal', 'ring'] : ['circle', 'ring', 'plus', 'tri', 'squircle', 'spark'];
    const n = innerWidth < 640 ? 12 : 20, rnd = (a, b) => a + Math.random() * (b - a);
    let h = '<i class="blob b1"></i><i class="blob b2"></i>';
    for (let i = 0; i < n; i++) {
      const dur = rnd(24, 48);
      h += '<span class="fl' + (i % 3 === 1 ? ' a2' : '') + '" style="left:' + rnd(-2, 96).toFixed(1) + '%;--s:' + Math.round(rnd(12, 34)) + 'px;--d:' + dur.toFixed(1) + 's;--dl:-' + rnd(0, dur).toFixed(1) +
        's;--r:' + Math.round(rnd(0, 360)) + 'deg;--sw:' + Math.round(rnd(8, 34)) + 'px;--o:' + rnd(0.13, 0.26).toFixed(2) + '"><svg viewBox="0 0 24 24" fill="currentColor">' + SHAPES[kinds[i % kinds.length]] + '</svg></span>';
    }
    $('.bg').innerHTML = h;
  };

  const switchProfile = id => {
    closeSwitcher();
    if (id === store.profile) return;
    store.profile = id; save();
    stopRest(); Sfx.swap();
    document.body.classList.add('swapping');
    setTimeout(() => {
      applyProfile(); paintSound(); renderAll();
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

  const stageChip = () => P.staged ? ' <button class="stage-chip" data-stage aria-haspopup="true">' + S.stage(num(stageNow())) + (stageInfo().day ? ' · ' + S.stDay(num(stageInfo().day)) : '') + '<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></button>' : '';
  const stagePicker = () => {
    let pk = $('#stage-pick');
    if (pk) { pk.remove(); return; }
    pk = document.createElement('div'); pk.id = 'stage-pick'; pk.className = 'stage-pick'; pk.setAttribute('role', 'dialog');
    pk.innerHTML = '<p>' + S.stagePick + '</p><div class="sp-grid">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n =>
      '<button data-st="' + n + '"' + (n === stageNow() ? ' class="on"' : '') + '>' + num(n) + '</button>').join('') + '</div><small>' + S.optHint + '</small>';
    pk.addEventListener('click', ev => { const b = ev.target.closest('[data-st]'); if (b) setStage(+b.dataset.st); });
    document.body.append(pk); Sfx.open();
  };
  const setStage = n => {
    const pk = $('#stage-pick'); if (pk) pk.remove();
    if (n === stageNow()) return;
    setStageStart(n); save(); Sfx.swap(); buzz(10);
    buildDays(); renderAll(); toast(S.stageSet(num(n)));
  };
  const paneHTML = id => {
    const d = DAYS[id];
    const when = id === now.getDay() ? S.today : S.dayLong[id];
    if (!d.ex.length) {
      const nx = nextTraining(id);
      return '<section class="hero rest">' +
        '<div class="kicker">' + when + stageChip() + '</div>' +
        '<h1 class="title"><span>' + S.restTitle + '</span></h1>' +
        '<p class="sub">' + S.restSub + '</p>' +
        '<div class="breath" aria-hidden="true"><i></i><i></i><i></i><span class="b-in">' + S.breatheIn + '</span><span class="b-out">' + S.breatheOut + '</span></div>' +
        (nx ? '<button class="next-up" data-day="' + nx.id + '"><span>' + S.upNext + ' · ' + S.dayLong[nx.id] + '</span><b>' + esc(nx.title + (nx.variant ? ' ' + nx.variant : '') + (nx.sub ? ' — ' + nx.sub : '')) + '</b></button>' : '') +
      '</section>';
    }
    const p = dayProgress(id), r = 46, c = 2 * Math.PI * r;
    return '<section class="hero">' +
      '<div class="hero-main">' +
        '<div class="kicker">' + when + (d.variant ? ' · ' + S.block + ' ' + d.variant : '') + stageChip() + '</div>' +
        '<h1 class="title"><span>' + esc(d.title) + '</span></h1>' +
        '<p class="sub">' + esc(d.sub) + '</p>' +
        '<p class="meta">' + num(S.moves(d.ex.length)) + ' · ' + num(S.mins(estMinutes(d))) + '</p>' +
      '</div>' +
      '<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--a1)"/><stop offset="1" stop-color="var(--a2)"/></linearGradient></defs>' +
        '<circle cx="50" cy="50" r="' + r + '" class="ring-bg"/><circle cx="50" cy="50" r="' + r + '" class="ring-fg" id="ring-fg" style="stroke-dasharray:' + c + ';stroke-dashoffset:' + c * (1 - p) + '"/></svg>' +
        '<div class="ring-txt"><b id="ring-pct">' + num(Math.round(p * 100)) + '</b><span>%</span></div></div>' +
      (P.staged ? '<p class="note">' + esc(GENTLE_NOTES[GENTLE_STAGE[stageNow()].tier]) + '</p>' : S.note ? '<p class="note">' + S.note + '</p>' : '') +
    '</section>' +
    '<ol class="list">' + d.ex.map((e, i) => {
      const n = setsDone(id, e);
      return '<li class="card' + (n >= e.sets ? ' full' : '') + (e.opt ? ' optional' : '') + '" style="--i:' + i + '" data-i="' + i + '">' +
        '<button class="card-hit" data-open="' + i + '" aria-label="' + esc(e.name) + '"></button>' +
        '<div class="thumb">' + fig(e) + '</div>' +
        '<div class="card-body">' +
          '<h3>' + esc(e.name) + (e.opt ? ' <em class="opt-badge">' + S.opt + '</em>' : '') + '</h3>' +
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
    // The timer is a fallback: animations may never finish in a background tab.
    let swapped = false;
    const fin = () => { if (swapped) return; swapped = true; put(); pane.animate([{ opacity: 0, transform: 'translateX(' + (out * 32) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.25,1)' }); };
    pane.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-out * 24) + 'px)' }], { duration: 130, easing: 'ease-in' }).onfinish = fin;
    setTimeout(fin, 220);
  };

  const renderAll = () => { renderHeader(); renderRail(); renderPane(); };

  const goDay = id => {
    if (id === cur) return;
    const dir = ORDER.indexOf(id) > ORDER.indexOf(cur) ? 1 : -1;
    cur = id;
    document.querySelectorAll('#rail .pill').forEach(b => { const on = +b.dataset.day === id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    placeGlow(true);
    renderPane(dir);
    buzz(6); Sfx.day();
  };

  /* ── Player ──────────────────────────── */
  const player = $('#player'), plBody = $('#pl-body');

  const playerHTML = i => {
    const d = DAYS[cur], e = d.ex[i];
    const [prim, sec] = (e.t || '').split('|').map(s => s.trim());
    const last = i === d.ex.length - 1;
    const opts = swapOptions(e), swapped = e.key !== e.orig, W = weighted(e), H = holdSecs(e.reps);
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
        (H ? '<div class="pl-over pl-hold" id="pl-hold"><div class="hold-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="hr-bg"/><circle cx="60" cy="60" r="54" class="hr-fg" id="hold-fg"/></svg>' +
          '<div class="hold-txt"><span id="hold-lbl">' + S.ready + '</span><b id="hold-time">' + num(3) + '</b></div></div>' +
          '<button class="hold-stop" data-hold-stop>' + S.stop + '</button></div>' : '') +
        (W ? '<div class="pl-over pl-wt" id="pl-wt"><h3>' + S.weight + ' <span>· ' + (perHand(e) ? S.perHand : S.bar) + '</span></h3>' +
          '<div class="wt-row"><button class="wt-b" data-wt="-1" aria-label="−">−</button>' +
          '<div class="wt-val"><b id="wt-val">' + fmtW(wtShown(e) || 0) + '</b><span>' + S.kg + '</span></div>' +
          '<button class="wt-b" data-wt="1" aria-label="+">+</button></div>' +
          '<p class="wt-hint" id="wt-hint"></p>' +
          '<button class="wt-done" data-panel="wt">' + S.saveW + '</button></div>' : '') +
      '</div>' +
      '<div class="pl-panel">' +
        '<div class="pl-meta"><span><span class="tag">' + (S.type[e.type] || '') + '</span>' + (e.opt ? '<span class="tag tag-opt">' + S.opt + '</span>' : '') + '</span><span class="pl-count">' + num(pad2(i + 1)) + ' / ' + num(pad2(d.ex.length)) + '</span></div>' +
        '<h2 id="pl-name">' + esc(e.name) + '</h2>' +
        '<p class="pl-target">' + esc(prim || '') + (sec ? ' <span>· ' + esc(sec) + '</span>' : '') + '</p>' +
        '<div class="pl-spec' + (W ? ' has-w' : '') + '"><div><b>' + num(e.sets) + '</b><span>' + S.sets + '</span></div>' +
          (H ? '<button class="w-tile t-tile" data-hold><b>' + esc(num(e.reps)) + '</b><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>' + S.timer + '</span></button>' : '<div><b>' + esc(num(e.reps)) + '</b><span>' + S.reps + '</span></div>') + '<div><b>' + (e.rest ? fmtTime(e.rest) : '—') + '</b><span>' + S.rest + '</span></div>' +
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
    cancelHold();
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
    buzz(8); Sfx.open();
  };
  const closePlayer = () => {
    if (!player.classList.contains('open')) return;
    cancelHold(); Sfx.close();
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
    buildDays(); snap(cur); save();
    const ne = DAYS[cur].ex[pi];
    renderPane(); refreshProgress();
    fillPlayer(pi, 1);
    toast(S.swapped(ne.name)); buzz(10); Sfx.swap();
  };
  const stepPlayer = dir => { const n = pi + dir; if (n >= 0 && n < DAYS[cur].ex.length) { Sfx.tap(); fillPlayer(n, dir); } };

  /* ── Hold timer (timed moves: planks, wall sits, warm-ups) ── */
  const holdSecs = reps => {
    const r = String(reps).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
    let m = /(\d+)(?:\s*[-–]\s*(\d+))?\s*(?:s\b|s\/|sec|ثانية|ثوان)/.exec(r);
    if (m) return +(m[2] || m[1]);
    m = /(\d+)\s*(?:min|دقائق|دقيقة)/.exec(r);
    return m ? +m[1] * 60 : 0;
  };
  let holdT = 0;
  const cancelHold = () => {
    if (!holdT) return;
    clearInterval(holdT); holdT = 0;
    const h = $('#pl-hold'); if (h) h.classList.remove('open');
  };
  const startHold = () => {
    const e = DAYS[cur].ex[pi], secs = holdSecs(e.reps); if (!secs) return;
    cancelHold(); stopRest(); workoutAwake = true; wakeLock();
    document.querySelectorAll('.pl-over').forEach(o => o.classList.toggle('open', o.id === 'pl-hold'));
    document.querySelectorAll('[data-panel]').forEach(b => b.classList.remove('on'));
    const lbl = $('#hold-lbl'), tm = $('#hold-time'), fg = $('#hold-fg'), C = 2 * Math.PI * 54, ring = $('#pl-hold');
    fg.style.strokeDasharray = C; fg.style.strokeDashoffset = 0;
    const t0 = Date.now(); let lastReady = -1, lastSec = -1, going = false;
    const step = () => {
      const el = (Date.now() - t0) / 1000;
      if (el < 3) {
        const n = 3 - Math.floor(el);
        if (n !== lastReady) { lastReady = n; Sfx.count(false); lbl.textContent = S.ready; tm.textContent = num(n); ring.classList.remove('going'); }
        return;
      }
      if (!going) { going = true; Sfx.count(true); buzz(40); lbl.textContent = S.holdLbl; ring.classList.add('going'); }
      const left = secs - (el - 3);
      if (left <= 0) {
        cancelHold();
        const arr = dayLog(cur)[e.uid] || [], k = Array.from({ length: e.sets }, (_, i) => i).find(i => !arr[i]);
        if (k !== undefined) { toggleSet(k); const b = document.querySelector('#pl-sets [data-set="' + k + '"]'); if (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }
        else Sfx.rest();
        buzz([120, 60, 120]);
        return;
      }
      const n = Math.ceil(left);
      if (n !== lastSec) { if (n <= 3 && lastSec > 0) Sfx.tick(); lastSec = n; tm.textContent = n >= 60 ? fmtTime(n) : num(n); }
      fg.style.strokeDashoffset = C * (1 - left / secs);
    };
    holdT = setInterval(step, 100); step();
  };

  const toggleSet = k => {
    const e = DAYS[cur].ex[pi], log = dayLog(cur);
    const arr = log[e.uid] = (log[e.uid] || []).slice(0, e.sets);
    while (arr.length < e.sets) arr.push(0);
    const was = dayProgress(cur);
    arr[k] = arr[k] ? 0 : 1;
    snap(cur); save(); syncPlayer(); refreshProgress();
    if (!arr[k]) { Sfx.unset(); return false; }
    buzz(14);
    if (dayProgress(cur) >= 1 && was < 1) { stopRest(); celebrate(); Sfx.done(); }
    else { Sfx.set(arr.filter(Boolean).length - 1); if (e.rest) startRest(e.rest); }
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
  let restEnd = 0, restTotal = 0, restTick = 0, restSec = 0;
  const startRest = sec => {
    restTotal = sec; restEnd = Date.now() + sec * 1000;
    island.classList.add('show');
    clearInterval(restTick); restTick = setInterval(drawRest, 250); drawRest();
    workoutAwake = true; wakeLock();
  };
  const stopRest = () => { clearInterval(restTick); restEnd = 0; island.classList.remove('show', 'urgent'); };
  const drawRest = () => {
    const left = (restEnd - Date.now()) / 1000;
    if (left <= 0) { stopRest(); Sfx.rest(); buzz([180, 90, 180]); toast(S.restOver); return; }
    const sec = Math.ceil(left);
    if (sec !== restSec) { if (sec <= 3 && restSec > 0) Sfx.tick(); restSec = sec; }
    $('#island-time').textContent = fmtTime(sec);
    irFg.style.strokeDashoffset = irC * (1 - left / restTotal);
    island.classList.toggle('urgent', left <= 5);
  };
  island.addEventListener('click', e => {
    const b = e.target.closest('[data-rt]'); if (!b) return;
    Sfx.tap();
    if (b.dataset.rt === 'skip') { stopRest(); return; }
    restEnd += 15000; restTotal += 15; drawRest();
  });

  // Screen stays on during a workout (from the first rest/hold timer) and whenever the Quran is playing.
  let lock = null, workoutAwake = false, quranAwake = false;
  const wakeLock = async () => { try { if ('wakeLock' in navigator && !lock && document.visibilityState === 'visible') { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } } catch (e) {} };
  const relaxLock = () => { if (lock && !workoutAwake && !quranAwake) { const l = lock; lock = null; l.release().catch(() => {}); } };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') { save(); return; }
    if (ymd(new Date()) !== ymd(now) && !(qa && !qa.paused)) { location.reload(); return; }
    if (restEnd || quranAwake) wakeLock();
    if (restEnd) drawRest();
  });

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

  /* ── Progress sheet ──────────────────── */
  const sheet = $('#stats');
  // Completed training days in a row, counting back from today (rest days don't break it).
  const streakNow = () => {
    let n = 0;
    for (let k = 0; k < 400; k++) {
      const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - k);
      const id = d.getDay(); if (!DAYS[id].ex.length) continue;
      const ws = new Date(d); ws.setDate(ws.getDate() - ORDER.indexOf(id));
      if (progressAt(ymd(ws), id) >= 1) n++; else if (k > 0) break;
    }
    return n;
  };
  const spark = vals => {
    if (vals.length < 2) return '<svg class="spark" viewBox="0 0 84 30" aria-hidden="true"><circle cx="78" cy="15" r="3.5"/></svg>';
    const lo = Math.min(...vals), hi = Math.max(...vals), sp = hi - lo || 1;
    const pts = vals.map((v, i) => [4 + i * 74 / (vals.length - 1), 25 - (v - lo) / sp * 20]);
    const L = pts[pts.length - 1];
    return '<svg class="spark" viewBox="0 0 84 30" aria-hidden="true"><polyline points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '"/>' +
      '<circle cx="' + L[0].toFixed(1) + '" cy="' + L[1].toFixed(1) + '" r="3.5"/></svg>';
  };
  const statsHTML = () => {
    const train = ORDER.filter(id => DAYS[id].ex.length);
    let total = 0, setsW = 0;
    for (let w = 0; w < 10; w++) train.forEach(id => { if (progressAt(weekKey(w), id) >= 1) total++; });
    train.forEach(id => DAYS[id].ex.forEach(e => { setsW += Math.min(e.sets, setsDone(id, e)); }));
    const icon = {
      fire: '<path d="M12 3c.5 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-3-1-5.5.5-8.5z"/>',
      check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
      bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'
    };
    const tiles = [[streakNow(), S.streak, 'fire'], [total, S.workouts, 'check'], [setsW, S.setsWeek, 'bolt']];
    const today = ymd(now);
    const grid = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((w, row) => {
      const ws = new Date(weekStart); ws.setDate(ws.getDate() - 7 * w);
      return '<div class="hm-row"><span class="hm-wk">' + num(ws.getDate()) + ' ' + S.mon[ws.getMonth()] + '</span>' + ORDER.map((id, c) => {
        const d = new Date(ws); d.setDate(d.getDate() + c);
        const isToday = ymd(d) === today, fut = d > now && !isToday, rest = !DAYS[id].ex.length;
        const p = rest || fut ? 0 : progressAt(ymd(ws), id);
        return '<i class="hm' + (rest ? ' r' : fut ? ' f' : p >= 1 ? ' full' : p > 0 ? ' part' : '') + (isToday ? ' now' : '') + '" style="--d:' + (row * 7 + c) * 9 + 'ms"></i>';
      }).join('') + '</div>';
    }).join('');
    let lifts = '';
    if (P.id === 'olympus') {
      const rows = Object.keys(store.wt).filter(k => k.startsWith(P.id + '|') && P.lib[k.split('|')[1]]).map(k => {
        const key = k.split('|')[1], h = store.wt[k], wks = Object.keys(h).sort();
        if (!wks.length) return null;
        const vals = wks.map(x => h[x]);
        return { name: P.lib[key].name, vals, first: vals[0], last: vals[vals.length - 1], when: wks[wks.length - 1],
          span: Math.round((new Date(wks[wks.length - 1]) - new Date(wks[0])) / 6048e5) };
      }).filter(Boolean).sort((a, b) => b.when.localeCompare(a.when) || a.name.localeCompare(b.name));
      lifts = '<h3 class="st-h">' + S.lifts + '</h3>' + (rows.length ? '<ul class="lifts">' + rows.map((r, i) =>
        '<li style="--i:' + i + '"><div class="lf-t"><b>' + esc(r.name) + '</b><span>' + (r.span && r.last !== r.first ? S.since(+(r.last - r.first).toFixed(2), r.span) : '&nbsp;') + '</span></div>' +
        spark(r.vals.slice(-8)) + '<div class="lf-w"><b>' + fmtW(r.last) + '</b><span>' + S.kg + '</span></div></li>').join('') + '</ul>'
        : '<p class="st-empty">' + S.noLifts + '</p>');
    }
    return '<div class="st-tiles">' + tiles.map((t, i) => '<div class="st-tile" style="--i:' + i + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + icon[t[2]] + '</svg><b data-count="' + t[0] + '">' + num(0) + '</b><span>' + t[1] + '</span></div>').join('') + '</div>' +
      '<h3 class="st-h">' + S.weeks + '</h3>' +
      '<div class="hm-wrap"><div class="hm-row hm-head"><span class="hm-wk"></span>' + ORDER.map(id => '<span>' + S.dayShort[id] + '</span>').join('') + '</div>' + grid + '</div>' +
      '<div class="hm-legend"><span><i class="hm full"></i>' + S.lgDone + '</span><span><i class="hm part"></i>' + S.lgPart + '</span><span><i class="hm r"></i>' + S.lgRest + '</span></div>' + lifts;
  };
  const openStats = () => {
    closeSwitcher();
    $('#st-title').textContent = S.progress;
    $('#st-body').innerHTML = statsHTML();
    $('#st-body').scrollTop = 0;
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); document.body.classList.add('playing');
    Sfx.open(); buzz(8);
    const t0 = performance.now(), els = [...sheet.querySelectorAll('[data-count]')];
    const run = t => {
      const k = Math.max(0, Math.min(1, (t - t0) / 800)), e = 1 - Math.pow(1 - k, 3);
      els.forEach(el => { el.textContent = num(Math.round(+el.dataset.count * e)); });
      if (k < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  };
  const closeStats = () => {
    if (!sheet.classList.contains('open')) return;
    sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true');
    if (!player.classList.contains('open')) document.body.classList.remove('playing');
    Sfx.close();
  };
  $('#stats-btn').addEventListener('click', e => { e.stopPropagation(); openStats(); });
  sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-sclose]')) closeStats(); });

  /* ── Sound toggle ────────────────────── */
  const paintSound = () => {
    const b = $('#snd'); b.classList.toggle('off', !store.sound);
    b.setAttribute('aria-pressed', String(!!store.sound)); b.setAttribute('aria-label', store.sound ? S.soundOn : S.soundOff);
  };
  if (store.sound === false) Sfx.setOn(false, true);
  $('#snd').addEventListener('click', e => {
    e.stopPropagation();
    store.sound = !store.sound; save(); Sfx.setOn(store.sound); paintSound();
    toast(store.sound ? S.soundOn : S.soundOff); buzz(6);
  });

  /* ── Quran player ────────────────────── */
  // While a recitation plays, every app sound is silenced (vibration and on-screen cues stay),
  // so nothing ever plays over the Quran.
  const qa = new Audio(); qa.preload = 'none';
  const Q = store.quran = Object.assign({ r: 'minshawi', s: 1, t: 0, used: false, loop: false, rate: 1 }, store.quran || {});
  let qAB = null, qDrag = false;          // passage loop {a, b} in seconds; slider being dragged
  const RATES = [1, 1.25, 1.5, 0.75];
  const qSheet = $('#quran');
  const qRec = () => RECITERS.find(r => r.id === Q.r) || RECITERS[0];
  const qHas = (r, s) => !r.files || !!r.files[s];
  const qUrl = (r, s) => r.cdn ? r.cdn + String(s).padStart(3, '0') + '.mp3' : 'https://archive.org/download/' + r.ia + '/' + encodeURIComponent(r.files[s]);
  const arN = n => String(n).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]);
  const qTime = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return arN((h ? h + ':' + pad2(m) : m) + ':' + pad2(s % 60)); };
  let qSrc = '', qSaveAt = 0;

  const qLoad = (s, t) => {
    const r = qRec(); if (!qHas(r, s)) return false;
    Q.s = s; Q.t = t || 0; Q.used = true;
    const u = qUrl(r, s);
    if (qSrc !== u) { qa.src = u; qSrc = u; qAB = null; }
    qa.loop = !!Q.loop; qa.defaultPlaybackRate = qa.playbackRate = Q.rate || 1;
    if (t) { const seek = () => { try { qa.currentTime = t; } catch (e) {} }; if (qa.readyState >= 1) seek(); else qa.addEventListener('loadedmetadata', seek, { once: true }); }
    save(); qMeta(); return true;
  };
  const qPlay = (s, t) => {
    if (s != null) { if (!qLoad(s, t)) return; }
    else if (!qSrc && !qLoad(Q.s, Q.t)) return;
    qSheet.classList.add('q-busy');
    qa.play().catch(() => { toast('تعذّر تشغيل التلاوة — تأكد من الاتصال بالإنترنت'); qPaint(); });
  };
  const qStep = d => {
    const r = qRec();
    for (let s = Q.s + d; s >= 1 && s <= 114; s += d) if (qHas(r, s)) { qPlay(s, 0); return true; }
    return false;
  };
  const qStop = () => {
    qa.pause(); qa.removeAttribute('src'); qa.load(); qSrc = '';
    Q.used = false; save(); Sfx.setQuiet(false); qPaint();
  };
  const qMeta = () => {
    if (!('mediaSession' in navigator)) return;
    try { navigator.mediaSession.metadata = new MediaMetadata({ title: 'سورة ' + SURAHS[Q.s - 1], artist: qRec().name, album: 'القرآن الكريم', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }); } catch (e) {}
  };
  if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession, h = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
    h('play', () => qPlay()); h('pause', () => qa.pause());
    h('previoustrack', () => qStep(-1)); h('nexttrack', () => qStep(1));
    h('seekto', d => { if (d.seekTime != null) qa.currentTime = d.seekTime; });
    h('seekbackward', () => { qa.currentTime = Math.max(0, qa.currentTime - 10); });
    h('seekforward', () => { qa.currentTime = qa.currentTime + 10; });
  }

  const qPaint = () => {
    const on = Q.used, playing = !qa.paused && !!qSrc;
    document.body.classList.toggle('q-on', on);
    document.body.classList.toggle('q-playing', playing);
    $('#qbar').classList.toggle('show', on);
    $('#qb-surah').textContent = 'سورة ' + SURAHS[Q.s - 1];
    $('#qb-reciter').textContent = qRec().name + ' · ' + qRec().style;
    $('#qb-play').setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
    if (!qa.duration) $('#qb-fill').style.transform = 'scaleX(0)';
    qnSync();
    document.querySelectorAll('#q-list .q-s').forEach(b => {
      const s = +b.dataset.s, cur = Q.used && s === Q.s;
      b.classList.toggle('cur', cur); b.classList.toggle('on', cur && playing);
    });
  };
  const qNorm = t => String(t).replace(/[ً-ْٰ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).trim();
  const qRender = () => {
    $('#q-reciters').innerHTML = RECITERS.map(r => '<button class="q-r' + (r.id === Q.r ? ' on' : '') + '" data-r="' + r.id + '"><b>' + esc(r.name) + '</b><span>' + esc(r.style) + '</span></button>').join('');
    const r = qRec(), f = qNorm($('#q-find').value);
    $('#q-note').textContent = r.note || '';
    $('#q-note').hidden = !r.note;
    $('#q-list').innerHTML = SURAHS.map((n, i) => {
      const s = i + 1;
      if (f && !qNorm(n).includes(f) && String(s) !== f) return '';
      const ok = qHas(r, s);
      return '<li><button class="q-s" data-s="' + s + '"' + (ok ? '' : ' disabled') + '><span class="q-n">' + arN(s) + '</span><b>' + n + '</b>' +
        (ok ? '<span class="q-eq" aria-hidden="true"><i></i><i></i><i></i></span>' : '<span class="q-na">غير متوفرة</span>') + '</button></li>';
    }).join('');
    qPaint();
  };
  const openQuran = () => {
    closeSwitcher(); qRender();
    qSheet.classList.add('open'); qSheet.setAttribute('aria-hidden', 'false'); document.body.classList.add('playing');
    Sfx.open(); buzz(8);
    const cur = $('#q-list .q-s.cur'); if (cur) cur.scrollIntoView({ block: 'center' });
  };
  const closeQuran = () => {
    if (!qSheet.classList.contains('open')) return;
    qSheet.classList.remove('open'); qSheet.setAttribute('aria-hidden', 'true');
    if (!player.classList.contains('open') && !sheet.classList.contains('open')) document.body.classList.remove('playing');
    Sfx.close();
  };

  qa.addEventListener('play', () => { Sfx.setQuiet(true); quranAwake = true; wakeLock(); qPaint(); });
  qa.addEventListener('playing', () => { qSheet.classList.remove('q-busy'); $('#qbar').classList.remove('busy'); qPaint(); });
  qa.addEventListener('waiting', () => $('#qbar').classList.add('busy'));
  qa.addEventListener('pause', () => { Q.t = qa.currentTime || 0; save(); Sfx.setQuiet(false); quranAwake = false; relaxLock(); qPaint(); });
  qa.addEventListener('ended', () => { Q.t = 0; save(); if (!qStep(1)) { Sfx.setQuiet(false); qPaint(); } });
  qa.addEventListener('error', () => { if (!qSrc) return; $('#qbar').classList.remove('busy'); Sfx.setQuiet(false); quranAwake = false; relaxLock(); toast('تعذّر تحميل التلاوة — حاول مرة أخرى'); qPaint(); });
  qa.addEventListener('timeupdate', () => {
    const d = qa.duration || 0, t = qa.currentTime || 0;
    if (qAB && qAB.b != null && (t >= qAB.b || t < qAB.a - 1)) { qa.currentTime = qAB.a; return; }
    qnTime();
    $('#qb-fill').style.transform = 'scaleX(' + (d ? t / d : 0) + ')';
    $('#qb-time').textContent = qTime(t) + (d && isFinite(d) ? ' / ' + qTime(d) : '');
    if (Date.now() - qSaveAt > 5000) { qSaveAt = Date.now(); Q.t = t; save(); }
    if ('mediaSession' in navigator && d && isFinite(d)) { try { navigator.mediaSession.setPositionState({ duration: d, position: Math.min(t, d), playbackRate: 1 }); } catch (e) {} }
  });

  $('#q-btn').addEventListener('click', e => { e.stopPropagation(); openQuran(); });
  qSheet.addEventListener('click', e => {
    if (e.target === qSheet || e.target.closest('[data-qclose]')) { closeQuran(); return; }
    const rb = e.target.closest('[data-r]');
    if (rb) {
      if (rb.dataset.r === Q.r) return;
      const was = !qa.paused; Q.r = rb.dataset.r; save(); Sfx.tap();
      if (Q.used) {
        if (qHas(qRec(), Q.s)) { qSrc = ''; was ? qPlay(Q.s, 0) : qLoad(Q.s, 0); }
        else { qa.pause(); qSrc = ''; toast('هذه السورة غير متوفرة بصوت ' + qRec().name); }
      }
      qRender(); return;
    }
    const sb = e.target.closest('.q-s');
    if (sb && !sb.disabled) {
      const s = +sb.dataset.s;
      if (s === Q.s && qSrc) { if (qa.paused) qPlay(); else qa.pause(); }
      else qPlay(s, 0);
      buzz(6);
    }
  });
  $('#q-find').addEventListener('input', qRender);

  /* Now-playing panel: seek slider, skip, loop surah, loop a passage (A–B), speed. */
  const qnRange = $('#qn-range');
  const qnTime = () => {
    const d = qa.duration && isFinite(qa.duration) ? qa.duration : 0, t = qa.currentTime || 0;
    if (!qDrag) { qnRange.value = d ? Math.round(t / d * 1000) : 0; qnRange.style.setProperty('--p', (d ? t / d * 100 : 0) + '%'); $('#qn-cur').textContent = qTime(t); }
    $('#qn-dur').textContent = d ? qTime(d) : '–:–';
    const ab = $('#qn-ab');
    if (qAB && d) { ab.hidden = false; ab.style.right = (qAB.a / d * 100) + '%'; ab.style.width = qAB.b != null ? ((qAB.b - qAB.a) / d * 100) + '%' : '3px'; }
    else ab.hidden = true;
  };
  const qnSync = () => {
    $('#q-now').hidden = !Q.used;
    if (!Q.used) return;
    $('#qn-surah').textContent = 'سورة ' + SURAHS[Q.s - 1];
    $('#qn-reciter').textContent = qRec().name + ' · ' + qRec().style;
    $('#qn-loop').classList.toggle('on', !!Q.loop);
    $('#qn-abbtn').classList.toggle('on', !!qAB);
    $('#qn-abtxt').textContent = !qAB ? 'تكرار مقطع' : qAB.b == null ? 'حدّد النهاية (' + qTime(qAB.a) + ')' : 'مقطع ' + qTime(qAB.a) + ' ← ' + qTime(qAB.b) + ' ✕';
    $('#qn-rate').textContent = 'السرعة ' + arN(Q.rate || 1) + '×';
    $('#q-now').classList.toggle('playing', !qa.paused && !!qSrc);
    qnTime();
  };
  qnRange.addEventListener('input', () => {
    qDrag = true;
    const d = qa.duration || 0, v = +qnRange.value;
    qnRange.style.setProperty('--p', v / 10 + '%');
    $('#qn-cur').textContent = qTime(v / 1000 * d);
  });
  const qnCommit = () => {
    if (!qDrag) return;
    qDrag = false;
    const d = qa.duration || 0;
    if (!d) { if (!qSrc) qPlay(); return; }
    const t = +qnRange.value / 1000 * d;
    if (qAB && qAB.b != null && (t < qAB.a || t > qAB.b)) qAB = null;   // jumping outside the passage ends the passage loop
    qa.currentTime = t; Q.t = t; save(); qnSync();
  };
  qnRange.addEventListener('change', qnCommit);
  qnRange.addEventListener('pointerup', qnCommit);
  qnRange.addEventListener('touchend', qnCommit);
  $('#q-now').addEventListener('click', e => {
    const b = e.target.closest('[data-qn]'); if (!b) return;
    const a = b.dataset.qn, t = qa.currentTime || 0;
    if (a === 'play') { if (qa.paused || !qSrc) qPlay(); else qa.pause(); }
    else if (a === 'prev' || a === 'next') qStep(a === 'next' ? 1 : -1);
    else if (a === 'back' || a === 'fwd') { if (!qSrc) return; qa.currentTime = Math.max(0, Math.min((qa.duration || 1e9) - 0.5, t + (a === 'fwd' ? 10 : -10))); }
    else if (a === 'loop') { Q.loop = !Q.loop; qa.loop = Q.loop; save(); toast(Q.loop ? 'السورة هتتكرر' : 'بعد السورة هتشتغل اللي بعدها'); }
    else if (a === 'rate') { Q.rate = RATES[(RATES.indexOf(Q.rate || 1) + 1) % RATES.length]; qa.defaultPlaybackRate = qa.playbackRate = Q.rate; save(); }
    else if (a === 'ab') {
      if (!qSrc) return;
      if (!qAB) { qAB = { a: t, b: null }; toast('تم تحديد البداية — اضغط تاني عند نهاية المقطع'); }
      else if (qAB.b == null) {
        if (t > qAB.a + 1) { qAB.b = t; qa.currentTime = qAB.a; toast('المقطع هيتكرر — اضغط تاني للإلغاء'); }
        else toast('النهاية لازم تكون بعد البداية');
      } else { qAB = null; toast('تم إلغاء تكرار المقطع'); }
    }
    Sfx.tap(); buzz(6); qnSync(); qnTime();
  });
  $('#qbar').addEventListener('click', e => {
    if (e.target.closest('#qb-play')) { if (qa.paused || !qSrc) qPlay(); else qa.pause(); return; }
    const b = e.target.closest('[data-q]');
    if (b) { const a = b.dataset.q; if (a === 'stop') qStop(); else qStep(a === 'next' ? 1 : -1); return; }
    const pr = e.target.closest('#qb-prog');
    if (pr && qa.duration) { const r = pr.getBoundingClientRect(); qa.currentTime = qa.duration * Math.min(1, Math.max(0, (r.right - e.clientX) / r.width)); return; }
    if (e.target.closest('#qb-info')) openQuran();
  });
  qPaint();

  /* ── Events ──────────────────────────── */
  $('#brand').addEventListener('click', e => {
    e.stopPropagation();
    const sw = $('#switcher'), open = !sw.classList.contains('open');
    sw.classList.toggle('open', open); $('#brand').setAttribute('aria-expanded', open);
  });
  $('#switcher').addEventListener('click', e => { const b = e.target.closest('[data-profile]'); if (b) switchProfile(b.dataset.profile); });
  document.addEventListener('click', e => { if (!e.target.closest('#switcher')) closeSwitcher(); if (!e.target.closest('#stage-pick, [data-stage]')) { const pk = $('#stage-pick'); if (pk) pk.remove(); } });

  $('#rail').addEventListener('click', e => { const b = e.target.closest('.pill'); if (b) goDay(+b.dataset.day); });

  $('#pane').addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { openPlayer(+o.dataset.open); return; }
    const nx = e.target.closest('.next-up'); if (nx) { goDay(+nx.dataset.day); return; }
    if (e.target.closest('[data-stage]')) { e.stopPropagation(); stagePicker(); return; }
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
    if (e.target.closest('[data-hold-stop]')) { cancelHold(); Sfx.close(); return; }
    if (e.target.closest('[data-hold]')) { if (holdT) { cancelHold(); Sfx.close(); } else startHold(); return; }
    const wb = e.target.closest('[data-wt],[data-wtset]');
    if (wb) {
      const ex = DAYS[cur].ex[pi];
      setWt(ex, wb.dataset.wtset ? +wb.dataset.wtset : (wtShown(ex) || 0) + (+wb.dataset.wt) * wtStep(ex));
      (wb.dataset.wt === '-1' ? Sfx.down : Sfx.up)();
      syncPlayer(); refreshCard(pi); buzz(6);
      const v = $('#wt-val'); v.classList.remove('bump'); void v.offsetWidth; v.classList.add('bump');
      return;
    }
    const pb = e.target.closest('[data-panel]');
    if (pb) {
      if (pb.classList.contains('wt-done')) { const ex = DAYS[cur].ex[pi]; if (wtNow(ex) === undefined && wtLast(ex)) { setWt(ex, wtLast(ex)); syncPlayer(); refreshCard(pi); } }
      cancelHold();
      const id = 'pl-' + pb.dataset.panel, open = !$('#' + id).classList.contains('open');
      (open ? Sfx.tap : Sfx.close)();
      document.querySelectorAll('.pl-over').forEach(o => o.classList.toggle('open', open && o.id === id));
      document.querySelectorAll('[data-panel]').forEach(b => b.classList.toggle('on', open && b === pb));
      return;
    }
    if (e.target.closest('#pl-how')) { $('#pl-how').classList.remove('open'); document.querySelectorAll('[data-panel]').forEach(b => b.classList.remove('on')); }
  });

  addEventListener('keydown', e => {
    const rtl = P.lang === 'ar' ? -1 : 1;
    const dir = e.key === 'ArrowRight' ? rtl : e.key === 'ArrowLeft' ? -rtl : 0;
    if (qSheet.classList.contains('open')) { if (e.key === 'Escape') closeQuran(); return; }
    if (sheet.classList.contains('open')) { if (e.key === 'Escape') closeStats(); return; }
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
  paintSound();
  renderAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => placeGlow(false));
})();
