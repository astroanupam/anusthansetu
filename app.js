/* ===== app.js ===== */
/* Page frame and routing. Addresses look like #/page/item so they work on GitHub Pages, in the exe and in the Android app. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, icon = AS.icon;
  AS.VERSION = '0.12';
  var SWITCH_OF = { temples: 'temples', online: 'online', priests: 'priests', 'travel-stay': 'stay', festivals: 'festival', 'live-darshan': 'darshan' };
  function enabled(items, key) { return items.filter(function (n) { var s = SWITCH_OF[n[key]]; return !s || AS.on(s); }); }

  var NAV = [['#/', 'nav_home', 'home'], ['#/catalog/pooja-paath', 'nav_pooja', 'catalog/pooja-paath'], ['#/catalog/jaap-anushthan', 'nav_jaap', 'catalog/jaap-anushthan'], ['#/catalog/katha', 'nav_katha', 'catalog/katha'],
    ['#/temples', 'nav_temple', 'temples'], ['#/online', 'nav_online', 'online'], ['#/priests', 'nav_priest', 'priests'], ['#/travel-stay', 'nav_travel', 'travel-stay'],
    ['#/festivals', 'nav_festivals', 'festivals'], ['#/live-darshan', 'nav_darshan', 'live-darshan'], ['#/my', 'nav_my', 'my'], ['#/register', 'reg_nav', 'register'], ['#/support', 'nav_support', 'support'], ['#/wiki', 'nav_wiki', 'wiki'], ['#/more', 'nav_more', 'more']];
  var TABS = [['#/', 'nav_home', 'home', 'home'], ['#/book', 'nav_book', 'plus', 'book'], ['#/my', 'nav_my', 'list', 'my'], ['#/wiki', 'nav_wiki', 'wiki', 'wiki'], ['#/more', 'nav_more', 'more', 'more']];

  var sizeOpen = false;

  AS.route = function (hash) {
    var parts = String(hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
    return { name: parts[0] || 'home', arg: parts[1] || '', third: parts[2] || '', extra: parts.length > 2 };
  };
  AS.resolve = function (hash) {
    var r = AS.route(hash);
    var fn = Object.prototype.hasOwnProperty.call(AS.pages, r.name) ? AS.pages[r.name] : null;
    var takesArg = ['catalog', 'priest', 'temple', 'order', 'document', 'service', 'book', 'draft', 'wiki', 'my', 'partner', 'admin', 'agreement', 'register', 'vidhi', 'report'].indexOf(r.name) >= 0;
    /* a printable document has two parts: the booking number and the document number */
    var page = r.name === 'document' || r.name === 'register' ? (fn ? fn(r.arg, r.third) : null) : fn && !r.extra && (takesArg || !r.arg) ? fn(r.arg) : null; /* a null page means not found */
    return page || AS.ui.page(t('not_found'), null, h('a', { href: '#/', class: 'btn' }, t('go_home')));
  };

  function current(key, r) {
    if (key === 'my' && (r.name === 'order' || r.name === 'document')) return 'page';
    if (key === 'my' && (r.name === 'agreement' || r.name === 'report')) return 'page';
    if ((key === 'priests' && r.name === 'priest') || (key === 'temples' && r.name === 'temple')) return 'page';
    if (key.indexOf('/') >= 0) return key === r.name + '/' + r.arg ? 'page' : null;
    return key === r.name ? 'page' : null;
  }

  function control(attrs) {
    var kids = Array.prototype.slice.call(arguments, 1);
    attrs.type = 'button'; attrs.class = 'ctl';
    return h('button', attrs, kids);
  }

  function languagePicker() {
    var el = h('select', { class: 'ctl lang-pick', 'data-focus': 'lang', 'aria-label': t('set_lang'), title: t('set_lang') },
      AS.LANGUAGES.map(function (x) { return h('option', { value: x.id, lang: x.id, selected: AS.prefs.lang === x.id }, x.name); }));
    el.addEventListener('change', function () { AS.setPref('lang', el.value); AS.render(true); });
    return el;
  }
  /* said in the chosen language and in English, so nobody agrees to terms thinking they were translated */
  var PENDING = {
    ru: 'Машинный перевод, не проверен. Услуги, справка, анкеты и условия показаны на английском.',
    es: 'Traducción automática sin revisar. Servicios, guías, registro y condiciones, en inglés.',
    fr: 'Traduction automatique non relue. Services, guides, inscription et conditions en anglais.'
  };
  function translationNote() {
    var lang = AS.prefs.lang;
    if (!PENDING[lang]) return null;
    return h('div', { class: 'lang-bar', role: 'note' }, h('p', { lang: lang }, PENDING[lang]),
      h('p', { lang: 'en' }, 'Machine translation, not yet checked. Services, guides, registration forms and terms are in English.'));
  }
  function header(r, locked) {
    var dark = AS.isDark();
    var sizePanel = sizeOpen ? h('div', { class: 'size-panel card', id: 'size-panel', role: 'group', 'aria-label': t('set_size') },
      h('strong', null, t('set_size')),
      AS.SIZES.map(function (s) {
        return h('button', { type: 'button', class: 'size-choice', 'aria-pressed': String(AS.prefs.size === s), 'data-focus': 'pop-' + s,
          onclick: function () { AS.setPref('size', s); AS.render(true); } }, t('size_' + s));
      })) : null;
    return h('header', { class: 'top' },
      h('div', { class: 'top-row wrap' },
        h(locked ? 'span' : 'a', { href: locked ? null : '#/', class: 'brand' }, icon('logo'), h('span', null, h('strong', null, AS.BRAND.name), h('small', null, AS.brandText('brand_tagline')))),
        h('div', { class: 'controls' },
          languagePicker(),
          control({ 'data-focus': 'theme', 'aria-label': t('set_theme_toggle'), title: t('set_theme_toggle'), onclick: function () { AS.setPref('theme', AS.isDark() ? 'light' : 'dark'); AS.render(true); } }, icon(dark ? 'sun' : 'moon')),
          control({ 'data-focus': 'size', 'aria-label': t('set_size'), title: t('set_size'), 'aria-expanded': String(sizeOpen), onclick: function () { sizeOpen = !sizeOpen; AS.render(true); } }, 'अ A'),
          sizePanel)),
      locked ? null : h('nav', { class: 'mainnav', 'aria-label': t('nav_main') }, h('ul', { class: 'wrap' }, enabled(NAV, 2).map(function (n) {
        return h('li', null, h('a', { href: n[0], 'aria-current': current(n[2], r) }, t(n[1])));
      }))));
  }

  function footer(locked) {
    return h('footer', { class: 'foot' }, h('div', { class: 'wrap' },
      h('div', { class: 'foot-brand' }, icon('logo'), h('p', { class: 'foot-name' }, AS.BRAND.name),
        h('p', { class: 'foot-tagline' }, AS.brandText('brand_tagline')), h('p', { class: 'foot-by' }, AS.brandText('brand_by'))),
      h('p', { class: 'foot-about' }, AS.brandText('brand_description')),
      h('p', { class: 'foot-note' }, t('disclaimer')),
      locked ? null : h('p', { class: 'foot-links' }, h('a', { href: '#/terms' }, t('terms_title'))),
      h('div', { class: 'foot-credit' }, h('p', null, AS.brandText('brand_rights')), h('p', null, AS.brandText('brand_developed')), h('p', null, AS.brandText('brand_connect')))));
  }

  /* keep = redraw after a setting change: stay in place and keep keyboard focus */
  AS.render = function (keep) {
    var r = AS.route(location.hash);
    var y = window.scrollY, active = document.activeElement;
    var focusKey = keep && active && active.getAttribute ? active.getAttribute('data-focus') : null;
    /* nothing of the site is shown until the disclaimer and terms in force are accepted */
    var locked = !AS.legal.accepted() && !AS.cfg.preview;
    var page = locked ? AS.legalGate() : AS.resolve(location.hash);
    var app = document.getElementById('app');
    app.textContent = '';
    app.appendChild(header(r, locked));
    app.appendChild(h('div', { class: 'demo-bar', role: 'note' }, t('demo_bar')));
    var pending = translationNote();
    if (pending) app.appendChild(pending);
    if (AS.cfg.preview) app.appendChild(h('div', { class: 'preview-bar', role: 'note' }, h('span', null, t('preview_bar')),
      h('button', { type: 'button', class: 'btn small', onclick: function () { AS.cfg.preview = false; AS.wizard.reset(); if (location.hash === '#/admin/publish') AS.render(false); else location.hash = '#/admin/publish'; } }, t('exit_preview'))));
    app.appendChild(h('main', { id: 'main', tabindex: '-1' }, page.node));
    app.appendChild(footer(locked));
    var chat = locked ? null : AS.ui.whatsapp('wa-float', t('wa_short'));
    if (chat) app.appendChild(chat);
    if (!locked) app.appendChild(h('nav', { class: 'tabs', 'aria-label': t('nav_tabs') }, TABS.map(function (x) {
      return h('a', { href: x[0], 'aria-current': current(x[3], r) }, icon(x[2]), h('span', null, t(x[1])));
    })));
    document.title = page.title + ' · ANUSHTHAN SETU';
    document.getElementById('skip').textContent = t('skip');
    if (keep) {
      window.scrollTo(0, y);
      var target = focusKey ? app.querySelector('[data-focus="' + focusKey + '"]') : null;
      if (target) target.focus({ preventScroll: true });
    }
  };

  document.getElementById('skip').addEventListener('click', function (e) {
    e.preventDefault(); document.getElementById('main').focus();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sizeOpen) { sizeOpen = false; AS.render(true); var b = document.querySelector('[data-focus="size"]'); if (b) b.focus(); }
  });
  window.addEventListener('hashchange', function () { sizeOpen = false; AS.adminLeave(); AS.render(false);window.scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true }); });
  AS.render(false);

  if ('serviceWorker' in navigator && document.querySelector('link[rel="manifest"]')) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline cache is optional */ });
  }
})();

;
