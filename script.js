/**
 * NexusGate — script.js
 * Cursor · Navbar · Mobile Menu · Smooth Scroll ·
 * Reveal · Counters · FAQ · Tabs · Lang · Back-to-top
 */
'use strict';

/* ══════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════ */
const T = {
  ru: {
    nav_product:'О продукте',nav_features:'Функции',nav_pricing:'Тарифы',nav_reviews:'Отзывы',nav_faq:'FAQ',btn_download:'Скачать',
    hero_badge:'Версия 2.0 — Обновлено',hero_sub:'Читы нового поколения',
    hero_desc:'Единственный чит для Genshin Impact, созданный для максимального удобства, безопасности и эффективности. Продвинутые функции, автоматизация рутинных действий и регулярные обновления.',
    hero_note:'⚠\u00A0 NexusGate предназначен исключительно для Genshin Impact и не работает с другими играми.',
    btn_dl_launcher:'Скачать лаунчер',btn_learn_more:'Подробнее',
    stat1_label:'активных пользователей',stat2_label:'банов за всё время',stat3_label:'устройств протестировано',
    why_badge:'Почему NexusGate',why_title:'Почему NexusGate?',why_sub:'Мы создали то, чего давно не хватало игрокам.',
    why1_title:'Уникальный функционал',why1_desc:'Инновационные функции, которых нет в других решениях. NexusGate делает игру удобнее и автоматизирует множество процессов.',
    why2_title:'Полная безопасность',why2_desc:'Мы уделяем особое внимание защите пользователей. Все функции проходят тщательное тестирование.',
    why3_title:'UI‑пак и поддержка',why3_desc:'Минималистичный и удобный интерфейс. Все функции доступны в несколько кликов.',
    why4_title:'7 дней бесплатно',why4_desc:'Попробуйте полный функционал без ограничений. Оцените возможности NexusGate перед покупкой.',
    feat_badge:'Функции',feat_title:'Всё, что вам нужно',feat_sub:'Более 15 функций, которые ускоряют игровой процесс.',
    price_badge:'Тарифы',price_title:'Выберите свой план',price_sub:'Начните с бесплатного теста — без обязательств.',
    popular_badge:'самый популярный',
    plan0_period:'7 дней',plan0_price:'Бесплатно',plan0_note:'тестовый период',
    plan0_f1:'Полный функционал',plan0_f2:'Бесплатный тест',plan0_f3:'Без привязки',plan0_f4:'Поддержка Discord',plan0_btn:'Попробовать бесплатно',
    plan1_period:'7 дней',plan1_f1:'Полный функционал',plan1_f2:'Бесплатные обновления',plan1_f3:'Поддержка',
    plan2_period:'30 дней',plan2_f1:'Полный функционал',plan2_f2:'Бесплатные обновления',plan2_f3:'Поддержка',plan2_f4:'Приоритетная помощь',
    plan3_period:'90 дней',plan3_f1:'Полный функционал',plan3_f2:'Бесплатные обновления',plan3_f3:'VIP поддержка',plan3_f4:'Доступ к будущим функциям',
    plan_btn:'Выбрать',
    cta_badge:'Начать',cta_title:'Готовы начать?',cta_sub:'Скачайте лаунчер NexusGate и получите доступ к продвинутым функциям для Genshin Impact.',
    step1:'Скачайте лаунчер',step2:'Запустите установку',step3:'Войдите в систему',
    btn_dl_big:'Скачать NexusGate Launcher',btn_dl_sub:'Windows 10 / 11 · Бесплатно',
    cta_note:'Нажимая кнопку, вы соглашаетесь с условиями использования',
    rev_badge:'Отзывы',rev_title:'Что говорят пользователи',
    r1_text:'Пользуюсь уже 3 месяца, всё работает стабильно. Очень удобно для фарма ресурсов.',
    r2_text:'Лучший инструмент для Genshin. Автоматизация экономит огромное количество времени.',
    r3_text:'Auto Puzzle — отличная функция. Реально помогает с головоломками.',
    r4_text:'Использую для исследования мира. Работает быстро и без проблем.',
    r5_text:'Очень удобный интерфейс и много полезных функций.',
    r6_text:'Сильно ускоряет прокачку аккаунта.',
    faq_title:'Частые вопросы',
    faq_q1:'Безопасно ли использовать NexusGate?',faq_a1:'Мы регулярно обновляем систему защиты и тестируем все функции. За всё время работы — 0 банов.',
    faq_q2:'Как работает бесплатный тест?',faq_a2:'Вы получаете полный доступ к функциям на 7 дней. Никакой привязки карты не требуется.',
    faq_q3:'Поддерживает ли NexusGate другие игры?',faq_a3:'Нет. NexusGate работает только с Genshin Impact.',
    faq_q4:'Какие системные требования?',faq_a4:'Windows 10/11, стабильное интернет-соединение.',
    faq_q5:'Как часто выходят обновления?',faq_a5:'Обновления выходят регулярно после обновлений Genshin Impact.',
    footer_tag:'Читы нового поколения для Genshin Impact.'
  },
  en: {
    nav_product:'About',nav_features:'Features',nav_pricing:'Pricing',nav_reviews:'Reviews',nav_faq:'FAQ',btn_download:'Download',
    hero_badge:'Version 2.0 — Updated',hero_sub:'Next Generation Cheats',
    hero_desc:'The only cheat for Genshin Impact, built for maximum convenience, security and effectiveness. Advanced features, automation of routine actions and regular updates.',
    hero_note:'⚠\u00A0 NexusGate is designed exclusively for Genshin Impact and does not work with other games.',
    btn_dl_launcher:'Download Launcher',btn_learn_more:'Learn More',
    stat1_label:'active users',stat2_label:'total bans',stat3_label:'devices tested',
    why_badge:'Why NexusGate',why_title:'Why NexusGate?',why_sub:'We built what players have been missing.',
    why1_title:'Unique Features',why1_desc:'Innovative features unavailable in other solutions. NexusGate makes gameplay smoother and automates many processes.',
    why2_title:'Full Security',why2_desc:'We pay special attention to user protection. All features go through thorough testing before release.',
    why3_title:'UI Pack & Support',why3_desc:'Minimalistic and convenient interface. All features are accessible in just a few clicks.',
    why4_title:'7 Days Free',why4_desc:'Try the full feature set without restrictions. Evaluate NexusGate before buying — no card required.',
    feat_badge:'Features',feat_title:'Everything You Need',feat_sub:'Over 15 features that speed up gameplay.',
    price_badge:'Pricing',price_title:'Choose Your Plan',price_sub:'Start with a free trial — no obligations.',
    popular_badge:'most popular',
    plan0_period:'7 days',plan0_price:'Free',plan0_note:'trial period',
    plan0_f1:'Full feature set',plan0_f2:'Free trial',plan0_f3:'No card required',plan0_f4:'Discord support',plan0_btn:'Try for Free',
    plan1_period:'7 days',plan1_f1:'Full feature set',plan1_f2:'Free updates',plan1_f3:'Support',
    plan2_period:'30 days',plan2_f1:'Full feature set',plan2_f2:'Free updates',plan2_f3:'Support',plan2_f4:'Priority help',
    plan3_period:'90 days',plan3_f1:'Full feature set',plan3_f2:'Free updates',plan3_f3:'VIP support',plan3_f4:'Access to future features',
    plan_btn:'Select',
    cta_badge:'Get Started',cta_title:'Ready to Start?',cta_sub:'Download the NexusGate launcher and get access to advanced features for Genshin Impact.',
    step1:'Download the launcher',step2:'Run the installer',step3:'Sign in to the system',
    btn_dl_big:'Download NexusGate Launcher',btn_dl_sub:'Windows 10 / 11 · Free',
    cta_note:'By clicking the button you agree to the terms of use',
    rev_badge:'Reviews',rev_title:'What Users Say',
    r1_text:'Been using it for 3 months, everything works stably. Very convenient for resource farming.',
    r2_text:'Best tool for Genshin. Automation saves a huge amount of time.',
    r3_text:'Auto Puzzle is a great feature. It genuinely helps with puzzles.',
    r4_text:'I use it for world exploration. Works fast and without issues.',
    r5_text:'Very convenient interface and many useful features.',
    r6_text:'Greatly speeds up account progression.',
    faq_title:'Frequently Asked Questions',
    faq_q1:'Is it safe to use NexusGate?',faq_a1:'We regularly update the protection system and test all features. Total bans to date — 0.',
    faq_q2:'How does the free trial work?',faq_a2:'You get full access to features for 7 days. No card required.',
    faq_q3:'Does NexusGate support other games?',faq_a3:'No. NexusGate only works with Genshin Impact.',
    faq_q4:'What are the system requirements?',faq_a4:'Windows 10/11 and a stable internet connection.',
    faq_q5:'How often are updates released?',faq_a5:'Updates are released regularly after Genshin Impact updates.',
    footer_tag:'Next generation cheats for Genshin Impact.'
  }
};

