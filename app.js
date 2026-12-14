import * as THREE from './vendor/three/three.module.js';
import { DateTime } from './vendor/luxon/luxon.mjs';

const SUPPORT_EMAIL = 'youyouboydragon.dev.support@gmail.com';

const THEMES = {
  emerald: {
    name: 'Emerald Dream',
    lower: '#16ff98',
    mid: '#1dd8ff',
    upper: '#a43dff',
    surge: '#f4d9ff'
  },
  holly: {
    name: 'Holly Crimson & Gold',
    lower: '#1ef28d',
    mid: '#ff4268',
    upper: '#ffd257',
    surge: '#fff0bd'
  },
  glacial: {
    name: 'Glacial Cyan',
    lower: '#57fbff',
    mid: '#4d98ff',
    upper: '#b8dcff',
    surge: '#ffffff'
  },
  champagne: {
    name: 'Champagne Gold',
    lower: '#63ffce',
    mid: '#ffd86b',
    upper: '#ff9657',
    surge: '#fff8db'
  }
};

const I18N = {
  ja: {
    brandSub: '公式プライバシーポリシー',
    navOverview: '概要',
    navFeatures: '収録体験',
    navPolicy: 'ポリシー',
    navFaq: 'FAQ',
    navContact: 'お問い合わせ',
    heroBadge: '完全オフライン対応 · 個人データ収集ゼロ',
    heroTitlePre: '揺らめくオーロラと降雪の聖夜を、',
    heroTitleAccent: '最高の安心とプライバシーとともに。',
    heroDesc:
      'Windows 向け3Dデスクトップインテリア「Aurora Christmas Snowfall 3D」は、お客様の個人情報・位置情報・利用履歴を一切収集しません。6種のクリスマスツリー、文字を使わない高精細オーロラ、脚を動かして駆ける3Dサンタ＆トナカイ、10種の冬景色をすべてローカルで描画します。',
    liveClockLabel: 'Luxon リアルタイム聖夜時計',
    liveCountdownLabel: 'クリスマスカウントダウン',
    chipVersionLabel: '対象バージョン',
    chipUpdatedLabel: '最終改定日',
    chipUpdatedVal: '2026年12月6日',
    chipDevLabel: '開発者',
    previewTitle: 'ライブ 3D オーロラ＆ツリー体験',
    previewHintTop: 'ドラッグ回転 · クリックで磁気波',
    ctrlTree: 'ツリー',
    ctrlSnow: '降雪量',
    ctrlTheme: '極光テーマ',
    pillar1Title: '完全個人データ・ゼロ収集',
    pillar1Desc: '氏名・メールアドレス・端末ID・IPログ・位置情報・操作履歴などの個人データおよび行動分析（テレメトリ）を一切収集しません。',
    pillar2Title: '最小限の公開時刻同期のみ',
    pillar2Desc: '広告SDKやトラッカーは皆無です。時刻補正がONの場合のみ無料の公開HTTPS時刻サーバーへ匿名の時刻確認を行い、オフラインでも動作します。',
    pillar3Title: '設定はPCローカルのみ保存',
    pillar3Desc: '選択した背景10種・ツリー6種・雪の量・お気に入りスロット・音響バランスなどは、お客様のWindows端末内にのみ保存されます。',
    featuresHeading: '本アプリの主な収録機能（すべてローカル処理・完全無料）',
    f1Title: '冬景ロケーション',
    f1Desc: '凍った湖畔・フィヨルド・雪村・大聖堂・灯台・結晶峡谷など',
    f2Title: 'ツリー＆オーロラ造形',
    f2Desc: '汽車が走るグランドツリー等6種×多層GLSLオーロラ6形状',
    f3Title: '脚駆動サンタ＆トナカイ',
    f3Desc: '関節が躍動する5頭のトナカイ隊と星屑トレイル',
    f4Title: '3層降雪＆実録クリスマス音響',
    f4Desc: '雪量・風速・9曲の本格オーケストラ等＆実録冬風・暖炉を自在に調整',
    policySectionHeading: 'プライバシーポリシー条項',
    p1Title: '取得する情報について（データ収集ゼロ）',
    p1Body:
      '「Aurora Christmas Snowfall 3D」は、お客様の氏名・メールアドレス・IPアドレス・端末識別子・位置情報・広告ID・クラッシュログや行動統計（テレメトリ）を一切収集、保存、第三者提供しません。',
    p2Title: '端末内に保存される設定データ',
    p2Body:
      '次回起動時に前回の表現を再現するため、お客様が設定した表示カスタマイズのみをお使いの Windows PC 内にローカル保存します。この設定ファイルが外部サーバーへ送信されることはありません。',
    p2List1: '保存場所：<code>%APPDATA%\\aurora-christmas-snowfall-3d\\settings.json</code>',
    p2List2:
      '保存内容：背景ロケーション、クリスマスツリー造形・電飾・サイズ、オーロラ形状・テーマ、雪の量・雪質・風速、サンタ・天体設定、環境音バランス、お気に入りスロット、時計・マルチモニター設定',
    p2List3: '削除方法：アプリのアンインストール、または上記フォルダの削除により完全に消去できます。',
    p3Title: '外部通信（公開時刻同期のみ）',
    p3Body:
      '本アプリに広告ネットワークやアクセス解析SDKは一切組み込まれていません。「公開HTTPS時刻サーバーで自動補正」が有効な間のみ、正確な時刻・クリスマスカウントダウン表示のための誤差算出（RTT補正）を目的として、公開タイムソース（Cloudflare / Google / Microsoft / timeapi.io）へ匿名のリクエストを送信します。この機能は設定画面からいつでもOFFにできます。',
    p4Title: 'Windows OS 機能・権限の利用範囲',
    p4Body:
      'デスクトップインテリア体験を提供するため、以下のローカル OS 機能のみを使用し、カメラ・マイク・位置情報・個人ファイルへのアクセス権限は一切要求しません（システム側で拒否設定済み）。',
    p4List1:
      '<strong>時刻の算出</strong>：外部ライブラリ「Luxon」とシステム時計（および任意のHTTPS誤差補正値）を組み合わせ、ローカルで正確な時刻・季節カウントダウン・時間帯ライティングを計算します。',
    p4List2:
      '<strong>ディスプレイ・壁紙・省電力制御</strong>：マルチモニター配置、デスクトップライブ壁紙モード（ウィンドウ階層配置）、無操作経過秒数のみ参照するスクリーンセーバー（キー入力やマウス内容の記録・監視は一切行いません）、および他アプリ最大化時のGPU描画自動停止（負荷保護）のため、ローカル OS API のみを参照します。',
    p4List3:
      '<strong>スリープ抑止（任意設定）</strong>：「画面スリープを抑止」がONの間のみ、Windows の省電力APIを用いて画面消灯を防ぎます。',
    p5Title: '同梱ライブラリおよび収録音源',
    p5Body:
      '本アプリは MIT License のオープンソースソフトウェア（Electron、Three.js、Luxon、Koffi）をパッケージ内にローカル同梱しています。また、オーケストラ・吹奏楽・ピアノで収録されたパブリックドメイン／CC BY 3.0 のクリスマス名曲9曲および冬の自然環境音（冬風・暖炉）をアプリ内にオフライン同梱しており、再生時の外部音声ストリーミング通信は一切行いません。',
    p6Title: 'お子様のプライバシーおよび改定',
    p6Body:
      '個人情報を一切扱わないため、13歳未満のお子様を含む全年齢層の方に安心してお使いいただけます。今後ポリシーを変更する場合は、本ページ上の最終改定日を更新して公開いたします。',
    faqHeading: 'よくあるご質問（FAQ）',
    faq1Q: 'インターネットに接続していない環境でも動きますか？',
    faq1A:
      'はい。3Dエンジン（Three.js）・日付ライブラリ（Luxon）・シェーダー・実録オーディオ資産のすべてがアプリ本体内に同梱されているため、完全オフラインでも全機能が美しく動作します。',
    faq2Q: 'Webカメラやマイク、PC内のファイルへアクセスしますか？',
    faq2A: '一切アクセスしません。権限要求ハンドラーでカメラ・マイク・通知・位置情報等をすべて拒否するよう設計されています。',
    faq3Q: 'なぜ4K高画質で多機能なのに容量がコンパクトなのですか？',
    faq3A:
      '重い動画ループの代わりに、GPUのリアルタイムGLSLシェーダー・3Dジオメトリと厳選した高効率Opus収録音源で10種の背景・6種のツリー・9曲の名曲を表現しているため、高画質（4K対応）でありながらコンパクトに高速動作します。',
    contactTitle: 'お問い合わせ・サポート',
    contactDesc: 'プライバシーポリシーや本アプリのご利用・サポートに関するご質問は、以下の窓口までお気軽にご連絡ください。',
    btnEmail: 'メールで問い合わせる',
    btnCopy: 'アドレスをコピー',
    copiedText: 'コピーしました ✓',
    footerLeft: '© 2026 youyouboydragon_studio — Aurora Christmas Snowfall 3D'
  },
  en: {
    brandSub: 'Official Privacy Policy',
    navOverview: 'Overview',
    navFeatures: 'Features',
    navPolicy: 'Policy',
    navFaq: 'FAQ',
    navContact: 'Contact',
    heroBadge: 'Works 100% Offline · Zero Personal Data Collected',
    heroTitlePre: 'Living 3D Aurora & Snowfall,',
    heroTitleAccent: 'Built on Privacy-First Trust.',
    heroDesc:
      'Aurora Christmas Snowfall 3D is a full-screen Windows desktop interior app that never collects personal data, location, or usage telemetry. All 6 Christmas trees, pure GLSL aurora curtains, articulated galloping 3D reindeer & sleigh, and 10 winter landscapes render locally on your PC.',
    liveClockLabel: 'Live Luxon Winter Clock',
    liveCountdownLabel: 'Christmas Countdown',
    chipVersionLabel: 'Target Version',
    chipUpdatedLabel: 'Last Updated',
    chipUpdatedVal: 'December 6, 2026',
    chipDevLabel: 'Developer',
    previewTitle: 'Live 3D Aurora & Tree Showcase',
    previewHintTop: 'Drag to orbit · Click for surge',
    ctrlTree: 'Tree',
    ctrlSnow: 'Snow',
    ctrlTheme: 'Aurora',
    pillar1Title: 'Zero Personal Telemetry',
    pillar1Desc: 'No names, emails, device IDs, IP logs, geolocation, or behavioral analytics are ever collected or transmitted.',
    pillar2Title: 'Minimal Public Time Sync Only',
    pillar2Desc: 'Zero ad SDKs or trackers. Only when enabled does it anonymously query public HTTPS time servers for second-accurate clock sync.',
    pillar3Title: 'Preferences Stay Local',
    pillar3Desc: 'Your chosen backgrounds, tree style, snowfall density, favorites, and audio mix are stored strictly on your own PC.',
    featuresHeading: 'Key Highlights (100% Free & Local Rendering)',
    f1Title: 'Winter Landscapes',
    f1Desc: 'Frozen Lake, Fjord Peaks, Village, Cathedral, Lighthouse & Crystal Canyon',
    f2Title: 'Trees × Aurora Shaders',
    f2Desc: '6 unique trees (incl. Toy Train) paired with 6 GLSL aurora formations',
    f3Title: 'Articulated 3D Santa',
    f3Desc: '5 galloping reindeer with animated legs & stardust sleigh trail',
    f4Title: 'Snow & Real Carol Audio',
    f4Desc: '0–100% 3-layer snowfall + 9 real studio carols & nature loops',
    policySectionHeading: 'Privacy Policy Terms',
    p1Title: 'Information We Collect (None)',
    p1Body:
      'Aurora Christmas Snowfall 3D does not collect, process, store, or share any personally identifiable information, IP addresses, device identifiers, location data, crash uploads, or behavioral telemetry.',
    p2Title: 'Local Settings Storage',
    p2Body:
      'To preserve your customized winter scene across launches, preferences are stored exclusively in a local file on your Windows computer and never uploaded.',
    p2List1: 'Storage Path: <code>%APPDATA%\\aurora-christmas-snowfall-3d\\settings.json</code>',
    p2List2:
      'Stored Preferences: Background location, tree style/lighting/scale, aurora shape & palette, snowfall amount/style/wind, Santa & sky options, audio mixer levels, favorite slots, clock & multi-monitor layout.',
    p2List3: 'Removal: Uninstalling the app or deleting the folder above erases all saved data.',
    p3Title: 'External Communication (Time Sync Only)',
    p3Body:
      'The app includes zero advertisements and zero analytics SDKs. Only when "Auto-Sync via Public HTTPS Time Servers" is enabled does the app send lightweight anonymous time probes (Cloudflare, Google, Microsoft, timeapi.io) with RTT compensation to keep your clock accurate. You may turn this off anytime.',
    p4Title: 'Local Windows OS Capabilities',
    p4Body:
      'To deliver a multi-monitor desktop sanctuary, only the following local APIs are accessed, while camera, microphone, location, and personal files are explicitly denied:',
    p4List1: '<strong>Time & Season Calculation</strong>: Uses the bundled Luxon library with your system clock (plus optional HTTPS offset) locally for time-of-day lighting and seasonal countdowns.',
    p4List2: '<strong>Display, Wallpaper & Smart Eco</strong>: Uses local Windows OS APIs solely for multi-monitor layout, behind-icon desktop wallpaper placement, elapsed idle-seconds checking (zero keystroke or mouse logging), and GPU auto-pause when covered by other maximized apps.',
    p4List3: '<strong>Sleep Prevention (Optional)</strong>: Keeps your screen awake only while enabled by you.',
    p5Title: 'Bundled Open-Source Software & Audio',
    p5Body:
      'Bundles MIT-licensed Electron, Three.js, Luxon, and Koffi locally inside the package. Nine studio-recorded Public Domain and CC BY 3.0 Christmas classics plus real field-recorded winter wind and fireplace loops are bundled offline with zero external audio streaming.',
    p6Title: 'Children’s Privacy & Updates',
    p6Body:
      'Because zero personal data is ever collected, the application is safe for users of all ages, including children under 13. Policy updates will appear on this page with an updated date.',
    faqHeading: 'Frequently Asked Questions',
    faq1Q: 'Does the app work completely offline?',
    faq1A: 'Yes. Three.js, Luxon, GLSL shaders, and all bundled studio Christmas recordings are stored locally inside the app.',
    faq2Q: 'Does it access my webcam, microphone, or personal files?',
    faq2A: 'Never. Browser permission requests for camera, microphone, geolocation, and notifications are explicitly denied.',
    faq3Q: 'How are 10 landscapes, 6 trees, and 9 studio songs packed efficiently?',
    faq3A: 'Instead of shipping heavy pre-rendered video loops, everything is rendered live on your GPU with custom GLSL shaders paired with compact high-fidelity Opus audio files.',
    contactTitle: 'Contact & Support',
    contactDesc: 'Have questions about privacy or Aurora Christmas Snowfall 3D? Reach out anytime.',
    btnEmail: 'Send Email',
    btnCopy: 'Copy Email',
    copiedText: 'Copied ✓',
    footerLeft: '© 2026 youyouboydragon_studio — Aurora Christmas Snowfall 3D'
  }
};

