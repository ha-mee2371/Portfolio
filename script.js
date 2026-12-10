/* =========================================================
   PORTFOLIO COZY DINER — 全体の動き
   ---------------------------------------------------------
   よく触るところ
   ・メニューの名前や説明文 …… SECTIONS
   ・WORKS の作品 ………………… WORKS
   ・ABOUT の中身 ………………… ABOUT
   ・データの読み込み先 ………… DATA
   ========================================================= */
'use strict';

/* ---------- メニュー（並び順もこのまま） ---------- */
const SECTIONS = [
  { id: 'about', label: 'ABOUT', sub: '自己紹介', desc: '' },
  { id: 'works', label: 'WORKS', sub: '勉強の成果物など', desc: '学んだ基礎知識をアウトプットするために、たまに成果物を制作しています。' },
  { id: 'study', label: 'STUDY NOTES', sub: '勉強内容の備忘録', desc: 'お勉強用デジタルノートです。基本アナログで勉強するマンなので、ここに載せているのは一部だけです。検索でたどり着いた方はご注意ください。' },
  { id: 'library', label: 'LIBRARY', sub: 'お気に入りの読了本', desc: 'Amazonに飛べます。' },
  { id: 'tea', label: 'TEA LOG', sub: '茶葉購入の備忘録', desc: '主に紅茶。香りの良いお茶が好み。' },
  { id: 'hami', label: 'Hami-Dori', sub: 'はみ撮りdeath！', desc: 'USJで買ったハミクマ4,400円号との思い出集です。いわゆる「ぬい撮り」「推し活」と呼ばれるものです。たまに違う子も出てきます。', photo: true },
  { id: 'snap', label: 'SNAP', sub: '日常の切り取り', desc: '私の映えは、誰かの非映え。', photo: true },
  { id: 'jsdf', label: 'JSDF SNAP', sub: '生きる金属', desc: 'フレンドシップデーや航空祭など、自衛隊のイベントで撮った写真です。たまに違うのもあります。', photo: true },
  { id: 'travel', label: 'TRAVEL MAP', sub: '私の聖地', desc: '基本的に写真付きで残していますが、個人情報が写り込んだ写真しかない場合などは、NO IMAGEにしています。' }
];

/* ---------- データの読み込み先（今までと同じリポジトリ） ---------- */
const RAW = 'https://raw.githubusercontent.com/ha-mee2371/';
const DATA = {
  snap: { base: RAW + 'Portfolio_SNAP/main/', json: 'snap.json' },
  jsdf: { base: RAW + 'Portfolio_JSDF_SNAP/main/', json: 'snap.json' },
  hami: { base: RAW + 'Portfolio_Hamidori/main/', json: 'snap.json' },
  tea: { base: RAW + 'Portfolio_TEA/main/', json: 'tea.json' },
  travel: { base: RAW + 'Portfolio_TRAVEL/main/', json: 'travel.json' },
  books: { base: RAW + 'Portfolio_Books/main/', json: 'books.json' },
  articles: 'https://ha-mee2371.github.io/Portfolio_Report/kore_mo_hensyu_suru.js',
  openbd: 'https://api.openbd.jp/v1/get?isbn='
};
const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

/* ---------- WORKS（作品を足すときはここに追加） ---------- */
const WORKS = [
  {
    title: 'くもぼうやの文字投げミニゲーム',
    desc: 'くもぼうやが文字をゴールへシュートして遊ぶ物理演算アクションゲーム！',
    tags: ['C#', 'HTML5', 'Unity 6', 'Unity Leaderboards', 'Firebase', 'Visual Studio Code 1.118.1', 'GitHub', 'WebGLInput (by kou-yeung)', 'Google AI (Gemini)'],
    url: 'https://ha-mee2371.github.io/Portfolio_Kumobouya_MojiNage_MiniGame/',
    playable: true
  },
  {
    title: 'HTMLで記事を書きたいっ！',
    desc: '文章に <h2> や <p> などのタグを付けて、HTMLにするサイト。',
    tags: ['HTML5', 'CSS3', 'JavaScript (Vanilla)', 'GitHub', 'Visual Studio Code'],
    url: 'https://ha-mee2371.github.io/HTML-Writer/',
    playable: true
  },
  {
    title: '【PWA】自己管理アプリ',
    desc: '自分専用のPWAを制作した日記です。',
    tags: ['HTML5', 'CSS3', 'JavaScript (Vanilla)', 'PWA', 'Gemini API', 'Vercel', 'GitHub', 'Visual Studio Code'],
    url: 'https://ha-mee2371.github.io/Portfolio_Report/notes/DashBoard.html',
    playable: false
  }
];

/* ---------- ABOUT ---------- */
const ABOUT = {
  intro: '老人ホームに入った時に、人生を一気見できる場所が欲しいと思ってこのサイトを作成しました。今後は"走馬灯は自分で作るタイプ"を名乗っていきます。ゆるゆる気ままに更新中。思い出したときに覗きに来てね♡',
  profile: [['NAME', 'ha-mee2371'], ['AGE', '20+'], ['MBTI', 'INFJ-T'], ['LOCATION', 'Japan']],
  favorites: [
    ['LIKE', '一眼レフ / USJ / お茶 / 読書'],
    ['GAME', 'Gogh / American Truck Simulator / どうぶつの森シリーズ'],
    ['MUSIC', 'Gloria Groove / Aesthetic Perfection etc...'],
    ['CHARACTER', 'シナモロール / くま🐻 etc…']
  ],
  table: 'TABLE 96',
  note: '※当サイトは個人のポートフォリオサイトです。実在の飲食店等とは一切関係ありません。'
};

const STUDY_CATEGORIES = ['C#', 'FE', 'IP', 'Other'];
const RANKS = { 1: 'REPEAT!', 2: 'GOOD!', 3: 'NOT FOR ME' };
const GITHUB_URL = 'https://github.com/ha-mee2371/Portfolio';

