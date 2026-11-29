/* ===== core.js ===== */
/* ANUSHTHAN SETU: shared helpers. Loaded in <head> so theme and text size apply before the page is drawn. */
(function () {
  'use strict';
  var AS = window.AS = { pages: {}, S: {} };
  var PREFIX = 'setu.';
  var memory = {};

  AS.store = {
    get: function (k, d) {
      try { var v = window.localStorage.getItem(PREFIX + k); if (v !== null) return JSON.parse(v); } catch (e) { /* storage blocked */ }
      return Object.prototype.hasOwnProperty.call(memory, k) ? memory[k] : d;
    },
    set: function (k, v) {
      memory[k] = v;
      try { window.localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* storage blocked */ }
    }
  };

  AS.SIZES = ['s', 'm', 'l', 'xl'];
  var LANGS = ['en', 'hi'], THEMES = ['system', 'light', 'dark'];
  function pick(v, list, d) { return list.indexOf(v) >= 0 ? v : d; }
  var browserLang = /^hi/i.test(navigator.language || '') ? 'hi' : 'en';
  AS.prefs = {
    lang: pick(AS.store.get('lang', browserLang), LANGS, 'en'),
    theme: pick(AS.store.get('theme', 'system'), THEMES, 'system'),
    size: pick(AS.store.get('size', 'm'), AS.SIZES, 'm')
  };

  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  AS.isDark = function () { return AS.prefs.theme === 'dark' || (AS.prefs.theme === 'system' && !!darkQuery && darkQuery.matches); };
  AS.applyPrefs = function () {
    var r = document.documentElement;
    r.lang = AS.prefs.lang;
    r.setAttribute('data-theme', AS.isDark() ? 'dark' : 'light');
    r.setAttribute('data-size', AS.prefs.size);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', AS.isDark() ? '#1d100e' : '#6e1a26');
  };
  AS.setPref = function (k, v) { AS.prefs[k] = v; AS.store.set(k, v); AS.applyPrefs(); };
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener('change', AS.applyPrefs);
  AS.applyPrefs();

  /* L: text stored per language, {en, hi}. t: interface string by key. Missing Hindi falls back to English. */
  AS.L = function (o) { return !o ? '' : (typeof o === 'string' ? o : (o[AS.prefs.lang] || o.en || '')); };
  AS.t = function (key, vars) {
    var pair = AS.S[key];
    if (!pair) return '[' + key + ']';
    var changed = AS.textOverride ? AS.textOverride(key) : null;
    var s = changed ? AS.L(changed) : (pair[AS.prefs.lang === 'hi' ? 1 : 0] || pair[0]);
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, n) { return vars[n] === undefined ? m : String(vars[n]); });
    return s;
  };

  /* h: element builder. Text is always added as text, never parsed as HTML. */
  AS.h = function (tag, attrs) {
    var el = document.createElement(tag), i;
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    function add(c) {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) c.forEach(add);
      else el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
    }
    for (i = 2; i < arguments.length; i++) add(arguments[i]);
    return el;
  };
})();

;