// ---- 1. Bilingual JA / EN Switching + Live Luxon Clock ----
let currentLang = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ja';

function applyLanguage(lang, immediate = false) {
  currentLang = lang === 'en' ? 'en' : 'ja';
  const commit = () => {
    document.documentElement.lang = currentLang;
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    updateLuxonClock();
    document.body.classList.remove('lang-fading');
  };
  if (immediate) {
    commit();
  } else {
    document.body.classList.add('lang-fading');
    setTimeout(commit, 110);
  }
}

function updateLuxonClock() {
  const now = DateTime.now();
  const clockEl = document.getElementById('live-clock-val');
  const cdEl = document.getElementById('live-countdown-val');
  if (!clockEl || !cdEl) return;

  clockEl.textContent = now.toFormat('HH:mm:ss');
  if (now.month === 12 && now.day === 25) {
    cdEl.textContent = currentLang === 'ja' ? 'Merry Christmas! 聖夜当日' : 'Merry Christmas Today!';
  } else {
    let target = DateTime.local(now.year, 12, 25, 0, 0, 0);
    if (now >= target) target = DateTime.local(now.year + 1, 12, 25, 0, 0, 0);
    const diff = target.diff(now, ['days', 'hours', 'minutes', 'seconds']).toObject();
    const pad = (n) => String(Math.max(0, Math.floor(n || 0))).padStart(2, '0');
    const days = Math.max(0, Math.floor(diff.days || 0));
    cdEl.textContent =
      currentLang === 'ja'
        ? `あと ${days}日 ${pad(diff.hours)}:${pad(diff.minutes)}:${pad(diff.seconds)}`
        : `${days}d ${pad(diff.hours)}:${pad(diff.minutes)}:${pad(diff.seconds)} left`;
  }
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang, false));
});
applyLanguage(currentLang, true);
setInterval(updateLuxonClock, 250);