/* =========================================================
   小さな道具
   ========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PHONE_QUERY = '(max-width: 819px), (max-width: 1199px) and (orientation: portrait)';
const isPhone = () => window.matchMedia(PHONE_QUERY).matches;
const sectionById = (id) => SECTIONS.find((s) => s.id === id);

function fullUrl(base, path) {
  if (!path || !String(path).trim()) return '';
  const p = String(path).trim();
  if (/^https?:\/\//.test(p)) return p;
  return base + encodeURI(p.replace(/^\//, ''));
}
function hasImage(path) {
  const p = String(path || '').trim();
  return p !== '' && !p.endsWith('/');
}

const jsonCache = {};
function getJSON(url) {
  if (!jsonCache[url]) {
    jsonCache[url] = fetch(url).then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).catch((e) => { delete jsonCache[url]; throw e; });
  }
  return jsonCache[url];
}
const loaded = {};
function loadScript(src) {
  if (!loaded[src]) {
    loaded[src] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => { delete loaded[src]; reject(new Error('load failed')); };
      document.head.appendChild(s);
    });
  }
  return loaded[src];
}
function loadCss(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = href;
  document.head.appendChild(l);
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const errorMsg = (label) => `<p class="state-msg">${esc(label)} LOAD ERROR</p>`;
const loadingMsg = '<p class="state-msg">LOADING...</p>';
const ARROW_OUT = '<svg class="note-arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M6 3 H15 V12 M15 3 L4 14" fill="none" stroke="currentColor" stroke-width="2"></path></svg>';
const ICON_PREV = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M9 2 L4 7 L9 12" fill="none" stroke="currentColor" stroke-width="2"></path></svg>';
const ICON_NEXT = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M5 2 L10 7 L5 12" fill="none" stroke="currentColor" stroke-width="2"></path></svg>';
const ICON_CLOSE = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3 L13 13 M13 3 L3 13" fill="none" stroke="currentColor" stroke-width="2.5"></path></svg>';
const ICON_PAUSE = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 2 H6 V12 H3 Z M8 2 H11 V12 H8 Z" fill="currentColor"></path></svg>';
const ICON_PLAY = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1 L12 7 L3 13 Z" fill="currentColor"></path></svg>';
const PIN = (fill) => `<svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true"><path class="pin-fill" d="M1 7 C1 0 13 0 13 7 C13 12 7 15 7 17 C7 15 1 12 1 7 Z" fill="${fill}"></path></svg>`;

/* =========================================================
   空（時間で色が変わる）
   ========================================================= */
function skyMode() {
  const h = new Date().getHours();
  if (h >= 7 && h < 16) return 'day';
  if ((h >= 5 && h < 7) || (h >= 16 && h < 19)) return 'evening';
  return 'night';
}
const SKY_COLOR = { day: '#cfe3ee', evening: '#f2cdb0', night: '#9fa7c4' };

function skyDefs(id, color) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="1"></stop><stop offset="0.55" stop-color="${color}" stop-opacity="0.5"></stop><stop offset="1" stop-color="${color}" stop-opacity="0"></stop></linearGradient>`;
}
const CLOUD = '<ellipse cx="0" cy="0" rx="36" ry="11"></ellipse><circle cx="-12" cy="-7" r="12"></circle><circle cx="9" cy="-10" r="15"></circle>';
const SPARK = 'M0 -7 L1.6 -1.6 L7 0 L1.6 1.6 L0 7 L-1.6 1.6 L-7 0 L-1.6 -1.6 Z';
function cloud(x, y, s, delay) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="puni" style="animation-delay:${delay}s">${CLOUD}</g></g>`;
}
function crow(x, y, w, delay) {
  const h = w / 2;
  return `<path class="pata" style="animation-delay:${delay}s" d="M${x} ${y} q${h / 2} -${h / 2} ${h} 0 q${h / 2} -${h / 2} ${h} 0"></path>`;
}
function star(x, y, r, delay) {
  return `<circle class="tw" style="animation-delay:${delay}s" cx="${x}" cy="${y}" r="${r}"></circle>`;
}
function sparkle(x, y, s, delay) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path class="kira" style="animation-delay:${delay}s" d="${SPARK}"></path></g>`;
}
function skyLayer(mode, parts) {
  const op = (m) => (mode === m ? 1 : 0);
  return `<g opacity="${op('day') * 0.9}" fill="#ffffff">${parts.clouds}</g>`
    + `<g opacity="${op('evening') * 0.75}" fill="none" stroke="#4a4040" stroke-width="${parts.crowWidth}" stroke-linecap="round" stroke-linejoin="round">${parts.crows}</g>`
    + `<g opacity="${op('night') * 0.95}" fill="#fffdf4">${parts.stars}</g>`;
}

/* ---------- PC の外観（W = 画面の横幅、建物は右寄せ） ---------- */
function pcSceneSvg(W, mode) {
  const dx = W - 1440;
  const color = SKY_COLOR[mode];
  const left = skyLayer(mode, {
    clouds: cloud(150, 58, 1, 0) + cloud(470, 88, 0.75, 2.7),
    crows: crow(400, 64, 26, 0) + crow(436, 48, 20, 1.9),
    stars: star(90, 30, 1.8, 0) + star(210, 70, 1.4, 1.3) + star(330, 24, 2, 2.6) + star(470, 58, 1.4, 3.9) + star(600, 20, 1.8, 0.4) + sparkle(260, 38, 1, 0),
    crowWidth: 2.4
  });
  const right = skyLayer(mode, {
    clouds: cloud(1390, 50, 0.9, 5.4),
    crows: crow(1366, 60, 24, 3.8),
    stars: star(760, 46, 1.4, 1.7) + star(900, 18, 1.8, 3) + star(1040, 60, 1.4, 4.3) + star(1180, 26, 2, 0.8) + star(1310, 72, 1.4, 2.1) + star(1330, 104, 1.8, 3.4) + sparkle(1370, 40, 0.8, 2.3),
    crowWidth: 2.4
  });
  const mullions = [650, 760, 870, 980, 1090, 1340].map((x) => `<rect x="${x}" y="410" width="6" height="150" fill="#cfc8bb"></rect>`).join('');
  const glare = [[568, 620, 632, 580], [590, 642, 646, 594], [774, 826, 838, 786], [796, 848, 852, 800], [994, 1046, 1058, 1006], [1016, 1068, 1072, 1020], [1354, 1406, 1418, 1366], [1376, 1428, 1432, 1380]]
    .map(([a, b, c, d]) => `<polygon points="${a},560 ${b},410 ${c},410 ${d},560" fill="#3a3a3a"></polygon>`).join('');
  return `<svg width="${W}" height="810" viewBox="0 0 ${W} 810">