/* ══════════════════════════════════════
   STATE
══════════════════════════════════════ */
let lang = (function(){
  try { return localStorage.getItem('ng_lang') || 'ru'; } catch(e){ return 'ru'; }
})();

/* ══════════════════════════════════════
   VISITOR TRACKING
══════════════════════════════════════ */
var visitorId = (function(){
  try {
    var stored = localStorage.getItem('ng_visitor_id');
    if(stored) return stored;
    var id = crypto.randomUUID();
    localStorage.setItem('ng_visitor_id', id);
    return id;
  } catch(e){
    return crypto.randomUUID();
  }
})();

function sendEvent(eventName){
  var payload = {
    visitor_id: visitorId,
    event_name: eventName,
    timestamp: new Date().toISOString()
  };
  fetch('/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).catch(function(){});
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function(){
  initCursor();
  initNavScroll();
  initMobileMenu();
  initSmoothScroll();
  initReveal();
  initCounters();
  initFAQ();
  initTabs();
  initBackToTop();
  initDownloadTracking();
  applyLang(lang);
  syncLangBtns(lang);

  /* Track site visit */
  sendEvent('site_visit');
});

/* ─── 1. CURSOR GLOW ─── */
function initCursor(){
  var el = document.getElementById('cursor-glow');
  if(!el || matchMedia('(pointer:coarse)').matches){ if(el) el.style.display='none'; return; }
  var raf;
  document.addEventListener('mousemove', function(e){
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function(){
      el.style.left = e.clientX + 'px';
      el.style.top  = e.clientY + 'px';
    });
  });
}