// ---- 2. Scroll Progress Beam, Reveal Observer & 3D Card Tilt ----
const progressBar = document.getElementById('scroll-progress');
let scrollFraction = 0;

function updateScrollProgress() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollFraction = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  if (progressBar) {
    progressBar.style.width = `${scrollFraction * 100}%`;
  }
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

const revealEls = Array.from(document.querySelectorAll('.reveal'));
const revealVisibleInView = () => {
  const cutoff = window.innerHeight + 160;
  for (const el of revealEls) {
    if (el.getBoundingClientRect().top <= cutoff) {
      el.style.transitionDelay = '0ms';
      el.classList.add('visible');
    }
  }
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.02, rootMargin: '80px 0px' }
);
revealEls.forEach((el, idx) => {
  el.style.transitionDelay = `${(idx % 3) * 45}ms`;
  revealObserver.observe(el);
});
window.addEventListener('scroll', revealVisibleInView, { passive: true });
revealVisibleInView();

document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / Math.max(1, r.width);
    const y = (e.clientY - r.top) / Math.max(1, r.height);
    card.style.setProperty('--mx', `${x * 100}%`);
    card.style.setProperty('--my', `${y * 100}%`);
    const rx = (0.5 - y) * 5.0;
    const ry = (x - 0.5) * 6.0;
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

// ---- 3. Smooth FAQ Accordion & Sparkle Copy Email ----
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.closest('.faq-item').classList.toggle('open');
  });
});

// Cursor & Celebratory Particle Overlay (2D Canvas)
const sparkleCanvas = document.getElementById('cursor-sparkle-canvas');
const sCtx = sparkleCanvas.getContext('2d');
const sparkles = [];

function resizeSparkleCanvas() {
  sparkleCanvas.width = window.innerWidth;
  sparkleCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeSparkleCanvas);
resizeSparkleCanvas();

function spawnSparkles(x, y, count = 2, burst = false) {
  const palette = ['#48ffc8', '#5ec8ff', '#d482ff', '#ffe48f', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = burst ? 1.5 + Math.random() * 4.5 : 0.35 + Math.random() * 1.1;
    sparkles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd + (burst ? -1.4 : 0.55),
      size: burst ? 2.4 + Math.random() * 2.8 : 1.4 + Math.random() * 2.0,
      life: 1.0,
      decay: burst ? 0.018 + Math.random() * 0.015 : 0.032 + Math.random() * 0.02,
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }
}

let lastSparkleMove = 0;
window.addEventListener('pointermove', (e) => {
  const now = performance.now();
  if (now - lastSparkleMove > 28) {
    lastSparkleMove = now;
    spawnSparkles(e.clientX, e.clientY, 1, false);
  }
});

function tickSparkles() {
  requestAnimationFrame(tickSparkles);
  sCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const p = sparkles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.02;
    p.life -= p.decay;
    if (p.life <= 0) {
      sparkles.splice(i, 1);
      continue;
    }
    sCtx.globalAlpha = Math.max(0, p.life);
    sCtx.fillStyle = p.color;
    sCtx.beginPath();
    sCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    sCtx.fill();
  }
  sCtx.globalAlpha = 1;
}
tickSparkles();

const copyBtn = document.getElementById('btn-copy-email');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const rect = copyBtn.getBoundingClientRect();
    spawnSparkles(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 28, true);
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
    } catch (_err) {
      // Ignore clipboard fallback
    }
    const span = copyBtn.querySelector('span');
    span.textContent = I18N[currentLang].copiedText;
    setTimeout(() => {
      span.textContent = I18N[currentLang].btnCopy;
    }, 2200);
  });
}

// ---- 4. Full-Viewport WebGL GLSL Aurora + Snow + Parallax Sky Canvas ----
let activeThemeKey = 'emerald';
let previewSnowAmount = 0.72;
let previewTreeStyle = 'nordic';