<defs>${skyDefs('pc-sky', color)}
<pattern id="pc-ck" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#faf6ee"></rect><rect width="12" height="12" fill="#1a1a1a"></rect><rect x="12" y="12" width="12" height="12" fill="#1a1a1a"></rect></pattern>
<clipPath id="pc-bd"><rect x="556" y="360" width="884" height="330"></rect></clipPath>
</defs>
<rect x="0" y="0" width="${W}" height="810" fill="#faf6ee"></rect>
<rect x="0" y="0" width="${W}" height="150" fill="url(#pc-sky)"></rect>
${left}
<rect x="0" y="690" width="${W}" height="22" fill="#e6ddcc"></rect>
<rect x="0" y="712" width="${W}" height="98" fill="#262626"></rect>
<g transform="translate(${dx} 0)">
${right}
<rect x="536" y="296" width="910" height="58" fill="#cc2222" stroke="#1a1a1a" stroke-width="4"></rect>
<rect x="538" y="320" width="904" height="6" fill="#faf6ee"></rect>
<rect x="536" y="354" width="910" height="8" fill="#1a1a1a"></rect>
<rect x="556" y="360" width="884" height="330" fill="#ebe7df"></rect>
<g clip-path="url(#pc-bd)">
<rect x="556" y="372" width="884" height="3" fill="#cfc8bb"></rect>
<rect x="556" y="382" width="884" height="3" fill="#cfc8bb"></rect>
<rect x="556" y="410" width="884" height="150" fill="#1a1a1a"></rect>
${mullions}${glare}
<rect x="556" y="572" width="884" height="3" fill="#cfc8bb"></rect>
<rect x="556" y="600" width="884" height="64" fill="#cc2222"></rect>
<rect x="556" y="664" width="884" height="26" fill="url(#pc-ck)"></rect>
</g>
<rect x="556" y="360" width="20" height="330" fill="#cfc8bb" stroke="#1a1a1a" stroke-width="3"></rect>
<rect x="610" y="605" width="180" height="54" rx="27" fill="#1a1a1a"></rect>
<rect x="618" y="613" width="164" height="38" rx="19" fill="#faf6ee" stroke="#cc2222" stroke-width="2.5"></rect>
<text x="700" y="637" text-anchor="middle" font-family="Special Elite, serif" font-size="15" fill="#1a1a1a">by <tspan fill="#cc2222">ha-mee2371</tspan></text>
<circle cx="614" cy="632" r="2.5" fill="#cfc8bb"></circle>
<circle cx="786" cy="632" r="2.5" fill="#cfc8bb"></circle>
<rect x="1132" y="392" width="196" height="298" fill="#cfc8bb" stroke="#1a1a1a" stroke-width="3"></rect>
<rect x="1146" y="406" width="80" height="284" fill="#2a2a2a"></rect>
<rect x="1234" y="406" width="80" height="284" fill="#2a2a2a"></rect>
<polygon points="1150,690 1208,406 1220,406 1162,690" fill="#3a3a3a"></polygon>
<polygon points="1172,690 1222,446 1225,446 1176,690" fill="#3a3a3a"></polygon>
<polygon points="1238,690 1296,406 1308,406 1250,690" fill="#3a3a3a"></polygon>
<polygon points="1260,690 1310,446 1313,446 1264,690" fill="#3a3a3a"></polygon>
<rect x="1214" y="520" width="6" height="60" rx="3" fill="#faf6ee"></rect>
<rect x="1240" y="520" width="6" height="60" rx="3" fill="#faf6ee"></rect>
</g>
</svg>`;
}

/* ---------- スマホのヘッダー（W = 横幅、ドアは右端） ---------- */
function phSceneSvg(W, mode) {
  const color = SKY_COLOR[mode];
  const door = W - 98;
  const right = W - 390;
  const sky = skyLayer(mode, {
    clouds: cloud(34, 46, 0.6, 0) + cloud(356 + right, 34, 0.5, 2.7),
    crows: crow(18, 50, 20, 0) + crow(340 + right, 34, 16, 1.9),
    stars: star(22, 20, 1.5, 0) + star(52, 58, 1.2, 1.3) + star(344 + right, 22, 1.6, 2.6) + star(372 + right, 60, 1.2, 3.9) + sparkle(46, 30, 0.7, 0),
    crowWidth: 2
  });
  let mullions = '';
  for (let x = 120; x < door - 20; x += 110) mullions += `<rect x="${x}" y="126" width="4" height="46" fill="#cfc8bb"></rect>`;
  return `<svg width="${W}" height="222" viewBox="0 0 ${W} 222">
