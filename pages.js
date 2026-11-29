/* ===== pages.js ===== */
/* Devotee pages. Each page returns {title, node}. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, icon = AS.icon;
  var ui = AS.ui = {};
  /* under the heading, and at the end, of anything that is printed */
  ui.docBrand = function () { return h('p', { class: 'doc-brand' }, AS.brandText('brand_by') + ' · ' + AS.brandText('brand_tagline')); };
  ui.docCredit = function () { return h('p', { class: 'doc-credit' }, AS.brandText('brand_rights') + ' ' + AS.brandText('brand_developed')); };

  ui.page = function (title, intro) {
    var nodes = Array.prototype.slice.call(arguments, 2);
    return { title: title, node: h('div', { class: 'wrap' }, h('h1', null, title), intro ? h('p', { class: 'lead' }, intro) : null, nodes) };
  };
  ui.section = function (title, href) {
    var body = Array.prototype.slice.call(arguments, 2);
    return h('section', { class: 'section' },
      h('div', { class: 'section-head' }, h('h2', null, title), href ? h('a', { href: href, class: 'more-link' }, t('view_all')) : null), body);
  };
  ui.grid = function (items, cls) { return h('div', { class: 'grid ' + (cls || '') }, items); };
  ui.tile = function (ic, title, note, href) {
    return h('a', { class: 'card tile', href: href }, icon(ic, 'big'), h('strong', null, title), note ? h('span', { class: 'muted' }, note) : null);
  };
  /* a link to a wiki page, left out if the admin has switched the page off */
  ui.wikiLink = function (id, cls) { var w = AS.find('wiki', id); return w ? h('a', { href: '#/wiki/' + id, class: cls || null }, L(w.title)) : null; };
  ui.chip = function (text, cls) { return h('span', { class: 'chip ' + (cls || '') }, text); };
  ui.note = function (text) { return h('p', { class: 'note' }, text); };
  ui.empty = function (text) { return h('p', { class: 'empty' }, text); };

  function serviceCard(s) {
    var cat = AS.find('categories', s.category);
    return h('a', { class: 'card service', href: '#/service/' + s.id },
      h('div', { class: 'service-art' }, icon(cat.icon, 'big')),
      h('div', { class: 'service-body' }, h('strong', null, L(s.name)), h('span', { class: 'muted' }, L(s.about)),
        h('div', { class: 'chips' }, ui.chip(L(cat.name)), ui.chip(t('price_quote'), 'plain'), ui.chip(t('demo'), 'warn'))));
  }
  function stayCards() {
    return ui.grid([['hotel', 'stay_hotel'], ['food', 'stay_food'], ['car', 'stay_travel']].map(function (x) {
      return h('div', { class: 'card tile' }, icon(x[0], 'big'), h('strong', null, t(x[1])), h('span', { class: 'muted' }, t(x[1] + '_t')));
    }));
  }
  function inGroup(s, group) { return AS.find('categories', s.category).group === group; }

  /* a numbered group of services in their order; the section disappears if the admin switches the category off */
  function numberedSection(id, introKey, wikiId, more) {
    var category = AS.data.categories.filter(function (c) { return c.id === id; })[0];
    var list = category ? AS.data.services.filter(function (s) { return s.category === id; }) : [];
    if (!list.length) return null;
    return ui.section(L(category.name), '#/catalog/' + id, h('p', { class: 'muted' }, t(introKey), ' ', ui.wikiLink(wikiId)), more || null,
      h('ol', { class: 'sanskar-list' }, list.map(function (s) { return h('li', null, h('a', { class: 'card sanskar', href: '#/service/' + s.id }, h('span', { class: 'num', 'aria-hidden': 'true' }), h('strong', null, L(s.name)))); })));
  }
  AS.pages.home = function () {
    var input = h('input', { type: 'search', id: 'home-search', placeholder: t('search_ph'), maxlength: '80', autocomplete: 'off' });
    var form = h('form', { class: 'search', role: 'search', onsubmit: function (e) {
      e.preventDefault(); AS.query = input.value.trim(); location.hash = '#/catalog/all';
    } }, h('label', { for: 'home-search', class: 'sr' }, t('search_label')), input, h('button', { type: 'submit', class: 'btn gold' }, t('search_go')));

    var hero = h('div', { class: 'hero' }, h('div', { class: 'wrap hero-in' },
      h('div', null, h('p', { class: 'eyebrow' }, AS.BRAND.hindiName + ' · ' + AS.BRAND.name), h('p', { class: 'hero-by' }, AS.brandText('brand_by')), h('p', { class: 'hero-tagline' }, AS.brandText('brand_tagline')),
        h('h1', null, t('hero_title')), h('p', null, AS.brandText('brand_description')), form,
        h('a', { href: '#/book', class: 'btn light' }, t('book_pooja'))),
      icon('logo', 'hero-art')));

    var cats = ui.grid(AS.data.categories.map(function (c) { return ui.tile(c.icon, L(c.name), L(c.note), '#/catalog/' + c.id); }), 'six');
    var body = h('div', { class: 'wrap' },
      h('div', { class: 'section' }, cats),
      numberedSection('sanskar', 'sanskar_intro', 'shodash-sanskar', h('p', null, h('a', { class: 'btn outline small', href: '#/vidhi' }, t('vidhi_title')))),
      numberedSection('mahavidya', 'mahavidya_intro', 'dasha-mahavidya'),
      numberedSection('special', 'special_intro', 'special-anushthan'),
      ui.section(t('h_popular'), '#/catalog/pooja-paath', ui.grid(AS.data.services.filter(function (s) { return inGroup(s, 'pooja-paath'); }).slice(0, 6).map(serviceCard))),
      ui.section(t('h_jaap'), '#/catalog/jaap-anushthan', ui.grid(AS.data.services.filter(function (s) { return inGroup(s, 'jaap-anushthan') && s.category !== 'special'; }).map(serviceCard))),
      AS.on('temples') ? ui.section(t('h_temples'), '#/temples', ui.grid(AS.data.temples.slice(0, 4).map(function (x) { return ui.templeCard(x); }))) : null,
      AS.on('online') ? ui.section(t('h_online'), '#/online', h('div', { class: 'banner' }, icon('video', 'big'), h('p', null, t('online_text')))) : null,
      AS.on('priests') ? ui.section(t('h_priests'), '#/priests', ui.grid(AS.data.priests.slice(0, 3).map(function (p) { return ui.proCard(p); }))) : null,
      AS.on('packages') ? ui.section(t('h_packages'), null, ui.empty(t('empty_packages'))) : null,
      AS.on('stay') ? ui.section(t('h_stay'), '#/travel-stay', stayCards()) : null,
      AS.on('festival') ? ui.section(t('h_festival'), '#/festivals', AS.upcoming(AS.cfg.today(), 4).length ? ui.grid(AS.upcoming(AS.cfg.today(), 4).map(ui.festivalCard), 'wide') : ui.empty(t('empty_festival'))) : null,
      ui.sampleVideos(),
      AS.on('darshan') && AS.shownMedia('darshan').length ? ui.section(t('nav_darshan'), '#/live-darshan', h('div', { class: 'banner' }, icon('video', 'big'), h('p', null, t('darshan_intro')))) : null,
      AS.on('reviews') ? ui.testimonials() : null);
    return { title: t('nav_home'), node: h('div', null, hero, body) };
  };

  AS.pages.catalog = function (group) {
    group = group || 'all';
    var cat = AS.find('categories', group);
    var title = cat ? L(cat.name) : group === 'pooja-paath' ? t('nav_pooja') : group === 'jaap-anushthan' ? t('nav_jaap') : t('cat_all');
    if (!cat && group !== 'pooja-paath' && group !== 'jaap-anushthan' && group !== 'all') return null;
    var base = AS.data.services.filter(function (s) { return group === 'all' || s.category === group || inGroup(s, group); });
    var query = group === 'all' ? (AS.query || '') : '';
    var list = h('div'), count = h('p', { class: 'muted', role: 'status' });
    function draw(q) {
      var needle = q.toLowerCase();
      /* search both languages, so a Hindi screen also finds an English word */
      function words(o) { return Object.keys(o).map(function (x) { return o[x]; }).join(' '); }
      var found = base.filter(function (s) { return !needle || (words(s.name) + ' ' + words(s.about)).toLowerCase().indexOf(needle) >= 0; });
      count.textContent = t('results', { n: found.length });
      list.textContent = '';
      list.appendChild(found.length ? ui.grid(found.map(serviceCard)) : ui.empty(t('no_results')));
    }
    var input = h('input', { type: 'search', id: 'cat-search', value: query, placeholder: t('search_ph'), maxlength: '80', autocomplete: 'off',
      oninput: function () { if (group === 'all') AS.query = input.value.trim(); draw(input.value.trim()); } });
    draw(query);
    var toCalculator = group === 'jaap-anushthan' || group === 'jaap' ? h('p', null, h('a', { href: '#/calculator', class: 'btn outline' }, t('calc_title'))) : null;
    var videos = group === 'jaap-anushthan' || group === 'anushthan' ? ui.sampleVideos() : null;
    return ui.page(title, null, toCalculator, h('div', { class: 'search plain' }, h('label', { for: 'cat-search', class: 'sr' }, t('search_label')), input), count, list, videos);
  };

  function related(serviceId) {
    var pages = AS.data.wiki.filter(function (w) { return w.services.indexOf(serviceId) >= 0; });
    return pages.length ? ui.section(t('wiki_title'), null, ui.grid(pages.map(function (w) { return ui.tile('wiki', L(w.title), L(w.summary), '#/wiki/' + w.id); }))) : null;
  }

  AS.pages.service = function (id) {
    var s = AS.find('services', id);
    if (!s) return null;
    return ui.page(L(s.name), L(s.about),
      h('div', { class: 'card pad' }, h('h2', null, t('modes')),
        h('div', { class: 'chips' }, s.modes.map(function (m) { var o = AS.cfg.byId(AS.cfg.active().lists.modes.options, m); return o && o.active ? ui.chip(L(o.label)) : null; })),
        h('p', null, ui.chip(t('price_quote'), 'plain'), ' ', ui.chip(t('demo'), 'warn')),
        ui.note(t('service_note')),
        h('a', { href: '#/book/' + s.id, class: 'btn' }, t('book_this'))),
      ui.vidhiLink ? ui.vidhiLink(s.id) : null,
      ui.section(t('packages_h'), null, ui.packages(AS.cfg.active(), s.id)),
      ui.programme(AS.cfg.active(), s.id) ? ui.section(t('programme_h') + ' · Basic', null, ui.programme(AS.cfg.active(), s.id)) : null,
      AS.cfg.byId(AS.cfg.active().services, s.id).premium.schedule.length && AS.cfg.byId(AS.cfg.active().services, s.id).premium.offered ? ui.section(t('programme_h') + ' · Premium', null, ui.programme(AS.cfg.active(), s.id, 'premium')) : null,
      related(s.id));
  };

  function off(title) { return ui.page(title, null, ui.empty(t('switched_off'))); }
  AS.pages.online = function () {
    if (!AS.on('online')) return off(t('nav_online'));
    return ui.page(t('nav_online'), t('online_text'), AS.on('livepooja') ? h('p', null, h('a', { href: '#/live-pooja', class: 'btn outline' }, t('live_pooja_h'))) : null,
      ui.grid(AS.data.services.filter(function (s) { return s.modes.indexOf('online') >= 0; }).map(serviceCard)));
  };

  AS.pages.wiki = function (id) {
    if (id) {
      var p = AS.find('wiki', id);
      if (!p) return null;
      return ui.page(L(p.title), L(p.summary), h('article', { class: 'card pad prose' },
        ui.chip(t(p.status === 'reviewed' ? 'wiki_reviewed' : 'wiki_draft'), p.status === 'reviewed' ? 'ok' : 'warn'), p.body.map(function (x) { return h('p', null, L(x)); }),
        p.status === 'reviewed' ? h('p', { class: 'muted' }, t('reviewed_by', { name: p.reviewer, date: p.reviewedOn })) : null,
        p.sources ? h('p', { class: 'muted' }, t('sources') + ': ' + p.sources) : null,
        p.services.some(function (x) { return AS.find('services', x); }) ? [h('h2', null, t('related_services')), h('ul', null, p.services.filter(function (x) { return AS.find('services', x); }).map(function (x) { return h('li', null, h('a', { href: '#/service/' + x }, AS.serviceName(x))); }))] : null,
        h('h2', null, t('wiki_related')),
        h('ul', null, p.links.map(function (l) { var link = ui.wikiLink(l); return link ? h('li', null, link) : null; }))),
        h('p', null, h('a', { href: '#/wiki' }, t('wiki_title'))));
    }
    var list = h('div');
    function draw(q) {
      var needle = q.toLowerCase();
      var found = AS.data.wiki.filter(function (w) {
        var text = [w.title, w.summary].concat(w.body).map(function (o) { return Object.keys(o).map(function (x) { return o[x]; }).join(' '); }).join(' ').toLowerCase();
        return !needle || text.indexOf(needle) >= 0;
      });
      list.textContent = '';
      list.appendChild(found.length ? ui.grid(found.map(function (w) { return ui.tile('wiki', L(w.title), L(w.summary), '#/wiki/' + w.id); })) : ui.empty(t('wiki_none')));
    }
    var input = h('input', { type: 'search', id: 'wiki-search', placeholder: t('wiki_search'), maxlength: '80', autocomplete: 'off', oninput: function () { draw(input.value.trim()); } });
    draw('');
    return ui.page(t('wiki_title'), t('wiki_intro'), h('div', { class: 'search plain' }, h('label', { for: 'wiki-search', class: 'sr' }, t('wiki_search')), input), list);
  };

  AS.pages.support = function () {
    return ui.page(t('support_title'), null, ui.note(t('support_contact')),
      h('p', null, h('a', { href: '#/terms', class: 'btn outline small' }, t('rules_disputes_link'))),
      ui.whatsapp && AS.whatsappLink() ? h('div', null, h('p', null, ui.whatsapp('btn')), h('p', { class: 'muted' }, t('wa_note'))) : null,
      ui.supportForm ? ui.supportForm() : null,
      ui.publicReviews && AS.on('reviews') && AS.ops.publicReviews('service').length ? ui.section(t('h_reviews'), null, ui.reviewCards()) : null,
      [1, 2, 3].map(function (n) { return h('details', { class: 'card faq' }, h('summary', null, t('faq_' + n + 'q')), h('p', null, t('faq_' + n + 'a'))); }),
      h('p', { class: 'muted' }, t('disclaimer')));
  };
})();

;
/* ===== wizard.js ===== */
/* Booking form. Every question comes from the parameter engine, so admin changes appear here without code.
   All 12 stages have a form in this version; submission and payment come later. A stage with no questions for these answers is skipped. Drafts stay on this device; fields marked private are never saved. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg;
  var REVIEW = cfg.STAGES + 1;
  var session = null; /* { id, answers, step, errors, notice } */

  function fresh(serviceId) {
    var s = { id: null, answers: { package_tier: 'basic' }, step: 1, errors: {}, notice: '', savedAt: '' };
    if (serviceId) s.answers.service = serviceId;
    cfg.tidy(cfg.active(), s.answers);
    return s;
  }

  var drafts = AS.drafts = {
    all: function () { var d = AS.store.get('drafts', []); return Array.isArray(d) ? d : []; },
    get: function (id) { return drafts.all().filter(function (d) { return d.id === id; })[0] || null; },
    remove: function (id) { AS.store.set('drafts', drafts.all().filter(function (d) { return d.id !== id; })); if (session && session.id === id) session = null; },
    /* private fields are left out of what is stored */
    storable: function (c, answers) {
      var out = {};
      c.fields.forEach(function (f) { if (!f.sensitive && Object.prototype.hasOwnProperty.call(answers, f.id)) out[f.id] = answers[f.id]; });
      /* who brings each Samagri item */
      /* ... who brings each Samagri item, and the team chosen */
      /* ... and the hotel, meals and vehicle preferred */
      ['samagri_choices', 'team_choices', 'team_counts', 'hotel_choice', 'food_meals', 'vehicle_choice'].forEach(function (k) { if (answers[k]) out[k] = JSON.parse(JSON.stringify(answers[k])); });
      return out;
    },
    save: function (s) {
      if (!s.answers.service || cfg.preview) return;
      if (!s.id) s.id = 'd' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
      s.savedAt = new Date().toISOString();
      var rest = drafts.all().filter(function (d) { return d.id !== s.id; });
      rest.unshift({ id: s.id, step: s.step, answers: drafts.storable(cfg.active(), s.answers), version: cfg.version(), savedAt: s.savedAt });
      AS.store.set('drafts', rest.slice(0, 20));
    }
  };

  /* earliest stage that still has a problem, or the review step */
  function firstOpen(answers) {
    for (var i = 1; i <= cfg.STAGES; i++) if (Object.keys(cfg.validateStep(cfg.active(), answers, i)).length) return i;
    return REVIEW;
  }

  function applies(n, answers) { return cfg.fieldsFor(cfg.active(), answers, n).length > 0; }
  /* the next stage in this direction that has questions */
  function neighbour(from, by) {
    var n = from + by;
    while (n >= 1 && n <= cfg.STAGES && !applies(n, session.answers)) n += by;
    return n;
  }

  function go(step) {
    session.step = step; session.errors = {}; session.notice = '';
    drafts.save(session);
    AS.render(true);
    var head = document.getElementById('stage-title');
    if (head) { head.focus(); head.scrollIntoView({ block: 'start' }); }
  }

  function setAnswer(f, value, redraw) {
    session.answers[f.id] = value;
    delete session.errors[f.id];
    if (!redraw && session.refresh) session.refresh();
    if (redraw) {
      /* tidy also empties child choices when their parent changes */
      cfg.tidy(cfg.active(), session.answers);
      /* chosen people who no longer fit the changed answers are dropped */
      if (f.id !== 'team_method') AS.team.tidy(cfg.active(), session.answers);
      AS.venue.tidy(cfg.active(), session.answers);
      drafts.save(session);
      AS.render(true);
    }
  }

  function control(x) {
    var f = x.field, c = cfg.active(), value = session.answers[f.id], id = 'f-' + f.id;
    var describe = session.errors[f.id] ? id + '-err' : null;
    var label = [L(f.label), x.required ? h('span', { class: 'req', title: t('required') }, ' *') : null, f.sensitive ? ui.chip(t('private_field'), 'plain') : null];
    var errorNode = session.errors[f.id] ? h('p', { class: 'error', id: id + '-err' }, t(session.errors[f.id], { min: f.min, max: f.max === undefined ? f.maxLength : f.max })) : null;
    var help = f.help && L(f.help) ? h('p', { class: 'muted help' }, L(f.help)) : null;

    if (cfg.SPECIAL.indexOf(f.type) >= 0 || f.type === 'single' || f.type === 'yesno' || f.type === 'multi') {
      var options = cfg.options(c, f, session.answers);
      var chosen = f.type === 'mantra' ? cfg.byId(c.mantras, value) : f.type === 'paath' ? cfg.byId(c.paaths, value) : null;
      var info = !chosen ? null : f.type === 'mantra' ? ui.mantraInfo(chosen) : ui.entryChips(chosen, chosen.verified);
      if (f.type === 'yesno' || (f.type === 'single' && options.length <= 7) || f.type === 'multi') {
        var multi = f.type === 'multi';
        return h('fieldset', { class: 'q', 'aria-describedby': describe }, h('legend', null, label), help,
          options.length ? h('div', { class: 'segment' }, options.map(function (o) {
            var on = multi ? [].concat(value || []).indexOf(o.id) >= 0 : value === o.id;
            return h('button', { type: 'button', 'aria-pressed': String(on), 'data-focus': id + '-' + o.id, onclick: function () {
              var next = o.id;
              if (multi) { next = [].concat(value || []).filter(function (v) { return v !== o.id; }); if (!on) next.push(o.id); }
              setAnswer(f, next, true);
            } }, L(o.label));
          })) : h('p', { class: 'muted' }, t(f.dependsOn ? 'choose_parent' : 'no_options')), errorNode);
      }
      var select = h('select', { id: id, 'data-focus': id, 'aria-invalid': describe ? 'true' : null, 'aria-describedby': describe,
        onchange: function () { setAnswer(f, select.value, true); } },
        h('option', { value: '' }, options.length ? t('choose') : t(f.dependsOn ? 'choose_parent' : 'no_options')),
        options.map(function (o) { return h('option', { value: o.id, selected: value === o.id }, L(o.label)); }));
      return h('div', { class: 'q' }, h('label', { for: id }, label), help, select, info, errorNode);
    }

    var attrs = { id: id, 'data-focus': id, 'aria-invalid': describe ? 'true' : null, 'aria-describedby': describe, autocomplete: 'off',
      maxlength: f.maxLength || null, oninput: function (e) { setAnswer(f, e.target.value, false); },
      onchange: function () { drafts.save(session); } };
    var input;
    if (f.type === 'longtext') { attrs.rows = '3'; input = h('textarea', attrs); }
    else {
      attrs.type = { date: 'date', time: 'time', email: 'email', phone: 'tel' }[f.type] || 'text';
      if (f.type === 'integer') attrs.inputmode = 'numeric';
      if (f.type === 'decimal') attrs.inputmode = 'decimal';
      if (f.type === 'date' && f.minToday) attrs.min = cfg.today();
      input = h('input', attrs);
    }
    input.value = value === undefined ? '' : value;
    return h('div', { class: 'q' }, h('label', { for: id }, label), help, input, errorNode);
  }

  function progress() {
    var list = h('ol', { class: 'progress', 'aria-label': t('progress') });
    var reach = firstOpen(session.answers);
    for (var i = 1; i <= 12; i++) {
      (function (n) {
        var built = n <= cfg.STAGES, skipped = built && n < reach && !applies(n, session.answers);
        var done = built && !skipped && n < reach, can = built && !skipped && n <= reach;
        var inner = [h('span', { class: 'num', 'aria-hidden': 'true' }, done ? '✓' : skipped ? '–' : n), h('span', { class: 'name' }, t('st_' + n)), skipped ? h('span', { class: 'sr' }, t('not_needed')) : null];
        list.appendChild(h('li', { class: (n === session.step ? 'now ' : '') + (done ? 'done ' : '') + (built && !skipped ? '' : 'later'), 'aria-current': n === session.step ? 'step' : null },
          can ? h('button', { type: 'button', onclick: function () { go(n); } }, inner) : h('span', { class: 'still' }, inner)));
      })(i);
    }
    return list;
  }

  function answerText(f) {
    var v = session.answers[f.id];
    if (v === undefined || v === '' || (Array.isArray(v) && !v.length)) return null;
    if (cfg.SPECIAL.indexOf(f.type) >= 0 || f.type === 'single' || f.type === 'multi' || f.type === 'yesno') {
      var options = cfg.options(cfg.active(), f, session.answers);
      return [].concat(v).map(function (x) { var o = cfg.byId(options, x); return o ? L(o.label) : x; }).join(', ');
    }
    return String(v);
  }

  function review() {
    var c = cfg.active(), blocks = [];
    for (var i = 1; i <= cfg.STAGES; i++) {
      (function (n) {
        var rows = [];
        cfg.fieldsFor(c, session.answers, n).forEach(function (x) {
          var text = answerText(x.field);
          if (text !== null) rows.push(h('dt', null, L(x.field.label)), h('dd', null, text));
        });
        if (!applies(n, session.answers)) return;
        blocks.push(h('div', { class: 'card pad review' }, h('div', { class: 'section-head' }, h('h3', null, n + '. ' + t('st_' + n)),
          h('button', { type: 'button', class: 'btn outline small', onclick: function () { go(n); } }, t('change'))), h('dl', null, rows)));
      })(i);
    }
    var hasSamagri = calc().samagri(c, session.answers, session.answers.samagri_choices).rows.length > 0;
    return [ui.note(t('review_note')), blocks, ui.durationPanel(c, session.answers),
      ui.teamSummary(c, session.answers),
      ui.programme(c, session.answers.service, cfg.tierOf(c, session.answers)) ? h('div', { class: 'card pad review' }, h('h3', null, t('programme_h')), ui.programme(c, session.answers.service, cfg.tierOf(c, session.answers))) : null,
      ui.venueSummary(c, session.answers),
      ui.estimate(c, session.answers),
      hasSamagri ? h('p', null, h('a', { class: 'btn outline', href: '#/checklist', onclick: function () { drafts.save(session); } }, t('open_checklist'))) : null,
      ui.submitBox(session, function (step) { go(step); }, function () { if (session.id) drafts.remove(session.id); session = null; }),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn outline', onclick: function () { go(neighbour(REVIEW, -1)); } }, t('back')),
        h('button', { type: 'button', class: 'btn', onclick: function () {
          drafts.save(session); session.notice = cfg.preview ? 'preview_nosave' : 'draft_saved'; AS.render(true);
        } }, t('save_draft')),
        h('a', { class: 'btn outline', href: '#/my' }, t('my_drafts')))];
  }

  /* the procedure steps the admin entered for this service */
  function procedure(s) {
    if (session.step !== 6 || !s) return null;
    var programme = ui.programme(cfg.active(), s.id, cfg.tierOf(cfg.active(), session.answers));
    var timing = programme ? h('details', { class: 'card faq' }, h('summary', null, t('programme_h')), programme) : null;
    if (!s.ritual || !s.ritual.steps.length) return timing;
    return [timing, steps(s)];
  }
  function steps(s) {
    return h('details', { class: 'card faq' }, h('summary', null, t('procedure_h')), h('ol', null, s.ritual.steps.map(function (x) { return h('li', null, L(x)); })));
  }
  function calc() { return AS.calc; }

  function stage() {
    var c = cfg.active(), fields = cfg.fieldsFor(c, session.answers, session.step);
    function next() {
      cfg.tidy(c, session.answers);
      session.errors = cfg.validateStep(c, session.answers, session.step);
      if (Object.keys(session.errors).length) {
        AS.render(true);
        var bad = document.querySelector('.q .error');
        if (bad) { var box = bad.closest('.q'); box.scrollIntoView({ block: 'center' }); var el = box.querySelector('input,select,textarea,button'); if (el) el.focus({ preventScroll: true }); }
        return;
      }
      go(neighbour(session.step, 1));
    }
    var extra = [];
    if (session.step === 2 && session.answers.mode === 'temple') extra.push(ui.note(t('temple_confirm_note')));
    if (session.step === 12) extra.push(ui.note(t('intercity_note')));
    if (session.step === 5) extra.push(ui.note(t('avail_note')));
    if (session.step === 6) extra.push(ui.note(t('ritual_note')));
    /* live results under the questions */
    var live = null;
    session.refresh = null;
    if (session.step === 8) {
      live = h('div');
      session.refresh = function () { live.textContent = ''; live.appendChild(ui.durationPanel(c, session.answers)); };
      session.refresh();
    }
    if (session.step === 9 && session.answers.samagri_tier) {
      live = h('div');
      session.refresh = function () {
        live.textContent = '';
        live.appendChild(ui.samagriPanel(c, session.answers, session.answers.samagri_choices, function (itemId, change) {
          var all = session.answers.samagri_choices || (session.answers.samagri_choices = {});
          var mine = Object.prototype.hasOwnProperty.call(all, itemId) ? all[itemId] : (all[itemId] = {});
          Object.keys(change).forEach(function (k) { mine[k] = change[k]; });
          drafts.save(session); AS.render(true);
        }));
      };
      session.refresh();
    }
    if (session.step === 10 && session.answers.team_method) {
      live = ui.teamPanel(c, session.answers, function () { delete session.errors.team; drafts.save(session); AS.render(true); }, session.errors.team);
    }
    if (session.step === 1 && session.answers.service) {
      live = ui.packages(c, session.answers.service, cfg.tierOf(c, session.answers), function (tier) {
        session.answers.package_tier = tier;
        /* Premium comes with Premium Samagri; going back to Basic goes back to Basic Samagri */
        if (tier === 'premium' && session.answers.samagri_tier !== 'custom') session.answers.samagri_tier = 'premium';
        else if (tier === 'basic' && session.answers.samagri_tier === 'premium') delete session.answers.samagri_tier;
        cfg.tidy(c, session.answers); AS.team.tidy(c, session.answers); drafts.save(session); AS.render(true);
      });
    }
    function redrawAll() { delete session.errors.hotel; delete session.errors.vehicle; drafts.save(session); AS.render(true); }
    if ((session.step === 2 || session.step === 5) && session.answers.mode === 'temple') {
      live = h('div');
      session.refresh = function () { live.textContent = ''; var panel = ui.templePanel(c, session.answers); if (panel) live.appendChild(panel); };
      session.refresh();
    }
    if (session.step === 11) {
      live = h('div');
      /* typing in a question redraws only the estimates, so the cursor stays where it is */
      session.refresh = function () {
        live.textContent = '';
        var visible = cfg.evaluate(c, session.answers).visible;
        if (visible.stay_need && session.answers.stay_need === 'app') live.appendChild(ui.stayPanel(c, session.answers, redrawAll, session.errors.hotel));
        if (visible.food_package) { var meals = ui.foodPanel(c, session.answers, redrawAll); if (meals) live.appendChild(meals); }
      };
      session.refresh();
    }
    if (session.step === 12 && session.answers.travel_need === 'app') {
      live = h('div');
      session.refresh = function () { live.textContent = ''; live.appendChild(ui.travelPanel(c, session.answers, redrawAll, session.errors.vehicle)); };
      session.refresh();
    }
    var s = cfg.byId(c.services, session.answers.service);
    return [h('form', { class: 'card pad wizard', novalidate: true, onsubmit: function (e) { e.preventDefault(); next(); } },
      Object.keys(session.errors).length ? h('p', { class: 'error summary', role: 'alert' }, t('fix_errors')) : null,
      session.errors.schedule ? h('p', { class: 'error', role: 'alert' }, t(session.errors.schedule)) : null,
      fields.length ? fields.filter(function (x) { return !(x.field.id === 'package_tier' && session.answers.service); }).map(control) : ui.empty(t('no_questions')),
      session.step === 1 && s ? h('p', { class: 'muted' }, L(s.about)) : null, procedure(s), live, extra,
      h('div', { class: 'actions' },
        session.step > 1 ? h('button', { type: 'button', class: 'btn outline', onclick: function () { go(neighbour(session.step, -1)); } }, t('back')) : null,
        h('button', { type: 'submit', class: 'btn' }, t('continue'))))];
  }

  function screen() {
    /* answers or settings may have changed so that this stage no longer has questions */
    if (session.step <= cfg.STAGES && !applies(session.step, session.answers)) session.step = neighbour(session.step, 1);
    var title = session.step === REVIEW ? t('review_title') : t('st_' + session.step);
    var status = session.notice ? t(session.notice) : session.answers.service ? t('draft_auto') : t('draft_none');
    var s = cfg.byId(cfg.active().services, session.answers.service);
    var node = h('div', { class: 'wrap' }, h('h1', null, t('book_heading')),
      progress(),
      h('p', { class: 'muted' }, t('stages_note')),
      h('h2', { id: 'stage-title', tabindex: '-1' }, (session.step <= cfg.STAGES ? session.step + ' / 12 · ' : '') + title),
      s ? h('p', null, ui.chip(L(s.name))) : null,
      session.step === REVIEW ? review() : stage(),
      h('p', { class: 'muted', role: 'status' }, status),
      h('p', null, h('button', { type: 'button', class: 'linkbtn', onclick: function () { session = fresh(); if (location.hash === '#/book') AS.render(false); else location.hash = '#/book'; } }, t('start_new'))));
    return { title: t('book_heading'), node: node };
  }

  AS.wizard = {
    reset: function () { session = null; }, session: function () { return session; },
    /* a new booking with some answers already given, for example from a temple page */
    start: function (answers) {
      session = fresh();
      Object.keys(answers).forEach(function (k) { session.answers[k] = answers[k]; });
      cfg.tidy(cfg.active(), session.answers);
    }
  };

  AS.pages.book = function (serviceId) {
    if (serviceId) {
      if (!AS.find('services', serviceId)) return null;
      if (!session || session.answers.service !== serviceId) session = fresh(serviceId);
    } else if (!session) session = fresh();
    cfg.tidy(cfg.active(), session.answers);
    return screen();
  };

  AS.pages.draft = function (id) {
    var d = drafts.get(id);
    if (!d) return null;
    if (!session || session.id !== id) {
      var answers = cfg.tidy(cfg.active(), JSON.parse(JSON.stringify(d.answers)));
      var open = firstOpen(answers);
      session = { id: d.id, answers: answers, step: Math.min(d.step || 1, open), errors: {}, notice: d.version !== cfg.version() ? 'draft_changed' : '', savedAt: d.savedAt };
    }
    return screen();
  };
})();

;
/* ===== ritual-pages.js ===== */
/* Duration result, Samagri list, printable checklist and the customer's Jaap calculator. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, calc = AS.calc;

  function number(n) { try { return Number(n).toLocaleString('en-IN'); } catch (e) { return String(n); } }
  function dateText(iso) {
    if (!iso) return null;
    try { return new Date(iso + 'T00:00:00').toLocaleDateString(AS.locale(), { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso; }
  }
  function facts(rows) {
    var out = h('dl', { class: 'facts' });
    rows.forEach(function (r) { if (r && r[1] !== null && r[1] !== undefined) { out.appendChild(h('div', null, h('dt', null, t(r[0])), h('dd', null, r[1]))); } });
    return out;
  }
  function optionLabel(c, list, id) { var o = cfg.byId(c.lists[list].options, id); return o ? L(o.label) : id; }
  function warnings(list) { return list.length ? h('ul', { class: 'warnings' }, list.map(function (w) { return h('li', null, t(w)); })) : null; }

  /* the status of a mantra or Paath entry, always visible next to its use */
  ui.entryChips = function (entry, rateOk) {
    return h('div', { class: 'chips' },
      ui.chip(t(entry.status === 'approved' ? 'st_approved' : 'st_demo'), entry.status === 'approved' ? 'ok' : 'warn'),
      ui.chip(t(rateOk ? 'rate_verified' : 'rate_unverified'), rateOk ? 'ok' : 'warn'));
  };
  ui.mantraInfo = function (m) {
    return h('div', { class: 'info' }, ui.entryChips(m, m.rateVerified),
      m.rate > 0 ? h('p', { class: 'muted' }, t('rate_line', { rate: m.rate })) : null,
      m.status === 'approved' && m.text ? h('p', { class: 'mantra-text', lang: 'sa' }, m.text) : null,
      m.status === 'approved' && m.reference ? h('p', { class: 'muted' }, t('reference') + ': ' + m.reference) : null);
  };

  ui.jaapResult = function (c, j) {
    var r = j.result;
    if (!r.ok) return h('div', { class: 'result card pad' }, h('h3', null, t('jaap_estimate')), h('p', null, t(r.error)));
    return h('div', { class: 'result card pad' }, h('h3', null, t('jaap_estimate')),
      j.verified ? null : h('p', { class: 'note bad' }, t('unverified_note')),
      facts([
        ['d_total', number(r.total)], ['d_capacity', number(r.dailyCapacity)], ['d_target', number(r.dailyTarget)],
        r.malasPerDay ? ['d_malas', number(r.malasPerDay)] : null,
        ['d_jaap_days', number(r.jaapDays)], ['d_last', number(r.lastDay)],
        r.performersNeeded ? ['d_needed', number(r.performersNeeded)] : null,
        r.plannedDays !== r.jaapDays ? ['d_planned', number(r.plannedDays)] : null,
        r.completionDays ? ['d_completion_days', number(r.completionDays)] : null,
        ['d_total_days', number(r.totalDays)], ['d_end', dateText(r.endDate)]
      ]),
      warnings(r.warnings),
      j.completion.length ? h('div', null, h('h4', null, t('completion_h')), h('ul', null, j.completion.map(function (x) {
        return h('li', null, optionLabel(c, 'completion_rites', x.rite) + (x.count === null ? '' : ': ' + number(x.count)));
      }))) : null,
      h('p', { class: 'muted' }, t('duration_notice')));
  };

  ui.paathResult = function (p) {
    var r = p.result;
    if (!r.ok) return h('div', { class: 'result card pad' }, h('h3', null, t('paath_estimate')), h('p', null, t(r.error)));
    return h('div', { class: 'result card pad' }, h('h3', null, t('paath_estimate')),
      p.verified ? null : h('p', { class: 'note bad' }, t('unverified_time_note')),
      facts([['d_recitations', number(r.recitations)], ['d_hours', number(r.totalHours)], ['d_total_days', number(r.days)], ['d_end', dateText(r.endDate)]]),
      warnings(r.warnings), h('p', { class: 'muted' }, t('duration_notice')));
  };

  ui.durationPanel = function (c, answers) {
    var plan = calc.plan(c, answers);
    return h('div', { 'aria-live': 'polite' },
      plan.jaap ? ui.jaapResult(c, plan.jaap) : null,
      plan.paath ? ui.paathResult(plan.paath) : null,
      plan.anushthanDays ? ui.note(t('anushthan_days_note', { n: plan.anushthanDays })) : null);
  };

  function unitText(c, unit) { return optionLabel(c, 'units', unit); }
  function providerText(row) { return t(row.by === 'customer' ? 'by_you' : 'by_app'); }
  function substituteText(row) { return row.substitutes.length ? t('substitute') + ': ' + row.substitutes.map(function (s) { return L(s.name); }).join(', ') : null; }

  /* onChoice(itemId, change) stores the devotee's per-item choice */
  ui.samagriPanel = function (c, answers, choices, onChoice) {
    var s = calc.samagri(c, answers, choices);
    if (!s.hasList) return ui.empty(t('no_samagri_list'));
    var partial = answers.samagri_arrangement === 'partial';
    var rows = s.rows.map(function (row) {
      var who = partial && row.canBring ? h('div', { class: 'segment compact', role: 'group', 'aria-label': t('who_brings') + ': ' + L(row.item.name) },
        ['app', 'customer'].map(function (by) {
          return h('button', { type: 'button', 'aria-pressed': String(row.by === by), 'data-focus': 'by-' + row.id + '-' + by, onclick: function () { onChoice(row.id, { by: by }); } }, t(by === 'app' ? 'by_app' : 'by_you'));
        })) : providerText(row);
      return h('tr', null,
        h('td', null, h('strong', null, L(row.item.name)), h('div', { class: 'muted' }, [t(row.mandatory ? 'mandatory' : 'optional'), substituteText(row)].filter(Boolean).join(' · ')),
          row.unavailable ? ui.chip(t('to_confirm'), 'warn') : null),
        h('td', null, number(row.qty) + ' ' + unitText(c, row.unit)), h('td', null, who));
    });
    return h('div', { class: 'samagri' },
      h('p', { class: 'note bad' }, t('samagri_demo_note')),
      h('p', { class: 'muted' }, t('samagri_basis', { days: s.days, performers: s.performers, participants: s.participants })),
      s.extras.length ? h('fieldset', { class: 'q' }, h('legend', null, t('add_optional')), h('div', { class: 'ticks' }, s.extras.map(function (x) {
        var box = h('input', { type: 'checkbox', checked: x.added, 'data-focus': 'add-' + x.row.id });
        box.addEventListener('change', function () { onChoice(x.row.id, { add: box.checked }); });
        return h('label', { class: 'tick' }, box, h('span', null, L(x.row.item.name)));
      }))) : null,
      rows.length ? h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['item_col', 'qty_col', 'who_brings'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))), h('tbody', null, rows))) : ui.empty(t('nothing_chosen')));
  };

  ui.download = function (name, type, text) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = h('a', { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  };

  /* The checklist carries no Sankalp, address or other personal answers. */
  AS.pages.checklist = function () {
    var session = AS.wizard.session();
    var title = t('checklist_title');
    if (!session || !session.answers.service || !session.answers.samagri_tier) {
      return ui.page(title, null, ui.empty(t('checklist_none')), h('p', null, h('a', { href: '#/book', class: 'btn' }, t('nav_book'))));
    }
    var c = cfg.active(), s = calc.samagri(c, session.answers, session.answers.samagri_choices);
    if (!s.rows.length) return ui.page(title, null, ui.empty(t(s.hasList ? 'nothing_chosen' : 'no_samagri_list')), h('p', null, h('a', { href: '#/book', class: 'btn' }, t('back'))));
    var ref = session.id ? 'DEMO-DRAFT-' + session.id.toUpperCase() : 'DEMO-PREVIEW';
    var meta = [t('booking_ref') + ': ' + ref, t('service_col') + ': ' + AS.serviceName(session.answers.service),
      t('samagri_tier_label') + ': ' + optionLabel(c, 'samagri_tiers', session.answers.samagri_tier), t('version_col') + ': ' + cfg.version()];
    function csv() {
      var rows = [[t('checklist_title')], [t('samagri_demo_note')]].concat(meta.map(function (m) { return [m]; }), [[t('item_col'), t('qty_col'), t('unit_col'), t('need_col'), t('who_brings')]],
        s.rows.map(function (r) { return [L(r.item.name), r.qty, unitText(c, r.unit), t(r.mandatory ? 'mandatory' : 'optional'), providerText(r)]; }));
      return '﻿' + cfg.toCsv(rows);
    }
    var node = h('div', { class: 'wrap checklist' }, h('h1', null, 'ANUSHTHAN SETU · ' + title),
      h('p', { class: 'note bad' }, t('samagri_demo_note')),
      h('ul', { class: 'meta' }, meta.map(function (m) { return h('li', null, m); })),
      h('div', { class: 'actions noprint' }, h('button', { type: 'button', class: 'btn', onclick: function () { window.print(); } }, t('print')),
        h('button', { type: 'button', class: 'btn outline', onclick: function () { ui.download('setu-samagri-checklist.csv', 'text/csv;charset=utf-8', csv()); } }, t('download_csv')),
        h('a', { class: 'btn outline', href: session.id ? '#/draft/' + session.id : '#/book' }, t('back'))),
      ['customer', 'app'].map(function (by) {
        var mine = s.rows.filter(function (r) { return r.by === by; });
        return mine.length ? h('section', null, h('h2', null, t(by === 'customer' ? 'bring_you' : 'bring_app')),
          h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['done_col', 'item_col', 'qty_col', 'need_col'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
            h('tbody', null, mine.map(function (r) {
              return h('tr', null, h('td', null, h('span', { class: 'box', 'aria-hidden': 'true' }, '☐')), h('td', null, L(r.item.name), r.substitutes.length ? h('div', { class: 'muted' }, substituteText(r)) : null),
                h('td', null, number(r.qty) + ' ' + unitText(c, r.unit)), h('td', null, t(r.mandatory ? 'mandatory' : 'optional')));
            }))))) : null;
      }));
    return { title: title, node: node };
  };

  /* ---------- Jaap calculator ---------- */
  var form = { mantra: '', total: '100000', performers: '5', hours: '6', planBy: 'auto', fixedDays: '31', start: '' };
  AS.pages.calculator = function () {
    var c = cfg.active();
    var mantras = cfg.options(c, { type: 'mantra' }, {});
    if (!cfg.byId(mantras, form.mantra)) form.mantra = mantras[0] ? mantras[0].id : '';
    var out = h('div', { 'aria-live': 'polite' });
    function n(v) { return String(v).trim() === '' ? NaN : Number(v); }
    function draw() {
      var m = cfg.byId(c.mantras, form.mantra);
      var result = calc.jaap({ total: n(form.total), performers: n(form.performers), rate: m ? m.rate : 0, hours: n(form.hours), planBy: form.planBy, fixedDays: n(form.fixedDays),
        perMala: m ? m.perMala : 0, completionDays: 0, startDate: form.start, skip: [] });
      out.textContent = '';
      if (m) out.appendChild(ui.mantraInfo(m));
      out.appendChild(ui.jaapResult(c, { result: result, verified: !!(m && m.rateVerified), completion: [] }));
    }
    function field(label, key, type, options) {
      var id = 'calc-' + key, el;
      if (options) el = h('select', { id: id }, options.map(function (o) { return h('option', { value: o[0], selected: form[key] === o[0] }, o[1]); }));
      else { el = h('input', { id: id, type: type || 'text', inputmode: type ? null : 'decimal', autocomplete: 'off', maxlength: '12' }); el.value = form[key]; }
      el.addEventListener(options || type === 'date' ? 'change' : 'input', function () { form[key] = el.value; draw(); });
      return h('div', { class: 'q' }, h('label', { for: id }, label), el);
    }
    draw();
    return ui.page(t('calc_title'), t('calc_intro'),
      h('div', { class: 'card pad wizard' },
        field(t('mantra_label'), 'mantra', null, mantras.map(function (m) { return [m.id, L(m.label)]; })),
        field(t('d_total'), 'total'), field(t('performers_label'), 'performers'), field(t('hours_label'), 'hours'),
        field(t('plan_label'), 'planBy', null, c.lists.plan_by.options.filter(function (o) { return o.active; }).map(function (o) { return [o.id, L(o.label)]; })),
        field(t('fixed_label'), 'fixedDays'), field(t('start_label'), 'start', 'date')),
      out, h('p', null, h('a', { href: '#/wiki/jaap-duration' }, t('learn_duration'))));
  };
})();

;
/* ===== team-pages.js ===== */
/* Priest and Acharya directory and profiles, the team panel of the booking form, and the partner calendar. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, team = AS.team, avail = AS.avail, icon = AS.icon;
  AS.partnerViews = {};

  function option(c, list, id) { var o = cfg.byId(c.lists[list].options, id); return o ? L(o.label) : id; }
  function person(c, id) { return cfg.byId(c.professionals, id); }
  function personName(c, id) { var p = person(c, id); return p ? L(p.name) : id; }
  function dateText(iso, withDay) {
    try { return new Date(iso + 'T00:00:00').toLocaleDateString(AS.locale(), withDay ? { weekday: 'short', day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso; }
  }
  function languageText(c, ids) {
    return ids.map(function (id) {
      var o = cfg.byId(c.lists.languages_people.options, id) || cfg.byId(c.lists.languages_mantra.options, id);
      return o ? L(o.label) : id;
    }).join(', ');
  }
  /* one badge that always says how far a profile can be trusted */
  ui.proStatus = function (p) {
    return p.status === 'verified' ? ui.chip(t('pro_verified'), 'ok') : ui.chip(t(p.status === 'demo' ? 'pro_demo' : 'not_verified'), 'warn');
  };
  function periodChip(period) {
    if (period.state === 'free') return ui.chip(t('av_period_free'), 'ok');
    if (period.state === 'unavailable') return ui.chip(t('av_period_busy', { n: period.blocked.length, total: period.total }), 'warn');
    return ui.chip(t('avail_request'), 'plain');
  }

  ui.gradeBadge = function (p) { return p.grade ? ui.chip(t('grade_badge', { grade: ui.gradeName(cfg.active(), p.grade) }), 'grade g-' + p.grade) : null; };
  /* devotees' ratings, shown apart from the declared grade */
  function ratingChip(p) {
    var r = AS.ops.personRating(p.id);
    return r.count ? ui.chip('★ ' + r.average + ' · ' + t('rating_count', { n: r.count }), 'plain') : null;
  }
  ui.proCard = function (p) {
    var c = cfg.active();
    return h('a', { class: 'card person', href: '#/priest/' + p.id }, icon('person', 'big'), h('strong', null, L(p.name)),
      h('span', { class: 'muted' }, option(c, 'designations', p.designation) + (p.senior ? ' · ' + t('senior_tag') : '')),
      h('dl', null, h('dt', null, t('experience_label')), h('dd', null, t('years', { n: p.experience })), h('dt', null, t('langs')), h('dd', null, languageText(c, p.languages)),
        p.city ? [h('dt', null, t('city_label')), h('dd', null, option(c, 'cities', p.city))] : null),
      h('div', { class: 'chips' }, ui.gradeBadge(p), ui.proStatus(p), ratingChip(p)));
  };

  function clientRatings(p) {
    var r = AS.ops.personRating(p.id);
    return ui.section(t('client_ratings_h'), null, h('p', { class: 'muted' }, t('client_ratings_note')),
      r.count ? [h('p', null, '★ ' + r.average + ' / 5 · ' + t('rating_count', { n: r.count })), h('ul', { class: 'lines' }, AS.ops.publicReviews(p.id).slice(0, 5).map(function (x) { return h('li', null, h('span', null, '★'.repeat(x.rating) + ' ' + x.text), ui.chip(t('practice_review'), 'warn')); }))] : ui.empty(t('no_ratings')));
  }
  var filters = { service: '', language: '', city: '', designation: '', grade: '' };
  AS.pages.priests = function () {
    if (!AS.on('priests')) return ui.page(t('nav_priest'), null, ui.empty(t('switched_off')));
    var c = cfg.active(), all = AS.data.priests, list = h('div'), count = h('p', { class: 'muted', role: 'status' });
    function draw() {
      var found = all.filter(function (p) {
        return (!filters.service || p.competencies.some(function (x) { return x.service === filters.service; })) &&
          (!filters.grade || p.grade === filters.grade) && (!filters.language || p.languages.indexOf(filters.language) >= 0) && (!filters.city || p.city === filters.city) && (!filters.designation || p.designation === filters.designation);
      });
      count.textContent = t('people_count', { n: found.length });
      list.textContent = '';
      list.appendChild(found.length ? ui.grid(found.map(ui.proCard)) : ui.empty(t('no_people')));
    }
    function pick(label, key, options) {
      var id = 'find-' + key;
      if (filters[key] && !options.some(function (o) { return o[0] === filters[key]; })) filters[key] = '';
      var el = h('select', { id: id }, h('option', { value: '' }, t('any_word')), options.map(function (o) { return h('option', { value: o[0], selected: filters[key] === o[0] }, o[1]); }));
      el.addEventListener('change', function () { filters[key] = el.value; draw(); });
      return h('div', { class: 'q' }, h('label', { for: id }, label), el);
    }
    function usedOptions(listId, values) { return c.lists[listId].options.filter(function (o) { return values.indexOf(o.id) >= 0; }).map(function (o) { return [o.id, L(o.label)]; }); }
    var languageIds = [], cityIds = [];
    all.forEach(function (p) { languageIds = languageIds.concat(p.languages); cityIds.push(p.city); });
    var panel = h('div', { class: 'card pad filters' },
      pick(t('service_col'), 'service', AS.data.services.map(function (s) { return [s.id, L(s.name)]; })),
      pick(t('langs'), 'language', usedOptions('languages_people', languageIds)),
      pick(t('city_label'), 'city', usedOptions('cities', cityIds)),
      pick(t('grade_label'), 'grade', c.lists.grades.options.map(function (o) { return [o.id, L(o.label)]; })),
      pick(t('designation_label'), 'designation', c.lists.designations.options.filter(function (o) { return o.active; }).map(function (o) { return [o.id, L(o.label)]; })));
    draw();
    return ui.page(t('nav_priest'), null, ui.note(t('priest_note')), ui.note(t('grade_note')), panel, count, list);
  };

  AS.pages.priest = function (id) {
    var p = AS.find('priests', id);
    if (!p || !AS.on('priests')) return null;
    var c = cfg.active();
    var days = [], d = new Date();
    for (var i = 0; i < 14; i++) { days.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)); d.setDate(d.getDate() + 1); }
    function row(label, value) { return value ? [h('dt', null, t(label)), h('dd', null, value)] : null; }
    return ui.page(L(p.name), L(p.about),
      h('div', { class: 'card pad' }, h('div', { class: 'chips' }, ui.gradeBadge(p), ui.proStatus(p), p.senior ? ui.chip(t('senior_tag')) : null),
        h('dl', { class: 'profile' },
          row('designation_label', option(c, 'designations', p.designation)), row('experience_label', t('years', { n: p.experience })), row('langs', languageText(c, p.languages)),
          row('city_label', p.city ? option(c, 'cities', p.city) + (p.state ? ', ' + option(c, 'states', p.state) : '') : ''), row('travel_label', t('travel_' + p.travel) + (p.online ? ' · ' + t('mode_online') : '')),
          row('spec_label', p.specialisations.map(function (s) { return option(c, 'specialisations', s); }).join(', ')), row('tradition', p.tradition), row('lineage_label', p.lineage))),
      clientRatings(p),
      p.qualifications.length ? ui.section(t('quals_h'), null, h('ul', null, p.qualifications.map(function (q) {
        return h('li', null, [option(c, 'qualification_types', q.type), q.subject, q.institution, q.year].filter(Boolean).join(' · ') + ' — ' + t(q.checked ? 'qual_checked' : 'qual_unchecked'));
      }))) : null,
      ui.section(t('approved_for'), null, p.competencies.length ? h('ul', null, p.competencies.filter(function (x) { return AS.find('services', x.service); }).map(function (x) {
        return h('li', null, AS.serviceName(x.service) + ' — ' + option(c, 'pro_roles', x.role) + (x.validUntil ? ' (' + t('valid_until', { date: dateText(x.validUntil) }) + ')' : ''));
      })) : ui.empty(t('nothing_chosen'))),
      p.grade ? ui.note(t('grade_note')) : null,
      ui.note(t('degree_note')),
      ui.section(t('next_days'), null, h('ul', { class: 'days' }, days.map(function (day) {
        var s = avail.status(p.id, day, '');
        return h('li', { class: 'day ' + s }, h('span', null, dateText(day, true)), h('small', null, t('av_' + s)));
      })), h('p', { class: 'muted' }, t('not_reserved'))),
      ui.section(t('h_reviews'), null, ui.empty(t('empty_reviews'))),
      h('p', null, h('a', { href: '#/priests' }, t('back') + ': ' + t('nav_priest'))));
  };

  /* ---------- team panel of the booking form ---------- */
  ui.teamPanel = function (c, answers, change, problem) {
    var plan = team.plan(c, answers);
    if (!plan.roles.length) return ui.empty(t('team_none'));
    var method = plan.method;
    var canPick = method === 'choose' || method === 'senior' || method === 'recommend';

    function candidate(role, x) {
      var on = role.picked.indexOf(x.person.id) >= 0;
      var full = !on && role.picked.length >= role.count && role.count > 1;
      var blocked = !on && x.period.state === 'unavailable';
      return h('li', { class: on ? 'picked' : null },
        h('div', null, h('a', { href: '#/priest/' + x.person.id }, L(x.person.name)), ' ', ui.gradeBadge(x.person), ' ', ui.proStatus(x.person), ' ', periodChip(x.period),
          method === 'recommend' || method === 'senior' ? h('p', { class: 'muted why' }, t('why_label') + ': ' + x.reasons.map(function (r) { return t(r, { n: x.person.experience }); }).concat([t('years', { n: x.person.experience })]).join(' · ')) : null),
        canPick ? h('button', { type: 'button', class: 'btn small ' + (on ? '' : 'outline'), 'aria-pressed': String(on), disabled: full || blocked, 'data-focus': 'pick-' + role.role + '-' + x.person.id,
          onclick: function () {
            var all = answers.team_choices || (answers.team_choices = {});
            var mine = role.picked.slice();
            if (on) mine = mine.filter(function (v) { return v !== x.person.id; });
            else if (role.count === 1) mine = [x.person.id];
            else mine.push(x.person.id);
            all[role.role] = mine;
            change();
          } }, on ? t('selected_word') : t('select_word')) : null);
    }

    var blocks = plan.roles.map(function (role) {
      var id = 'count-' + role.role;
      var countControl = null;
      if (!role.perPerformer && role.max > role.min) {
        var el = h('select', { id: id, 'data-focus': id });
        for (var n = role.min; n <= role.max; n++) el.appendChild(h('option', { value: n, selected: n === role.count }, n));
        el.addEventListener('change', function () { (answers.team_counts || (answers.team_counts = {}))[role.role] = Number(el.value); change(); });
        countControl = h('div', { class: 'q count' }, h('label', { for: id }, t('how_many')), el);
      }
      var body = null;
      if (role.count === 0) body = null;
      else if (method === 'full_team') {
        body = h('ul', { class: 'people' }, role.suggested.map(function (pid) {
          var x = role.candidates.filter(function (y) { return y.person.id === pid; })[0];
          return candidate(role, x);
        }));
      } else if (canPick) {
        body = role.candidates.length ? h('ul', { class: 'people' }, role.candidates.slice(0, method === 'recommend' ? Math.max(3, role.count + 2) : 50).map(function (x) { return candidate(role, x); }))
          : h('p', { class: 'muted' }, t(role.gradeNeeded ? 'no_grade' : role.seniorOnly ? 'no_senior' : 'no_eligible'));
      } else body = h('p', { class: 'muted' }, t('eligible_line', { n: role.candidates.filter(function (x) { return x.period.state !== 'unavailable'; }).length, need: role.count }));
      var missing = role.count - role.canFill;
      return h('div', { class: 'card pad role' },
        h('div', { class: 'section-head' }, h('h3', null, option(c, 'pro_roles', role.role) + ' × ' + role.count), ui.chip(t(role.mandatory ? 'mandatory' : 'optional'), 'plain')),
        role.perPerformer ? h('p', { class: 'muted' }, t('per_performer_note')) : null, role.gradeNeeded ? h('p', { class: 'muted' }, t('premium_lead_note', { grade: ui.gradeName(c, role.gradeNeeded) })) : null, countControl,
        canPick && role.count > 0 ? h('p', { class: 'muted' }, t('picked_line', { n: role.picked.length, need: role.count })) : null,
        body, missing > 0 ? h('p', { class: 'warnings-line' }, t('short_line', { n: missing })) : null);
    });

    return h('div', { class: 'team' },
      h('p', { class: 'note ' + (plan.status === 'team_free' ? 'good' : plan.status === 'team_short' || plan.status === 'team_conflict' ? 'bad' : '') }, t(plan.status)),
      plan.dates.length ? h('p', { class: 'muted' }, t('dates_checked', { n: plan.dates.length, from: dateText(plan.dates[0]), to: dateText(plan.dates[plan.dates.length - 1]) })) : h('p', { class: 'muted' }, t('no_dates')),
      plan.ctx.mode === 'temple' ? ui.note(t('temple_team_note')) : null,
      plan.ctx.restricted ? h('p', { class: 'note bad' }, t('restricted_team_note')) : null,
      problem ? h('div', { class: 'q' }, h('p', { class: 'error', role: 'alert' }, t(problem))) : null,
      blocks, h('p', { class: 'muted' }, t('not_reserved')));
  };

  ui.teamSummary = function (c, answers) {
    if (!answers.team_method) return null;
    var plan = team.plan(c, answers);
    if (!plan.roles.length) return null;
    return h('div', { class: 'card pad review' }, h('h3', null, t('team_h')), h('p', null, t(plan.status)),
      h('ul', null, plan.roles.filter(function (r) { return r.count > 0; }).map(function (r) {
        var names = r.members.map(function (id) { return personName(c, id); });
        if (names.length < r.count) names.push(t('to_assign', { n: r.count - names.length }));
        return h('li', null, option(c, 'pro_roles', r.role) + ' × ' + r.count + ': ' + names.join(', '));
      })));
  };

  /* ---------- partner calendar (demo) ---------- */
  var who = { id: '' };
  function chooser(c) {
    var list = c.professionals;
    if (!cfg.byId(list, who.id)) who.id = list[0] ? list[0].id : '';
    var el = h('select', { id: 'who', 'data-focus': 'who' }, list.map(function (p) { return h('option', { value: p.id, selected: p.id === who.id }, L(p.name)); }));
    el.addEventListener('change', function () { who.id = el.value; AS.render(true); });
    return h('div', { class: 'q' }, h('label', { for: 'who' }, t('act_as')), el);
  }
  AS.partnerViews.calendar = function () {
    var c = cfg.active(), head = chooser(c);
    if (!who.id) return [head];
    var mine = avail.get(who.id), a = mine || { days: [], parts: [], busy: [], free: [] };
    function save(next) { avail.set(who.id, next); AS.render(true); }
    function toggles(label, key, options) {
      return h('fieldset', { class: 'q' }, h('legend', null, label), h('div', { class: 'segment' }, options.map(function (o) {
        var on = a[key].indexOf(o[0]) >= 0;
        return h('button', { type: 'button', 'aria-pressed': String(on), 'data-focus': key + '-' + o[0], onclick: function () {
          a[key] = a[key].filter(function (v) { return v !== o[0]; });
          if (!on) a[key].push(o[0]);
          save(a);
        } }, o[1]);
      })));
    }
    var days = [], d = new Date();
    for (var i = 0; i < 35; i++) { days.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)); d.setDate(d.getDate() + 1); }
    return [ui.note(t('calendar_demo')), head,
      mine ? null : h('p', { class: 'note' }, t('no_calendar')),
      h('div', { class: 'card pad' }, toggles(t('usual_days'), 'days', c.lists.weekdays.options.map(function (o) { return [o.id, L(o.label)]; })),
        toggles(t('usual_parts'), 'parts', c.lists.day_parts.options.map(function (o) { return [o.id, L(o.label)]; }))),
      h('h2', { class: 'section' }, t('single_dates')), h('p', { class: 'muted' }, t('tap_hint')),
      h('ul', { class: 'days' }, days.map(function (day) {
        var s = avail.status(who.id, day, '');
        var own = a.busy.indexOf(day) >= 0 ? 'busy' : a.free.indexOf(day) >= 0 ? 'free' : '';
        return h('li', { class: 'day ' + s + (own ? ' own' : '') }, h('button', { type: 'button', 'data-focus': 'day-' + day, onclick: function () {
          var next = own === '' ? 'busy' : own === 'busy' ? 'free' : '';
          a.busy = a.busy.filter(function (v) { return v !== day; }); a.free = a.free.filter(function (v) { return v !== day; });
          if (next) a[next].push(day);
          save(a);
        } }, h('span', null, dateText(day, true)), h('small', null, t('av_' + s) + (own ? ' *' : ''))));
      })),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn outline small', onclick: function () { if (window.confirm(t('confirm_clear_calendar'))) { avail.clear(who.id); AS.render(true); } } }, t('clear_calendar')))];
  };

  AS.partnerViews.profile = function () {
    var c = cfg.active(), head = chooser(c), p = person(c, who.id);
    if (!p) return [head];
    return [head, h('div', { class: 'card pad' }, h('h2', null, L(p.name)), h('div', { class: 'chips' }, ui.proStatus(p)),
      h('p', null, team.offered(p) ? h('a', { href: '#/priest/' + p.id }, t('public_profile')) : t('not_public'))),
      h('h2', { class: 'section' }, t('docs_h')),
      p.documents.length ? h('ul', null, p.documents.map(function (d) { return h('li', null, t('doc_' + d.kind) + ': ' + t('docst_' + d.status)); })) : ui.empty(t('no_docs')),
      ui.note(t('upload_later'))];
  };
})();

;
/* ===== venue-pages.js ===== */
/* Temple pages, Travel and Stay, the panels of booking stages 11 and 12, and the partner's rooms, vehicles and seva screen. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, venue = AS.venue, icon = AS.icon;

  function option(c, list, id) { var o = cfg.byId(c.lists[list].options, id); return o ? L(o.label) : id; }
  function money(n) { try { return '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 }); } catch (e) { return '₹' + n; } }
  function price(n) { return n > 0 ? money(n) : t('price_quote'); }
  function dateText(iso) { try { return new Date(iso + 'T00:00:00').toLocaleDateString(AS.locale(), { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso; } }
  function placeText(c, x) { return [x.city ? option(c, 'cities', x.city) : '', x.state ? option(c, 'states', x.state) : ''].filter(Boolean).join(', '); }
  /* web addresses only; anything else is shown as plain text */
  function mapLine(link) {
    if (!link) return h('span', { class: 'muted' }, t('map_missing'));
    return /^https:\/\/[^\s"'<>]+$/.test(link) ? h('a', { href: link, target: '_blank', rel: 'noopener noreferrer' }, t('open_map')) : h('span', null, link);
  }
  function badge(x, readyKey) {
    var ready = readyKey === 'temple' ? 'verified' : 'listed';
    if (x.status === 'reference') return ui.chip(t('temple_reference'), 'plain');
    return x.status === ready ? ui.chip(t(readyKey === 'temple' ? 'temple_verified' : 'supplier_listed'), 'ok') : ui.chip(t(readyKey === 'temple' ? 'temple_unverified' : 'supplier_demo'), 'warn');
  }
  function availChip(a, wanted) {
    if (a.state === 'enough') return ui.chip(t('inv_enough', { n: a.free }), 'ok');
    if (a.state === 'short') return ui.chip(t('inv_short', { n: a.free, need: wanted }), 'warn');
    return ui.chip(t('avail_request'), 'plain');
  }
  function line(label, value) { return value === null || value === undefined || value === '' ? null : h('div', null, h('dt', null, label), h('dd', null, value)); }
  function facts(rows) { return h('dl', { class: 'facts' }, rows); }

  /* ---------- temples ---------- */
  ui.templeCard = function (x) {
    var c = cfg.active();
    return h('a', { class: 'card tile', href: '#/temple/' + x.id }, icon('temple', 'big'), h('strong', null, L(x.name)), h('span', { class: 'muted' }, placeText(c, x)),
      x.knownFor && x.status !== 'demo' ? h('span', null, L(x.knownFor)) : null,
      h('div', { class: 'chips' }, badge(x, 'temple'), ui.chip(t('avail_request'), 'plain')));
  };
  var filter = { city: '', service: '' };
  AS.pages.temples = function () {
    if (!AS.on('temples')) return ui.page(t('nav_temple'), null, ui.empty(t('switched_off')));
    var c = cfg.active(), all = AS.data.temples, list = h('div');
    function draw() {
      var found = all.filter(function (x) { return (!filter.city || x.city === filter.city) && (!filter.service || x.sevas.some(function (s) { return s.service === filter.service; })); });
      list.textContent = '';
      list.appendChild(found.length ? ui.grid(found.map(ui.templeCard)) : ui.empty(t('no_temples')));
    }
    function pick(label, key, options) {
      var id = 'tf-' + key;
      if (filter[key] && !options.some(function (o) { return o[0] === filter[key]; })) filter[key] = '';
      var el = h('select', { id: id }, h('option', { value: '' }, t('any_word')), options.map(function (o) { return h('option', { value: o[0], selected: filter[key] === o[0] }, o[1]); }));
      el.addEventListener('change', function () { filter[key] = el.value; draw(); });
      return h('div', { class: 'q' }, h('label', { for: id }, label), el);
    }
    var cities = c.lists.cities.options.filter(function (o) { return all.some(function (x) { return x.city === o.id; }); }).map(function (o) { return [o.id, L(o.label)]; });
    var panel = h('div', { class: 'card pad filters' }, pick(t('city_label'), 'city', cities), pick(t('service_col'), 'service', AS.data.services.filter(function (s) { return s.modes.indexOf('temple') >= 0; }).map(function (s) { return [s.id, L(s.name)]; })));
    draw();
    return ui.page(t('nav_temple'), null, ui.note(t('temple_note')), panel, list);
  };

  AS.pages.temple = function (id) {
    var x = AS.find('temples', id);
    if (!x || !AS.on('temples')) return null;
    var c = cfg.active();
    var sevas = x.sevas.filter(function (s) { return AS.find('services', s.service); });
    return ui.page(L(x.name), L(x.about),
      h('div', { class: 'card pad' }, h('div', { class: 'chips' }, badge(x, 'temple'), x.permission ? ui.chip(t('needs_permission'), 'plain') : null),
        x.status === 'verified' ? h('p', { class: 'muted' }, t('verified_line', { date: dateText(x.verifiedOn), source: x.source })) : null,
        x.status === 'reference' ? h('p', { class: 'note bad' }, t('reference_note')) : null,
        x.status === 'reference' ? h('p', { class: 'muted' }, t('sevas_listed_by_us')) : null,
        x.knownFor && L(x.knownFor) && x.status !== 'demo' ? h('p', null, h('strong', null, t('known_for') + ': '), L(x.knownFor)) : null,
        x.website && cfg.safeUrl(x.website) ? h('p', null, h('a', { href: x.website, target: '_blank', rel: 'noopener noreferrer' }, t('official_site'))) : null,
        x.status === 'reference' && cfg.safeUrl(x.source) ? h('p', { class: 'muted' }, h('a', { href: x.source, target: '_blank', rel: 'noopener noreferrer' }, t('info_source'))) : null,
        h('p', null, [placeText(c, x), x.address].filter(Boolean).join(' · ')), h('p', null, mapLine(x.mapLink)),
        h('h2', null, t('temple_rules')), h('p', { class: 'pre' }, L(x.rules)),
        x.closedDays.length ? h('p', null, t('closed_on') + ': ' + x.closedDays.map(function (d) { return option(c, 'weekdays', d); }).join(', ')) : null),
      x.status === 'reference' ? ui.note(t('sevas_reference_note')) : null,
      ui.section(t('sevas_h'), null, sevas.length ? h('div', { class: 'table-wrap card' }, h('table', null,
        h('thead', null, h('tr', null, ['service_col', 'seva_charge', 'lead_col', ''].map(function (k) { return h('th', { scope: 'col' }, k ? t(k) : h('span', { class: 'sr' }, t('book_here'))); }))),
        h('tbody', null, sevas.map(function (s) {
          return h('tr', null, h('td', null, AS.serviceName(s.service)), h('td', null, price(s.charge), s.charge > 0 && x.status === 'demo' ? h('div', null, ui.chip(t('sample_rate'), 'warn')) : null), h('td', null, s.leadDays > 0 ? t('days_value', { n: s.leadDays }) : t('tax_unknown')),
            h('td', null, h('button', { type: 'button', class: 'btn small', onclick: function () { AS.wizard.start({ service: s.service, mode: 'temple', temple: x.id }); location.hash = '#/book'; } }, t('book_here'))));
        })))) : ui.empty(t('no_sevas'))),
      ui.note(t('temple_confirm_note')),
      h('p', null, h('a', { href: '#/temples' }, t('back') + ': ' + t('nav_temple'))));
  };

  ui.templePanel = function (c, answers) {
    var check = venue.templeCheck(c, answers);
    if (!check) return null;
    var x = check.temple;
    return h('div', { class: 'card pad role' }, h('h3', null, L(x.name)), h('div', { class: 'chips' }, badge(x, 'temple'), x.permission ? ui.chip(t('needs_permission'), 'plain') : null),
      h('p', { class: 'muted' }, placeText(c, x)), h('p', { class: 'pre' }, L(x.rules)),
      check.seva ? h('p', null, t('seva_charge') + ': ' + price(check.seva.charge) + (check.seva.charge > 0 && x.status === 'demo' ? ' (' + t('sample_rate') + ')' : '') + ' · ' + t('lead_col') + ': ' + (check.seva.leadDays > 0 ? t('days_value', { n: check.seva.leadDays }) : t('tax_unknown'))) : null,
      x.closedDays.length ? h('p', null, t('closed_on') + ': ' + x.closedDays.map(function (d) { return option(c, 'weekdays', d); }).join(', ')) : null,
      check.closed.length ? h('p', { class: 'warnings-line' }, t('temple_closed_dates', { dates: check.closed.slice(0, 5).map(dateText).join(', ') })) : null,
      check.tooSoon ? h('p', { class: 'warnings-line' }, t('temple_earliest', { date: dateText(check.earliest) })) : null,
      h('p', null, h('a', { href: '#/temple/' + x.id }, t('temple_details'))));
  };

  /* ---------- hotels ---------- */
  function hotelCard(c, hotel, room, extra) {
    var plans = Object.keys(room.plans).map(function (p) { return option(c, 'meal_plans', p) + (room.plans[p] > 0 ? ' (+' + money(room.plans[p]) + ' ' + t('per_person_night') + ')' : ''); }).join('; ');
    return h('article', { class: 'card pad hotel' + (extra && extra.chosen ? ' picked' : '') },
      h('div', { class: 'hotel-head' }, icon('hotel', 'big'), h('div', null, h('h3', null, L(hotel.name)), h('p', { class: 'muted' }, t('stars_value', { n: hotel.stars }) + ' · ' + option(c, 'room_categories', room.category) + ' · ' + placeText(c, hotel)))),
      h('div', { class: 'chips' }, badge(hotel, 'supplier'), extra ? extra.chips : null),
      facts([
        line(t('tariff_night'), price(extra ? extra.tariff : room.tariff)), line(t('guest_capacity'), t('capacity_value', { n: room.capacity, extra: room.extraAllowed })),
        room.extraAllowed ? line(t('extra_person_charge'), price(room.extraCharge)) : null, line(t('check_times'), hotel.checkIn + ' / ' + hotel.checkOut),
        line(t('tax_label'), hotel.taxPercent > 0 ? hotel.taxPercent + '%' : t('tax_unknown'))
      ]),
      h('p', null, [hotel.address, ''].filter(Boolean).join(''), hotel.address ? ' · ' : '', mapLine(hotel.mapLink)),
      h('p', null, h('strong', null, t('facilities') + ': '), L(hotel.facilities)),
      h('p', null, h('strong', null, t('meals_label') + ': '), plans),
      h('p', null, h('strong', null, t('cancel_policy') + ': '), L(hotel.policy)),
      h('p', { class: 'muted' }, L(hotel.otherCharges)),
      extra ? extra.body : null);
  }
  function costBox(cost) {
    if (!cost.ok) return h('p', { class: 'muted' }, t(cost.error));
    if (cost.quote) return h('p', { class: 'muted' }, t('price_quote'));
    return h('div', { class: 'estimate' }, facts([
      line(t('nights_label'), String(cost.nights)), line(t('room_charge'), money(cost.roomCharge)), cost.extraPersons ? line(t('extra_charge'), money(cost.extraCharge)) : null,
      cost.mealCharge ? line(t('meal_charge'), money(cost.mealCharge)) : null, cost.taxKnown ? line(t('tax_label'), money(cost.tax)) : null,
      line(t(cost.taxKnown ? 'estimate_total' : 'estimate_before_tax'), money(cost.total))
    ]));
  }
  ui.stayPanel = function (c, answers, change, problem) {
    var s = venue.hotels(c, answers);
    var cards = s.rows.map(function (row) {
      var chosen = answers.hotel_choice === row.key;
      var usable = row.fits && row.planOffered && row.avail.state !== 'short';
      return hotelCard(c, row.hotel, row.room, {
        chosen: chosen, tariff: row.tariff,
        chips: [availChip(row.avail, s.rooms), row.matches ? null : ui.chip(t('not_preference'), 'plain'), row.overBudget ? ui.chip(t('over_budget'), 'warn') : null,
          row.fits ? null : ui.chip(t('stay_over_capacity'), 'warn'), row.planOffered ? null : ui.chip(t('stay_no_plan'), 'warn')],
        body: [costBox(row.cost), h('button', { type: 'button', class: 'btn small ' + (chosen ? '' : 'outline'), 'aria-pressed': String(chosen), disabled: !chosen && !usable, 'data-focus': 'hotel-' + row.key,
          onclick: function () { if (chosen) delete answers.hotel_choice; else answers.hotel_choice = row.key; change(); } }, chosen ? t('selected_word') : t('prefer_this'))]
      });
    });
    return h('div', { class: 'stay' }, h('h3', null, t('hotels_h')), h('p', { class: 'note bad' }, t('sample_rates_note')),
      problem ? h('div', { class: 'q' }, h('p', { class: 'error', role: 'alert' }, t(problem))) : null,
      !s.city ? ui.empty(t('no_city_hotels')) : cards.length ? cards : ui.empty(t('no_hotels')),
      h('p', { class: 'muted' }, t('hotel_status_note')));
  };

  /* ---------- food ---------- */
  ui.foodPanel = function (c, answers, change) {
    var f = venue.food(c, answers);
    if (!f) return null;
    if (!f.rows.length) return ui.empty(t('choose_meals'));
    function numberBox(row, key) {
      var id = 'meal-' + row.meal + '-' + key;
      var el = h('input', { type: 'text', inputmode: 'numeric', id: id, 'data-focus': id, maxlength: '5', 'aria-label': option(c, 'meals', row.meal) + ' ' + t(key === 'persons' ? 'persons_col' : 'days_col') });
      el.value = row[key];
      el.addEventListener('change', function () {
        var all = answers.food_meals || (answers.food_meals = {});
        var mine = all[row.meal] || (all[row.meal] = {});
        if (/^\d+$/.test(el.value.trim())) mine[key] = Number(el.value); else delete mine[key];
        change();
      });
      return el;
    }
    return h('div', { class: 'food' }, h('h3', null, t('food_h')), h('p', { class: 'note bad' }, t('sample_rates_note')),
      f.pack ? h('p', null, h('strong', null, L(f.pack.name)), ' ', badge(f.pack, 'supplier'), h('span', { class: 'muted' }, ' · ' + L(f.pack.menu))) : h('p', { class: 'warnings-line' }, t('no_food_package')),
      h('div', { class: 'table-wrap card' }, h('table', { class: 'meals' },
        h('thead', null, h('tr', null, ['meal_col', 'persons_col', 'days_col', 'rate_meal', 'amount_col'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
        h('tbody', null, f.rows.map(function (row) {
          return h('tr', null, h('td', null, option(c, 'meals', row.meal), row.inPlan ? h('div', { class: 'muted' }, t('in_hotel_plan', { n: row.inPlan })) : null),
            h('td', null, numberBox(row, 'persons')), h('td', null, numberBox(row, 'days')), h('td', null, price(row.rate)),
            h('td', null, row.quote ? t('price_quote') : money(row.amount)));
        })))),
      h('p', null, h('strong', null, t(f.quote ? 'partial_estimate' : 'estimate_before_tax') + ': ' + money(f.total))));
  };

  /* ---------- vehicles ---------- */
  function fareBox(fare) {
    if (!fare) return h('p', { class: 'muted' }, t('travel_need_dates'));
    if (fare.quote) return h('p', { class: 'muted' }, t('price_quote'));
    return h('div', { class: 'estimate' }, facts([
      line(t('fare_base'), money(fare.base)), fare.distance ? line(t('fare_distance', { n: fare.extraKm }), money(fare.distance)) : null, fare.driver ? line(t('fare_driver'), money(fare.driver)) : null,
      fare.night ? line(t('fare_night'), money(fare.night)) : null, fare.waiting ? line(t('fare_waiting'), money(fare.waiting)) : null, fare.stops ? line(t('fare_stops'), money(fare.stops)) : null,
      line(t('fare_toll'), t('at_actuals')), line(t('estimate_before_tax'), money(fare.total))
    ]), fare.distanceGiven ? null : h('p', { class: 'muted' }, t('no_distance')));
  }
  ui.travelPanel = function (c, answers, change, problem) {
    var v = venue.vehicles(c, answers);
    return h('div', { class: 'travel' }, h('h3', null, t('vehicles_h')), h('p', { class: 'note bad' }, t('sample_rates_note')),
      problem ? h('div', { class: 'q' }, h('p', { class: 'error', role: 'alert' }, t(problem))) : null,
      v.rows.length ? v.rows.map(function (row) {
        var x = row.vehicle, id = 'veh-count-' + x.id;
        var count = null;
        if (row.chosen) {
          count = h('input', { type: 'text', inputmode: 'numeric', id: id, 'data-focus': id, maxlength: '3' });
          count.value = row.count;
          count.addEventListener('change', function () { if (/^[1-9]\d{0,2}$/.test(count.value.trim())) answers.vehicle_choice = { id: x.id, count: Number(count.value) }; change(); });
        }
        return h('article', { class: 'card pad vehicle' + (row.chosen ? ' picked' : '') },
          h('div', { class: 'hotel-head' }, icon('car', 'big'), h('div', null, h('h3', null, L(x.name)), h('p', { class: 'muted' }, option(c, 'vehicle_types', x.type) + ' · ' + t('seats_value', { n: x.passengers, bags: x.luggage })))),
          h('div', { class: 'chips' }, badge(x, 'supplier'), availChip(row.avail, row.count), ui.chip(t('vehicles_needed', { n: row.suggested }), 'plain'), row.holds ? null : ui.chip(t('too_small'), 'warn')),
          row.chosen ? h('div', { class: 'q count' }, h('label', { for: id }, t('vehicle_count')), count) : null,
          fareBox(row.fare),
          h('button', { type: 'button', class: 'btn small ' + (row.chosen ? '' : 'outline'), 'aria-pressed': String(row.chosen), disabled: !row.chosen && row.avail.state === 'short', 'data-focus': 'vehicle-' + x.id,
            onclick: function () { if (row.chosen) delete answers.vehicle_choice; else answers.vehicle_choice = { id: x.id, count: row.suggested }; change(); } }, row.chosen ? t('selected_word') : t('prefer_this')));
      }) : ui.empty(t('no_vehicles')),
      h('p', { class: 'muted' }, t('travel_status_note')));
  };

  /* ---------- review ---------- */
  ui.venueSummary = function (c, answers) {
    var visible = cfg.evaluate(c, answers).visible;
    function a(id) { return visible[id] ? answers[id] : undefined; }
    var blocks = [];
    function block(title, status, lines) {
      blocks.push(h('div', { class: 'card pad review' }, h('div', { class: 'section-head' }, h('h3', null, title), ui.chip(t(status), status === 'state_self' ? 'plain' : 'warn')), h('ul', null, lines.filter(Boolean).map(function (x) { return h('li', null, x); }))));
    }
    var temple = venue.templeCheck(c, answers);
    if (temple) block(L(temple.temple.name), 'state_not_requested', [temple.seva ? t('seva_charge') + ': ' + price(temple.seva.charge) : null]);
    if (a('stay_need') === 'self') block(t('stay_hotel'), 'state_self', [a('self_hotel_name')]);
    if (a('stay_need') === 'app') {
      var row = venue.hotelChoice(c, answers);
      block(t('stay_hotel'), 'state_not_requested', row ? [L(row.hotel.name) + ' · ' + option(c, 'room_categories', row.room.category),
        row.cost.ok && !row.cost.quote ? t(row.cost.taxKnown ? 'estimate_total' : 'estimate_before_tax') + ': ' + money(row.cost.total) : t('price_quote'),
        row.avail.state === 'enough' ? t('inv_enough', { n: row.avail.free }) : t('avail_request')] : [t('hotel_to_find')]);
    }
    if (a('food_need') && a('food_need') !== 'self') {
      var f = venue.food(c, answers);
      block(t('stay_food'), 'state_not_requested', [option(c, 'food_options', a('food_need')), f ? t(f.quote ? 'partial_estimate' : 'estimate_before_tax') + ': ' + money(f.total) : null]);
    }
    if (a('food_need') === 'self') block(t('stay_food'), 'state_self', []);
    if (a('travel_need') === 'self') block(t('stay_travel'), 'state_self', []);
    if (a('travel_need') === 'app') {
      var v = venue.vehicleChoice(c, answers);
      block(t('stay_travel'), 'state_not_requested', v ? [v.count + ' × ' + L(v.vehicle.name), v.fare && !v.fare.quote ? t('estimate_before_tax') + ': ' + money(v.fare.total) + ' (' + t('fare_toll') + ': ' + t('at_actuals') + ')' : t('price_quote')] : [t('vehicle_to_find')]);
    }
    if (a('intercity_need') === 'yes') block(t('intercity_h'), 'state_not_requested', [option(c, 'intercity_modes', a('intercity_mode')) + ': ' + (a('intercity_from') || '') + ' → ' + (a('intercity_to') || ''), t('fare_by_quote')]);
    return blocks.length ? h('div', null, blocks) : null;
  };

  /* ---------- Travel and Stay page ---------- */
  AS.pages['travel-stay'] = function () {
    if (!AS.on('stay')) return ui.page(t('nav_travel'), null, ui.empty(t('switched_off')));
    var c = cfg.active();
    var hotels = c.hotels.filter(function (x) { return cfg.usable(x, 'listed') && x.rooms.some(function (r) { return r.active; }); });
    var foods = c.foodPackages.filter(function (x) { return cfg.usable(x, 'listed'); });
    var vehicles = c.vehicles.filter(function (x) { return cfg.usable(x, 'listed'); });
    return ui.page(t('nav_travel'), t('stay_text'), h('p', { class: 'note bad' }, t('sample_rates_note')),
      ui.section(t('hotels_h'), null, hotels.length ? ui.grid(hotels.map(function (x) {
        var room = x.rooms.filter(function (r) { return r.active; }).sort(function (p, q) { return p.tariff - q.tariff; })[0];
        return hotelCard(c, x, room, null);
      }), 'wide') : ui.empty(t('no_hotels'))),
      ui.section(t('food_h'), null, h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, t('name')), venue.MEALS.map(function (m) { return h('th', { scope: 'col' }, option(c, 'meals', m)); }))),
        h('tbody', null, foods.map(function (p) { return h('tr', null, h('td', null, L(p.name), ' ', badge(p, 'supplier')), venue.MEALS.map(function (m) { return h('td', null, price(p.rates[m])); })); }))))),
      ui.section(t('vehicles_h'), null, h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['name', 'capacity_col', 'fare_base'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
        h('tbody', null, vehicles.map(function (v) { return h('tr', null, h('td', null, L(v.name), ' ', badge(v, 'supplier')), h('td', null, t('seats_value', { n: v.passengers, bags: v.luggage })), h('td', null, price(v.base))); }))))),
      ui.note(t('hotel_status_note')),
      h('p', null, h('a', { class: 'btn', href: '#/book' }, t('nav_book')), ' ', ui.wikiLink('stay-food-travel')));
  };

  /* ---------- partner: rooms, vehicles and temple closing dates (demo) ---------- */
  var held = { what: '' };
  AS.partnerViews.inventory = function () {
    var c = cfg.active();
    var choices = [];
    c.hotels.forEach(function (x) { x.rooms.forEach(function (r) { choices.push(['rooms:' + x.id + '/' + r.id, L(x.name) + ' · ' + option(c, 'room_categories', r.category)]); }); });
    c.vehicles.forEach(function (v) { choices.push(['vehicles:' + v.id, L(v.name)]); });
    c.temples.forEach(function (x) { choices.push(['temples:' + x.id, L(x.name)]); });
    if (!choices.some(function (o) { return o[0] === held.what; })) held.what = choices[0] ? choices[0][0] : '';
    var el = h('select', { id: 'held', 'data-focus': 'held' }, choices.map(function (o) { return h('option', { value: o[0], selected: o[0] === held.what }, o[1]); }));
    el.addEventListener('change', function () { held.what = el.value; AS.render(true); });
    var kind = held.what.split(':')[0], key = held.what.slice(kind.length + 1);
    var data = venue.inventory.get(), days = [], day = cfg.today();
    for (var i = 0; i < 21; i++) { days.push(day); day = venue.addDays(day, 1); }
    var rows = days.map(function (d) {
      var cell;
      if (kind === 'temples') {
        var closed = (data.temples[key] || []).indexOf(d) >= 0;
        cell = h('button', { type: 'button', class: 'btn small ' + (closed ? '' : 'outline'), 'aria-pressed': String(closed), 'data-focus': 'close-' + d, onclick: function () { venue.inventory.toggleClosed(key, d); AS.render(true); } }, t(closed ? 'closed_word' : 'not_marked'));
      } else {
        var value = data[kind][key] && data[kind][key][d] !== undefined ? data[kind][key][d] : '';
        cell = h('input', { type: 'text', inputmode: 'numeric', maxlength: '4', class: 'count-input', 'data-focus': 'inv-' + d, 'aria-label': t('free_count') + ' ' + dateText(d), placeholder: '—' });
        cell.value = value;
        cell.addEventListener('change', (function (input, date) {
          return function () {
            var v = input.value.trim();
            if (v === '') venue.inventory.setCount(kind, key, date, null); else if (/^\d{1,4}$/.test(v)) venue.inventory.setCount(kind, key, date, Number(v));
            AS.render(true);
          };
        })(cell, d));
      }
      return h('tr', null, h('td', null, dateText(d)), h('td', null, cell));
    });
    return [ui.note(t('inventory_demo')), h('div', { class: 'q' }, h('label', { for: 'held' }, t('choose_record')), el),
      h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, t('date')), h('th', { scope: 'col' }, t(kind === 'temples' ? 'temple_closing' : 'free_count')))), h('tbody', null, rows)))];
  };
})();

;
/* ===== content-pages.js ===== */
/* Ritual programme, festivals, live darshan, live Pooja and click-to-play video.
   Nothing is loaded from YouTube until the person presses play. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg;

  /* ---------- programme: activities and their times ---------- */
  function clock(minutes) { var m = minutes % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  AS.duration = function (minutes) {
    var hours = Math.floor(minutes / 60), rest = minutes % 60;
    return hours ? (rest ? t('hm_value', { h: hours, m: rest }) : t('h_value', { h: hours })) : t('m_value', { m: rest });
  };
  /* rows in the order the admin set, grouped by day; end times only where a start time was entered */
  AS.programme = function (c, service, tier) {
    if (!service) return null;
    /* a Premium programme that has not been set yet falls back to the Basic one, and says so */
    var own = tier === 'premium' && service.premium && service.premium.schedule.length ? service.premium : null;
    var schedule = own ? own.schedule : service.schedule;
    if (!schedule || !schedule.length) return null;
    var days = [], total = 0;
    schedule.forEach(function (r) {
      var day = days.filter(function (d) { return d.day === r.day; })[0];
      if (!day) { day = { day: r.day, rows: [], minutes: 0 }; days.push(day); }
      var activity = cfg.byId(c.activities, r.activity);
      var from = r.start ? Number(r.start.slice(0, 2)) * 60 + Number(r.start.slice(3)) : null;
      day.rows.push({ activity: r.activity, name: activity ? activity.name : { en: r.activity }, minutes: r.minutes, start: r.start || '', end: from === null ? '' : clock(from + r.minutes), nextDay: from !== null && from + r.minutes > 1440 });
      day.minutes += r.minutes; total += r.minutes;
    });
    days.sort(function (a, b) { return a.day - b.day; });
    return { days: days, total: total, declared: (own ? own.totalMinutes : service.totalMinutes) || 0, sample: own ? !!own.sample : !!service.scheduleSample, premiumMissing: tier === 'premium' && !own };
  };
  ui.programme = function (c, serviceId, tier) {
    var p = AS.programme(c, cfg.byId(c.services, serviceId), tier);
    if (!p) return null;
    return h('div', { class: 'programme' },
      p.premiumMissing ? h('p', { class: 'note' }, t('premium_programme_later')) : null,
      p.sample ? h('p', { class: 'note bad' }, t('programme_sample')) : null,
      h('p', null, h('strong', null, t('total_duration') + ': ' + AS.duration(p.declared || p.total)),
        p.declared && p.declared !== p.total ? h('span', { class: 'muted' }, ' · ' + t('activities_add_up', { time: AS.duration(p.total) })) : null),
      p.days.map(function (day) {
        return h('div', null, p.days.length > 1 || day.day > 1 ? h('h4', null, t('day_word', { n: day.day }) + ' · ' + AS.duration(day.minutes)) : null,
          h('div', { class: 'table-wrap card' }, h('table', null,
            h('thead', null, h('tr', null, ['activity_col', 'time_col', 'duration_col'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
            h('tbody', null, day.rows.map(function (r) {
              return h('tr', null, h('td', null, L(r.name)), h('td', null, r.start ? r.start + ' – ' + r.end + (r.nextDay ? ' ' + t('next_day') : '') : '—'), h('td', null, AS.duration(r.minutes)));
            })))));
      }));
  };

  /* ---------- Basic and Premium side by side ---------- */
  ui.gradeName = function (c, id) { var o = cfg.byId(c.lists.grades.options, id); return o ? L(o.label) : id.toUpperCase(); };
  AS.packageFacts = function (c, serviceId, tier) {
    var s = cfg.byId(c.services, serviceId);
    if (!s) return null;
    var basic = AS.programme(c, s, 'basic'), mine = AS.programme(c, s, tier);
    var names = function (p) { var out = []; if (p) p.days.forEach(function (d) { d.rows.forEach(function (r) { if (out.indexOf(r.activity) < 0) out.push(r.activity); }); }); return out; };
    var base = names(basic);
    var samagri = AS.calc.samagri(c, { service: serviceId, samagri_tier: tier === 'premium' ? 'premium' : 'basic', samagri_arrangement: 'app' });
    return { tier: tier, programme: mine, minutes: mine ? mine.declared || mine.total : 0, activities: names(mine),
      extra: tier === 'premium' ? names(mine).filter(function (a) { return base.indexOf(a) < 0; }) : [], items: samagri.rows.length,
      grade: tier === 'premium' ? s.premium.minGrade : '', note: tier === 'premium' ? s.premium.note : null };
  };
  /* chosen and onChoose are given in the booking form; the service page only shows the comparison */
  ui.packages = function (c, serviceId, chosen, onChoose) {
    var s = cfg.byId(c.services, serviceId);
    if (!s) return null;
    var tiers = s.premium && s.premium.offered ? ['basic', 'premium'] : ['basic'];
    return h('div', null, h('div', { class: 'grid packages' }, tiers.map(function (tier) {
      var f = AS.packageFacts(c, serviceId, tier);
      var label = cfg.byId(c.lists.service_tiers.options, tier);
      return h('article', { class: 'card pad package ' + tier + (chosen === tier ? ' picked' : '') },
        h('h3', null, L(label.label)),
        h('ul', null,
          h('li', null, f.programme ? t('total_duration') + ': ' + AS.duration(f.minutes) : t('programme_to_set')),
          f.programme ? h('li', null, t('activities_count', { n: f.activities.length })) : null,
          f.extra.length ? h('li', null, t('extra_activities') + ': ' + f.extra.map(function (a) { var x = cfg.byId(c.activities, a); return x ? L(x.name) : a; }).join(', ')) : null,
          h('li', null, f.items ? t('samagri_items', { n: f.items }) : t('samagri_at_review')),
          h('li', null, f.grade ? t('lead_grade', { grade: ui.gradeName(c, f.grade) }) : t('lead_any'))),
        f.note && L(f.note) ? h('p', { class: 'muted' }, L(f.note)) : null,
        f.programme && f.programme.sample ? ui.chip(t('sample_timings'), 'warn') : null,
        onChoose ? h('p', null, h('button', { type: 'button', class: 'btn small ' + (chosen === tier ? '' : 'outline'), 'aria-pressed': String(chosen === tier), 'data-focus': 'tier-' + tier, onclick: function () { onChoose(tier); } },
          chosen === tier ? t('selected_word') : t('select_word'))) : null);
    })), h('p', { class: 'muted' }, t('package_note')));
  };

  /* ---------- video and links ---------- */
  /* the 11-character video id, only from real YouTube addresses */
  AS.youtubeId = function (url) {
    if (!cfg.safeUrl(url)) return '';
    var m = /^https:\/\/(?:(?:www|m)\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|live\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})(?:[?&#\/]|$)/.exec(url) ||
      /^https:\/\/youtu\.be\/([A-Za-z0-9_-]{11})(?:[?&#\/]|$)/.exec(url) || /^https:\/\/www\.youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]{11})(?:[?&#\/]|$)/.exec(url);
    return m ? m[1] : '';
  };
  function external(url, text, cls) { return h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', class: cls || null }, text); }
  /* the Android app has no internet permission, so it hands videos to YouTube or the browser */
  AS.canEmbed = function () { return !window.SetuAndroid; };
  ui.player = function (url, title) {
    var id = AS.youtubeId(url);
    if (!id) return h('p', null, external(url, t('open_link'), 'btn small'));
    var box = h('div', { class: 'player' });
    if (!AS.canEmbed()) {
      box.appendChild(h('p', null, external(url, '▶ ' + t('open_youtube'), 'btn')));
      return box;
    }
    box.appendChild(h('button', { type: 'button', class: 'play', 'data-video': id, onclick: function () {
      var frame = h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0', title: title, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true,
        referrerpolicy: 'strict-origin-when-cross-origin', sandbox: 'allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox' });
      box.replaceChild(frame, box.firstChild);
      frame.focus();
    } }, h('span', { class: 'play-icon', 'aria-hidden': 'true' }, '▶'), h('span', null, t('play_here')), h('small', null, t('play_privacy'))));
    box.appendChild(h('p', { class: 'under' }, external(url, t('open_youtube'))));
    return box;
  };
  function statusChip(m) {
    if (m.status === 'listed') return ui.chip(t('link_listed'), 'ok');
    return ui.chip(t(m.status === 'reference' ? 'link_reference' : 'link_demo'), 'warn');
  }
  function shown(kind) {
    return cfg.active().media.filter(function (m) { return m.kind === kind && m.active && (m.status === 'listed' || m.status === 'reference' || m.status === 'demo'); });
  }
  AS.shownMedia = shown;
  ui.mediaCard = function (m) {
    var when = m.starts ? new Date(m.starts) : null;
    return h('article', { class: 'card pad media' }, h('h3', null, L(m.name)),
      h('div', { class: 'chips' }, statusChip(m), m.place ? ui.chip(m.place, 'plain') : null),
      when && !isNaN(when) ? h('p', null, t('starts_at') + ': ' + when.toLocaleString(AS.locale(), { dateStyle: 'medium', timeStyle: 'short' })) : null,
      m.service && AS.find('services', m.service) ? h('p', { class: 'muted' }, AS.serviceName(m.service)) : null,
      m.note && L(m.note) ? h('p', { class: 'muted' }, L(m.note)) : null,
      ui.player(m.url, L(m.name)));
  };
  ui.sampleVideos = function () {
    var list = AS.on('video') ? shown('sample') : [];
    return list.length ? ui.section(t('watch_h'), null, ui.grid(list.map(ui.mediaCard), 'wide')) : null;
  };

  var region = 'india';
  AS.pages['live-darshan'] = function () {
    if (!AS.on('darshan')) return ui.page(t('nav_darshan'), null, ui.empty(t('switched_off')));
    var all = shown('darshan');
    var tabs = h('div', { class: 'segment', role: 'group', 'aria-label': t('region_label') }, ['india', 'abroad'].map(function (r) {
      return h('button', { type: 'button', 'aria-pressed': String(region === r), 'data-focus': 'region-' + r, onclick: function () { region = r; AS.render(true); } },
        t('region_' + r) + ' (' + all.filter(function (m) { return m.region === r; }).length + ')');
    }));
    var list = all.filter(function (m) { return m.region === region; });
    return ui.page(t('nav_darshan'), t('darshan_intro'), h('p', { class: 'note' }, t('darshan_note')), tabs,
      list.length ? ui.grid(list.map(ui.mediaCard), 'wide section') : ui.empty(t('no_links')),
      h('p', null, ui.wikiLink('live-and-festivals')));
  };
  AS.pages['live-pooja'] = function () {
    if (!AS.on('livepooja')) return ui.page(t('live_pooja_h'), null, ui.empty(t('switched_off')));
    var list = shown('pooja').slice().sort(function (a, b) { return String(a.starts || '9').localeCompare(String(b.starts || '9')); });
    return ui.page(t('live_pooja_h'), t('live_pooja_intro'), h('p', { class: 'note' }, t('private_link_note')),
      list.length ? ui.grid(list.map(ui.mediaCard), 'wide') : ui.empty(t('no_live_pooja')),
      ui.sampleVideos());
  };

  /* ---------- festivals ---------- */
  var year = '';
  function dateOf(iso) { return new Date(iso + 'T00:00:00'); }
  function format(iso, options) { try { return dateOf(iso).toLocaleDateString(AS.locale(), options); } catch (e) { return iso; } }
  AS.festivals = function () { return cfg.active().festivals.filter(function (f) { return f.active; }).slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1; }); };
  AS.upcoming = function (today, n) { return AS.festivals().filter(function (f) { return f.date >= today; }).slice(0, n); };
  ui.festivalCard = function (f) {
    var services = f.services.filter(function (x) { return AS.find('services', x); });
    return h('article', { class: 'card pad festival' + (f.date < cfg.today() ? ' past' : '') },
      h('div', { class: 'date-box' }, h('b', null, format(f.date, { day: 'numeric' })), h('span', null, format(f.date, { month: 'short' })), h('small', null, f.date.slice(0, 4))),
      h('div', null, h('h3', null, L(f.name)), h('p', { class: 'muted' }, format(f.date, { weekday: 'long' }) + (f.note && L(f.note) ? ' · ' + L(f.note) : '')),
        h('div', { class: 'chips' }, f.status === 'confirmed' ? ui.chip(t('date_confirmed'), 'ok') : ui.chip(t('date_check'), 'warn')),
        services.length ? h('p', { class: 'plan-links' }, t('plan_for') + ': ', services.map(function (x, i) { return [i ? ', ' : '', h('a', { href: '#/service/' + x }, AS.serviceName(x))]; })) : null));
  };
  AS.pages.festivals = function () {
    if (!AS.on('festival')) return ui.page(t('nav_festivals'), null, ui.empty(t('switched_off')));
    var all = AS.festivals();
    var years = [];
    all.forEach(function (f) { if (years.indexOf(f.date.slice(0, 4)) < 0) years.push(f.date.slice(0, 4)); });
    if (years.indexOf(year) < 0) {
      var next = AS.upcoming(cfg.today(), 1)[0];
      /* start with the year that has the most festivals still ahead */
      var ahead = years.map(function (y) { return [y, all.filter(function (f) { return f.date.slice(0, 4) === y && f.date >= cfg.today(); }).length]; }).sort(function (a, b) { return b[1] - a[1]; })[0];
      year = ahead && ahead[1] ? ahead[0] : next ? next.date.slice(0, 4) : years[years.length - 1] || '';
    }
    var list = all.filter(function (f) { return f.date.slice(0, 4) === year; });
    var months = [];
    list.forEach(function (f) {
      var key = f.date.slice(0, 7);
      var month = months.filter(function (m) { return m.key === key; })[0];
      if (!month) { month = { key: key, items: [] }; months.push(month); }
      month.items.push(f);
    });
    return ui.page(t('nav_festivals'), t('festivals_intro'), h('p', { class: 'note' }, t('festivals_note')),
      years.length > 1 ? h('div', { class: 'segment', role: 'group', 'aria-label': t('year_label') }, years.map(function (y) {
        return h('button', { type: 'button', 'aria-pressed': String(y === year), 'data-focus': 'year-' + y, onclick: function () { year = y; AS.render(true); } }, y);
      })) : null,
      months.length ? months.map(function (m) { return ui.section(format(m.key + '-01', { month: 'long', year: 'numeric' }), null, ui.grid(m.items.map(ui.festivalCard), 'wide')); }) : ui.empty(t('no_festivals')),
      h('p', null, ui.wikiLink('live-and-festivals')));
  };
})();

;
/* ===== vidhi-pages.js ===== */
/* The Pujan Vidhi library, grouped by life stage, and one page for each sanskaar. Every page says it is a draft. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui;
  var picked = '';

  function service(id) { return AS.data.services.filter(function (s) { return s.id === id; })[0] || null; }
  /* only sanskaars the admin has left switched on, in life order */
  function offered() {
    var out = [];
    AS.vidhiStages.forEach(function (g) { g.services.forEach(function (id) { if (service(id) && AS.vidhiFor(id)) out.push(id); }); });
    return out;
  }
  function draftNote() { return h('div', { class: 'note bad vidhi-draft', role: 'note' }, h('strong', null, t('vidhi_draft')), h('p', null, t('vidhi_draft_text'))); }

  function library() {
    var all = offered();
    var groups = AS.vidhiStages.filter(function (g) { return g.services.some(function (id) { return all.indexOf(id) >= 0; }); });
    if (picked && !groups.some(function (g) { return g.id === picked; })) picked = '';
    var filter = h('div', { class: 'segment', role: 'group', 'aria-label': t('vidhi_stage_filter') }, [''].concat(groups.map(function (g) { return g.id; })).map(function (id) {
      return h('button', { type: 'button', 'aria-pressed': String(picked === id), 'data-focus': 'stage-' + (id || 'all'), onclick: function () { picked = id; AS.render(true); } }, t(id ? 'vs_' + id : 'vidhi_all'));
    }));
    return ui.page(t('vidhi_title'), t('vidhi_intro'), draftNote(), filter,
      all.length ? groups.filter(function (g) { return !picked || g.id === picked; }).map(function (g) {
        return ui.section(t('vs_' + g.id), null, ui.grid(g.services.filter(function (id) { return all.indexOf(id) >= 0; }).map(function (id) {
          var vidhi = AS.vidhiFor(id);
          return h('a', { class: 'card pad vidhi-card', href: '#/vidhi/' + id }, h('strong', null, AS.serviceName(id)), h('span', { class: 'muted' }, L(service(id).about)),
            h('span', { class: 'chips' }, ui.chip(t('vidhi_steps_count', { n: vidhi.steps.length }), 'plain'), ui.chip(t('vidhi_awaiting'), 'warn')));
        }), 'wide'));
      }) : ui.empty(t('switched_off')));
  }

  function materials(vidhi) {
    var seen = {}, out = [];
    vidhi.steps.forEach(function (s) {
      var parts = L(s.samagri).split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      parts.forEach(function (p) { if (!Object.prototype.hasOwnProperty.call(seen, '$' + p.toLowerCase())) { seen['$' + p.toLowerCase()] = 1; out.push(p); } });
    });
    return out;
  }

  function page(id) {
    var vidhi = AS.vidhiFor(id), s = service(id);
    if (!vidhi || !s) return null;
    var all = offered(), at = all.indexOf(id);
    var stage = AS.vidhiStages.filter(function (g) { return g.services.indexOf(id) >= 0; })[0];
    /* the step wording exists in English and Hindi only; say so to other readers */
    var lang = AS.prefs.lang, other = lang !== 'en' && lang !== 'hi';
    function cell(label, content, cls) { return h('td', { 'data-label': label, class: cls || null }, content); }
    return ui.page(t('vidhi_page_title', { name: AS.serviceName(id) }), L(s.about),
      h('div', { class: 'chips' }, ui.chip(t('vs_' + stage.id), 'plain'), ui.chip(t('vidhi_awaiting'), 'warn')),
      draftNote(),
      vidhi.note ? h('p', { class: 'note vidhi-safety' }, L(vidhi.note)) : null,
      other ? h('p', { class: 'muted' }, t('vidhi_english_note')) : null,
      h('div', { class: 'card pad' }, h('table', { class: 'vidhi-table' },
        h('caption', null, t('vidhi_table_caption', { n: vidhi.steps.length })),
        h('thead', null, h('tr', null, ['vidhi_step', 'vidhi_activity', 'vidhi_about', 'vidhi_samagri'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
        h('tbody', null, vidhi.steps.map(function (step, i) {
          return h('tr', null, cell(t('vidhi_step'), String(i + 1), 'vidhi-no'),
            cell(t('vidhi_activity'), [h('strong', null, L(step.name)), lang !== 'hi' ? h('div', { class: 'muted', lang: 'hi' }, step.name.hi) : null, step.conditional ? h('div', null, ui.chip(t('vidhi_conditional'), 'plain')) : null]),
            cell(t('vidhi_about'), L(step.text)), cell(t('vidhi_samagri'), L(step.samagri)));
        })))),
      ui.section(t('vidhi_materials'), null, h('p', { class: 'muted' }, t('vidhi_materials_note')), h('ul', { class: 'vidhi-materials card pad' }, materials(vidhi).map(function (m) { return h('li', null, m); }))),
      h('p', { class: 'muted' }, t('vidhi_not_given')),
      h('div', { class: 'actions noprint' }, h('a', { class: 'btn', href: '#/book/' + id }, t('vidhi_book')), h('button', { type: 'button', class: 'btn outline', onclick: function () { window.print(); } }, t('print')),
        h('a', { class: 'btn outline', href: '#/vidhi' }, t('vidhi_all_pages'))),
      h('div', { class: 'vidhi-nav noprint' }, at > 0 ? h('a', { href: '#/vidhi/' + all[at - 1] }, '← ' + AS.serviceName(all[at - 1])) : h('span'),
        at < all.length - 1 ? h('a', { href: '#/vidhi/' + all[at + 1] }, AS.serviceName(all[at + 1]) + ' →') : h('span')));
  }

  AS.pages.vidhi = function (id) { return id ? page(id) : library(); };
  /* shown on a sanskaar's service page */
  ui.vidhiLink = function (serviceId) {
    return AS.vidhiFor(serviceId) ? h('p', null, h('a', { class: 'btn outline', href: '#/vidhi/' + serviceId }, t('vidhi_view')), ' ', ui.chip(t('vidhi_awaiting'), 'warn')) : null;
  };
})();

;
/* ===== finance-pages.js ===== */
/* The devotee's side of money: estimate, demo submission, quotation, payments, documents and cancellation. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, fin = AS.finance, orders = fin.orders;

  var money = AS.money = function (n) {
    try { return '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); } catch (e) { return '₹' + n; }
  };
  /* rupees are the billing currency; the dollar figure is for information, at the rate the admin entered */
  AS.rupee = money;
  AS.dollar = function (n, rate) { return 'US$' + (Number(n) / rate).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var both = AS.moneyBoth = function (n, fx) {
    var rate = (fx || cfg.published().policies.fx || {}).usdInr;
    return rate > 0 ? money(n) + ' (≈ ' + AS.dollar(n, rate) + ')' : money(n);
  };
  function fxNote(fx) {
    var x = fx || cfg.published().policies.fx;
    return x && x.usdInr > 0 ? h('p', { class: 'muted' }, t('fx_note', { rate: x.usdInr }) + (x.sample ? ' (' + t('sample_word') + ')' : x.date ? ' (' + dateText(x.date) + ')' : '')) : null;
  }
  function dateText(iso) { try { return new Date(String(iso).length > 10 ? iso : iso + 'T00:00:00').toLocaleDateString(AS.locale(), { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso; } }
  AS.dateText = dateText;
  function stateChip(state) { return ui.chip(t('line_' + state), state === 'fixed' ? 'ok' : state === 'quote' ? 'warn' : 'plain'); }
  function statusChip(s) { return ui.chip(t('o_' + s), s === 'refunded' || s === 'partially_confirmed' ? 'plain' : 'warn'); }
  ui.orderStatus = statusChip;
  function facts(rows) { return h('dl', { class: 'facts' }, rows.filter(Boolean).map(function (r) { return h('div', null, h('dt', null, r[0]), h('dd', null, r[1])); })); }

  /* the lines of an estimate or quotation, with what is added up below them */
  ui.priceTable = function (lines, totals, showState, fx) {
    var byKey = {};
    totals.rows.forEach(function (r) { byKey['$' + r.key] = r; });
    return h('div', null, h('div', { class: 'table-wrap card' }, h('table', { class: 'prices' },
      h('thead', null, h('tr', null, ['price_item', showState ? 'price_state' : null, 'amount_col'].filter(Boolean).map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
      h('tbody', null, lines.map(function (l) {
        return h('tr', { class: l.excluded ? 'excluded' : null },
          h('td', null, L(l.label), l.quantity > 1 && l.rate ? h('div', { class: 'muted' }, l.quantity + ' × ' + money(l.rate)) : null,
            l.excluded ? h('div', { class: 'muted' }, t('not_included') + ': ' + l.reason) : l.state === 'custom' && l.reason ? h('div', { class: 'muted' }, t('changed_because') + ': ' + l.reason) : null),
          showState ? h('td', null, l.excluded ? ui.chip(t('not_included'), 'plain') : stateChip(l.state)) : null,
          h('td', { class: 'num-cell' }, l.excluded ? '—' : l.amount === null ? t('price_quote') : money(l.amount)));
      })))),
      h('dl', { class: 'sums' },
        [[t('subtotal'), money(totals.subtotal)], totals.discount ? [t('discount'), '− ' + money(totals.discount)] : null,
          [t('tax_label'), totals.tax ? money(totals.tax) : totals.taxUnknown ? t('tax_unknown') : money(0)], totals.taxInside ? [t('tax_inside'), money(totals.taxInside)] : null,
          totals.roundOff ? [t('round_off'), money(totals.roundOff)] : null].filter(Boolean).map(function (r) { return h('div', null, h('dt', null, r[0]), h('dd', null, r[1])); }),
        h('div', { class: 'grand' }, h('dt', null, t(totals.unpriced ? 'partial_total' : totals.taxUnknown ? 'total_before_tax' : 'total_label')), h('dd', null, both(totals.total, fx)))),
      fxNote(fx),
      totals.unpriced ? h('p', { class: 'warnings-line' }, t('unpriced_note', { n: totals.unpriced })) : null,
      totals.taxUnknown ? h('p', { class: 'warnings-line' }, t('tax_unknown_note')) : null);
  };

  ui.estimate = function (c, answers) {
    if (!answers.service) return null;
    var lines = fin.lines(c, answers);
    if (!lines.length) return null;
    var totals = fin.totals(lines, c.policies, 0);
    return h('section', { class: 'card pad review estimate-box', 'aria-label': t('estimate_h') }, h('h3', null, t('estimate_h')), h('p', { class: 'note bad' }, t('estimate_demo')),
      ui.priceTable(lines, totals, true), h('p', { class: 'muted' }, t('estimate_note')));
  };

  var agreed = false;
  ui.submitBox = function (session, goTo, done) {
    var message = h('p', { class: 'error', role: 'alert' });
    var box = h('input', { type: 'checkbox', checked: agreed, 'data-focus': 'agree' });
    box.addEventListener('change', function () { agreed = box.checked; });
    return h('div', { class: 'card pad review submit-box' }, h('h3', null, t('submit_h')), h('p', { class: 'muted' }, t('submit_explain')),
      ui.bookAs(session),
      h('label', { class: 'tick' }, box, h('span', null, t('submit_agree'))), h('p', null, h('a', { href: '#/terms' }, t('read_terms'))), message,
      h('p', null, h('button', { type: 'button', class: 'btn', 'data-focus': 'submit-demo', onclick: function () {
        if (!agreed) { message.textContent = t('submit_need_agree'); return; }
        var result = orders.submit(session.answers);
        if (!result.ok && result.error === 'o_duplicate_booking' && window.confirm(t('confirm_duplicate', { booking: result.other }))) {
          var again = JSON.parse(JSON.stringify(session.answers));
          again.allow_duplicate = true;
          result = orders.submit(again);
        }
        if (!result.ok) {
          message.textContent = t(result.error) + (result.other ? ' (' + result.other + ')' : '');
          if (result.step) goTo(result.step);
          return;
        }
        agreed = false;
        done();
        location.hash = '#/order/' + result.order.no;
      } }, t('submit_demo'))));
  };

  ui.myOrders = function () {
    var list = orders.all();
    return ui.section(t('my_requests'), null, list.length ? ui.grid(list.map(function (o) {
      var m = fin.money(o);
      return h('a', { class: 'card pad booking', href: '#/order/' + o.no },
        h('div', { class: 'section-head' }, h('h3', null, AS.serviceName(o.service)), statusChip(o.status)),
        h('p', { class: 'muted' }, o.no + (o.date ? ' · ' + dateText(o.date) : '')),
        m.total ? h('p', null, t('payment') + ': ' + t('pm_' + m.state) + ' · ' + money(m.paid) + ' / ' + money(m.total)) : null);
    }), 'wide') : ui.empty(t('no_requests')));
  };

  ui.myPayments = function () {
    var rows = [];
    orders.all().forEach(function (o) {
      o.payments.forEach(function (p) { rows.push({ o: o, date: p.date, text: t('method_' + p.method) + ' · ' + p.reference, amount: p.amount, state: t('ps_' + p.state), receipt: p.receipt }); });
      if (o.refund && o.refund.state === 'paid') rows.push({ o: o, date: '', text: t('refund_word') + ' · ' + o.refund.reference, amount: -o.refund.amount, state: t('o_refunded'), receipt: '' });
    });
    return ui.page(t('q_payments'), null, ui.note(t('no_money_note')),
      rows.length ? h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['booking_no', 'date', 'how_paid', 'amount_col', 'status_col'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
        h('tbody', null, rows.map(function (r) {
          return h('tr', null, h('td', null, h('a', { href: '#/order/' + r.o.no }, r.o.no)), h('td', null, r.date ? dateText(r.date) : '—'), h('td', null, r.text),
            h('td', null, money(r.amount)), h('td', null, r.state, r.receipt ? h('div', null, h('a', { href: '#/document/' + r.o.no + '/' + r.receipt }, r.receipt)) : null));
        })))) : ui.empty(t('no_payments')));
  };

  var change = { text: '' }, cancel = { reason: '' };
  AS.pages.order = function (id) {
    var o = orders.get(id);
    if (!o) return null;
    var c = cfg.active(), quote = fin.current(o), m = fin.money(o), blocks = [];
    var msg = h('p', { class: 'error', role: 'alert' });
    function act(result) { if (result.ok) AS.render(true); else msg.textContent = t(result.error); }

    blocks.push(h('div', { class: 'card pad' }, h('div', { class: 'chips' }, statusChip(o.status), ui.chip(o.tier === 'premium' ? 'Premium' : 'Basic', 'plain'), ui.chip(t('demo'), 'warn')),
      facts([[t('booking_no'), o.no], o.date ? [t('date'), dateText(o.date)] : null, [t('payment'), t('pm_' + m.state)], o.bookedBy ? [t('bp_booked_by'), o.bookedBy.name + ' · ' + o.bookedBy.clientRef] : null]),
      fin.accepted(o) && ['cancelled', 'refund_pending', 'refunded'].indexOf(o.status) < 0 ? ui.agreementLine(o) : null,
      ui.reportLink ? ui.reportLink(o) : null,
      h('p', null, t('next_' + o.status))));

    if (!quote || (quote.status !== 'sent' && quote.status !== 'accepted')) {
      if (o.status === 'submitted' || o.status === 'under_review') {
        blocks.push(h('section', { class: 'card pad section' }, h('h2', null, t('estimate_at_submit')), ui.priceTable(o.lines, fin.totals(o.lines, c.policies, 0), true)));
      }
    } else {
      var expired = quote.status === 'sent' && cfg.today() > quote.validUntil;
      blocks.push(h('section', { class: 'card pad section' }, h('h2', null, t('quotation_h') + ' ' + quote.no + ' (v' + quote.version + ')'),
        h('p', { class: 'muted' }, t('quote_dates', { date: dateText(quote.date), until: dateText(quote.validUntil) })),
        ui.priceTable(quote.lines, quote.totals, false, quote.policies.fx),
        quote.discountReason ? h('p', { class: 'muted' }, t('discount') + ': ' + quote.discountReason) : null,
        cancellationText(quote),
        h('p', null, h('a', { href: '#/document/' + o.no + '/' + quote.no }, t('print_view'))),
        quote.status === 'sent' ? (expired ? h('p', { class: 'warnings-line' }, t('o_expired')) : h('div', null,
          h('h3', null, t('accept_h')), h('p', null, t('advance_line', { amount: money(fin.required(quote, 'partial')) })),
          h('div', { class: 'actions' },
            h('button', { type: 'button', class: 'btn', 'data-focus': 'accept-full', onclick: function () { act(orders.accept(o.no, quote.version, 'full')); } }, t('accept_full')),
            h('button', { type: 'button', class: 'btn outline', 'data-focus': 'accept-partial', onclick: function () { act(orders.accept(o.no, quote.version, 'partial')); } }, t('accept_partial'))))) : null));
    }

    if (['awaiting_approval', 'payment_pending'].indexOf(o.status) >= 0 && !m.paid && !m.waiting) {
      var changeBox = h('textarea', { id: 'change-text', rows: '2', maxlength: '500' });
      changeBox.value = change.text;
      changeBox.addEventListener('input', function () { change.text = changeBox.value; });
      blocks.push(h('details', { class: 'card faq section' }, h('summary', null, t('ask_change')), h('div', { class: 'q' }, h('label', { for: 'change-text' }, t('what_change')), changeBox),
        h('p', null, h('button', { type: 'button', class: 'btn outline small', onclick: function () { var r = orders.askChange(o.no, change.text); if (r.ok) change.text = ''; act(r); } }, t('send_request')))));
    }

    if (fin.accepted(o)) {
      blocks.push(h('section', { class: 'card pad section' }, h('h2', null, t('payments_h')),
        facts([[t('total_label'), both(m.total, fin.accepted(o).policies.fx)], [t(o.plan === 'partial' ? 'advance_needed' : 'full_needed'), both(m.required, fin.accepted(o).policies.fx)], [t('paid_approved'), money(m.paid)], m.waiting ? [t('waiting_approval'), money(m.waiting)] : null, [t('balance'), both(m.balance, fin.accepted(o).policies.fx)], m.refunded ? [t('refund_word'), money(m.refunded)] : null]),
        fin.PAYABLE.indexOf(o.status) >= 0 && m.balance > 0 ? ui.note(t('how_to_pay')) : null,
        o.status === 'partially_confirmed' ? h('p', { class: 'note bad' }, t('paid_not_confirmed')) : null,
        o.payments.length ? h('ul', { class: 'lines' }, o.payments.map(function (p) { return h('li', null, h('span', null, dateText(p.date) + ' · ' + t('method_' + p.method) + ' · ' + money(p.amount)), ui.chip(t('ps_' + p.state), p.state === 'approved' ? 'ok' : 'warn')); })) : null));
    }

    var operations = ui.orderOps(o, act);
    if (operations) blocks.push(operations);

    if (o.documents.length || (fin.accepted(o) && fin.PAYABLE.indexOf(o.status) >= 0)) {
      blocks.push(h('section', { class: 'card pad section' }, h('h2', null, t('documents_h')),
        h('ul', null, o.documents.map(function (d) { return h('li', null, h('a', { href: '#/document/' + o.no + '/' + d.id }, t('doc_type_' + d.type) + ' ' + d.id)); })),
        fin.accepted(o) && fin.PAYABLE.indexOf(o.status) >= 0 && !o.documents.some(function (d) { return d.type === 'invoice' && d.quote === fin.accepted(o).no; }) ?
          h('button', { type: 'button', class: 'btn outline small', 'data-focus': 'make-invoice', onclick: function () { act(orders.invoice(o.no)); } }, t('make_invoice')) : null));
    }

    var refunds = ui.refundBox(o);
    if (refunds) blocks.push(refunds);

    if (o.cancelled) {
      var k = o.cancelled.calculation;
      blocks.push(h('section', { class: 'card pad section' }, h('h2', null, t('cancellation_h')), h('p', null, t('reason_word') + ': ' + o.cancelled.reason),
        k.rows.length ? h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['price_item', 'paid_col', 'charge_col', 'refund_word'].map(function (key) { return h('th', { scope: 'col' }, t(key)); }))),
          h('tbody', null, k.rows.map(function (r) { return h('tr', null, h('td', null, t('cat_' + r.category)), h('td', null, money(r.paid)), h('td', null, money(r.charge)), h('td', null, money(r.refund))); })))) : null,
        o.refund ? h('p', null, h('strong', null, t('refund_due') + ': ' + money(o.refund.amount) + ' · ' + t('rf_' + o.refund.state))) : h('p', null, t('no_refund_due'))));
    } else if (['completed', 'cancelled', 'refund_pending', 'refunded'].indexOf(o.status) < 0) {
      var preview = fin.refundCalculation(o);
      var reasonBox = h('textarea', { id: 'cancel-reason', rows: '2', maxlength: '500' });
      reasonBox.value = cancel.reason;
      reasonBox.addEventListener('input', function () { cancel.reason = reasonBox.value; });
      blocks.push(h('details', { class: 'card faq section' }, h('summary', null, t('cancel_booking')),
        m.paid ? h('p', null, t('refund_preview', { amount: money(preview.amount) })) : h('p', null, t('nothing_paid')),
        h('div', { class: 'q' }, h('label', { for: 'cancel-reason' }, t('reason_word')), reasonBox),
        h('p', null, h('button', { type: 'button', class: 'btn outline small', 'data-focus': 'cancel-order', onclick: function () {
          if (!window.confirm(t('confirm_cancel'))) return;
          var r = orders.cancel(o.no, { reason: cancel.reason, by: 'customer' });
          if (r.ok) cancel.reason = '';
          act(r);
        } }, t('cancel_booking')))));
    }

    blocks.push(h('section', { class: 'section' }, h('h2', null, t('timeline_h')), h('ul', { class: 'lines' }, o.history.map(function (x) {
      return h('li', null, h('span', null, new Date(x.at).toLocaleString(AS.locale()) + ' · ' + t(x.action)), ui.chip(t('o_' + x.status), 'plain'));
    }))));
    return ui.page(AS.serviceName(o.service), null, ui.note(t('no_money_note')), msg, blocks,
      h('p', null, h('a', { href: '#/my' }, t('back') + ': ' + t('nav_my'))));
  };

  function cancellationText(quote) {
    var seen = {}, rows = [];
    quote.totals.rows.forEach(function (r) {
      if (seen[r.category]) return;
      seen[r.category] = true;
      var p = quote.policies.cancellation[r.category];
      if (!p) return;
      var text = p.nonRefundable ? t('non_refundable') : p.slabs.slice().sort(function (a, b) { return b.minDays - a.minDays; }).map(function (s) { return t('slab_text', { days: s.minDays, percent: s.refund }); }).join('; ');
      rows.push(h('li', null, t('cat_' + r.category) + ': ' + text));
    });
    return h('details', { class: 'card faq' }, h('summary', null, t('cancel_terms') + (quote.policies.sample ? ' (' + t('sample_word') + ')' : '')), h('ul', null, rows), h('p', { class: 'muted' }, t('supplier_failure_note')));
  }

  /* printable quotation, invoice, receipt or credit note */
  AS.pages.document = function (id, documentId) {
    var o = orders.get(id);
    if (!o) return null;
    var quote = o.quotes.filter(function (q) { return q.no === documentId; })[0];
    var doc = quote ? { id: quote.no, type: 'quotation', date: quote.date, quote: quote.no } : o.documents.filter(function (d) { return d.id === documentId; })[0];
    if (!doc) return null;
    quote = o.quotes.filter(function (q) { return q.no === doc.quote; })[0];
    var payment = doc.payment ? o.payments.filter(function (p) { return p.id === doc.payment; })[0] : null;
    var title = t('doc_type_' + doc.type) + ' ' + doc.id;
    var body;
    if (doc.type === 'completion') {
      body = ui.completionBody(o);
    } else if (doc.type === 'line_credit') {
      var back = (o.lineRefunds || []).filter(function (x) { return x.id === doc.refund; })[0], gone = AS.ops.line(o, back.key);
      body = facts([[t('refund_word'), money(back.amount)], [t('price_item'), gone ? ui.lineName(gone) : back.key], [t('reference'), back.reference], [t('approved_by'), back.approvedBy], [t('refund_paid_by'), back.paidBy]]);
    } else if (doc.type === 'receipt') {
      body = facts([[t('amount_col'), money(payment.amount)], [t('how_paid'), t('method_' + payment.method)], [t('reference'), payment.reference], [t('date'), dateText(payment.date)], [t('recorded_by'), payment.by], [t('approved_by'), payment.approvedBy]]);
    } else if (doc.type === 'credit_note') {
      body = facts([[t('refund_word'), money(o.refund.amount)], [t('reference'), o.refund.reference], [t('reason_word'), o.cancelled.reason], [t('approved_by'), o.refund.approvedBy], [t('refund_paid_by'), o.refund.paidBy]]);
    } else {
      body = h('div', null, ui.priceTable(quote.lines, quote.totals, false, quote.policies.fx),
        doc.type === 'quotation' ? h('p', null, t('quote_dates', { date: dateText(quote.date), until: dateText(quote.validUntil) })) : null,
        quote.totals.rows.some(function (r) { return r.tax || r.taxInside; }) ? h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['price_item', 'taxable_col', 'tax_label'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
          h('tbody', null, quote.totals.rows.map(function (r) { return h('tr', null, h('td', null, t('cat_' + r.category)), h('td', null, money(r.amount - r.discount)), h('td', null, money(r.tax || r.taxInside))); })))) : null);
    }
    var node = h('div', { class: 'wrap document' }, h('h1', null, AS.BRAND.name + ' · ' + title), ui.docBrand(),
      h('p', { class: 'note bad' }, t('not_tax_invoice')),
      h('ul', { class: 'meta' }, h('li', null, t('booking_no') + ': ' + o.no), h('li', null, t('service_col') + ': ' + AS.serviceName(o.service)), h('li', null, t('date') + ': ' + dateText(doc.date))),
      body,
      h('div', { class: 'actions noprint' }, h('button', { type: 'button', class: 'btn', onclick: function () { window.print(); } }, t('print')),
        h('a', { class: 'btn outline', href: '#/order/' + o.no }, t('back'))),
      ui.docCredit());
    return { title: title, node: node };
  };
})();

;
/* ===== ops-pages.js ===== */
/* Operations screens for devotees and partners: service status, progress, private live link, notices,
   completion report, feedback, support, and the partner's requests, ritual sheet and progress entry. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, ops = AS.ops, fin = AS.finance, orders = fin.orders;

  function when(iso) { try { return new Date(iso).toLocaleString(AS.locale(), { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; } }
  function option(c, list, id) { var o = cfg.byId(c.lists[list].options, id); return o ? L(o.label) : id; }
  function person(id) { var p = cfg.byId(cfg.published().professionals, id); return p ? L(p.name) : id; }
  ui.personName = person;
  ui.lineName = function (l) {
    if (l.type === 'priest') return option(cfg.published(), 'pro_roles', l.role) + ' × ' + l.count;
    if (l.type === 'other') return l.note || t('comp_other');
    if (l.type === 'intercity') return t('intercity_h');
    return t('svc_' + l.type);
  };
  function lineChip(l) { return ui.chip(t('ls2_' + l.status), l.status === 'confirmed' || l.status === 'delivered' ? 'ok' : l.status === 'self' || l.status === 'dropped' ? 'plain' : 'warn'); }
  ui.opsLineChip = lineChip;
  function facts(rows) { return h('dl', { class: 'facts' }, rows.filter(Boolean).map(function (r) { return h('div', null, h('dt', null, r[0]), h('dd', null, r[1])); })); }

  ui.progressBox = function (o) {
    if (!o.tracker) return null;
    var p = ops.progress(o);
    if (!(p.required > 0)) return null;
    var percent = Math.min(100, Math.floor(p.done * 100 / p.required));
    var c = cfg.published();
    return h('div', null, facts([[t('tr_required'), p.required.toLocaleString('en-IN')], [t('tr_done'), p.done.toLocaleString('en-IN')], [t('tr_remaining'), p.remaining.toLocaleString('en-IN')], [t('tr_days'), p.days + ' / ' + p.plannedDays]]),
      h('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(percent), 'aria-label': t('tr_done') }, h('span', { class: 'fill p' + (Math.floor(percent / 5) * 5) })),
      h('p', { class: 'muted' }, percent + '% · ' + t('tr_reported')),
      p.daily.length ? h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, t('date')), h('th', { scope: 'col' }, t('tr_count')))), h('tbody', null, p.daily.map(function (d) { return h('tr', null, h('td', null, AS.dateText(d.date)), h('td', null, d.count.toLocaleString('en-IN'))); })))) : null,
      o.tracker.rites.length ? h('ul', { class: 'lines' }, o.tracker.rites.map(function (r) { return h('li', null, h('span', null, option(c, 'completion_rites', r.rite) + (r.done ? ' · ' + AS.dateText(r.date) : '')), ui.chip(t(r.done ? 'tr_done_word' : 'tr_pending_word'), r.done ? 'ok' : 'plain')); })) : null,
      o.tracker.overrides.length ? h('p', { class: 'muted' }, t('override_line', { days: p.plannedDays, reason: o.tracker.overrides[o.tracker.overrides.length - 1].reason })) : null);
  };

  /* one rating for the service and one for each priest or Acharya who served */
  var feedback = {};
  function ratingBox(o, subject, act) {
    var title = subject === 'service' ? t('rate_service') : t('rate_person', { name: person(subject) });
    var mine = ops.reviewed(o.no, subject);
    if (mine) return h('div', { class: 'rating-box' }, h('h3', null, title), h('p', null, '★'.repeat(mine.rating) + ' ' + mine.text), ui.chip(t('rv_' + mine.state), 'plain'),
      mine.home ? h('div', null, h('p', { class: 'muted' }, t(mine.featured ? 'tm_on_home' : 'tm_allowed')),
        h('button', { type: 'button', class: 'btn outline small', 'data-focus': 'tm-withdraw', onclick: function () { act(ops.withdrawHome(mine.id)); } }, t('tm_withdraw'))) : null);
    var key = o.no + ':' + subject, id = 'rv-' + subject;
    var f = feedback[key] || (feedback[key] = { rating: '', text: '' });
    var rating = h('select', { id: id, 'data-focus': id }, [h('option', { value: '' }, t('choose'))].concat([5, 4, 3, 2, 1].map(function (n) { return h('option', { value: n, selected: f.rating === String(n) }, '★'.repeat(n) + ' ' + t('sat_' + n)); })));
    rating.addEventListener('change', function () { f.rating = rating.value; });
    var text = h('textarea', { id: id + '-text', rows: '2', maxlength: '600' });
    text.value = f.text; text.addEventListener('input', function () { f.text = text.value; });
    var homeBlock = null;
    if (subject === 'service') {
      var allow = h('input', { type: 'checkbox', id: 'tm-allow', 'data-focus': 'tm-allow', checked: !!f.homeConsent });
      allow.addEventListener('change', function () { f.homeConsent = allow.checked; });
      var shownAs = h('input', { type: 'text', id: 'tm-name', maxlength: '60', autocomplete: 'off', 'data-focus': 'tm-name' });
      shownAs.value = f.homeName || ''; shownAs.addEventListener('input', function () { f.homeName = shownAs.value; });
      homeBlock = h('div', null, h('label', { class: 'check' }, allow, h('span', null, t('tm_consent'))), h('div', { class: 'q' }, h('label', { for: 'tm-name' }, t('tm_show_as')), shownAs));
    }
    return h('div', { class: 'rating-box' }, h('h3', null, title),
      h('div', { class: 'q count' }, h('label', { for: id }, t('rating_word')), rating), h('div', { class: 'q' }, h('label', { for: id + '-text' }, t('your_words')), text),
      homeBlock,
      h('button', { type: 'button', class: 'btn small', 'data-focus': 'send-review-' + subject, onclick: function () {
        var r = ops.addReview(o.no, { subject: subject, rating: f.rating, text: f.text, homeConsent: !!f.homeConsent, homeName: f.homeName });
        if (r.ok) delete feedback[key];
        act(r);
      } }, t('send_feedback')));
  }

  /* the part of the devotee's booking page that follows acceptance */  ui.orderOps = function (o, act) {
    if (!o.services || !o.services.length) return null;
    var out = [], c = cfg.published();
    out.push(h('section', { class: 'card pad section' }, h('h2', null, t('services_status_h')),
      h('ul', { class: 'lines' }, o.services.map(function (l) {
        return h('li', { class: 'service-line' }, h('div', null, h('strong', null, ui.lineName(l)), h('span', { class: 'muted' }, ' · ' + t(l.status === 'self' ? 'by_yourself' : l.mandatory ? 'mandatory' : 'optional')),
          l.status === 'confirmed' || l.status === 'delivered' ? h('div', { class: 'muted' }, l.confirmation ? t('confirmed_by_line', { party: l.confirmation.party }) : '') : null,
          l.type === 'priest' && (l.status === 'confirmed' || l.status === 'delivered') ? h('div', null, l.people.filter(function (p) { return p.state === 'accepted'; }).map(function (p) { return person(p.id); }).join(', ')) : null,
          l.note && l.type !== 'other' ? h('div', { class: 'muted' }, t('agreed_change') + ': ' + l.note) : null,
          l.status === 'unavailable' ? h('p', { class: 'warnings-line' }, t('unavailable_line') + (l.alternative ? ' ' + t('offer_line') + ': ' + l.alternative : '')) : null,
          l.status === 'unavailable' && l.alternative ? h('div', { class: 'actions' },
            h('button', { type: 'button', class: 'btn small', 'data-focus': 'offer-yes-' + l.key, onclick: function () { act(ops.answerOffer(o.no, l.key, true)); } }, t('accept_offer')),
            h('button', { type: 'button', class: 'btn small outline', onclick: function () { act(ops.answerOffer(o.no, l.key, false)); } }, t('decline_offer'))) : null),
        lineChip(l));
      })),
      (o.lineRefunds || []).map(function (r) { var l = ops.line(o, r.key); return h('p', null, t('line_refund_line', { name: l ? ui.lineName(l) : r.key, amount: AS.money(r.amount) }) + ' · ' + t('rf_' + r.state)); }),
      h('p', null, ui.wikiLink('after-booking'))));
    var progress = ui.progressBox(o);
    if (progress && (o.status === 'in_progress' || o.status === 'completed')) out.push(h('section', { class: 'card pad section' }, h('h2', null, t('tracker_h')), progress));
    if (o.live && (o.status === 'confirmed' || o.status === 'in_progress')) {
      out.push(h('section', { class: 'card pad section' }, h('h2', null, t('my_live_h')), h('p', { class: 'note bad' }, t('live_private_note')),
        h('p', { class: 'muted' }, t(o.live.recording ? 'recording_yes' : 'recording_no')), ui.player(o.live.url, t('my_live_h'))));
    }
    if (o.status === 'completed') {
      out.push(h('section', { class: 'card pad section' }, h('h2', null, t('feedback_h')), h('p', { class: 'muted' }, t('feedback_hint')),
        ['service'].concat(ops.served(o)).map(function (subject) { return ratingBox(o, subject, act); })));
      out.push(h('p', null, h('a', { class: 'btn outline', href: '#/book/' + o.service }, t('book_again'))));
    }
    return out;
  };

  /* completion report: states what was performed and reported, and promises nothing */
  ui.completionBody = function (o) {
    var p = ops.progress(o), c = cfg.published();
    return h('div', null, facts([[t('service_col'), AS.serviceName(o.service)], [t('package_word'), o.tier === 'premium' ? 'Premium' : 'Basic'], o.dates && o.dates.length ? [t('dates_word'), AS.dateText(o.dates[0]) + (o.dates.length > 1 ? ' – ' + AS.dateText(o.dates[o.dates.length - 1]) : '')] : null,
      p.required ? [t('tr_done'), p.done.toLocaleString('en-IN') + ' / ' + p.required.toLocaleString('en-IN')] : null, p.required ? [t('tr_days'), String(p.days)] : null]),
      h('h2', null, t('services_status_h')), h('ul', null, o.services.filter(function (l) { return l.status === 'delivered'; }).map(function (l) {
        var people = l.type === 'priest' ? l.people.filter(function (x) { return x.state === 'accepted'; }).map(function (x) { return person(x.id); }).join(', ') : '';
        return h('li', null, ui.lineName(l) + (people ? ': ' + people : ''));
      })),
      o.tracker && o.tracker.rites.length ? [h('h2', null, t('completion_h')), h('ul', null, o.tracker.rites.map(function (r) { return h('li', null, option(c, 'completion_rites', r.rite) + ' · ' + AS.dateText(r.date)); }))] : null,
      h('p', { class: 'note' }, t('completion_notice')));
  };

  /* ---------- notices ---------- */
  ui.noticeList = function (list) {
    return list.length ? h('ul', { class: 'lines card pad' }, list.map(function (n) {
      return h('li', { class: n.read === false ? 'unread' : null }, h('span', null, ops.noticeText(n), n.at ? h('small', { class: 'muted' }, ' · ' + when(n.at)) : null),
        n.booking ? h('a', { href: '#/order/' + n.booking }, t('open_word')) : null);
    })) : ui.empty(t('no_notices'));
  };
  AS.pages.notices = function () {
    var reminders = ops.reminders(), list = ops.notices('customer');
    var unread = list.some(function (n) { return !n.read; });
    return ui.page(t('notices_h'), null, ui.note(t('notices_note')),
      reminders.length ? ui.section(t('reminders_h'), null, ui.noticeList(reminders)) : null,
      ui.section(t('messages_h'), null, ui.noticeList(list), unread ? h('p', null, h('button', { type: 'button', class: 'btn outline small', 'data-focus': 'mark-read', onclick: function () { ops.markRead('customer'); AS.render(true); } }, t('mark_read'))) : null));
  };
  ui.noticeLink = function () {
    var n = ops.notices('customer').filter(function (x) { return !x.read; }).length + ops.reminders().length;
    return h('p', null, h('a', { class: 'btn outline small', href: '#/notices' }, t('notices_h') + (n ? ' (' + n + ')' : '')));
  };

  /* ---------- support ---------- */
  var ticket = { topic: 'booking', booking: '', text: '', reply: {} };
  ui.supportForm = function () {
    var message = h('p', { role: 'status' });
    function pick(id, label, key, options) {
      var el = h('select', { id: id }, options.map(function (o) { return h('option', { value: o[0], selected: ticket[key] === o[0] }, o[1]); }));
      el.addEventListener('change', function () { ticket[key] = el.value; });
      return h('div', { class: 'q' }, h('label', { for: id }, label), el);
    }
    var text = h('textarea', { id: 'tk-text', rows: '3', maxlength: '800' });
    text.value = ticket.text; text.addEventListener('input', function () { ticket.text = text.value; });
    return h('div', null, h('div', { class: 'card pad wizard' }, h('h2', null, t('ask_support')), h('p', { class: 'note bad' }, t('support_demo')),
      pick('tk-topic', t('topic_word'), 'topic', ['booking', 'payment', 'service', 'dispute', 'other'].map(function (x) { return [x, t('topic_' + x)]; })),
      pick('tk-booking', t('booking_no'), 'booking', [['', '—']].concat(orders.all().map(function (o) { return [o.no, o.no]; }))),
      h('div', { class: 'q' }, h('label', { for: 'tk-text' }, t('your_words')), text),
      h('button', { type: 'button', class: 'btn', 'data-focus': 'send-ticket', onclick: function () { var r = ops.addTicket(ticket); if (r.ok) { ticket.text = ''; AS.render(true); } else message.textContent = t(r.error); } }, t('send_request')), message),
      ops.tickets().length ? ui.section(t('my_tickets'), null, ops.tickets().map(function (k) {
        var box = h('input', { type: 'text', maxlength: '800', 'aria-label': t('reply_word') + ' ' + k.id });
        var due = AS.legal.deadlines(k);
        return h('div', { class: 'card pad ticket' }, h('h3', null, k.id + ' · ' + t('topic_' + k.topic) + (k.booking ? ' · ' + k.booking : '')), ui.chip(t('tk_' + k.state), 'plain'),
          k.topic === 'dispute' ? h('p', { class: 'muted' }, t('deadline_line', { ack: when(due.ackBy), resolve: when(due.resolveBy) })) : null,
          h('ul', { class: 'lines' }, k.messages.map(function (m) { return h('li', null, h('span', null, t(m.from === 'staff' ? 'from_team' : 'from_you') + ': ' + m.text)); })),
          k.state !== 'closed' ? h('div', { class: 'reply' }, box, h('button', { type: 'button', class: 'btn small outline', onclick: function () { var r = ops.reply(k.id, { from: 'customer', text: box.value }); if (r.ok) AS.render(true); else message.textContent = t(r.error); } }, t('reply_word'))) : null);
      })) : null);
  };
  /* opens a chat with the published business number; the visitor presses Send themselves */
  AS.whatsappLink = function () {
    var x = cfg.active().contact;
    if (!x.show || !AS.waValid(x.whatsapp)) return '';
    return 'https://wa.me/' + x.whatsapp + '?text=' + encodeURIComponent(L(x.message));
  };
  ui.whatsapp = function (cls, label) {
    var url = AS.whatsappLink();
    return url ? h('a', { class: cls, href: url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': t('wa_button') }, label || t('wa_button')) : null;
  };
  ui.testimonials = function () {
    var list = ops.testimonials();
    return ui.section(t('tm_title'), null,
      list.length ? ui.grid(list.slice(0, 6).map(function (x) {
        var service = x.service ? AS.serviceName(x.service) : '';
        return h('figure', { class: 'card pad testimonial' },
          x.stars ? h('p', { class: 'stars', role: 'img', 'aria-label': t('tm_stars', { n: x.stars }) }, '★'.repeat(x.stars) + '☆'.repeat(5 - x.stars)) : null,
          h('blockquote', null, L(x.text)),
          h('figcaption', null, h('strong', null, x.name || t('tm_anonymous')), h('span', { class: 'muted' }, [x.place, service, AS.dateText(x.date)].filter(Boolean).map(function (v) { return ' · ' + v; }).join(''))),
          ui.chip(t(x.source === 'booking' ? 'tm_from_booking' : 'tm_from_office'), 'plain'),
          x.source === 'booking' ? ui.chip(t('practice_review'), 'warn') : null);
      }), 'wide') : ui.empty(t('tm_none')),
      h('p', null, h('a', { href: '#/my/history' }, t('tm_share'))));
  };
  ui.reviewCards = function () {
    return ui.grid(ops.publicReviews('service').slice(0, 6).map(function (r) {
      return h('div', { class: 'card pad' }, h('p', null, '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)), h('p', null, r.text), h('p', { class: 'muted' }, AS.serviceName(r.service)), ui.chip(t('practice_review'), 'warn'));
    }), 'wide');
  };

  /* ---------- partner: requests, ritual sheet and progress (demo, no sign-in) ---------- */
  var partner = { id: '', message: '', entry: { booking: '', count: '', date: '', note: '' } };
  function chooser() {
    var list = cfg.published().professionals;
    if (!cfg.byId(list, partner.id)) partner.id = list[0] ? list[0].id : '';
    var el = h('select', { id: 'who2', 'data-focus': 'who2' }, list.map(function (p) { return h('option', { value: p.id, selected: p.id === partner.id }, L(p.name)); }));
    el.addEventListener('change', function () { partner.id = el.value; partner.message = ''; AS.render(true); });
    return h('div', { class: 'q' }, h('label', { for: 'who2' }, t('act_as')), el);
  }
  function mine(id) {
    var out = [];
    orders.all().forEach(function (o) {
      (o.services || []).forEach(function (l) { l.people.forEach(function (p) { if (p.id === id) out.push({ order: o, line: l, person: p }); }); });
    });
    return out;
  }
  /* only what the performer needs: never the address, contact, payment or purpose */
  ui.ritualSheet = function (o, l) {
    var c = cfg.published(), a = o.answers;
    return h('details', { class: 'card faq' }, h('summary', null, t('ritual_sheet')),
      facts([[t('service_col'), AS.serviceName(o.service)], [t('role_label'), option(c, 'pro_roles', l.role)], [t('package_word'), o.tier === 'premium' ? 'Premium' : 'Basic'], [t('modes'), a.mode ? option(c, 'modes', a.mode) : '—'],
        a.city ? [t('city_label'), option(c, 'cities', a.city)] : null, o.dates && o.dates.length ? [t('dates_word'), AS.dateText(o.dates[0]) + (o.dates.length > 1 ? ' – ' + AS.dateText(o.dates[o.dates.length - 1]) + ' (' + o.dates.length + ')' : '')] : null,
        a.lang_priest ? [t('lang_priest_word'), option(c, 'languages_people', a.lang_priest)] : null, a.lang_mantra ? [t('lang_mantra_word'), option(c, 'languages_mantra', a.lang_mantra)] : null]),
      ui.programme(c, o.service, o.tier), h('p', { class: 'muted' }, t('sheet_private_note')));
  };
  AS.partnerViews.requests = function () {
    var head = chooser(), items = mine(partner.id), notices = ops.notices('person:' + partner.id).slice(0, 5);
    function act(r) { partner.message = r.ok ? '' : r.error; AS.render(true); }
    return [ui.note(t('partner_demo')), head, partner.message ? h('p', { class: 'error', role: 'alert' }, t(partner.message)) : null,
      notices.length ? ui.section(t('messages_h'), null, ui.noticeList(notices)) : null,
      items.length ? items.map(function (x) {
        var state = ops.personState(x.person), closed = ops.CLOSED.indexOf(x.order.status) >= 0;
        return h('article', { class: 'card pad request' }, h('div', { class: 'section-head' }, h('h3', null, x.order.no + ' · ' + AS.serviceName(x.order.service)), ui.chip(t(closed ? 'o_' + x.order.status : 'pr_' + state), state === 'accepted' ? 'ok' : 'warn')),
          state === 'proposed' && !closed ? [h('p', null, t('reply_by', { time: when(x.person.expires) })), h('div', { class: 'actions' },
            h('button', { type: 'button', class: 'btn small', 'data-focus': 'accept-' + x.order.no + '-' + x.line.key, onclick: function () { act(ops.respond(x.order.no, x.line.key, partner.id, true)); } }, t('accept_word')),
            h('button', { type: 'button', class: 'btn small outline', onclick: function () { act(ops.respond(x.order.no, x.line.key, partner.id, false)); } }, t('decline_word')))] : null,
          (state === 'accepted' || state === 'proposed') && !closed ? ui.ritualSheet(x.order, x.line) : null,
          state === 'accepted' && !closed && AS.agreement.ready(x.order) ? [ui.agreementLine(x.order), ui.signBox(x.order, 'person:' + partner.id)] : null);
      }) : ui.empty(t('no_partner_requests'))];
  };
  /* what this person has served; amounts are worked out by the office and are not shown here */
  AS.partnerViews.settlements = function () {
    var head = chooser();
    var served = mine(partner.id).filter(function (x) { return x.person.state === 'accepted' && x.line.status === 'delivered'; });
    return [ui.note(t('partner_demo')), head, ui.note(t('settle_note')),
      served.length ? h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['booking_no', 'service_col', 'date', 'status_col'].map(function (key) { return h('th', { scope: 'col' }, t(key)); }))),
        h('tbody', null, served.map(function (x) { return h('tr', null, h('td', null, x.order.no), h('td', null, AS.serviceName(x.order.service)), h('td', null, x.order.date ? AS.dateText(x.order.date) : '—'), h('td', null, t('ls2_delivered'))); })))) : ui.empty(t('nothing_yet'))];
  };
  AS.partnerViews.progress = function () {
    var head = chooser();
    var items = mine(partner.id).filter(function (x) { return x.person.state === 'accepted' && x.order.status === 'in_progress' && x.order.tracker && x.order.tracker.required > 0; });
    var e = partner.entry;
    if (!items.some(function (x) { return x.order.no === e.booking; })) e.booking = items[0] ? items[0].order.no : '';
    if (!items.length) return [ui.note(t('partner_demo')), head, ui.empty(t('no_progress'))];
    var order = orders.get(e.booking);
    var message = h('p', { class: 'error', role: 'alert' });
    function box(id, label, key, type) {
      var el = h('input', { id: id, type: type || 'text', inputmode: type ? null : 'numeric', maxlength: '300', 'data-focus': id, autocomplete: 'off' });
      el.value = e[key]; el.addEventListener('input', function () { e[key] = el.value; });
      return h('div', { class: 'q' }, h('label', { for: id }, label), el);
    }
    var pick = h('select', { id: 'pg-booking', 'data-focus': 'pg-booking' }, items.map(function (x) { return h('option', { value: x.order.no, selected: x.order.no === e.booking }, x.order.no + ' · ' + AS.serviceName(x.order.service)); }));
    pick.addEventListener('change', function () { e.booking = pick.value; AS.render(true); });
    return [ui.note(t('partner_demo')), head, h('div', { class: 'q' }, h('label', { for: 'pg-booking' }, t('booking_no')), pick), ui.progressBox(order),
      h('div', { class: 'card pad wizard' }, h('h2', null, t('add_progress')), box('pg-count', t('tr_count'), 'count'), box('pg-date', t('date'), 'date', 'date'), box('pg-note', t('note_label'), 'note', 'text'), message,
        h('button', { type: 'button', class: 'btn', 'data-focus': 'save-progress', onclick: function () {
          var r = ops.addProgress(e.booking, { count: Number(e.count), date: e.date, note: e.note, performer: person(partner.id), by: person(partner.id) });
          if (!r.ok) { message.textContent = t(r.error); return; }
          e.count = ''; e.note = ''; AS.render(true);
        } }, t('save_now')))];
  };
})();

;
/* ===== legal-pages.js ===== */
/* The agreement screen shown before the site, the terms page, refund timeline and identity record boxes. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, legal = AS.legal;
  var ticks = { read: false, adult: false }, declined = false;

  function slabTable() {
    var c = cfg.published();
    return h('div', { class: 'table-wrap card' }, h('table', null,
      h('caption', null, t('slab_caption') + (c.policies.sample ? ' ' + t('slab_sample') : '')),
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, t('price_item')), h('th', { scope: 'col' }, t('slab_rule')))),
      h('tbody', null, Object.keys(c.policies.cancellation).map(function (k) {
        var x = c.policies.cancellation[k];
        var text = x.nonRefundable ? t('non_refundable') : x.slabs.slice().sort(function (a, b) { return b.minDays - a.minDays; }).map(function (s) { return t('slab_line', { days: s.minDays, percent: s.refund }); }).join('; ');
        return h('tr', null, h('th', { scope: 'row' }, t('cat_' + k)), h('td', null, text));
      }))));
  }
  function body(section) {
    var parts = legal.paragraphs(section).map(function (p) { return h('p', null, p); });
    if (section.id === 'refunds') parts.push(slabTable());
    return parts;
  }

  /* shown instead of the site until the person agrees */
  AS.legalGate = function () {
    var sections = cfg.published().legal.sections;
    var message = h('p', { class: 'error', role: 'alert' });
    function box(key, label) {
      var el = h('input', { type: 'checkbox', id: 'agree-' + key, 'data-focus': 'agree-' + key, checked: ticks[key] });
      el.addEventListener('change', function () { ticks[key] = el.checked; message.textContent = ''; button.disabled = !(ticks.read && ticks.adult); });
      return h('label', { class: 'check agree-line' }, el, h('span', null, label));
    }
    var button = h('button', { type: 'button', class: 'btn', 'data-focus': 'agree-go', disabled: !(ticks.read && ticks.adult), onclick: function () {
      var r = legal.accept(ticks);
      if (!r.ok) { message.textContent = t(r.error); return; }
      ticks = { read: false, adult: false }; declined = false;
      AS.render(false); window.scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true });
    } }, t('agree_button'));
    var first = sections[0];
    return { title: t('gate_title'), node: h('div', { class: 'wrap gate' },
      h('h1', null, t('gate_title')), h('p', null, t('gate_intro')),
      legal.record() ? h('p', { class: 'note' }, t('gate_changed')) : null,
      h('section', { class: 'card pad' }, h('h2', null, L(first.title)), body(first)),
      h('h2', { class: 'section' }, t('gate_read_all')),
      sections.slice(1).map(function (s) { return h('details', { class: 'card faq' }, h('summary', null, L(s.title)), body(s)); }),
      h('section', { class: 'card pad section' }, box('read', t('agree_read')), box('adult', t('agree_adult')),
        h('div', { class: 'actions' }, button, h('button', { type: 'button', class: 'btn outline', 'data-focus': 'agree-no', onclick: function () { declined = true; ticks = { read: false, adult: false }; AS.render(true); } }, t('disagree_button'))),
        message, declined ? h('p', { class: 'note bad', role: 'alert' }, t('declined_text')) : null,
        h('p', { class: 'muted' }, t('agree_stored')))) };
  };

  AS.pages.terms = function () {
    var record = legal.record();
    return ui.page(t('terms_title'), null, ui.note(t('legal_draft_note')),
      cfg.published().legal.sections.map(function (s) { return h('section', { class: 'card pad section', id: 'terms-' + s.id }, h('h2', null, L(s.title)), body(s)); }),
      h('p', null, h('a', { href: '#/support', class: 'btn' }, t('raise_complaint'))),
      record ? h('div', { class: 'section' }, h('p', { class: 'muted' }, t('agreed_on', { date: new Date(record.at).toLocaleString(AS.locale()), version: record.version })),
        h('button', { type: 'button', class: 'btn outline small', onclick: function () { if (window.confirm(t('confirm_withdraw'))) { legal.withdraw(); AS.render(false); window.scrollTo(0, 0); } } }, t('withdraw_agreement'))) : null);
  };

  /* what the devotee sees while money is coming back */
  ui.refundTimeline = function (o, refund) {
    if (!refund) return null;
    var x = legal.timeline(o, refund);
    var text = x.stage === 'waiting_approval' ? t('tl_waiting_approval') : x.stage === 'waiting_id' ? legal.fill(t('tl_waiting_id'))
      : x.stage === 'to_send' ? t('tl_to_send', { send: AS.dateText(x.sendBy), bank: AS.dateText(x.bankBy) })
        : t('tl_sent', { sent: AS.dateText(x.sentOn), from: AS.dateText(x.bankFrom), by: AS.dateText(x.bankBy) });
    return h('p', { class: 'note' }, text);
  };
  ui.refundBox = function (o) {
    var open = (o.lineRefunds || []).slice();
    if (o.refund) open.push(o.refund);
    if (!open.length) return null;
    return h('section', { class: 'card pad section' }, h('h2', null, t('refund_progress_h')),
      open.map(function (r) { return h('div', null, h('p', null, h('strong', null, AS.money(r.amount))), ui.refundTimeline(o, r)); }),
      o.idCheck ? h('p', { class: 'muted' }, t('id_checked_line', { type: legal.idName(o.idCheck.type), date: AS.dateText(o.idCheck.at.slice(0, 10)) })) : h('p', null, legal.fill(t('id_to_show'))),
      h('p', null, h('a', { href: '#/terms' }, t('refund_rules_link'))));
  };
})();

;
/* ===== community-pages.js ===== */
/* Screens for booking partners, a client's history and satisfaction, and the service agreement. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, ops = AS.ops, fin = AS.finance, orders = fin.orders, partners = AS.partners, agreement = AS.agreement;
  function when(iso) { try { return new Date(iso).toLocaleString(AS.locale(), { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; } }
  function option(list, id) { var o = cfg.byId(cfg.published().lists[list].options, id); return o ? L(o.label) : id; }
  function facts(rows) { return h('dl', { class: 'facts' }, rows.filter(Boolean).map(function (r) { return h('div', null, h('dt', null, r[0]), h('dd', null, r[1])); })); }
  function tiles(rows) { return ui.grid(rows.map(function (x) { return h('div', { class: 'card kpi' }, h('b', null, x[1]), h('span', null, x[0])); }), 'four'); }
  function field(id, label, model, key, attrs) {
    var a = attrs || {};
    var el = h('input', { id: id, type: 'text', maxlength: a.max || '100', autocomplete: 'off', 'data-focus': id });
    el.value = model[key] || ''; el.addEventListener('input', function () { model[key] = el.value; });
    return h('div', { class: 'q' }, h('label', { for: id }, label), el);
  }
  function checkbox(id, label, model, key) {
    var el = h('input', { type: 'checkbox', id: id, 'data-focus': id, checked: !!model[key] });
    el.addEventListener('change', function () { model[key] = el.checked; });
    return h('label', { class: 'check' }, el, h('span', null, label));
  }

  /* ---------- history and satisfaction ---------- */
  ui.historyBlock = function (summary) {
    var services = Object.keys(summary.byService);
    return h('div', null,
      tiles([[t('hs_requested'), String(summary.requested)], [t('hs_completed'), String(summary.completed)], [t('hs_open'), String(summary.open)], [t('hs_cancelled'), String(summary.cancelled)],
        [t('hs_delivered'), String(summary.delivered)], [t('hs_satisfaction'), summary.satisfaction === null ? '—' : summary.satisfaction + ' / 5'], [t('hs_satisfied'), summary.satisfied === null ? '—' : summary.satisfied + '%'], [t('hs_people_rating'), summary.peopleAverage === null ? '—' : summary.peopleAverage + ' / 5']]),
      facts([[t('hs_paid'), AS.money(summary.paid)], [t('hs_refunded'), AS.money(summary.refunded)], [t('hs_ratings'), String(summary.ratings + summary.peopleRatings)], [t('hs_complaints'), String(summary.complaints)]]),
      services.length ? h('ul', { class: 'lines' }, services.map(function (s) { return h('li', null, h('span', null, AS.serviceName(s)), h('strong', null, '× ' + summary.byService[s])); })) : null);
  };
  function orderTable(list) {
    return h('div', { class: 'table-wrap card' }, h('table', null,
      h('thead', null, h('tr', null, ['booking_no', 'service_col', 'date', 'status_col', 'hs_my_rating'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
      h('tbody', null, list.map(function (o) {
        var r = ops.reviewed(o.no, 'service');
        return h('tr', null, h('td', null, h('a', { href: '#/order/' + o.no }, o.no)), h('td', null, AS.serviceName(o.service)), h('td', null, o.date ? AS.dateText(o.date) : '—'),
          h('td', null, ui.orderStatus(o.status)), h('td', null, r ? '★'.repeat(r.rating) : o.status === 'completed' ? h('a', { href: '#/order/' + o.no }, t('rate_now')) : '—'));
      }))));
  }
  ui.myHistory = function () {
    var list = orders.all().filter(function (o) { return !o.bookedBy; });
    return ui.page(t('history_h'), t('history_intro'), ui.historyBlock(AS.history.summary(list)),
      ui.section(t('history_list'), null, list.length ? orderTable(list) : ui.empty(t('no_requests'))),
      h('p', null, h('a', { href: '#/my' }, t('back') + ': ' + t('nav_my'))));
  };

  /* ---------- booking partners ---------- */
  var form = { name: '', city: '', kind: '', agree: false }, chosen = { id: '' };
  AS.pages['booking-partners'] = function () {
    var list = partners.all();
    if (!partners.get(chosen.id)) chosen.id = list[0] ? list[0].id : '';
    var current = partners.get(chosen.id);
    var message = h('p', { class: 'error', role: 'alert' });
    var kind = h('select', { id: 'bp-kind', 'data-focus': 'bp-kind' }, [h('option', { value: '' }, t('choose'))].concat(partners.KINDS.map(function (k) { return h('option', { value: k, selected: form.kind === k }, t('bpk_' + k)); })));
    kind.addEventListener('change', function () { form.kind = kind.value; });
    var mine = current ? orders.all().filter(function (o) { return o.bookedBy && o.bookedBy.partner === current.id; }) : [];
    var clients = current ? AS.history.clients().filter(function (g) { return g.orders[0].bookedBy && g.orders[0].bookedBy.partner === current.id; }) : [];
    var pick = h('select', { id: 'bp-pick', 'data-focus': 'bp-pick' }, list.map(function (p) { return h('option', { value: p.id, selected: p.id === chosen.id }, p.id + ' · ' + p.name); }));
    pick.addEventListener('change', function () { chosen.id = pick.value; AS.render(true); });
    return ui.page(t('bp_title'), t('bp_intro'), ui.note(t('bp_demo')),
      h('ol', { class: 'card pad' }, [1, 2, 3, 4].map(function (n) { return h('li', null, t('bp_step' + n)); })),
      current ? ui.section(t('bp_mine'), null,
        h('div', { class: 'q' }, h('label', { for: 'bp-pick' }, t('bp_pick')), pick),
        h('div', { class: 'card pad' }, h('h3', null, current.name), facts([[t('bp_kind'), t('bpk_' + current.kind)], [t('city_label'), current.city], [t('status_col'), t('bps_' + current.state) + (current.note ? ': ' + current.note : '')]]),
          current.state === 'approved' ? h('p', null, h('a', { class: 'btn', href: '#/book' }, t('bp_book'))) : h('p', { class: 'muted' }, t('bp_wait'))),
        h('h3', { class: 'section' }, t('bp_totals', { n: mine.length, clients: clients.length })),
        mine.length ? [ui.historyBlock(AS.history.summary(mine)),
          h('h3', { class: 'section' }, t('bp_by_client')),
          h('div', { class: 'table-wrap card' }, h('table', null, h('thead', null, h('tr', null, ['bp_client_ref', 'hs_requested', 'hs_completed', 'hs_satisfaction'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
            h('tbody', null, clients.map(function (g) { return h('tr', null, h('td', null, g.ref), h('td', null, String(g.summary.requested)), h('td', null, String(g.summary.completed)), h('td', null, g.summary.satisfaction === null ? '—' : g.summary.satisfaction + ' / 5')); })))),
          h('h3', { class: 'section' }, t('history_list')), orderTable(mine)] : ui.empty(t('no_requests'))) : null,
      ui.section(t('bp_apply'), null, h('div', { class: 'card pad wizard' },
        field('bp-name', t('bp_name'), form, 'name'), field('bp-city', t('city_label'), form, 'city', { max: '80' }),
        h('div', { class: 'q' }, h('label', { for: 'bp-kind' }, t('bp_kind')), kind),
        checkbox('bp-agree', t('bp_agree'), form, 'agree'), h('p', null, h('a', { href: '#/terms' }, t('read_terms'))), h('p', { class: 'muted' }, t('bp_no_private')), message,
        h('button', { type: 'button', class: 'btn', 'data-focus': 'bp-send', onclick: function () {
          var r = partners.apply(form);
          if (!r.ok) { message.textContent = t(r.error); return; }
          chosen.id = r.partner.id; form = { name: '', city: '', kind: '', agree: false }; AS.render(true);
        } }, t('send_request')))));
  };

  /* on the review step: book for myself, or in an approved partner's name */
  ui.bookAs = function (session) {
    var list = partners.approved();
    if (!list.length) return h('p', { class: 'muted' }, h('a', { href: '#/booking-partners' }, t('bp_become')));
    var a = session.answers;
    var el = h('select', { id: 'book-as', 'data-focus': 'book-as' }, [h('option', { value: '' }, t('bp_myself'))].concat(list.map(function (p) { return h('option', { value: p.id, selected: a.partner_id === p.id }, p.name + ' (' + p.id + ')'); })));
    var extra = h('div');
    function draw() {
      extra.textContent = '';
      if (!a.partner_id) return;
      extra.appendChild(field('client-ref', t('bp_client_ref'), a, 'client_ref', { max: '40' }));
      extra.appendChild(h('p', { class: 'muted' }, t('bp_ref_hint')));
      extra.appendChild(checkbox('client-consent', t('bp_consent'), a, 'client_consent'));
    }
    el.addEventListener('change', function () { a.partner_id = el.value; draw(); });
    draw();
    return h('div', null, h('div', { class: 'q' }, h('label', { for: 'book-as' }, t('bp_book_as')), el), extra);
  };

  /* ---------- the service agreement ---------- */
  ui.partyName = function (order, party) {
    if (party === 'provider') return 'ANUSHTHAN SETU';
    if (party === 'client') return order.bookedBy ? order.bookedBy.name + ' · ' + t('bp_client_ref') + ' ' + order.bookedBy.clientRef : t('ag_client');
    return ui.personName(party.slice(7));
  };
  function partyRole(party) { return t(party === 'provider' ? 'ag_provider' : party === 'client' ? 'ag_client' : 'ag_priest'); }
  var signs = {};
  /* the box one party uses to sign; used by the client, the priest and the office */
  ui.signBox = function (order, party, done) {
    var doc = agreement.document(order);
    if (!doc || doc.signatures[party] || ops.CLOSED.indexOf(order.status) >= 0) return null;
    var key = order.no + ':' + party, f = signs[key] || (signs[key] = { name: '', agree: false });
    var id = 'sign-' + party.replace(':', '-');
    var message = h('p', { class: 'error', role: 'alert' });
    return h('div', { class: 'card pad sign-box' }, h('h3', null, t('ag_sign_as', { role: partyRole(party) })),
      checkbox(id + '-tick', t('ag_tick'), f, 'agree'), field(id + '-name', t('ag_type_name'), f, 'name', { max: '80' }), h('p', { class: 'muted' }, t('ag_not_verified')), message,
      h('button', { type: 'button', class: 'btn small', 'data-focus': id, onclick: function () {
        var r = agreement.sign(order.no, party, { name: f.name, agree: f.agree, code: doc.code });
        if (!r.ok) { message.textContent = t(r.error); return; }
        delete signs[key];
        if (done) done(r); else AS.render(true);
      } }, t('ag_sign')));
  };
  ui.agreementLine = function (order) {
    var state = agreement.state(order);
    return h('p', null, ui.chip(t('ag_state_' + state), state === 'in_force' ? 'ok' : 'warn'), ' ',
      state === 'not_ready' ? h('span', { class: 'muted' }, t('ag_wait_priest')) : h('a', { href: '#/agreement/' + order.no }, t('ag_open')));
  };
  AS.pages.agreement = function (id) {
    var o = orders.get(id);
    if (!o) return null;
    var doc = agreement.document(o), state = agreement.state(o);
    if (!doc) {
      return ui.page(t('ag_title'), null, ui.note(t('ag_wait_priest')), h('p', null, h('a', { href: '#/order/' + o.no }, t('back'))));
    }
    var f = doc.facts, rate = f.fx.usdInr;
    var parties = ['provider', 'client'].concat(f.people.map(function (p) { return 'person:' + p.id; }));
    var node = h('div', { class: 'wrap document agreement' }, h('h1', null, t('ag_title')), h('p', { class: 'doc-brand' }, AS.BRAND.name), ui.docBrand(),
      h('p', { class: 'note bad' }, t('ag_draft_note')),
      h('p', null, ui.chip(t('ag_state_' + state), state === 'in_force' ? 'ok' : 'warn'), ' ', h('span', { class: 'muted' }, t('ag_code', { code: doc.code }))),
      state === 'again' ? h('p', { class: 'note' }, t('ag_again_note')) : null,
      h('h2', null, t('ag_parties')),
      h('ul', null, parties.map(function (p) { var person = p.indexOf('person:') === 0 ? f.people.filter(function (x) { return 'person:' + x.id === p; })[0] : null; return h('li', null, partyRole(p) + ': ' + ui.partyName(o, p) + (person ? ' (' + option('pro_roles', person.role) + ')' : '')); })),
      h('h2', null, t('ag_booking')),
      facts([[t('booking_no'), f.booking], [t('service_col'), AS.serviceName(f.service)], [t('package_word'), f.tier === 'premium' ? 'Premium' : 'Basic'],
        [t('dates_word'), f.dates.length ? AS.dateText(f.dates[0]) + (f.dates.length > 1 ? ' – ' + AS.dateText(f.dates[f.dates.length - 1]) : '') : t('ag_dates_open')],
        [t('ag_quote'), f.quote], [t('ag_amount_inr'), AS.rupee(f.total)],
        rate ? [t('ag_amount_usd'), AS.dollar(f.total, rate) + ' · ' + t('ag_rate', { rate: rate }) + (f.fx.sample ? ' (' + t('sample_word') + ')' : f.fx.date ? ' (' + AS.dateText(f.fx.date) + ')' : '')] : null]),
      doc.sections.map(function (s) {
        return h('section', null, h('h2', null, L(s.title)), (state === 'unsigned' || state === 'again' ? ops_fill(s) : L(s.body)).split(/\n\s*\n/).map(function (p) { return h('p', null, p); }));
      }),
      h('h2', null, t('ag_signatures')),
      h('ul', { class: 'lines' }, parties.map(function (p) {
        var s = doc.signatures[p];
        return h('li', null, h('span', null, partyRole(p) + ': ' + (s ? s.name + ' · ' + when(s.at) : ui.partyName(o, p))), ui.chip(t(s ? 'ag_signed' : 'ag_pending'), s ? 'ok' : 'warn'));
      })),
      h('div', { class: 'noprint' }, ui.signBox(o, 'client'), h('p', { class: 'muted' }, t('ag_others_sign')),
        h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', onclick: function () { window.print(); } }, t('print')), h('a', { class: 'btn outline', href: '#/order/' + o.no }, t('back')))));
    node.appendChild(ui.docCredit());
    return { title: t('ag_title') + ' ' + o.no, node: node };
  };
  /* before anyone signs, the timing words are filled from the current settings */
  function ops_fill(section) { return AS.legal.shownText(section); }
})();

;
/* ===== report.js ===== */
/* Booking report: one list of blocks made from the booking record, shown on screen, printed or saved
   as PDF through the print screen, and written as a real Word (.docx) file.
   The record, amounts, statuses, disclaimer, agreement and terms cannot be edited here. The person may add
   their own details, which are printed in a separate box and are not part of the agreement. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, fin = AS.finance, orders = fin.orders, ops = AS.ops, legal = AS.legal, agreement = AS.agreement;
  var report = AS.report = {};
  report.FIELDS = ['person', 'contact', 'venue', 'notes'];
  report.PARTS = ['details', 'money', 'terms', 'lines'];
  var LIMIT = { person: 100, contact: 100, venue: 300, notes: 1500 };

  /* ---------- the person's own additions ---------- */
  function store() { var x = AS.store.get('reports', {}); return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  report.extras = function (id) {
    var all = store(), x = Object.prototype.hasOwnProperty.call(all, id) ? all[id] : null;
    var out = { fields: {}, parts: {}, savedAt: x ? x.savedAt : '' };
    report.FIELDS.forEach(function (k) { out.fields[k] = x && x.fields && x.fields[k] ? x.fields[k] : ''; });
    report.PARTS.forEach(function (k) { out.parts[k] = !x || !x.parts || x.parts[k] !== false; });
    return out;
  };
  report.save = function (id, input) {
    if (!orders.get(id)) return { ok: false, error: 'o_missing' };
    var fields = {}, parts = {};
    for (var i = 0; i < report.FIELDS.length; i++) {
      var k = report.FIELDS[i], v = String((input.fields || {})[k] || '').trim().slice(0, LIMIT[k]);
      if (AS.reg.looksLikeIdNumber(v)) return { ok: false, error: 'reg_no_id_numbers' };
      fields[k] = v;
    }
    report.PARTS.forEach(function (k) { parts[k] = (input.parts || {})[k] !== false; });
    var all = store();
    all[id] = { fields: fields, parts: parts, savedAt: new Date().toISOString() };
    AS.store.set('reports', all);
    return { ok: true };
  };
  report.clear = function (id) { var all = store(); delete all[id]; AS.store.set('reports', all); };

  /* ---------- the report as a list of blocks ---------- */
  function when(iso) { try { return new Date(iso).toLocaleString(AS.locale(), { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; } }
  function date(iso) { return iso ? AS.dateText(iso) : '—'; }
  function option(list, id) { var l = cfg.published().lists[list], o = l ? cfg.byId(l.options, id) : null; return o ? L(o.label) : id; }
  function person(id) { var p = cfg.byId(cfg.published().professionals, id); return p ? L(p.name) : id; }
  function answerText(field, value) {
    var c = cfg.published(), list = [].concat(value);
    if (cfg.SPECIAL.indexOf(field.type) >= 0) {
      var from = field.type === 'service' ? c.services : field.type === 'mantra' ? c.mantras : field.type === 'paath' ? c.paaths : c.temples;
      return list.map(function (v) { var x = cfg.byId(from, v); return x ? L(x.name) : v; }).join(', ');
    }
    if (field.type === 'yesno') return list.map(function (v) { return t(v === 'yes' ? 'yes' : 'no'); }).join(', ');
    if (field.list) return list.map(function (v) { return option(field.list, v); }).join(', ');
    if (field.type === 'date') return date(value);
    return list.join(', ');
  }
  function partyName(order, party) {
    if (party === 'provider') return 'ANUSHTHAN SETU';
    if (party === 'client') return order.bookedBy ? order.bookedBy.name + ' (' + order.bookedBy.clientRef + ')' : t('ag_client');
    return person(party.slice(7));
  }
  function roleName(party) { return t(party === 'provider' ? 'ag_provider' : party === 'client' ? 'ag_client' : 'ag_priest'); }
  function paragraphs(text) { return String(text).split(/\n\s*\n/).filter(function (x) { return x.trim(); }); }

  report.blocks = function (order, extras) {
    var c = cfg.published(), x = extras || report.extras(order.no), out = [];
    function push(k, more) { var b = more || {}; b.k = k; out.push(b); return b; }
    function title(text) { push('h2', { text: text }); }
    function facts(rows) { push('facts', { rows: rows.filter(Boolean) }); }
    function table(head, rows) { push('table', { head: head, rows: rows }); }
    function text(value) { push('p', { text: value }); }

    push('title', { text: AS.BRAND.name + ' · ' + t('rep_title') });
    text(AS.brandText('brand_by') + ' · ' + AS.brandText('brand_tagline'));
    push('note', { text: t('rep_demo') });
    facts([[t('booking_no'), order.no], [t('rep_printed'), when(new Date().toISOString())], [t('status_col'), t('o_' + order.status)], [t('service_col'), AS.serviceName(order.service)],
      order.answers.special_rite ? [t('rep_ritual'), option('special_rites', order.answers.special_rite)] : null,
      [t('package_word'), order.tier === 'premium' ? 'Premium' : 'Basic'], [t('rep_requested_on'), when(order.createdAt)], [t('date'), date(order.date)],
      order.bookedBy ? [t('bp_booked_by'), order.bookedBy.name + ' · ' + order.bookedBy.clientRef] : null]);

    var filled = report.FIELDS.filter(function (k) { return x.fields[k]; });
    if (filled.length) {
      title(t('rep_added_h'));
      push('note', { text: t('rep_added_note') });
      facts(filled.map(function (k) { return [t('rep_f_' + k), x.fields[k]]; }));
    }

    if (x.parts.details) {
      title(t('rep_details_h'));
      var rows = c.fields.filter(function (f) { return ['service', 'package_tier', 'special_rite'].indexOf(f.id) < 0 && Object.prototype.hasOwnProperty.call(order.answers, f.id) && String(order.answers[f.id]) !== ''; })
        .sort(function (a, b) { return a.step - b.step || a.order - b.order; })
        .map(function (f) { return [L(f.label), answerText(f, order.answers[f.id])]; });
      table([t('rep_detail'), t('rep_answer')], rows);
      text(t('rep_private_left'));
    }

    if (x.parts.lines && order.services && order.services.length) {
      title(t('services_status_h'));
      table([t('service_col'), t('status_col'), t('rep_detail')], order.services.map(function (l) {
        var who = l.type === 'priest' ? l.people.filter(function (p) { return p.state === 'accepted'; }).map(function (p) { return person(p.id); }).join(', ') : '';
        return [ui.lineName(l), t('ls2_' + l.status), [who, l.confirmation ? t('confirmed_by_line', { party: l.confirmation.party }) : '', l.status === 'self' ? t('by_yourself') : ''].filter(Boolean).join(' · ')];
      }));
      if (order.tracker && order.tracker.required > 0 && (order.status === 'in_progress' || order.status === 'completed')) {
        var progress = ops.progress(order);
        facts([[t('tr_required'), String(progress.required)], [t('tr_done'), String(progress.done) + ' (' + t('tr_reported') + ')']]);
      }
    }

    if (x.parts.money) {
      var accepted = fin.accepted(order), quote = accepted || fin.current(order);
      if (quote && quote.status !== 'superseded') {
        title(t('quotation_h') + ' ' + quote.no + ' · ' + t(accepted ? 'rep_accepted' : 'rep_not_accepted'));
        var view = accepted ? fin.effectiveQuote(order, quote) : quote;
        table([t('price_item'), t('amount_col')], quote.lines.filter(function (l) { return !l.excluded; }).map(function (l) { return [L(l.label), l.amount === null ? t('price_quote') : AS.money(l.amount)]; }));
        facts([[t('total_label'), AS.moneyBoth(view.totals.total, quote.policies.fx)], quote.totals.taxUnknown ? [t('tax_label'), t('tax_unknown')] : null]);
      } else {
        title(t('estimate_h'));
        text(t('rep_estimate_note'));
        table([t('price_item'), t('amount_col')], order.lines.map(function (l) { return [L(l.label), l.amount === null ? t('price_quote') : AS.money(l.amount)]; }));
      }
      var money = fin.money(order);
      if (order.payments.length) {
        title(t('payments_h'));
        table([t('date'), t('how_paid'), t('amount_col'), t('status_col')], order.payments.map(function (p) { return [date(p.date), t('method_' + p.method), AS.money(p.amount), t('ps_' + p.state)]; }));
        facts([[t('paid_approved'), AS.money(money.paid)], money.total ? [t('balance'), AS.money(money.balance)] : null, money.refunded ? [t('refund_word'), AS.money(money.refunded)] : null]);
      }
      if (order.cancelled) {
        title(t('cancellation_h'));
        facts([[t('reason_word'), order.cancelled.reason], order.refund ? [t('refund_due'), AS.money(order.refund.amount) + ' · ' + t('rf_' + order.refund.state)] : null]);
      }
    }

    /* the disclaimer is always included */
    var disclaimer = c.legal.sections.filter(function (s) { return s.id === 'disclaimer'; })[0];
    title(L(disclaimer.title));
    legal.paragraphs(disclaimer).forEach(text);

    /* and so is the agreement between the service provider, the client and the priest or Acharya */
    var doc = agreement.document(order), state = agreement.state(order);
    title(t('ag_title') + ' · ' + t(state === 'in_force' ? 'ag_state_in_force' : 'ag_state_' + state));
    var closed = ops.CLOSED.indexOf(order.status) >= 0 && order.status !== 'completed';
    if (closed) push('note', { text: t('rep_ag_closed') });
    if (!doc) push('note', { text: t('rep_ag_not_ready') });
    else push('note', { text: t('ag_draft_note') + ' ' + t('ag_code', { code: doc.code }) });
    var people = doc ? doc.facts.people.map(function (p) { return 'person:' + p.id; }) : [];
    var parties = ['provider', 'client'].concat(people.length ? people : ['person:']);
    facts(parties.map(function (p) { return [roleName(p), p === 'person:' ? t('rep_priest_open') : partyName(order, p)]; }));
    (doc ? doc.sections : c.legal.agreement).forEach(function (s) {
      push('h3', { text: L(s.title) });
      paragraphs(doc && Object.keys(doc.signatures).length ? L(s.body) : legal.shownText(s)).forEach(text);
    });
    push('h3', { text: t('ag_signatures') });
    var signed = doc && !closed ? doc.signatures : {};
    table([t('rep_party'), t('name'), t('rep_signed_in_app'), t('rep_paper_sign')], parties.map(function (p) {
      var s = signed[p];
      return [roleName(p), s ? s.name : p === 'person:' ? '' : partyName(order, p), s ? when(s.at) : t('ag_pending'), '______________________'];
    }));
    text(t('rep_paper_note'));

    if (x.parts.terms) {
      ['refunds', 'refund_payment', 'disputes', 'jurisdiction'].forEach(function (id) {
        var s = c.legal.sections.filter(function (y) { return y.id === id; })[0];
        title(L(s.title));
        legal.paragraphs(s).forEach(text);
        if (id === 'refunds') {
          var policies = (fin.accepted(order) || {}).policies || c.policies;
          table([t('price_item'), t('slab_rule')], Object.keys(policies.cancellation).map(function (key) {
            var rule = policies.cancellation[key];
            return [t('cat_' + key), rule.nonRefundable ? t('non_refundable') : rule.slabs.slice().sort(function (a, b) { return b.minDays - a.minDays; }).map(function (y) { return t('slab_line', { days: y.minDays, percent: y.refund }); }).join('; ')];
          }));
        }
      });
    }
    push('note', { text: t('rep_end') });
    text(AS.brandText('brand_rights') + ' ' + AS.brandText('brand_developed'));
    return out;
  };

  /* ---------- on screen ---------- */
  report.node = function (blocks) {
    return h('article', { class: 'report' }, blocks.map(function (b) {
      if (b.k === 'title') return h('h1', null, b.text);
      if (b.k === 'h2') return h('h2', null, b.text);
      if (b.k === 'h3') return h('h3', null, b.text);
      if (b.k === 'p') return h('p', null, b.text);
      if (b.k === 'note') return h('p', { class: 'note bad' }, b.text);
      if (b.k === 'facts') return h('table', { class: 'report-facts' }, h('tbody', null, b.rows.map(function (r) { return h('tr', null, h('th', { scope: 'row' }, r[0]), h('td', null, r[1])); })));
      return h('div', { class: 'table-wrap' }, h('table', { class: 'report-table' }, h('thead', null, h('tr', null, b.head.map(function (x) { return h('th', { scope: 'col' }, x); }))),
        h('tbody', null, b.rows.map(function (r) { return h('tr', null, r.map(function (cell) { return h('td', null, cell); })); }))));
    }));
  };

  /* ---------- Word file: a small zip holding Word's XML ---------- */
  function xml(value) {
    return String(value === undefined || value === null ? '' : value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function run(text, bold) {
    var parts = String(text === undefined || text === null ? '' : text).split('\n');
    return '<w:r>' + (bold ? '<w:rPr><w:b/><w:bCs/></w:rPr>' : '') + parts.map(function (p, i) { return (i ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + xml(p) + '</w:t>'; }).join('') + '</w:r>';
  }
  function para(text, style, bold) { return '<w:p>' + (style ? '<w:pPr><w:pStyle w:val="' + style + '"/></w:pPr>' : '') + run(text, bold) + '</w:p>'; }
  function wordTable(head, rows, widths) {
    var edge = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (s) { return '<w:' + s + ' w:val="single" w:sz="4" w:space="0" w:color="B9975B"/>'; }).join('');
    function cell(value, i, bold) { return '<w:tc><w:tcPr><w:tcW w:w="' + widths[i] + '" w:type="dxa"/></w:tcPr>' + para(value, 'Cell', bold) + '</w:tc>'; }
    return '<w:tbl><w:tblPr><w:tblW w:w="9600" w:type="dxa"/><w:tblBorders>' + edge + '</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>' + widths.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>' +
      (head ? '<w:tr><w:trPr><w:tblHeader/></w:trPr>' + head.map(function (v, i) { return cell(v, i, true); }).join('') + '</w:tr>' : '') +
      rows.map(function (r) { return '<w:tr>' + r.map(function (v, i) { return cell(v, i, !head && i === 0); }).join('') + '</w:tr>'; }).join('') + '</w:tbl>' + '<w:p/>';
  }
  function equal(n) { var w = Math.floor(9600 / n), out = []; for (var i = 0; i < n; i++) out.push(w); return out; }
  report.documentXml = function (blocks) {
    var body = blocks.map(function (b) {
      if (b.k === 'title') return para(b.text, 'Title');
      if (b.k === 'h2') return para(b.text, 'Heading1');
      if (b.k === 'h3') return para(b.text, 'Heading2');
      if (b.k === 'p') return para(b.text);
      if (b.k === 'note') return para(b.text, 'Note');
      if (b.k === 'facts') return b.rows.length ? wordTable(null, b.rows, [3200, 6400]) : '';
      return b.rows.length ? wordTable(b.head, b.rows, b.head.length === 2 ? [5200, 4400] : equal(b.head.length)) : '';
    }).join('');
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>';
  };
  function style(id, name, size, more) {
    return '<w:style w:type="paragraph" w:styleId="' + id + '"><w:name w:val="' + name + '"/>' + (id === 'Normal' ? '' : '<w:basedOn w:val="Normal"/>') + '<w:qFormat/>' + (more && more.p ? '<w:pPr>' + more.p + '</w:pPr>' : '') +
      '<w:rPr>' + (more && more.r ? more.r : '') + '<w:sz w:val="' + size + '"/><w:szCs w:val="' + size + '"/></w:rPr></w:style>';
  }
  var STYLES = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Nirmala UI" w:eastAsia="Calibri"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100"/></w:pPr></w:pPrDefault></w:docDefaults>' +
    style('Normal', 'Normal', 20) + style('Title', 'Title', 34, { r: '<w:b/><w:bCs/><w:color w:val="6E1A26"/>' }) +
    style('Heading1', 'heading 1', 26, { p: '<w:keepNext/><w:spacing w:before="220" w:after="100"/><w:outlineLvl w:val="0"/>', r: '<w:b/><w:bCs/><w:color w:val="6E1A26"/>' }) +
    style('Heading2', 'heading 2', 22, { p: '<w:keepNext/><w:spacing w:before="120" w:after="60"/><w:outlineLvl w:val="1"/>', r: '<w:b/><w:bCs/>' }) +
    style('Note', 'Note', 18, { p: '<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="B98A2E"/></w:pBdr><w:ind w:left="170"/>', r: '<w:i/><w:iCs/>' }) +
    style('Cell', 'Table text', 18, { p: '<w:spacing w:after="0"/>' }) + '</w:styles>';

  var CRC = (function () { var out = [], n, k, c; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; out.push(c >>> 0); } return out; })();
  function crc32(bytes) { var c = 0xFFFFFFFF; for (var i = 0; i < bytes.length; i++) c = CRC[(c ^ bytes[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  /* stored (uncompressed) zip with UTF-8 names */
  report.zip = function (files) {
    var encoder = new TextEncoder(), parts = [], central = [], offset = 0;
    function head(values) { var out = []; values.forEach(function (v) { for (var i = 0; i < v[1]; i++) out.push((v[0] >>> (8 * i)) & 255); }); return new Uint8Array(out); }
    files.forEach(function (f) {
      var name = encoder.encode(f[0]), data = encoder.encode(f[1]), crc = crc32(data);
      var local = head([[0x04034b50, 4], [20, 2], [0x0800, 2], [0, 2], [0, 2], [0x5821, 2], [crc, 4], [data.length, 4], [data.length, 4], [name.length, 2], [0, 2]]);
      parts.push(local, name, data);
      central.push(head([[0x02014b50, 4], [20, 2], [20, 2], [0x0800, 2], [0, 2], [0, 2], [0x5821, 2], [crc, 4], [data.length, 4], [data.length, 4], [name.length, 2], [0, 2], [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), name);
      offset += local.length + name.length + data.length;
    });
    var size = central.reduce(function (a, b) { return a + b.length; }, 0);
    var all = parts.concat(central, [head([[0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [offset, 4], [0, 2]])]);
    var out = new Uint8Array(all.reduce(function (a, b) { return a + b.length; }, 0)), at = 0;
    all.forEach(function (p) { out.set(p, at); at += p.length; });
    return out;
  };
  report.docx = function (blocks) {
    return report.zip([
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['word/styles.xml', STYLES],
      ['word/document.xml', report.documentXml(blocks)]
    ]);
  };
  report.fileName = function (order, ext) { return 'ANUSHTHAN-SETU-' + order.no + '-report.' + ext; };
  report.downloadWord = function (order) {
    var type = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    var url = URL.createObjectURL(new Blob([report.docx(report.blocks(order))], { type: type }));
    var a = h('a', { href: url, download: report.fileName(order, 'docx') });
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  };

  /* ---------- the page ---------- */
  var drafts = {};
  ui.reportLink = function (order) { return h('p', null, h('a', { class: 'btn outline', href: '#/report/' + order.no, 'data-focus': 'report-' + order.no }, t('rep_open'))); };
  AS.pages.report = function (id) {
    var order = orders.get(id);
    if (!order) return null;
    var saved = report.extras(id);
    var d = drafts[id] || (drafts[id] = { fields: JSON.parse(JSON.stringify(saved.fields)), parts: JSON.parse(JSON.stringify(saved.parts)) });
    var message = h('p', { role: 'status' });
    var preview = h('div', { class: 'card pad report-sheet' });
    function draw() { preview.textContent = ''; preview.appendChild(report.node(report.blocks(order))); }
    function changed() { return JSON.stringify([d.fields, d.parts]) !== JSON.stringify([report.extras(id).fields, report.extras(id).parts]); }
    function input(k) {
      var area = k === 'venue' || k === 'notes';
      var el = h(area ? 'textarea' : 'input', { id: 'rep-' + k, 'data-focus': 'rep-' + k, type: area ? null : 'text', rows: area ? '3' : null, maxlength: String(LIMIT[k]), autocomplete: 'off' });
      el.value = d.fields[k];
      el.addEventListener('input', function () { d.fields[k] = el.value; });
      return h('div', { class: 'q' }, h('label', { for: 'rep-' + k }, t('rep_f_' + k)), el);
    }
    function part(k) {
      var el = h('input', { type: 'checkbox', id: 'rep-part-' + k, 'data-focus': 'rep-part-' + k, checked: d.parts[k] });
      el.addEventListener('change', function () { d.parts[k] = el.checked; });
      return h('label', { class: 'tick' }, el, h('span', null, t('rep_part_' + k)));
    }
    function keep() {
      var r = report.save(id, d);
      message.textContent = t(r.ok ? 'rep_saved' : r.error);
      message.className = r.ok ? 'note' : 'error';
      if (r.ok) { d.fields = report.extras(id).fields; draw(); }
      return r.ok;
    }
    /* what is printed or downloaded is what was saved */
    function ready() { return !changed() || keep(); }
    draw();
    var editor = h('details', { class: 'card faq noprint report-edit', open: !saved.savedAt }, h('summary', null, t('rep_edit_h')),
      h('p', { class: 'note bad' }, t('rep_edit_demo')), report.FIELDS.map(input),
      h('fieldset', { class: 'q' }, h('legend', null, t('rep_include')), h('div', { class: 'ticks' }, report.PARTS.map(part))),
      h('p', { class: 'muted' }, t('rep_locked')),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', 'data-focus': 'rep-save', onclick: keep }, t('rep_save')),
        h('button', { type: 'button', class: 'btn outline', 'data-focus': 'rep-clear', onclick: function () { if (window.confirm(t('rep_confirm_clear'))) { report.clear(id); delete drafts[id]; AS.render(true); } } }, t('rep_clear'))));
    return { title: t('rep_title') + ' ' + order.no, node: h('div', { class: 'wrap report-page' },
      h('div', { class: 'actions noprint' },
        h('button', { type: 'button', class: 'btn', 'data-focus': 'rep-pdf', onclick: function () { if (ready()) window.print(); } }, t('rep_pdf')),
        h('button', { type: 'button', class: 'btn', 'data-focus': 'rep-word', onclick: function () { if (ready()) { report.downloadWord(order); message.textContent = t('rep_word_done'); message.className = 'note'; } } }, t('rep_word')),
        h('a', { class: 'btn outline', href: '#/order/' + id }, t('back'))),
      h('p', { class: 'muted noprint' }, t('rep_pdf_hint')), message, editor, preview) };
  };
})();

;
/* ===== registration-pages.js ===== */
/* The applicant's side: choose a form, fill it, send it, and follow its status. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, reg = AS.reg;
  var work = {};
  var ICONS = { acharya: 'person', priest: 'diya', hotel: 'hotel', taxi: 'car', samagri: 'list', temple: 'temple' };

  function when(iso) { try { return new Date(iso).toLocaleString(AS.locale(), { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; } }
  function stateChip(s) { return ui.chip(t('rs_' + s), s === 'approved' ? 'ok' : s === 'rejected' || s === 'suspended' ? 'warn' : 'plain'); }
  ui.regState = stateChip;
  function session(kind) { return work[kind] || (work[kind] = { answers: {}, declared: {}, errors: {}, editing: '', message: '', sent: '' }); }
  reg.session = session;
  reg.resetSessions = function () { work = {}; };

  function errorText(key, f) { return t(key, { min: f && f.min !== undefined ? f.min : 0, max: f && f.max !== undefined ? f.max : 100000000 }); }

  /* one input; "box" is the object that holds the answer */
  function control(f, box, key, id, errorKey, s, redraw) {
    var bad = s.errors[errorKey];
    var label = [L(f.label), f.required ? h('span', { class: 'req', title: t('required') }, ' *') : null];
    var errorNode = bad ? h('p', { class: 'error', id: id + '-err' }, errorText(bad, f)) : null;
    if (f.type === 'single' || f.type === 'multi' || f.type === 'yesno') {
      var options = reg.options(f), multi = f.type === 'multi';
      if (multi) {
        return h('fieldset', { class: 'q' }, h('legend', null, label), h('div', { class: 'ticks' }, options.map(function (o) {
          var el = h('input', { type: 'checkbox', checked: [].concat(box[key] || []).indexOf(o.id) >= 0, 'data-focus': id + '-' + o.id });
          el.addEventListener('change', function () {
            var next = [].concat(box[key] || []).filter(function (v) { return v !== o.id; });
            if (el.checked) next.push(o.id);
            box[key] = next;
          });
          return h('label', { class: 'tick' }, el, h('span', null, L(o.label)));
        })), errorNode);
      }
      var select = h('select', { id: id, 'data-focus': id, 'aria-invalid': bad ? 'true' : null },
        h('option', { value: '' }, t('choose')), options.map(function (o) { return h('option', { value: o.id, selected: box[key] === o.id }, L(o.label)); }));
      select.addEventListener('change', function () { box[key] = select.value; if (redraw) AS.render(true); });
      return h('div', { class: 'q' }, h('label', { for: id }, label), select, errorNode);
    }
    var attrs = { id: id, 'data-focus': id, autocomplete: 'off', 'aria-invalid': bad ? 'true' : null };
    var input;
    if (f.type === 'longtext') { attrs.rows = '3'; attrs.maxlength = '1500'; input = h('textarea', attrs); }
    else {
      attrs.type = { date: 'date', time: 'time', email: 'email', phone: 'tel' }[f.type] || 'text';
      if (f.type === 'integer') attrs.inputmode = 'numeric';
      if (f.type === 'decimal') attrs.inputmode = 'decimal';
      attrs.maxlength = '200';
      input = h('input', attrs);
    }
    input.value = box[key] === undefined ? '' : box[key];
    input.addEventListener('input', function () { box[key] = input.value; });
    return h('div', { class: 'q' }, h('label', { for: id }, label), input, errorNode);
  }

  function tableBlock(f, s) {
    var rows = s.answers[f.id] || (s.answers[f.id] = [{}]);
    var columns = f.columns.filter(function (c) { return c.active; });
    return h('fieldset', { class: 'q reg-table' }, h('legend', null, L(f.label), f.required ? h('span', { class: 'req' }, ' *') : null),
      s.errors[f.id] ? h('p', { class: 'error' }, t(s.errors[f.id])) : null,
      rows.map(function (row, i) {
        return h('div', { class: 'card pad reg-row' }, h('div', { class: 'section-head' }, h('strong', null, t('reg_row', { n: i + 1 })),
          rows.length > 1 ? h('button', { type: 'button', class: 'btn outline small', 'data-focus': 'row-remove-' + f.id + '-' + i, onclick: function () {
            rows.splice(i, 1); s.errors = {}; AS.render(true);
          } }, t('remove')) : null),
          h('div', { class: 'reg-cells' }, columns.map(function (c) { return control(c, row, c.id, 'r-' + f.id + '-' + i + '-' + c.id, f.id + '.' + i + '.' + c.id, s); })));
      }),
      h('button', { type: 'button', class: 'btn outline small', 'data-focus': 'row-add-' + f.id, disabled: rows.length >= 40, onclick: function () { rows.push({}); AS.render(true); } }, t('reg_add_row')));
  }

  function formPage(kind, editId) {
    var form = reg.form(kind);
    if (!form || !form.active) return null;
    var s = session(kind);
    if (s.sent) {
      var sent = s.sent;
      return ui.page(L(form.name), null, h('div', { class: 'card pad' }, h('h2', null, t('reg_received')), h('p', null, t('reg_reference', { id: sent })), h('p', { class: 'note bad' }, t('reg_demo')),
        h('div', { class: 'actions' }, h('a', { class: 'btn', href: '#/register/status/' + sent, onclick: function () { delete work[kind]; } }, t('reg_see_status')),
          h('button', { type: 'button', class: 'btn outline', 'data-focus': 'reg-again', onclick: function () { delete work[kind]; AS.render(false); } }, t('reg_another')))));
    }
    /* a field that opens other fields redraws the form when it changes */
    var openers = {};
    reg.fields(form).forEach(function (f) { if (f.showIf) openers['$' + f.showIf.field] = true; });
    var message = h('p', { class: 'error', role: 'alert' }, s.message ? t(s.message) : '');
    var sections = form.sections.map(function (section, n) {
      var visible = section.fields.filter(function (f) { return reg.shown(f, s.answers); });
      if (!visible.length) return null;
      return h('section', { class: 'card pad section wizard' }, h('h2', null, (n + 1) + '. ' + L(section.title)),
        visible.map(function (f) { return f.type === 'table' ? tableBlock(f, s) : control(f, s.answers, f.id, 'r-' + f.id, f.id, s, !!openers['$' + f.id]); }));
    });
    function declaration(key) {
      var el = h('input', { type: 'checkbox', checked: !!s.declared[key], 'data-focus': 'decl-' + key });
      el.addEventListener('change', function () { s.declared[key] = el.checked; });
      return h('label', { class: 'check' }, el, h('span', null, t('decl_' + key)));
    }
    return ui.page(t('reg_form_title', { name: L(form.name) }), L(form.about),
      h('p', { class: 'note bad' }, t('reg_demo')), ui.note(t('reg_privacy')),
      s.editing ? h('p', { class: 'note' }, t('reg_correcting', { id: s.editing })) : null,
      sections,
      h('section', { class: 'card pad section' }, h('h2', null, t('reg_declare_h')), reg.DECLARATIONS.map(declaration), h('p', null, h('a', { href: '#/terms' }, t('read_terms'))),
        message,
        h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', 'data-focus': 'reg-send', onclick: function () {
          var r = reg.submit(kind, s.answers, s.declared, s.editing || undefined);
          if (!r.ok) {
            s.errors = r.errors || {}; s.message = r.error;
            AS.render(true);
            var first = document.querySelector('[aria-invalid="true"], .q .error');
            if (first && first.scrollIntoView) first.scrollIntoView({ block: 'center' });
            return;
          }
          work[kind] = { answers: {}, declared: {}, errors: {}, editing: '', message: '', sent: r.record.id };
          AS.render(false); window.scrollTo(0, 0);
        } }, t('reg_send')),
          h('button', { type: 'button', class: 'btn outline', 'data-focus': 'reg-clear', onclick: function () { if (window.confirm(t('reg_confirm_clear'))) { delete work[kind]; AS.render(false); } } }, t('reg_clear')))),
      h('p', null, h('a', { href: '#/register' }, t('back') + ': ' + t('reg_title'))));
  }

  /* the answers laid out for reading and printing */
  ui.regAnswers = function (record) {
    var form = reg.form(record.kind);
    if (!form) return null;
    return form.sections.map(function (section) {
      var given = section.fields.filter(function (f) { return Object.prototype.hasOwnProperty.call(record.answers, f.id); });
      if (!given.length) return null;
      return h('section', { class: 'section' }, h('h3', null, L(section.title)),
        h('dl', { class: 'facts' }, given.filter(function (f) { return f.type !== 'table'; }).map(function (f) { return h('div', null, h('dt', null, L(f.label)), h('dd', null, reg.answerText(f, record.answers[f.id]))); })),
        given.filter(function (f) { return f.type === 'table'; }).map(function (f) {
          return h('div', null, h('h4', null, L(f.label)), record.answers[f.id].map(function (row, i) {
            return h('div', { class: 'card pad reg-row' }, h('strong', null, t('reg_row', { n: i + 1 })), h('dl', { class: 'facts' }, f.columns.filter(function (c) { return Object.prototype.hasOwnProperty.call(row, c.id); }).map(function (c) { return h('div', null, h('dt', null, L(c.label)), h('dd', null, reg.answerText(c, row[c.id]))); })));
          }));
        }));
    });
  };

  function statusPage(id) {
    var r = reg.get(id);
    if (!r) return null;
    var form = reg.form(r.kind);
    return ui.page(t('reg_status_title', { id: r.id }), null,
      h('div', { class: 'card pad' }, h('div', { class: 'chips' }, stateChip(r.state), ui.chip(L(form.name), 'plain')), h('p', null, t('rsn_' + r.state)), r.reason ? h('p', { class: 'note bad' }, t('reason_word') + ': ' + r.reason) : null,
        r.state === 'more_info' ? h('button', { type: 'button', class: 'btn', 'data-focus': 'reg-correct', onclick: function () {
          var s = { answers: JSON.parse(JSON.stringify(r.answers)), declared: {}, errors: {}, editing: r.id, message: '', sent: '' };
          work[r.kind] = s; location.hash = '#/register/' + r.kind;
        } }, t('reg_correct')) : null),
      h('div', { class: 'card pad section' }, ui.regAnswers(r)),
      h('div', { class: 'card pad section' }, h('h2', null, t('timeline_h')), h('ul', { class: 'lines' }, r.history.map(function (x) { return h('li', null, h('span', null, when(x.at) + ' · ' + t(x.action)), stateChip(x.state)); }))),
      h('div', { class: 'actions noprint' }, h('button', { type: 'button', class: 'btn outline', onclick: function () { window.print(); } }, t('print')),
        h('button', { type: 'button', class: 'btn outline', 'data-focus': 'reg-delete', onclick: function () { if (window.confirm(t('reg_confirm_delete'))) { reg.remove(r.id); location.hash = '#/register'; } } }, t('reg_delete'))),
      h('p', null, h('a', { href: '#/register' }, t('back') + ': ' + t('reg_title'))));
  }

  AS.pages.register = function (arg, third) {
    if (arg === 'status') return third ? statusPage(third) : null;
    if (third) return null;
    if (arg) return formPage(arg);
    var mine = reg.all();
    return ui.page(t('reg_title'), t('reg_intro'),
      h('p', { class: 'note bad' }, t('reg_demo')),
      ui.grid(reg.forms().map(function (f) { return ui.tile(ICONS[f.id] || 'person', L(f.name), L(f.about), '#/register/' + f.id); })),
      ui.section(t('reg_other_h'), null, h('p', null, h('a', { class: 'btn outline', href: '#/booking-partners' }, t('bp_title')))),
      ui.section(t('reg_how_h'), null, h('ol', { class: 'card pad' }, [1, 2, 3, 4].map(function (n) { return h('li', null, t('reg_how' + n)); }))),
      ui.section(t('reg_mine'), null, mine.length ? h('ul', { class: 'lines card pad' }, mine.map(function (r) {
        var form = reg.form(r.kind);
        return h('li', null, h('a', { href: '#/register/status/' + r.id }, r.id + ' · ' + L(form.name) + ' · ' + (r.answers.name || '')), stateChip(r.state));
      })) : ui.empty(t('reg_none'))));
  };
})();

;
/* ===== portals.js ===== */
/* Customer dashboard, partner area, admin portal and the More page. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui;
  function T(en, hi) { return { en: en, hi: hi }; }

  function dateText(iso) {
    var d = new Date(iso + 'T00:00:00');
    try { return d.toLocaleDateString(AS.locale(), { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso; }
  }

  AS.pages.my = function () {
    var quick = [['diya', 'q_pooja', '#/catalog/pooja'], ['book', 'q_paath', '#/catalog/paath'], ['mala', 'q_jaap', '#/catalog/jaap-anushthan'],
      ['temple', 'q_temple', '#/temples'], ['person', 'q_priest', '#/priests'], ['person', 'q_acharya', '#/priests'],
      ['hotel', 'q_stay', '#/travel-stay'], ['car', 'q_travel', '#/travel-stay'], ['wallet', 'q_payments', '#/my/payments'], ['list', 'history_h', '#/my/history']];
    var saved = AS.drafts.all().map(function (d) {
      var title = d.answers.service ? AS.serviceName(d.answers.service) : t('s_draft');
      return h('article', { class: 'card pad booking' },
        h('div', { class: 'section-head' }, h('h3', null, title), ui.chip(t('s_draft'), 'plain')),
        h('p', { class: 'muted' }, t('draft_saved_on', { date: new Date(d.savedAt).toLocaleString(AS.locale()) })),
        h('div', { class: 'actions' }, h('a', { class: 'btn', href: '#/draft/' + d.id }, t('resume')),
          h('button', { type: 'button', class: 'btn outline', onclick: function () { if (window.confirm(t('confirm_delete'))) { AS.drafts.remove(d.id); AS.render(true); } } }, t('delete'))));
    });
    return ui.page(t('my_title'), null,
      ui.section(t('quick'), null, ui.grid(quick.map(function (q) { return ui.tile(q[0], t(q[1]), null, q[2]); }), 'six')),
      ui.noticeLink(),
      ui.myOrders(),
      ui.section(t('my_drafts'), null, saved.length ? ui.grid(saved, 'wide') : ui.empty(t('no_drafts'))),
      h('p', null, ui.wikiLink('booking-confirmation')));
  };
  var myDash = AS.pages.my;
  AS.pages.my = function (sub) {
    if (!sub) return myDash();
    if (sub === 'payments') return ui.myPayments();
    if (sub === 'history') return ui.myHistory();
    return null;
  };

  /* [id, phase, icon, title, what it will do] */
  var PARTNER = [
    ['requests', 7, 'list', T('New requests', 'नए अनुरोध'), T('Accept, decline or propose a change, with a response deadline.', 'समय-सीमा के भीतर स्वीकार, अस्वीकार या बदलाव सुझाएँ।')],
    ['calendar', 4, 'sun', T('Availability calendar', 'उपलब्धता कैलेंडर'), T('Free and busy times.', 'खाली और व्यस्त समय।')],
    ['profile', 4, 'person', T('Profile and documents', 'प्रोफ़ाइल और दस्तावेज़'), T('Qualifications and private document upload.', 'योग्यता और निजी दस्तावेज़ अपलोड।')],
    ['progress', 7, 'mala', T('Jaap progress entry', 'जाप प्रगति प्रविष्टि'), T('Daily completion records.', 'प्रतिदिन का पूर्णता विवरण।')],
    ['inventory', 5, 'hotel', T('Rooms, vehicles and seva', 'कमरे, वाहन और सेवा'), T('Hotel, transport and temple partners manage their own lists.', 'होटल, वाहन और मंदिर सहयोगी अपनी सूचियाँ संभालें।')],
    ['settlements', 7, 'wallet', T('Settlements', 'भुगतान निपटान'), T('Amounts due to the partner.', 'सहयोगी को देय राशि।')]
  ];

  var OPS = [
    ['users', 2, T('Users, roles and customers', 'उपयोगकर्ता, भूमिकाएँ और ग्राहक'), T('Accounts, permissions and booking history.', 'खाते, अनुमतियाँ और बुकिंग इतिहास।')],
    ['services', 2, T('Services and categories', 'सेवाएँ और श्रेणियाँ'), T('Add, edit and deactivate services without code.', 'बिना कोड सेवाएँ जोड़ें, बदलें और बंद करें।')],
    ['rituals', 3, T('Ritual configuration', 'अनुष्ठान विन्यास'), T('Procedures, team needs and Satvik, Rajasik, Tantrikokta rules.', 'विधि, दल की आवश्यकता और सात्विक, राजसिक, तंत्रोक्त नियम।')],
    ['mantras', 3, T('Mantra and Paath library', 'मंत्र और पाठ संग्रह'), T('Source, approved text, count and review.', 'स्रोत, स्वीकृत पाठ, संख्या और जाँच।')],
    ['programme', 5, T('Activities and timing', 'गतिविधियाँ और समय'), T('The activities of each Pooja or Anushthan, with their time and duration.', 'हर पूजा या अनुष्ठान की गतिविधियाँ, उनका समय और अवधि।')],
    ['festivals', 5, T('Festivals', 'त्योहार'), T('Festival dates for each year.', 'हर वर्ष की त्योहार तारीख़ें।')],
    ['media', 5, T('Videos and live links', 'वीडियो और लाइव लिंक'), T('Sample videos, live Pooja streams and live darshan links.', 'नमूना वीडियो, लाइव पूजा प्रसारण और लाइव दर्शन लिंक।')],
    ['duration', 3, T('Duration engine', 'अवधि गणना'), T('Verified rates and Jaap calculations.', 'सत्यापित गति और जाप गणना।')],
    ['samagri', 3, T('Samagri inventory', 'सामग्री भंडार'), T('Item lists, packages and checklists.', 'वस्तु सूची, पैकेज और जाँच-सूची।')],
    ['professionals', 4, T('Priests and Acharyas', 'पुजारी और आचार्य'), T('Registration, document checks, competencies and allocation.', 'पंजीकरण, दस्तावेज़ जाँच, दक्षता और नियुक्ति।')],
    ['teams', 4, T('Team needed per service', 'हर सेवा का आवश्यक दल'), T('Roles and numbers for each service.', 'हर सेवा की भूमिकाएँ और संख्या।')],
    ['temples', 5, T('Temple directory', 'मंदिर निर्देशिका'), T('Seva list, charges, rules and confirmation records.', 'सेवा सूची, शुल्क, नियम और पुष्टि अभिलेख।')],
    ['hotels', 5, T('Hotels', 'होटल'), T('Rooms, tariffs, inventory and booking status.', 'कमरे, दरें, भंडार और बुकिंग स्थिति।')],
    ['food', 5, T('Food', 'भोजन'), T('Meal packages, menus and suppliers.', 'भोजन पैकेज, मेनू और आपूर्तिकर्ता।')],
    ['transport', 5, T('Transport', 'वाहन'), T('Operators, vehicles, tariffs and drivers.', 'संचालक, वाहन, दरें और चालक।')],
    ['registrations', 8, T('Registration applications', 'पंजीकरण आवेदन'), T('Review Acharya, priest and vendor applications and check their papers.', 'आचार्य, पुजारी और विक्रेता के आवेदन और उनके पत्र जाँचें।')],
    ['partners', 7, T('Booking partners', 'बुकिंग सहयोगी'), T('Approve or stop partners who book in their own name.', 'अपने नाम पर बुकिंग करने वाले सहयोगियों को स्वीकृत या बंद करें।')],
    ['clients', 7, T('Clients, history and satisfaction', 'यजमान, इतिहास और संतुष्टि'), T('Services taken by each client and how satisfied they were.', 'हर यजमान की ली गई सेवाएँ और उनकी संतुष्टि।')],
    ['bookings', 7, T('Booking management', 'बुकिंग प्रबंधन'), T('Queues, confirmations and status history.', 'सूचियाँ, पुष्टि और स्थिति इतिहास।')],
    ['finance', 6, T('Quotations and payments', 'कोटेशन और भुगतान'), T('Quotations, payments, refunds, invoices and settlements.', 'कोटेशन, भुगतान, धन वापसी, बिल और निपटान।')],
    ['commission', 6, T('Commission and discounts (private)', 'कमीशन और छूट (निजी)'), T('Kept apart from the public settings.', 'सार्वजनिक सेटिंग से अलग रखे जाते हैं।')],
    ['reports', 7, T('Reports', 'रिपोर्ट'), T('Revenue, bookings, performance and cancellations.', 'आय, बुकिंग, प्रदर्शन और रद्दीकरण।')],
    ['wiki-editor', 3, T('Wiki editor and review', 'ज्ञानकोश संपादन और जाँच'), T('Draft, review and publish pages.', 'पृष्ठ लिखें, जाँचें और प्रकाशित करें।')],
    ['moderation', 7, T('Reviews and support', 'समीक्षा और सहायता'), T('Review moderation and support requests.', 'समीक्षा जाँच और सहायता अनुरोध।')],
    ['integrations', 6, T('Integrations', 'बाहरी सेवाएँ'), T('Off, manual or live for each outside service.', 'हर बाहरी सेवा के लिए बंद, हस्तचालित या चालू।')],
    ['audit', 2, T('Audit log', 'ऑडिट लॉग'), T('Read-only record of who changed what.', 'किसने क्या बदला, इसका केवल पढ़ने योग्य अभिलेख।')]
  ];
  var PARAMS = [
    ['master-lists', 2, T('Master lists', 'मुख्य सूचियाँ'), T('Languages, designations, Jaap types, room and vehicle types and other options.', 'भाषाएँ, पद, जाप प्रकार, कमरे व वाहन प्रकार आदि विकल्प।')],
    ['custom-fields', 2, T('Custom fields', 'अपने फ़ील्ड'), T('Create new input fields and choose where they appear.', 'नए फ़ील्ड बनाएँ और तय करें कि वे कहाँ दिखें।')],
    ['conditions', 2, T('Condition builder', 'शर्त निर्माता'), T('Show, require or price items when a condition is true.', 'शर्त पूरी होने पर फ़ील्ड दिखाएँ, अनिवार्य करें या मूल्य लगाएँ।')],
    ['service-builder', 2, T('Service builder', 'सेवा निर्माता'), T('Compose a service from modes, rules, team and Samagri.', 'माध्यम, नियम, दल और सामग्री से सेवा बनाएँ।')],
    ['wizard-layout', 2, T('Booking form layout', 'बुकिंग फ़ॉर्म क्रम'), T('Order or hide optional steps and fields.', 'वैकल्पिक चरण और फ़ील्ड का क्रम बदलें या छिपाएँ।')],
    ['duration-rules', 3, T('Duration rules', 'अवधि नियम'), T('Rates, mala rule and completion ratios.', 'गति, माला नियम और समापन अनुपात।')],
    ['price-rules', 6, T('Price, tax and commission', 'मूल्य, कर और कमीशन'), T('Calculation types, effective dates and approval.', 'गणना प्रकार, प्रभावी तारीख़ और स्वीकृति।')],
    ['policies', 6, T('Booking and cancellation policies', 'बुकिंग और रद्दीकरण नीति'), T('Advance, quotation validity, hold time and refund slabs.', 'अग्रिम, कोटेशन अवधि, रोक समय और वापसी स्तर।')],
    ['translations', 2, T('Translations', 'अनुवाद'), T('Edit text in each language and find missing text.', 'हर भाषा का पाठ बदलें और छूटा पाठ खोजें।')],
    ['contact', 8, T('WhatsApp chat button', 'व्हाट्सऐप चैट बटन'), T('The business number and message behind the chat button.', 'चैट बटन का व्यावसायिक नंबर और संदेश।')],
    ['testimonials', 8, T('Testimonials on the home page', 'होम पृष्ठ पर अनुभव'), T('Add real feedback with permission, and choose what the home page shows.', 'अनुमति सहित वास्तविक अनुभव जोड़ें और तय करें कि होम पृष्ठ पर क्या दिखे।')],
    ['registration-forms', 8, T('Registration forms', 'पंजीकरण फ़ॉर्म'), T('Reword, require, add or switch off questions and the papers to be checked.', 'प्रश्न और जाँचे जाने वाले पत्र बदलें, अनिवार्य करें, जोड़ें या बंद करें।')],
    ['legal', 7, T('Terms, disclaimer and refund rules', 'नियम, अस्वीकरण और धन वापसी नियम'), T('The agreement shown on first start, dispute steps, Bhopal jurisdiction, refund timings and ID proof.', 'पहली बार दिखने वाली सहमति, विवाद के चरण, भोपाल क्षेत्राधिकार, धन वापसी की अवधि और पहचान प्रमाण।')],
    ['templates', 7, T('Message templates', 'संदेश प्रारूप'), T('Notification text.', 'सूचना संदेश।')],
    ['switches', 2, T('Feature switches', 'सुविधा स्विच'), T('Turn modules on or off.', 'मॉड्यूल चालू या बंद करें।')],
    ['import-export', 2, T('Import and export', 'आयात और निर्यात'), T('CSV import with a check report.', 'जाँच रिपोर्ट के साथ CSV आयात।')],
    ['publish', 2, T('Preview and publish', 'पूर्वावलोकन और प्रकाशन'), T('Test a draft before it reaches devotees.', 'भक्तों तक पहुँचने से पहले ड्राफ़्ट परखें।')],
    ['versions', 2, T('Version history', 'संस्करण इतिहास'), T('See changes and return to an earlier version.', 'बदलाव देखें और पुराने संस्करण पर लौटें।')]
  ];
  AS.modules = { partner: PARTNER, ops: OPS, params: PARAMS };

  function planned(title, about, phase, backHref, backText, label) {
    return ui.page(title, L(about), h('div', { class: 'card pad' }, ui.chip(label || t('planned_phase', { n: phase }), 'warn'), h('p', null, t('planned_text'))),
      h('p', null, h('a', { href: backHref }, t('back') + ': ' + backText)));
  }

  AS.pages.partner = function (id) {
    if (id) {
      var m = PARTNER.filter(function (x) { return x[0] === id; })[0];
      if (!m) return null;
      if (Object.prototype.hasOwnProperty.call(AS.partnerViews, id)) {
        return ui.page(L(m[3]), L(m[4]), AS.partnerViews[id](), h('p', null, h('a', { href: '#/partner' }, t('back') + ': ' + t('partner_title'))));
      }
      return planned(L(m[3]), m[4], m[1], '#/partner', t('partner_title'));
    }
    return ui.page(t('partner_title'), t('partner_intro'), ui.note(t('admin_note')),
      h('div', { class: 'actions' }, h('a', { class: 'btn', href: '#/register' }, t('reg_nav')), h('a', { class: 'btn outline', href: '#/booking-partners' }, t('bp_title'))),
      ui.grid(PARTNER.map(function (x) { return ui.tile(x[2], L(x[3]), Object.prototype.hasOwnProperty.call(AS.partnerViews, x[0]) ? t('ready_demo') : t('planned_phase', { n: x[1] }), '#/partner/' + x[0]); })));
  };

  function moduleList(title, list) {
    return [h('h2', null, title), h('ul', null, list.map(function (m) {
      var ready = Object.prototype.hasOwnProperty.call(AS.adminViews, m[0]);
      return h('li', null, h('a', { href: '#/admin/' + m[0], 'aria-current': AS.route(location.hash).arg === m[0] ? 'page' : null }, h('span', null, L(m[2])),
        h('small', { class: ready ? 'ready' : null }, ready ? t('ready_demo') : m[0] === 'users' ? t('needs_db') : t('planned_phase', { n: m[1] }))));
    }))];
  }
  function adminFrame(inner) {
    return h('div', { class: 'admin' },
      h('nav', { class: 'admin-nav card', 'aria-label': t('admin_menu') }, h('a', { href: '#/admin', class: 'admin-home' }, t('admin_dash')),
        moduleList(t('group_ops'), OPS), moduleList(t('group_params'), PARAMS)),
      h('div', { class: 'admin-main' }, inner));
  }

  AS.pages.admin = function (id) {
    if (id) {
      var m = OPS.concat(PARAMS).filter(function (x) { return x[0] === id; })[0];
      if (!m) return null;
      var p = Object.prototype.hasOwnProperty.call(AS.adminViews, id)
        ? ui.page(L(m[2]), L(m[3]), AS.adminViews[id]())
        : planned(L(m[2]), m[3], m[1], '#/admin', t('admin_dash'), id === 'users' ? t('needs_db') : null);
      return { title: p.title, node: adminFrame(p.node) };
    }
    var live = AS.finance.orders.all();
    function count(s) { return live.filter(function (b) { return b.status === s; }).length; }
    var kpis = ui.grid([['kpi_new', 'under_review'], ['kpi_pay', 'payment_pending'], ['kpi_part', 'partially_confirmed'], ['kpi_conf', 'confirmed']].map(function (k) {
      return h('div', { class: 'card kpi' }, h('b', null, count(k[1])), h('span', null, t(k[0])));
    }), 'four');
    var table = h('div', { class: 'table-wrap card' }, h('table', null,
      h('thead', null, h('tr', null, ['booking_no', 'service_col', 'date', 'status_col', 'payment'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }))),
      h('tbody', null, live.slice(0, 12).map(function (b) {
        return h('tr', null, h('td', null, h('a', { href: '#/order/' + b.no }, b.no)), h('td', null, AS.serviceName(b.service)), h('td', null, b.date ? dateText(b.date) : '—'),
          h('td', null, ui.orderStatus(b.status)), h('td', null, t('pm_' + AS.finance.money(b).state)));
      }))));
    var page = ui.page(t('admin_title'), null, ui.note(t('admin_note')), kpis, ui.section(t('queue'), '#/admin/bookings', live.length ? table : ui.empty(t('no_requests'))));
    return { title: page.title, node: adminFrame(page.node) };
  };

  function choices(label, key, values, labelKey) {
    return h('fieldset', null, h('legend', null, label), h('div', { class: 'segment' }, values.map(function (v) {
      return h('button', { type: 'button', 'aria-pressed': String(AS.prefs[key] === v), 'data-focus': key + '-' + v,
        onclick: function () { AS.setPref(key, v); AS.render(true); } }, labelKey(v));
    })));
  }
  AS.pages.more = function () {
    var links = [['#/catalog/katha', 'nav_katha'], ['#/festivals', 'nav_festivals'], ['#/live-darshan', 'nav_darshan'], ['#/live-pooja', 'live_pooja_h'], ['#/temples', 'nav_temple'], ['#/online', 'nav_online'], ['#/priests', 'nav_priest'], ['#/travel-stay', 'nav_travel'],
      ['#/catalog/pooja-paath', 'nav_pooja'], ['#/catalog/jaap-anushthan', 'nav_jaap'], ['#/support', 'nav_support'], ['#/booking-partners', 'bp_title'], ['#/register', 'reg_nav'], ['#/vidhi', 'vidhi_title'], ['#/my/history', 'history_h'], ['#/terms', 'terms_title'], ['#/notices', 'notices_h']];
    return ui.page(t('more_title'), null,
      h('ul', { class: 'linklist card' }, links.map(function (l) { return h('li', null, h('a', { href: l[0] }, t(l[1]))); })),
      ui.section(t('more_settings'), null, h('div', { class: 'card pad' },
        choices(t('set_lang'), 'lang', AS.LANGUAGES.map(function (x) { return x.id; }), function (v) { return AS.LANGUAGES.filter(function (x) { return x.id === v; })[0].name; }),
        choices(t('set_theme'), 'theme', ['system', 'light', 'dark'], function (v) { return t('theme_' + v); }),
        choices(t('set_size'), 'size', AS.SIZES, function (v) { return t('size_' + v); }))),
      ui.section(t('more_areas'), null, ui.grid([ui.tile('person', t('partner_title'), t('partner_intro'), '#/partner'), ui.tile('list', t('admin_title'), t('demo'), '#/admin')])),
      ui.section(t('terms_title'), null, h('p', null, h('a', { href: '#/terms', class: 'btn outline small' }, t('read_terms')))),
      ui.section(t('privacy'), null, h('p', null, t('privacy_text'))),
      ui.section(t('about'), null, h('p', null, t('about_text', { v: AS.VERSION })), h('p', { class: 'muted' }, t('disclaimer'))));
  };
})();

;
/* ===== admin.js ===== */
/* Admin parameter screens. All edits go to the draft through cfg.edit; devotees see them only after Publish.
   DEMO: there is no real sign-in yet and changes stay on this device. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg;
  var V = AS.adminViews = {};
  var edit = null;      /* the item being edited: { screen, id, model } */
  var message = null;   /* { text, bad, items } shown once after an action */
  var picked = { list: 'cities', stage: 1, filter: '' };

  function redraw() { AS.render(true); }
  function say(text, bad, items) { message = { text: text, bad: bad, items: items || [] }; }
  function val(o, k) { return o && o[k] !== undefined ? o[k] : ''; }
  function draft() { return cfg.draft(); }

  function frame() {
    var kids = Array.prototype.slice.call(arguments);
    var m = message; message = null;
    var dirty = cfg.dirty();
    return [
      h('div', { class: 'draftbar card ' + (dirty ? 'dirty' : '') },
        h('span', null, dirty ? t('draft_pending') : t('draft_clean', { n: cfg.version() })),
        h('a', { href: '#/admin/publish', class: 'btn small' }, t('go_publish'))),
      m ? h('div', { class: 'note ' + (m.bad ? 'bad' : 'good'), role: m.bad ? 'alert' : 'status' }, h('p', null, m.text),
        m.items.length ? h('ul', null, m.items.slice(0, 30).map(function (x) { return h('li', null, x); })) : null) : null,
      kids];
  }
  function problemText(p) { return t(p.key) + (p.at ? ' (' + p.at + ')' : '') + (p.row ? ' — ' + t('row') + ' ' + p.row : ''); }

  function button(label, fn, cls, focus) { return h('button', { type: 'button', class: 'btn ' + (cls || 'outline small'), 'data-focus': focus || null, onclick: fn }, label); }
  function open(screen, id, model) { edit = { screen: screen, id: id, model: cfg.copy(model) }; redraw(); var el = document.getElementById('editor'); if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' }); } }
  function close() { edit = null; redraw(); }

  /* form pieces bound to a plain object */
  var serial = 0;
  function input(label, obj, key, attrs) {
    var id = 'a' + (++serial), a = attrs || {};
    var el = h(a.area ? 'textarea' : 'input', { id: id, type: a.area ? null : (a.type || 'text'), maxlength: a.max || '200', rows: a.area ? '4' : null, autocomplete: 'off', disabled: a.disabled });
    el.value = val(obj, key);
    el.addEventListener('input', function () { obj[key] = el.value; });
    return h('div', { class: 'q' }, h('label', { for: id }, label), el);
  }
  /* English and Hindi in view; Russian, Spanish and French in a fold that opens when any is filled */
  function pair(label, obj, attrs) {
    var more = AS.LANGUAGES.filter(function (x) { return AS.EXTRA.indexOf(x.id) >= 0; });
    var filled = more.some(function (x) { return obj && obj[x.id]; });
    return [h('div', { class: 'pair' }, input(label + ' (English)', obj, 'en', attrs), input(label + ' (हिंदी)', obj, 'hi', attrs)),
      h('details', { class: 'card faq more-lang', open: filled }, h('summary', null, label + ' · Русский, Español, Français'),
        more.map(function (x) { return input(label + ' (' + x.name + ')', obj, x.id, attrs); }))];
  }
  function select(label, obj, key, options, after, disabled) {
    var id = 'a' + (++serial);
    var el = h('select', { id: id, disabled: disabled }, options.map(function (o) { return h('option', { value: o[0], selected: String(val(obj, key)) === String(o[0]) }, o[1]); }));
    el.addEventListener('change', function () { obj[key] = el.value; if (after) after(); });
    return h('div', { class: 'q' }, h('label', { for: id }, label), el);
  }
  function tick(label, obj, key, disabled) {
    var el = h('input', { type: 'checkbox', checked: !!obj[key], disabled: disabled });
    el.addEventListener('change', function () { obj[key] = el.checked; });
    return h('label', { class: 'tick' }, el, h('span', null, label));
  }
  function ticks(label, obj, key, options) {
    return h('fieldset', { class: 'q' }, h('legend', null, label), h('div', { class: 'ticks' }, options.map(function (o) {
      var el = h('input', { type: 'checkbox', checked: obj[key].indexOf(o[0]) >= 0 });
      el.addEventListener('change', function () {
        obj[key] = obj[key].filter(function (v) { return v !== o[0]; });
        if (el.checked) obj[key].push(o[0]);
      });
      return h('label', { class: 'tick' }, el, h('span', null, o[1]));
    })));
  }
  function pairs(items, labelKey) { return items.map(function (x) { return [x.id, L(x[labelKey || 'label'])]; }); }
  function editor(title, body, onSave, extra) {
    return h('form', { class: 'card pad editor', id: 'editor', tabindex: '-1', novalidate: true, onsubmit: function (e) { e.preventDefault(); onSave(); } },
      h('h2', null, title), body, h('div', { class: 'actions' }, h('button', { type: 'submit', class: 'btn' }, t('save_to_draft')), button(t('cancel'), close, 'outline'), extra || null));
  }
  function table(heads, rows) {
    return h('div', { class: 'table-wrap card' }, h('table', null,
      h('thead', null, h('tr', null, heads.map(function (x) { return h('th', { scope: 'col' }, x); }))),
      h('tbody', null, rows.map(function (r) { return h('tr', null, r.map(function (c) { return h('td', null, c); })); }))));
  }
  function stateChip(on) { return ui.chip(on ? t('active') : t('inactive'), on ? 'ok' : 'warn'); }
  function missing(o) { return !o.hi || !o.hi.trim() ? ui.chip(t('no_hindi'), 'warn') : null; }
  /* an added language is kept only when it has text, so unchanged items stay unchanged */
  function clean(o) {
    var out = { en: String(o.en || '').trim(), hi: String(o.hi || '').trim() };
    AS.EXTRA.forEach(function (x) { var v = String(o[x] || '').trim(); if (v) out[x] = v; });
    return out;
  }

  /* ---------- services and categories ---------- */
  V['services'] = V['service-builder'] = function () {
    var d = draft(), l = d.lists;
    var form = null;
    if (edit && edit.screen === 'service') {
      var s = edit.model;
      form = editor(edit.id ? t('edit_item') : t('add_service'), [
        pair(t('name'), s.name), pair(t('description'), s.about, { area: true, max: '400' }),
        select(t('category'), s, 'category', pairs(d.categories, 'name')),
        ticks(t('modes'), s, 'modes', pairs(l.modes.options)),
        ticks(t('ritual_modes_label'), s, 'ritualModes', pairs(l.ritual_modes.options)),
        ticks(t('ritual_types_label'), s, 'ritualTypes', pairs(l.ritual_types.options)),
        ui.note(t('restricted_hint')),
        tick(t('active'), s, 'active')
      ], function () {
        s.name = clean(s.name); s.about = clean(s.about);
        if (!s.name.en || !s.about.en) { say(t('chk_no_english'), true); redraw(); return; }
        if (s.active && (!s.modes.length || !s.ritualModes.length || !s.ritualTypes.length)) { say(t('chk_service_empty'), true); redraw(); return; }
        var isNew = !edit.id;
        if (isNew) s.id = cfg.makeId(s.name.en, d.services.map(function (x) { return x.id; })).replace(/_/g, '-');
        if (isNew) { s.samagri = []; s.ritual = cfg.emptyRitual(); s.team = [{ role: 'main_priest', min: 1, max: 1, mandatory: true, perPerformer: false }]; s.schedule = []; s.totalMinutes = 0; s.scheduleSample = false; s.premium = cfg.emptyPremium(); }
        cfg.edit(isNew ? 'Service added' : 'Service changed', s.id, function (c) {
          if (isNew) c.services.push(s); else c.services = c.services.map(function (x) { return x.id === s.id ? s : x; });
        });
        say(t('saved_draft')); close();
      });
    }
    var catForm = null;
    if (edit && edit.screen === 'category') {
      var k = edit.model;
      catForm = editor(edit.id ? t('edit_item') : t('add_category'), [
        pair(t('name'), k.name), pair(t('description'), k.note),
        select(t('menu_group'), k, 'group', [['pooja-paath', t('nav_pooja')], ['jaap-anushthan', t('nav_jaap')]]),
        select(t('icon'), k, 'icon', ['diya', 'book', 'mala', 'kalash', 'havan', 'temple', 'star', 'gift'].map(function (x) { return [x, x]; })),
        tick(t('active'), k, 'active')
      ], function () {
        k.name = clean(k.name); k.note = clean(k.note);
        if (!k.name.en || !k.note.en) { say(t('chk_no_english'), true); redraw(); return; }
        var isNew = !edit.id;
        if (isNew) k.id = cfg.makeId(k.name.en, d.categories.map(function (x) { return x.id; }));
        cfg.edit(isNew ? 'Category added' : 'Category changed', k.id, function (c) {
          if (isNew) c.categories.push(k); else c.categories = c.categories.map(function (x) { return x.id === k.id ? k : x; });
        });
        say(t('saved_draft')); close();
      });
    }
    return frame(form, catForm,
      h('div', { class: 'section-head' }, h('h2', null, t('services_h')), button(t('add_service'), function () {
        open('service', null, { id: '', category: d.categories[0].id, name: { en: '', hi: '' }, about: { en: '', hi: '' }, modes: [], ritualModes: [], ritualTypes: ['satvik'], active: true });
      }, 'small')),
      table([t('name'), t('category'), t('state_col'), ''], d.services.map(function (x) {
        var cat = cfg.byId(d.categories, x.category);
        return [[L(x.name), ' ', missing(x.name)], cat ? L(cat.name) : x.category, stateChip(x.active), button(t('edit'), function () { open('service', x.id, x); }, null, 'svc-' + x.id)];
      })),
      h('div', { class: 'section-head section' }, h('h2', null, t('categories_h')), button(t('add_category'), function () {
        open('category', null, { id: '', group: 'pooja-paath', icon: 'diya', name: { en: '', hi: '' }, note: { en: '', hi: '' }, active: true });
      }, 'small')),
      table([t('name'), t('state_col'), ''], d.categories.map(function (x) {
        return [[L(x.name), ' ', missing(x.name)], stateChip(x.active), button(t('edit'), function () { open('category', x.id, x); }, null, 'cat-' + x.id)];
      })));
  };

  /* ---------- master lists ---------- */
  function moveOption(listId, i, by) {
    cfg.edit('List order changed', listId, function (c) {
      var o = c.lists[listId].options, j = i + by;
      if (j < 0 || j >= o.length) return;
      var x = o[i]; o[i] = o[j]; o[j] = x;
    });
    redraw();
  }
  function listPicker(d) {
    if (!Object.prototype.hasOwnProperty.call(d.lists, picked.list)) picked.list = Object.keys(d.lists)[0];
    return select(t('choose_list'), picked, 'list', Object.keys(d.lists).map(function (k) { return [k, L(d.lists[k].label) + ' (' + d.lists[k].options.length + ')']; }), function () { edit = null; redraw(); });
  }
  V['master-lists'] = function () {
    var d = draft(), picker = listPicker(d), id = picked.list, list = d.lists[id];
    var parents = list.parentList ? d.lists[list.parentList].options : list.parentServices ? d.services.filter(function (s) { return s.category === 'special'; }).map(function (s) { return { id: s.id, label: s.name }; }) : null;
    var form = null;
    if (edit && edit.screen === 'option') {
      var o = edit.model;
      form = editor(edit.id ? t('edit_item') : t('add_option'), [
        pair(t('name'), o.label),
        parents ? select(t('belongs_to'), o, 'parent', pairs(parents)) : null,
        list.numeric && o.id !== 'custom' ? input(t('number_value'), o, 'value') : null,
        tick(t('active'), o, 'active')
      ], function () {
        o.label = clean(o.label);
        if (!o.label.en) { say(t('chk_no_english'), true); redraw(); return; }
        if (list.numeric && o.id !== 'custom') {
          o.value = Number(o.value);
          if (!(o.value > 0 && Math.floor(o.value) === o.value)) { say(t('err_number'), true); redraw(); return; }
        }
        var isNew = !edit.id;
        if (isNew) o.id = cfg.makeId(o.label.en, list.options.map(function (x) { return x.id; }));
        cfg.edit(isNew ? 'Option added' : 'Option changed', id + ' / ' + o.id, function (c) {
          var l = c.lists[id];
          if (isNew) l.options.push(o); else l.options = l.options.map(function (x) { return x.id === o.id ? o : x; });
        });
        say(t('saved_draft')); close();
      }, edit.id && !cfg.wasPublished('option', edit.id, id) ? button(t('delete'), function () {
        var gone = edit.id;
        cfg.edit('Option deleted', id + ' / ' + gone, function (c) { c.lists[id].options = c.lists[id].options.filter(function (x) { return x.id !== gone; }); });
        close();
      }, 'outline') : null);
    }
    var newList = null;
    if (edit && edit.screen === 'list') {
      var n = edit.model;
      newList = editor(t('add_list'), [pair(t('name'), n.label)], function () {
        n.label = clean(n.label);
        if (!n.label.en) { say(t('chk_no_english'), true); redraw(); return; }
        var key = cfg.makeId(n.label.en, Object.keys(d.lists));
        cfg.edit('List created', key, function (c) { c.lists[key] = { label: n.label, system: false, options: [] }; });
        picked.list = key; say(t('list_created')); close();
      });
    }
    return frame(picker,
      h('div', { class: 'actions' }, button(t('add_option'), function () { open('option', null, { id: '', label: { en: '', hi: '' }, active: true, parent: parents && parents[0] ? parents[0].id : undefined }); }, 'small'),
        button(t('add_list'), function () { open('list', null, { label: { en: '', hi: '' } }); })),
      newList, form,
      table([t('name'), parents ? t('belongs_to') : t('key'), t('state_col'), t('order'), ''], list.options.map(function (o, i) {
        var p = parents ? cfg.byId(parents, o.parent) : null;
        return [[L(o.label), ' ', missing(o.label)], parents ? (p ? L(p.label) : o.parent) : o.id, stateChip(o.active),
          h('span', { class: 'updown' }, button('↑', function () { moveOption(id, i, -1); }, 'outline small', 'up-' + o.id), button('↓', function () { moveOption(id, i, 1); }, 'outline small', 'dn-' + o.id)),
          button(t('edit'), function () { open('option', o.id, o); }, null, 'opt-' + o.id)];
      })),
      ui.note(t('deactivate_hint')));
  };

  /* ---------- custom fields ---------- */
  function stageOptions() { var out = []; for (var i = 1; i <= cfg.STAGES; i++) out.push([i, i + '. ' + t('st_' + i)]); return out; }
  function typeOptions() { return cfg.TYPES.map(function (x) { return [x, t('type_' + x)]; }); }
  V['custom-fields'] = function () {
    var d = draft(), form = null;
    if (edit && edit.screen === 'field') {
      var f = edit.model, isChoice = f.type === 'single' || f.type === 'multi';
      var usedType = !!edit.id && (f.system || cfg.wasPublished('fields', edit.id));
      form = editor(edit.id ? t('edit_item') : t('add_field'), [
        pair(t('question'), f.label), pair(t('help_text'), f.help),
        cfg.SPECIAL.indexOf(f.type) >= 0 ? null : select(t('answer_type'), f, 'type', typeOptions(), redraw, usedType),
        f.system ? null : select(t('stage_label'), f, 'step', stageOptions()),
        isChoice ? select(t('choices_from'), f, 'list', [['', t('choices_new')]].concat(Object.keys(d.lists).map(function (k) { return [k, L(d.lists[k].label)]; })), redraw, f.system) : null,
        isChoice && !f.list ? input(t('choices_lines'), f, 'ownChoices', { area: true, max: '3000' }) : null,
        f.type === 'integer' || f.type === 'decimal' ? h('div', { class: 'pair' }, input(t('minimum'), f, 'min'), input(t('maximum'), f, 'max')) : null,
        f.type === 'text' || f.type === 'longtext' ? input(t('max_length'), f, 'maxLength') : null,
        tick(t('required'), f, 'required', f.locked), tick(t('active'), f, 'active', f.locked), tick(t('private_hint'), f, 'sensitive', f.locked),
        h('h3', null, t('applies_to')), h('p', { class: 'muted' }, t('applies_hint')),
        f.locked ? null : [ticks(t('modes'), f, 'modes', pairs(d.lists.modes.options)), ticks(t('categories_h'), f, 'categories', pairs(d.categories, 'name')), ticks(t('services_h'), f, 'services', pairs(d.services, 'name'))]
      ], function () {
        f.label = clean(f.label); f.help = clean(f.help); f.step = Number(f.step);
        if (!f.label.en) { say(t('chk_no_english'), true); redraw(); return; }
        var bad = null;
        ['min', 'max', 'maxLength'].forEach(function (k) {
          if (f[k] === '' || f[k] === undefined) delete f[k];
          else if (isNaN(Number(f[k]))) bad = 'err_number';
          else f[k] = Number(f[k]);
        });
        if (!bad && f.min !== undefined && f.max !== undefined && f.min > f.max) bad = 'chk_min_max';
        if (bad) { say(t(bad), true); redraw(); return; }
        if (f.type === 'longtext' && !f.maxLength) f.maxLength = 500;
        if (f.type === 'text' && !f.maxLength) f.maxLength = 150;
        var isNew = !edit.id, newList = null;
        if (isNew) f.id = cfg.makeId(f.label.en, d.fields.map(function (x) { return x.id; }));
        if ((f.type === 'single' || f.type === 'multi') && !f.list) {
          var options = [];
          String(f.ownChoices || '').split('\n').forEach(function (line) {
            var parts = line.split('|'), en = (parts[0] || '').trim();
            if (en) options.push({ id: cfg.makeId(en, options.map(function (o) { return o.id; })), label: clean({ en: en, hi: parts[1], ru: parts[2], es: parts[3], fr: parts[4] }), active: true });
          });
          if (!options.length) { say(t('chk_empty_list'), true); redraw(); return; }
          var key = cfg.makeId(f.id + '_choices', Object.keys(d.lists));
          newList = { key: key, value: { label: clean(f.label), system: false, options: options } };
          f.list = key;
        }
        if (f.type !== 'single' && f.type !== 'multi' && f.type !== 'service') delete f.list;
        delete f.ownChoices;
        if (!f.help.en && !f.help.hi) delete f.help; /* an unchanged question must stay unchanged */
        if (isNew) f.order = d.fields.reduce(function (m, x) { return x.step === f.step ? Math.max(m, x.order) : m; }, 0) + 10;
        cfg.edit(isNew ? 'Field added' : 'Field changed', f.id, function (c) {
          if (newList) c.lists[newList.key] = newList.value;
          if (isNew) c.fields.push(f); else c.fields = c.fields.map(function (x) { return x.id === f.id ? f : x; });
        });
        picked.stage = f.step; say(t('saved_draft')); close();
      }, edit.id && !f.system && !cfg.wasPublished('fields', edit.id) ? button(t('delete'), function () {
        var gone = edit.id;
        cfg.edit('Field deleted', gone, function (c) { c.fields = c.fields.filter(function (x) { return x.id !== gone; }); });
        close();
      }, 'outline') : null);
    }
    var stagePick = select(t('stage_label'), picked, 'stage', stageOptions(), function () { picked.stage = Number(picked.stage); edit = null; redraw(); });
    var rows = d.fields.filter(function (x) { return x.step === Number(picked.stage); }).sort(function (a, b) { return a.order - b.order; });
    return frame(stagePick,
      h('div', { class: 'actions' }, button(t('add_field'), function () {
        open('field', null, { id: '', step: Number(picked.stage), type: 'text', label: { en: '', hi: '' }, help: { en: '', hi: '' }, required: false, locked: false, system: false, active: true, sensitive: false, modes: [], categories: [], services: [], list: '', ownChoices: '' });
      }, 'small')),
      form,
      table([t('question'), t('answer_type'), t('state_col'), ''], rows.map(function (f) {
        return [[L(f.label), ' ', missing(f.label), f.system ? null : ui.chip(t('custom_tag'), 'plain')], cfg.SPECIAL.indexOf(f.type) >= 0 ? t('type_library') : t('type_' + f.type),
          [stateChip(f.active), f.required ? ui.chip(t('required'), 'plain') : null],
          button(t('edit'), function () { var m = cfg.copy(f); if (!m.help) m.help = { en: '', hi: '' }; open('field', f.id, m); }, null, 'fld-' + f.id)];
      })));
  };

  /* ---------- form layout ---------- */
  function swapOrder(a, b) {
    cfg.edit('Field order changed', a + ' / ' + b, function (c) {
      var x = cfg.byId(c.fields, a), y = cfg.byId(c.fields, b), o = x.order; x.order = y.order; y.order = o;
    });
    redraw();
  }
  V['wizard-layout'] = function () {
    var d = draft(), out = [];
    for (var n = 1; n <= cfg.STAGES; n++) {
      var rows = d.fields.filter(function (x) { return x.step === n; }).sort(function (a, b) { return a.order - b.order; });
      out.push(h('div', { class: 'card pad section' }, h('h2', null, n + '. ' + t('st_' + n)), h('ul', { class: 'lines' }, rows.map(function (f, i) {
        return h('li', null, h('span', { class: f.active ? null : 'muted' }, L(f.label)), h('span', { class: 'updown' },
          button('↑', function () { if (i > 0) swapOrder(f.id, rows[i - 1].id); }, 'outline small', 'lu-' + f.id),
          button('↓', function () { if (i < rows.length - 1) swapOrder(f.id, rows[i + 1].id); }, 'outline small', 'ld-' + f.id),
          f.locked ? ui.chip(t('locked'), 'plain') : button(f.active ? t('hide') : t('show'), function () {
            cfg.edit(f.active ? 'Field hidden' : 'Field shown', f.id, function (c) { var x = cfg.byId(c.fields, f.id); x.active = !x.active; });
            redraw();
          }, 'outline small', 'lh-' + f.id)));
      }))));
    }
    return frame(out);
  };

  /* ---------- conditions ---------- */
  function factOptions(d) { return [['category', t('category')]].concat(d.fields.map(function (f) { return [f.id, f.step + '. ' + L(f.label)]; })); }
  function valuesFor(d, fact) {
    if (fact === 'category') return pairs(d.categories, 'name');
    var f = cfg.byId(d.fields, fact);
    if (!f) return null;
    if (f.type === 'service') return pairs(d.services, 'name');
    if (f.type === 'mantra') return pairs(d.mantras, 'name');
    if (f.type === 'paath') return pairs(d.paaths, 'name');
    if (f.type === 'yesno') return [['yes', t('yes')], ['no', t('no')]];
    if ((f.type === 'single' || f.type === 'multi') && d.lists[f.list]) return pairs(d.lists[f.list].options);
    return null;
  }
  function describe(d, r) {
    var tests = r.tests.map(function (x) {
      var f = factOptions(d).filter(function (o) { return o[0] === x.fact; })[0];
      var options = valuesFor(d, x.fact) || [];
      var shown = [].concat(x.value === undefined ? [] : x.value).map(function (v) { var o = options.filter(function (p) { return p[0] === v; })[0]; return o ? o[1] : v; }).join(', ');
      return (f ? f[1] : x.fact) + ' ' + t('op_' + x.op) + ' ' + (x.op === 'empty' || x.op === 'notempty' ? '' : shown);
    }).join(' ' + t(r.match === 'any' ? 'or_word' : 'and_word') + ' ');
    var effects = r.effects.map(function (e) { var f = cfg.byId(d.fields, e.field); return t('effect_' + e.action) + ': ' + (f ? L(f.label) : e.field); }).join('; ');
    return [h('div', null, h('strong', null, L(r.name))), h('div', { class: 'muted' }, t('when_word') + ' ' + tests), h('div', null, t('then_word') + ' ' + effects)];
  }
  V['conditions'] = function () {
    var d = draft(), form = null;
    if (edit && edit.screen === 'rule') {
      var r = edit.model;
      form = editor(edit.id ? t('edit_item') : t('add_rule'), [
        pair(t('name'), r.name),
        select(t('match_label'), r, 'match', [['all', t('match_all')], ['any', t('match_any')]]),
        h('h3', null, t('when_word')),
        r.tests.map(function (x, i) {
          var options = valuesFor(d, x.fact), many = x.op === 'in' || x.op === 'notin', none = x.op === 'empty' || x.op === 'notempty';
          var valueNode = null;
          if (!none && options && many) { if (!Array.isArray(x.value)) x.value = x.value ? [x.value] : []; valueNode = ticks(t('value'), x, 'value', options); }
          else if (!none && options) { if (Array.isArray(x.value)) x.value = x.value[0] || ''; if (!options.some(function (o) { return o[0] === x.value; })) x.value = options[0] ? options[0][0] : ''; valueNode = select(t('value'), x, 'value', options); }
          else if (!none) { if (many && !Array.isArray(x.value)) x.value = x.value ? [x.value] : []; if (!many) valueNode = input(t('value'), x, 'value'); else { var box = { v: x.value.join(', ') }; var node = input(t('value_many'), box, 'v'); node.addEventListener('input', function () { x.value = box.v.split(',').map(function (s) { return s.trim(); }).filter(Boolean); }); valueNode = node; } }
          return h('div', { class: 'rule-row' },
            select(t('fact'), x, 'fact', factOptions(d), function () { x.value = ''; redraw(); }),
            select(t('operator'), x, 'op', cfg.OPS.map(function (o) { return [o, t('op_' + o)]; }), redraw),
            valueNode, r.tests.length > 1 ? button(t('remove'), function () { r.tests.splice(i, 1); redraw(); }) : null);
        }),
        button(t('add_test'), function () { r.tests.push({ fact: 'mode', op: 'eq', value: '' }); redraw(); }),
        h('h3', null, t('then_word')),
        r.effects.map(function (e, i) {
          return h('div', { class: 'rule-row' },
            select(t('effect'), e, 'action', cfg.EFFECTS.map(function (a) { return [a, t('effect_' + a)]; })),
            select(t('question'), e, 'field', d.fields.map(function (f) { return [f.id, f.step + '. ' + L(f.label)]; })),
            r.effects.length > 1 ? button(t('remove'), function () { r.effects.splice(i, 1); redraw(); }) : null);
        }),
        button(t('add_effect'), function () { r.effects.push({ action: 'show', field: d.fields[1].id }); redraw(); }),
        tick(t('active'), r, 'active')
      ], function () {
        r.name = clean(r.name);
        var isNew = !edit.id;
        if (isNew) r.id = cfg.makeId(r.name.en, d.conditions.map(function (x) { return x.id; }));
        /* check the whole draft with this rule in it, and keep only problems about this rule */
        var trial = cfg.copy(d);
        if (isNew) trial.conditions.push(r); else trial.conditions = trial.conditions.map(function (x) { return x.id === r.id ? r : x; });
        var before = cfg.validate(d).errors.map(problemText);
        var problems = cfg.validate(trial).errors.map(problemText).filter(function (p) { return before.indexOf(p) < 0; });
        if (problems.length) { say(t('fix_errors'), true, problems); redraw(); return; }
        cfg.edit(isNew ? 'Condition added' : 'Condition changed', r.id, function (c) { c.conditions = trial.conditions; });
        say(t('saved_draft')); close();
      }, edit.id && !cfg.wasPublished('conditions', edit.id) ? button(t('delete'), function () {
        var gone = edit.id;
        cfg.edit('Condition deleted', gone, function (c) { c.conditions = c.conditions.filter(function (x) { return x.id !== gone; }); });
        close();
      }, 'outline') : null);
    }
    return frame(h('div', { class: 'actions' }, button(t('add_rule'), function () {
      open('rule', null, { id: '', name: { en: '', hi: '' }, active: true, match: 'all', tests: [{ fact: 'mode', op: 'eq', value: 'home' }], effects: [{ action: 'require', field: 'access_notes' }] });
    }, 'small')), ui.note(t('show_hint')), form,
      table([t('rule_col'), t('state_col'), ''], d.conditions.map(function (r) {
        return [describe(d, r), stateChip(r.active), button(t('edit'), function () { open('rule', r.id, r); }, null, 'rul-' + r.id)];
      })));
  };

  /* the built-in wording of a screen text, in every language that has it */
  function builtText(key) {
    var out = { en: AS.S[key][0], hi: AS.S[key][1] };
    AS.EXTRA.forEach(function (x) { if (AS.SX[x][key]) out[x] = AS.SX[x][key]; });
    return out;
  }

  /* ---------- text and translations ---------- */
  V['translations'] = function () {
    var d = draft(), form = null;
    if (edit && edit.screen === 'text') {
      var model = edit.model, key = edit.id;
      form = editor(key, [pair(t('text_label'), model, { area: true, max: '600' }), h('p', { class: 'muted' }, t('placeholder_hint'))], function () {
        var v = clean(model), trial = cfg.copy(d);
        trial.text[key] = v;
        var problems = cfg.validate(trial).errors.filter(function (p) { return p.at === 'text ' + key; });
        if (problems.length) { say(t('fix_errors'), true, problems.map(problemText)); redraw(); return; }
        var same = v.en === AS.S[key][0] && v.hi === AS.S[key][1] && AS.EXTRA.every(function (x) { return (v[x] || '') === (AS.SX[x][key] || ''); });
        cfg.edit('Text changed', key, function (c) { if (same) delete c.text[key]; else c.text[key] = v; });
        say(t('saved_draft')); close();
      }, d.text[key] ? button(t('use_builtin'), function () { cfg.edit('Text reset', key, function (c) { delete c.text[key]; }); close(); }, 'outline') : null);
    }
    var list = h('div');
    function drawList() {
      var needle = picked.filter.toLowerCase();
      var keys = Object.keys(AS.S).filter(function (k) {
        var v = d.text[k] || builtText(k);
        return !needle || [k].concat(Object.keys(v).map(function (x) { return v[x]; })).join(' ').toLowerCase().indexOf(needle) >= 0;
      });
      list.textContent = '';
      list.appendChild(h('p', { class: 'muted' }, t('text_count', { n: keys.length, shown: Math.min(keys.length, 40) })));
      list.appendChild(table(['English', 'हिंदी', ''], keys.slice(0, 40).map(function (k) {
        var v = d.text[k] || builtText(k);
        return [v.en, [v.hi, d.text[k] ? ui.chip(t('changed_tag'), 'warn') : null], button(t('edit'), function () { open('text', k, v); }, null, 'txt-' + k)];
      })));
    }
    var search = input(t('search_text'), picked, 'filter');
    search.addEventListener('input', drawList);
    drawList();
    var gaps = cfg.validate(d).warnings.filter(function (w) { return w.key === 'chk_no_hindi'; });
    var progress = h('div', { class: 'card pad' }, h('h2', null, t('lang_progress_h')), table([t('set_lang'), t('lang_ui_left'), t('lang_content_left')], AS.coverage(d).map(function (x) {
      return [x.name, String(x.uiMissing) + ' / ' + x.uiTotal, String(x.contentMissing) + ' / ' + x.contentTotal];
    })), h('p', { class: 'muted' }, t('lang_progress_note')));
    return frame(progress, gaps.length ? h('div', { class: 'note' }, h('p', null, t('missing_hindi', { n: gaps.length })), h('ul', null, gaps.slice(0, 20).map(function (w) { return h('li', null, w.at); }))) : ui.note(t('no_missing_hindi')),
      search, form, list);
  };

  /* ---------- feature switches ---------- */
  V['switches'] = function () {
    var d = draft();
    return frame(ui.note(t('switch_hint')), h('div', { class: 'card pad' }, h('ul', { class: 'lines' }, cfg.SWITCHES.map(function (k) {
      var on = d.switches[k] !== false;
      return h('li', null, h('span', null, t('sw_' + k)), h('button', { type: 'button', class: 'switch', role: 'switch', 'aria-checked': String(on), 'aria-label': t('sw_' + k), 'data-focus': 'sw-' + k, onclick: function () {
        cfg.edit('Feature switched ' + (on ? 'off' : 'on'), k, function (c) { c.switches[k] = !on; });
        redraw();
      } }, on ? t('on_word') : t('off_word')));
    }))));
  };

  /* ---------- import and export ---------- */
  function download(name, type, text) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = h('a', { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function filePick(label, accept, done) {
    var id = 'a' + (++serial);
    var el = h('input', { type: 'file', id: id, accept: accept });
    el.addEventListener('change', function () {
      var file = el.files && el.files[0];
      if (!file) return;
      if (file.size > 1500000) { say(t('csv_big'), true); redraw(); return; }
      var reader = new FileReader();
      reader.onload = function () { done(String(reader.result)); };
      reader.onerror = function () { say(t('chk_file'), true); redraw(); };
      reader.readAsText(file);
    });
    return h('div', { class: 'q' }, h('label', { for: id }, label), el);
  }
  V['import-export'] = function () {
    var d = draft(), picker = listPicker(d), id = picked.list;
    return frame(
      h('div', { class: 'card pad' }, h('h2', null, t('csv_h')), picker, h('p', { class: 'muted' }, t('csv_hint')),
        h('div', { class: 'actions' }, button(t('export_csv'), function () {
          var l = draft().lists[id];
          download('setu-' + id + '.csv', 'text/csv;charset=utf-8', '\ufeff' + cfg.toCsv([['id', 'english', 'hindi', 'parent', 'active', 'value', 'russian', 'spanish', 'french']].concat(l.options.map(function (o) { return [o.id, o.label.en, o.label.hi, o.parent || '', o.active ? 'yes' : 'no', o.value || '', o.label.ru || '', o.label.es || '', o.label.fr || '']; }))));
        })),
        filePick(t('import_csv'), '.csv,text/csv', function (text) {
          var c = draft(), l = c.lists[id];
          var res = cfg.mergeCsv(l, text, l.parentList ? c.lists[l.parentList].options.map(function (o) { return o.id; }) : l.parentServices ? c.services.map(function (s) { return s.id; }) : []);
          if (!res.ok) say(t('import_failed'), true, res.problems.map(problemText));
          else { cfg.edit('CSV imported', id, function (x) { x.lists[id].options = res.options; }); say(t('import_done', { added: res.added, updated: res.updated })); }
          redraw();
        })),
      h('div', { class: 'card pad section' }, h('h2', null, t('json_h')), h('p', { class: 'muted' }, t('json_hint')),
        h('div', { class: 'actions' }, button(t('export_json'), function () { download('setu-settings-draft.json', 'application/json', JSON.stringify(draft(), null, 1)); })),
        filePick(t('import_json'), '.json,application/json', function (text) {
          var res = cfg.importConfig(text);
          if (!res.ok) say(t('import_failed'), true, res.errors.map(problemText)); else say(t('saved_draft'));
          redraw();
        })));
  };

  /* ---------- preview and publish ---------- */
  var note = { text: '' };
  V['publish'] = function () {
    var result = cfg.validate(draft()), changes = cfg.diff();
    return frame(
      h('h2', null, t('changes_h')),
      changes.length ? table([t('area'), t('key'), t('change')], changes.map(function (c) { return [t('area_' + c.area), c.id, t('ch_' + c.change)]; })) : ui.empty(t('chk_nothing')),
      h('h2', { class: 'section' }, t('checks_h')),
      result.errors.length ? h('div', { class: 'note bad' }, h('p', null, t('errors_block')), h('ul', null, result.errors.slice(0, 40).map(function (p) { return h('li', null, problemText(p)); }))) : h('div', { class: 'note good' }, h('p', null, t('checks_ok'))),
      result.warnings.length ? h('div', { class: 'note' }, h('p', null, t('warnings_h', { n: result.warnings.length })), h('ul', null, result.warnings.slice(0, 20).map(function (p) { return h('li', null, problemText(p)); }))) : null,
      h('div', { class: 'card pad section' },
        h('h2', null, t('preview_h')), h('p', { class: 'muted' }, t('preview_hint')),
        h('div', { class: 'actions' }, button(t('start_preview'), function () {
          if (cfg.validate(draft()).errors.length) { say(t('errors_block'), true); redraw(); return; }
          cfg.preview = true; AS.wizard.reset(); location.hash = '#/book';
        }, 'outline')),
        h('h2', null, t('publish_h')), input(t('publish_note'), note, 'text'),
        h('div', { class: 'actions' },
          h('button', { type: 'button', class: 'btn', disabled: !changes.length || result.errors.length > 0, onclick: function () {
            var res = cfg.publish(note.text);
            if (res.ok) { note.text = ''; edit = null; say(t('published_ok', { n: res.n })); } else say(t('errors_block'), true, res.errors.map(problemText));
            redraw();
          } }, t('publish_btn')),
          h('button', { type: 'button', class: 'btn outline', disabled: !changes.length, onclick: function () {
            if (window.confirm(t('confirm_discard'))) { cfg.discard(); edit = null; say(t('discarded')); redraw(); }
          } }, t('discard_btn')))));
  };

  V['versions'] = function () {
    var all = cfg.versions().slice().reverse();
    return frame(ui.note(t('versions_hint')),
      table([t('version_col'), t('date'), t('publish_note'), ''], all.map(function (v) {
        return [[String(v.n), v.n === cfg.version() ? ui.chip(t('live_tag'), 'ok') : null], new Date(v.at).toLocaleString(), v.note,
          v.n === cfg.version() ? '' : button(t('restore'), function () {
            if (cfg.dirty() && !window.confirm(t('confirm_discard'))) return;
            cfg.restore(v.n); edit = null; say(t('restored', { n: v.n })); location.hash = '#/admin/publish';
          }, null, 'ver-' + v.n)];
      })),
      h('div', { class: 'card pad section' }, h('h2', null, t('reset_h')), h('p', { class: 'muted' }, t('reset_hint')),
        button(t('reset_btn'), function () { if (window.confirm(t('confirm_reset'))) { cfg.reset(); AS.wizard.reset(); edit = null; say(t('reset_done')); redraw(); } }, 'outline')));
  };

  V['audit'] = function () {
    var rows = cfg.audit();
    return frame(ui.note(t('audit_demo')),
      rows.length ? table([t('date'), t('who'), t('action_col'), t('key')], rows.map(function (a) { return [new Date(a.at).toLocaleString(), a.who, a.action, a.detail]; })) : ui.empty(t('audit_empty')));
  };

  AS.adminLeave = function () { edit = null; message = null; };
  /* shared with the ritual screens (admin-ritual.js) */
  AS.adminKit = { editing: function () { return edit; }, redraw: redraw, say: say, open: open, close: close, frame: frame, button: button, editor: editor,
    input: input, pair: pair, select: select, tick: tick, ticks: ticks, pairs: pairs, table: table, stateChip: stateChip, missing: missing, clean: clean, problemText: problemText };
})();

;
/* ===== admin-ritual.js ===== */
/* Admin screens for ritual content: mantra and Paath library, ritual settings, duration, Samagri and wiki.
   Like the other parameter screens, they change the draft only; publishing makes it live.
   DEMO: there is no sign-in yet, so "approved by" and "reviewed by" are typed names, not verified identities. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, k = AS.adminKit, V = AS.adminViews;
  var picked = { service: 'rudrabhishek' };

  function editing(screen) { var e = k.editing(); return e && e.screen === screen ? e : null; }
  function numberOf(v) { return v === '' || v === undefined || v === null ? 0 : Number(v); }
  function lines(text) {
    return String(text || '').split('\n').filter(function (x) { return x.trim(); }).map(function (x) {
      var parts = x.split('|');
      return AS.adminKit.clean({ en: parts[0], hi: parts[1], ru: parts[2], es: parts[3], fr: parts[4] });
    });
  }
  function statusOptions() { return [['draft', t('st_draft_entry')], ['demo', t('st_demo')], ['approved', t('st_approved')]]; }

  /* Saves a change only if it adds no new problem to the draft. */
  function commit(action, detail, change) {
    var before = cfg.validate(cfg.draft()).errors.map(k.problemText);
    var trial = cfg.copy(cfg.draft());
    change(trial);
    var problems = cfg.validate(trial).errors.map(k.problemText).filter(function (p) { return before.indexOf(p) < 0; });
    if (problems.length) { k.say(t('fix_errors'), true, problems); k.redraw(); return false; }
    cfg.edit(action, detail, change);
    return true;
  }
  function put(list, item) {
    for (var i = 0; i < list.length; i++) if (list[i].id === item.id) { list[i] = item; return; }
    list.push(item);
  }
  function saveEntry(kind, model, isNew, label) {
    var value = cfg.copy(model);
    if (commit(label + (isNew ? ' added' : ' changed'), value.id, function (c) { put(c[kind], cfg.copy(value)); })) { k.say(t('saved_draft')); k.close(); }
  }
  /* only something never published can be deleted */
  function deleteButton(kind, id, label) {
    if (!id || cfg.wasPublished(kind, id)) return null;
    return k.button(t('delete'), function () {
      if (commit(label + ' deleted', id, function (c) { c[kind] = c[kind].filter(function (x) { return x.id !== id; }); })) k.close();
    }, 'outline');
  }
  function newId(name, list) { return cfg.makeId(name, list.map(function (x) { return x.id; })); }
  function addButton(label, screen, model) { return k.button(label, function () { k.open(screen, null, model); }, 'small'); }
  function editButton(screen, id, model, focus) { return k.button(t('edit'), function () { k.open(screen, id, model); }, null, focus); }
  function heading(title, button) { return h('div', { class: 'section-head section' }, h('h2', null, title), button || null); }

  /* ---------- mantra and Paath library ---------- */
  V['mantras'] = function () {
    var d = cfg.draft(), mantraForm = null, paathForm = null, em, ep;
    if ((em = editing('mantra'))) {
      var m = em.model;
      mantraForm = k.editor(em.id ? t('edit_item') : t('add_mantra'), [
        k.pair(t('name'), m.name),
        k.select(t('jaap_type_label'), m, 'category', k.pairs(d.lists.jaap_types.options)),
        k.input(t('mantra_text'), m, 'text', { area: true, max: '2000' }), k.input(t('transliteration'), m, 'transliteration', { area: true, max: '2000' }),
        k.input(t('reference'), m, 'reference', { max: '300' }), k.input(t('tradition'), m, 'tradition'),
        h('div', { class: 'pair' }, k.input(t('traditional_count'), m, 'traditionalCount'), k.select(t('per_mala'), m, 'perMala', [[108, '108'], [100, '100']])),
        k.input(t('rate_label'), m, 'rate'), k.tick(t('rate_verified'), m, 'rateVerified'), k.input(t('verified_by'), m, 'verifiedBy'),
        k.tick(t('restricted_mantra'), m, 'restricted'),
        k.select(t('entry_status'), m, 'status', statusOptions()), k.input(t('approved_by'), m, 'approvedBy'),
        ui.note(t('approval_hint')), k.tick(t('active'), m, 'active')
      ], function () {
        m.name = k.clean(m.name); m.perMala = Number(m.perMala); m.rate = numberOf(m.rate); m.traditionalCount = numberOf(m.traditionalCount);
        if (isNaN(m.rate) || isNaN(m.traditionalCount)) { k.say(t('err_number'), true); k.redraw(); return; }
        if (!m.name.en) { k.say(t('chk_no_english'), true); k.redraw(); return; }
        if (!em.id) m.id = newId(m.name.en, d.mantras);
        saveEntry('mantras', m, !em.id, 'Mantra');
      }, deleteButton('mantras', em.id, 'Mantra'));
    }
    if ((ep = editing('paath'))) {
      var p = ep.model;
      paathForm = k.editor(ep.id ? t('edit_item') : t('add_paath'), [
        k.pair(t('name'), p.name), k.ticks(t('used_for'), p, 'services', k.pairs(d.services, 'name')),
        k.input(t('hours_one'), p, 'hours'), k.tick(t('time_verified'), p, 'verified'), k.input(t('verified_by'), p, 'verifiedBy'),
        k.input(t('reference'), p, 'reference', { max: '300' }), k.select(t('entry_status'), p, 'status', statusOptions()), k.input(t('approved_by'), p, 'approvedBy'),
        k.tick(t('active'), p, 'active')
      ], function () {
        p.name = k.clean(p.name); p.hours = numberOf(p.hours);
        if (isNaN(p.hours)) { k.say(t('err_number'), true); k.redraw(); return; }
        if (!p.name.en) { k.say(t('chk_no_english'), true); k.redraw(); return; }
        if (!ep.id) p.id = newId(p.name.en, d.paaths);
        saveEntry('paaths', p, !ep.id, 'Paath');
      }, deleteButton('paaths', ep.id, 'Paath'));
    }
    return k.frame(ui.note(t('library_note')),
      heading(t('mantras_h'), addButton(t('add_mantra'), 'mantra', { id: '', name: { en: '', hi: '' }, category: 'vedic', text: '', transliteration: '', reference: '', tradition: '', traditionalCount: 0, perMala: 108, rate: 0, rateVerified: false, verifiedBy: '', restricted: false, status: 'draft', approvedBy: '', active: true })),
      mantraForm,
      k.table([t('name'), t('entry_status'), t('state_col'), ''], d.mantras.map(function (x) {
        return [[L(x.name), ' ', k.missing(x.name)], x.status === 'draft' ? ui.chip(t('st_draft_entry'), 'plain') : ui.entryChips(x, x.rateVerified), k.stateChip(x.active), editButton('mantra', x.id, x, 'man-' + x.id)];
      })),
      heading(t('paaths_h'), addButton(t('add_paath'), 'paath', { id: '', name: { en: '', hi: '' }, services: [], hours: 0, verified: false, verifiedBy: '', reference: '', status: 'draft', approvedBy: '', active: true })),
      paathForm,
      k.table([t('name'), t('entry_status'), t('state_col'), ''], d.paaths.map(function (x) {
        return [[L(x.name), ' ', k.missing(x.name)], x.status === 'draft' ? ui.chip(t('st_draft_entry'), 'plain') : ui.entryChips(x, x.verified), k.stateChip(x.active), editButton('paath', x.id, x, 'pth-' + x.id)];
      })));
  };

  /* ---------- duration ---------- */
  V['duration'] = V['duration-rules'] = function () {
    var d = cfg.draft();
    return k.frame(ui.note(t('duration_admin_note')),
      h('div', { class: 'actions' }, h('a', { class: 'btn small', href: '#/calculator' }, t('calc_title')), h('a', { class: 'btn outline small', href: '#/admin/mantras' }, t('mantras_h')), h('a', { class: 'btn outline small', href: '#/admin/rituals' }, t('ritual_settings'))),
      heading(t('rates_h')),
      k.table([t('name'), t('rate_col'), t('state_col')], d.mantras.map(function (m) { return [L(m.name), String(m.rate || '—'), ui.chip(t(m.rateVerified ? 'rate_verified' : 'rate_unverified'), m.rateVerified ? 'ok' : 'warn')]; })
        .concat(d.paaths.map(function (p) { return [L(p.name), p.hours ? t('hours_value', { n: p.hours }) : '—', ui.chip(t(p.verified ? 'rate_verified' : 'rate_unverified'), p.verified ? 'ok' : 'warn')]; }))));
  };

  /* ---------- ritual settings per service ---------- */
  V['rituals'] = function () {
    var d = cfg.draft(), form = null, e;
    if ((e = editing('ritual'))) {
      var m = e.model;
      form = k.editor(t('ritual_settings') + ': ' + AS.serviceName(e.id), [
        k.input(t('steps_lines'), m, 'stepsText', { area: true, max: '6000' }),
        h('h3', null, t('completion_h')), h('p', { class: 'muted' }, t('divisor_hint')),
        m.rites.map(function (r) { return h('div', { class: 'rule-row' }, k.tick(L(r.label), r, 'used'), k.input(t('divisor'), r, 'divisor')); }),
        h('div', { class: 'pair' }, k.input(t('completion_days'), m, 'completionDays'), k.input(t('min_days'), m, 'minDays'), k.input(t('max_days'), m, 'maxDays'), k.input(t('max_hours'), m, 'maxHours')),
        ui.note(t('zero_means_none'))
      ], function () {
        var ritual = { steps: lines(m.stepsText), completion: m.rites.filter(function (r) { return r.used; }).map(function (r) { return { rite: r.rite, divisor: numberOf(r.divisor) }; }),
          completionDays: numberOf(m.completionDays), minDays: numberOf(m.minDays), maxDays: numberOf(m.maxDays), maxHours: numberOf(m.maxHours) };
        var numbers = [ritual.completionDays, ritual.minDays, ritual.maxDays, ritual.maxHours].concat(ritual.completion.map(function (x) { return x.divisor; }));
        if (numbers.some(function (n) { return !(n >= 0); })) { k.say(t('err_number'), true); k.redraw(); return; }
        var id = e.id;
        if (commit('Ritual settings changed', id, function (c) { cfg.byId(c.services, id).ritual = cfg.copy(ritual); })) { k.say(t('saved_draft')); k.close(); }
      });
    }
    function modelOf(s) {
      var r = s.ritual;
      return { stepsText: r.steps.map(function (x) {
          if (AS.EXTRA.some(function (n) { return x[n]; })) return [x.en, x.hi || ''].concat(AS.EXTRA.map(function (n) { return x[n] || ''; })).join(' | ');
          return x.en + (x.hi ? ' | ' + x.hi : '');
        }).join('\n'),
        rites: d.lists.completion_rites.options.filter(function (o) { return o.active || r.completion.some(function (x) { return x.rite === o.id; }); }).map(function (o) {
          var have = r.completion.filter(function (x) { return x.rite === o.id; })[0];
          return { rite: o.id, label: o.label, used: !!have, divisor: have && have.divisor ? have.divisor : '' };
        }), completionDays: r.completionDays, minDays: r.minDays, maxDays: r.maxDays, maxHours: r.maxHours };
    }
    return k.frame(ui.note(t('rituals_note')), form,
      k.table([t('service_col'), t('procedure_h'), t('completion_h'), ''], d.services.map(function (s) {
        return [L(s.name), t('steps_count', { n: s.ritual.steps.length }), s.ritual.completion.map(function (x) { var o = cfg.byId(d.lists.completion_rites.options, x.rite); return o ? L(o.label) : x.rite; }).join(', ') || '—',
          k.button(t('edit'), function () { k.open('ritual', s.id, modelOf(s)); }, null, 'rit-' + s.id)];
      })));
  };

  /* ---------- Samagri ---------- */
  V['samagri'] = function () {
    var d = cfg.draft(), itemForm = null, entryForm = null, ei, ee;
    if (!cfg.byId(d.services, picked.service)) picked.service = d.services[0].id;
    var service = cfg.byId(d.services, picked.service);
    function itemName(id) { var i = cfg.byId(d.items, id); return i ? L(i.name) : id; }
    if ((ei = editing('item'))) {
      var m = ei.model;
      itemForm = k.editor(ei.id ? t('edit_item') : t('add_item'), [
        k.pair(t('name'), m.name),
        h('div', { class: 'pair' }, k.select(t('unit_col'), m, 'unit', k.pairs(d.lists.units.options)), k.input(t('step_label'), m, 'step'), k.input(t('item_price'), m, 'price', { max: '10' })),
        k.tick(t('may_provide'), m, 'customerMayProvide'), k.tick(t('available'), m, 'available'),
        k.ticks(t('substitutes'), m, 'substitutes', k.pairs(d.items.filter(function (x) { return x.id !== m.id; }), 'name')),
        ui.note(t('price_later')), k.tick(t('active'), m, 'active')
      ], function () {
        m.name = k.clean(m.name); m.step = numberOf(m.step); m.price = numberOf(m.price);
        if (!(m.price >= 0)) { k.say(t('err_number'), true); k.redraw(); return; }
        if (!m.name.en) { k.say(t('chk_no_english'), true); k.redraw(); return; }
        if (!ei.id) m.id = newId(m.name.en, d.items);
        saveEntry('items', m, !ei.id, 'Item');
      }, deleteButton('items', ei.id, 'Item'));
    }
    if ((ee = editing('entry')) && ee.model.serviceId === service.id) {
      var x = ee.model;
      var bases = service.samagri.filter(function (y) { return y.tier === 'basic' && y.item !== x.item; });
      entryForm = k.editor((ee.id ? t('edit_item') : t('add_to_list')) + ': ' + L(service.name), [
        k.select(t('item_col'), x, 'item', k.pairs(d.items.filter(function (i) { return ee.id === i.id || !service.samagri.some(function (y) { return y.item === i.id; }); }), 'name'), null, !!ee.id),
        h('div', { class: 'pair' }, k.input(t('base_qty'), x, 'qty'), k.select(t('samagri_tier_label'), x, 'tier', [['basic', t('tier_basic')], ['premium', t('tier_premium')]], k.redraw),
          k.select(t('scale_label'), x, 'scale', cfg.SCALES.map(function (s) { return [s, t('scale_' + s)]; }), k.redraw),
          x.scale === 'per_block' ? k.input(t('block_label'), x, 'block') : null),
        x.tier === 'premium' ? k.select(t('replaces'), x, 'replaces', [['', '—']].concat(bases.map(function (b) { return [b.item, itemName(b.item)]; }))) : null,
        k.tick(t('mandatory'), x, 'mandatory'), k.tick(t('substitutable'), x, 'substitutable')
      ], function () {
        var entry = { item: x.item, qty: numberOf(x.qty), tier: x.tier, mandatory: !!x.mandatory, scale: x.scale, substitutable: !!x.substitutable };
        if (x.scale === 'per_block') entry.block = numberOf(x.block);
        if (x.tier === 'premium' && x.replaces) entry.replaces = x.replaces;
        var sid = service.id;
        if (commit('Samagri list changed', sid + ' / ' + entry.item, function (c) {
          var list = cfg.byId(c.services, sid).samagri, at = -1;
          list.forEach(function (y, i) { if (y.item === entry.item) at = i; });
          if (at >= 0) list[at] = cfg.copy(entry); else list.push(cfg.copy(entry));
        })) { k.say(t('saved_draft')); k.close(); }
      }, ee.id ? k.button(t('remove'), function () {
        var sid = service.id, gone = ee.id;
        if (commit('Removed from Samagri list', sid + ' / ' + gone, function (c) { var s = cfg.byId(c.services, sid); s.samagri = s.samagri.filter(function (y) { return y.item !== gone; }); })) k.close();
      }, 'outline') : null);
    }
    var firstFree = d.items.filter(function (i) { return !service.samagri.some(function (y) { return y.item === i.id; }); })[0];
    return k.frame(ui.note(t('samagri_demo_note')),
      heading(t('service_list_h'), firstFree ? addButton(t('add_to_list'), 'entry', { serviceId: service.id, item: firstFree.id, qty: 1, tier: 'basic', mandatory: false, scale: 'fixed', block: 1000, replaces: '', substitutable: false }) : null),
      k.select(t('service_col'), picked, 'service', d.services.map(function (s) { return [s.id, L(s.name) + ' (' + s.samagri.length + ')']; }), k.redraw),
      entryForm,
      service.samagri.length ? k.table([t('item_col'), t('base_qty'), t('samagri_tier_label'), t('scale_label'), ''], service.samagri.map(function (y) {
        var item = cfg.byId(d.items, y.item), unit = item ? cfg.byId(d.lists.units.options, item.unit) : null;
        return [[itemName(y.item), y.mandatory ? ui.chip(t('mandatory'), 'plain') : null], y.qty + ' ' + (unit ? L(unit.label) : ''), t('tier_' + y.tier) + (y.replaces ? ' (' + t('replaces') + ': ' + itemName(y.replaces) + ')' : ''), t('scale_' + y.scale) + (y.block && y.scale === 'per_block' ? ' ' + y.block : ''),
          k.button(t('edit'), function () { var m2 = cfg.copy(y); m2.serviceId = service.id; if (!m2.block) m2.block = 1000; if (!m2.replaces) m2.replaces = ''; k.open('entry', y.item, m2); }, null, 'ent-' + y.item)];
      })) : ui.empty(t('no_samagri_list')),
      heading(t('items_h'), addButton(t('add_item'), 'item', { id: '', name: { en: '', hi: '' }, unit: 'piece', step: 1, price: 0, customerMayProvide: true, available: true, substitutes: [], active: true })),
      itemForm,
      k.table([t('name'), t('unit_col'), t('state_col'), ''], d.items.map(function (i) {
        var unit = cfg.byId(d.lists.units.options, i.unit);
        return [[L(i.name), ' ', k.missing(i.name)], unit ? L(unit.label) : i.unit, [k.stateChip(i.active), i.available ? null : ui.chip(t('to_confirm'), 'warn')], editButton('item', i.id, i, 'itm-' + i.id)];
      })));
  };

  /* ---------- wiki editor ---------- */
  function paragraphs(text) { return String(text || '').split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function pageModel(w) {
    var m = cfg.copy(w);
    m.bodyEn = w.body.map(function (b) { return b.en; }).join('\n\n');
    m.bodyHi = w.body.map(function (b) { return b.hi || ''; }).join('\n\n');
    AS.EXTRA.forEach(function (x) {
      var parts = w.body.map(function (b) { return b[x] || ''; });
      m['body_' + x] = parts.some(Boolean) ? parts.join('\n\n') : '';
    });
    return m;
  }
  AS.wikiFromEditor = function (m, before) {
    var en = paragraphs(m.bodyEn), hi = paragraphs(m.bodyHi);
    if (!en.length) return { error: 'chk_wiki_body' };
    if (hi.length && hi.length !== en.length) return { error: 'wiki_paragraphs' };
    var added = {};
    for (var n = 0; n < AS.EXTRA.length; n++) {
      var parts = paragraphs(m['body_' + AS.EXTRA[n]]);
      if (parts.length && parts.length !== en.length) return { error: 'wiki_paragraphs' };
      if (parts.length) added[AS.EXTRA[n]] = parts;
    }
    var page = { id: m.id, title: k.clean(m.title), summary: k.clean(m.summary), body: en.map(function (x, i) {
        var out = { en: x, hi: hi[i] || '' };
        Object.keys(added).forEach(function (lang) { out[lang] = added[lang][i]; });
        return out;
      }),
      links: m.links.slice(), services: m.services.slice(), sources: String(m.sources || '').trim(), status: m.status, reviewer: String(m.reviewer || '').trim(), reviewedOn: m.reviewedOn || '', active: !!m.active };
    /* changed text or sources need a new review: the old review date does not cover them */
    var reset = false;
    if (before && before.status === 'reviewed' && page.status === 'reviewed' && page.reviewedOn === before.reviewedOn) {
      var was = JSON.stringify([before.title, before.summary, before.body, before.sources]);
      if (JSON.stringify([page.title, page.summary, page.body, page.sources]) !== was) { page.status = 'draft'; reset = true; }
    }
    return { page: page, reset: reset };
  };
  V['wiki-editor'] = function () {
    var d = cfg.draft(), form = null, e;
    if ((e = editing('page'))) {
      var m = e.model;
      form = k.editor(e.id ? t('edit_item') : t('add_page'), [
        k.pair(t('page_title'), m.title), k.pair(t('page_summary'), m.summary, { max: '300' }),
        k.input(t('body_en'), m, 'bodyEn', { area: true, max: '12000' }), k.input(t('body_hi'), m, 'bodyHi', { area: true, max: '12000' }),
        h('details', { class: 'card faq more-lang', open: AS.EXTRA.some(function (x) { return m['body_' + x]; }) }, h('summary', null, 'Русский, Español, Français'),
          AS.LANGUAGES.filter(function (x) { return AS.EXTRA.indexOf(x.id) >= 0; }).map(function (x) { return k.input(t('page_body') + ' (' + x.name + ')', m, 'body_' + x.id, { area: true, max: '12000' }); })),
        h('p', { class: 'muted' }, t('body_hint')),
        k.ticks(t('wiki_related'), m, 'links', k.pairs(d.wiki.filter(function (w) { return w.id !== m.id; }), 'title')),
        k.ticks(t('related_services'), m, 'services', k.pairs(d.services, 'name')),
        k.input(t('sources'), m, 'sources', { area: true, max: '1500' }),
        k.select(t('entry_status'), m, 'status', [['draft', t('wiki_draft')], ['reviewed', t('wiki_reviewed')]]),
        h('div', { class: 'pair' }, k.input(t('reviewer'), m, 'reviewer'), k.input(t('review_date'), m, 'reviewedOn', { type: 'date' })),
        ui.note(t('review_hint')), k.tick(t('active'), m, 'active')
      ], function () {
        if (!e.id) m.id = cfg.makeId(m.title.en, d.wiki.map(function (w) { return w.id; })).replace(/_/g, '-');
        var result = AS.wikiFromEditor(m, e.id ? cfg.byId(d.wiki, e.id) : null);
        if (result.error) { k.say(t(result.error), true); k.redraw(); return; }
        var value = result.page;
        if (commit(e.id ? 'Wiki page changed' : 'Wiki page added', value.id, function (c) { put(c.wiki, cfg.copy(value)); })) { k.say(t(result.reset ? 'review_reset' : 'saved_draft')); k.close(); }
      }, deleteButton('wiki', e.id, 'Wiki page'));
    }
    return k.frame(ui.note(t('wiki_editor_note')),
      h('div', { class: 'actions' }, addButton(t('add_page'), 'page', { id: '', title: { en: '', hi: '' }, summary: { en: '', hi: '' }, bodyEn: '', bodyHi: '', links: [], services: [], sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true })),
      form,
      k.table([t('page_title'), t('entry_status'), t('state_col'), ''], d.wiki.map(function (w) {
        return [[L(w.title), ' ', k.missing(w.title)], ui.chip(t(w.status === 'reviewed' ? 'wiki_reviewed' : 'wiki_draft'), w.status === 'reviewed' ? 'ok' : 'warn'), k.stateChip(w.active), editButton('page', w.id, pageModel(w), 'wik-' + w.id)];
      })));
  };
})();

;
/* ===== admin-pro.js ===== */
/* Admin screens for priests and Acharyas, and the team each service needs.
   DEMO: profiles are part of the settings kept on this device. The published settings will be public, so
   phone numbers, addresses, identity numbers, bank details, fees and document files are never entered here. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, k = AS.adminKit, V = AS.adminViews;
  var DOCS = ['identity', 'education', 'experience', 'background'];

  function lines(text) { return String(text || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  /* qualification lines: type key | subject | institution or Gurukul | year | checked */
  function qualificationText(list) { return list.map(function (q) { return [q.type, q.subject, q.institution, q.year, q.checked ? 'checked' : ''].join(' | '); }).join('\n'); }
  function parseQualifications(text) {
    return lines(text).map(function (line) {
      var p = line.split('|').map(function (x) { return x.trim(); });
      return { type: p[0], subject: p[1] || '', institution: p[2] || '', year: p[3] || '', checked: (p[4] || '').toLowerCase() === 'checked' };
    });
  }

  function modelOf(p) {
    var m = cfg.copy(p);
    m.qualificationText = qualificationText(p.qualifications);
    m.docRows = DOCS.map(function (kind) {
      var d = p.documents.filter(function (x) { return x.kind === kind; })[0];
      return { kind: kind, status: d ? d.status : 'not_received', checkedBy: d ? d.checkedBy : '' };
    });
    m.experience = String(p.experience);
    return m;
  }
  AS.proFromEditor = function (m) {
    var p = {
      id: m.id, name: k.clean(m.name), about: k.clean(m.about), designation: m.designation, senior: !!m.senior,
      qualifications: parseQualifications(m.qualificationText), specialisations: m.specialisations.slice(), experience: Number(m.experience || 0),
      tradition: String(m.tradition || '').trim(), lineage: String(m.lineage || '').trim(), state: m.state || '', city: m.city || '', travel: m.travel, online: !!m.online,
      languages: m.languages.slice(), competencies: m.competencies.map(function (x) { return { service: x.service, role: x.role, approvedBy: String(x.approvedBy || '').trim(), validUntil: x.validUntil || '', restricted: !!x.restricted }; }),
      documents: m.docRows.filter(function (d) { return d.status !== 'not_received' || d.checkedBy; }).map(function (d) { return { kind: d.kind, status: d.status, checkedBy: String(d.checkedBy || '').trim() }; }),
      grade: m.grade || '', gradeBasis: String(m.gradeBasis || '').trim(), gradedBy: String(m.gradedBy || '').trim(), gradedOn: m.gradedOn || '',
      status: m.status, verifiedBy: String(m.verifiedBy || '').trim(), verifiedOn: m.verifiedOn || '', consent: !!m.consent, active: !!m.active
    };
    if (p.city) {
      var city = cfg.byId(cfg.draft().lists.cities.options, p.city);
      if (city) p.state = city.parent;
    }
    return p;
  };

  function commit(action, detail, change) {
    var before = cfg.validate(cfg.draft()).errors.map(k.problemText);
    var trial = cfg.copy(cfg.draft());
    change(trial);
    var problems = cfg.validate(trial).errors.map(k.problemText).filter(function (x) { return before.indexOf(x) < 0; });
    if (problems.length) { k.say(t('fix_errors'), true, problems); k.redraw(); return false; }
    cfg.edit(action, detail, change);
    return true;
  }

  V['professionals'] = function () {
    var d = cfg.draft(), l = d.lists, form = null, editing = k.editing();
    if (editing && editing.screen === 'pro') {
      var m = editing.model, isNew = !editing.id;
      var peopleLanguages = k.pairs(l.languages_people.options).concat(k.pairs(l.languages_mantra.options.filter(function (o) { return o.id === 'sanskrit'; })));
      var cities = [['', '—']].concat(l.cities.options.map(function (o) { return [o.id, L(o.label)]; }));
      form = k.editor(isNew ? t('add_person') : t('edit_item'), [
        k.pair(t('name'), m.name), k.pair(t('description'), m.about, { area: true, max: '500' }),
        h('div', { class: 'pair' }, k.select(t('designation_label'), m, 'designation', k.pairs(l.designations.options)), k.input(t('experience_label'), m, 'experience')),
        k.tick(t('senior_tick'), m, 'senior'),
        k.input(t('quals_lines') + ' (' + l.qualification_types.options.map(function (o) { return o.id; }).join(', ') + ')', m, 'qualificationText', { area: true, max: '3000' }),
        k.ticks(t('spec_label'), m, 'specialisations', k.pairs(l.specialisations.options)),
        h('div', { class: 'pair' }, k.input(t('tradition'), m, 'tradition'), k.input(t('lineage_label'), m, 'lineage')),
        h('div', { class: 'pair' }, k.select(t('city_label'), m, 'city', cities), k.select(t('travel_label'), m, 'travel', [['city', t('travel_city')], ['state', t('travel_state')], ['country', t('travel_country')]])),
        k.tick(t('takes_online'), m, 'online'),
        k.ticks(t('langs'), m, 'languages', peopleLanguages),
        h('h3', null, t('approved_for')), h('p', { class: 'muted' }, t('degree_note')),
        m.competencies.map(function (x, i) {
          return h('div', { class: 'rule-row' },
            k.select(t('service_col'), x, 'service', k.pairs(d.services, 'name')), k.select(t('role_label'), x, 'role', k.pairs(l.pro_roles.options)),
            k.input(t('approved_by'), x, 'approvedBy'), k.input(t('valid_until_label'), x, 'validUntil', { type: 'date' }), k.tick(t('restricted_approval'), x, 'restricted'),
            k.button(t('remove'), function () { m.competencies.splice(i, 1); k.redraw(); }));
        }),
        k.button(t('add_competency'), function () { m.competencies.push({ service: d.services[0].id, role: 'main_priest', approvedBy: '', validUntil: '', restricted: false }); k.redraw(); }),
        h('h3', null, t('docs_h')), h('p', { class: 'muted' }, t('docs_hint')),
        m.docRows.map(function (row) {
          return h('div', { class: 'rule-row' }, k.select(t('doc_' + row.kind), row, 'status', ['not_received', 'received', 'checked'].map(function (s) { return [s, t('docst_' + s)]; })), k.input(t('checked_by'), row, 'checkedBy'));
        }),
        h('h3', null, t('grade_declare_h')), h('p', { class: 'muted' }, t('grade_note')),
        k.select(t('grade_label'), m, 'grade', [['', t('no_grade_option')]].concat(l.grades.options.map(function (o) { return [o.id, L(o.label)]; }))),
        k.input(t('grade_basis'), m, 'gradeBasis', { area: true, max: '600' }), h('div', { class: 'pair' }, k.input(t('graded_by'), m, 'gradedBy'), k.input(t('graded_on'), m, 'gradedOn', { type: 'date' })),
        h('h3', null, t('verification_h')),
        k.select(t('entry_status'), m, 'status', ['draft', 'demo', 'verified', 'suspended'].map(function (s) { return [s, t('prost_' + s)]; })),
        h('div', { class: 'pair' }, k.input(t('verified_by'), m, 'verifiedBy'), k.input(t('verified_on'), m, 'verifiedOn', { type: 'date' })),
        k.tick(t('consent_tick'), m, 'consent'), ui.note(t('verify_hint')), k.tick(t('active'), m, 'active')
      ], function () {
        if (isNew) m.id = cfg.makeId(m.name.en, d.professionals.map(function (x) { return x.id; }));
        var value = AS.proFromEditor(m);
        if (!value.name.en) { k.say(t('chk_no_english'), true); k.redraw(); return; }
        if (!(value.experience >= 0 && Math.floor(value.experience) === value.experience && value.experience <= 90)) { k.say(t('err_number'), true); k.redraw(); return; }
        if (commit(isNew ? 'Person added' : 'Person changed', value.id, function (c) {
          var at = -1;
          c.professionals.forEach(function (x, i) { if (x.id === value.id) at = i; });
          if (at >= 0) c.professionals[at] = cfg.copy(value); else c.professionals.push(cfg.copy(value));
        })) { k.say(t('saved_draft')); k.close(); }
      }, !isNew && !cfg.wasPublished('professionals', editing.id) ? k.button(t('delete'), function () {
        var gone = editing.id;
        if (commit('Person deleted', gone, function (c) { c.professionals = c.professionals.filter(function (x) { return x.id !== gone; }); })) k.close();
      }, 'outline') : null);
    }
    var blank = { grade: '', gradeBasis: '', gradedBy: '', gradedOn: '', id: '', name: { en: '', hi: '' }, about: { en: '', hi: '' }, designation: 'priest', senior: false, qualifications: [], specialisations: [], experience: 0, tradition: '', lineage: '', state: '', city: '', travel: 'city', online: false, languages: [], competencies: [], documents: [], status: 'draft', verifiedBy: '', verifiedOn: '', consent: false, active: true };
    return k.frame(ui.note(t('people_admin_note')), ui.note(t('grade_note')),
      h('div', { class: 'actions' }, k.button(t('add_person'), function () { k.open('pro', null, modelOf(blank)); }, 'small'), h('a', { class: 'btn outline small', href: '#/partner/calendar' }, t('calendars'))),
      form,
      k.table([t('name'), t('grade_label'), t('designation_label'), t('approved_for'), t('state_col'), ''], d.professionals.map(function (p) {
        var role = cfg.byId(l.designations.options, p.designation);
        return [[L(p.name), ' ', k.missing(p.name)], p.grade ? ui.chip(ui.gradeName(d, p.grade), 'grade g-' + p.grade) : '—', role ? L(role.label) : p.designation, String(p.competencies.length),
          [ui.chip(t('prost_' + p.status), p.status === 'verified' ? 'ok' : 'warn'), k.stateChip(p.active)],
          k.button(t('edit'), function () { k.open('pro', p.id, modelOf(p)); }, null, 'pro-' + p.id)];
      })));
  };

  /* ---------- team needed by each service ---------- */
  V['teams'] = function () {
    var d = cfg.draft(), form = null, editing = k.editing();
    function roleName(id) { var o = cfg.byId(d.lists.pro_roles.options, id); return o ? L(o.label) : id; }
    function needText(n) { return roleName(n.role) + ' ' + n.min + (n.max > n.min ? '–' + n.max : '') + (n.mandatory ? '' : ' (' + t('optional') + ')') + (n.perPerformer ? ' · ' + t('per_performer_tick') : ''); }
    if (editing && editing.screen === 'team') {
      var m = editing.model, sid = editing.id;
      form = k.editor(t('team_h') + ': ' + AS.serviceName(sid), [
        m.rows.map(function (n, i) {
          return h('div', { class: 'rule-row' }, k.select(t('role_label'), n, 'role', k.pairs(d.lists.pro_roles.options)), k.input(t('minimum'), n, 'min'), k.input(t('maximum'), n, 'max'),
            k.tick(t('mandatory'), n, 'mandatory'), k.tick(t('per_performer_tick'), n, 'perPerformer'), k.button(t('remove'), function () { m.rows.splice(i, 1); k.redraw(); }));
        }),
        k.button(t('add_role'), function () {
          var free = d.lists.pro_roles.options.filter(function (o) { return !m.rows.some(function (r) { return r.role === o.id; }); })[0];
          if (free) { m.rows.push({ role: free.id, min: 1, max: 1, mandatory: true, perPerformer: false }); k.redraw(); }
        })
      ], function () {
        var rows = m.rows.map(function (n) { return { role: n.role, min: Number(n.min), max: Number(n.max), mandatory: !!n.mandatory, perPerformer: !!n.perPerformer }; });
        if (commit('Team need changed', sid, function (c) { cfg.byId(c.services, sid).team = cfg.copy(rows); })) { k.say(t('saved_draft')); k.close(); }
      });
    }
    return k.frame(ui.note(t('teams_note')), form,
      k.table([t('service_col'), t('team_h'), ''], d.services.map(function (s) {
        return [L(s.name), s.team.length ? h('ul', { class: 'plain' }, s.team.map(function (n) { return h('li', null, needText(n)); })) : '—',
          k.button(t('edit'), function () { k.open('team', s.id, { rows: cfg.copy(s.team) }); }, null, 'tea-' + s.id)];
      })));
  };
})();

;
/* ===== admin-venue.js ===== */
/* Admin screens for temples, hotels, food and vehicles.
   Published records are public: enter only what a devotee may see. Supplier cost prices, contracts,
   contact persons, bank details and driver details belong in the private database tables. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, k = AS.adminKit, V = AS.adminViews;

  function commit(action, detail, change) {
    var before = cfg.validate(cfg.draft()).errors.map(k.problemText);
    var trial = cfg.copy(cfg.draft());
    change(trial);
    var problems = cfg.validate(trial).errors.map(k.problemText).filter(function (x) { return before.indexOf(x) < 0; });
    if (problems.length) { k.say(t('fix_errors'), true, problems); k.redraw(); return false; }
    cfg.edit(action, detail, change);
    return true;
  }
  /* turns the typed text of the named fields into numbers; empty means 0 */
  function toNumbers(obj, keys) {
    var good = true;
    keys.forEach(function (key) {
      var v = String(obj[key] === undefined ? '' : obj[key]).trim();
      obj[key] = v === '' ? 0 : Number(v);
      if (!isFinite(obj[key])) good = false;
    });
    return good;
  }
  function refuse(key) { k.say(t(key), true); k.redraw(); }
  function cityOptions(d) { return [['', '—']].concat(d.lists.cities.options.map(function (o) { return [o.id, L(o.label)]; })); }
  function setState(d, record) { var city = cfg.byId(d.lists.cities.options, record.city); record.state = city ? city.parent : ''; }
  function statusSelect(m, ready) {
    return k.select(t('entry_status'), m, 'status', ['draft', 'demo'].concat(ready === 'verified' ? ['reference'] : [], [ready, 'suspended']).map(function (s) { return [s, t('vst_' + s)]; }));
  }
  function numbers(m, pairs) { return h('div', { class: 'pair' }, pairs.map(function (p) { return k.input(t(p[1]), m, p[0], { max: '12' }); })); }

  /* one list screen with an editor, shared by the four kinds of record */
  function screen(o) {
    var d = cfg.draft(), form = null, editing = k.editing();
    if (editing && editing.screen === o.kind) {
      var m = editing.model, isNew = !editing.id;
      form = k.editor(isNew ? t(o.addLabel) : t('edit_item'), o.fields(d, m), function () {
        if (isNew) m.id = cfg.makeId(m.name.en, d[o.kind].map(function (x) { return x.id; }));
        var value = cfg.copy(m);
        value.name = k.clean(value.name);
        if (!value.name.en) return refuse('chk_no_english');
        var problem = o.read(d, value);
        if (problem) return refuse(problem);
        if (commit(o.title + (isNew ? ' added' : ' changed'), value.id, function (c) {
          var at = -1;
          c[o.kind].forEach(function (x, i) { if (x.id === value.id) at = i; });
          if (at >= 0) c[o.kind][at] = cfg.copy(value); else c[o.kind].push(cfg.copy(value));
        })) { k.say(t('saved_draft')); k.close(); }
      }, !isNew && !cfg.wasPublished(o.kind, editing.id) ? k.button(t('delete'), function () {
        var gone = editing.id;
        if (commit(o.title + ' deleted', gone, function (c) { c[o.kind] = c[o.kind].filter(function (x) { return x.id !== gone; }); })) k.close();
      }, 'outline') : null);
    }
    return k.frame(ui.note(t('venue_admin_note')),
      h('div', { class: 'actions' }, k.button(t(o.addLabel), function () { k.open(o.kind, null, o.model(o.blank())); }, 'small'), h('a', { class: 'btn outline small', href: '#/partner/inventory' }, t('per_date_numbers'))),
      form,
      k.table([t('name'), t('city_label'), t('state_col'), ''], d[o.kind].map(function (x) {
        var city = x.city ? cfg.byId(d.lists.cities.options, x.city) : null;
        return [[L(x.name), ' ', k.missing(x.name)], city ? L(city.label) : x.cities && x.cities.length ? String(x.cities.length) : '—',
          [ui.chip(t('vst_' + x.status), x.status === 'demo' || x.status === 'draft' ? 'warn' : x.status === 'suspended' ? 'plain' : 'ok'), k.stateChip(x.active)],
          k.button(t('edit'), function () { k.open(o.kind, x.id, o.model(x)); }, null, o.focus + '-' + x.id)];
      })));
  }

  /* ---------- temples ---------- */
  V['temples'] = function () {
    return screen({
      kind: 'temples', title: 'Temple', focus: 'tmp', addLabel: 'add_temple',
      blank: function () { return { id: '', name: { en: '', hi: '' }, about: { en: '', hi: '' }, knownFor: { en: '', hi: '' }, website: '', state: '', city: '', address: '', mapLink: '', rules: { en: '', hi: '' }, permission: true, closedDays: [], sevas: [], status: 'draft', source: '', verifiedBy: '', verifiedOn: '', active: true }; },
      model: function (x) { var m = cfg.copy(x); if (!m.knownFor) m.knownFor = { en: '', hi: '' }; if (m.website === undefined) m.website = ''; m.sevas.forEach(function (s) { s.charge = String(s.charge); s.leadDays = String(s.leadDays); }); return m; },
      fields: function (d, m) {
        return [k.pair(t('name'), m.name), k.pair(t('description'), m.about, { area: true, max: '600' }), k.pair(t('known_for'), m.knownFor, { max: '300' }), k.input(t('official_site') + ' (https://)', m, 'website', { max: '300' }),
          h('div', { class: 'pair' }, k.select(t('city_label'), m, 'city', cityOptions(d)), k.input(t('address_public'), m, 'address', { max: '300' })),
          k.input(t('map_field'), m, 'mapLink', { max: '300' }), k.pair(t('temple_rules'), m.rules, { area: true, max: '1500' }),
          k.tick(t('needs_permission'), m, 'permission'), k.ticks(t('closed_on'), m, 'closedDays', k.pairs(d.lists.weekdays.options)),
          h('h3', null, t('sevas_h')), h('p', { class: 'muted' }, t('charge_hint')),
          m.sevas.map(function (s, i) {
            return h('div', { class: 'rule-row' }, k.select(t('service_col'), s, 'service', k.pairs(d.services.filter(function (x) { return x.modes.indexOf('temple') >= 0 || x.id === s.service; }), 'name')),
              k.input(t('seva_charge') + ' (₹)', s, 'charge', { max: '12' }), k.input(t('lead_days'), s, 'leadDays', { max: '4' }), k.button(t('remove'), function () { m.sevas.splice(i, 1); k.redraw(); }));
          }),
          k.button(t('add_seva'), function () {
            var free = d.services.filter(function (x) { return x.modes.indexOf('temple') >= 0 && !m.sevas.some(function (s) { return s.service === x.id; }); })[0];
            if (free) { m.sevas.push({ service: free.id, charge: '0', leadDays: '3' }); k.redraw(); }
          }),
          h('h3', null, t('verification_h')), statusSelect(m, 'verified'), k.input(t('source_label'), m, 'source', { max: '300' }),
          h('div', { class: 'pair' }, k.input(t('verified_by'), m, 'verifiedBy'), k.input(t('verified_on'), m, 'verifiedOn', { type: 'date' })),
          ui.note(t('temple_verify_hint')), k.tick(t('active'), m, 'active')];
      },
      read: function (d, v) {
        v.about = k.clean(v.about); v.rules = k.clean(v.rules); v.knownFor = k.clean(v.knownFor); v.website = String(v.website || '').trim(); v.source = String(v.source || '').trim();
        if (!v.about.en || !v.rules.en) return 'chk_no_english';
        setState(d, v);
        return v.sevas.every(function (s) { return toNumbers(s, ['charge', 'leadDays']); }) ? null : 'err_number';
      }
    });
  };

  /* ---------- hotels ---------- */
  var ROOM_NUMBERS = ['tariff', 'capacity', 'extraAllowed', 'extraCharge'];
  /* seasons, one per line: 2027-03-01..2027-03-10=4000 */
  function seasonText(list) { return list.map(function (s) { return s.from + '..' + s.to + '=' + s.tariff; }).join('\n'); }
  AS.parseSeasons = function (text) {
    var out = [], bad = false;
    String(text || '').split('\n').forEach(function (line) {
      if (!line.trim()) return;
      var m = /^\s*(\d{4}-\d{2}-\d{2})\s*\.\.\s*(\d{4}-\d{2}-\d{2})\s*=\s*(\d+(\.\d{1,2})?)\s*$/.exec(line);
      if (m) out.push({ from: m[1], to: m[2], tariff: Number(m[3]) }); else bad = true;
    });
    return bad ? null : out;
  };
  V['hotels'] = function () {
    return screen({
      kind: 'hotels', title: 'Hotel', focus: 'htl', addLabel: 'add_hotel',
      blank: function () { return { id: '', name: { en: '', hi: '' }, state: '', city: '', address: '', mapLink: '', stars: 3, facilities: { en: '', hi: '' }, policy: { en: '', hi: '' }, checkIn: '12:00', checkOut: '10:00', taxPercent: 0, otherCharges: { en: '', hi: '' }, rooms: [], status: 'draft', checkedBy: '', checkedOn: '', active: true }; },
      model: function (x) {
        var m = cfg.copy(x);
        m.stars = String(m.stars); m.taxPercent = String(m.taxPercent);
        m.rooms.forEach(function (r) {
          ROOM_NUMBERS.forEach(function (key) { r[key] = String(r[key]); });
          r.planRows = cfg.draft().lists.meal_plans.options.map(function (o) { return { plan: o.id, offered: r.plans[o.id] !== undefined, charge: r.plans[o.id] !== undefined ? String(r.plans[o.id]) : '' }; });
          r.seasonText = seasonText(r.seasons);
        });
        return m;
      },
      fields: function (d, m) {
        return [k.pair(t('name'), m.name),
          h('div', { class: 'pair' }, k.select(t('city_label'), m, 'city', cityOptions(d)), k.input(t('address_public'), m, 'address', { max: '300' }), k.input(t('map_field'), m, 'mapLink', { max: '300' })),
          h('div', { class: 'pair' }, k.input(t('stars_field'), m, 'stars', { max: '1' }), k.input(t('checkin_time'), m, 'checkIn', { type: 'time' }), k.input(t('checkout_time'), m, 'checkOut', { type: 'time' }), k.input(t('tax_percent'), m, 'taxPercent', { max: '6' })),
          k.pair(t('facilities'), m.facilities), k.pair(t('cancel_policy'), m.policy, { area: true, max: '1500' }), k.pair(t('other_charges'), m.otherCharges),
          h('h3', null, t('rooms_h')),
          m.rooms.map(function (r, i) {
            return h('fieldset', { class: 'card pad room-edit' }, h('legend', null, t('room_word') + ' ' + (i + 1)),
              h('div', { class: 'pair' }, k.select(t('room_category'), r, 'category', k.pairs(d.lists.room_categories.options)), numbers(r, [['tariff', 'tariff_night'], ['capacity', 'guest_capacity'], ['extraAllowed', 'extra_allowed'], ['extraCharge', 'extra_person_charge']])),
              h('p', { class: 'muted' }, t('plan_hint')),
              r.planRows.map(function (p) {
                var o = cfg.byId(d.lists.meal_plans.options, p.plan);
                return h('div', { class: 'rule-row' }, k.tick(o ? L(o.label) : p.plan, p, 'offered'), k.input(t('plan_charge'), p, 'charge', { max: '10' }));
              }),
              k.input(t('season_lines'), r, 'seasonText', { area: true, max: '2000' }), k.tick(t('active'), r, 'active'),
              k.button(t('remove'), function () { m.rooms.splice(i, 1); k.redraw(); }));
          }),
          k.button(t('add_room'), function () {
            m.rooms.push({ id: cfg.makeId('room', m.rooms.map(function (r) { return r.id; })), category: 'standard', tariff: '0', capacity: '2', extraAllowed: '0', extraCharge: '0', plans: {}, seasons: [], active: true, seasonText: '',
              planRows: d.lists.meal_plans.options.map(function (o) { return { plan: o.id, offered: o.id === 'room_only', charge: '0' }; }) });
            k.redraw();
          }),
          h('h3', null, t('listing_h')), statusSelect(m, 'listed'), h('div', { class: 'pair' }, k.input(t('checked_by'), m, 'checkedBy'), k.input(t('verified_on'), m, 'checkedOn', { type: 'date' })),
          ui.note(t('listed_hint')), k.tick(t('active'), m, 'active')];
      },
      read: function (d, v) {
        v.facilities = k.clean(v.facilities); v.policy = k.clean(v.policy); v.otherCharges = k.clean(v.otherCharges);
        if (!v.facilities.en || !v.policy.en || !v.otherCharges.en) return 'chk_no_english';
        setState(d, v);
        if (!toNumbers(v, ['stars', 'taxPercent'])) return 'err_number';
        for (var i = 0; i < v.rooms.length; i++) {
          var r = v.rooms[i];
          if (!toNumbers(r, ROOM_NUMBERS)) return 'err_number';
          var seasons = AS.parseSeasons(r.seasonText);
          if (!seasons) return 'chk_season';
          r.seasons = seasons;
          var plans = {};
          for (var j = 0; j < r.planRows.length; j++) {
            var p = r.planRows[j];
            if (!p.offered) continue;
            if (!toNumbers(p, ['charge'])) return 'err_number';
            plans[p.plan] = p.charge;
          }
          r.plans = plans;
          delete r.planRows; delete r.seasonText;
        }
        return null;
      }
    });
  };

  /* ---------- food ---------- */
  V['food'] = function () {
    return screen({
      kind: 'foodPackages', title: 'Food package', focus: 'fod', addLabel: 'add_food',
      blank: function () { return { id: '', name: { en: '', hi: '' }, kind: 'basic_satvik', rates: { breakfast: 0, lunch: 0, dinner: 0 }, menu: { en: '', hi: '' }, supplier: '', cities: [], status: 'draft', checkedBy: '', checkedOn: '', active: true }; },
      model: function (x) { var m = cfg.copy(x); ['breakfast', 'lunch', 'dinner'].forEach(function (key) { m.rates[key] = String(m.rates[key]); }); return m; },
      fields: function (d, m) {
        return [k.pair(t('name'), m.name), k.select(t('food_kind'), m, 'kind', k.pairs(d.lists.food_kinds.options)),
          h('div', { class: 'pair' }, d.lists.meals.options.filter(function (o) { return m.rates[o.id] !== undefined; }).map(function (o) { return k.input(L(o.label) + ' (₹)', m.rates, o.id, { max: '10' }); })),
          h('p', { class: 'muted' }, t('charge_hint')), k.pair(t('menu_label'), m.menu, { area: true, max: '1000' }), k.input(t('supplier_public'), m, 'supplier'),
          k.ticks(t('serves_cities'), m, 'cities', k.pairs(d.lists.cities.options)),
          statusSelect(m, 'listed'), h('div', { class: 'pair' }, k.input(t('checked_by'), m, 'checkedBy'), k.input(t('verified_on'), m, 'checkedOn', { type: 'date' })),
          ui.note(t('listed_hint')), k.tick(t('active'), m, 'active')];
      },
      read: function (d, v) {
        v.menu = k.clean(v.menu);
        if (!v.menu.en) return 'chk_no_english';
        return toNumbers(v.rates, ['breakfast', 'lunch', 'dinner']) ? null : 'err_number';
      }
    });
  };

  /* ---------- vehicles ---------- */
  var VEHICLE_NUMBERS = ['passengers', 'luggage', 'base', 'includedKm', 'perKm', 'driverPerDay', 'nightCharge', 'waitingPerHour', 'stopCharge'];
  V['transport'] = function () {
    return screen({
      kind: 'vehicles', title: 'Vehicle', focus: 'veh', addLabel: 'add_vehicle',
      blank: function () { return { id: '', name: { en: '', hi: '' }, type: 'sedan', operator: '', passengers: 3, luggage: 2, base: 0, includedKm: 0, perKm: 0, driverPerDay: 0, nightCharge: 0, waitingPerHour: 0, stopCharge: 0, cities: [], status: 'draft', checkedBy: '', checkedOn: '', active: true }; },
      model: function (x) { var m = cfg.copy(x); VEHICLE_NUMBERS.forEach(function (key) { m[key] = String(m[key]); }); return m; },
      fields: function (d, m) {
        return [k.pair(t('name'), m.name), h('div', { class: 'pair' }, k.select(t('vehicle_type'), m, 'type', k.pairs(d.lists.vehicle_types.options)), k.input(t('operator_public'), m, 'operator')),
          numbers(m, [['passengers', 'passengers_cap'], ['luggage', 'luggage_cap'], ['base', 'fare_base'], ['includedKm', 'included_km'], ['perKm', 'per_km'], ['driverPerDay', 'fare_driver'], ['nightCharge', 'fare_night'], ['waitingPerHour', 'waiting_rate'], ['stopCharge', 'stop_rate']]),
          h('p', { class: 'muted' }, t('vehicle_hint')), k.ticks(t('serves_cities'), m, 'cities', k.pairs(d.lists.cities.options)),
          statusSelect(m, 'listed'), h('div', { class: 'pair' }, k.input(t('checked_by'), m, 'checkedBy'), k.input(t('verified_on'), m, 'checkedOn', { type: 'date' })),
          ui.note(t('listed_hint')), k.tick(t('active'), m, 'active')];
      },
      read: function (d, v) { return toNumbers(v, VEHICLE_NUMBERS) ? null : 'err_number'; }
    });
  };
})();

;
/* ===== admin-content.js ===== */
/* Admin screens: activities and timing for each Pooja or Anushthan, festivals, and videos and live links. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, k = AS.adminKit, V = AS.adminViews;
  var picked = { service: 'rudrabhishek', year: '', kind: 'darshan', tier: 'basic' };
  var bulk = { text: '' };

  function commit(action, detail, change) {
    var before = cfg.validate(cfg.draft()).errors.map(k.problemText);
    var trial = cfg.copy(cfg.draft());
    change(trial);
    var problems = cfg.validate(trial).errors.map(k.problemText).filter(function (x) { return before.indexOf(x) < 0; });
    if (problems.length) { k.say(t('fix_errors'), true, problems); k.redraw(); return false; }
    cfg.edit(action, detail, change);
    return true;
  }
  function refuse(key, items) { k.say(t(key), true, items); k.redraw(); }
  function put(list, item) {
    for (var i = 0; i < list.length; i++) if (list[i].id === item.id) { list[i] = item; return; }
    list.push(item);
  }
  function remove(kind, id, label) {
    if (!id || cfg.wasPublished(kind, id)) return null;
    return k.button(t('delete'), function () { if (commit(label + ' deleted', id, function (c) { c[kind] = c[kind].filter(function (x) { return x.id !== id; }); })) k.close(); }, 'outline');
  }
  function whole(v) { var s = String(v).trim(); return /^\d+$/.test(s) ? Number(s) : NaN; }

  /* ---------- activities and timing ---------- */
  /* the editor's text rows become programme rows; new activities are added to the library */
  AS.programmeFromEditor = function (m, library) {
    var lib = cfg.copy(library), added = [], ids = {};
    var fresh = (m.created || []);
    fresh.forEach(function (a) {
      var id = cfg.makeId(a.name.en, lib.map(function (x) { return x.id; }));
      ids[a.temp] = id;
      var entry = { id: id, name: AS.adminKit.clean(a.name), minutes: a.minutes, active: true };
      lib.push(entry); added.push(entry);
    });
    var bad = false;
    var rows = m.rows.map(function (r) {
      var minutes = whole(r.minutes), day = whole(r.day);
      if (!(minutes >= 1) || !(day >= 1)) bad = true;
      return { activity: ids[r.activity] || r.activity, day: day, minutes: minutes, start: String(r.start || '').trim() };
    });
    var total = String(m.totalHours || '').trim() === '' && String(m.totalMins || '').trim() === '' ? 0 : (whole(m.totalHours || '0') * 60) + whole(m.totalMins || '0');
    if (!(total >= 0)) bad = true;
    return bad ? { error: 'chk_minutes' } : { rows: rows, added: added, total: total, sample: !!m.sample };
  };

  V['programme'] = function () {
    var d = cfg.draft(), form = null, activityForm = null, editing = k.editing();
    if (!cfg.byId(d.services, picked.service)) picked.service = d.services[0].id;
    var service = cfg.byId(d.services, picked.service);
    var premium = picked.tier === 'premium';
    var current = premium ? service.premium : { schedule: service.schedule, totalMinutes: service.totalMinutes, sample: service.scheduleSample };
    var editKey = service.id + ':' + picked.tier;
    var packageForm = null;

    if (editing && editing.screen === 'package' && editing.id === service.id) {
      var pm = editing.model;
      packageForm = k.editor(t('premium_settings') + ': ' + L(service.name), [
        k.tick(t('premium_offered'), pm, 'offered'),
        k.select(t('premium_min_grade'), pm, 'minGrade', d.lists.grades.options.map(function (o) { return [o.id, L(o.label)]; })),
        k.pair(t('premium_note_label'), pm.note, { area: true, max: '500' }), h('p', { class: 'muted' }, t('premium_settings_hint'))
      ], function () {
        var sid = service.id, value = { offered: !!pm.offered, minGrade: pm.minGrade, note: k.clean(pm.note) };
        if (commit('Premium package changed', sid, function (c) { var p = cfg.byId(c.services, sid).premium; p.offered = value.offered; p.minGrade = value.minGrade; p.note = value.note; })) { k.say(t('saved_draft')); k.close(); }
      });
    }

    if (editing && editing.screen === 'schedule' && editing.id === editKey) {
      var m = editing.model;
      var totalLine = h('p', { class: 'total-line', 'aria-live': 'polite' });
      var showTotal = function () {
        var sum = m.rows.reduce(function (a, r) { var n = whole(r.minutes); return a + (n > 0 ? n : 0); }, 0);
        totalLine.textContent = t('activities_add_up', { time: AS.duration(sum) });
      };
      var activityName = function (a) { return L(a.name) + ' (' + AS.duration(a.minutes) + ')'; };
      var choices = function (current) {
        return d.activities.filter(function (a) { return a.active || a.id === current; }).map(function (a) { return [a.id, activityName(a)]; })
          .concat(m.created.map(function (a) { return [a.temp, a.name.en + ' (' + t('new_tag') + ')']; }));
      };
      var library = d.activities.filter(function (a) { return a.active; });
      var move = function (i, by) { var j = i + by; if (j < 0 || j >= m.rows.length) return; var x = m.rows[i]; m.rows[i] = m.rows[j]; m.rows[j] = x; k.redraw(); };
      var rows = m.rows.map(function (r, i) {
        var node = h('fieldset', { class: 'activity-row' }, h('legend', null, t('activity_col') + ' ' + (i + 1)),
          h('div', { class: 'rule-row' },
            k.select(t('activity_col'), r, 'activity', choices(r.activity), function () {
              var a = cfg.byId(d.activities, r.activity) || m.created.filter(function (x) { return x.temp === r.activity; })[0];
              if (a) { r.minutes = String(a.minutes); k.redraw(); }
            }),
            k.input(t('minutes_field'), r, 'minutes', { max: '4' }), k.input(t('start_field'), r, 'start', { type: 'time' }), k.input(t('day_field'), r, 'day', { max: '3' })),
          h('div', { class: 'updown' }, k.button('↑', function () { move(i, -1); }, 'outline small'), k.button('↓', function () { move(i, 1); }, 'outline small'),
            k.button(t('delete_activity_row'), function () { m.rows.splice(i, 1); k.redraw(); }, 'outline small')));
        node.addEventListener('input', showTotal);
        return node;
      });
      showTotal();
      form = k.editor(t('programme_for') + ': ' + L(service.name) + ' · ' + (premium ? 'Premium' : 'Basic'), [
        h('p', { class: 'muted' }, t('programme_hint')), rows, totalLine,
        h('div', { class: 'actions' }, k.button(t('add_ready_activity'), function () {
          var first = library[0];
          if (first) { m.rows.push({ activity: first.id, minutes: String(first.minutes), start: '', day: m.rows.length ? String(m.rows[m.rows.length - 1].day) : '1' }); k.redraw(); }
        })),
        h('div', { class: 'card pad new-activity' }, h('h3', null, t('new_activity_h')), k.pair(t('name'), m.draftActivity), k.input(t('minutes_field'), m.draftActivity, 'minutes', { max: '4' }),
          k.button(t('create_and_add'), function () {
            var name = (m.draftActivity.en || '').trim(), minutes = whole(m.draftActivity.minutes);
            if (!name) return refuse('chk_no_english');
            if (!(minutes >= 1 && minutes <= 1440)) return refuse('chk_minutes');
            if (d.activities.some(function (a) { return a.name.en.toLowerCase() === name.toLowerCase(); }) || m.created.some(function (a) { return a.name.en.toLowerCase() === name.toLowerCase(); })) return refuse('activity_exists');
            var temp = 'new:' + (m.created.length + 1);
            m.created.push({ temp: temp, name: k.clean(m.draftActivity), minutes: minutes });
            m.rows.push({ activity: temp, minutes: String(minutes), start: '', day: m.rows.length ? String(m.rows[m.rows.length - 1].day) : '1' });
            m.draftActivity = { en: '', hi: '', minutes: '15' };
            k.redraw();
          })),
        h('h3', null, t('declared_h')), h('p', { class: 'muted' }, t('declared_hint')),
        h('div', { class: 'pair' }, k.input(t('hours_word'), m, 'totalHours', { max: '4' }), k.input(t('minutes_word'), m, 'totalMins', { max: '2' })),
        k.tick(t('sample_tick'), m, 'sample')
      ], function () {
        var result = AS.programmeFromEditor(m, d.activities);
        if (result.error) return refuse(result.error);
        /* only new activities that are still used in a row are added to the library */
        var used = result.added.filter(function (a) { return result.rows.some(function (r) { return r.activity === a.id; }); });
        var sid = service.id, forPremium = premium;
        if (commit(forPremium ? 'Premium programme changed' : 'Programme changed', sid, function (c) {
          used.forEach(function (a) { c.activities.push(cfg.copy(a)); });
          var s = cfg.byId(c.services, sid);
          if (forPremium) { s.premium.schedule = cfg.copy(result.rows); s.premium.totalMinutes = result.total; s.premium.sample = result.sample; }
          else { s.schedule = cfg.copy(result.rows); s.totalMinutes = result.total; s.scheduleSample = result.sample; }
        })) { k.say(t('saved_draft')); k.close(); }
      });
    }

    if (editing && editing.screen === 'activity') {
      var a = editing.model, isNew = !editing.id;
      var usedBy = d.services.filter(function (s) { return s.schedule.concat(s.premium.schedule).some(function (r) { return r.activity === a.id; }); });
      activityForm = k.editor(isNew ? t('new_activity_h') : t('edit_item'), [
        k.pair(t('name'), a.name), k.input(t('usual_minutes'), a, 'minutes', { max: '4' }), k.tick(t('active'), a, 'active'),
        !isNew && usedBy.length ? h('p', { class: 'muted' }, t('used_by', { list: usedBy.map(function (s) { return L(s.name); }).join(', ') })) : null
      ], function () {
        var value = { id: a.id, name: k.clean(a.name), minutes: whole(a.minutes), active: !!a.active };
        if (!value.name.en) return refuse('chk_no_english');
        if (isNew) value.id = cfg.makeId(value.name.en, d.activities.map(function (x) { return x.id; }));
        if (commit(isNew ? 'Activity added' : 'Activity changed', value.id, function (c) { put(c.activities, cfg.copy(value)); })) { k.say(t('saved_draft')); k.close(); }
      }, !isNew && !usedBy.length ? remove('activities', editing.id, 'Activity') : null);
    }

    function scheduleModel() {
      return { rows: current.schedule.map(function (r) { return { activity: r.activity, minutes: String(r.minutes), start: r.start, day: String(r.day) }; }), created: [], draftActivity: { en: '', hi: '', minutes: '15' },
        totalHours: current.totalMinutes ? String(Math.floor(current.totalMinutes / 60)) : '', totalMins: current.totalMinutes ? String(current.totalMinutes % 60) : '', sample: current.schedule.length ? !!current.sample : false };
    }
    return k.frame(ui.note(t('programme_admin_note')),
      k.select(t('service_col'), picked, 'service', d.services.map(function (s) { return [s.id, L(s.name) + ' (' + s.schedule.length + ')']; }), k.redraw),
      h('div', { class: 'segment', role: 'group', 'aria-label': t('packages_h') }, d.lists.service_tiers.options.map(function (o) {
        return h('button', { type: 'button', 'aria-pressed': String(picked.tier === o.id), 'data-focus': 'ptier-' + o.id, onclick: function () { picked.tier = o.id; k.close(); } }, L(o.label));
      })),
      h('div', { class: 'actions' }, k.button(t('edit_programme'), function () { k.open('schedule', editKey, scheduleModel()); }, 'small', 'sch-' + service.id),
        premium ? k.button(t('premium_settings'), function () { k.open('package', service.id, { offered: service.premium.offered, minGrade: service.premium.minGrade, note: cfg.copy(service.premium.note) }); }, null, 'pkg-' + service.id) : null,
        premium && service.schedule.length ? k.button(t('copy_basic'), function () {
          if (service.premium.schedule.length && !window.confirm(t('confirm_copy_basic'))) return;
          var sid = service.id;
          if (commit('Basic programme copied to Premium', sid, function (c) { var s = cfg.byId(c.services, sid); s.premium.schedule = cfg.copy(s.schedule); s.premium.sample = s.scheduleSample; s.premium.totalMinutes = 0; })) { k.say(t('saved_draft')); k.redraw(); }
        }) : null),
      premium ? h('p', { class: 'muted' }, t(service.premium.offered ? 'lead_grade' : 'premium_not_offered', { grade: ui.gradeName(d, service.premium.minGrade) })) : null,
      packageForm,
      form || ui.programme(d, service.id, picked.tier) || ui.empty(t('no_programme')),
      h('div', { class: 'section-head section' }, h('h2', null, t('activity_library')), k.button(t('new_activity_h'), function () { k.open('activity', null, { id: '', name: { en: '', hi: '' }, minutes: '15', active: true }); }, 'small')),
      activityForm,
      k.table([t('name'), t('usual_minutes'), t('state_col'), ''], d.activities.map(function (x) {
        return [[L(x.name), ' ', k.missing(x.name)], AS.duration(x.minutes), k.stateChip(x.active),
          k.button(t('edit'), function () { var copyOf = cfg.copy(x); copyOf.minutes = String(copyOf.minutes); k.open('activity', x.id, copyOf); }, null, 'atv-' + x.id)];
      })));
  };

  /* ---------- festivals ---------- */
  /* one festival per line: 2028-03-12 | English name | हिंदी नाम */
  AS.parseFestivals = function (text, existing) {
    var out = [], problems = [], taken = existing.map(function (f) { return f.id; });
    String(text || '').split('\n').forEach(function (line, i) {
      if (!line.trim()) return;
      var p = line.split('|').map(function (x) { return x.trim(); });
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p[0] || '');
      var real = m && (function () { var d = new Date(+m[1], +m[2] - 1, +m[3]); return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3]; })();
      if (!real || !p[1]) { problems.push({ row: i + 1, key: !real ? 'err_date' : 'chk_no_english' }); return; }
      if (existing.concat(out).some(function (f) { return f.date === p[0] && f.name.en.toLowerCase() === p[1].toLowerCase(); })) { problems.push({ row: i + 1, key: 'chk_dup_id' }); return; }
      var id = cfg.makeId(p[1] + ' ' + m[1], taken);
      taken.push(id);
      out.push({ id: id, date: p[0], name: { en: p[1].slice(0, 120), hi: (p[2] || '').slice(0, 120) }, note: { en: '', hi: '' }, services: [], source: '', status: 'check', confirmedBy: '', active: true });
    });
    return { rows: out, problems: problems };
  };
  V['festivals'] = function () {
    var d = cfg.draft(), form = null, editing = k.editing();
    var years = [];
    d.festivals.forEach(function (f) { if (years.indexOf(f.date.slice(0, 4)) < 0) years.push(f.date.slice(0, 4)); });
    years.sort();
    if (years.indexOf(picked.year) < 0) picked.year = years[years.length - 1] || '';
    if (editing && editing.screen === 'festival') {
      var f = editing.model, isNew = !editing.id;
      form = k.editor(isNew ? t('add_festival') : t('edit_item'), [
        k.input(t('date'), f, 'date', { type: 'date' }), k.pair(t('name'), f.name), k.pair(t('note_label'), f.note), k.ticks(t('suggest_services'), f, 'services', k.pairs(d.services, 'name')),
        k.input(t('source_label'), f, 'source', { max: '400' }), k.select(t('entry_status'), f, 'status', [['check', t('date_check')], ['confirmed', t('date_confirmed')]]),
        k.input(t('confirmed_by'), f, 'confirmedBy'), k.tick(t('active'), f, 'active')
      ], function () {
        var value = cfg.copy(f);
        value.name = k.clean(value.name); value.note = k.clean(value.note);
        if (!value.name.en) return refuse('chk_no_english');
        if (isNew) value.id = cfg.makeId(value.name.en + ' ' + value.date.slice(0, 4), d.festivals.map(function (x) { return x.id; }));
        if (commit(isNew ? 'Festival added' : 'Festival changed', value.id, function (c) { put(c.festivals, cfg.copy(value)); })) { picked.year = value.date.slice(0, 4); k.say(t('saved_draft')); k.close(); }
      }, remove('festivals', editing.id, 'Festival'));
    }
    return k.frame(ui.note(t('festival_admin_note')),
      h('div', { class: 'actions' }, k.button(t('add_festival'), function () { k.open('festival', null, { id: '', date: '', name: { en: '', hi: '' }, note: { en: '', hi: '' }, services: [], source: '', status: 'check', confirmedBy: '', active: true }); }, 'small')),
      form,
      years.length ? k.select(t('year_label'), picked, 'year', years.map(function (y) { return [y, y]; }), k.redraw) : null,
      k.table([t('date'), t('name'), t('entry_status'), ''], d.festivals.filter(function (x) { return x.date.slice(0, 4) === picked.year; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }).map(function (x) {
        return [x.date, [L(x.name), ' ', k.missing(x.name), x.active ? null : k.stateChip(false)], ui.chip(t(x.status === 'confirmed' ? 'date_confirmed' : 'date_check'), x.status === 'confirmed' ? 'ok' : 'warn'),
          k.button(t('edit'), function () { k.open('festival', x.id, x); }, null, 'fes-' + x.id)];
      })),
      h('div', { class: 'card pad section' }, h('h2', null, t('bulk_h')), h('p', { class: 'muted' }, t('bulk_hint')), k.input(t('bulk_label'), bulk, 'text', { area: true, max: '12000' }),
        k.button(t('add_all'), function () {
          var result = AS.parseFestivals(bulk.text, cfg.draft().festivals);
          if (result.problems.length) return refuse('import_failed', result.problems.map(k.problemText));
          if (!result.rows.length) return refuse('chk_nothing');
          if (commit('Festivals added', String(result.rows.length), function (c) { c.festivals = c.festivals.concat(cfg.copy(result.rows)); })) {
            picked.year = result.rows[0].date.slice(0, 4); bulk.text = ''; k.say(t('import_done', { added: result.rows.length, updated: 0 })); k.redraw();
          }
        })));
  };

  /* ---------- videos and live links ---------- */
  V['media'] = function () {
    var d = cfg.draft(), form = null, editing = k.editing();
    if (editing && editing.screen === 'media') {
      var m = editing.model, isNew = !editing.id;
      form = k.editor(isNew ? t('add_link') : t('edit_item'), [
        k.select(t('link_kind'), m, 'kind', ['darshan', 'pooja', 'sample'].map(function (x) { return [x, t('kind_' + x)]; })),
        k.pair(t('name'), m.name), k.input(t('link_url'), m, 'url', { max: '500' }), h('p', { class: 'muted' }, t('link_url_hint')),
        h('div', { class: 'pair' }, k.select(t('region_label'), m, 'region', [['india', t('region_india')], ['abroad', t('region_abroad')]]), k.input(t('place_label'), m, 'place', { max: '120' })),
        k.select(t('service_col'), m, 'service', [['', '—']].concat(d.services.map(function (s) { return [s.id, L(s.name)]; }))),
        k.input(t('starts_field'), m, 'starts', { type: 'datetime-local' }), k.pair(t('note_label'), m.note, { area: true, max: '500' }),
        k.input(t('source_label'), m, 'source', { max: '500' }),
        k.select(t('entry_status'), m, 'status', ['draft', 'reference', 'listed', 'demo', 'suspended'].map(function (s) { return [s, t('mst_' + s)]; })),
        h('div', { class: 'pair' }, k.input(t('checked_by'), m, 'checkedBy'), k.input(t('verified_on'), m, 'checkedOn', { type: 'date' })),
        ui.note(t('link_privacy_hint')), k.tick(t('active'), m, 'active')
      ], function () {
        var value = cfg.copy(m);
        value.name = k.clean(value.name); value.note = k.clean(value.note);
        ['url', 'source', 'place'].forEach(function (key) { value[key] = String(value[key] || '').trim(); });
        if (!value.name.en) return refuse('chk_no_english');
        if (isNew) value.id = cfg.makeId(value.name.en, d.media.map(function (x) { return x.id; }));
        if (commit(isNew ? 'Link added' : 'Link changed', value.id, function (c) { put(c.media, cfg.copy(value)); })) { picked.kind = value.kind; k.say(t('saved_draft')); k.close(); }
      }, remove('media', editing.id, 'Link'));
    }
    return k.frame(ui.note(t('media_admin_note')),
      k.select(t('link_kind'), picked, 'kind', ['darshan', 'pooja', 'sample'].map(function (x) { return [x, t('kind_' + x) + ' (' + d.media.filter(function (m) { return m.kind === x; }).length + ')']; }), k.redraw),
      h('div', { class: 'actions' }, k.button(t('add_link'), function () { k.open('media', null, { id: '', kind: picked.kind, name: { en: '', hi: '' }, note: { en: '', hi: '' }, url: '', region: 'india', place: '', starts: '', service: '', source: '', status: 'draft', checkedBy: '', checkedOn: '', active: true }); }, 'small')),
      form,
      k.table([t('name'), t('region_label'), t('entry_status'), ''], d.media.filter(function (x) { return x.kind === picked.kind; }).map(function (x) {
        return [[L(x.name), ' ', k.missing(x.name), x.active ? null : k.stateChip(false)], t('region_' + x.region), ui.chip(t('mst_' + x.status), x.status === 'listed' ? 'ok' : 'warn'),
          k.button(t('edit'), function () { k.open('media', x.id, x); }, null, 'med-' + x.id)];
      })));
  };
})();

;
/* ===== admin-finance.js ===== */
/* Admin screens for money: price rules, tax and cancellation policies, the booking desk
   (quotations, payments, refunds, settlements), private commission and discounts, and integrations.
   Price rules and policies follow draft and publish. The desk, commission and discounts act at once.
   DEMO: no sign-in, so typed names are not verified. NO MONEY is collected or sent by this app. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, fin = AS.finance, orders = fin.orders, k = AS.adminKit, V = AS.adminViews;
  var picked = { component: '' };
  var desk = { id: '', editor: null, pay: { amount: '', method: 'upi', reference: '', date: '', by: '' }, names: {}, refund: { reference: '', by: '' }, cancel: { reason: '', failure: false }, message: '' };
  var discountForm = { code: '', type: 'percent', value: '', from: '', to: '' };

  function money(n) { return AS.money(n); }
  function commit(action, detail, change) {
    var before = cfg.validate(cfg.draft()).errors.map(k.problemText);
    var trial = cfg.copy(cfg.draft());
    change(trial);
    var problems = cfg.validate(trial).errors.map(k.problemText).filter(function (x) { return before.indexOf(x) < 0; });
    if (problems.length) { k.say(t('fix_errors'), true, problems); k.redraw(); return false; }
    cfg.edit(action, detail, change);
    return true;
  }
  function refuse(key) { k.say(t(key), true); k.redraw(); }
  function numberOr(v, empty) { var s = String(v === undefined || v === null ? '' : v).trim(); return s === '' ? empty : Number(s); }

  /* ---------- price rules ---------- */
  V['price-rules'] = function () {
    var d = cfg.draft(), form = null, editing = k.editing();
    if (editing && editing.screen === 'price') {
      var m = editing.model, isNew = !editing.id;
      var isPriest = ['main_priest', 'support_priest', 'acharya'].indexOf(m.component) >= 0;
      form = k.editor(isNew ? t('add_price') : t('edit_item'), [
        k.pair(t('name'), m.name),
        h('div', { class: 'pair' }, k.select(t('component_label'), m, 'component', fin.COMPONENTS.map(function (x) { return [x, t('comp_' + x)]; }), k.redraw),
          k.select(t('calc_label'), m, 'calc', fin.CALCS.map(function (x) { return [x, t('calc_' + x)]; }), k.redraw),
          k.input(m.calc === 'percent' ? t('percent_label') : t('rate_inr'), m, 'rate', { max: '12' }),
          m.calc === 'per_block' ? k.input(t('block_label'), m, 'block', { max: '9' }) : null),
        isPriest ? k.select(t('role_label'), m, 'role', [['', '—']].concat(d.lists.pro_roles.options.map(function (o) { return [o.id, L(o.label)]; }))) : null,
        m.calc === 'percent' ? k.ticks(t('percent_of'), m, 'percentOf', fin.COMPONENTS.filter(function (x) { return x !== 'platform'; }).map(function (x) { return [x, t('comp_' + x)]; })) : null,
        m.component === 'ritual' ? k.ticks(t('includes_label'), m, 'includes', ['main_priest', 'support_priest', 'acharya', 'samagri'].map(function (x) { return [x, t('comp_' + x)]; })) : null,
        h('p', { class: 'muted' }, t('applies_hint')),
        k.ticks(t('services_h'), m, 'services', k.pairs(d.services, 'name')),
        k.ticks(t('packages_h'), m, 'tiers', k.pairs(d.lists.service_tiers.options)),
        k.ticks(t('modes'), m, 'modes', k.pairs(d.lists.modes.options)),
        h('div', { class: 'pair' }, k.input(t('from_date'), m, 'from', { type: 'date' }), k.input(t('to_date'), m, 'to', { type: 'date' }), k.input(t('priority_label'), m, 'priority', { max: '4' }),
          k.select(t('tax_category'), m, 'taxCategory', Object.keys(d.policies.tax).map(function (x) { return [x, t('tax_cat_' + x)]; }))),
        k.tick(t('sample_price_tick'), m, 'sample'), k.tick(t('active'), m, 'active')
      ], function () {
        var value = cfg.copy(m);
        value.name = k.clean(value.name);
        if (!value.name.en) return refuse('chk_no_english');
        value.rate = numberOr(value.rate, 0); value.block = numberOr(value.block, 0); value.priority = numberOr(value.priority, 0);
        if (!isFinite(value.rate) || !isFinite(value.block) || !isFinite(value.priority)) return refuse('err_number');
        /* settings that do not belong to this kind of rule are dropped */
        if (['main_priest', 'support_priest', 'acharya'].indexOf(value.component) < 0) value.role = '';
        if (value.calc !== 'percent') value.percentOf = [];
        if (value.component !== 'ritual') value.includes = [];
        if (value.calc !== 'per_block') value.block = 0;
        if (isNew) value.id = cfg.makeId(value.name.en, d.priceRules.map(function (x) { return x.id; }));
        if (commit(isNew ? 'Price rule added' : 'Price rule changed', value.id, function (c) {
          var at = -1;
          c.priceRules.forEach(function (x, i) { if (x.id === value.id) at = i; });
          if (at >= 0) c.priceRules[at] = cfg.copy(value); else c.priceRules.push(cfg.copy(value));
        })) { k.say(t('saved_draft')); k.close(); }
      }, !isNew && !cfg.wasPublished('priceRules', editing.id) ? k.button(t('delete'), function () {
        var gone = editing.id;
        if (commit('Price rule deleted', gone, function (c) { c.priceRules = c.priceRules.filter(function (x) { return x.id !== gone; }); })) k.close();
      }, 'outline') : null);
    }
    var rows = d.priceRules.filter(function (r) { return !picked.component || r.component === picked.component; });
    return k.frame(ui.note(t('price_admin_note')),
      h('div', { class: 'actions' }, k.button(t('add_price'), function () { k.open('price', null, { id: '', name: { en: '', hi: '' }, component: 'ritual', role: '', calc: 'fixed', rate: '', block: 0, percentOf: [], services: [], tiers: [], modes: [], includes: [], taxCategory: 'ritual_service', from: '', to: '', priority: 0, sample: false, active: true }); }, 'small')),
      form, k.select(t('component_label'), picked, 'component', [['', t('any_word')]].concat(fin.COMPONENTS.map(function (x) { return [x, t('comp_' + x)]; })), k.redraw),
      k.table([t('name'), t('component_label'), t('calc_label'), t('amount_col'), ''], rows.map(function (r) {
        return [[L(r.name), ' ', k.missing(r.name), r.sample ? ui.chip(t('sample_word'), 'warn') : null, r.active ? null : k.stateChip(false)], t('comp_' + r.component), t('calc_' + r.calc),
          r.calc === 'percent' ? r.rate + '%' : r.calc === 'quote' || !r.rate ? t('price_quote') : money(r.rate), k.button(t('edit'), function () { var copyOf = cfg.copy(r); copyOf.rate = String(copyOf.rate); k.open('price', r.id, copyOf); }, null, 'prc-' + r.id)];
      })), ui.note(t('item_price_hint')));
  };

  /* ---------- tax, advance and cancellation ---------- */
  AS.policiesFromEditor = function (m) {
    var out = { advancePercent: numberOr(m.advancePercent, NaN), quoteValidDays: numberOr(m.quoteValidDays, NaN), roundRupee: !!m.roundRupee, sample: !!m.sample, tax: {}, cancellation: {} };
    var bad = !isFinite(out.advancePercent) || !isFinite(out.quoteValidDays);
    m.taxRows.forEach(function (r) {
      var rate = numberOr(r.rate, null);
      if (rate !== null && !isFinite(rate)) bad = true;
      out.tax[r.id] = { rate: rate, inclusive: !!r.inclusive };
    });
    /* slabs are typed as days:percent, for example 15:100, 7:50, 0:0 */
    m.cancelRows.forEach(function (r) {
      var slabs = [];
      String(r.text).split(',').forEach(function (part) {
        if (!part.trim()) return;
        var x = /^\s*(\d{1,4})\s*:\s*(\d{1,3})\s*$/.exec(part);
        if (x) slabs.push({ minDays: Number(x[1]), refund: Number(x[2]) }); else bad = true;
      });
      out.cancellation[r.id] = { slabs: slabs, nonRefundable: !!r.nonRefundable };
    });
    return bad ? { error: 'chk_policy' } : { policies: out };
  };
  V['policies'] = function () {
    var d = cfg.draft(), editing = k.editing(), form = null;
    function model() {
      var p = d.policies;
      return { advancePercent: String(p.advancePercent), quoteValidDays: String(p.quoteValidDays), roundRupee: p.roundRupee, sample: p.sample,
        taxRows: Object.keys(p.tax).map(function (id) { return { id: id, rate: p.tax[id].rate === null ? '' : String(p.tax[id].rate), inclusive: p.tax[id].inclusive }; }),
        cancelRows: Object.keys(p.cancellation).map(function (id) { return { id: id, text: p.cancellation[id].slabs.map(function (s) { return s.minDays + ':' + s.refund; }).join(', '), nonRefundable: p.cancellation[id].nonRefundable }; }) };
    }
    if (editing && editing.screen === 'policy') {
      var m = editing.model;
      form = k.editor(t('policies_h'), [
        h('div', { class: 'pair' }, k.input(t('advance_percent'), m, 'advancePercent', { max: '3' }), k.input(t('valid_days'), m, 'quoteValidDays', { max: '3' })),
        k.tick(t('round_rupee'), m, 'roundRupee'),
        h('h3', null, t('tax_label')), h('p', { class: 'note bad' }, t('tax_admin_note')),
        m.taxRows.map(function (r) { return h('div', { class: 'rule-row' }, k.input(t('tax_cat_' + r.id) + ' %', r, 'rate', { max: '6' }), k.tick(t('tax_inclusive'), r, 'inclusive')); }),
        h('h3', null, t('cancellation_h')), h('p', { class: 'muted' }, t('slab_hint')),
        m.cancelRows.map(function (r) { return h('div', { class: 'rule-row' }, k.input(t('cat_' + r.id), r, 'text', { max: '120' }), k.tick(t('non_refundable'), r, 'nonRefundable')); }),
        k.tick(t('sample_policy_tick'), m, 'sample')
      ], function () {
        var result = AS.policiesFromEditor(m);
        if (result.error) return refuse(result.error);
        if (commit('Money policies changed', 'policies', function (c) { var next = cfg.copy(result.policies); Object.keys(next).forEach(function (key) { c.policies[key] = next[key]; }); })) { k.say(t('saved_draft')); k.close(); }
      });
    }
    var p = d.policies;
    return k.frame(ui.note(t('policy_note')), h('div', { class: 'actions' }, k.button(t('edit'), function () { k.open('policy', 'money', model()); }, 'small', 'pol-money')), form,
      h('p', null, t('advance_percent') + ': ' + p.advancePercent + '% · ' + t('valid_days') + ': ' + p.quoteValidDays),
      k.table([t('tax_category'), t('tax_label')], Object.keys(p.tax).map(function (id) { return [t('tax_cat_' + id), p.tax[id].rate === null ? ui.chip(t('tax_not_set'), 'warn') : p.tax[id].rate + '%' + (p.tax[id].inclusive ? ' (' + t('tax_inclusive') + ')' : '')]; })),
      h('h2', { class: 'section' }, t('cancellation_h')), p.sample ? ui.chip(t('sample_word'), 'warn') : null,
      k.table([t('component_label'), t('cancel_terms')], Object.keys(p.cancellation).map(function (id) {
        var x = p.cancellation[id];
        return [t('cat_' + id), x.nonRefundable ? t('non_refundable') : x.slabs.map(function (s) { return t('slab_text', { days: s.minDays, percent: s.refund }); }).join('; ')];
      })));
  };

  /* ---------- the desk: quotations, payments and refunds ---------- */
  function quoteEditorModel(order) {
    var current = fin.current(order);
    var source = current ? current.lines : order.lines;
    return { id: order.no, discount: current ? String(current.totals.discount || '') : '', discountReason: current ? current.discountReason : '', code: '', by: desk.editor ? desk.editor.by : '',
      lines: cfg.copy(source).map(function (l) { l.text = l.amount === null ? '' : String(l.amount); l.was = l.amount; l.wasState = l.state; return l; }), extra: { name: '', amount: '', component: 'other' } };
  }
  /* the typed amounts become quotation lines; a changed amount is marked "custom" and needs a reason */
  AS.quoteLinesFromEditor = function (m) {
    var bad = false;
    var lines = m.lines.map(function (l) {
      var out = cfg.copy(l);
      delete out.text; delete out.was; delete out.wasState;
      var text = String(l.text).trim();
      var amount = text === '' ? null : Number(text);
      if (amount !== null && !(amount >= 0 && isFinite(amount) && Math.abs(amount * 100 - Math.round(amount * 100)) < 1e-6)) bad = true;
      if (amount !== l.was) { out.amount = amount; out.state = amount === null ? 'quote' : 'custom'; out.quantity = 1; out.rate = null; }
      return out;
    });
    return bad ? { error: 'o_amount' } : { lines: lines };
  };
  function say(result, good) { desk.message = result.ok ? good || 'done_word' : result.error; k.say(t(desk.message), !result.ok); k.redraw(); }

  function quoteBuilder(order) {
    var m = desk.editor && desk.editor.id === order.no ? desk.editor : (desk.editor = quoteEditorModel(order));
    var preview = h('div', { 'aria-live': 'polite' });
    function drawPreview() {
      var result = AS.quoteLinesFromEditor(m);
      preview.textContent = '';
      if (result.error) { preview.appendChild(h('p', { class: 'error' }, t(result.error))); return; }
      var totals = fin.totals(result.lines, cfg.published().policies, Number(m.discount) || 0);
      preview.appendChild(h('p', null, h('strong', null, t(totals.unpriced ? 'partial_total' : totals.taxUnknown ? 'total_before_tax' : 'total_label') + ': ' + money(totals.total)),
        totals.unpriced ? ' · ' + t('unpriced_note', { n: totals.unpriced }) : ''));
      var split = fin.supplierBreakdown(totals, fin.privateSettings().commission);
      if (split.length) preview.appendChild(k.table([t('supplier_col'), t('gross_col'), t('commission_col'), t('net_col')], split.map(function (s) { return [t('sup_' + s.supplier), money(s.gross), money(s.commission), money(s.net)]; })));
    }
    var rows = m.lines.map(function (l, i) {
      var row = h('fieldset', { class: 'activity-row' }, h('legend', null, L(l.label)),
        h('div', { class: 'rule-row' }, k.input(t('amount_col') + ' (₹)', l, 'text', { max: '12' }), k.input(t('reason_word'), l, 'reason', { max: '200' }), k.tick(t('leave_out'), l, 'excluded'),
          l.key.indexOf('extra_') === 0 ? k.button(t('remove'), function () { m.lines.splice(i, 1); k.redraw(); }) : null));
      row.addEventListener('input', drawPreview); row.addEventListener('change', drawPreview);
      return row;
    });
    var discountBox = h('div', { class: 'pair' }, k.input(t('discount') + ' (₹)', m, 'discount', { max: '12' }), k.input(t('discount_reason'), m, 'discountReason', { max: '200' }), k.input(t('discount_code'), m, 'code', { max: '30' }),
      k.button(t('apply_code'), function () {
        var result = AS.quoteLinesFromEditor(m);
        if (result.error) return refuse(result.error);
        var before = fin.totals(result.lines, cfg.published().policies, 0).subtotal;
        var found = fin.discountFor(m.code, before, cfg.today());
        if (!found) return refuse('o_bad_code');
        m.discount = String(found.amount); m.discountReason = t('discount_code') + ' ' + found.code; k.redraw();
      }));
    discountBox.addEventListener('input', drawPreview);
    drawPreview();
    return h('div', { class: 'card pad section' }, h('h3', null, t('build_quote')), h('p', { class: 'muted' }, t('quote_hint')), rows,
      h('div', { class: 'card pad new-activity' }, h('h4', null, t('add_line')), h('div', { class: 'rule-row' }, k.input(t('name'), m.extra, 'name', { max: '120' }), k.input(t('amount_col') + ' (₹)', m.extra, 'amount', { max: '12' }),
        k.select(t('component_label'), m.extra, 'component', ['special', 'other'].map(function (x) { return [x, t('comp_' + x)]; })),
        k.button(t('add_line'), function () {
          var amount = Number(m.extra.amount);
          if (!m.extra.name.trim()) return refuse('chk_no_english');
          if (!(amount > 0)) return refuse('o_amount');
          var n = 1;
          while (m.lines.some(function (l) { return l.key === 'extra_' + n; })) n++;
          m.lines.push({ key: 'extra_' + n, component: m.extra.component, label: { en: m.extra.name.trim(), hi: m.extra.name.trim() }, quantity: 1, rate: null, amount: amount, state: 'custom', taxCategory: 'ritual_service', taxRate: null, excluded: false, reason: t('added_by_staff'), rule: '', text: String(amount), was: amount });
          m.extra = { name: '', amount: '', component: 'other' }; k.redraw();
        }))),
      discountBox, preview, k.input(t('your_name'), m, 'by', { max: '80' }),
      h('p', null, h('button', { type: 'button', class: 'btn', 'data-focus': 'send-quote', onclick: function () {
        var result = AS.quoteLinesFromEditor(m);
        if (result.error) return refuse(result.error);
        var sent = orders.sendQuote(order.no, { lines: result.lines, discount: m.discount === '' ? 0 : Number(m.discount), discountReason: m.discountReason, by: m.by });
        if (sent.ok) desk.editor = null;
        say(sent, 'quote_sent');
      } }, t('send_quote'))));
  }

  function paymentDesk(order) {
    var m = fin.money(order), out = [];
    if (!fin.accepted(order)) return null;
    var open = fin.PAYABLE.indexOf(order.status) >= 0;
    out.push(h('h3', null, t('payments_h')), h('p', null, t('total_label') + ': ' + money(m.total) + ' · ' + t('paid_approved') + ': ' + money(m.paid) + ' · ' + t('balance') + ': ' + money(m.balance)));
    order.payments.forEach(function (p) {
      var box = { by: desk.names[order.no + p.id] || '' };
      var field = k.input(t('approver_name'), box, 'by', { max: '80' });
      field.addEventListener('input', function () { desk.names[order.no + p.id] = box.by; });
      out.push(h('div', { class: 'card pad payment' }, h('p', null, money(p.amount) + ' · ' + t('method_' + p.method) + ' · ' + p.reference + ' · ' + t('recorded_by') + ' ' + p.by + ' ', ui.chip(t('ps_' + p.state), p.state === 'approved' ? 'ok' : 'warn')),
        p.state === 'recorded' && open ? [field, h('div', { class: 'actions' },
          h('button', { type: 'button', class: 'btn small', 'data-focus': 'approve-' + p.id, onclick: function () { say(orders.decidePayment(order.no, p.id, true, box.by), 'payment_approved'); } }, t('approve_word')),
          h('button', { type: 'button', class: 'btn small outline', onclick: function () { say(orders.decidePayment(order.no, p.id, false, box.by), 'payment_rejected'); } }, t('reject_word')))] : null));
    });
    if (open && m.balance - m.waiting > 0) {
      var f = desk.pay;
      out.push(h('div', { class: 'card pad new-activity' }, h('h4', null, t('record_payment')), h('p', { class: 'muted' }, t('record_hint')),
        h('div', { class: 'pair' }, k.input(t('amount_col') + ' (₹)', f, 'amount', { max: '12' }), k.select(t('how_paid'), f, 'method', fin.METHODS.map(function (x) { return [x, t('method_' + x)]; })),
          k.input(t('payment_reference'), f, 'reference', { max: '80' }), k.input(t('received_on'), f, 'date', { type: 'date' }), k.input(t('your_name'), f, 'by', { max: '80' })),
        h('button', { type: 'button', class: 'btn small', 'data-focus': 'record-payment', onclick: function () {
          var result = orders.recordPayment(order.no, { amount: Number(f.amount), method: f.method, reference: f.reference, date: f.date, by: f.by });
          if (result.ok) desk.pay = { amount: '', method: f.method, reference: '', date: '', by: f.by };
          say(result, 'payment_recorded');
        } }, t('record_payment'))));
    }
    return h('div', { class: 'card pad section' }, out);
  }

  function refundDesk(order) {
    if (order.refund) {
      var f = desk.refund;
      return h('div', { class: 'card pad section' }, h('h3', null, t('refund_word') + ': ' + money(order.refund.amount) + ' · ' + t('rf_' + order.refund.state)),
        h('p', null, t('reason_word') + ': ' + order.cancelled.reason),
        ui.refundTimeline(order, order.refund), order.refund.state !== 'paid' ? ui.idCheckDesk(order) : null,
        order.refund.state === 'requested' ? [k.input(t('approver_name'), f, 'by', { max: '80' }), h('button', { type: 'button', class: 'btn small', 'data-focus': 'approve-refund', onclick: function () { var r = orders.approveRefund(order.no, f.by); if (r.ok) f.by = ''; say(r, 'refund_ok'); } }, t('approve_refund'))] : null,
        order.refund.state === 'approved' ? [h('p', { class: 'muted' }, t('send_money_first')), h('div', { class: 'pair' }, k.input(t('payment_reference'), f, 'reference', { max: '80' }), k.input(t('your_name'), f, 'by', { max: '80' })),
          h('button', { type: 'button', class: 'btn small', 'data-focus': 'refund-paid', onclick: function () { var r = orders.refundPaid(order.no, f); if (r.ok) desk.refund = { reference: '', by: '' }; say(r, 'refund_ok'); } }, t('mark_refunded'))] : null);
    }
    if (['completed', 'cancelled', 'refunded'].indexOf(order.status) >= 0) return null;
    var m = desk.cancel;
    return h('details', { class: 'card faq section' }, h('summary', null, t('cancel_booking')), k.input(t('reason_word'), m, 'reason', { max: '500' }), k.tick(t('supplier_failed'), m, 'failure'), k.input(t('your_name'), m, 'by', { max: '80' }),
      h('p', null, h('button', { type: 'button', class: 'btn small outline', onclick: function () {
        if (!window.confirm(t('confirm_cancel'))) return;
        var r = orders.cancel(order.no, { reason: m.reason, by: m.by, supplierFailure: m.failure });
        if (r.ok) desk.cancel = { reason: '', failure: false };
        say(r, 'done_word');
      } }, t('cancel_booking'))));
  }

  function settlements() {
    var sums = {};
    var commission = fin.privateSettings().commission;
    orders.all().forEach(function (o) {
      var quote = fin.accepted(o);
      if (!quote || !fin.money(o).paid || o.cancelled) return;
      fin.supplierBreakdown(quote.totals, commission).forEach(function (s) {
        var x = sums[s.supplier] || (sums[s.supplier] = { gross: 0, commission: 0, net: 0 });
        ['gross', 'commission', 'net'].forEach(function (key) { x[key] = fin.rupees(fin.paise(x[key]) + fin.paise(s[key])); });
      });
    });
    var keys = Object.keys(sums);
    return h('div', { class: 'section' }, h('h2', null, t('settlements_h')), h('p', { class: 'muted' }, t('settlements_note')),
      keys.length ? k.table([t('supplier_col'), t('gross_col'), t('commission_col'), t('net_col')], keys.map(function (s) { return [t('sup_' + s), money(sums[s].gross), money(sums[s].commission), money(sums[s].net)]; })) : ui.empty(t('nothing_yet')));
  }

  V['finance'] = function () {
    var list = orders.all();
    if (!list.some(function (o) { return o.no === desk.id; })) desk.id = list[0] ? list[0].no : '';
    var order = desk.id ? orders.get(desk.id) : null;
    var chooser = list.length ? k.select(t('choose_booking'), desk, 'id', list.map(function (o) { return [o.no, o.no + ' · ' + AS.serviceName(o.service) + ' · ' + t('o_' + o.status)]; }), function () { desk.editor = null; k.redraw(); }) : null;
    var canQuote = order && ['submitted', 'under_review', 'awaiting_approval', 'payment_pending'].indexOf(order.status) >= 0 && !fin.money(order).paid && !fin.money(order).waiting;
    return k.frame(h('p', { class: 'note bad' }, t('desk_note')), chooser,
      !order ? ui.empty(t('no_requests')) : [
        h('div', { class: 'chips' }, ui.orderStatus(order.status), h('a', { href: '#/order/' + order.no }, t('customer_view'))),
        order.request ? h('p', { class: 'warnings-line' }, t('customer_asked') + ': ' + order.request) : null,
        canQuote ? quoteBuilder(order) : null, paymentDesk(order), refundDesk(order)],
      settlements());
  };

  /* ---------- private commission and discount codes ---------- */
  AS.privateFromEditor = function (rows, existing) {
    var commission = {}, bad = false;
    rows.forEach(function (r) {
      var text = String(r.value).trim();
      if (text === '') return;
      var value = Number(text);
      if (!(value >= 0) || (r.type === 'percent' && value > 100)) bad = true;
      commission[r.supplier] = { type: r.type, value: value };
    });
    return bad ? { error: 'err_number' } : { value: { commission: commission, discounts: existing } };
  };
  var commissionRows = null;
  V['commission'] = function () {
    var settings = fin.privateSettings();
    if (!commissionRows) commissionRows = fin.SUPPLIERS.map(function (s) { var x = settings.commission[s]; return { supplier: s, type: x ? x.type : 'percent', value: x ? String(x.value) : '' }; });
    var f = discountForm;
    return k.frame(h('p', { class: 'note bad' }, t('private_note')),
      h('form', { class: 'card pad editor', id: 'editor', novalidate: true, onsubmit: function (e) {
        e.preventDefault();
        var result = AS.privateFromEditor(commissionRows, fin.privateSettings().discounts);
        if (result.error) return refuse(result.error);
        fin.savePrivate(result.value); commissionRows = null; k.say(t('saved_now')); k.redraw();
      } }, h('h2', null, t('commission_h')), h('p', { class: 'muted' }, t('commission_hint')),
        commissionRows.map(function (r) { return h('div', { class: 'rule-row' }, k.select(t('sup_' + r.supplier), r, 'type', [['percent', t('type_percent')], ['amount', t('type_amount')]]), k.input(t('value_word'), r, 'value', { max: '10' })); }),
        h('button', { type: 'submit', class: 'btn' }, t('save_now'))),
      h('div', { class: 'card pad section' }, h('h2', null, t('discounts_h')),
        settings.discounts.length ? k.table([t('discount_code'), t('value_word'), t('valid_period'), ''], settings.discounts.map(function (d, i) {
          return [[d.code, ' ', k.stateChip(d.active)], d.type === 'percent' ? d.value + '%' : money(d.value), (d.from || '…') + ' – ' + (d.to || '…'),
            k.button(t(d.active ? 'switch_off' : 'switch_on'), function () { var s = fin.privateSettings(); s.discounts[i].active = !s.discounts[i].active; fin.savePrivate(s); k.redraw(); })];
        })) : ui.empty(t('nothing_yet')),
        h('div', { class: 'pair' }, k.input(t('discount_code'), f, 'code', { max: '20' }), k.select(t('calc_label'), f, 'type', [['percent', t('type_percent')], ['amount', t('type_amount')]]), k.input(t('value_word'), f, 'value', { max: '10' }), k.input(t('from_date'), f, 'from', { type: 'date' }), k.input(t('to_date'), f, 'to', { type: 'date' })),
        k.button(t('add_discount'), function () {
          var code = String(f.code).trim().toUpperCase(), value = Number(f.value), s = fin.privateSettings();
          if (!/^[A-Z0-9_-]{3,20}$/.test(code)) return refuse('o_bad_code_format');
          if (s.discounts.some(function (d) { return d.code === code; })) return refuse('chk_dup_id');
          if (!(value > 0) || (f.type === 'percent' && value > 100)) return refuse('err_number');
          if (f.from && f.to && f.to < f.from) return refuse('err_not_before');
          s.discounts.push({ code: code, type: f.type, value: value, from: f.from, to: f.to, active: true });
          fin.savePrivate(s); discountForm = { code: '', type: 'percent', value: '', from: '', to: '' }; k.say(t('saved_now')); k.redraw();
        })));
  };

  V['integrations'] = function () {
    return k.frame(ui.note(t('integrations_note')), k.table([t('service_col'), t('mode_col'), t('needed_col')],
      [['payments', 'manual'], ['maps', 'manual'], ['video', 'manual'], ['messages', 'off'], ['hotels', 'manual'], ['travel', 'manual']].map(function (x) {
        return [t('int_' + x[0]), ui.chip(t('mode_' + x[1] + '_int'), 'plain'), t('int_need_' + x[0])];
      })));
  };
})();

;
/* ===== admin-ops.js ===== */
/* Admin operations: booking workspace (confirm each service, allocate people, run and close the booking),
   reports, reviews and support, and message texts.
   Everything except message texts acts at once. DEMO: no sign-in, so typed names are not verified. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, ops = AS.ops, fin = AS.finance, orders = fin.orders, k = AS.adminKit, V = AS.adminViews;
  var QUEUES = ['new', 'quotation', 'confirming', 'confirmed', 'in_progress', 'completed', 'cancelled'];
  var QUEUE_OF = { submitted: 'new', under_review: 'new', awaiting_approval: 'quotation', payment_pending: 'confirming', partially_confirmed: 'confirming', confirmed: 'confirmed', in_progress: 'in_progress', completed: 'completed', cancelled: 'cancelled', refund_pending: 'cancelled', refunded: 'cancelled' };
  var desk = { queue: '', id: '', by: '', forms: {} };
  var report = { from: '', to: '' };
  var mod = { by: '', reason: {}, reply: {} };

  function say(result, good) { k.say(t(result.ok ? good || 'done_word' : result.error) + (result.other ? ' (' + result.other + ')' : ''), !result.ok); k.redraw(); }
  function form(id, blank) { return desk.forms[id] || (desk.forms[id] = blank); }
  function when(iso) { return new Date(iso).toLocaleString(AS.locale(), { dateStyle: 'medium', timeStyle: 'short' }); }
  function go(label, focus, fn, cls) { return k.button(label, fn, cls || 'outline small', focus); }

  function lineCard(order, l) {
    var id = order.no + ':' + l.key;
    var f = form(id, { party: '', reference: '', proof: '', reason: '', offer: '', person: '', consent: false, why: '' });
    var live = ops.LIVE.indexOf(order.status) >= 0;
    var body = [];
    if (l.status === 'self') body.push(h('p', { class: 'muted' }, t('self_line_note')));
    else if (live && l.status !== 'dropped') {
      if (l.type === 'priest') {
        body.push(l.people.length ? h('ul', { class: 'lines' }, l.people.map(function (p) {
          var state = ops.personState(p);
          return h('li', null, h('span', null, ui.personName(p.id) + (state === 'proposed' ? ' · ' + t('reply_by', { time: when(p.expires) }) : '')), h('span', { class: 'updown' }, ui.chip(t('pr_' + state), state === 'accepted' ? 'ok' : 'warn'),
            l.status !== 'confirmed' && l.status !== 'delivered' ? go(t('remove'), null, function () { say(ops.unassign(order.no, l.key, p.id, desk.by)); }) : null));
        })) : null);
        if (['requested', 'checking', 'held'].indexOf(l.status) >= 0) {
          var choices = ops.candidates(order, l.key).filter(function (x) { return !x.already; });
          if (!choices.some(function (x) { return x.person.id === f.person; })) f.person = '';
          body.push(choices.length ? h('div', { class: 'rule-row' }, k.select(t('ask_person'), f, 'person', [['', t('choose')]].concat(choices.map(function (x) {
            return [x.person.id, L(x.person.name) + (x.person.grade ? ' · ' + x.person.grade.toUpperCase() : '') + (x.clash ? ' · ' + t('busy_with', { booking: x.clash }) : x.period.state === 'unavailable' ? ' · ' + t('av_busy') : x.period.state === 'free' ? ' · ' + t('av_free') : ' · ' + t('av_unknown'))];
          }))), go(t('send_request'), 'ask-' + l.key, function () { if (!f.person) return say({ ok: false, error: 'err_required' }); say(ops.assign(order.no, l.key, f.person, desk.by), 'request_sent'); }, 'small')) : h('p', { class: 'warnings-line' }, t('no_eligible')));
        }
      }
      if (['requested', 'checking', 'held'].indexOf(l.status) >= 0) {
        if (l.status === 'held') body.push(h('p', { class: 'muted' }, t('held_until', { time: when(l.hold) })));
        body.push(h('div', { class: 'actions' }, l.status !== 'checking' ? go(t('mark_checking'), null, function () { say(ops.check(order.no, l.key, desk.by)); }) : null, go(t('place_hold'), 'hold-' + l.key, function () { say(ops.hold(order.no, l.key, desk.by)); })));
        if (order.status !== 'in_progress') body.push(h('details', { class: 'card faq' }, h('summary', null, t('record_confirmation')), h('p', { class: 'muted' }, t(l.type === 'temple' ? 'confirm_temple_hint' : 'confirm_hint')),
          h('div', { class: 'pair' }, k.input(t('confirming_party'), f, 'party', { max: '120' }), k.input(t('their_reference'), f, 'reference', { max: '80' }), k.input(t('proof_note'), f, 'proof', { max: '300' })),
          go(t('record_confirmation'), 'confirm-' + l.key, function () { say(ops.confirm(order.no, l.key, { party: f.party, reference: f.reference, proof: f.proof, by: desk.by }), 'line_confirmed_msg'); }, 'small')));
      }
      if (l.status === 'confirmed' || l.status === 'delivered') body.push(h('p', { class: 'muted' }, t('record_line', { party: l.confirmation.party, reference: l.confirmation.reference, by: l.confirmation.by, time: when(l.confirmation.at) })));
      if (l.status === 'confirmed' && order.status === 'in_progress') body.push(go(t('mark_delivered'), 'deliver-' + l.key, function () { say(ops.deliver(order.no, l.key, desk.by)); }, 'small'));
      if (l.status === 'unavailable') {
        body.push(h('p', { class: 'warnings-line' }, t('reason_word') + ': ' + l.problem + (l.alternative ? ' · ' + t('offer_waiting') + ': ' + l.alternative : '')),
          h('div', { class: 'rule-row' }, k.input(t('alternative_text'), f, 'offer', { max: '300' }), go(t('offer_alternative'), 'offer-' + l.key, function () { say(ops.offer(order.no, l.key, { text: f.offer, by: desk.by }), 'offer_sent'); })),
          l.mandatory ? h('p', { class: 'muted' }, t('mandatory_unavailable_hint')) : h('div', { class: 'rule-row' }, k.tick(t('consent_drop'), f, 'consent'), go(t('leave_out_service'), 'drop-' + l.key, function () { say(ops.drop(order.no, l.key, { consent: f.consent, by: desk.by })); })));
      } else if (l.status !== 'delivered') {
        body.push(h('details', { class: 'card faq' }, h('summary', null, t('cannot_serve')), k.input(t('reason_word'), f, 'reason', { max: '300' }),
          go(t('mark_unavailable'), 'unavail-' + l.key, function () { say(ops.unavailable(order.no, l.key, { reason: f.reason, by: desk.by }), 'done_word'); })));
      }
      if (!l.fixed && l.status !== 'delivered' && order.status !== 'in_progress') body.push(h('div', { class: 'rule-row' }, k.input(t('why_change_need'), f, 'why', { max: '200' }),
        go(t(l.mandatory ? 'make_optional' : 'make_required'), 'need-' + l.key, function () { say(ops.setMandatory(order.no, l.key, !l.mandatory, { reason: f.why, by: desk.by })); })));
    }
    return h('div', { class: 'card pad op-line' }, h('div', { class: 'section-head' }, h('h3', null, ui.lineName(l)), h('span', { class: 'chips' }, l.status !== 'self' ? ui.chip(t(l.mandatory ? 'mandatory' : 'optional'), 'plain') : null, ui.opsLineChip(l))), body);
  }

  /* the office records which proof it looked at; no number is typed */
  ui.idCheckDesk = function (order) {
    var f = form(order.no + ':idcheck', { type: '', nameMatches: false, accountOwn: false, by: '' });
    var c = cfg.published();
    var chosenAtBooking = order.answers.booker_id ? AS.legal.idName(order.answers.booker_id) : t('none_word');
    return h('details', { class: 'card faq section' }, h('summary', null, t('id_check_h') + (order.idCheck ? ' ✓' : '')),
      h('p', { class: 'muted' }, t('id_at_booking') + ': ' + chosenAtBooking),
      order.idCheck ? h('p', null, t('id_checked_line', { type: AS.legal.idName(order.idCheck.type), date: AS.dateText(order.idCheck.at.slice(0, 10)) }) + ' · ' + order.idCheck.by + (order.idCheck.accountOwn ? ' · ' + t('id_account_own') : '')) : null,
      h('p', { class: 'note bad' }, t('id_check_warning')),
      k.select(t('id_seen'), f, 'type', [['', t('choose')]].concat(c.lists.id_types.options.filter(function (o) { return o.active && o.id !== 'later'; }).map(function (o) { return [o.id, L(o.label) + (c.policies.refundIds.indexOf(o.id) >= 0 ? ' · ' + t('id_for_refund') : '')]; }))),
      k.tick(t('id_name_matches'), f, 'nameMatches'), k.tick(t('id_account_own'), f, 'accountOwn'), k.input(t('your_name'), f, 'by', { max: '80' }),
      go(t('record_id_check'), 'id-check', function () { var r = AS.legal.checkIdentity(order.no, f); if (r.ok) delete desk.forms[order.no + ':idcheck']; say(r, 'saved_now'); }, 'small'));
  };

  V['bookings'] = function () {
    var all = orders.all();
    var counts = {};
    all.forEach(function (o) { counts[QUEUE_OF[o.status]] = (counts[QUEUE_OF[o.status]] || 0) + 1; });
    var list = all.filter(function (o) { return !desk.queue || QUEUE_OF[o.status] === desk.queue; });
    if (!list.some(function (o) { return o.no === desk.id; })) desk.id = list[0] ? list[0].no : '';
    var order = desk.id ? orders.get(desk.id) : null;
    var tabs = h('div', { class: 'segment', role: 'group', 'aria-label': t('queues_h') }, [''].concat(QUEUES).map(function (q) {
      return h('button', { type: 'button', 'aria-pressed': String(desk.queue === q), 'data-focus': 'queue-' + (q || 'all'), onclick: function () { desk.queue = q; k.redraw(); } }, t(q ? 'q_' + q : 'any_word') + ' (' + (q ? counts[q] || 0 : all.length) + ')');
    }));
    var body = [];
    if (order) {
      var m = fin.money(order), ready = order.services && order.services.length ? ops.readiness(order) : null;
      body.push(h('div', { class: 'chips' }, ui.orderStatus(order.status), h('a', { href: '#/order/' + order.no }, t('customer_view')), h('a', { href: '#/report/' + order.no }, t('rep_title')), h('a', { href: '#/admin/finance' }, t('money_desk'))),
        h('p', null, AS.serviceName(order.service) + (order.date ? ' · ' + AS.dateText(order.date) : '') + (m.total ? ' · ' + t('paid_approved') + ' ' + AS.money(m.paid) + ' / ' + AS.money(m.total) : '')),
        k.input(t('your_name'), desk, 'by', { max: '80' }));
      if (order.bookedBy) body.push(h('p', null, t('bp_booked_by') + ': ' + order.bookedBy.name + ' (' + order.bookedBy.partner + ') · ' + order.bookedBy.clientRef));
      if (ready && AS.agreement.ready(order)) body.push(h('div', { class: 'card pad section' }, h('h2', null, t('ag_title')), ui.agreementLine(order), ui.signBox(order, 'provider', function () { k.redraw(); })));
      if (fin.accepted(order)) body.push(ui.idCheckDesk(order));
      if (!ready) body.push(ui.note(t('lines_after_accept')));
      else {
        if (order.status === 'payment_pending' || order.status === 'partially_confirmed') body.push(h('p', { class: 'note' }, (ready.paidEnough ? t('pay_met') : t('pay_not_met')) + ' ' + (ready.open.length ? t('open_lines', { n: ready.open.length }) : t('all_lines_ok'))));
        order.services.forEach(function (l) { body.push(lineCard(order, l)); });
        (order.lineRefunds || []).forEach(function (r) {
          var f = form(order.no + ':' + r.id, { by: '', reference: '' });
          var line = ops.line(order, r.key);
          body.push(h('div', { class: 'card pad payment' }, h('p', null, t('line_refund_line', { name: line ? ui.lineName(line) : r.key, amount: AS.money(r.amount) }) + ' · ' + t('rf_' + r.state)),
            r.state === 'requested' ? [k.input(t('approver_name'), f, 'by', { max: '80' }), go(t('approve_refund'), 'lr-approve-' + r.id, function () { say(ops.lineRefund(order.no, r.id, 'approve', f), 'refund_ok'); }, 'small')] : null,
            r.state === 'approved' ? [h('p', { class: 'muted' }, t('send_money_first')), k.input(t('payment_reference'), f, 'reference', { max: '80' }), k.input(t('your_name'), f, 'by', { max: '80' }), go(t('mark_refunded'), 'lr-paid-' + r.id, function () { say(ops.lineRefund(order.no, r.id, 'paid', f), 'refund_ok'); }, 'small')] : null));
        });
        if (ops.LIVE.indexOf(order.status) >= 0) {
          var live = form(order.no + ':live', { url: order.live ? order.live.url : '', recording: order.live ? order.live.recording : false });
          body.push(h('details', { class: 'card faq section' }, h('summary', null, t('private_live_h')), h('p', { class: 'note bad' }, t('live_private_note')),
            k.input(t('link_url'), live, 'url', { max: '500' }), k.tick(t('recording_consent'), live, 'recording'),
            go(t('save_now'), 'save-live', function () { say(ops.setLive(order.no, { url: live.url, recording: live.recording, by: desk.by }), 'saved_now'); })));
        }
        if (order.tracker && ops.LIVE.indexOf(order.status) >= 0) {
          var o2 = form(order.no + ':override', { days: String(order.tracker.plannedDays), reason: '' });
          body.push(h('details', { class: 'card faq' }, h('summary', null, t('override_h')), h('p', { class: 'muted' }, t('override_hint')), h('div', { class: 'pair' }, k.input(t('planned_days_field'), o2, 'days', { max: '5' }), k.input(t('reason_word'), o2, 'reason', { max: '300' })),
            go(t('save_now'), 'save-override', function () { say(ops.override(order.no, { days: o2.days, reason: o2.reason, by: desk.by }), 'saved_now'); })));
        }
        if (order.status === 'confirmed') body.push(h('div', { class: 'actions' }, go(t('start_service'), 'start-service', function () { say(ops.start(order.no, desk.by)); }, 'small')));
        if (order.status === 'in_progress') {
          var progress = ui.progressBox(order);
          if (progress) {
            var entries = order.tracker.entries.filter(function (x) { return !x.correctionOf; });
            var fix = form(order.no + ':fix', { entry: '', count: '', note: '' });
            var rites = order.tracker.rites.filter(function (x) { return !x.done; });
            body.push(h('div', { class: 'card pad section' }, h('h2', null, t('tracker_h')), progress,
              entries.length ? h('details', { class: 'card faq' }, h('summary', null, t('correct_h')), h('p', { class: 'muted' }, t('correct_hint')),
                h('div', { class: 'pair' }, k.select(t('entry_word'), fix, 'entry', [['', t('choose')]].concat(entries.map(function (x) { return [x.id, x.date + ' · ' + x.count + ' · ' + x.performer]; }))), k.input(t('change_by'), fix, 'count', { max: '12' }), k.input(t('reason_word'), fix, 'note', { max: '300' })),
                go(t('add_correction'), 'add-correction', function () { var r = ops.addProgress(order.no, { correctionOf: fix.entry, count: Number(fix.count), note: fix.note, by: desk.by }); if (r.ok) delete desk.forms[order.no + ':fix']; say(r, 'saved_now'); })) : null,
              rites.length ? h('div', { class: 'actions' }, rites.map(function (x) { var o = cfg.byId(cfg.published().lists.completion_rites.options, x.rite); return go(t('mark_rite', { name: o ? L(o.label) : x.rite }), 'rite-' + x.rite, function () { say(ops.rite(order.no, x.rite, desk.by)); }); })) : null));
          }
          var missing = ops.completion(order);
          body.push(h('div', { class: 'card pad section' }, missing.length ? h('ul', { class: 'warnings' }, missing.map(function (x) { return h('li', null, t(x)); })) : h('p', null, t('ready_to_close')),
            go(t('close_booking'), 'complete-booking', function () { say(ops.complete(order.no, desk.by)); }, 'small')));
        }
      }
      body.push(h('details', { class: 'card faq section' }, h('summary', null, t('timeline_h') + ' (' + order.history.length + ')'), h('ul', { class: 'lines' }, order.history.slice().reverse().map(function (x) {
        return h('li', null, h('span', null, when(x.at) + ' · ' + t(x.action) + (x.who ? ' · ' + x.who : '') + (x.detail ? ' · ' + x.detail : '')));
      }))));
    }
    var staff = ops.notices('staff').slice(0, 6);
    return k.frame(h('p', { class: 'note bad' }, t('ops_desk_note')), tabs,
      list.length ? k.select(t('choose_booking'), desk, 'id', list.map(function (o) { return [o.no, o.no + ' · ' + AS.serviceName(o.service) + ' · ' + t('o_' + o.status)]; }), k.redraw) : ui.empty(t('no_requests')),
      body, staff.length ? h('div', { class: 'section' }, h('h2', null, t('staff_notices')), ui.noticeList(staff)) : null);
  };

  V['reports'] = function () {
    var r = ops.report(report.from, report.to);
    function csv() {
      var rows = [['ANUSHTHAN SETU', t('reports_demo')], [t('from_date'), report.from || '—', t('to_date'), report.to || '—'], [],
        [t('rp_bookings'), r.bookings], [t('rp_accepted'), r.accepted], [t('rp_received'), r.received], [t('rp_refunded'), r.refunded], [t('rp_net'), r.net], [t('rp_outstanding'), r.outstanding], [t('rp_tax'), r.taxInvoiced], [t('commission_col'), r.commission], [],
        [t('service_col'), t('rp_bookings'), t('rp_received'), t('rp_refunded'), t('rp_cancelled')]];
      Object.keys(r.byService).forEach(function (s) { var x = r.byService[s]; rows.push([AS.serviceName(s), x.bookings, x.received, x.refunded, x.cancelled]); });
      return '﻿' + cfg.toCsv(rows);
    }
    var dates = h('div', { class: 'pair' }, k.input(t('from_date'), report, 'from', { type: 'date' }), k.input(t('to_date'), report, 'to', { type: 'date' }));
    var tiles = ui.grid([['rp_bookings', r.bookings], ['rp_accepted', AS.money(r.accepted)], ['rp_received', AS.money(r.received)], ['rp_refunded', AS.money(r.refunded)], ['rp_net', AS.money(r.net)], ['rp_outstanding', AS.money(r.outstanding)], ['rp_tax', AS.money(r.taxInvoiced)], ['commission_col', AS.money(r.commission)]]
      .map(function (x) { return h('div', { class: 'card kpi' }, h('b', null, x[1]), h('span', null, t(x[0]))); }), 'four');
    var services = Object.keys(r.byService), people = Object.keys(r.people);
    return k.frame(h('p', { class: 'note bad' }, t('reports_demo')), dates,
      h('div', { class: 'actions' }, go(t('show_report'), 'show-report', k.redraw, 'small'), go(t('download_csv'), 'report-csv', function () { ui.download('setu-demo-report.csv', 'text/csv;charset=utf-8', csv()); })),
      tiles,
      h('h2', { class: 'section' }, t('rp_by_status')), Object.keys(r.byStatus).length ? k.table([t('status_col'), t('rp_bookings')], Object.keys(r.byStatus).map(function (s) { return [t('o_' + s), String(r.byStatus[s])]; })) : ui.empty(t('nothing_yet')),
      h('h2', { class: 'section' }, t('rp_by_service')), services.length ? k.table([t('service_col'), t('rp_bookings'), t('rp_received'), t('rp_refunded'), t('rp_cancelled')], services.map(function (s) { var x = r.byService[s]; return [AS.serviceName(s), String(x.bookings), AS.money(x.received), AS.money(x.refunded), String(x.cancelled)]; })) : ui.empty(t('nothing_yet')),
      h('h2', { class: 'section' }, t('rp_cancellations')), r.cancellations.length ? k.table([t('booking_no'), t('service_col'), t('who'), t('reason_word')], r.cancellations.map(function (x) { return [x.no, AS.serviceName(x.service), x.by + (x.supplier ? ' · ' + t('rp_supplier') : ''), x.reason]; })) : ui.empty(t('nothing_yet')),
      h('h2', { class: 'section' }, t('rp_people')), people.length ? k.table([t('name'), t('rp_asked'), t('pr_accepted'), t('pr_declined')], people.map(function (id) { var x = r.people[id]; return [ui.personName(id), String(x.asked), String(x.accepted), String(x.declined)]; })) : ui.empty(t('nothing_yet')));
  };

  function deadlineLine(x) {
    var d = AS.legal.deadlines(x);
    return h('p', { class: d.ackLate || d.resolveLate ? 'warnings-line' : 'muted' }, t('deadline_line', { ack: when(d.ackBy), resolve: when(d.resolveBy) }) + (d.ackLate ? ' · ' + t('ack_late') : '') + (d.resolveLate ? ' · ' + t('resolve_late') : ''));
  }
  V['moderation'] = function () {
    var reviews = ops.reviews(), tickets = ops.tickets();
    return k.frame(ui.note(t('moderation_note')), k.input(t('your_name'), mod, 'by', { max: '80' }),
      h('h2', { class: 'section' }, t('h_reviews')),
      reviews.length ? reviews.map(function (r) {
        var box = mod.reason['$' + r.id] || (mod.reason['$' + r.id] = { value: '' });
        return h('div', { class: 'card pad payment' }, h('p', null, '★'.repeat(r.rating) + ' · ' + AS.serviceName(r.service) + (r.subject && r.subject !== 'service' ? ' · ' + ui.personName(r.subject) : '') + ' · ' + r.booking), h('p', null, r.text), ui.chip(t('rv_' + r.state) + (r.reason ? ': ' + t('hide_' + r.reason) : ''), r.state === 'shown' ? 'ok' : 'warn'),
          h('div', { class: 'rule-row' }, k.select(t('hide_reason'), box, 'value', [['', t('choose')]].concat(ops.HIDE_REASONS.map(function (x) { return [x, t('hide_' + x)]; }))),
            r.home && r.state === 'shown' ? go(t(r.featured ? 'tm_unfeature' : 'tm_feature'), 'feature-' + r.id, function () { say(ops.feature(r.id, !r.featured, mod.by), 'saved_now'); }) : null,
            go(t('show_review'), 'show-' + r.id, function () { say(ops.moderate(r.id, true, { by: mod.by }), 'saved_now'); }, 'small'), go(t('hide_review'), 'hide-' + r.id, function () { say(ops.moderate(r.id, false, { by: mod.by, reason: box.value }), 'saved_now'); })));
      }) : ui.empty(t('nothing_yet')),
      h('h2', { class: 'section' }, t('support_title')),
      tickets.length ? tickets.map(function (x) {
        var box = mod.reply['$' + x.id] || (mod.reply['$' + x.id] = { text: '' });
        return h('div', { class: 'card pad payment' }, h('h3', null, x.id + ' · ' + t('topic_' + x.topic) + (x.booking ? ' · ' + x.booking : '')), ui.chip(t('tk_' + x.state), x.state === 'open' ? 'warn' : 'plain'), deadlineLine(x),
          h('ul', { class: 'lines' }, x.messages.map(function (m) { return h('li', null, h('span', null, t(m.from === 'staff' ? 'from_team' : 'from_devotee') + ': ' + m.text)); })),
          x.state !== 'closed' ? [k.input(t('reply_word'), box, 'text', { max: '800' }), h('div', { class: 'actions' },
            go(t('send_reply'), 'reply-' + x.id, function () { var r = ops.reply(x.id, { from: 'staff', text: box.text, by: mod.by }); if (r.ok) box.text = ''; say(r, 'saved_now'); }, 'small'),
            go(t('close_ticket'), null, function () { say(ops.reply(x.id, { close: true }), 'saved_now'); }))] : null);
      }) : ui.empty(t('nothing_yet')));
  };

  /* ---------- WhatsApp chat button (draft and publish) ---------- */
  V['contact'] = function () {
    var d = cfg.draft(), editing = k.editing(), formNode = null;
    if (editing && editing.screen === 'wa') {
      var m = editing.model;
      formNode = k.editor(t('wa_edit'), [k.input(t('wa_number'), m, 'whatsapp', { max: '20', type: 'tel' }), k.pair(t('wa_message'), m.message, { area: true, max: '200' }), k.tick(t('wa_show'), m, 'show')], function () {
        var value = { whatsapp: String(m.whatsapp).replace(/[\s+()-]/g, ''), show: !!m.show, message: k.clean(m.message) };
        var trial = cfg.copy(d);
        trial.contact = value;
        var problems = cfg.validate(trial).errors.filter(function (p) { return p.at === 'chat button'; });
        if (problems.length) { k.say(t('fix_errors'), true, problems.map(k.problemText)); k.redraw(); return; }
        cfg.edit('WhatsApp chat button changed', 'whatsapp', function (c) { c.contact = value; });
        k.say(t('saved_draft')); k.close();
      });
    }
    var x = d.contact;
    return k.frame(ui.note(t('wa_admin_note')), formNode,
      h('div', { class: 'card pad' }, h('p', null, x.whatsapp ? t('wa_current', { number: x.whatsapp }) : t('wa_none')), h('p', null, L(x.message)), x.show ? null : h('p', { class: 'muted' }, t('wa_hidden')),
        x.whatsapp && AS.waValid(x.whatsapp) ? h('p', null, h('a', { href: 'https://wa.me/' + x.whatsapp, target: '_blank', rel: 'noopener noreferrer' }, t('wa_test'))) : null,
        k.button(t('edit'), function () { k.open('wa', 'whatsapp', cfg.copy(x)); }, 'small', 'wac-edit')));
  };
  /* ---------- testimonials ---------- */
  var tmDesk = { by: '' };
  V['testimonials'] = function () {
    var d = cfg.draft(), editing = k.editing(), formNode = null;
    if (editing && editing.screen === 'testimonial') {
      var m = editing.model, isNew = !editing.id;
      formNode = k.editor(t(isNew ? 'tm_add' : 'tm_edit'), [
        h('p', { class: 'note bad' }, t('tm_honest')),
        h('div', { class: 'pair' }, k.input(t('tm_show_as'), m, 'name', { max: '60' }), k.input(t('tm_place'), m, 'place', { max: '60' })),
        k.pair(t('tm_words'), m.text, { area: true, max: '600' }),
        k.select(t('service_col'), m, 'service', [['', '—']].concat(d.services.map(function (s) { return [s.id, L(s.name)]; }))),
        h('div', { class: 'pair' }, k.select(t('tm_stars_word'), m, 'stars', [['0', t('tm_no_stars')]].concat([5, 4, 3, 2, 1].map(function (n) { return [String(n), '★'.repeat(n)]; }))), k.input(t('tm_date'), m, 'date', { type: 'date' })),
        k.tick(t('tm_consent_held'), m, 'consent'), k.input(t('tm_entered_by'), m, 'enteredBy', { max: '60' }), k.tick(t('tm_show_home'), m, 'active')
      ], function () {
        var value = { id: editing.id || cfg.makeId('tm ' + (m.name || 'entry'), d.testimonials.map(function (x) { return x.id; })), name: String(m.name).trim(), place: String(m.place).trim(), service: m.service,
          text: k.clean(m.text), stars: Number(m.stars), date: m.date, consent: !!m.consent, enteredBy: String(m.enteredBy).trim(), active: !!m.active };
        var trial = cfg.copy(d);
        trial.testimonials = trial.testimonials.filter(function (x) { return x.id !== value.id; }).concat([value]);
        var problems = cfg.validate(trial).errors.filter(function (p) { return p.at === 'testimonial ' + value.id; });
        if (problems.length) { k.say(t('fix_errors'), true, problems.map(k.problemText)); k.redraw(); return; }
        cfg.edit(isNew ? 'Testimonial added' : 'Testimonial changed', value.id, function (c) {
          if (isNew) c.testimonials.push(value);
          else c.testimonials = c.testimonials.map(function (x) { return x.id === value.id ? value : x; });
        });
        k.say(t('saved_draft')); k.close();
      }, editing.id ? k.button(t('delete'), function () {
        if (!window.confirm(t('confirm_delete'))) return;
        cfg.edit('Testimonial deleted', editing.id, function (c) { c.testimonials = c.testimonials.filter(function (x) { return x.id !== editing.id; }); });
        k.say(t('saved_draft')); k.close();
      }, 'outline') : null);
    }
    var rated = ops.reviews().filter(function (r) { return r.home; });
    return k.frame(ui.note(t('tm_admin_note')),
      h('div', { class: 'actions' }, k.button(t('tm_add'), function () { k.open('testimonial', '', { name: '', place: '', service: '', text: { en: '', hi: '' }, stars: '0', date: '', consent: false, enteredBy: '', active: false }); }, 'small', 'tm-new')),
      formNode,
      h('h2', { class: 'section' }, t('tm_office_h')),
      d.testimonials.length ? k.table([t('tm_show_as'), t('tm_words'), t('status_col'), ''], d.testimonials.map(function (x) {
        return [x.name, [L(x.text), ' ', k.missing(x.text)], t(x.active ? 'tm_will_show' : 'reg_off'),
          k.button(t('edit'), function () { var model = cfg.copy(x); model.stars = String(x.stars); k.open('testimonial', x.id, model); }, 'outline small', 'tst-' + x.id)];
      })) : ui.empty(t('tm_none_office')),
      h('h2', { class: 'section' }, t('tm_ratings_h')), h('p', { class: 'muted' }, t('tm_ratings_note')),
      rated.length ? [k.input(t('your_name'), tmDesk, 'by', { max: '80' }), rated.map(function (r) {
        return h('div', { class: 'card pad payment' }, h('p', null, '★'.repeat(r.rating) + ' · ' + AS.serviceName(r.service) + ' · ' + (r.home.name || t('tm_anonymous'))), h('p', null, r.text),
          h('div', { class: 'chips' }, ui.chip(t('rv_' + r.state), 'plain'), r.featured ? ui.chip(t('tm_on_home_word'), 'ok') : null),
          r.state === 'shown' ? k.button(t(r.featured ? 'tm_unfeature' : 'tm_feature'), function () { say(ops.feature(r.id, !r.featured, tmDesk.by), 'saved_now'); }, 'outline small', 'tm-feature-' + r.id)
            : h('p', null, h('a', { href: '#/admin/moderation' }, t('tm_check_first'))));
      })] : ui.empty(t('tm_none_rated')));
  };
  /* ---------- message texts (draft and publish) ---------- */
  V['templates'] = function () {
    var d = cfg.draft(), editing = k.editing(), formNode = null;
    if (editing && editing.screen === 'message') {
      var m = editing.model, key = editing.id;
      formNode = k.editor(t('msg_' + key), [k.pair(t('message_text'), m, { area: true, max: '400' }), h('p', { class: 'muted' }, t('message_hint'))], function () {
        var value = k.clean(m), trial = cfg.copy(d);
        trial.templates[key] = value;
        var problems = cfg.validate(trial).errors.filter(function (p) { return p.at.indexOf('message ' + key) === 0; });
        if (problems.length) { k.say(t('fix_errors'), true, problems.map(k.problemText)); k.redraw(); return; }
        cfg.edit('Message text changed', key, function (c) { c.templates[key] = value; });
        k.say(t('saved_draft')); k.close();
      });
    }
    var timing = null;
    if (editing && editing.screen === 'timing') {
      var tm = editing.model;
      timing = k.editor(t('timing_h'), [h('div', { class: 'pair' }, k.input(t('hold_hours'), tm, 'holdHours', { max: '3' }), k.input(t('remind_days'), tm, 'remindDays', { max: '2' }))], function () {
        var hold = Number(tm.holdHours), remind = Number(tm.remindDays);
        if (!(hold >= 1 && hold <= 720 && Math.floor(hold) === hold && remind >= 0 && remind <= 60 && Math.floor(remind) === remind)) { k.say(t('err_number'), true); k.redraw(); return; }
        cfg.edit('Hold and reminder timing changed', 'timing', function (c) { c.policies.holdHours = hold; c.policies.remindDays = remind; });
        k.say(t('saved_draft')); k.close();
      });
    }
    return k.frame(ui.note(t('templates_note')),
      h('p', null, t('hold_hours') + ': ' + d.policies.holdHours + ' · ' + t('remind_days') + ': ' + d.policies.remindDays + ' ', go(t('edit'), 'tim-timing', function () { k.open('timing', 'timing', { holdHours: String(d.policies.holdHours), remindDays: String(d.policies.remindDays) }); })),
      timing, formNode,
      k.table([t('message_col'), t('message_text'), ''], Object.keys(AS.seed.templates).map(function (key) {
        return [t('msg_' + key), [L(d.templates[key]), ' ', k.missing(d.templates[key])], go(t('edit'), 'msg-' + key, function () { k.open('message', key, cfg.copy(d.templates[key])); })];
      })));
  };
  /* ---------- booking partners ---------- */
  var bp = { by: '', note: {} };
  V['partners'] = function () {
    var list = AS.partners.all();
    return k.frame(h('p', { class: 'note bad' }, t('bp_admin_note')), k.input(t('your_name'), bp, 'by', { max: '80' }),
      list.length ? list.map(function (p) {
        var box = bp.note['$' + p.id] || (bp.note['$' + p.id] = { value: '' });
        var count = orders.all().filter(function (o) { return o.bookedBy && o.bookedBy.partner === p.id; }).length;
        return h('div', { class: 'card pad payment' }, h('h3', null, p.id + ' · ' + p.name), h('p', null, t('bpk_' + p.kind) + ' · ' + p.city + ' · ' + t('bp_count', { n: count })),
          ui.chip(t('bps_' + p.state) + (p.note ? ': ' + p.note : ''), p.state === 'approved' ? 'ok' : 'warn'),
          k.input(t('reason_word'), box, 'value', { max: '300' }),
          h('div', { class: 'actions' }, p.state !== 'approved' ? go(t('approve_word'), 'bp-approve-' + p.id, function () { say(AS.partners.decide(p.id, 'approved', { by: bp.by }), 'saved_now'); }, 'small') : go(t('bp_suspend'), 'bp-suspend-' + p.id, function () { say(AS.partners.decide(p.id, 'suspended', { by: bp.by, note: box.value }), 'saved_now'); }),
            p.state === 'applied' ? go(t('bp_refuse'), null, function () { say(AS.partners.decide(p.id, 'refused', { by: bp.by, note: box.value }), 'saved_now'); }) : null));
      }) : ui.empty(t('nothing_yet')));
  };

  /* ---------- clients: how many services, history, satisfaction ---------- */
  V['clients'] = function () {
    var clients = AS.history.clients();
    var all = AS.history.summary(orders.all());
    return k.frame(ui.note(t('clients_note')), ui.historyBlock(all),
      h('h2', { class: 'section' }, t('clients_list')),
      clients.length ? k.table([t('ag_client'), t('hs_requested'), t('hs_completed'), t('hs_cancelled'), t('hs_delivered'), t('hs_paid'), t('hs_satisfaction'), t('hs_complaints')], clients.map(function (g) {
        var s = g.summary;
        return [g.partner ? g.partner + ' · ' + g.ref : t('clients_self'), String(s.requested), String(s.completed), String(s.cancelled), String(s.delivered), AS.money(s.paid), s.satisfaction === null ? '—' : s.satisfaction + ' / 5', String(s.complaints)];
      })) : ui.empty(t('nothing_yet')),
      clients.map(function (g) {
        return h('details', { class: 'card faq' }, h('summary', null, (g.partner ? g.partner + ' · ' + g.ref : t('clients_self')) + ' · ' + t('history_list')),
          h('ul', { class: 'lines' }, g.orders.map(function (o) { return h('li', null, h('a', { href: '#/order/' + o.no }, o.no + ' · ' + AS.serviceName(o.service)), ui.orderStatus(o.status)); })));
      }),
      h('h2', { class: 'section' }, t('client_ratings_h')),
      k.table([t('name'), t('grade_word'), t('hs_people_rating'), t('rp_asked')], cfg.published().professionals.map(function (p) { var r = ops.personRating(p.id); return [L(p.name), p.grade ? p.grade.toUpperCase() : '—', r.count ? r.average + ' / 5' : '—', String(r.count)]; })));
  };

  /* ---------- terms, agreement, refund timings, identity proof and the dollar rate (draft and publish) ---------- */
  V['legal'] = function () {
    var d = cfg.draft(), editing = k.editing(), formNode = null;
    function check(change, prefix) {
      var trial = cfg.copy(d);
      change(trial);
      var problems = cfg.validate(trial).errors.filter(function (p) { return prefix.some(function (x) { return p.at.indexOf(x) === 0; }); });
      if (problems.length) { k.say(t('fix_errors'), true, problems.map(k.problemText)); k.redraw(); return false; }
      return true;
    }
    function save(label, detail, change, prefix) {
      if (!check(change, prefix)) return;
      cfg.edit(label, detail, change);
      k.say(t('saved_draft')); k.close();
    }
    if (editing && editing.screen === 'term') {
      var m = editing.model, parts = editing.id.split(':'), group = parts[0], id = parts[1];
      formNode = k.editor(L(m.title), [k.pair(t('heading_word'), m.title, { max: '120' }), k.pair(t('text_word'), m.body, { area: true, max: '6000' }), h('p', { class: 'muted' }, t('legal_words_hint') + ' ' + AS.legalWords.join(' '))], function () {
        var value = { title: k.clean(m.title), body: k.clean(m.body) };
        save('Terms text changed', group + ' ' + id, function (c) {
          c.legal[group].forEach(function (x) { if (x.id === id) { x.title = value.title; x.body = value.body; } });
        }, ['terms ' + id]);
      });
    }
    if (editing && editing.screen === 'timings') {
      var v = editing.model;
      var num = function (key, label) { return k.input(t(label), v, key, { max: '8' }); };
      formNode = k.editor(t('legal_numbers_h'), [h('div', { class: 'pair' }, num('ackHours', 'ack_hours'), num('resolveDays', 'resolve_days')), h('div', { class: 'pair' }, num('idDays', 'id_days'), num('sendDays', 'send_days')),
        h('div', { class: 'pair' }, num('bankMin', 'bank_min'), num('bankMax', 'bank_max')), k.ticks(t('refund_ids'), v, 'ids', d.lists.id_types.options.filter(function (o) { return o.id !== 'later'; }).map(function (o) { return [o.id, L(o.label)]; })),
        h('div', { class: 'pair' }, num('usdInr', 'usd_rate'), k.input(t('usd_date'), v, 'date', { type: 'date' })), k.tick(t('usd_is_sample'), v, 'sample'),
        h('div', { class: 'pair' }, k.input(t('officer_name'), v, 'officer', { max: '100' }), k.input(t('officer_contact'), v, 'contact', { max: '150' })), h('p', { class: 'muted' }, t('officer_hint'))], function () {
        var service = {};
        ['ackHours', 'resolveDays', 'idDays', 'sendDays', 'bankMin', 'bankMax'].forEach(function (key) { service[key] = Number(v[key]); });
        var fx = { usdInr: Number(v.usdInr), date: v.date || '', sample: !!v.sample };
        if (fx.usdInr > 0 && !fx.sample && !fx.date) { k.say(t('usd_need_date'), true); k.redraw(); return; }
        save('Refund timings, identity proof or dollar rate changed', 'legal numbers', function (c) {
          c.policies.service = service; c.policies.refundIds = v.ids.slice(); c.policies.fx = fx;
          c.legal.grievance = { name: v.officer.trim(), contact: v.contact.trim() };
        }, ['refund and complaint', 'identity proof', 'US dollar']);
      });
    }
    function rows(group) {
      return k.table([t('heading_word'), ''], d.legal[group].map(function (x) {
        return [[L(x.title), ' ', k.missing(x.body)], go(t('edit'), 'leg-' + group + '-' + x.id, function () { k.open('term', group + ':' + x.id, cfg.copy({ title: x.title, body: x.body })); })];
      }));
    }
    var s = d.policies.service, fx = d.policies.fx;
    return k.frame(h('p', { class: 'note bad' }, t('legal_admin_note')),
      formNode,
      h('div', { class: 'card pad' }, h('h2', null, t('legal_numbers_h')), h('p', null, t('legal_numbers_line', { ack: s.ackHours, resolve: s.resolveDays, id: s.idDays, send: s.sendDays, min: s.bankMin, max: s.bankMax })),
        h('p', null, t('refund_ids') + ': ' + d.policies.refundIds.join(', ') + ' · ' + t('usd_rate') + ': ' + fx.usdInr + (fx.sample ? ' (' + t('sample_word') + ')' : '')),
        go(t('edit'), 'leg-numbers', function () {
          k.open('timings', 'timings', { ackHours: String(s.ackHours), resolveDays: String(s.resolveDays), idDays: String(s.idDays), sendDays: String(s.sendDays), bankMin: String(s.bankMin), bankMax: String(s.bankMax),
            ids: d.policies.refundIds.slice(), usdInr: String(fx.usdInr), date: fx.date, sample: fx.sample, officer: d.legal.grievance.name, contact: d.legal.grievance.contact });
        })),
      h('h2', { class: 'section' }, t('legal_site_h')), rows('sections'),
      h('h2', { class: 'section' }, t('legal_agreement_h')), rows('agreement'));
  };
  AS.opsQueueOf = QUEUE_OF;
})();

;
/* ===== admin-reg.js ===== */
/* Admin: review registration applications (acts at once) and change the forms (draft and publish).
   DEMO: no sign-in, so typed names are not verified. */
(function () {
  'use strict';
  var AS = window.AS, h = AS.h, t = AS.t, L = AS.L, ui = AS.ui, cfg = AS.cfg, reg = AS.reg, k = AS.adminKit, V = AS.adminViews;
  var desk = { kind: '', state: '', id: '', by: '', reason: '' };
  var builder = { form: 'acharya' };
  var STATES = ['submitted', 'under_review', 'more_info', 'approved', 'rejected', 'suspended'];

  function say(r, good) { k.say(t(r.ok ? good || 'saved_now' : r.error) + (r.other ? ' (' + r.other + ')' : ''), !r.ok); k.redraw(); }
  function when(iso) { return new Date(iso).toLocaleString(AS.locale(), { dateStyle: 'medium', timeStyle: 'short' }); }

  V['registrations'] = function () {
    var all = reg.all();
    var list = all.filter(function (r) { return (!desk.kind || r.kind === desk.kind) && (!desk.state || r.state === desk.state); });
    if (!list.some(function (r) { return r.id === desk.id; })) desk.id = list[0] ? list[0].id : '';
    var record = desk.id ? reg.get(desk.id) : null;
    var filters = h('div', { class: 'pair' },
      k.select(t('reg_kind_word'), desk, 'kind', [['', t('any_word')]].concat(cfg.published().regForms.map(function (f) { return [f.id, L(f.name) + ' (' + all.filter(function (r) { return r.kind === f.id; }).length + ')']; })), k.redraw),
      k.select(t('status_col'), desk, 'state', [['', t('any_word')]].concat(STATES.map(function (s) { return [s, t('rs_' + s) + ' (' + all.filter(function (r) { return r.state === s; }).length + ')']; })), k.redraw));
    var body = [];
    if (record) {
      var docs = reg.documents(record), checking = record.state === 'submitted' || record.state === 'under_review', old = reg.expired(record);
      var act = function (state, label, focus, cls) {
        return k.button(label, function () {
          var r = reg.decide(record.id, state, { by: desk.by, reason: desk.reason });
          if (r.ok) desk.reason = '';
          say(r);
        }, cls || 'outline small', focus);
      };
      body.push(h('div', { class: 'card pad section' }, h('h2', null, record.id + ' · ' + (record.answers.name || '')), h('div', { class: 'chips' }, ui.regState(record.state), ui.chip(L(reg.form(record.kind).name), 'plain')),
        record.reason ? h('p', { class: 'note' }, t('reason_word') + ': ' + record.reason) : null,
        old.length ? h('p', { class: 'warnings-line' }, t('reg_expired_line') + ' ' + old.map(function (x) { return L(x.field.label) + (x.row === null ? '' : ' (' + t('reg_row', { n: x.row + 1 }) + ')'); }).join('; ')) : null,
        k.input(t('your_name'), desk, 'by', { max: '80' }),
        h('h3', null, t('reg_papers_h')), h('p', { class: 'muted' }, t('reg_papers_hint')),
        h('ul', { class: 'lines' }, docs.map(function (d) {
          var seen = record.docs[d.id];
          return h('li', null, h('span', null, L(d.label) + (d.required ? ' *' : ''), seen ? h('small', { class: 'muted' }, ' · ' + seen.by + ', ' + when(seen.at)) : null),
            checking ? k.button(t(seen ? 'reg_unmark' : 'reg_mark_seen'), function () { say(reg.checkDocument(record.id, d.id, !seen, desk.by)); }, 'outline small', 'doc-' + d.id) : ui.chip(t(seen ? 'reg_seen' : 'reg_not_seen'), seen ? 'ok' : 'plain'));
        })),
        k.input(t('reg_reason_hint'), desk, 'reason', { max: '500' }),
        h('div', { class: 'actions' },
          record.state === 'submitted' ? act('under_review', t('reg_start_review'), 'reg-review') : null,
          record.state === 'under_review' || record.state === 'suspended' ? act('approved', t('approve_word'), 'reg-approve', 'small') : null,
          checking ? act('more_info', t('reg_ask_more'), 'reg-more') : null,
          reg.OPEN.indexOf(record.state) >= 0 ? act('rejected', t('reg_reject'), 'reg-reject') : null,
          record.state === 'approved' ? act('suspended', t('bp_suspend'), 'reg-suspend') : null),
        record.state === 'approved' ? h('p', { class: 'note' }, t('reg_after_approval'), ' ', h('a', { href: '#/admin/' + ({ acharya: 'professionals', priest: 'professionals', hotel: 'hotels', taxi: 'transport', samagri: 'samagri', temple: 'temples' }[record.kind] || 'professionals') }, t('reg_open_directory'))) : null));
      body.push(h('div', { class: 'card pad section' }, h('h2', null, t('reg_answers_h')), h('p', { class: 'note bad' }, t('reg_private_admin')), ui.regAnswers(record)));
      body.push(h('details', { class: 'card faq section' }, h('summary', null, t('timeline_h') + ' (' + record.history.length + ')'), h('ul', { class: 'lines' }, record.history.map(function (x) { return h('li', null, h('span', null, when(x.at) + ' · ' + t(x.action) + (x.who ? ' · ' + x.who : '') + (x.note ? ' · ' + x.note : ''))); }))));
      body.push(h('div', { class: 'actions noprint' }, k.button(t('print'), function () { window.print(); }, 'outline small', 'reg-print'),
        k.button(t('reg_delete'), function () { if (window.confirm(t('reg_confirm_delete'))) { say(reg.remove(record.id), 'reg_deleted'); } }, 'outline small', 'reg-admin-delete')));
    }
    return k.frame(h('p', { class: 'note bad' }, t('reg_desk_note')), filters,
      list.length ? k.select(t('reg_choose'), desk, 'id', list.map(function (r) { return [r.id, r.id + ' · ' + L(reg.form(r.kind).name) + ' · ' + (r.answers.name || '') + ' · ' + t('rs_' + r.state)]; }), k.redraw) : ui.empty(t('reg_none')),
      body);
  };

  /* ---------- the forms: reword, require, switch off, add and remove questions and papers ---------- */
  var TYPE_CHOICES = ['text', 'longtext', 'integer', 'decimal', 'date', 'time', 'yesno', 'single', 'multi', 'phone', 'email'];
  function refuse(change) {
    var trial = cfg.copy(cfg.draft());
    change(trial);
    var problems = cfg.validate(trial).errors.filter(function (p) { return /^form /.test(p.at || ''); });
    if (!problems.length) return false;
    k.say(t('fix_errors'), true, problems.map(k.problemText)); k.redraw();
    return true;
  }
  function commit(label, detail, change) {
    if (refuse(change)) return;
    cfg.edit(label, detail, change);
    k.say(t('saved_draft')); k.close();
  }
  function formIn(c, id) { return c.regForms.filter(function (f) { return f.id === id; })[0]; }
  function fieldIn(c, formId, fieldId) {
    var found = null;
    formIn(c, formId).sections.forEach(function (s) { s.fields.forEach(function (f) { if (f.id === fieldId) found = f; }); });
    return found;
  }

  V['registration-forms'] = function () {
    var d = cfg.draft(), editing = k.editing(), node = null;
    if (!formIn(d, builder.form)) builder.form = d.regForms[0].id;
    var form = formIn(d, builder.form);

    if (editing && editing.screen === 'regfield') {
      var m = editing.model, isNew = !editing.id;
      var system = !isNew && m.system;
      node = k.editor(t(isNew ? 'reg_new_question' : 'reg_edit_question'), [
        k.pair(t('reg_question'), m.label, { max: '200' }),
        isNew ? k.select(t('reg_type'), m, 'type', TYPE_CHOICES.map(function (x) { return [x, t('type_' + x)]; })) : null,
        isNew ? k.select(t('reg_section'), m, 'section', form.sections.map(function (s) { return [s.id, L(s.title)]; })) : null,
        k.tick(t('required'), m, 'required'), k.tick(t('active'), m, 'active'),
        m.list ? h('p', { class: 'muted' }, t('reg_from_list', { list: L(d.lists[m.list].label) })) : [k.input(t('reg_options'), m, 'optionsText', { area: true, max: '3000' }), h('p', { class: 'muted' }, t('reg_options_hint'))],
        m.type === 'table' ? h('p', { class: 'muted' }, t('reg_table_hint')) : null
      ], function () {
        var label = k.clean(m.label);
        if (!label.en) { k.say(t('chk_no_english'), true); k.redraw(); return; }
        var choice = m.type === 'single' || m.type === 'multi';
        var options = choice && !m.list ? reg.parseOptions(m.optionsText) : null;
        if (isNew) {
          var used = reg.fields(form).map(function (f) { return f.id; });
          var field = { id: cfg.makeId('q ' + label.en, used), type: m.type, label: label, required: !!m.required, active: !!m.active, system: false };
          if (options) field.options = options;
          commit('Registration question added', form.id + ' ' + field.id, function (c) { formIn(c, form.id).sections.filter(function (s) { return s.id === m.section; })[0].fields.push(field); });
        } else {
          commit('Registration question changed', form.id + ' ' + editing.id, function (c) {
            var f = fieldIn(c, form.id, editing.id);
            f.label = label; f.required = !!m.required; f.active = !!m.active;
            if (options) f.options = options;
          });
        }
      }, !isNew && !system ? k.button(t('delete'), function () {
        if (!window.confirm(t('confirm_delete'))) return;
        commit('Registration question deleted', form.id + ' ' + editing.id, function (c) { formIn(c, form.id).sections.forEach(function (s) { s.fields = s.fields.filter(function (f) { return f.id !== editing.id; }); }); });
      }, 'outline') : null);
    }
    if (editing && editing.screen === 'regdoc') {
      var dm = editing.model, fresh = !editing.id;
      node = k.editor(t(fresh ? 'reg_new_paper' : 'reg_edit_paper'), [k.pair(t('reg_paper'), dm.label, { max: '200' }), k.tick(t('required'), dm, 'required'), k.tick(t('active'), dm, 'active')], function () {
        var label = k.clean(dm.label);
        if (!label.en) { k.say(t('chk_no_english'), true); k.redraw(); return; }
        commit(fresh ? 'Paper to check added' : 'Paper to check changed', form.id, function (c) {
          var f = formIn(c, form.id);
          if (fresh) f.documents.push({ id: cfg.makeId('d ' + label.en, f.documents.map(function (x) { return x.id; })), label: label, required: !!dm.required, active: !!dm.active, system: false });
          else f.documents.forEach(function (x) { if (x.id === editing.id) { x.label = label; x.required = !!dm.required; x.active = !!dm.active; } });
        });
      }, !fresh && !dm.system ? k.button(t('delete'), function () {
        if (!window.confirm(t('confirm_delete'))) return;
        commit('Paper to check deleted', form.id, function (c) { var f = formIn(c, form.id); f.documents = f.documents.filter(function (x) { return x.id !== editing.id; }); });
      }, 'outline') : null);
    }
    if (editing && editing.screen === 'regform') {
      var fm = editing.model;
      node = k.editor(t('reg_form_settings'), [k.pair(t('heading_word'), fm.name, { max: '120' }), k.pair(t('reg_about'), fm.about, { max: '300' }), k.tick(t('reg_open_form'), fm, 'active')], function () {
        var name = k.clean(fm.name), about = k.clean(fm.about);
        commit('Registration form changed', form.id, function (c) { var f = formIn(c, form.id); f.name = name; f.about = about; f.active = !!fm.active; });
      });
    }

    function questionModel(f) { return { label: cfg.copy(f.label), required: f.required, active: f.active, type: f.type, list: f.list || '', system: f.system, optionsText: reg.optionsText(f.options) }; }
    return k.frame(ui.note(t('reg_forms_note')),
      k.select(t('reg_kind_word'), builder, 'form', d.regForms.map(function (f) { return [f.id, L(f.name)]; }), function () { k.close(); }),
      h('div', { class: 'actions' },
        k.button(t('reg_form_settings'), function () { k.open('regform', form.id, { name: form.name, about: form.about, active: form.active }); }, 'outline small', 'rgs-' + form.id),
        k.button(t('reg_new_question'), function () { k.open('regfield', '', { label: { en: '', hi: '' }, required: false, active: true, type: 'text', list: '', section: form.sections[0].id, optionsText: '' }); }, 'small', 'rg-new-question'),
        k.button(t('reg_new_paper'), function () { k.open('regdoc', '', { label: { en: '', hi: '' }, required: true, active: true }); }, 'outline small', 'rg-new-paper')),
      node,
      form.sections.map(function (section) {
        return h('section', { class: 'section' }, h('h3', null, L(section.title)), k.table([t('reg_question'), t('reg_type'), t('status_col'), ''], section.fields.map(function (f) {
          return [[L(f.label), ' ', k.missing(f.label), f.system ? null : ui.chip(t('new_tag'), 'plain')], t('type_' + f.type), (f.active ? t(f.required ? 'required' : 'optional') : t('reg_off')),
            k.button(t('edit'), function () { k.open('regfield', f.id, questionModel(f)); }, 'outline small', 'rgf-' + f.id)];
        })));
      }),
      h('h2', { class: 'section' }, t('reg_papers_h')), k.table([t('reg_paper'), t('status_col'), ''], form.documents.map(function (x) {
        return [[L(x.label), ' ', k.missing(x.label)], x.active ? t(x.required ? 'required' : 'optional') : t('reg_off'), k.button(t('edit'), function () { k.open('regdoc', x.id, { label: x.label, required: x.required, active: x.active, system: x.system }); }, 'outline small', 'rgd-' + x.id)];
      })));
  };
})();

;
