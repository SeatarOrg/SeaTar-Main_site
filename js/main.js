/* ==========================================================================
   SeaTar · main.js  v1.2
   无框架、无依赖。负责：提示条、导航、抽屉、区块高亮、中英切换、数据渲染、
   项目筛选、复制、数字递增、出现动效、按钮加载态。
   依据《海渡 SeaTar 官网美术设计规范》6.1 / 6.10–6.18 / 8.5–8.8 / 9 / 10 章
   ========================================================================== */
(function () {
  'use strict';

  /* ================================================================ 配置 */
  var SCRIPT = document.currentScript;
  /* 以本脚本所在目录为基准加载英文词典，404 页出现在任意深度路径时也能找到 */
  var BASE = SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/[^/]*$/, '') : 'js/';
  var LANG_KEY = 'seatar.lang';
  var NOTICE_KEY = 'seatar.notice.dismissed';
  /* 数据条、项目、成员的内容在 data/stats.js、data/projects.js、data/crew.js，
     由 index.html 在本脚本之前加载，分别写入 window.SEATAR_STATS / SEATAR_PROJECTS / SEATAR_CREW。
     头像墙最多 2 行 × 12 格（8.8 节） */
  var CREW_MAX = 24;
  var DEFAULT_LICENSE = 'GPL-3.0';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var html = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var live = $('#live');

  function announce(msg) {
    if (!live || !msg) return;
    live.textContent = '';
    window.setTimeout(function () { live.textContent = msg; }, 60);
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function icon(name, cls) {
    return '<svg viewBox="0 0 24 24" class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + esc(name) + '"></use></svg>';
  }

  /* 只放行 http(s)、mailto、站内绝对/相对路径，挡掉 javascript: 之类的协议 */
  function safeUrl(url) {
    var u = String(url == null ? '' : url).trim();
    /* "/" 开头但不是 "//"（协议相对地址会跳到站外）；相对路径允许带 ? 或 # */
    if (/^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(u) || /^[\w.-]+([\/?#]|$)/.test(u)) return u;
    return '#';
  }

  function fetchJSON(path) {
    return fetch(path, { credentials: 'same-origin' }).then(function (res) {
      if (!res.ok) throw new Error(path + ' ' + res.status);
      return res.json();
    });
  }

  /* ============================================== 脚本内生成的界面文案 */
  var STR = {
    zh: {
      noticeClosed: '提示条已关闭',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
      copy: '复制',
      copied: '已复制',
      copiedLive: '已复制到剪贴板',
      copyFailed: '复制失败，请手动选择代码',
      showing: function (n) { return '显示 ' + n + ' 个项目'; },
      viewSource: '查看源码',
      loadFailed: '项目数据加载失败，请稍后重试',
      readMeta: function (p) { return p.date + ' · 阅读 ' + p.readingTime + ' 分钟'; },
      avatarAlt: function (name) { return name + ' 的头像'; },
      crewMore: function (n) { return '查看全部 ' + n + ' 位贡献者'; },
      langSwitched: '已切换到中文',
      langFailed: '英文版加载失败，请稍后重试',
      all: '全部'
    },
    en: {
      noticeClosed: 'Notice dismissed',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      copy: 'Copy',
      copied: 'Copied',
      copiedLive: 'Copied to clipboard',
      copyFailed: 'Copy failed. Please select the code manually.',
      showing: function (n) { return 'Showing ' + n + (n === 1 ? ' project' : ' projects'); },
      viewSource: 'View source',
      loadFailed: 'Could not load projects. Please try again later.',
      readMeta: function (p) { return p.date + ' · ' + p.readingTime + ' min read'; },
      avatarAlt: function (name) { return 'Avatar of ' + name; },
      crewMore: function (n) { return 'See all ' + n + ' contributors'; },
      langSwitched: 'Switched to English',
      langFailed: 'Could not load the English version. Please try again later.',
      all: 'All'
    }
  };

  var lang = 'zh';
  function t(key) { return STR[lang][key]; }

  /* 数据里的 en 字段优先（仅英文模式），缺失时回退中文。用于 data/posts.json 的 { en: {...} } 写法 */
  function loc(item, field) {
    if (lang === 'en' && item && item.en && item.en[field] != null) return item.en[field];
    return item ? item[field] : '';
  }

  /* 用于 data/*.js 的扁平写法：英文模式下优先读 字段_en，空着就用中文 */
  function pickF(item, field) {
    if (!item) return '';
    var en = item[field + '_en'];
    if (lang === 'en' && en != null && en !== '') return en;
    return item[field] == null ? '' : item[field];
  }

  /* ============================================================== 提示条 */
  var body = document.body;

  function dismissNotice(speak) {
    body.classList.remove('has-notice');
    body.classList.add('notice-dismissed');
    if (speak) announce(t('noticeClosed'));
  }
  try {
    if (window.localStorage.getItem(NOTICE_KEY) === '1') dismissNotice(false);
  } catch (e) { /* 隐私模式下忽略 */ }

  var noticeClose = $('#notice-close');
  if (noticeClose) {
    noticeClose.addEventListener('click', function () {
      dismissNotice(true);
      try { window.localStorage.setItem(NOTICE_KEY, '1'); } catch (e) {}
      var logo = $('.nav__logo');
      if (logo) logo.focus({ preventScroll: true });   /* 关闭按钮消失后焦点不丢失 */
    });
  }

  /* ================================================================ 导航 */
  var topbar = $('#topbar');
  var backTop = $('#back-to-top');
  var sectionIds = ['about', 'projects', 'learn', 'join', 'community'];
  /* 只处理本页锚点；404 页的链接是 /#about，不参与高亮 */
  var anchorLinks = $$('.nav__link, .drawer__link').filter(function (a) {
    return (a.getAttribute('href') || '').charAt(0) === '#';
  });

  function setActiveLink() {
    if (!anchorLinks.length) return;
    var mid = window.innerHeight * 0.5;
    var current = null;
    for (var i = 0; i < sectionIds.length; i++) {
      var el = document.getElementById(sectionIds[i]);
      if (!el) continue;
      var r = el.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) { current = sectionIds[i]; break; }
    }
    anchorLinks.forEach(function (a) {
      if (current && a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  var ticking = false;
  function onScroll() {
    var y = window.pageYOffset || html.scrollTop;
    if (topbar) {
      topbar.classList.toggle('is-solid', y >= 24);
      topbar.classList.toggle('is-scrolled', y > 8);
    }
    if (backTop) backTop.classList.toggle('is-visible', y > window.innerHeight * 0.9);
    setActiveLink();
    ticking = false;
  }
  function requestScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);

  /* ================================================================ 抽屉 */
  var burger = $('#burger');
  var drawer = $('#drawer');
  var drawerTimer = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function isDrawerOpen() { return !!drawer && drawer.classList.contains('is-open'); }

  function openDrawer() {
    if (!drawer || !burger || isDrawerOpen()) return;
    window.clearTimeout(drawerTimer);
    drawer.hidden = false;
    void drawer.offsetWidth;              /* 强制重排，保证滑入过渡生效 */
    drawer.classList.add('is-open');
    body.classList.add('is-locked');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', t('closeMenu'));
    document.addEventListener('keydown', onDrawerKey);
    var first = $('.drawer__link', drawer);
    window.setTimeout(function () { if (first) first.focus(); }, reduceMotion ? 0 : 60);
  }

  /* restoreFocus=false 用于点击抽屉内链接：让浏览器把视线带到目标区块 */
  function closeDrawer(restoreFocus) {
    if (!isDrawerOpen()) return;
    drawer.classList.remove('is-open');
    body.classList.remove('is-locked');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', t('openMenu'));
    document.removeEventListener('keydown', onDrawerKey);
    drawerTimer = window.setTimeout(function () { drawer.hidden = true; }, reduceMotion ? 0 : 240);
    if (restoreFocus !== false) burger.focus({ preventScroll: true });
  }

  function onDrawerKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
    if (e.key !== 'Tab') return;
    var items = $$(FOCUSABLE, drawer).filter(function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (isDrawerOpen()) closeDrawer(); else openDrawer();
    });
    $$('[data-drawer-close]', drawer).forEach(function (el) {
      el.addEventListener('click', function () { closeDrawer(); });
    });
    $$('.drawer__link', drawer).forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(false); });
    });
    /* 抽屉开着时把窗口拉宽到桌面断点，菜单按钮会被隐藏，需要同时关掉抽屉 */
    window.addEventListener('resize', function () {
      if (window.innerWidth < 1024 || !isDrawerOpen()) return;
      var hadFocus = drawer.contains(document.activeElement);
      closeDrawer(false);
      /* 桌面端菜单按钮已隐藏，焦点交给 Logo，避免掉回 <body> */
      if (hadFocus) {
        var logo = $('.nav__logo');
        if (logo) logo.focus({ preventScroll: true });
      }
    });
  }

  /* ============================================================ 中英切换 */
  /* 页面上写死的中文由 data-i18n（纯文本）、data-i18n-html（含 <br> 等标记）、
     data-i18n-attr="属性:键;属性:键" 三种标记声明；英文词典在 js/i18n-en.js，
     首次切到英文时才加载。中文原文在第一次切换前从 DOM 快照，不另存一份。 */
  var dictPromise = null;

  function loadDict() {
    if (window.SEATAR_I18N_EN) return Promise.resolve(window.SEATAR_I18N_EN);
    if (dictPromise) return dictPromise;
    dictPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = BASE + 'i18n-en.js';
      s.async = true;
      s.onload = function () {
        if (window.SEATAR_I18N_EN) resolve(window.SEATAR_I18N_EN);
        else reject(new Error('i18n-en.js loaded but empty'));
      };
      s.onerror = function () { dictPromise = null; reject(new Error('i18n-en.js failed')); };
      document.head.appendChild(s);
    });
    return dictPromise;
  }

  function remember(el, slot, read) {
    var store = el.__seatarZh || (el.__seatarZh = {});
    if (!(slot in store)) store[slot] = read();
    return store[slot];
  }

  function applyLang(next, dict) {
    lang = next;
    var useEn = next === 'en' && !!dict;
    function pick(key, zh) { return useEn && dict[key] != null ? dict[key] : zh; }

    $$('[data-i18n]').forEach(function (el) {
      var zh = remember(el, 'text', function () { return el.textContent; });
      el.textContent = pick(el.getAttribute('data-i18n'), zh);
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var zh = remember(el, 'html', function () { return el.innerHTML; });
      el.innerHTML = pick(el.getAttribute('data-i18n-html'), zh);   /* 词典是站内文件，可信 */
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        var attr = (p[0] || '').trim();
        var key = (p[1] || '').trim();
        if (!attr || !key) return;
        var zh = remember(el, 'attr:' + attr, function () { return el.getAttribute(attr); });
        var value = pick(key, zh);
        if (value == null) el.removeAttribute(attr); else el.setAttribute(attr, value);
      });
    });

    html.setAttribute('lang', next === 'en' ? 'en' : 'zh-CN');
    $$('.lang').forEach(function (group) { group.setAttribute('data-lang', next); });
    $$('.lang__btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-value') === next));
    });
    if (burger) burger.setAttribute('aria-label', t(isDrawerOpen() ? 'closeMenu' : 'openMenu'));
    $$('[data-copy]').forEach(function (btn) {
      var label = $('[data-copy-label]', btn);
      if (label) label.textContent = t(btn.classList.contains('is-done') ? 'copied' : 'copy');
    });
    rerenderData();
  }

  /* 每次切换递增序号；词典加载期间用户又切回中文时，丢弃过期的英文结果 */
  var langRequest = 0;

  function setLang(next, fromUser) {
    next = next === 'en' ? 'en' : 'zh';
    var groups = $$('.lang');
    var req = ++langRequest;
    function done(ok) {
      if (req !== langRequest) return;
      groups.forEach(function (g) { g.removeAttribute('aria-busy'); });
      html.classList.remove('lang-pending');
      if (!fromUser) return;
      if (ok) {
        try { window.localStorage.setItem(LANG_KEY, next); } catch (e) {}
        announce(t('langSwitched'));
      } else {
        announce(STR.zh.langFailed + ' / ' + STR.en.langFailed);
      }
    }
    if (next === 'zh') { applyLang('zh', null); done(true); return Promise.resolve(); }
    groups.forEach(function (g) { g.setAttribute('aria-busy', 'true'); });
    return loadDict()
      .then(function (dict) {
        if (req !== langRequest) return;
        applyLang('en', dict); done(true);
      })
      .catch(function () {
        if (req !== langRequest) return;
        applyLang('zh', null); done(false);
      });
  }

  $$('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = btn.getAttribute('data-lang-value');
      if (next && next !== lang) setLang(next, true);
    });
  });

  /* ============================================================ 回到顶部 */
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      var skip = $('.skip-link');
      if (skip) skip.focus({ preventScroll: true });
    });
  }

  /* ============================================================ 出现动效 */
  var revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealIO.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ============================================================ 数字递增 */
  /* 数据条只播放一次递增动画；切换语言时重渲染的数字直接显示终值 */
  var statsAnimated = false;

  /* 按小数位输出；sep 为真时加千分位逗号（data/stats.js 里写了 '1,200' 就保留这种格式） */
  function fmtNum(n, decimals, sep) {
    var s = Number(n).toFixed(decimals);
    if (!sep) return s;
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var sep = el.getAttribute('data-sep') === '1';
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = fmtNum(target, decimals, sep); return; }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      var eased = 1 - Math.pow(1 - p, 3);           /* ease-out */
      el.textContent = fmtNum(target * eased, decimals, sep);
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = fmtNum(target, decimals, sep);
    }
    window.requestAnimationFrame(step);
  }

  /* 全局只保留一个观察器；数据条被重渲染时，run() 读取的是当时卡片里的数字 */
  var statsIO = null;

  function watchStats(card) {
    if (statsAnimated || statsIO) return;
    function run() {
      if (statsAnimated) return;
      statsAnimated = true;
      $$('[data-count]', card).forEach(animateCount);
    }
    if (!('IntersectionObserver' in window)) { run(); return; }
    statsIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        statsIO.disconnect();
        run();
      });
    }, { threshold: 0.4 });
    statsIO.observe(card);
  }

  /* ================================================================ 复制 */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('execCommand copy failed'));
    });
  }

  $$('[data-copy]').forEach(function (btn) {
    var timer = null;
    btn.addEventListener('click', function () {
      var block = btn.closest('.code');
      var pre = block ? $('pre', block) : null;
      if (!pre) return;
      var text = pre.textContent
        .split('\n')
        .map(function (line) { return line.replace(/^\s*\$ ?/, ''); })   /* 去掉命令提示符 */
        .join('\n')
        .replace(/\n+$/, '');
      var label = $('[data-copy-label]', btn);
      var use = $('use', btn);
      copyText(text).then(function () {
        window.clearTimeout(timer);
        btn.classList.add('is-done');
        if (label) label.textContent = t('copied');
        if (use) use.setAttribute('href', '#i-check');
        announce(t('copiedLive'));
        timer = window.setTimeout(function () {
          btn.classList.remove('is-done');
          if (label) label.textContent = t('copy');
          if (use) use.setAttribute('href', '#i-copy');
        }, 2000);
      }).catch(function () { announce(t('copyFailed')); });
    });
  });

  /* ======================================================= 按钮加载态 */
  /* 6.1 节：保留文字、左侧换成旋转圆环、锁定宽度、禁止重复点击。
     目前页面没有异步提交的按钮，提供给以后的表单使用：
     SeaTar.setLoading(btn, true) / SeaTar.setLoading(btn, false) */
  function setLoading(btn, on) {
    if (!btn) return;
    if (on) {
      if (btn.getAttribute('aria-busy') === 'true') return;
      btn.style.width = btn.offsetWidth + 'px';
      btn.setAttribute('aria-busy', 'true');
      var spinner = document.createElement('span');
      spinner.className = 'btn__spinner';
      spinner.setAttribute('aria-hidden', 'true');
      var firstIcon = btn.querySelector(':scope > svg');
      /* SVG 元素没有 hidden 属性的 DOM 接口，必须用 setAttribute，[hidden] 样式才会生效 */
      if (firstIcon && firstIcon === btn.firstElementChild) {
        firstIcon.setAttribute('hidden', '');
        btn.__seatarIcon = firstIcon;
      }
      btn.insertBefore(spinner, btn.firstChild);
      if (btn.tagName === 'BUTTON') btn.disabled = true;
    } else {
      var s = $('.btn__spinner', btn);
      if (s) s.parentNode.removeChild(s);
      if (btn.__seatarIcon) { btn.__seatarIcon.removeAttribute('hidden'); btn.__seatarIcon = null; }
      btn.removeAttribute('aria-busy');
      btn.style.width = '';
      if (btn.tagName === 'BUTTON') btn.disabled = false;
    }
  }
  window.SeaTar = { setLoading: setLoading, setLang: function (l) { return setLang(l, true); } };

  /* ============================================================ 项目渲染 */
  /* data/projects.js 里 status 填中文，这里决定标签颜色和英文文字；也兼容旧的英文写法 */
  var STATUS = {
    '招募中': { cls: 'tag--open', dot: true, en: 'Seeking help' },
    '开发中': { cls: 'tag--tech', dot: true, en: 'In progress' },
    '稳定版': { cls: 'tag--done', dot: true, en: 'Stable' },
    '已完成': { cls: 'tag--done', dot: true, en: 'Complete' },
    '已归档': { cls: 'tag--neutral', dot: false, en: 'Archived' }
  };
  var STATUS_ALIAS = { hiring: '招募中', wip: '开发中', stable: '稳定版', done: '已完成', archived: '已归档' };

  /* 数字 1240 → 1.2k；已经写成 '1.2k' 之类的文字原样显示；没填返回空串 */
  function formatCount(v) {
    if (v == null || v === '') return '';
    var n = Number(String(v).replace(/,/g, ''));
    if (isNaN(n)) return String(v);
    if (n >= 1000) {
      var k = n / 1000;
      return (k >= 10 ? Math.round(k) : Math.round(k * 10) / 10) + 'k';
    }
    return String(n);
  }

  function projectCard(item) {
    var key = STATUS_ALIAS[item.status] || item.status || '';
    var st = STATUS[key];
    var statusText = st ? (lang === 'en' ? st.en : key) : String(key);
    var tagList = pickF(item, 'tags');
    if (!Array.isArray(tagList)) tagList = tagList ? [String(tagList)] : [];
    var tags = tagList.slice(0, 3).map(function (tg) {
      return '<span class="tag tag--tech">' + esc(tg) + '</span>';
    });
    if (tagList.length > 3) tags.push('<span class="tag tag--neutral">+' + (tagList.length - 3) + '</span>');
    var stars = formatCount(item.stars);
    var forks = formatCount(item.forks);
    var license = item.license || DEFAULT_LICENSE;
    return '' +
      '<article class="project-card">' +
        '<div class="project-card__top">' +
          '<span class="project-card__icon">' + icon(item.icon || 'wave') + '</span>' +
          (statusText ? '<span class="tag ' + (st ? st.cls : 'tag--neutral') + '">' +
            (st && st.dot ? '<span class="tag__dot" aria-hidden="true"></span>' : '') + esc(statusText) +
          '</span>' : '') +
        '</div>' +
        '<h3 class="project-card__title">' +
          '<a class="project-card__link" href="' + esc(safeUrl(item.repo)) + '" target="_blank" rel="noopener">' + esc(pickF(item, 'name')) + '</a>' +
        '</h3>' +
        '<p class="project-card__summary">' + esc(pickF(item, 'summary')) + '</p>' +
        '<div class="project-card__tags">' + tags.join('') + '</div>' +
        '<div class="project-card__rule" aria-hidden="true"></div>' +
        '<div class="project-card__foot">' +
          '<div class="project-card__stats">' +
            (stars ? '<span class="project-card__stat"><span class="sr-only">Star</span>' + icon('star', 'icon--16') + esc(stars) + '</span>' : '') +
            (forks ? '<span class="project-card__stat"><span class="sr-only">Fork</span>' + icon('git-fork', 'icon--16') + esc(forks) + '</span>' : '') +
            '<span class="project-card__stat project-card__license"><span class="sr-only">License</span>' + esc(license) + '</span>' +
          '</div>' +
          '<span class="project-card__go" aria-hidden="true">' + esc(t('viewSource')) + icon('arrow-right') + '</span>' +
        '</div>' +
      '</article>';
  }

  var projectGrid = $('#project-grid');
  var filterRow = $('#project-filters');
  var emptyState = $('#project-empty');
  var projectItems = null;
  var currentFilter = 'all';

  function catOf(p) { return p.category == null ? '' : String(p.category).trim(); }

  /* 筛选按钮按项目里出现过的分类自动生成，顺序与项目列表中首次出现的顺序一致 */
  function categories() {
    var seen = {};
    var out = [];
    projectItems.forEach(function (p) {
      var c = catOf(p);
      if (!c || seen[c]) return;
      seen[c] = true;
      out.push({ id: c, label: c, label_en: p.category_en });
    });
    return out;
  }

  function renderFilters() {
    var cats = categories();
    /* 只有一个分类时筛选没有意义，整行隐藏 */
    filterRow.hidden = cats.length < 2;
    if (filterRow.hidden) { filterRow.innerHTML = ''; currentFilter = 'all'; return; }
    var all = [{ id: 'all', label: STR.zh.all, label_en: STR.en.all }].concat(cats);
    if (!all.some(function (c) { return c.id === currentFilter; })) currentFilter = 'all';
    filterRow.innerHTML = all.map(function (c) {
      var on = c.id === currentFilter;
      /* roving tabindex：整组只有选中项可 Tab 聚焦，组内用方向键切换（6.8 节） */
      return '<button class="chip" type="button" role="radio" aria-checked="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-filter="' + esc(c.id) + '">' +
        '<svg viewBox="0 0 24 24" class="icon chip__check" aria-hidden="true"><use href="#i-check"></use></svg>' +
        esc(pickF(c, 'label')) + '</button>';
    }).join('');
  }

  function filteredItems() {
    return projectItems.filter(function (p) {
      return currentFilter === 'all' || catOf(p) === currentFilter;
    });
  }

  function paintProjects(items) {
    if (!items.length) {
      projectGrid.innerHTML = '';
      projectGrid.hidden = true;
      emptyState.classList.add('is-visible');
    } else {
      emptyState.classList.remove('is-visible');
      projectGrid.hidden = false;
      projectGrid.innerHTML = items.slice(0, 6).map(projectCard).join('');   /* 首页最多 6 张 */
    }
  }

  function applyFilter(id) {
    currentFilter = id;
    $$('.chip', filterRow).forEach(function (c) {
      var on = c.getAttribute('data-filter') === id;
      c.setAttribute('aria-checked', String(on));
      c.setAttribute('tabindex', on ? '0' : '-1');
    });
    var items = filteredItems();
    projectGrid.classList.add('is-fading');
    window.setTimeout(function () {
      paintProjects(items);
      projectGrid.classList.remove('is-fading');
      if (!reduceMotion && items.length) {
        projectGrid.classList.add('is-entering');
        window.setTimeout(function () { projectGrid.classList.remove('is-entering'); }, 220);
      }
      announce(t('showing')(items.length));
    }, reduceMotion ? 0 : 160);
  }

  function renderProjects() {
    if (!projectItems) return;
    renderFilters();
    paintProjects(filteredItems());
  }

  function showProjectError() {
    emptyState.classList.add('is-visible');
    emptyState.setAttribute('data-error', '');
    var text = $('.empty-state__text', emptyState);
    if (text) text.textContent = t('loadFailed');
  }

  function initProjects() {
    if (!projectGrid || !filterRow || !emptyState) return;
    filterRow.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn || btn.getAttribute('data-filter') === currentFilter) return;
      applyFilter(btn.getAttribute('data-filter'));
    });
    filterRow.addEventListener('keydown', function (e) {
      var chips = $$('.chip', filterRow);
      var index = chips.indexOf(document.activeElement);
      if (index < 0) return;
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = chips[(index + 1) % chips.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = chips[(index + chips.length - 1) % chips.length];
      else if (e.key === 'Home') next = chips[0];
      else if (e.key === 'End') next = chips[chips.length - 1];
      if (!next) return;
      e.preventDefault();
      next.focus();
      applyFilter(next.getAttribute('data-filter'));
    });
    var data = window.SEATAR_PROJECTS;
    if (!Array.isArray(data)) {
      /* 多半是 data/projects.js 改出了格式错误，浏览器控制台会同时给出出错的行号 */
      console.error('[SeaTar] data/projects.js 没有正确加载：请检查是否用了中文标点，以及每个项目的 } 后面是否有逗号。');
      showProjectError();
      return;
    }
    projectItems = data.filter(function (p) { return p && typeof p === 'object'; });
    renderProjects();
  }

  /* ============================================================ 文章渲染 */
  var postData = null;

  function renderPosts() {
    var featured = $('#featured-post');
    var list = $('#post-list');
    if (!postData || !list) return;
    var posts = postData.items || [];
    var head = posts.filter(function (p) { return p.featured; })[0] || posts[0];
    var rest = posts.filter(function (p) { return p !== head; }).slice(0, 3);

    if (featured && head) {
      featured.href = safeUrl(head.url);
      featured.innerHTML =
        '<div class="featured-card__cover">' +
          (head.cover ? '<img src="' + esc(safeUrl(head.cover)) + '" alt="" loading="lazy">' : icon('lighthouse')) +
        '</div>' +
        '<div class="featured-card__body">' +
          '<span class="t-overline">' + esc(loc(head, 'category')) + '</span>' +
          '<h3 class="featured-card__title">' + esc(loc(head, 'title')) + '</h3>' +
          '<p class="featured-card__excerpt">' + esc(loc(head, 'excerpt')) + '</p>' +
          '<p class="article-card__meta">' + esc(t('readMeta')(head)) + '</p>' +
        '</div>';
    }

    list.innerHTML = rest.map(function (post) {
      return '<a class="article-card" href="' + esc(safeUrl(post.url)) + '" target="_blank" rel="noopener">' +
        '<span class="t-overline">' + esc(loc(post, 'category')) + '</span>' +
        '<h3 class="article-card__title">' + esc(loc(post, 'title')) + '</h3>' +
        '<p class="article-card__excerpt">' + esc(loc(post, 'excerpt')) + '</p>' +
        '<p class="article-card__meta">' + esc(t('readMeta')(post)) + '</p>' +
      '</a>';
    }).join('');
  }

  function initPosts() {
    if (!$('#post-list')) return;
    fetchJSON('data/posts.json').then(function (data) {
      postData = data;
      renderPosts();
    }).catch(function () { /* 保留 HTML 里的静态精选文章 */ });
  }

  /* ========================================================== 数据条渲染 */
  var statsData = null;

  /* 把 data/stats.js 里的 value 拆成「前缀 + 数字 + 单位」：
     '3.2k' → 3.2 与 k；'1,200' → 1200（保留千分位）；'500+' → 500 与 +。
     拆不出数字的（如 '若干'）原样显示，不做动画 */
  function parseStat(v) {
    var s = String(v == null ? '' : v).trim();
    var m = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(s);
    if (!m) return { text: s };
    var raw = m[2];
    var num = Number(raw.replace(/,/g, ''));
    if (isNaN(num)) return { text: s };
    var dot = raw.indexOf('.');
    return {
      prefix: m[1],
      num: num,
      suffix: m[3].trim(),
      decimals: dot < 0 ? 0 : Math.min(raw.length - dot - 1, 3),
      sep: raw.indexOf(',') > -1
    };
  }

  function renderStats() {
    var card = $('#stats');
    if (!card || !statsData || !statsData.length) return;
    card.innerHTML = statsData.map(function (s) {
      var p = parseStat(s && s.value);
      var num;
      if (p.text != null) {
        num = esc(p.text);
      } else {
        /* 动画未播放前先显示 0，进入视口后递增；已播放过（如切换语言）直接显示终值 */
        var shown = statsAnimated || reduceMotion ? p.num : 0;
        num = esc(p.prefix) +
          '<span data-count="' + p.num + '" data-decimals="' + p.decimals + '" data-sep="' + (p.sep ? 1 : 0) + '">' +
            fmtNum(shown, p.decimals, p.sep) +
          '</span>' +
          (p.suffix ? '<span class="stat__suffix">' + esc(p.suffix) + '</span>' : '');
      }
      return '<div class="stat">' +
        '<span class="stat__num">' + num + '</span>' +
        '<span class="stat__label">' + esc(pickF(s, 'label')) + '</span>' +
      '</div>';
    }).join('');
    watchStats(card);
  }

  function initStats() {
    var card = $('#stats');
    if (!card) return;
    var data = window.SEATAR_STATS;
    if (Array.isArray(data) && data.length) {
      statsData = data.filter(function (s) { return s && typeof s === 'object'; });
      renderStats();
      return;
    }
    console.error('[SeaTar] data/stats.js 没有正确加载：请检查是否用了中文标点，以及每行 } 后面是否有逗号。');
    /* 数据文件出错时 HTML 中的静态数字仍然可用，照常播放一次递增 */
    watchStats(card);
  }

  /* ========================================================== 贡献者渲染 */
  /* 数据在 data/crew.js。填了 github 用户名就用 GitHub 头像并链到个人主页；
     头像加载失败（或两者都没填）时显示名字的第一个字 */
  var GH_NAME = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;

  function initial(name) {
    var s = String(name || '?').trim();
    /* Array.from 按字符拆分，避免把 emoji 等拆成半个 */
    var ch = Array.from ? Array.from(s)[0] : s.charAt(0);
    return (ch || '?').toUpperCase();
  }

  function renderCrew() {
    var crew = $('#crew');
    if (!crew) return;
    var cfg = window.SEATAR_CREW;
    if (!cfg || !Array.isArray(cfg.members)) {
      console.error('[SeaTar] data/crew.js 没有正确加载：请检查是否用了中文标点，以及每行末尾是否有逗号。');
      crew.innerHTML = '';
      return;
    }
    var members = cfg.members.filter(function (m) { return m && typeof m === 'object' && (m.name || m.github); });
    var total = Math.max(Number(cfg.total) || 0, members.length);
    /* 需要「+N」格时少放一个头像，保证总数不超过 24 格 */
    var needMore = total > Math.min(members.length, CREW_MAX);
    var shown = members.slice(0, needMore ? CREW_MAX - 1 : CREW_MAX);
    var more = total - shown.length;

    var out = shown.map(function (m) {
      var gh = GH_NAME.test(String(m.github || '')) ? String(m.github) : '';
      var name = String(m.name || gh);
      var src = m.avatar ? safeUrl(m.avatar) : (gh ? 'https://github.com/' + gh + '.png?size=128' : '');
      var href = gh ? 'https://github.com/' + gh : (cfg.moreLink ? safeUrl(cfg.moreLink) : '');
      var inner = '<span class="avatar__initial" aria-hidden="true">' + esc(initial(name)) + '</span>' +
        (src ? '<img src="' + esc(src) + '" alt="' + esc(t('avatarAlt')(name)) + '" width="64" height="64" loading="lazy" onerror="this.remove()">' : '');
      /* 统一用 aria-label 给出名字：图片加载失败被移除后，读屏仍能读到 */
      var attrs = ' class="avatar" data-name="' + esc(name) + '" aria-label="' + esc(t('avatarAlt')(name)) + '"';
      return href
        ? '<a' + attrs + ' href="' + esc(href) + '" target="_blank" rel="noopener">' + inner + '</a>'
        : '<span' + attrs + ' role="img">' + inner + '</span>';
    }).join('');

    if (more > 0) {
      var moreHref = cfg.moreLink ? safeUrl(cfg.moreLink) : 'https://github.com/Seatar-org';
      out += '<a class="avatar avatar--more" href="' + esc(moreHref) + '" target="_blank" rel="noopener" aria-label="' +
        esc(t('crewMore')(total)) + '">+' + more + '</a>';
    }
    crew.innerHTML = out;
  }

  /* 语言切换后重绘所有由数据生成的区块 */
  function rerenderData() {
    renderProjects();
    renderPosts();
    renderStats();
    renderCrew();
    if (emptyState && emptyState.hasAttribute('data-error')) {
      var text = $('.empty-state__text', emptyState);
      if (text) text.textContent = t('loadFailed');
    }
  }

  /* ================================================================ 启动 */
  function initialLang() {
    var m = /[?&]lang=(en|zh)\b/.exec(window.location.search);
    if (m) return m[1];
    try {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) {}
    return 'zh';
  }

  initProjects();
  initPosts();
  initStats();
  renderCrew();
  onScroll();

  var startLang = initialLang();
  if (startLang === 'en') setLang('en', false);
  else html.classList.remove('lang-pending');
})();