<defs>${skyDefs('ph-sky', color)}
<pattern id="ph-ck" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#faf6ee"></rect><rect width="6" height="6" fill="#1a1a1a"></rect><rect x="6" y="6" width="6" height="6" fill="#1a1a1a"></rect></pattern>
</defs>
<rect x="0" y="0" width="${W}" height="222" fill="#faf6ee"></rect>
<rect x="0" y="0" width="${W}" height="90" fill="url(#ph-sky)"></rect>
${sky}
<rect x="-2" y="96" width="${W + 4}" height="22" fill="#cc2222" stroke="#1a1a1a" stroke-width="3"></rect>
<rect x="0" y="105" width="${W}" height="3" fill="#faf6ee"></rect>
<rect x="0" y="118" width="${W}" height="98" fill="#ebe7df"></rect>
<rect x="0" y="126" width="${W}" height="46" fill="#1a1a1a"></rect>
${mullions}
<polygon points="20,172 38,126 44,126 26,172" fill="#3a3a3a"></polygon>
<polygon points="140,172 158,126 164,126 146,172" fill="#3a3a3a"></polygon>
<rect x="${door}" y="122" width="72" height="94" fill="#cfc8bb" stroke="#1a1a1a" stroke-width="2"></rect>
<rect x="${door + 6}" y="128" width="29" height="88" fill="#2a2a2a"></rect>
<rect x="${door + 37}" y="128" width="29" height="88" fill="#2a2a2a"></rect>
<polygon points="${door + 8},216 ${door + 26},128 ${door + 31},128 ${door + 13},216" fill="#3a3a3a"></polygon>
<polygon points="${door + 39},216 ${door + 57},128 ${door + 62},128 ${door + 44},216" fill="#3a3a3a"></polygon>
<rect x="${door + 30}" y="160" width="3" height="22" rx="1.5" fill="#faf6ee"></rect>
<rect x="${door + 40}" y="160" width="3" height="22" rx="1.5" fill="#faf6ee"></rect>
<rect x="0" y="178" width="${door}" height="26" fill="#cc2222"></rect>
<rect x="0" y="204" width="${door}" height="12" fill="url(#ph-ck)"></rect>
<rect x="${door + 72}" y="178" width="26" height="26" fill="#cc2222"></rect>
<rect x="${door + 72}" y="204" width="26" height="12" fill="url(#ph-ck)"></rect>
<rect x="72" y="179" width="148" height="24" rx="12" fill="#1a1a1a"></rect>
<rect x="76" y="183" width="140" height="16" rx="8" fill="#faf6ee" stroke="#cc2222" stroke-width="2"></rect>
<text x="146" y="195" text-anchor="middle" font-family="Special Elite, serif" font-size="11" fill="#1a1a1a">by <tspan fill="#cc2222">ha-mee2371</tspan></text>
<rect x="0" y="216" width="${W}" height="6" fill="#1a1a1a"></rect>
</svg>`;
}

/* =========================================================
   レイアウト（画面の大きさに合わせる）
   ========================================================= */
const layoutState = { pcW: 0, pcS: 1, mode: '' };

function layoutPC() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let s = vh / 810;
  let W = vw / s;
  if (W < 1180) { W = 1180; s = vw / 1180; }
  W = Math.ceil(W);
  const mode = skyMode();
  const stage = $('#pc-stage');
  stage.style.width = W + 'px';
  stage.style.transform = `scale(${s})`;
  $('#pc').style.height = Math.max(vh, 810 * s) + 'px';
  if (W !== layoutState.pcW || mode !== layoutState.mode) $('#pc-scene').innerHTML = pcSceneSvg(W, mode);
  const dx = W - 1440;
  $('#pc-sign').style.left = (700 + dx) + 'px';
  $('#pc-open').style.left = (1000 + dx) + 'px';
  $('#pc-plate').style.left = (610 + dx) + 'px';
  layoutState.pcW = W;
  layoutState.pcS = s;
  const panel = $('#panel');
  const pw = Math.min(W - 490, 1200);
  // 中身も画面の大きさに合わせて拡大・縮小する（4Kなどの大きい画面で中身だけ小さくならないように）
  panel.style.zoom = s;
  panel.style.left = '430px';
  panel.style.top = '96px';
  panel.style.width = pw + 'px';
  panel.style.height = '666px';
}

let phW = 0;
function layoutPhone() {
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const s = Math.min(vw / 390, 1.35);
  const W = Math.ceil(vw / s);
  const mode = skyMode();
  const stage = $('#ph-stage');
  stage.style.width = W + 'px';
  stage.style.transform = `scale(${s})`;
  $('.ph-header').style.height = (222 * s) + 'px';
  if (W !== phW || mode !== layoutState.mode) $('#ph-scene').innerHTML = phSceneSvg(W, mode);
  $('#ph-sign').style.left = (W / 2 - 125) + 'px';
  phW = W;
}

function layout() {
  if (isPhone()) layoutPhone(); else layoutPC();
  layoutState.mode = skyMode();
}

/* =========================================================
   メニュー
   ========================================================= */
function buildMenus() {
  const html = SECTIONS.map((s) => `<li><a class="menu-item" href="#${s.id}" data-id="${s.id}"><span class="menu-name">${esc(s.label)}</span><span class="menu-sub">${esc(s.sub)}</span></a></li>`).join('');
  $('#pc-menu').innerHTML = html;
  $('#ph-menu').innerHTML = html;
  document.querySelectorAll('.menu-item').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (current.id) {
        // 中身を開いたまま別のメニューを選んだときは、履歴を積まずに入れ替える
        // （×や「戻る」がいつでも1回でメニューに戻るように）
        e.preventDefault();
        if (a.dataset.id === current.id) return;
        history.replaceState(null, '', '#' + a.dataset.id);
        route();
      } else {
        openedFromMenu = true;
      }
    });
  });
}
function markMenu(id) {
  document.querySelectorAll('.menu-item').forEach((a) => {
    a.classList.toggle('is-active', a.dataset.id === id);
    if (a.dataset.id === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

/* =========================================================
   画面の切り替え（#tea などのアドレスで開く）
   ========================================================= */
let openedFromMenu = false;
let current = { id: '', phone: null };
let cleanup = null;

function currentId() {
  const id = decodeURIComponent(location.hash.replace(/^#/, ''));
  return sectionById(id) ? id : '';
}

function route() {
  const id = currentId();
  const phone = isPhone();
  if (id === current.id && phone === current.phone) return;
  stopSlideshow(false);
  if (cleanup) { cleanup(); cleanup = null; }
  current = { id, phone };
  markMenu(id);
  const sec = sectionById(id);

  $('#pc-stage').classList.toggle('is-open', !!sec && !phone);
  $('#panel').hidden = !(sec && !phone);
  $('#ph-home').hidden = !!(sec && phone);
  $('#ph-screen').hidden = !(sec && phone);

  if (!sec) {
    document.title = 'PORTFOLIO COZY DINER🥤🍔';
    return;
  }
  document.title = sec.label + ' - PORTFOLIO COZY DINER🥤🍔';
  const pre = phone ? 'ph' : 'panel';
  $(`#${pre}-title`).textContent = sec.label;
  // 説明文は「。」ごとのまとまりで改行されるようにする
  $(`#${pre}-desc`).innerHTML = sec.desc.split(/(?<=。)/).map((t) => `<span class="desc-part">${esc(t)}</span>`).join('');
  const root = phone ? $('#ph-screen') : $('#panel');
  root.querySelectorAll('[data-slideshow]').forEach((b) => { b.hidden = !sec.photo; });
  const body = $(`#${pre}-body`);
  body.scrollTop = 0;
  if (phone) window.scrollTo(0, 0);
  if (!phone) {
    const panel = $('#panel');
    panel.style.animation = 'none';
    void panel.offsetWidth;
    panel.style.animation = '';
  }
  cleanup = RENDER[id](body, { phone, scroller: phone ? null : body }) || null;
}

