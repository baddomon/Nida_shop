/* ห้องเรียนน้องนิดา v1 – โหมดเรียนรู้เต็มจอ (A-Z, ก-ฮ) สลับกับร้านค้า */
(function () {
  'use strict';
  const SAVE = 'nida_class_v1';
  let prog = { abc: [], th: [], num: [], streak: 0, last: '', gift: '', ml: '' };
  try { Object.assign(prog, JSON.parse(localStorage.getItem(SAVE) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(prog)); } catch (e) {} };
  const getStars = () => { try { return parseInt(localStorage.getItem('nida_stars') || '0', 10) || 0; } catch (e) { return 0; } };
  function addStars(n) {
    const v = getStars() + n;
    try { localStorage.setItem('nida_stars', String(v)); } catch (e) {}
    try { if (typeof stars !== 'undefined') stars = v; } catch (e) {}
  }

  /* ---------- ข้อมูลบทเรียน ---------- */
  const EN = 'Apple🍎,Ball⚽,Cat🐱,Dog🐶,Egg🥚,Fish🐟,Grape🍇,Hat🎩,Ice cream🍦,Juice🧃,Kite🪁,Lion🦁,Moon🌙,Nest🪺,Orange🍊,Pig🐷,Queen👸,Rabbit🐰,Sun☀️,Tiger🐯,Umbrella☂️,Van🚐,Watermelon🍉,Xylophone🎶,Yo-yo🪀,Zebra🦓'.split(',');
  const TH = 'ก ไก่🐔,ข ไข่🥚,ฃ ขวด🍼,ค ควาย🐃,ฅ คน🧑,ฆ ระฆัง🔔,ง งู🐍,จ จาน🍽️,ฉ ฉิ่ง🎶,ช ช้าง🐘,ซ โซ่⛓️,ฌ เฌอ🌳,ญ หญิง👩,ฎ ชฎา👑,ฏ ปฏัก🔱,ฐ ฐาน🗿,ฑ มณโฑ💃,ฒ ผู้เฒ่า👴,ณ เณร🧒,ด เด็ก👦,ต เต่า🐢,ถ ถุง🛍️,ท ทหาร🪖,ธ ธง🚩,น หนู🐭,บ ใบไม้🍃,ป ปลา🐟,ผ ผึ้ง🐝,ฝ ฝา🫕,พ พาน🏺,ฟ ฟัน🦷,ภ สำเภา⛵,ม ม้า🐴,ย ยักษ์👹,ร เรือ🚣,ล ลิง🐵,ว แหวน💍,ศ ศาลา🛖,ษ ฤๅษี🧙,ส เสือ🐯,ห หีบ📦,ฬ จุฬา🪁,อ อ่าง🛁,ฮ นกฮูก🦉'.split(',');
  const TN = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า', 'สิบ', 'สิบเอ็ด', 'สิบสอง', 'สิบสาม', 'สิบสี่', 'สิบห้า', 'สิบหก', 'สิบเจ็ด', 'สิบแปด', 'สิบเก้า', 'ยี่สิบ', 'ยี่สิบเอ็ด', 'ยี่สิบสอง', 'ยี่สิบสาม', 'ยี่สิบสี่', 'ยี่สิบห้า', 'ยี่สิบหก', 'ยี่สิบเจ็ด', 'ยี่สิบแปด', 'ยี่สิบเก้า', 'สามสิบ'];
  const NN = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twenty-one twenty-two twenty-three twenty-four twenty-five twenty-six twenty-seven twenty-eight twenty-nine thirty'.split(' ');
  const td = n => String(n).replace(/\d/g, d => '๐๑๒๓๔๕๖๗๘๙'[d]);
  const ROOMS = {
    abc: { name: 'A B C', ic: '🔤', col: '#5a8fff', lang: 'en-US', sub: 'ตัวอักษรอังกฤษ',
      items: EN.map((w, i) => { const m = w.match(/^([A-Za-z\- ]+)(.+)$/), c = String.fromCharCode(65 + i);
        return { c, shown: c + ' ' + c.toLowerCase(), w: m[1], e: m[2], say: c + '. ' + m[1], q: 'Which one is ' + c + '?' }; }) },
    th: { name: 'ก – ฮ', ic: '🐔', col: '#ff65a5', lang: 'th-TH', sub: 'พยัญชนะไทย',
      items: TH.map(x => { const [c, r] = x.split(' '), m = r.match(/^([\u0E00-\u0E7F]+)(.+)$/);
        return { c, shown: c, w: m[1], e: m[2], say: c + ' ' + m[1], q: 'ตัวไหนคือ ' + c + ' ' + m[1] }; }) }
    ,
    num: { name: '1 – 30', ic: '🔢', col: '#3ec992', lang: 'th-TH', sub: 'เลขไทย-อังกฤษ',
      items: Array.from({ length: 30 }, (_, i) => { const n = i + 1;
        return { c: String(n), shown: String(n), sub: td(n), w: TN[n] + ' · ' + NN[i], e: '🥕'.repeat(n), big: n > 10 ? 'sm' : 'md',
          seq: [[TN[n], 'th-TH'], [NN[i], 'en-US']], q: 'เลขไหนคือ ' + TN[n] + ' · ' + NN[i] + ' ?',
          qseq: [['เลขไหนคือ ' + TN[n], 'th-TH'], ['Which number is ' + NN[i] + '?', 'en-US']] }; }) }
  };
  /* ---------- ภารกิจรายวัน / สตรีค / ของขวัญ ---------- */
  const ymd = d => d.toLocaleDateString('en-CA');
  const today = () => ymd(new Date());
  function touchDay() {
    const t = today(), y = new Date(); y.setDate(y.getDate() - 1);
    if (prog.last !== t) { prog.streak = prog.last === ymd(y) ? prog.streak + 1 : 1; prog.last = t; save(); }
  }
  function nextLesson() {
    for (const k of Object.keys(ROOMS)) { const L = lessonsOf(k); for (let i = 0; i < L.length; i++) if (!prog[k].includes(i)) return { k, i }; }
    return null;
  }
  const TOYS = Array.from('🧸🦄🚀🎨🎺🧩🪁🎠🛼🎸');
  /* ---------- เสียงเอฟเฟกต์ (สังเคราะห์ ไม่ใช้ไฟล์) และพลุกระดาษ ---------- */
  let AC = null;
  function sfx(n) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      const seq = { ok: [660, 880], no: [300], star: [523, 659, 784, 1047], pop: [900, 500] }[n] || [];
      seq.forEach((f, i) => {
        const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * 0.09;
        o.type = n === 'no' ? 'triangle' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.28);
      });
    } catch (e) {}
  }
  function confetti(n = 28) {
    const E = ['🎉', '⭐', '💖', '🎈', '✨', '🌈'];
    for (let i = 0; i < n; i++) {
      const sp = document.createElement('span'); sp.className = 'cl-conf'; sp.textContent = E[i % E.length];
      sp.style.cssText = 'left:' + Math.random() * 100 + 'vw;--dx:' + (Math.random() - 0.5) * 160 + 'px;--dur:' + (1.6 + Math.random() * 1.4) + 's;animation-delay:' + Math.random() * 0.5 + 's;font-size:' + (1.2 + Math.random() * 1.4) + 'rem';
      document.body.appendChild(sp); setTimeout(() => sp.remove(), 3600);
    }
  }
  const STK = Array.from('🦋🐞🐝🌈🌸🌻🍓🍒🍭🧁🎀👑🦄🐬🐳🐠🦜🐥🐣🌟🎁');
  const stickerOf = (k, i) => STK[{ abc: 0, th: 6, num: 15 }[k] + i];
  const BALL = ['#ff65a5', '#ff9e2c', '#3ec992', '#5a8fff', '#b05cff', '#f2b705'];
  const learned = k => lessonsOf(k).filter((_, i) => prog[k].includes(i)).flat();
  const pic = x => (x.sub ? x.w.split(' ')[0] : x.e);
  function lessonsOf(key) { // แบ่งเป็นบทละ 4-5 ตัว
    const it = ROOMS[key].items, n = Math.ceil(it.length / 5), base = Math.floor(it.length / n), rem = it.length % n, out = [];
    let p = 0;
    for (let i = 0; i < n; i++) { const k = base + (i < rem ? 1 : 0); out.push(it.slice(p, p + k)); p += k; }
    return out;
  }

  /* ---------- น้องกระต่ายขยับได้ (ตัวเล็ก) ---------- */
  const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<radialGradient id="clFur" cx="45%" cy="35%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fff4f8"/><stop offset="1" stop-color="#f6dfea"/></radialGradient>' +
    '<linearGradient id="clEarIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc3d9"/><stop offset="1" stop-color="#ff9fc2"/></linearGradient>' +
    '<radialGradient id="clEye" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#8fe3ff"/><stop offset=".55" stop-color="#4a8dff"/><stop offset="1" stop-color="#3a2fa8"/></radialGradient>' +
    '<radialGradient id="clCheek" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff8fb5" stop-opacity=".75"/><stop offset="1" stop-color="#ff8fb5" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="clDress" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3cf"/><stop offset="1" stop-color="#ff8bb5"/></linearGradient></defs></svg>';
  document.body.insertAdjacentHTML('beforeend', DEFS);
  const mascot = (cls = '') => '<svg class="clb ' + cls + '" viewBox="0 0 400 440" role="img" aria-label="น้องนิดา"><g class="b-all">' +
    '<rect x="150" y="408" width="44" height="22" rx="11" fill="url(#clFur)"/><rect x="206" y="408" width="44" height="22" rx="11" fill="url(#clFur)"/>' +
    '<ellipse cx="200" cy="372" rx="58" ry="52" fill="url(#clFur)"/><path d="M146 336 Q200 320 254 336 L276 414 Q200 428 124 414 Z" fill="url(#clDress)"/>' +
    '<path d="M124 414 Q200 428 276 414" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="152" y="333" width="96" height="9" rx="4.5" fill="#ff6fa3"/>' +
    '<g class="b-arm l"><ellipse cx="132" cy="338" rx="16" ry="13" fill="url(#clDress)"/><rect x="119" y="340" width="26" height="54" rx="13" fill="url(#clFur)"/><circle cx="132" cy="394" r="14" fill="url(#clFur)"/></g>' +
    '<g class="b-arm r"><ellipse cx="268" cy="338" rx="16" ry="13" fill="url(#clDress)"/><rect x="255" y="340" width="26" height="54" rx="13" fill="url(#clFur)"/><circle cx="268" cy="394" r="14" fill="url(#clFur)"/></g>' +
    '<g class="b-head"><g class="b-ear l"><ellipse cx="142" cy="82" rx="31" ry="80" transform="rotate(-8 142 82)" fill="url(#clFur)"/><ellipse cx="142" cy="90" rx="16" ry="58" transform="rotate(-8 142 90)" fill="url(#clEarIn)"/></g>' +
    '<g class="b-ear r"><ellipse cx="258" cy="82" rx="31" ry="80" transform="rotate(8 258 82)" fill="url(#clFur)"/><ellipse cx="258" cy="90" rx="16" ry="58" transform="rotate(8 258 90)" fill="url(#clEarIn)"/></g>' +
    '<ellipse cx="200" cy="225" rx="114" ry="98" fill="url(#clFur)"/>' +
    '<g transform="translate(200 132) rotate(-6)"><path d="M-66 0 L0 -24 L66 0 L0 24Z" fill="#3a2f6b"/><rect x="-32" y="8" width="64" height="22" rx="9" fill="#4b3f8f"/><path d="M54 2 L54 38" stroke="#ffd23f" stroke-width="5"/><circle cx="54" cy="42" r="8" fill="#ffd23f"/></g>' +
    '<ellipse cx="116" cy="254" rx="28" ry="16" fill="url(#clCheek)"/><ellipse cx="284" cy="254" rx="28" ry="16" fill="url(#clCheek)"/>' +
    '<g class="eyes-n"><ellipse cx="148" cy="208" rx="22" ry="28" fill="url(#clEye)"/><ellipse cx="148" cy="210" rx="12" ry="16" fill="#1b1340"/><circle cx="140" cy="198" r="7.5" fill="#fff"/><circle cx="157" cy="219" r="3.5" fill="#fff"/>' +
    '<ellipse cx="252" cy="208" rx="22" ry="28" fill="url(#clEye)"/><ellipse cx="252" cy="210" rx="12" ry="16" fill="#1b1340"/><circle cx="244" cy="198" r="7.5" fill="#fff"/><circle cx="261" cy="219" r="3.5" fill="#fff"/></g>' +
    '<g class="eyes-h" stroke="#3a2340" stroke-width="6" stroke-linecap="round" fill="none"><path d="M128 212 Q148 186 168 212"/><path d="M232 212 Q252 186 272 212"/></g>' +
    '<g class="eyes-s" stroke="#3a2340" stroke-width="5" stroke-linecap="round" fill="none"><path d="M130 214 Q148 226 166 214"/><path d="M234 214 Q252 226 270 214"/></g>' +
    '<g stroke="#e3c9d6" stroke-width="2" stroke-linecap="round"><path d="M92 262 L62 258"/><path d="M92 272 L64 278"/><path d="M308 262 L338 258"/><path d="M308 272 L336 278"/></g>' +
    '<path d="M189 245 Q200 239 211 245 Q206 256 200 258 Q194 256 189 245Z" fill="#ff7aa6"/>' +
    '<path class="m-smile" d="M200 258 L200 267 M200 267 Q184 282 168 268 M200 267 Q216 282 232 268" stroke="#c9477a" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<g class="m-open"><ellipse cx="200" cy="278" rx="22" ry="12" fill="#8e1b38"/><rect x="193" y="267" width="14" height="9" rx="3" fill="#fff"/><ellipse cx="200" cy="285" rx="14" ry="5" fill="#ff82a0"/></g>' +
    '</g></g></svg>';
  let speaking = false;
  const bunnyEl = () => ov.querySelector('.clb');
  const talk = on => { const b = bunnyEl(); if (b) b.classList.toggle('talk', on); };
  function react(mood, ms, anim) {
    const b = bunnyEl(); if (!b) return;
    if (mood === 'happy') sfx('ok'); else if (mood === 'oops') sfx('no');
    if (mood) b.classList.add(mood);
    if (anim) { b.classList.remove(anim); void b.getBoundingClientRect(); b.classList.add(anim); }
    setTimeout(() => { b.classList.remove(mood || 'x', anim || 'x'); }, ms);
  }
  const TICKLE = ['จั๊กจี้จังเลยค่ะ', 'หนูเก่งนะคะ', 'เรียนต่อกันไหมคะ', 'น้องรักหนูที่สุดเลย'];
  let tk = 0;

  /* ---------- เสียงพูด ---------- */
  const hasTTS = 'speechSynthesis' in window;
  let voices = [];
  if (hasTTS) { voices = speechSynthesis.getVoices(); speechSynthesis.addEventListener('voiceschanged', () => { voices = speechSynthesis.getVoices(); }); }
  const voiceFor = lang => voices.find(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang.slice(0, 2)));
  let tok = 0;
  function say(text, lang, done) {
    const my = ++tok;
    if (!hasTTS) { speaking = true; talk(true); setTimeout(() => { if (my === tok) { speaking = false; talk(false); if (done) done(); } }, 900); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; const v = voiceFor(lang); if (v) u.voice = v;
    u.rate = 0.8; u.pitch = 1.3; u.volume = 1;
    u.onstart = () => { if (my === tok) { speaking = true; talk(true); } };
    u.onend = () => { if (my === tok) { speaking = false; talk(false); if (done) done(); } };
    u.onerror = () => { if (my === tok) { speaking = false; talk(false); } };
    speechSynthesis.speak(u);
  }

  function sayAll(seq, done) {
    const go = i => { if (i >= seq.length) { if (done) done(); return; } say(seq[i][0], seq[i][1], () => go(i + 1)); };
    go(0);
  }

  /* ---------- หน้าจอ ---------- */
  const ov = document.createElement('div');
  ov.id = 'classroom'; ov.hidden = true; document.body.appendChild(ov);
  const S = { view: 'home', room: null, li: 0, i: 0, qs: [], qi: 0, earned: 0 };
  const shuffle = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const top = (left, mid = '') => `<div class="cl-top">${left}${mid}<span class="cl-chip">⭐ ${getStars()}</span></div>`;
  const bunny = t => `<div class="cl-bunny">${mascot()}<div class="cl-bubble" id="clSay">${t}</div></div>`;
  const $ = s => ov.querySelector(s);
  const on = (s, fn) => { const el = $(s); if (el) el.onclick = fn; };
  const needThai = lang => lang === 'th-TH' && hasTTS && voices.length && !voiceFor('th');
  const thaiHint = lang => needThai(lang) ? '<div class="cl-hint">⚠️ เครื่องนี้ยังไม่มีเสียงภาษาไทย ลองเพิ่มเสียงไทยในการตั้งค่าเครื่อง (Accessibility › Spoken Content)</div>' : '';

  function render() { renderView(); talk(speaking); }
  function renderView() {
    const R = ROOMS[S.room];
    if (S.view === 'home') {
      const t = today(), mDone = prog.ml === t, nl = nextLesson();
      const mission = nl ? `<button class="cl-mission ${mDone ? 'done' : ''}" id="clGo"><span>${mDone ? '✅ ทำภารกิจวันนี้แล้ว · เรียนต่ออีกบทไหม?' : '🌟 ภารกิจวันนี้'}</span><b>${ROOMS[nl.k].ic} ห้อง ${ROOMS[nl.k].name} บทที่ ${nl.i + 1}</b><em>▶ เริ่มเรียนเลย!</em></button>` : '';
      const gift = prog.gift === t ? '<span class="cl-chip">🎁 รับของขวัญวันนี้แล้ว</span>' : mDone ? '<button class="cl-btn org cl-gift" id="clGift">🎁 รับของขวัญ!</button>' : '<span class="cl-chip" style="opacity:.85">🎁 จบ 1 บทเพื่อรับของขวัญ</span>';
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clShop">🛒 ร้านค้า</button>', '<span class="cl-chip">🔥 ' + prog.streak + ' วัน</span>')}
        ${bunny(mDone ? 'วันนี้หนูเก่งมากเลย! ' + (prog.gift === t ? 'เรียนต่อหรือเล่นเกมก็ได้นะคะ' : 'มารับของขวัญกันค่ะ') : 'สวัสดีค่ะ! วันนี้เรามาเรียนกันนะคะ')}
        ${mission}
        <div class="cl-doors">
          ${Object.entries(ROOMS).map(([k, r]) => `<button class="cl-door" style="border-color:${r.col}" data-r="${k}"><span class="ic">${r.ic}</span>${r.name}<small>${r.sub} · ${prog[k].length}/${lessonsOf(k).length} บท</small><i class="pb"><b style="width:${prog[k].length / lessonsOf(k).length * 100}%"></b></i></button>`).join('')}
        </div>
        <div class="cl-row"><button class="cl-btn org" id="clRv">🎈 ทบทวน</button><button class="cl-btn pink" id="clBook">📒 สมุดสติกเกอร์</button></div>
        <div class="cl-row">${gift}</div></div>`;
      on('#clShop', close);
      on('#clRv', () => { S.view = 'rvmenu'; say('อยากทบทวนห้องไหนคะ', 'th-TH'); render(); });
      on('#clGo', () => { S.room = nl.k; S.li = nl.i; S.i = 0; S.view = 'learn'; render(); speakItem(); });
      on('#clGift', () => {
        prog.gift = t; save(); addStars(3); const toy = TOYS[Math.floor(Math.random() * TOYS.length)];
        render(); sfx('star'); confetti(40);
        $('#clSay').textContent = 'ว้าว! หนูได้ ' + toy + ' กับดาว 3 ดวงด้วยค่ะ!'; react('happy', 2500, 'jump');
        say('ว้าว! หนูได้ของเล่นกับดาวสามดวงด้วยค่ะ', 'th-TH');
      });
      on('#clBook', () => { S.view = 'book'; render(); say('นี่คือสมุดสติกเกอร์ของหนูค่ะ', 'th-TH'); });
      ov.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { S.room = b.dataset.r; S.view = 'lessons'; say('เลือกบทเรียนได้เลยค่ะ', 'th-TH'); render(); });
    } else if (S.view === 'lessons') {
      const L = lessonsOf(S.room);
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">🏠 กลับ</button>')}
        ${bunny('ห้อง ' + R.name + ' · เลือกบทเรียนได้เลยค่ะ')}
        <div class="cl-lessons">${L.map((l, i) => `<button class="cl-lesson ${prog[S.room].includes(i) ? 'done' : ''}" data-l="${i}">บทที่ ${i + 1}<span class="pv">${l.map(x => x.c).join(' ')}</span></button>`).join('')}</div>
        ${S.room === 'num' ? '<button class="cl-btn org" id="clFeed">🥕 เกมป้อนแครอท</button>' : ''}</div>`;
      on('#clBack', () => { S.view = 'home'; render(); });
      on('#clFeed', startFeed);
      ov.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { S.li = +b.dataset.l; S.i = 0; S.earned = 0; S.view = 'learn'; render(); speakItem(); });
    } else if (S.view === 'learn') {
      const L = lessonsOf(S.room)[S.li], x = L[S.i], last = S.i === L.length - 1;
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">◀ บท</button>', mascot('sm'))}
        <div class="cl-bar"><div style="width:${(S.i + 1) / L.length * 100}%"></div></div>
        <div class="cl-card"><div class="cl-big" style="color:${R.col}">${x.shown}</div>${x.sub ? '<div class="cl-sub">' + x.sub + '</div>' : ''}<div class="cl-emoji ${x.big || ''}">${x.e}</div><div class="cl-word">${x.w}</div></div>
        ${thaiHint(R.lang)}
        <div class="cl-row"><button class="cl-btn pink" id="clHear">🔊 ฟัง</button><button class="cl-btn org" id="clRep">🎤 พูดตาม</button></div>
        <div class="cl-row"><button class="cl-btn soft" id="clPrev" ${S.i ? '' : 'disabled style="opacity:.4"'}>◀</button><button class="cl-btn grn" id="clNext">${last ? '🎮 เล่นเกม' : 'ถัดไป ▶'}</button></div></div>`;
      on('#clBack', () => { S.view = 'lessons'; render(); });
      on('#clHear', speakItem);
      on('#clRep', () => { say('เก่งมากเลยค่ะ!', 'th-TH'); });
      on('#clPrev', () => { if (S.i) { S.i--; render(); speakItem(); } });
      on('#clNext', () => { if (last) startQuiz(); else { S.i++; render(); speakItem(); } });
    } else if (S.view === 'quiz') {
      const q = S.qs[S.qi];
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">' + (S.rv ? '◀ ทบทวน' : '◀ กลับไปเรียน') + '</button>')}
        <div class="cl-bar"><div style="width:${S.qi / S.qs.length * 100}%"></div></div>
        ${bunny((S.rg === 'l' ? 'ฟังให้ดี แล้วแตะตัวที่ได้ยินนะคะ' : q.t.q) + ' <button class="cl-btn pink" id="clAsk" style="min-height:44px;padding:4px 14px">🔊</button>')}
        <div class="${S.rv && S.rg === 'b' ? 'cl-balloons' : 'cl-pick'}">${q.o.map((y, j) => `<button data-j="${j}" style="--c:${BALL[j % 6]};--d:${j * 0.35}s">${y.c}</button>`).join('')}</div></div>`;
      on('#clBack', () => { if (S.rv) { S.view = 'rvmenu'; } else { S.view = 'learn'; S.i = 0; } render(); });
      on('#clAsk', askQ);
      ov.querySelectorAll('[data-j]').forEach(b => b.onclick = () => answer(b, q));
      askQ();
    } else if (S.view === 'rvmenu') {
      const k = S.rvRoom && ROOMS[S.rvRoom] ? S.rvRoom : 'abc'; S.rvRoom = k;
      const n = learned(k).length, d = n < 3 ? 'disabled' : '';
      const G = [['b', '🎈', 'ลูกโป่ง'], ['l', '👂', 'ฟังแล้วเลือก'], ['m', '🧩', 'จับคู่รูป'], ['s', '🔍', 'เติมที่หายไป'], ['c', '🃏', 'จับคู่ไพ่'], ['t', '✍️', 'ลากตามรอย']];
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">🏠 กลับ</button>')}
        ${bunny('อยากทบทวนห้องไหน เล่นเกมอะไรดีคะ?')}
        <div class="cl-tabs">${Object.entries(ROOMS).map(([x, r]) => `<button class="${x === k ? 'on' : ''}" data-t="${x}">${r.ic} ${r.name}</button>`).join('')}</div>
        ${d ? '<div class="cl-hint">เรียนจบบทแรกของห้องนี้ก่อน แล้วเกมจะเปิดนะคะ (เรียนแล้ว ' + n + ' ตัว)</div>' : ''}
        <div class="cl-games">${G.map(([g, ic, nm]) => `<button class="cl-game" data-g="${g}" ${d}><span>${ic}</span>${nm}</button>`).join('')}</div></div>`;
      on('#clBack', () => { S.view = 'home'; render(); });
      ov.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.rvRoom = b.dataset.t; render(); });
      ov.querySelectorAll('[data-g]').forEach(b => b.onclick = () => GAMES[b.dataset.g](k));
    } else if (S.view === 'seq') {
      const q = S.sq[S.qi];
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">◀ ทบทวน</button>')}
        <div class="cl-bar"><div style="width:${S.qi / S.sq.length * 100}%"></div></div>
        ${bunny('ตัวไหนหายไปคะ? เติมให้ครบนะคะ')}
        <div class="cl-card"><div class="cl-seq">${q.win.map(x => x === q.t ? '<span class="q">?</span>' : '<span>' + x.c + '</span>').join('')}</div></div>
        <div class="cl-pick">${q.o.map((y, j) => `<button data-j="${j}">${y.c}</button>`).join('')}</div></div>`;
      on('#clBack', () => { S.view = 'rvmenu'; render(); });
      ov.querySelectorAll('[data-j]').forEach(b => b.onclick = () => seqTap(b, q));
    } else if (S.view === 'mem') {
      const m = S.mm;
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">◀ ทบทวน</button>')}
        <div class="cl-bar"><div style="width:${(S.mb * 3 + m.got) / 7 * 100}%"></div></div>
        ${bunny('เปิดไพ่ทีละใบ หาตัวอักษรกับรูปที่คู่กันนะคะ')}
        <div class="cl-mem c${m.n === 3 ? 3 : 4}">${m.cards.map((c, i) => `<button data-i="${i}" data-c="${c.c}">🐰</button>`).join('')}</div></div>`;
      on('#clBack', () => { S.view = 'rvmenu'; render(); });
      ov.querySelectorAll('[data-i]').forEach(b => b.onclick = () => memTap(+b.dataset.i)); paintMem();
    } else if (S.view === 'trace') {
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">◀ ทบทวน</button>', mascot('sm'))}
        <div class="cl-bar"><div style="width:${S.qi / S.tq.length * 100}%"></div></div>
        <div class="cl-hint" style="text-align:center">ลากนิ้วทับตัวอักษรสีฟ้าให้เต็มนะคะ</div>
        <div class="cl-card" style="padding:6px;min-height:0"><canvas id="clCv"></canvas></div>
        <div class="cl-bar" style="height:12px"><div id="clTp" style="width:0;background:var(--b3)"></div></div>
        <div class="cl-row"><button class="cl-btn org" id="clClr">🧽 ลบใหม่</button><button class="cl-btn soft" id="clSkip">ข้าม ▶</button></div></div>`;
      on('#clBack', () => { S.view = 'rvmenu'; render(); });
      on('#clSkip', () => nextTrace()); initTrace();
    } else if (S.view === 'book') {
      const tot = Object.keys(ROOMS).reduce((a, k) => a + prog[k].length, 0);
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">🏠 กลับ</button>')}
        ${bunny('สะสมได้ ' + tot + ' จาก 21 ชิ้นแล้วค่ะ จบบทเรียนเพื่อรับสติกเกอร์ใหม่นะคะ')}
        ${Object.entries(ROOMS).map(([k, r]) => `<div class="cl-card" style="flex:none"><b>${r.ic} ${r.name}</b><div class="cl-stk">${lessonsOf(k).map((_, i) => prog[k].includes(i) ? `<span>${stickerOf(k, i)}</span>` : '<span class="lk">🔒</span>').join('')}</div></div>`).join('')}</div>`;
      on('#clBack', () => { S.view = 'home'; render(); });
    } else if (S.view === 'match') {
      const m = S.mp;
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">◀ ทบทวน</button>')}
        <div class="cl-bar"><div style="width:${(S.mb * 4 + m.got) / 8 * 100}%"></div></div>
        ${bunny('แตะตัวอักษรก่อน แล้วแตะรูปที่คู่กันนะคะ')}
        <div class="cl-match"><div>${m.left.map(x => `<button data-L="${x.c}">${x.c}</button>`).join('')}</div><div>${m.right.map(x => `<button data-R="${x.c}">${pic(x)}</button>`).join('')}</div></div></div>`;
      on('#clBack', () => { S.view = 'rvmenu'; render(); });
      ov.querySelectorAll('[data-L]').forEach(b => b.onclick = () => { if (b.disabled) return; ov.querySelectorAll('[data-L]').forEach(o => o.classList.remove('sel')); b.classList.add('sel'); m.sel = b.dataset.l; const x = m.a.find(y => y.c === m.sel); if (x.seq) sayAll(x.seq); else say(x.say, ROOMS[S.room].lang); });
      ov.querySelectorAll('[data-R]').forEach(b => b.onclick = () => matchTap(b));
    } else if (S.view === 'feed') {
      ov.innerHTML = `<div class="cl-wrap">${top('<button class="cl-btn soft" id="clBack">◀ บท</button>')}
        <div class="cl-bar"><div style="width:${S.fi / S.fq.length * 100}%"></div></div>
        ${bunny('น้องหิวแครอท <b>' + S.n + '</b> ชิ้นค่ะ ช่วยป้อนหน่อยนะ <button class="cl-btn pink" id="clAsk" style="min-height:44px;padding:4px 14px">🔊</button>')}
        <div class="cl-card"><div class="cl-big" id="clCount" style="color:#ff7a18">${S.eaten}</div></div>
        <div class="cl-carrots">${Array.from({ length: 10 }, (_, j) => '<button data-k="' + j + '" aria-label="แครอท">🥕</button>').join('')}</div></div>`;
      on('#clBack', () => { S.view = 'lessons'; render(); });
      on('#clAsk', askFeed);
      ov.querySelectorAll('[data-k]').forEach(b => b.onclick = () => feedTap(b));
    } else if (S.view === 'done') {
      setTimeout(() => { confetti(); sfx('star'); }, 60);
      const next = !S.fm && !S.rv && S.li + 1 < lessonsOf(S.room).length;
      ov.innerHTML = `<div class="cl-wrap">${top('')}
        <div class="cl-card">${mascot('big dance happy')}<div class="cl-party" style="font-size:3rem">🎉</div><div class="cl-word">เก่งมากเลย!</div>${S.newSticker ? '<div class="cl-party">' + S.newSticker + '</div><p>ได้สติกเกอร์ใหม่!</p>' : ''}<p style="font-size:1.3rem">${S.rv ? 'จบเกมทบทวน' : S.fm ? 'จบเกมป้อนแครอท' : 'จบบทที่ ' + (S.li + 1)} ได้ ⭐ ${S.earned} ดวง</p></div>
        <div class="cl-row">${next ? '<button class="cl-btn grn" id="clNextL">บทต่อไป ▶</button>' : ''}${S.fm || S.rv ? '<button class="cl-btn org" id="clAgain">' + (S.fm ? '🥕' : '🎮') + ' เล่นอีกครั้ง</button>' : ''}<button class="cl-btn pur" id="clList">เลือกบทเรียน</button></div></div>`;
      on('#clNextL', () => { S.li++; S.i = 0; S.earned = 0; S.view = 'learn'; render(); speakItem(); });
      on('#clAgain', () => { if (S.fm) startFeed(); else GAMES[S.rg](S.room); });
      on('#clList', () => { S.view = S.rv ? 'rvmenu' : 'lessons'; render(); });
    }
  }
  function speakItem() { const x = lessonsOf(S.room)[S.li][S.i]; if (x.seq) sayAll(x.seq); else say(x.say, ROOMS[S.room].lang); }
  function askQ() { const q = S.qs[S.qi]; if (q.t.qseq) sayAll(q.t.qseq); else say(q.t.q, ROOMS[S.room].lang); }
  /* เกมป้อนแครอท: แตะแครอททีละชิ้น นับออกเสียง ให้ครบตามที่น้องขอ */
  function startFeed() { S.fm = true; S.rv = false; S.fq = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 5); S.fi = 0; S.earned = 0; nextFeed(); }
  function nextFeed() { S.n = S.fq[S.fi]; S.eaten = 0; S.lock = false; S.view = 'feed'; render(); askFeed(); }
  function askFeed() { sayAll([['น้องหิวแครอท ' + TN[S.n] + ' ชิ้นค่ะ', 'th-TH'], [NN[S.n - 1] + ' carrots, please!', 'en-US']]); }
  function feedTap(b) {
    if (S.eaten >= S.n) { say('อิ่มแล้วค่ะ พอแล้วนะ', 'th-TH'); return; }
    if (b.disabled) return;
    b.disabled = true; b.classList.add('eaten'); S.eaten++; $('#clCount').textContent = S.eaten;
    react('', 400, 'jump');
    if (S.eaten < S.n) { say(TN[S.eaten], 'th-TH'); return; }
    S.lock = true; addStars(1); S.earned++; react('happy', 2800, 'jump');
    sayAll([['ครบ ' + TN[S.n] + ' ชิ้นแล้ว! เก่งมากเลยค่ะ', 'th-TH'], [NN[S.n - 1] + '! Yummy!', 'en-US']]);
    setTimeout(() => {
      if (S.fi + 1 < S.fq.length) { S.fi++; nextFeed(); }
      else { addStars(2); S.earned += 2; S.view = 'done'; render(); say('เก่งที่สุดเลย! น้องอิ่มแล้วค่ะ', 'th-TH'); }
    }, 3200);
  }
  function startReview(k, g = 'b') {
    const pool = learned(k), all = ROOMS[k].items;
    S.room = k; S.rv = true; S.rg = g; S.fm = false; S.earned = 0; S.newSticker = null;
    S.qs = shuffle(pool).slice(0, 6).map(t => ({ t, o: shuffle([t, ...shuffle(all.filter(a => a !== t)).slice(0, g === 'l' ? 2 : 4)]) }));
    S.qi = 0; S.lock = false; S.view = 'quiz'; render();
  }
  const speakX = x => { if (x.seq) sayAll(x.seq); else say(x.say, ROOMS[S.room].lang); };
  const GAMES = { b: k => startReview(k, 'b'), l: k => startReview(k, 'l'), m: k => startMatch(k), s: k => startSeq(k), c: k => startMem(k), t: k => startTrace(k) };
  const begin = (k, g) => { S.room = k; S.rv = true; S.rg = g; S.fm = false; S.earned = 0; S.newSticker = null; S.lock = false; };
  function finish(msg) { addStars(2); S.earned += 2; S.view = 'done'; render(); say(msg, 'th-TH'); }
  /* เติมที่หายไป */
  function startSeq(k) {
    begin(k, 's'); const all = ROOMS[k].items;
    S.sq = shuffle(learned(k)).slice(0, 5).map(p => { const ix = all.indexOf(p), st = Math.max(0, Math.min(ix - 1 - Math.floor(Math.random() * 2), all.length - 4)), win = all.slice(st, st + 4);
      return { win, t: p, o: shuffle([p, ...shuffle(all.filter(a => !win.includes(a))).slice(0, 2)]) }; });
    S.qi = 0; S.view = 'seq'; render(); say('ตัวไหนหายไปคะ', 'th-TH');
  }
  function seqTap(b, q) {
    if (S.lock) return; const y = q.o[+b.dataset.j];
    if (y !== q.t) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); react('oops', 1000); say('ลองอีกทีนะคะ', 'th-TH'); return; }
    S.lock = true; b.classList.add('ok'); addStars(1); S.earned++; react('happy', 1500, 'jump');
    const qq = ov.querySelector('.cl-seq .q'); if (qq) { qq.textContent = y.c; qq.classList.add('got'); }
    speakX(y);
    setTimeout(() => { S.lock = false; if (S.qi + 1 < S.sq.length) { S.qi++; render(); say('ตัวไหนหายไปคะ', 'th-TH'); } else finish('เก่งที่สุดเลย! เติมครบแล้วค่ะ'); }, 1600);
  }
  /* จับคู่ไพ่ความจำ */
  function startMem(k) { begin(k, 'c'); S.mb = 0; nextMem(); }
  function nextMem() {
    const n = S.mb ? 4 : 3, pool = shuffle(learned(S.room)), rest = shuffle(ROOMS[S.room].items.filter(a => !pool.includes(a))), a = pool.concat(rest).slice(0, n);
    S.mp = null; S.mm = { n, cards: shuffle(a.flatMap(x => [{ c: x.c, t: 'L', x }, { c: x.c, t: 'P', x }])), open: [], got: 0, lock: false }; S.view = 'mem'; render();
  }
  function paintMem() { ov.querySelectorAll('[data-i]').forEach(b => { const cd = S.mm.cards[+b.dataset.i]; b.className = cd.done ? 'ok' : cd.up ? 'up' : ''; b.textContent = cd.up || cd.done ? (cd.t === 'L' ? cd.c : pic(cd.x)) : '🐰'; }); }
  function memTap(i) {
    const m = S.mm, cd = m.cards[i]; if (m.lock || cd.up || cd.done) return;
    cd.up = true; m.open.push(i); paintMem(); speakX(cd.x);
    if (m.open.length < 2) return;
    const [a, b] = m.open.map(j => m.cards[j]); m.open = [];
    if (a.c === b.c) {
      a.done = b.done = true; m.got++; addStars(1); S.earned++; react('happy', 900, 'jump'); paintMem();
      if (m.got === m.n) { m.lock = true; setTimeout(() => { if (S.mb < 1) { S.mb++; nextMem(); } else finish('เก่งที่สุดเลย! จับคู่ครบแล้วค่ะ'); }, 1400); }
    } else { m.lock = true; react('oops', 800); setTimeout(() => { a.up = b.up = false; m.lock = false; paintMem(); }, 1000); }
  }
  /* ลากตามรอยตัวอักษร */
  function startTrace(k) { begin(k, 't'); S.tq = shuffle(learned(k)).slice(0, 3); S.qi = 0; S.view = 'trace'; render(); }
  function nextTrace() { if (S.qi + 1 < S.tq.length) { S.qi++; render(); } else finish('เก่งที่สุดเลย! เขียนครบแล้วค่ะ'); }
  function initTrace() {
    const x = S.tq[S.qi], cv = $('#clCv'), card = cv.parentElement, txt = x.c;
    const myQ = S.qi;
    cv.style.width = cv.style.height = '1px';
    const size = Math.max(200, Math.floor(Math.min(card.clientWidth - 12, card.clientHeight - 12, 560))), dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.style.width = cv.style.height = size + 'px'; cv.width = cv.height = size * dpr;
    const ctx = cv.getContext('2d'), font = px => '700 ' + px + 'px Mali,"Noto Sans Thai",sans-serif';
    /* ขยายตัวอักษรให้เต็มช่อง (วัดขอบจริงของตัวอักษร) */
    const m0 = document.createElement('canvas').getContext('2d'); m0.font = font(100);
    const tm = m0.measureText(txt), bw = tm.actualBoundingBoxLeft + tm.actualBoundingBoxRight, bh = tm.actualBoundingBoxAscent + tm.actualBoundingBoxDescent;
    const k = bw > 0 && bh > 0 ? Math.min(size * 0.9 / bw, size * 0.9 / bh) : size * 0.008, fs = 100 * k;
    const px0 = (size - bw * k) / 2 + tm.actualBoundingBoxLeft * k, py0 = (size - bh * k) / 2 + tm.actualBoundingBoxAscent * k;
    const draw = (c, stroke) => { c.font = font(fs); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; if (stroke) c.strokeText(txt, px0, py0); c.fillText(txt, px0, py0); };
    const R = size * 0.08; /* รัศมีแปรง = พื้นที่ที่ถือว่าลากแล้ว (สีชมพูที่เห็นคือส่วนที่นับจริง) */
    const mk = document.createElement('canvas'); mk.width = mk.height = size; const mc = mk.getContext('2d'); mc.fillStyle = '#000'; draw(mc);
    const d = mc.getImageData(0, 0, size, size).data, pts = [];
    for (let yy = 3; yy < size; yy += 6) for (let xx = 3; xx < size; xx += 6) if (d[(yy * size + xx) * 4 + 3] > 128) pts.push({ x: xx, y: yy, c: false });
    const tk = document.createElement('canvas'); tk.width = tk.height = size; const tc = tk.getContext('2d'); tc.fillStyle = tc.strokeStyle = '#000'; tc.lineJoin = 'round'; tc.lineWidth = R * 1.1; draw(tc, true);
    const td = tc.getImageData(0, 0, size, size).data;
    const inTol = (px, py) => { const xx = Math.round(px), yy = Math.round(py); return xx >= 0 && yy >= 0 && xx < size && yy < size && td[(yy * size + xx) * 4 + 3] > 128; };
    const NEED = 0.94; let covered = 0, last = null, done = false, inn = 0, out = 0, warned = false;
    const dots = col => { ctx.fillStyle = col; pts.forEach(p => { if (col === '#ff65a5' || !p.c) { ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, 7); ctx.fill(); } }); };
    const ghost = () => { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, size, size); ctx.fillStyle = 'rgba(90,143,255,.35)'; draw(ctx); ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = R * 2; ctx.strokeStyle = '#ff65a5'; };
    ghost();
    const meter = () => { const m = $('#clTp'); if (m) m.style.width = Math.min(100, covered / Math.max(1, pts.length) / NEED * 100) + '%'; };
    const mark = (px, py) => { if (inTol(px, py)) inn++; else out++; for (const p of pts) if (!p.c && (p.x - px) * (p.x - px) + (p.y - py) * (p.y - py) <= R * R) { p.c = true; covered++; } };
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * size / r.width, (e.clientY - r.top) * size / r.height]; };
    const seg = (a, b) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (R / 2))); for (let i = 0; i <= n; i++) mark(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); };
    const check = () => {
      meter(); const frac = covered / Math.max(1, pts.length);
      if (frac >= 0.8 && !done) dots('#ff9e2c');
      if (frac < NEED || done) return;
      if (out / (inn + out) > 0.25) { if (!warned) { warned = true; say('ลากให้อยู่ในตัวอักษรนะคะ กดลบใหม่ได้เลย', 'th-TH'); } return; }
      done = true; dots('#ff65a5'); addStars(1); S.earned++; react('happy', 1500, 'jump'); speakX(x); setTimeout(() => { if (S.view === 'trace' && S.qi === myQ) nextTrace(); }, 2000);
    };
    cv.addEventListener('pointerdown', e => { if (done) return; cv.setPointerCapture(e.pointerId); last = pos(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(last[0] + 0.1, last[1]); ctx.stroke(); mark(last[0], last[1]); });
    cv.addEventListener('pointermove', e => { if (!last || done) return; const q = pos(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); seg(last, q); last = q; check(); });
    const up = () => { last = null; if (!done) check(); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    on('#clClr', () => { if (done) return; pts.forEach(p => p.c = false); covered = 0; inn = out = 0; warned = false; ghost(); meter(); });
    say(x.seq ? x.seq[0][0] : x.say, ROOMS[S.room].lang);
  }
  function startMatch(k) { S.room = k; S.rv = true; S.rg = 'm'; S.fm = false; S.mb = 0; S.earned = 0; S.newSticker = null; nextBoard(); }
  function nextBoard() {
    const pool = shuffle(learned(S.room)), rest = shuffle(ROOMS[S.room].items.filter(a => !pool.includes(a)));
    const a = pool.concat(rest).slice(0, 4);
    S.mp = { a, left: shuffle(a), right: shuffle(a), sel: null, got: 0 }; S.view = 'match'; render();
  }
  function matchTap(b) {
    const m = S.mp, c = b.dataset.r;
    if (b.disabled) return;
    if (!m.sel) { say('แตะตัวอักษรก่อนนะคะ', 'th-TH'); return; }
    if (m.sel !== c) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); react('oops', 1000); say('ลองอีกทีนะคะ', 'th-TH'); return; }
    ov.querySelectorAll('[data-L="' + c + '"],[data-R="' + c + '"]').forEach(o => { o.disabled = true; o.classList.remove('sel'); o.classList.add('ok'); });
    m.sel = null; m.got++; addStars(1); S.earned++; react('happy', 900, 'jump'); say('เก่งมากเลยค่ะ!', 'th-TH');
    if (m.got < 4) return;
    setTimeout(() => {
      if (S.mb + 1 < 2) { S.mb++; nextBoard(); }
      else { addStars(2); S.earned += 2; S.view = 'done'; render(); say('เก่งที่สุดเลย! ทบทวนเสร็จแล้วค่ะ', 'th-TH'); }
    }, 1500);
  }
  function startQuiz() {
    const L = lessonsOf(S.room)[S.li], all = ROOMS[S.room].items;
    S.qs = shuffle(L).map(t => ({ t, o: shuffle([t, ...shuffle(all.filter(a => a !== t)).slice(0, 2)]) }));
    S.qi = 0; S.lock = false; S.fm = false; S.rv = false; S.view = 'quiz'; render();
  }
  function answer(btn, q) {
    if (S.lock) return;
    const y = q.o[+btn.dataset.j];
    if (y === q.t) {
      S.lock = true;
      btn.classList.add('ok'); addStars(1); S.earned++; react('happy', 1500, 'jump'); if (S.rv) sfx('pop');
      say('เก่งมากเลยค่ะ!', 'th-TH');
      setTimeout(() => {
        S.lock = false;
        if (S.qi + 1 < S.qs.length) { S.qi++; render(); }
        else { addStars(2); S.earned += 2; S.newSticker = null; if (!S.rv) { prog.ml = today(); save(); } if (!S.rv && !prog[S.room].includes(S.li)) { prog[S.room].push(S.li); save(); S.newSticker = stickerOf(S.room, S.li); } S.view = 'done'; render(); say('เก่งที่สุดเลย! จบบทเรียนแล้วค่ะ', 'th-TH'); }
      }, 1400);
    } else { btn.classList.remove('no'); void btn.offsetWidth; btn.classList.add('no'); react('oops', 1000); say('ลองอีกทีนะคะ', 'th-TH'); }
  }

  const sky = document.createElement('div');
  sky.id = 'clSky'; sky.hidden = true;
  sky.innerHTML = ['☁️:6%:3.2rem:22s:0', '⭐:80%:2rem:9s:2', '🎈:22%:2.6rem:16s:5', '☁️:62%:4rem:28s:9', '🌈:40%:3rem:34s:3', '✨:92%:1.8rem:7s:1', '🦋:10%:2rem:20s:6'].map(x => { const [e, l, z, d, y] = x.split(':'); return '<span style="left:' + l + ';font-size:' + z + ';animation-duration:' + d + ';animation-delay:-' + y + 's">' + e + '</span>'; }).join('');
  document.body.insertBefore(sky, ov);
  /* ---------- สลับโหมด ---------- */
  function open() {
    try { if (hasTTS) speechSynthesis.cancel(); } catch (e) {}
    touchDay(); sky.hidden = false; S.view = 'home'; ov.hidden = false; document.body.classList.add('in-class'); ov.scrollTop = 0; render();
    setTimeout(() => say(prog.streak > 1 ? 'สวัสดีค่ะ! หนูมาเรียนติดต่อกัน ' + prog.streak + ' วันแล้วนะคะ เก่งมากเลย' : 'สวัสดีค่ะ วันนี้เรามาเรียนกันนะคะ', 'th-TH'), 250);
  }
  function close() {
    try { if (hasTTS) speechSynthesis.cancel(); } catch (e) {}
    ov.hidden = true; sky.hidden = true; document.body.classList.remove('in-class');
  }
  ov.addEventListener('click', e => {
    const b = e.target.closest('.clb'); if (!b) return;
    react('happy', 1400, 'jump');
    const h = document.createElement('span'); h.className = 'cl-heart'; h.textContent = '💖';
    const r = b.getBoundingClientRect(); h.style.left = (r.left + r.width / 2) + 'px'; h.style.top = r.top + 'px';
    ov.appendChild(h); setTimeout(() => h.remove(), 1100);
    say(TICKLE[tk++ % TICKLE.length], 'th-TH');
  });
  const btn = document.getElementById('classBtn');
  if (btn) btn.addEventListener('click', open);
  document.addEventListener('visibilitychange', () => { if (document.hidden && hasTTS) speechSynthesis.cancel(); });
})();