(function initFullscreenAuroraBg() {
  const canvas = document.getElementById('bg-aurora-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const bgMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uScroll: { value: 0 },
      uSnowAmount: { value: previewSnowAmount },
      uLowerCol: { value: new THREE.Color(THEMES.emerald.lower) },
      uMidCol: { value: new THREE.Color(THEMES.emerald.mid) },
      uUpperCol: { value: new THREE.Color(THEMES.emerald.upper) }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uResolution;
      uniform float uScroll;
      uniform float uSnowAmount;
      uniform vec3 uLowerCol;
      uniform vec3 uMidCol;
      uniform vec3 uUpperCol;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * vnoise(p);
          p = p * 2.04 + vec2(17.1, 31.3);
          a *= 0.5;
        }
        return v;
      }

      float snowLayer(vec2 uv, float scale, float speed, float density, float t) {
        uv.y += t * speed;
        uv.x += sin(uv.y * 2.2 + t * 0.7) * 0.08 + t * speed * 0.25;
        vec2 gv = fract(uv * scale) - 0.5;
        vec2 id = floor(uv * scale);
        float rnd = hash21(id);
        if (rnd > density) return 0.0;
        vec2 offs = vec2(rnd - 0.5, fract(rnd * 37.3) - 0.5) * 0.6;
        float d = length(gv - offs);
        float r = 0.05 + 0.09 * fract(rnd * 13.7);
        return smoothstep(r, r * 0.15, d) * (0.45 + 0.55 * sin(t * 2.0 + rnd * 20.0));
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / max(1.0, uResolution.y);
        vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

        // Deep arctic night gradient shifting subtly on scroll
        vec3 col = mix(vec3(0.015, 0.045, 0.11), vec3(0.008, 0.018, 0.06), smoothstep(0.0, 1.0, uv.y));

        // Twinkling Stars
        vec2 starGrid = floor(p * 85.0);
        float sHash = hash21(starGrid);
        if (sHash > 0.972 && uv.y > 0.18) {
          vec2 starPos = fract(p * 85.0) - 0.5;
          float d = length(starPos);
          float twinkle = 0.45 + 0.55 * sin(uTime * 2.4 + sHash * 90.0);
          col += vec3(0.75, 0.88, 1.0) * smoothstep(0.24, 0.0, d) * twinkle * 0.85;
        }

        // Layered Pure GLSL Aurora Curtains across upper sky
        float t = uTime * 0.26;
        float scrollShift = uScroll * 0.22;
        for (int k = 0; k < 3; k++) {
          float fk = float(k);
          float baseY = 0.62 + fk * 0.085 - scrollShift * (0.4 + fk * 0.2);
          float wave = sin(p.x * (2.2 + fk * 0.7) + t * (1.1 - fk * 0.15) + fk * 2.1) * 0.09
                     + sin(p.x * 5.3 - t * 1.4 + fk) * 0.045;
          float dy = uv.y - (baseY + wave);
          float curtain = smoothstep(-0.04, 0.03, dy) * exp(-max(0.0, dy) * (7.2 - fk * 1.1));
          float rays = 0.45 + 0.55 * sin(p.x * (24.0 + fk * 11.0) + fbm(vec2(p.x * 3.0 + t, fk)) * 6.0);
          float surge = exp(-pow((fract(uv.x - t * (0.08 + fk * 0.03) + fk * 0.37) - 0.5) * 6.5, 2.0));

          vec3 aCol = mix(uLowerCol, uMidCol, smoothstep(0.0, 0.18, max(0.0, dy)));
          aCol = mix(aCol, uUpperCol, smoothstep(0.14, 0.34, max(0.0, dy)));
          aCol = mix(aCol, vec3(0.95, 0.98, 1.0), surge * 0.42);
          col += aCol * curtain * rays * (0.28 + surge * 0.36) * (1.0 - fk * 0.18);
        }

        // Subtle icy horizon glow near bottom
        float horizonGlow = exp(-pow((uv.y - 0.06) * 5.5, 2.0));
        col += uLowerCol * horizonGlow * 0.09;

        // Multi-layer GPU snowfall
        float snow = 0.0;
        snow += snowLayer(p, 9.0, 0.09, uSnowAmount * 0.55, uTime) * 0.85;
        snow += snowLayer(p + vec2(3.7, 1.2), 16.0, 0.06, uSnowAmount * 0.72, uTime) * 0.55;
        snow += snowLayer(p + vec2(7.1, 4.4), 26.0, 0.035, uSnowAmount * 0.85, uTime) * 0.35;
        col += mix(vec3(0.88, 0.95, 1.0), uLowerCol, 0.2) * snow;

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat);
  scene.add(quad);

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    bgMat.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
  });

  function renderBg(ts) {
    requestAnimationFrame(renderBg);
    const th = THEMES[activeThemeKey] || THEMES.emerald;
    bgMat.uniforms.uTime.value = ts * 0.001;
    bgMat.uniforms.uScroll.value = scrollFraction;
    bgMat.uniforms.uSnowAmount.value = previewSnowAmount;
    bgMat.uniforms.uLowerCol.value.lerp(new THREE.Color(th.lower), 0.06);
    bgMat.uniforms.uMidCol.value.lerp(new THREE.Color(th.mid), 0.06);
    bgMat.uniforms.uUpperCol.value.lerp(new THREE.Color(th.upper), 0.06);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(renderBg);
})();