function closeSection() {
  if (openedFromMenu && history.length > 1) {
    openedFromMenu = false;
    history.back();
  } else {
    history.replaceState(null, '', location.pathname + location.search);
    route();
  }
}

/* =========================================================
   各ページの中身
   ========================================================= */
const RENDER = {};

/* ---------- ABOUT ---------- */
RENDER.about = (el) => {
  let zig = '1,0';
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let x = 1, down = true; x < 619; down = !down) {
    x = Math.min(619, x + 5 + Math.round(rnd() * 9));
    zig += ` ${x},${down ? 4 + Math.round(rnd() * 7) : Math.round(rnd() * 2)}`;
  }
  zig += ' 619,0';
  el.innerHTML = `<div class="receipt-wrap"><div class="receipt">
<div class="receipt-top"><span class="receipt-title">PORTFOLIO <em>COZY DINER</em></span><span class="receipt-table">${esc(ABOUT.table)}</span></div>
<p class="receipt-intro">${esc(ABOUT.intro)}</p>
<p class="receipt-head">PROFILE</p>
<dl class="receipt-profile">${ABOUT.profile.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="receipt-head">FAVORITES</p>
<dl>${ABOUT.favorites.map(([k, v]) => `<div class="receipt-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="receipt-thanks">THANK YOU! COME AGAIN</p>
<p class="receipt-note">${esc(ABOUT.note)}</p>
</div><svg class="receipt-edge" viewBox="0 0 620 12" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 ${zig} 620,0" fill="#fff"></polygon><polyline points="${zig}" fill="none" stroke="#1a1a1a" stroke-width="2"></polyline></svg></div>`;
};

/* ---------- WORKS ---------- */
RENDER.works = (el) => {
  el.innerHTML = `<div class="works-grid">${WORKS.map((w) => `<article class="work-card${w.playable ? ' is-playable' : ''}">
${w.playable ? '<span class="sticky-note">PLAYABLE</span>' : ''}
<h3 class="work-title">${esc(w.title)}</h3>
<p class="work-desc">${esc(w.desc)}</p>
<p class="work-tags">${w.tags.map(esc).join(' / ')}</p>
<a class="work-open" href="${esc(w.url)}" target="_blank" rel="noopener">OPEN PAGE ${ARROW_OUT}</a>
</article>`).join('')}</div>`;
};

/* ---------- 絞り込みボタン（押しても横スクロールの位置はそのまま） ---------- */
function setupChips(el, names, label, onPick) {
  el.innerHTML = `<div class="chips" role="group" aria-label="${esc(label)}">${names.map((n, i) => `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" data-name="${esc(n)}" aria-pressed="${i === 0}">${esc(n)}</button>`).join('')}</div><div class="chip-result"></div>`;
  const chips = [...el.querySelectorAll('.chip')];
  chips.forEach((b) => b.addEventListener('click', () => {
    chips.forEach((c) => {
      const on = c === b;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on);
    });
    onPick(b.dataset.name);
  }));
  return el.querySelector('.chip-result');
}

/* ---------- STUDY NOTES ---------- */
RENDER.study = (el) => {
  el.innerHTML = loadingMsg;
  let alive = true;
  loadScript(DATA.articles).then(() => {
    if (!alive) return;
    let list = [];
    try { list = Array.isArray(articles) ? articles : []; } catch (e) { list = []; }
    const cats = STUDY_CATEGORIES.slice();
    list.forEach((a) => { if (a.category && !cats.includes(a.category)) cats.push(a.category); });
    const draw = (filter) => {
      const shown = list.filter((a) => filter === 'ALL' || a.category === filter);
      result.innerHTML = `<ul class="note-list">${shown.map((a) => `<li><a class="note-link" href="${esc(a.url)}" target="_blank" rel="noopener">
<span class="note-cat">${esc(a.category)}</span>
<span class="note-main"><span class="note-title">${esc(a.title)}</span><span class="note-desc">${esc(a.desc)}</span></span>${ARROW_OUT}</a></li>`).join('')}</ul>
${shown.length ? '' : '<p class="state-msg">NO NOTES</p>'}`;
    };
    const result = setupChips(el, ['ALL', ...cats], 'カテゴリで絞り込み', draw);
    draw('ALL');
  }).catch(() => { if (alive) el.innerHTML = errorMsg('NOTES'); });
  return () => { alive = false; };
};

/* ---------- LIBRARY ---------- */
RENDER.library = (el) => {
  el.innerHTML = loadingMsg;
  let alive = true;
  getJSON(DATA.books.base + DATA.books.json).then((books) => {
    if (!alive) return;
    if (!Array.isArray(books) || !books.length) { el.innerHTML = '<p class="state-msg">NO BOOKS FOUND</p>'; return; }
    el.innerHTML = `<div class="book-grid">${books.map((b, i) => {
      const cover = b.coverUrl ? `<img src="${esc(b.coverUrl)}" alt="" loading="lazy">` : '<span class="no-image">NO IMAGE</span>';
      return `<a class="book" data-i="${i}" href="${esc(b.amazonUrl || '#')}" target="_blank" rel="noopener noreferrer" aria-label="本"><span class="book-cover">${cover}</span></a>`;
    }).join('')}</div>`;
    const isbns = books.map((b) => String(b.isbn || '').replace(/-/g, '')).filter(Boolean);
    if (!isbns.length) return;
    getJSON(DATA.openbd + isbns.join(',')).then((bd) => {
      if (!alive || !Array.isArray(bd)) return;
      const map = {};
      bd.forEach((item) => { if (item && item.summary) map[item.summary.isbn] = item.summary; });
      books.forEach((b, i) => {
        const sum = map[String(b.isbn || '').replace(/-/g, '')];
        const a = el.querySelector(`.book[data-i="${i}"]`);
        if (!a || !sum) return;
        const title = sum.title || b.title || '';
        a.setAttribute('aria-label', title);
        a.title = title;
        const img = a.querySelector('img');
        if (img) img.alt = title;
        else if (sum.cover) a.querySelector('.book-cover').innerHTML = `<img src="${esc(sum.cover)}" alt="${esc(title)}" loading="lazy">`;
        else a.querySelector('.no-image').textContent = title || 'NO IMAGE';
      });
    }).catch(() => {});
  }).catch(() => { if (alive) el.innerHTML = errorMsg('LIBRARY'); });
  return () => { alive = false; };
};