/* ─── 2. NAVBAR SCROLL CLASS ─── */
function initNavScroll(){
  var nav = document.getElementById('navbar');
  if(!nav) return;
  function check(){ nav.classList.toggle('scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', check, {passive:true});
  check();
}

/* ─── 3. MOBILE MENU ─── */
function initMobileMenu(){
  var burger = document.getElementById('navBurger');
  var links  = document.getElementById('navLinks');
  if(!burger || !links) return;

  burger.addEventListener('click', function(){
    var open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });

  links.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      links.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
    });
  });

  document.addEventListener('click', function(e){
    if(!burger.contains(e.target) && !links.contains(e.target)){
      links.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
    }
  });
}

/* ─── 4. SMOOTH SCROLL ─── */
function goTo(selector){
  var target = document.querySelector(selector);
  if(!target) return;
  var navH = 60;
  var top = target.getBoundingClientRect().top + window.scrollY - navH;
  window.scrollTo({top:top, behavior:'smooth'});
}

function initSmoothScroll(){
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var href = a.getAttribute('href');
      if(!href || href === '#') return;
      var target = document.querySelector(href);
      if(!target) return;
      e.preventDefault();
      goTo(href);
    });
  });
}
window.smoothScroll = goTo;

/* ─── 5. REVEAL ─── */
function initReveal(){
  if(!('IntersectionObserver' in window)){
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      }
    });
  },{threshold:0.08, rootMargin:'0px 0px -30px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); });
}