// ---- 5. Interactive Hero 3D Showcase (Tree + Aurora + Snow + Articulated Reindeer) ----
(function initHeroShowcase() {
  const canvas = document.getElementById('hero-3d-canvas');
  const stage = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1.4, 0.2, 120);
  camera.position.set(0, 3.1, 10.6);

  const syncSize = () => {
    const w = Math.max(240, stage.clientWidth);
    const h = Math.max(220, stage.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  syncSize();
  window.addEventListener('resize', syncSize);

  scene.add(new THREE.AmbientLight('#82c2ff', 0.72));
  const dirFill = new THREE.DirectionalLight('#e6f2ff', 1.15);
  dirFill.position.set(3, 7, 8);
  scene.add(dirFill);
  const keyLight = new THREE.PointLight('#ffe088', 4.5, 22);
  keyLight.position.set(0, 3.5, 3);
  scene.add(keyLight);

  // Soft circular glow sprite texture so preview snowflakes & fairy lights are luminous spheres (not squares)
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 64;
  glowCanvas.height = 64;
  const gCtx = glowCanvas.getContext('2d');
  const gGrad = gCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gGrad.addColorStop(0, 'rgba(255,255,255,1)');
  gGrad.addColorStop(0.35, 'rgba(215,245,255,0.65)');
  gGrad.addColorStop(1, 'rgba(0,0,0,0)');
  gCtx.fillStyle = gGrad;
  gCtx.fillRect(0, 0, 64, 64);
  const softGlowTex = new THREE.CanvasTexture(glowCanvas);

  // Frozen ice mirror disc below tree
  const iceDisc = new THREE.Mesh(
    new THREE.CircleGeometry(14, 48),
    new THREE.MeshStandardMaterial({
      color: '#0b2242',
      roughness: 0.14,
      metalness: 0.72
    })
  );
  iceDisc.rotation.x = -Math.PI / 2;
  scene.add(iceDisc);

  // Curved mini 3D Aurora ribbon behind the tree
  const pulses = [new THREE.Vector4(0.5, 99, 0, 0.1), new THREE.Vector4(0.5, 99, 0, 0.1)];
  let pulseIdx = 0;

  const auroraMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uLower: { value: new THREE.Color(THEMES.emerald.lower) },
      uMid: { value: new THREE.Color(THEMES.emerald.mid) },
      uUpper: { value: new THREE.Color(THEMES.emerald.upper) },
      uPulses: { value: pulses }
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        float u = uv.x;
        float v = uv.y;
        float angle = (u - 0.5) * 2.3;
        float r = 14.0 + sin(u * 10.0 + uTime * 0.8) * 1.9 + sin(u * 19.0 - uTime * 1.1) * 0.8;
        vec3 pos = vec3(sin(angle) * r, 3.2 + v * 7.8, -cos(angle) * r + 3.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uLower;
      uniform vec3 uMid;
      uniform vec3 uUpper;
      uniform vec4 uPulses[2];
      varying vec2 vUv;
      void main() {
        float u = vUv.x;
        float v = vUv.y;
        float edge = smoothstep(0.0, 0.14, v) * pow(1.0 - smoothstep(0.15, 0.98, v), 1.45);
        float hFade = smoothstep(0.0, 0.14, u) * (1.0 - smoothstep(0.86, 1.0, u));
        float rays = 0.5 + 0.5 * sin(u * 90.0 + sin(u * 14.0 + uTime) * 3.0 + uTime * 1.6);
        float surge = 0.0;
        for (int i = 0; i < 2; i++) {
          vec4 p = uPulses[i];
          if (p.z > 0.01 && p.y < 3.5) {
            float fade = exp(-p.y * 1.2);
            surge += exp(-pow((u - p.x) / (0.08 + p.y * 0.09), 2.0)) * fade * p.z;
          }
        }
        vec3 col = mix(uLower, uMid, smoothstep(0.05, 0.45, v));
        col = mix(col, uUpper, smoothstep(0.4, 0.9, v));
        col = mix(col, vec3(1.0), clamp(surge * 0.65, 0.0, 0.85));
        float a = clamp(edge * hFade * (0.45 + 0.75 * rays) * (0.7 + surge * 1.4), 0.0, 0.95);
        if (a < 0.01) discard;
        gl_FragColor = vec4(col, a);
      }
    `
  });
  const auroraMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 96, 24), auroraMat);
  scene.add(auroraMesh);

  // Switchable Hero Tree Group
  const treeHolder = new THREE.Group();
  scene.add(treeHolder);
  let treeLightsMat = null;
  let treeStar = null;

  function buildPreviewTree(style) {
    while (treeHolder.children.length) treeHolder.remove(treeHolder.children[0]);
    const lightPts = [];

    if (style === 'crystal') {
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const r = THREE.MathUtils.lerp(1.45, 0.34, t);
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(r, 0.95, 6),
          new THREE.MeshPhysicalMaterial({
            color: '#a8f3ff',
            emissive: '#1988aa',
            emissiveIntensity: 0.55,
            roughness: 0.08,
            transparent: true,
            opacity: 0.85,
            flatShading: true
          })
        );
        cone.position.y = 0.8 + i * 0.68;
        cone.rotation.y = i * 0.5;
        treeHolder.add(cone);
        for (let b = 0; b < 8; b++) {
          const a = (b / 8) * Math.PI * 2;
          lightPts.push(new THREE.Vector3(Math.cos(a) * r * 0.92, cone.position.y - 0.3, Math.sin(a) * r * 0.92));
        }
      }
    } else if (style === 'spiral') {
      const pts = [];
      for (let i = 0; i <= 70; i++) {
        const t = i / 70;
        const a = t * Math.PI * 2 * 4.5;
        const r = THREE.MathUtils.lerp(1.45, 0.14, t);
        const y = THREE.MathUtils.lerp(0.35, 4.65, t);
        pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
        if (i % 2 === 0) lightPts.push(pts[pts.length - 1].clone());
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      treeHolder.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 90, 0.055, 8, false),
          new THREE.MeshStandardMaterial({ color: '#ffe388', emissive: '#ffaa28', emissiveIntensity: 1.2 })
        )
      );
    } else if (style === 'aurora') {
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const r = THREE.MathUtils.lerp(1.45, 0.35, t);
        for (let f = 0; f < 8; f++) {
          const a = (f / 8) * Math.PI * 2 + i * 0.35;
          const fin = new THREE.Mesh(
            new THREE.ConeGeometry(r * 0.3, 0.95, 4),
            new THREE.MeshStandardMaterial({
              color: '#6effe0',
              emissive: '#1bd1ff',
              emissiveIntensity: 0.9,
              transparent: true,
              opacity: 0.78
            })
          );
          fin.position.set(Math.cos(a) * r * 0.56, 0.8 + i * 0.68, Math.sin(a) * r * 0.56);
          fin.rotation.y = -a;
          fin.rotation.z = -0.55;
          treeHolder.add(fin);
          lightPts.push(new THREE.Vector3(Math.cos(a) * r * 0.9, 0.7 + i * 0.68, Math.sin(a) * r * 0.9));
        }
      }
    } else {
      // Nordic Pine
      const pineMat = new THREE.MeshStandardMaterial({ color: '#145236', roughness: 0.78, flatShading: true });
      const snowMat = new THREE.MeshStandardMaterial({ color: '#e8f4ff', roughness: 0.72, flatShading: true });
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const r = THREE.MathUtils.lerp(1.55, 0.35, t);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(r, 1.0, 10), pineMat);
        cone.position.y = 0.85 + i * 0.68;
        cone.rotation.y = i * 0.4;
        treeHolder.add(cone);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.94, 0.44, 10, 1, true), snowMat);
        cap.position.y = cone.position.y + 0.28;
        cap.rotation.y = cone.rotation.y;
        treeHolder.add(cap);
        for (let b = 0; b < 10; b++) {
          const a = (b / 10) * Math.PI * 2 + i * 0.3;
          lightPts.push(new THREE.Vector3(Math.cos(a) * r * 0.95, cone.position.y - 0.34, Math.sin(a) * r * 0.95));
        }
      }
    }

    treeStar = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: '#ffe678', emissive: '#ffcc33', emissiveIntensity: 1.6 })
    );
    treeStar.position.y = 4.95;
    treeHolder.add(treeStar);

    const geo = new THREE.BufferGeometry().setFromPoints(lightPts);
    treeLightsMat = new THREE.PointsMaterial({
      size: 0.34,
      map: softGlowTex,
      color: '#7cffda',
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    treeHolder.add(new THREE.Points(geo, treeLightsMat));

    // Gift boxes around the base of the preview tree
    const giftCols = ['#c91f37', '#147849', '#d69924', '#225ec7', '#8a33c2'];
    const ribCols = ['#ffe484', '#ffffff', '#ff5a7a', '#8cf5ff'];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.22;
      const dist = 1.55 + (i % 2) * 0.28;
      const w = 0.32 + (i % 3) * 0.06;
      const h = 0.26 + ((i + 1) % 3) * 0.06;
      const gBox = new THREE.Group();
      gBox.position.set(Math.cos(a) * dist, h * 0.5 + 0.02, Math.sin(a) * dist);
      gBox.rotation.y = a;
      const bMat = new THREE.MeshStandardMaterial({ color: giftCols[i % giftCols.length], roughness: 0.32, metalness: 0.22 });
      const rMat = new THREE.MeshStandardMaterial({ color: ribCols[i % ribCols.length], emissive: ribCols[i % ribCols.length], emissiveIntensity: 0.35, metalness: 0.7 });
      gBox.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, w), bMat));
      gBox.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.025, h + 0.02, 0.045), rMat));
      gBox.add(new THREE.Mesh(new THREE.BoxGeometry(0.045, h + 0.02, w + 0.025), rMat));
      treeHolder.add(gBox);
    }
  }
  buildPreviewTree('nordic');

  // Sculpted 3D Reindeer & Ornate Sleigh matching desktop edition (head/Rudolph always leads forward along +Z)
  function createHeroAntler(antlerMat, side) {
    const g = new THREE.Group();
    const mainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(side * 0.08, 0.22, -0.08),
      new THREE.Vector3(side * 0.19, 0.48, -0.04),
      new THREE.Vector3(side * 0.24, 0.72, 0.14),
      new THREE.Vector3(side * 0.18, 0.88, 0.30)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 14, 0.022, 6, false), antlerMat));

    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.04, 0.11, -0.04),
      new THREE.Vector3(side * 0.06, 0.22, 0.18),
      new THREE.Vector3(side * 0.03, 0.34, 0.30)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(browCurve, 8, 0.015, 5, false), antlerMat));

    const midTine = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.16, 0.42, -0.05),
      new THREE.Vector3(side * 0.28, 0.58, 0.06),
      new THREE.Vector3(side * 0.32, 0.72, 0.16)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(midTine, 8, 0.014, 5, false), antlerMat));
    return g;
  }

  function createHeroReindeer(isLead) {
    const root = new THREE.Group();
    const furMat = new THREE.MeshStandardMaterial({
      color: isLead ? '#8a5838' : '#7a4d30',
      emissive: '#2b160a',
      emissiveIntensity: 0.35,
      roughness: 0.72,
      metalness: 0.05
    });
    const whiteManeMat = new THREE.MeshStandardMaterial({
      color: '#edeff5',
      emissive: '#38465c',
      emissiveIntensity: 0.35,
      roughness: 0.85
    });
    const antlerMat = new THREE.MeshStandardMaterial({
      color: '#c9b28d',
      emissive: '#3a2d1b',
      emissiveIntensity: 0.28,
      roughness: 0.55
    });
    const leatherMat = new THREE.MeshStandardMaterial({ color: '#4a2016', roughness: 0.5, metalness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#ffd25a',
      emissive: '#c48318',
      emissiveIntensity: 0.75,
      metalness: 0.8,
      roughness: 0.22
    });
    const hoofMat = new THREE.MeshStandardMaterial({ color: '#1c1512', roughness: 0.45 });

    const chestBarrel = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), furMat);
    chestBarrel.scale.set(0.86, 0.96, 1.22);
    chestBarrel.position.set(0, 0.04, 0.24);
    root.add(chestBarrel);

    const midTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.62, 6, 10), furMat);
    midTorso.rotation.x = Math.PI / 2;
    midTorso.position.set(0, 0.02, -0.02);
    root.add(midTorso);

    const hindQuarter = new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 8), furMat);
    hindQuarter.scale.set(0.86, 0.95, 1.15);
    hindQuarter.position.set(0, 0.03, -0.34);
    root.add(hindQuarter);

    const ruffGroup = new THREE.Group();
    ruffGroup.position.set(0, 0.03, 0.42);
    const mainRuff = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), whiteManeMat);
    mainRuff.scale.set(0.86, 1.15, 0.92);
    ruffGroup.add(mainRuff);
    const lowerRuff = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.34, 8), whiteManeMat);
    lowerRuff.rotation.x = Math.PI + 0.35;
    lowerRuff.position.set(0, -0.18, 0.05);
    ruffGroup.add(lowerRuff);
    root.add(ruffGroup);

    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 8), whiteManeMat);
    tail.position.set(0, 0.16, -0.62);
    tail.rotation.x = -0.85;
    root.add(tail);

    const strapChest = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.035, 6, 16), leatherMat);
    strapChest.position.set(0, 0.04, 0.26);
    strapChest.rotation.x = 0.38;
    root.add(strapChest);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 5, 5),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#ffe588' : '#ffb84d' })
      );
      bulb.position.set(Math.cos(a) * 0.295, 0.04 + Math.sin(a) * 0.295, 0.26 - Math.sin(a) * 0.11);
      root.add(bulb);
    }

    const neckPivot = new THREE.Group();
    neckPivot.position.set(0, 0.14, 0.38);
    root.add(neckPivot);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.23, 0.56, 10), furMat);
    neck.position.set(0, 0.24, 0.14);
    neck.rotation.x = 0.45;
    neckPivot.add(neck);

    const neckMane = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.21, 0.42, 8), whiteManeMat);
    neckMane.position.set(0, 0.14, 0.19);
    neckMane.rotation.x = 0.45;
    neckPivot.add(neckMane);

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.48, 0.28);
    neckPivot.add(headPivot);

    headPivot.add(new THREE.Mesh(new THREE.SphereGeometry(0.165, 10, 8), furMat));

    const muzzle = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.22, 5, 8), furMat);
    muzzle.rotation.x = Math.PI / 2 + 0.18;
    muzzle.position.set(0, -0.05, 0.18);
    headPivot.add(muzzle);

    const bridle = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.018, 6, 12), goldMat);
    bridle.position.set(0, -0.03, 0.16);
    headPivot.add(bridle);

    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.16, 6), furMat);
      ear.position.set(s * 0.13, 0.08, -0.06);
      ear.rotation.z = -s * 0.72;
      ear.rotation.x = -0.2;
      headPivot.add(ear);

      const antler = createHeroAntler(antlerMat, s);
      antler.position.set(s * 0.06, 0.13, -0.02);
      headPivot.add(antler);
    }

    const noseMat = isLead
      ? new THREE.MeshStandardMaterial({ color: '#ff2b44', emissive: '#ff1f3d', emissiveIntensity: 2.6, roughness: 0.2 })
      : new THREE.MeshStandardMaterial({ color: '#1b1311', roughness: 0.4 });
    const nose = new THREE.Mesh(new THREE.SphereGeometry(isLead ? 0.065 : 0.042, 8, 8), noseMat);
    nose.position.set(0, -0.06, 0.31);
    headPivot.add(nose);

    if (isLead) {
      const noseGlow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: softGlowTex,
          color: '#ff3b52',
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      noseGlow.scale.set(0.75, 0.75, 1);
      nose.add(noseGlow);
    }

    const makeLeg = (x, y, z, isFront) => {
      const upperPivot = new THREE.Group();
      upperPivot.position.set(x, y, z);

      const upperBone = new THREE.Mesh(
        new THREE.CylinderGeometry(isFront ? 0.062 : 0.082, 0.046, 0.38, 7),
        furMat
      );
      upperBone.position.y = -0.19;
      upperPivot.add(upperBone);

      const lowerPivot = new THREE.Group();
      lowerPivot.position.set(0, -0.37, 0);
      upperPivot.add(lowerPivot);

      const lowerBone = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.032, 0.36, 7), furMat);
      lowerBone.position.y = -0.18;
      lowerPivot.add(lowerBone);

      const fetlock = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 6), whiteManeMat);
      fetlock.position.y = -0.34;
      lowerPivot.add(fetlock);

      const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 0.075, 6), hoofMat);
      hoof.position.set(0, -0.39, 0.02);
      lowerPivot.add(hoof);

      root.add(upperPivot);
      return { upperPivot, lowerPivot, isFront };
    };

    const legs = {
      fl: makeLeg(-0.15, -0.08, 0.34, true),
      fr: makeLeg(0.15, -0.08, 0.34, true),
      bl: makeLeg(-0.15, -0.08, -0.36, false),
      br: makeLeg(0.15, -0.08, -0.36, false)
    };

    return { root, neckPivot, headPivot, tail, legs };
  }

  function createHeroOrnateSleighAndSanta() {
    const group = new THREE.Group();
    const sleighRed = new THREE.MeshStandardMaterial({
      color: '#b81026',
      emissive: '#3d040c',
      emissiveIntensity: 0.42,
      roughness: 0.28,
      metalness: 0.25
    });
    const goldTrim = new THREE.MeshStandardMaterial({
      color: '#ffd257',
      emissive: '#a66d14',
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.2
    });
    const furWhite = new THREE.MeshStandardMaterial({
      color: '#f2f6ff',
      emissive: '#334054',
      emissiveIntensity: 0.25,
      roughness: 0.85
    });
    const santaRed = new THREE.MeshStandardMaterial({
      color: '#c9142b',
      emissive: '#42050d',
      emissiveIntensity: 0.38,
      roughness: 0.65
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: '#f5c2a0',
      emissive: '#3b2418',
      emissiveIntensity: 0.22,
      roughness: 0.65
    });
    const beltMat = new THREE.MeshStandardMaterial({ color: '#1a1514', roughness: 0.4 });

    const sleighShape = new THREE.Shape();
    sleighShape.moveTo(-0.98, 0.22);
    sleighShape.quadraticCurveTo(-1.12, 0.92, -0.78, 1.12);
    sleighShape.quadraticCurveTo(-0.42, 1.05, -0.30, 0.62);
    sleighShape.quadraticCurveTo(0.10, 0.56, 0.52, 0.72);
    sleighShape.quadraticCurveTo(0.95, 0.88, 1.06, 0.62);
    sleighShape.quadraticCurveTo(0.96, 0.24, 0.65, 0.22);
    sleighShape.closePath();

    const hullGeo = new THREE.ExtrudeGeometry(sleighShape, {
      depth: 1.08,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04
    });
    hullGeo.center();
    const hullMesh = new THREE.Mesh(hullGeo, sleighRed);
    hullMesh.rotation.y = -Math.PI / 2;
    hullMesh.position.set(0, 0.65, 0);
    group.add(hullMesh);

    for (const sx of [-0.48, 0.48]) {
      const runnerCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx, 0.42, -1.25),
        new THREE.Vector3(sx, 0.14, -1.05),
        new THREE.Vector3(sx, 0.05, -0.4),
        new THREE.Vector3(sx, 0.05, 0.55),
        new THREE.Vector3(sx, 0.22, 1.15),
        new THREE.Vector3(sx, 0.52, 1.28),
        new THREE.Vector3(sx, 0.56, 1.02)
      ]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(runnerCurve, 32, 0.036, 7, false), goldTrim));

      for (const sz of [-0.62, 0.05, 0.62]) {
        const strutCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(sx, 0.07, sz),
          new THREE.Vector3(sx, 0.20, sz + 0.08),
          new THREE.Vector3(sx, 0.34, sz)
        ]);
        group.add(new THREE.Mesh(new THREE.TubeGeometry(strutCurve, 10, 0.025, 5, false), goldTrim));
      }

      const trimCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 1.18, 1.08, -0.82),
        new THREE.Vector3(sx * 1.18, 0.65, -0.18),
        new THREE.Vector3(sx * 1.18, 0.72, 0.58),
        new THREE.Vector3(sx * 1.18, 0.68, 0.98)
      ]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(trimCurve, 22, 0.028, 6, false), goldTrim));
    }

    const bellPivot = new THREE.Group();
    bellPivot.position.set(0, 0.72, -1.16);
    const bellBody = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 10), goldTrim);
    bellBody.position.y = -0.1;
    bellPivot.add(bellBody);
    const bellClapper = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), goldTrim);
    bellClapper.position.y = -0.21;
    bellPivot.add(bellClapper);
    group.add(bellPivot);

    const fairyColors = ['#ff3b5c', '#ffd33d', '#2ef28a', '#48c6ff'];
    const sleighBulbs = [];
    for (const sx of [-0.57, 0.57]) {
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const bz = THREE.MathUtils.lerp(-0.92, 0.96, t);
        const by = 0.64 + Math.sin(t * Math.PI * 2) * 0.14 + (t < 0.25 ? 0.28 : 0);
        const col = fairyColors[i % fairyColors.length];
        const mat = new THREE.MeshBasicMaterial({ color: col });
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 6), mat);
        bulb.position.set(sx, by, bz);
        group.add(bulb);
        sleighBulbs.push({ mat, baseCol: new THREE.Color(col), phase: i * 0.7 + sx });
      }
    }

    const giftSpecs = [
      { pos: [-0.24, 0.96, -0.52], size: [0.36, 0.32, 0.34], col: '#d49a28', rib: '#c92238' },
      { pos: [0.22, 0.98, -0.56], size: [0.36, 0.36, 0.32], col: '#228c56', rib: '#ffe07d' },
      { pos: [0.02, 1.24, -0.54], size: [0.3, 0.28, 0.3], col: '#2f6ee0', rib: '#ffffff' }
    ];
    for (const g of giftSpecs) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(...g.size), new THREE.MeshStandardMaterial({ color: g.col, roughness: 0.4 }));
      box.position.set(...g.pos);
      group.add(box);
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(g.size[0] + 0.02, g.size[1] + 0.02, 0.06),
        new THREE.MeshStandardMaterial({ color: g.rib, emissive: g.rib, emissiveIntensity: 0.3, metalness: 0.5 })
      );
      rib.position.set(...g.pos);
      group.add(rib);
    }

    // Santa Claus facing +Z
    const santa = new THREE.Group();
    santa.position.set(0, 0.78, 0.05);
    group.add(santa);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), santaRed);
    torso.scale.set(1.02, 1.12, 0.95);
    torso.position.y = 0.32;
    santa.add(torso);

    const collarFur = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 14), furWhite);
    collarFur.rotation.x = Math.PI / 2;
    collarFur.position.y = 0.58;
    santa.add(collarFur);

    const goldTrimVest = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.06), goldTrim);
    goldTrimVest.position.set(0, 0.32, 0.29);
    santa.add(goldTrimVest);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.325, 0.33, 0.09, 12), beltMat);
    belt.position.y = 0.22;
    santa.add(belt);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 0.05), goldTrim);
    buckle.position.set(0, 0.22, 0.32);
    santa.add(buckle);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), skinMat);
    head.position.y = 0.72;
    santa.add(head);

    const beardMain = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), furWhite);
    beardMain.scale.set(1.05, 1.35, 0.85);
    beardMain.position.set(0, 0.56, 0.13);
    santa.add(beardMain);

    for (const s of [-1, 1]) {
      const mustache = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.08, 4, 6), furWhite);
      mustache.rotation.z = s * 1.15;
      mustache.position.set(s * 0.075, 0.66, 0.21);
      santa.add(mustache);

      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), beltMat);
      eye.position.set(s * 0.06, 0.75, 0.175);
      santa.add(eye);
    }

    const hatTrim = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.055, 7, 14), furWhite);
    hatTrim.rotation.x = Math.PI / 2;
    hatTrim.position.y = 0.85;
    santa.add(hatTrim);

    const hatCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.86, 0),
      new THREE.Vector3(0.02, 1.06, -0.05),
      new THREE.Vector3(0.05, 1.14, -0.22)
    ]);
    santa.add(new THREE.Mesh(new THREE.TubeGeometry(hatCurve, 10, 0.11, 7, false), santaRed));

    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.058, 7, 7), furWhite);
    pom.position.set(0.05, 1.14, -0.24);
    santa.add(pom);

    const reinArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.26, 5, 7), santaRed);
    reinArm.position.set(-0.26, 0.44, 0.24);
    reinArm.rotation.x = 1.15;
    santa.add(reinArm);

    const waveArmPivot = new THREE.Group();
    waveArmPivot.position.set(0.32, 0.48, 0.08);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.26, 5, 7), santaRed);
    arm.position.set(0.1, 0.14, 0.06);
    arm.rotation.z = -0.68;
    waveArmPivot.add(arm);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.028, 5, 10), furWhite);
    cuff.position.set(0.2, 0.24, 0.08);
    cuff.rotation.z = -0.68;
    waveArmPivot.add(cuff);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.068, 7, 7), beltMat);
    glove.position.set(0.24, 0.29, 0.1);
    waveArmPivot.add(glove);
    santa.add(waveArmPivot);

    const sleighWarmLight = new THREE.PointLight('#ffdf9e', 2.4, 9, 1.3);
    sleighWarmLight.position.set(0, 1.6, 1.8);
    group.add(sleighWarmLight);

    return { group, waveArmPivot, bellPivot, sleighBulbs };
  }

  // Assemble full Santa Convoy facing strictly +Z (Rudolph leading forward!)
  const santaConvoy = new THREE.Group();
  const sleighBundle = createHeroOrnateSleighAndSanta();
  sleighBundle.group.position.set(0, 0, -1.9);
  santaConvoy.add(sleighBundle.group);

  const heroReindeerSlots = [
    { x: 0, y: 0.56, z: 2.65, lead: true, phase: 0.0 },
    { x: -0.58, y: 0.5, z: 1.05, lead: false, phase: 1.1 },
    { x: 0.58, y: 0.5, z: 1.05, lead: false, phase: 2.2 }
  ];
  const heroReindeer = heroReindeerSlots.map((s) => {
    const r = createHeroReindeer(s.lead);
    r.root.position.set(s.x, s.y, s.z);
    r.baseY = s.y;
    r.phase = s.phase;
    santaConvoy.add(r.root);
    return r;
  });

  const reinMat = new THREE.LineBasicMaterial({ color: '#ffe082', transparent: true, opacity: 0.85 });
  const reinPts = [];
  for (const r of heroReindeer) {
    reinPts.push(new THREE.Vector3(r.root.position.x * 0.45, 1.15, -1.25));
    reinPts.push(new THREE.Vector3(r.root.position.x, r.root.position.y + 0.35, r.root.position.z + 0.35));
  }
  santaConvoy.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(reinPts), reinMat));

  santaConvoy.scale.setScalar(0.5);
  scene.add(santaConvoy);

  // Sparkling gold sleigh dust trail behind sleigh
  const trailMax = 120;
  const trailPos = new Float32Array(trailMax * 3);
  const trailLife = new Float32Array(trailMax);
  const trailVel = [];
  let trailCursor = 0;
  let trailAccum = 0;
  for (let i = 0; i < trailMax; i++) {
    trailPos[i * 3 + 1] = -999;
    trailVel.push(new THREE.Vector3());
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  const trailPoints = new THREE.Points(
    trailGeo,
    new THREE.PointsMaterial({
      size: 0.38,
      map: softGlowTex,
      color: '#ffe49e',
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  trailPoints.frustumCulled = false;
  scene.add(trailPoints);

  const evalSantaOrbit = (angle, out) => {
    out.set(
      Math.sin(angle) * 4.2,
      4.45 + Math.sin(angle * 2.0) * 0.32,
      Math.cos(angle) * 3.1
    );
    return out;
  };
  const santaCurrPos = new THREE.Vector3();
  const santaNextPos = new THREE.Vector3();

  // 3D Snowfall inside preview stage
  const snowCount = 320;
  const snowPos = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 14;
    snowPos[i * 3 + 1] = Math.random() * 9;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    size: 0.24,
    map: softGlowTex,
    color: '#eef8ff',
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const snowPts = new THREE.Points(snowGeo, snowMat);
  scene.add(snowPts);

  // Drag orbit & click surge
  let drag = false;
  let moved = false;
  let lx = 0;
  let ly = 0;
  let yaw = 0;
  let pitch = 0.16;

  stage.addEventListener('pointerdown', (e) => {
    drag = true;
    moved = false;
    lx = e.clientX;
    ly = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - lx;
    const dy = e.clientY - ly;
    if (Math.hypot(dx, dy) > 4) moved = true;
    lx = e.clientX;
    ly = e.clientY;
    yaw -= dx * 0.008;
    pitch = THREE.MathUtils.clamp(pitch + dy * 0.005, -0.15, 0.55);
  });
  window.addEventListener('pointerup', (e) => {
    if (!drag) return;
    drag = false;
    if (!moved) {
      const r = stage.getBoundingClientRect();
      const normU = THREE.MathUtils.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.1, 0.9);
      pulses[pulseIdx].set(normU, 0, 1.5, 0.1);
      pulseIdx = (pulseIdx + 1) % pulses.length;
    }
  });

  // UI Bindings for Hero Preview
  const tagEl = document.getElementById('preview-overlay-tag');
  const updateTag = () => {
    const th = THEMES[activeThemeKey] || THEMES.emerald;
    tagEl.textContent = `${previewTreeStyle.toUpperCase()} · ${th.name}`;
  };

  document.querySelectorAll('#preview-tree-pills [data-tree]').forEach((btn) => {
    btn.addEventListener('click', () => {
      previewTreeStyle = btn.dataset.tree;
      document.querySelectorAll('#preview-tree-pills [data-tree]').forEach((b) =>
        b.classList.toggle('active', b.dataset.tree === previewTreeStyle)
      );
      buildPreviewTree(previewTreeStyle);
      updateTag();
    });
  });

  document.querySelectorAll('.preview-theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeThemeKey = btn.dataset.theme;
      document.querySelectorAll('.preview-theme-btn').forEach((b) =>
        b.classList.toggle('active', b.dataset.theme === activeThemeKey)
      );
      updateTag();
    });
  });

  const snowRange = document.getElementById('preview-snow-range');
  const snowVal = document.getElementById('preview-snow-val');
  snowRange.addEventListener('input', () => {
    previewSnowAmount = Number(snowRange.value);
    snowVal.textContent = `${Math.round(previewSnowAmount * 100)}%`;
  });

  let prevTs = performance.now();
  function tickHero(ts) {
    requestAnimationFrame(tickHero);
    const dt = Math.min(0.05, (ts - prevTs) / 1000);
    prevTs = ts;
    const t = ts * 0.001;

    const th = THEMES[activeThemeKey] || THEMES.emerald;
    auroraMat.uniforms.uTime.value = t;
    auroraMat.uniforms.uLower.value.lerp(new THREE.Color(th.lower), 0.18);
    auroraMat.uniforms.uMid.value.lerp(new THREE.Color(th.mid), 0.18);
    auroraMat.uniforms.uUpper.value.lerp(new THREE.Color(th.upper), 0.18);

    for (const p of pulses) {
      if (p.z > 0.01) p.y += dt;
    }

    if (treeLightsMat) {
      treeLightsMat.color.lerp(new THREE.Color(th.lower), 0.1);
    }
    if (treeStar) {
      treeStar.rotation.y = t * 0.9;
    }

    // Orbit Santa & sculpted Reindeer forward along tangent vector (Rudolph red nose leading!)
    const orbitAngle = t * 0.48;
    evalSantaOrbit(orbitAngle, santaCurrPos);
    evalSantaOrbit(orbitAngle + 0.04, santaNextPos);
    santaConvoy.position.copy(santaCurrPos);
    santaConvoy.lookAt(santaNextPos);
    santaConvoy.rotateZ(-0.12);
    santaConvoy.updateMatrixWorld();

    const gallopSpeed = 8.4;
    for (const r of heroReindeer) {
      const g = t * gallopSpeed + r.phase;
      r.root.position.y = r.baseY + Math.sin(g) * 0.18;
      r.root.rotation.x = Math.cos(g) * 0.11;
      r.neckPivot.rotation.x = Math.sin(g - 0.5) * 0.15;
      r.headPivot.rotation.x = -Math.sin(g - 0.3) * 0.1;
      r.tail.rotation.y = Math.sin(g * 1.5) * 0.25;

      const fl = Math.sin(g);
      const fr = Math.sin(g + 0.55);
      const bl = Math.sin(g + Math.PI);
      const br = Math.sin(g + Math.PI + 0.55);

      r.legs.fl.upperPivot.rotation.x = fl * 0.85 - 0.16;
      r.legs.fl.lowerPivot.rotation.x = Math.max(0, -fl * 1.0 + 0.38);

      r.legs.fr.upperPivot.rotation.x = fr * 0.85 - 0.16;
      r.legs.fr.lowerPivot.rotation.x = Math.max(0, -fr * 1.0 + 0.38);

      r.legs.bl.upperPivot.rotation.x = bl * 0.78 + 0.14;
      r.legs.bl.lowerPivot.rotation.x = -Math.max(0, bl * 0.9 + 0.25);

      r.legs.br.upperPivot.rotation.x = br * 0.78 + 0.14;
      r.legs.br.lowerPivot.rotation.x = -Math.max(0, br * 0.9 + 0.25);
    }

    sleighBundle.waveArmPivot.rotation.z = Math.sin(t * 3.8) * 0.34;
    sleighBundle.bellPivot.rotation.x = Math.sin(t * 6.2) * 0.24;
    for (const b of sleighBundle.sleighBulbs) {
      const lum = 0.55 + 0.45 * Math.sin(t * 5.2 + b.phase);
      b.mat.color.copy(b.baseCol).multiplyScalar(0.5 + lum * 0.75);
    }

    trailAccum += dt;
    if (trailAccum >= 0.03) {
      trailAccum = 0;
      const rearLocal = new THREE.Vector3((Math.random() - 0.5) * 0.7, 0.25, -3.2);
      rearLocal.applyMatrix4(santaConvoy.matrixWorld);
      const idx = trailCursor;
      trailCursor = (trailCursor + 1) % trailMax;
      trailPos[idx * 3] = rearLocal.x;
      trailPos[idx * 3 + 1] = rearLocal.y;
      trailPos[idx * 3 + 2] = rearLocal.z;
      trailVel[idx].set((Math.random() - 0.5) * 0.4, -0.35 - Math.random() * 0.25, (Math.random() - 0.5) * 0.4);
      trailLife[idx] = 1.0;
    }
    let trailDirty = false;
    for (let i = 0; i < trailMax; i++) {
      if (trailLife[i] > 0) {
        trailLife[i] -= dt * 0.65;
        trailPos[i * 3] += trailVel[i].x * dt;
        trailPos[i * 3 + 1] += trailVel[i].y * dt;
        trailPos[i * 3 + 2] += trailVel[i].z * dt;
        if (trailLife[i] <= 0) {
          trailLife[i] = 0;
          trailPos[i * 3 + 1] = -999;
        }
        trailDirty = true;
      }
    }
    if (trailDirty) {
      trailGeo.attributes.position.needsUpdate = true;
    }

    // Update 3D preview snowfall
    const drawCount = Math.floor(snowCount * previewSnowAmount);
    snowGeo.setDrawRange(0, drawCount);
    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < drawCount; i++) {
      arr[i * 3 + 1] -= dt * (1.2 + (i % 5) * 0.25);
      arr[i * 3] += Math.sin(t + i) * dt * 0.35;
      if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 8.8;
    }
    snowGeo.attributes.position.needsUpdate = true;

    const autoYaw = yaw + Math.sin(t * 0.24) * 0.22;
    const dist = 10.6;
    camera.position.set(
      Math.sin(autoYaw) * Math.cos(pitch) * dist,
      2.6 + Math.sin(pitch) * dist,
      Math.cos(autoYaw) * Math.cos(pitch) * dist
    );
    camera.lookAt(0, 2.7, -1.0);

    renderer.render(scene, camera);
  }
  requestAnimationFrame(tickHero);
})();