/* ---------- TEA LOG ---------- */
RENDER.tea = (el) => {
  el.innerHTML = loadingMsg;
  let alive = true;
  getJSON(DATA.tea.base + DATA.tea.json).then((teas) => {
    if (!alive) return;
    const brands = [...new Set(teas.map((t) => t.brand || 'OTHER'))]
      .sort((a, b) => (a === 'OTHER') - (b === 'OTHER') || a.localeCompare(b, 'ja', { sensitivity: 'base' }));
    const draw = (filter) => {
      const shown = teas.filter((t) => filter === 'ALL' || (t.brand || 'OTHER') === filter);
      result.innerHTML = `<ul class="tea-list">${shown.map((t) => {
        const src = hasImage(t.coverUrl) ? fullUrl(DATA.tea.base, t.coverUrl) : '';
        const thumb = src
          ? `<button type="button" class="tea-thumb" data-src="${esc(src)}" aria-label="${esc(t.title)}の写真を拡大"><img src="${esc(src)}" alt="" loading="lazy"></button>`
          : '<span class="tea-thumb no-image">NO IMAGE</span>';
        return `<li class="tea-item">${thumb}<span class="tea-main">
<span class="tea-line"><span class="tea-title">${esc(t.title)}</span><span class="tea-rank rank-${esc(t.rank)}">${esc(RANKS[t.rank] || '')}</span></span>
${t.comment ? `<span class="tea-comment">${esc(t.comment)}</span>` : ''}
</span></li>`;
      }).join('')}</ul>`;
      result.querySelectorAll('.tea-thumb[data-src]').forEach((b) => b.addEventListener('click', () => openLightbox([b.dataset.src], 0)));
      result.querySelectorAll('.tea-thumb img').forEach((img) => img.addEventListener('error', () => {
        const box = document.createElement('span');
        box.className = 'tea-thumb no-image';
        box.textContent = 'NO IMAGE';
        img.parentElement.replaceWith(box);
      }));
    };
    const result = setupChips(el, ['ALL', ...brands], 'ブランドで絞り込み', draw);
    draw('ALL');
  }).catch(() => { if (alive) el.innerHTML = errorMsg('TEA LOG'); });
  return () => { alive = false; };
};

/* ---------- TRAVEL MAP ---------- */
RENDER.travel = (el) => {
  el.innerHTML = loadingMsg;
  let alive = true;
  let map = null;
  loadCss(LEAFLET_CSS);
  Promise.all([getJSON(DATA.travel.base + DATA.travel.json), loadScript(LEAFLET_JS)]).then(([spots]) => {
    if (!alive) return;
    const visited = new Set(spots.map((s) => s.title)).size;
    el.innerHTML = `<div class="travel">
<div class="travel-map" id="travel-map"></div>
<div class="travel-side"><p class="travel-count">VISITED <em>${visited}</em> SPOTS</p>
<ul class="spot-list">${spots.map((s, i) => `<li class="spot" data-i="${i}"><button type="button" class="spot-head" aria-expanded="false">${PIN('#1a1a1a')}<span>${esc(s.title || 'Untitled')}</span></button><div class="spot-photo" hidden></div></li>`).join('')}</ul></div></div>`;
    if (isPhone()) el.querySelector('.travel').style.height = 'auto';
    map = L.map('travel-map', { scrollWheelZoom: true }).setView([36.2048, 138.2529], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors', maxZoom: 18 }).addTo(map);
    const icon = L.divIcon({ className: 'map-pin', html: '<svg width="26" height="34" viewBox="0 0 14 18"><path d="M1 7 C1 0 13 0 13 7 C13 12 7 15 7 17 C7 15 1 12 1 7 Z" fill="#cc2222" stroke="#1a1a1a" stroke-width="1"></path><circle cx="7" cy="6.5" r="2.2" fill="#faf6ee"></circle></svg>', iconSize: [26, 34], iconAnchor: [13, 33] });
    const coordsOf = (s) => {
      if (!s.coords || !String(s.coords).includes(',')) return null;
      const p = String(s.coords).split(',').map((n) => parseFloat(n.trim()));
      return isNaN(p[0]) || isNaN(p[1]) ? null : p;
    };
    const openSpot = (i, fly) => {
      el.querySelectorAll('.spot').forEach((li) => {
        const on = Number(li.dataset.i) === i && !li.classList.contains('is-open');
        li.classList.toggle('is-open', on);
        li.querySelector('.spot-head').setAttribute('aria-expanded', on);
        const box = li.querySelector('.spot-photo');
        box.hidden = !on;
        if (on && !box.dataset.ready) {
          const s = spots[i];
          const src = hasImage(s.imageUrl) ? fullUrl(DATA.travel.base, s.imageUrl) : '';
          box.innerHTML = src ? `<img src="${esc(src)}" alt="${esc(s.title)}の写真">` : '<span class="no-image">NO IMAGE</span>';
          const img = box.querySelector('img');
          if (img) {
            img.addEventListener('click', () => openLightbox([src], 0));
            img.addEventListener('error', () => { box.innerHTML = '<span class="no-image">NO IMAGE</span>'; });
          }
          box.dataset.ready = '1';
        }
        if (on) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
      const li = el.querySelector(`.spot[data-i="${i}"]`);
      const c = coordsOf(spots[i]);
      if (!fly || !c || !li || !li.classList.contains('is-open')) return;
      const here = map.getCenter();
      const near = map.getZoom() === 14 && map.distance(here, L.latLng(c)) < 30;
      if (!near) { map.stop(); map.flyTo(c, 14, { duration: 1 }); }
    };
    spots.forEach((s, i) => {
      const c = coordsOf(s);
      if (c) L.marker(c, { icon, title: s.title }).addTo(map).on('click', () => openSpot(i, false));
    });
    el.querySelectorAll('.spot-head').forEach((b) => b.addEventListener('click', () => openSpot(Number(b.closest('.spot').dataset.i), true)));
    setTimeout(() => map && map.invalidateSize(), 400);
  }).catch(() => { if (alive) el.innerHTML = errorMsg('TRAVEL MAP'); });
  return () => { alive = false; if (map) { map.remove(); map = null; } };
};

/* ---------- 写真（SNAP・Hami-Dori はレンガ積み） ---------- */
function photoList(id) {
  const d = DATA[id];
  return getJSON(d.base + d.json).then((list) => list
    .map((p) => (hasImage(p.imageUrl) ? fullUrl(d.base, p.imageUrl) : ''))
    .filter(Boolean));
}
let slideshowSource = [];

function renderMasonry(id) {
  return (el, opt) => {
    el.innerHTML = loadingMsg;
    let alive = true;
    let observer = null;
    photoList(id).then((urls) => {
      if (!alive) return;
      slideshowSource = urls;
      if (!urls.length) { el.innerHTML = '<p class="state-msg">NO PHOTOS</p>'; return; }
      const cols = opt.phone ? 2 : 3;
      el.innerHTML = `<div class="masonry">${'<div class="masonry-col"></div>'.repeat(cols)}</div><div class="masonry-more"></div>`;
      const colEls = [...el.querySelectorAll('.masonry-col')];
      let next = 0;
      let pending = 0;
      const BATCH = 24;
      const shortest = () => colEls.reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a));
      const loadBatch = () => {
        if (pending > 0 || next >= urls.length) return;
        const end = Math.min(next + BATCH, urls.length);
        for (let i = next; i < end; i++) {
          pending++;
          const img = new Image();
          img.alt = '';
          img.decoding = 'async';
          const done = (ok) => {
            pending--;
            if (alive && ok) {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'photo';
              btn.setAttribute('aria-label', '写真を拡大');
              btn.appendChild(img);
              btn.addEventListener('click', () => openLightbox(urls, i));
              shortest().appendChild(btn);
            }
            if (pending === 0 && alive) checkMore();
          };
          img.onload = () => done(true);
          img.onerror = () => done(false);
          img.src = urls[i];
        }
        next = end;
      };
      const sentinel = el.querySelector('.masonry-more');
      const checkMore = () => {
        const r = sentinel.getBoundingClientRect();
        const bottom = opt.scroller ? opt.scroller.getBoundingClientRect().bottom : window.innerHeight;
        if (r.top < bottom + 600) loadBatch();
      };
      observer = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) loadBatch(); }, { root: opt.scroller, rootMargin: '600px 0px' });
      observer.observe(sentinel);
      loadBatch();
    }).catch(() => { if (alive) el.innerHTML = errorMsg(sectionById(id).label); });
    return () => { alive = false; if (observer) observer.disconnect(); };
  };
}
RENDER.snap = renderMasonry('snap');
RENDER.hami = renderMasonry('hami');