/* ─── 6. COUNTERS ─── */
function initCounters(){
  var els = [
    document.getElementById('stat1'),
    document.getElementById('stat2'),
    document.getElementById('stat3')
  ];
  if(!els[0]) return;
  var fired = false;
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting && !fired){
        fired = true;
        els.forEach(function(el){
          if(!el) return;
          var target = parseInt(el.dataset.target || '0', 10);
          runCounter(el, target, 2200);
        });
        obs.disconnect();
      }
    });
  },{threshold:0.5});
  var hero = document.getElementById('hero');
  if(hero) obs.observe(hero);
}

function runCounter(el, target, dur){
  var start = performance.now();
  function ease(t){ return 1 - Math.pow(1-t, 4); }
  function tick(now){
    var p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(ease(p) * target);
    if(p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ─── 7. FAQ ─── */
function initFAQ(){
  var list = document.getElementById('faqList');
  if(!list) return;
  list.addEventListener('click', function(e){
    var btn = e.target.closest('.faq-q');
    if(!btn) return;
    var item   = btn.closest('.faq-item');
    var isOpen = item.classList.contains('open');
    list.querySelectorAll('.faq-item').forEach(function(i){
      i.classList.remove('open');
      i.querySelector('.faq-q').setAttribute('aria-expanded','false');
    });
    if(!isOpen){
      item.classList.add('open');
      btn.setAttribute('aria-expanded','true');
    }
  });
}

/* ─── 8. CATEGORY TABS ─── */
function initTabs(){
  document.querySelectorAll('.cat-tab').forEach(function(tab){
    tab.addEventListener('click', function(){
      document.querySelectorAll('.cat-tab').forEach(function(t){
        t.classList.remove('active');
        t.setAttribute('aria-selected','false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected','true');
    });
  });
}

/* ─── 9. BACK TO TOP ─── */
function initBackToTop(){
  var btn = document.getElementById('backToTop');
  if(!btn) return;
  window.addEventListener('scroll', function(){
    btn.classList.toggle('visible', window.scrollY > 400);
  },{passive:true});
  btn.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
}

/* ─── 10. DOWNLOAD TRACKING ─── */
function initDownloadTracking(){
  document.querySelectorAll('a[download]').forEach(function(a){
    a.addEventListener('click', function(){
      sendEvent('launcher_download');
    });
  });
}

/* ─── 11. LANGUAGE ─── */
window.setLang = function(l){
  if(!T[l]) return;
  lang = l;
  try{ localStorage.setItem('ng_lang', l); }catch(e){}
  applyLang(l);
  syncLangBtns(l);
  document.documentElement.lang = l;
};

function applyLang(l){
  var t = T[l];
  if(!t) return;
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var key = el.getAttribute('data-i18n');
    if(t[key] === undefined) return;
    /* If element has child elements (icons), update only text nodes */
    var hasChildren = el.children.length > 0;
    if(!hasChildren){
      el.textContent = t[key];
    } else {
      /* Replace first text node only */
      var nodes = Array.from(el.childNodes);
      var textNode = nodes.find(function(n){ return n.nodeType === 3 && n.textContent.trim(); });
      if(textNode){
        textNode.textContent = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });
}

function syncLangBtns(l){
  var ru = document.getElementById('btn-ru');
  var en = document.getElementById('btn-en');
  if(!ru || !en) return;
  ru.classList.toggle('active', l === 'ru');
  en.classList.toggle('active', l === 'en');
  ru.setAttribute('aria-pressed', String(l === 'ru'));
  en.setAttribute('aria-pressed', String(l === 'en'));
}