/* ---------- JSDF SNAP（大きい写真＋フィルム） ---------- */
RENDER.jsdf = (el) => {
  el.innerHTML = loadingMsg;
  let alive = true;
  let onKey = null;
  photoList('jsdf').then((urls) => {
    if (!alive) return;
    slideshowSource = urls;
    if (!urls.length) { el.innerHTML = '<p class="state-msg">NO PHOTOS</p>'; return; }
    el.innerHTML = `<div class="viewer"><img alt="" id="viewer-img">
<button type="button" class="viewer-nav viewer-prev" aria-label="前の写真">${ICON_PREV}</button>
<button type="button" class="viewer-nav viewer-next" aria-label="次の写真">${ICON_NEXT}</button>
<span class="viewer-count"></span></div>
<div class="film"><div class="film-row">${urls.map((u, i) => `<button type="button" class="film-thumb" data-i="${i}" aria-label="${i + 1}枚目"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}</div></div>`;
    let idx = 0;
    const big = el.querySelector('#viewer-img');
    const show = (i) => {
      idx = (i + urls.length) % urls.length;
      big.src = urls[idx];
      el.querySelector('.viewer-count').textContent = `${idx + 1} / ${urls.length}`;
      el.querySelectorAll('.film-thumb').forEach((t) => t.classList.toggle('is-active', Number(t.dataset.i) === idx));
      const active = el.querySelector('.film-thumb.is-active');
      const row = el.querySelector('.film-row');
      if (active && row) row.scrollTo({ left: active.offsetLeft - row.clientWidth / 2 + active.clientWidth / 2, behavior: 'smooth' });
    };
    el.querySelector('.viewer-prev').addEventListener('click', () => show(idx - 1));
    el.querySelector('.viewer-next').addEventListener('click', () => show(idx + 1));
    el.querySelectorAll('.film-thumb').forEach((t) => t.addEventListener('click', () => show(Number(t.dataset.i))));
    big.addEventListener('click', () => openLightbox(urls, idx));
    const hideNav = urls.length < 2;
    el.querySelectorAll('.viewer-nav').forEach((b) => { b.hidden = hideNav; });
    onKey = (e) => {
      if (!$('#overlay').hidden) return;
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    };
    document.addEventListener('keydown', onKey);
    show(0);
  }).catch(() => { if (alive) el.innerHTML = errorMsg('JSDF SNAP'); });
  return () => { alive = false; if (onKey) document.removeEventListener('keydown', onKey); };
};

/* =========================================================
   拡大表示・スライドショー
   ========================================================= */
let overlayCleanup = null;
function closeOverlay() {
  if (overlayCleanup) { overlayCleanup(); overlayCleanup = null; }
  const ov = $('#overlay');
  ov.hidden = true;
  ov.innerHTML = '';
}
function openLightbox(urls, start) {
  closeOverlay();
  const ov = $('#overlay');
  let i = start;
  ov.innerHTML = `<img class="overlay-img" alt="">
<button type="button" class="overlay-btn overlay-close" aria-label="閉じる">${ICON_CLOSE}</button>
${urls.length > 1 ? `<button type="button" class="overlay-btn overlay-prev" aria-label="前の写真">${ICON_PREV}</button><button type="button" class="overlay-btn overlay-next" aria-label="次の写真">${ICON_NEXT}</button>` : ''}`;
  const img = ov.querySelector('.overlay-img');
  const show = (n) => { i = (n + urls.length) % urls.length; img.src = urls[i]; };
  ov.querySelector('.overlay-close').addEventListener('click', closeOverlay);
  if (urls.length > 1) {
    ov.querySelector('.overlay-prev').addEventListener('click', () => show(i - 1));
    ov.querySelector('.overlay-next').addEventListener('click', () => show(i + 1));
  }
  ov.onclick = (e) => { if (e.target === ov) closeOverlay(); };
  const onKey = (e) => {
    if (e.key === 'ArrowLeft' && urls.length > 1) show(i - 1);
    if (e.key === 'ArrowRight' && urls.length > 1) show(i + 1);
  };
  document.addEventListener('keydown', onKey);
  overlayCleanup = () => document.removeEventListener('keydown', onKey);
  show(i);
  ov.hidden = false;
  ov.querySelector('.overlay-close').focus();
}
/* ---------- スライドショー（写真一覧の枠がそのまま切り替わる） ---------- */
let slideshow = null;
const FADE_MS = 300;
const SLIDE_MS = 4000;

function stopSlideshow(restore = true) {
  if (!slideshow) return;
  const s = slideshow;
  slideshow = null;
  clearTimeout(s.timer);
  clearTimeout(s.fadeTimer);
  document.removeEventListener('keydown', s.onKey, true);
  s.box.remove();
  s.body.classList.remove('is-slideshow');
  s.buttons.forEach((b) => { b.hidden = false; });
  if (restore) {
    if (s.phone) window.scrollTo(0, s.scroll);
    else s.body.scrollTop = s.scroll;
  }
}

function openSlideshow() {
  if (!slideshowSource.length || slideshow) return;
  const phone = isPhone();
  const body = phone ? $('#ph-body') : $('#panel-body');
  const root = phone ? $('#ph-screen') : $('#panel');
  const urls = shuffle(slideshowSource);
  const scroll = phone ? window.scrollY : body.scrollTop;
  const box = document.createElement('div');
  box.className = 'slideshow';
  box.innerHTML = `<img class="slideshow-img" alt="">
<span class="slideshow-label">SLIDESHOW</span>
<button type="button" class="slide-btn slide-close" aria-label="スライドショーを終わる">${ICON_CLOSE}</button>
<div class="slide-controls">
<button type="button" class="slide-btn slide-prev" aria-label="前の写真">${ICON_PREV}</button>
<button type="button" class="slide-btn slide-pause" aria-label="一時停止">${ICON_PAUSE}</button>
<button type="button" class="slide-btn slide-next" aria-label="次の写真">${ICON_NEXT}</button>
</div>`;
  body.classList.add('is-slideshow');
  body.prepend(box);
  if (phone) window.scrollTo(0, 0); else body.scrollTop = 0;
  const buttons = [...root.querySelectorAll('[data-slideshow]')];
  buttons.forEach((b) => { b.hidden = true; });

  const img = box.querySelector('.slideshow-img');
  const pauseBtn = box.querySelector('.slide-pause');
  const s = { box, body, phone, scroll, buttons, i: 0, playing: true, timer: null, fadeTimer: null, onKey: null };
  slideshow = s;

  const schedule = () => {
    clearTimeout(s.timer);
    if (s.playing) s.timer = setTimeout(() => show(s.i + 1), SLIDE_MS);
  };
  const show = (n) => {
    if (slideshow !== s) return;
    s.i = (n + urls.length) % urls.length;
    const src = urls[s.i];
    clearTimeout(s.timer);
    clearTimeout(s.fadeTimer);
    img.classList.add('is-hidden');
    const pre = new Image();
    let faded = false;
    let ready = false;
    const swap = () => {
      if (!faded || !ready || slideshow !== s) return;
      img.src = src;
      img.classList.remove('is-hidden');
      new Image().src = urls[(s.i + 1) % urls.length];
      schedule();
    };
    s.fadeTimer = setTimeout(() => { faded = true; swap(); }, FADE_MS);
    pre.onload = pre.onerror = () => { ready = true; swap(); };
    pre.src = src;
  };

  box.querySelector('.slide-close').addEventListener('click', () => stopSlideshow());
  box.querySelector('.slide-prev').addEventListener('click', () => show(s.i - 1));
  box.querySelector('.slide-next').addEventListener('click', () => show(s.i + 1));
  pauseBtn.addEventListener('click', () => {
    s.playing = !s.playing;
    pauseBtn.innerHTML = s.playing ? ICON_PAUSE : ICON_PLAY;
    pauseBtn.setAttribute('aria-label', s.playing ? '一時停止' : '再生');
    schedule();
  });
  s.onKey = (e) => {
    if (!$('#overlay').hidden) return;
    if (e.key === 'ArrowLeft') { e.stopImmediatePropagation(); show(s.i - 1); }
    if (e.key === 'ArrowRight') { e.stopImmediatePropagation(); show(s.i + 1); }
  };
  document.addEventListener('keydown', s.onKey, true);
  img.classList.add('is-hidden');
  img.onload = () => { img.onload = null; img.classList.remove('is-hidden'); schedule(); };
  img.src = urls[0];
  box.querySelector('.slide-close').focus({ preventScroll: true });
}

/* =========================================================
   はじめに動かすところ
   ========================================================= */
function init() {
  buildMenus();
  layout();
  route();
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeSection));
  document.querySelectorAll('[data-slideshow]').forEach((b) => b.addEventListener('click', openSlideshow));
  window.addEventListener('hashchange', route);
  let t = null;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => { layout(); route(); }, 120);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!$('#overlay').hidden) closeOverlay();
    else if (slideshow) stopSlideshow();
    else if (current.id) closeSection();
  });
  setInterval(layout, 5 * 60 * 1000);
}
init();
