/* ===== art.js ===== */
/* Original line drawings made for this app. Only these fixed strings are ever parsed as markup. */
(function () {
  'use strict';
  var AS = window.AS;
  var P = {
    logo: '<path d="M3 40h42"/><path d="M6 40c0-10 8-16 18-16s18 6 18 16"/><path d="M13 40v-8M24 40V24M35 40v-8"/><path d="M17 24l7-12 7 12"/><path d="M24 12V8"/><path d="M24 2c3 3 2 6 0 6s-3-3 0-6z" class="fill"/>',
    diya: '<path d="M8 28h32c-2 8-9 12-16 12S10 36 8 28z"/><path d="M24 8c6 7 5 14 0 14s-6-7 0-14z"/><path d="M18 40h12"/>',
    book: '<path d="M6 12c7-3 13-2 18 2 5-4 11-5 18-2v26c-7-3-13-2-18 2-5-4-11-5-18-2z"/><path d="M24 14v26"/>',
    mala: '<circle cx="24" cy="21" r="14" stroke-dasharray="1 7.8" stroke-width="5"/><path d="M24 35v5M20 44l4-4 4 4"/>',
    kalash: '<path d="M16 20h16c6 6 6 16-2 20H18c-8-4-8-14-2-20z"/><path d="M15 16h18"/><path d="M20 16c-6-1-8-5-8-8 5 0 9 2 10 8M28 16c6-1 8-5 8-8-5 0-9 2-10 8"/><circle cx="24" cy="9" r="5"/>',
    havan: '<path d="M8 30h32l-5 12H13z"/><path d="M24 6c3 6 11 9 8 17-2 4-14 4-16 0-2-6 3-7 3-12 3 2 4 4 4 6 2-3 2-7 1-11z"/>',
    temple: '<path d="M6 42h36M10 42V24h28v18"/><path d="M14 24l10-16 10 16"/><path d="M24 8V3l8 3-8 2"/><path d="M20 42V32a4 4 0 018 0v10"/>',
    video: '<rect x="5" y="13" width="28" height="22" rx="4"/><path d="M33 21l10-6v18l-10-6z"/>',
    person: '<circle cx="24" cy="15" r="8"/><path d="M9 42c1-11 8-15 15-15s14 4 15 15"/><path d="M24 8v4"/>',
    hotel: '<path d="M6 42V10h22v32M28 22h14v20M4 42h40"/><path d="M12 17h3M19 17h3M12 25h3M19 25h3M12 33h3M19 33h3M34 29h3M34 35h3"/>',
    food: '<circle cx="24" cy="24" r="18"/><circle cx="18" cy="19" r="5"/><circle cx="31" cy="22" r="4"/><path d="M14 31c6 6 15 6 20 0"/>',
    car: '<path d="M6 32v-7l5-11h26l5 11v7z"/><path d="M6 25h36"/><circle cx="14" cy="34" r="4"/><circle cx="34" cy="34" r="4"/>',
    star: '<path d="M24 5l5 13 14 1-11 9 4 14-12-8-12 8 4-14L5 19l14-1z"/>',
    gift: '<path d="M8 20h32v22H8zM5 14h38v6H5zM24 14v28"/><path d="M24 14c-12 0-11-11-4-8 3 2 4 8 4 8s1-6 4-8c7-3 8 8-4 8"/>',
    home: '<path d="M6 22L24 7l18 15"/><path d="M11 20v22h26V20"/><path d="M20 42V30h8v12"/>',
    plus: '<circle cx="24" cy="24" r="18"/><path d="M24 15v18M15 24h18"/>',
    list: '<rect x="9" y="6" width="30" height="36" rx="4"/><path d="M16 16h16M16 24h16M16 32h10"/>',
    wiki: '<circle cx="12" cy="12" r="6"/><circle cx="36" cy="16" r="6"/><circle cx="22" cy="36" r="6"/><path d="M18 13l12 2M15 18l5 12M32 21l-7 10"/>',
    more: '<path d="M8 13h32M8 24h32M8 35h32"/>',
    wallet: '<rect x="6" y="12" width="36" height="28" rx="4"/><path d="M6 20h36M30 30h6"/>',
    sun: '<circle cx="24" cy="24" r="9"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"/>',
    moon: '<path d="M31 6a18 18 0 1011 28A15 15 0 0131 6z"/>',
    search: '<circle cx="21" cy="21" r="13"/><path d="M31 31l11 11"/>'
  };
  AS.icon = function (name, cls) {
    var wrap = document.createElement('span');
    wrap.className = 'icon' + (cls ? ' ' + cls : '');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || P.diya) + '</svg>';
    return wrap;
  };
})();

;
/* ===== demo.js ===== */
/* DEMO records only. Nothing here is a real priest, temple, hotel, booking or price.
   In Phase 2 these lists move to the database and are managed from the admin panel. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }

  var categories = [
    { id: 'pooja', group: 'pooja-paath', icon: 'diya', name: T('Pooja', 'पूजा'), note: T('Individual and group rituals', 'व्यक्तिगत और सामूहिक पूजन') },
    { id: 'paath', group: 'pooja-paath', icon: 'book', name: T('Paath', 'पाठ'), note: T('Scriptural recitation', 'धर्मग्रंथ का पाठ') },
    { id: 'jaap', group: 'jaap-anushthan', icon: 'mala', name: T('Jaap', 'जाप'), note: T('Mantra chanting with Sankalp', 'संकल्प सहित मंत्र जाप') },
    { id: 'anushthan', group: 'jaap-anushthan', icon: 'kalash', name: T('Anushthan', 'अनुष्ठान'), note: T('Observances over several days', 'कई दिनों का धार्मिक अनुष्ठान') },
    { id: 'havan', group: 'pooja-paath', icon: 'havan', name: T('Havan and Yagya', 'हवन और यज्ञ'), note: T('Fire offerings', 'अग्नि में आहुति') },
    { id: 'seva', group: 'pooja-paath', icon: 'temple', name: T('Temple Seva', 'मंदिर सेवा'), note: T('Seva at a listed temple', 'सूचीबद्ध मंदिर में सेवा') }
  ];

  /* modes: online, home, temple, other */
  function service(id, cat, en, hi, den, dhi, modes) {
    return { id: id, category: cat, name: T(en, hi), about: T(den, dhi), modes: modes };
  }
  var services = [
    service('rudrabhishek', 'pooja', 'Rudrabhishek', 'रुद्राभिषेक', 'Abhishek of Shiva with recitation.', 'पाठ के साथ भगवान शिव का अभिषेक।', ['online', 'home', 'temple', 'other']),
    service('griha-pravesh', 'pooja', 'Griha Pravesh', 'गृह प्रवेश', 'Worship performed when entering a new home.', 'नए घर में प्रवेश के समय किया जाने वाला पूजन।', ['home']),
    service('vastu-shanti', 'pooja', 'Vastu Shanti', 'वास्तु शांति', 'Shanti ritual for a home or workplace.', 'घर या कार्यस्थल के लिए शांति कर्म।', ['home', 'other']),
    service('navgraha', 'pooja', 'Navgraha Pooja', 'नवग्रह पूजा', 'Worship of the nine Grahas.', 'नौ ग्रहों का पूजन।', ['online', 'home', 'temple']),
    service('graha-shanti', 'pooja', 'Graha Shanti', 'ग्रह शांति', 'Shanti ritual connected with the Grahas.', 'ग्रहों से जुड़ा शांति कर्म।', ['online', 'home', 'temple']),
    service('sundarkand', 'paath', 'Sundarkand Paath', 'सुंदरकांड पाठ', 'Recitation of the Sundarkand.', 'सुंदरकांड का पाठ।', ['online', 'home', 'temple', 'other']),
    service('durga-saptashati', 'paath', 'Durga Saptashati Paath', 'दुर्गा सप्तशती पाठ', 'Recitation of the Durga Saptashati.', 'दुर्गा सप्तशती का पाठ।', ['online', 'home', 'temple']),
    service('mantra-jaap', 'jaap', 'Mantra Jaap', 'मंत्र जाप', 'Counted chanting of a chosen, approved mantra.', 'चुने हुए, स्वीकृत मंत्र का गिनती सहित जाप।', ['online', 'home', 'temple', 'other']),
    service('custom-anushthan', 'anushthan', 'Customised Anushthan', 'विशेष अनुष्ठान', 'A multi-day plan reviewed by our team before quotation.', 'कई दिनों की योजना, जिसका कोटेशन से पहले हमारी टीम निरीक्षण करती है।', ['online', 'home', 'temple', 'other']),
    service('havan-ritual', 'havan', 'Havan', 'हवन', 'Havan with the recitation set for the occasion.', 'अवसर के अनुसार मंत्रपाठ सहित हवन।', ['home', 'temple', 'other']),
    service('temple-seva', 'seva', 'Temple Seva request', 'मंदिर सेवा अनुरोध', 'Request a seva. The temple must confirm it.', 'सेवा का अनुरोध करें। पुष्टि मंदिर ही करता है।', ['temple'])
  ];

  var temples = [
    { id: 't1', name: T('Demo Temple A', 'डेमो मंदिर क'), city: T('Demo City', 'डेमो शहर') },
    { id: 't2', name: T('Demo Temple B', 'डेमो मंदिर ख'), city: T('Demo City', 'डेमो शहर') }
  ];

  var priests = [
    { id: 'p1', name: T('Demo Priest One', 'डेमो पुजारी एक'), role: T('Priest', 'पुजारी'), skills: T('Pooja, Havan', 'पूजा, हवन'), langs: T('Hindi, Sanskrit', 'हिंदी, संस्कृत') },
    { id: 'p2', name: T('Demo Acharya Two', 'डेमो आचार्य दो'), role: T('Acharya', 'आचार्य'), skills: T('Paath, Jaap', 'पाठ, जाप'), langs: T('Hindi, Sanskrit, English', 'हिंदी, संस्कृत, अंग्रेज़ी') },
    { id: 'p3', name: T('Demo Specialist Three', 'डेमो विशेषज्ञ तीन'), role: T('Jaap specialist', 'जाप विशेषज्ञ'), skills: T('Jaap', 'जाप'), langs: T('Hindi, Gujarati', 'हिंदी, गुजराती') }
  ];

  /* Line states used below: requested, checking, hold, awaiting, confirmed, self */
  var bookings = [
    { no: 'DEMO-1001', service: 'rudrabhishek', mode: 'home', date: '2027-01-12', status: 'partially_confirmed', pay: 'partly_paid',
      lines: [['line_ritual', 'confirmed'], ['line_priest', 'confirmed'], ['line_samagri', 'confirmed'], ['line_hotel', 'requested']] },
    { no: 'DEMO-1002', service: 'mantra-jaap', mode: 'online', date: '2027-01-20', status: 'under_review', pay: 'unpaid',
      lines: [['line_ritual', 'checking'], ['line_priest', 'checking']] },
    { no: 'DEMO-1003', service: 'sundarkand', mode: 'temple', date: '2027-02-03', status: 'payment_pending', pay: 'unpaid',
      lines: [['line_temple', 'hold'], ['line_priest', 'awaiting'], ['line_travel', 'self']] }
  ];

  var wiki = [
    { id: 'how-booking-works', title: T('How booking works', 'बुकिंग कैसे होती है'),
      summary: T('From choosing a service to completion.', 'सेवा चुनने से लेकर समापन तक।'),
      body: [T('You choose a service and fill in the booking in twelve guided stages. You can save a draft.', 'आप सेवा चुनकर बारह चरणों में बुकिंग भरते हैं। अधूरी बुकिंग ड्राफ़्ट के रूप में रख सकते हैं।'),
             T('After you submit, availability is checked and a quotation is prepared. Payment follows your approval of the quotation.', 'सबमिट करने के बाद उपलब्धता जाँची जाती है और कोटेशन बनता है। कोटेशन पर आपकी सहमति के बाद भुगतान होता है।')],
      links: ['booking-confirmation', 'sankalp'] },
    { id: 'booking-confirmation', title: T('When is a booking confirmed?', 'बुकिंग कब पक्की होती है?'),
      summary: T('Paying alone does not confirm a booking.', 'केवल भुगतान से बुकिंग पक्की नहीं होती।'),
      body: [T('Each service in your booking, such as priest, temple or hotel, has its own status.', 'आपकी बुकिंग की हर सेवा, जैसे पुजारी, मंदिर या होटल, की अपनी स्थिति होती है।'),
             T('The booking is confirmed only when every required service is confirmed and the payment condition is met. A temple seva is confirmed only after the temple or its authorised partner confirms it.', 'बुकिंग तभी पक्की होती है जब हर आवश्यक सेवा की पुष्टि हो और भुगतान की शर्त पूरी हो। मंदिर सेवा की पुष्टि मंदिर या उसके अधिकृत सहयोगी के बाद ही होती है।')],
      links: ['how-booking-works'] },
    { id: 'sankalp', title: T('Sankalp details', 'संकल्प का विवरण'),
      summary: T('What is asked for, and how it is protected.', 'क्या पूछा जाता है और वह कैसे सुरक्षित रहता है।'),
      body: [T('A Sankalp form may ask for the devotee name, Gotra, Rashi, Nakshatra, family names and the purpose of the Pooja. You will be able to mark a detail as unknown or not applicable.', 'संकल्प फ़ॉर्म में यजमान का नाम, गोत्र, राशि, नक्षत्र, परिजनों के नाम और पूजा का प्रयोजन पूछा जा सकता है। किसी जानकारी को "ज्ञात नहीं" या "लागू नहीं" चुन सकेंगे।'),
             T('These details are meant only for you, authorised staff and the assigned performer. The live service with this protection is not yet switched on, so do not enter real details in this demo.', 'यह जानकारी केवल आपके, अधिकृत कर्मचारियों और नियुक्त पुजारी के लिए है। यह सुरक्षा वाली वास्तविक सेवा अभी चालू नहीं है, इसलिए इस डेमो में असली जानकारी न भरें।')],
      links: ['how-booking-works'] }
  ];

  /* categories and services are the starting values; screens read them through the parameter engine (engine.js) */
  AS.seed = { categories: categories, services: services, wiki: wiki };
  AS.data = { temples: temples, priests: priests, bookings: bookings, wiki: wiki };
  AS.find = function (list, id) { return AS.data[list].filter(function (x) { return x.id === id; })[0] || null; };
})();

;
/* ===== ritual-data.js ===== */
/* Starting values for Jaap, Paath, Samagri and the wiki.
   EVERY mantra, rate, reading time, item quantity and completion step here is a DEMO placeholder.
   None is an approved text, a verified rate or a prescribed list. The admin replaces them after
   review by the person responsible for ritual content. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  var seed = AS.seed;

  seed.mantras = [
    { id: 'demo_mantra_a', name: T('DEMO Mantra A (placeholder)', 'डेमो मंत्र क (नमूना)'), category: 'other', text: '', transliteration: '', reference: '', tradition: '', traditionalCount: 0, perMala: 108,
      rate: 108, rateVerified: false, verifiedBy: '', restricted: false, status: 'demo', approvedBy: '', active: true },
    { id: 'demo_mantra_b', name: T('DEMO Mantra B (long, placeholder)', 'डेमो मंत्र ख (लंबा, नमूना)'), category: 'vedic', text: '', transliteration: '', reference: '', tradition: '', traditionalCount: 0, perMala: 108,
      rate: 54, rateVerified: false, verifiedBy: '', restricted: false, status: 'demo', approvedBy: '', active: true }
  ];

  seed.paaths = [
    { id: 'demo_sundarkand', name: T('Sundarkand (DEMO reading time)', 'सुंदरकांड (डेमो पाठ समय)'), services: ['sundarkand'], hours: 3, verified: false, verifiedBy: '', status: 'demo', approvedBy: '', reference: '', active: true },
    { id: 'demo_saptashati', name: T('Durga Saptashati (DEMO reading time)', 'दुर्गा सप्तशती (डेमो पाठ समय)'), services: ['durga-saptashati'], hours: 4, verified: false, verifiedBy: '', status: 'demo', approvedBy: '', reference: '', active: true }
  ];

  function item(id, en, hi, unit, step, mayProvide) {
    return { id: id, name: T(en, hi), unit: unit, step: step, customerMayProvide: mayProvide !== false, available: true, substitutes: [], active: true };
  }
  seed.items = [
    item('flowers', 'Fresh flowers', 'ताज़े फूल', 'g', 50),
    item('leaves', 'Leaves for worship', 'पूजन के पत्ते', 'bundle', 1),
    item('incense', 'Incense sticks', 'अगरबत्ती', 'pack', 1),
    item('diya', 'Diya (lamp)', 'दीया', 'piece', 1),
    item('wicks', 'Cotton wicks', 'रुई की बत्ती', 'pack', 1),
    item('ghee', 'Ghee', 'घी', 'g', 100),
    item('kalash', 'Kalash', 'कलश', 'piece', 1),
    item('vessels', 'Basic puja vessels', 'सामान्य पूजा पात्र', 'set', 1),
    item('brass_vessels', 'Premium brass vessels', 'उत्तम पीतल के पात्र', 'set', 1, false),
    item('rice', 'Rice', 'चावल', 'g', 250),
    item('fruits', 'Fruits', 'फल', 'g', 500),
    item('decoration', 'Decoration set', 'सजावट सामग्री', 'set', 1),
    item('havan_mix', 'Havan Samagri mix', 'हवन सामग्री मिश्रण', 'g', 250),
    item('havan_wood', 'Wood for havan', 'हवन की लकड़ी', 'kg', 1),
    item('mala_item', 'Mala', 'माला', 'piece', 1)
  ];

  function e(itemId, qty, tier, mandatory, scale, extra) {
    var x = { item: itemId, qty: qty, tier: tier, mandatory: mandatory, scale: scale || 'fixed', substitutable: false };
    if (extra) Object.keys(extra).forEach(function (k) { x[k] = extra[k]; });
    return x;
  }
  var general = [
    e('flowers', 250, 'basic', true, 'per_day'), e('leaves', 1, 'basic', true, 'per_day'), e('incense', 1, 'basic', true), e('diya', 2, 'basic', true),
    e('wicks', 1, 'basic', true), e('ghee', 100, 'basic', true, 'per_day'), e('kalash', 1, 'basic', true), e('vessels', 1, 'basic', true),
    e('rice', 250, 'basic', true), e('fruits', 500, 'basic', false, 'per_day'),
    e('brass_vessels', 1, 'premium', false, 'fixed', { replaces: 'vessels' }), e('decoration', 1, 'premium', false)
  ];
  var havan = general.concat([e('havan_mix', 500, 'basic', true), e('havan_wood', 2, 'basic', true)]);
  var jaap = [e('diya', 1, 'basic', true), e('ghee', 100, 'basic', true, 'per_day'), e('wicks', 1, 'basic', true), e('flowers', 100, 'basic', false, 'per_day'),
    e('mala_item', 1, 'basic', true, 'per_performer'), e('havan_mix', 250, 'basic', false, 'per_block', { block: 10000 })];
  seed.samagri = { 'rudrabhishek': general, 'griha-pravesh': havan, 'havan-ritual': havan, 'sundarkand': general, 'mantra-jaap': jaap };

  function ritual(completion, days) { return { steps: [], completion: completion, completionDays: days, minDays: 0, maxDays: 0, maxHours: 0 }; }
  /* no completion ratio is assumed: the authorised admin enters one where a tradition uses it */
  seed.rituals = { 'mantra-jaap': ritual([{ rite: 'havan', divisor: 0 }, { rite: 'purnahuti', divisor: 0 }], 1) };

  function page(id, en, hi, sen, shi, paragraphs, links, services) {
    return { id: id, title: T(en, hi), summary: T(sen, shi), body: paragraphs.map(function (p) { return T(p[0], p[1]); }), links: links, services: services || [],
      sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true };
  }
  seed.wiki = seed.wiki.map(function (w) {
    return { id: w.id, title: w.title, summary: w.summary, body: w.body, links: w.links, services: [], sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true };
  }).concat([
    page('jaap-counting', 'Counting in Jaap', 'जाप की गिनती', 'Count, mala and daily target.', 'संख्या, माला और दैनिक लक्ष्य।', [
      ['A Jaap is planned by a total count of recitations. A mala is often used to keep the count.', 'जाप की योजना कुल जप संख्या से बनती है। गिनती के लिए प्रायः माला का उपयोग होता है।'],
      ['Practice differs: some count one mala of 108 beads as 108 recitations and some as 100. The setting follows the tradition chosen for the mantra.', 'परंपराएँ भिन्न हैं: कुछ 108 मनकों की एक माला को 108 जप गिनते हैं और कुछ 100। यह सेटिंग मंत्र के लिए चुनी गई परंपरा के अनुसार होती है।']
    ], ['jaap-duration', 'completion-rites'], ['mantra-jaap']),
    page('jaap-duration', 'How Jaap duration is estimated', 'जाप की अवधि का अनुमान', 'A planning calculation, not a guarantee.', 'यह योजना की गणना है, गारंटी नहीं।', [
      ['Daily capacity is the number of performers multiplied by the rate for one performer per hour and by the effective hours each day. The total count divided by this, rounded up, gives the estimated days.', 'दैनिक क्षमता = साधकों की संख्या × एक साधक की प्रति घंटा गति × प्रतिदिन के प्रभावी घंटे। कुल जप को इससे भाग देकर ऊपर की पूर्ण संख्या लेने पर अनुमानित दिन मिलते हैं।'],
      ['Mantras differ in length, so each needs its own verified rate. Rules of a tradition, such as a fixed number of days, can override the arithmetic.', 'मंत्रों की लंबाई भिन्न होती है, इसलिए हर मंत्र की अपनी सत्यापित गति चाहिए। निश्चित दिनों जैसे परंपरा के नियम इस गणित से ऊपर होते हैं।'],
      ['The estimate does not guarantee religious validity or completion by a date.', 'यह अनुमान धार्मिक वैधता या किसी तारीख़ तक पूर्णता की गारंटी नहीं देता।']
    ], ['jaap-counting', 'completion-rites'], ['mantra-jaap']),
    page('completion-rites', 'Completion rituals', 'समापन अनुष्ठान', 'Havan, Tarpan, Marjan and Purnahuti.', 'हवन, तर्पण, मार्जन और पूर्णाहुति।', [
      ['Some observances end with further rituals such as Havan, Tarpan, Marjan or Purnahuti. Which of them apply, and in what number, depends on the tradition and the procedure chosen.', 'कुछ अनुष्ठान हवन, तर्पण, मार्जन या पूर्णाहुति जैसे कर्मों से पूरे होते हैं। इनमें से कौन से और कितनी संख्या में हों, यह चुनी गई परंपरा और विधि पर निर्भर है।'],
      ['The app shows only what has been configured for a service. It assumes no proportion on its own.', 'ऐप केवल वही दिखाता है जो सेवा के लिए तय किया गया है। वह अपने आप कोई अनुपात नहीं मानता।']
    ], ['jaap-duration'], ['mantra-jaap']),
    page('paath-schedules', 'Paath schedules', 'पाठ के क्रम', 'One-time, daily and continuous Paath.', 'एक बार, दैनिक और अखंड पाठ।', [
      ['A one-time Paath is completed in one sitting or a planned session. A daily Paath is spread over days at a set time. A continuous Paath goes on without a break and needs readers to take turns.', 'एक बार का पाठ एक बैठक या तय सत्र में होता है। दैनिक पाठ तय समय पर कई दिनों में होता है। अखंड पाठ बिना रुके चलता है और पाठकर्ता बारी-बारी से पढ़ते हैं।'],
      ['More readers do not shorten a Paath unless the procedure allows sections to be shared.', 'अधिक पाठकर्ता होने से पाठ छोटा नहीं होता, जब तक विधि अध्याय बाँटने की अनुमति न दे।']
    ], ['anushthan'], ['sundarkand', 'durga-saptashati']),
    page('anushthan', 'What is an Anushthan here?', 'यहाँ अनुष्ठान से क्या आशय है?', 'An observance planned over several days.', 'कई दिनों में होने वाला धार्मिक आयोजन।', [
      ['In this app an Anushthan means a religious observance planned over a number of days with a daily schedule, a team and, where configured, completion rituals.', 'इस ऐप में अनुष्ठान से आशय कई दिनों में होने वाले धार्मिक आयोजन से है, जिसमें प्रतिदिन का क्रम, पंडित दल और तय होने पर समापन कर्म होते हैं।'],
      ['A combined or customised Anushthan is reviewed before any quotation.', 'संयुक्त या विशेष अनुष्ठान का कोटेशन से पहले निरीक्षण होता है।']
    ], ['jaap-duration', 'paath-schedules'], ['custom-anushthan']),
    page('samagri-checklist', 'Using the Samagri checklist', 'सामग्री जाँच-सूची का उपयोग', 'Who brings what.', 'कौन क्या लाएगा।', [
      ['Each service can have its own item list. You may provide the items yourself, ask for them to be arranged, or share the work item by item.', 'हर सेवा की अपनी सामग्री सूची हो सकती है। आप सामग्री स्वयं दे सकते हैं, व्यवस्था करवा सकते हैं, या हर वस्तु के अनुसार बाँट सकते हैं।'],
      ['Required items cannot be removed from the list. The lists now shown are samples and are not prescribed lists.', 'आवश्यक वस्तुएँ सूची से हटाई नहीं जा सकतीं। अभी दिखाई जा रही सूचियाँ नमूना हैं, निर्धारित सूचियाँ नहीं।']
    ], ['how-booking-works'], ['rudrabhishek'])
  ]);
  delete AS.data.wiki;
})();

;
/* ===== pro-data.js ===== */
/* Starting values for priests, Acharyas and team needs.
   EVERY person here is invented for the demo. None is real, verified or available for booking.
   Team needs per service are samples, not what any tradition prescribes. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  var seed = AS.seed;

  function can(service, role, restricted) { return { service: service, role: role, approvedBy: 'DEMO', validUntil: '', restricted: !!restricted }; }
  function pro(id, en, hi, designation, o) {
    return { id: id, name: T(en, hi), about: T('Invented demo profile.', 'डेमो के लिए काल्पनिक प्रोफ़ाइल।'), designation: designation, senior: !!o.senior,
      qualifications: o.qualifications || [], specialisations: o.specialisations || [], experience: o.experience || 0, tradition: '', lineage: '',
      state: o.state || '', city: o.city || '', travel: o.travel || 'city', online: !!o.online, languages: o.languages || [],
      competencies: o.competencies || [], documents: [], status: 'demo', verifiedBy: '', verifiedOn: '', consent: false, active: true };
  }
  var poojas = ['rudrabhishek', 'griha-pravesh', 'vastu-shanti', 'navgraha', 'graha-shanti'];
  function many(list, role) { return list.map(function (s) { return can(s, role); }); }

  seed.professionals = [
    pro('demo_priest_one', 'Demo Priest One', 'डेमो पुजारी एक', 'priest', { experience: 8, state: 'gj', city: 'surat', travel: 'state', online: true, languages: ['hindi', 'gujarati', 'sanskrit'], specialisations: ['karmakand'],
      competencies: many(poojas, 'main_priest').concat([can('havan-ritual', 'main_priest'), can('mantra-jaap', 'main_priest'), can('mantra-jaap', 'jaap_specialist'), can('rudrabhishek', 'support_pandit')]) }),
    pro('demo_acharya_two', 'Demo Acharya Two', 'डेमो आचार्य दो', 'acharya', { senior: true, experience: 22, state: 'up', city: 'varanasi', travel: 'country', online: true, languages: ['hindi', 'english', 'sanskrit'], specialisations: ['veda', 'karmakand'],
      competencies: [can('custom-anushthan', 'chief_acharya'), can('sundarkand', 'paath_specialist'), can('durga-saptashati', 'paath_specialist'), can('mantra-jaap', 'main_priest'), can('rudrabhishek', 'main_priest')] }),
    pro('demo_specialist_three', 'Demo Specialist Three', 'डेमो विशेषज्ञ तीन', 'specialist', { experience: 5, state: 'gj', city: 'surat', travel: 'city', online: true, languages: ['hindi', 'gujarati'], specialisations: ['paath'],
      competencies: [can('mantra-jaap', 'jaap_specialist'), can('sundarkand', 'paath_specialist'), can('havan-ritual', 'havan_specialist'), can('rudrabhishek', 'support_pandit')] }),
    pro('demo_pandit_four', 'Demo Pandit Four', 'डेमो पंडित चार', 'priest', { experience: 12, state: 'gj', city: 'ahmedabad', travel: 'state', online: false, languages: ['hindi', 'gujarati', 'sanskrit'], specialisations: ['karmakand'],
      competencies: many(poojas, 'main_priest').concat([can('mantra-jaap', 'jaap_specialist'), can('rudrabhishek', 'support_pandit'), can('havan-ritual', 'havan_specialist')]) }),
    pro('demo_pandit_five', 'Demo Pandit Five', 'डेमो पंडित पाँच', 'priest', { experience: 3, state: 'gj', city: 'surat', travel: 'state', online: true, languages: ['hindi', 'sanskrit'],
      competencies: [can('mantra-jaap', 'jaap_specialist'), can('rudrabhishek', 'support_pandit'), can('sundarkand', 'paath_specialist')] }),
    pro('demo_pandit_six', 'Demo Pandit Six', 'डेमो पंडित छह', 'priest', { experience: 6, state: 'mh', city: 'mumbai', travel: 'country', online: true, languages: ['hindi', 'marathi', 'english'],
      competencies: [can('mantra-jaap', 'jaap_specialist'), can('griha-pravesh', 'main_priest'), can('navgraha', 'main_priest')] })
  ];

  var all = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var day = ['morning', 'afternoon', 'evening'];
  /* sample calendars; a person without one is always shown as "availability on request" */
  seed.availability = {
    demo_priest_one: { days: all, parts: day, busy: [], free: [] },
    demo_acharya_two: { days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'], parts: ['morning', 'afternoon'], busy: [], free: [] },
    demo_specialist_three: { days: all, parts: day, busy: [], free: [] },
    demo_pandit_four: { days: all, parts: ['morning'], busy: [], free: [] }
  };

  function need(role, min, max, mandatory, perPerformer) { return { role: role, min: min, max: max, mandatory: mandatory !== false, perPerformer: !!perPerformer }; }
  var lead = [need('main_priest', 1, 1)];
  seed.teams = {
    'rudrabhishek': lead.concat([need('support_pandit', 0, 4, false)]),
    'griha-pravesh': lead, 'vastu-shanti': lead, 'navgraha': lead, 'graha-shanti': lead,
    'sundarkand': [need('paath_specialist', 1, 5)],
    'durga-saptashati': [need('paath_specialist', 1, 5)],
    'mantra-jaap': lead.concat([need('jaap_specialist', 1, 101, true, true)]),
    'custom-anushthan': [need('chief_acharya', 1, 1), need('support_pandit', 0, 10, false)],
    'havan-ritual': lead.concat([need('havan_specialist', 0, 2, false)]),
    'temple-seva': []
  };

  seed.wiki.push({ id: 'choosing-team', title: T('Choosing priests and Acharyas', 'पुजारी और आचार्य का चयन'),
    summary: T('Approval, languages and availability.', 'स्वीकृति, भाषा और उपलब्धता।'),
    body: [
      T('A person is offered for a service only when the admin has approved them for that service and role. A degree or title alone does not give that approval.', 'किसी व्यक्ति को किसी सेवा में तभी दिखाया जाता है जब एडमिन ने उसे उस सेवा और भूमिका के लिए स्वीकृत किया हो। केवल उपाधि या पद से यह स्वीकृति नहीं मिलती।'),
      T('A calendar marked free is not a reservation. Without calendar information the app says that availability is on request. A booking is held only after confirmation.', 'कैलेंडर में खाली दिखना आरक्षण नहीं है। कैलेंडर जानकारी न होने पर ऐप "उपलब्धता पूछने पर" बताता है। पुष्टि के बाद ही समय रोका जाता है।'),
      T('When the app recommends a person it shows why. Payment to the platform does not change the order.', 'ऐप किसी का सुझाव देते समय कारण भी बताता है। मंच को मिलने वाले भुगतान से क्रम नहीं बदलता।')
    ], links: ['booking-confirmation', 'how-booking-works'], services: [], sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });

  delete AS.data.priests;
})();

;
/* ===== venue-data.js ===== */
/* Starting values for temples, hotels, food and vehicles.
   EVERY temple, hotel, kitchen, operator and rate here is invented for the demo.
   None is real, available or bookable, and no rate is a quotation. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  var seed = AS.seed;

  function seva(service) { return { service: service, charge: 0, leadDays: 3 }; }
  function temple(id, en, hi, state, city, sevas) {
    return { id: id, name: T(en, hi), about: T('Invented demo temple.', 'डेमो के लिए काल्पनिक मंदिर।'), state: state, city: city, address: '', mapLink: '',
      rules: T('Sample rule: the temple decides dress, timing and who performs the ritual.', 'नमूना नियम: वेशभूषा, समय और अनुष्ठान कौन करेगा, यह मंदिर तय करता है।'),
      permission: true, closedDays: [], sevas: sevas.map(seva), status: 'demo', source: '', verifiedBy: '', verifiedOn: '', active: true };
  }
  seed.temples = [
    temple('t1', 'Demo Temple A', 'डेमो मंदिर क', 'gj', 'surat', ['temple-seva', 'rudrabhishek', 'navgraha', 'graha-shanti', 'mantra-jaap', 'sundarkand', 'durga-saptashati', 'havan-ritual', 'custom-anushthan']),
    temple('t2', 'Demo Temple B', 'डेमो मंदिर ख', 'up', 'varanasi', ['temple-seva', 'rudrabhishek', 'sundarkand'])
  ];

  function room(id, category, tariff, capacity, extra, extraCharge, plans) {
    return { id: id, category: category, tariff: tariff, capacity: capacity, extraAllowed: extra, extraCharge: extraCharge, plans: plans, seasons: [], active: true };
  }
  function hotel(id, en, hi, state, city, stars, rooms) {
    return { id: id, name: T(en, hi), state: state, city: city, address: '', mapLink: '', stars: stars,
      facilities: T('Sample facilities', 'नमूना सुविधाएँ'), policy: T('Sample cancellation policy. The real policy comes from the hotel.', 'नमूना रद्दीकरण नीति। वास्तविक नीति होटल देगा।'),
      checkIn: '12:00', checkOut: '10:00', taxPercent: 0, otherCharges: T('Other charges to be confirmed', 'अन्य शुल्क की पुष्टि बाकी'),
      rooms: rooms, status: 'demo', checkedBy: '', checkedOn: '', active: true };
  }
  /* plans: extra charge per person per night; a plan that is left out is not offered */
  seed.hotels = [
    hotel('demo_hotel_one', 'Demo Hotel One', 'डेमो होटल एक', 'gj', 'surat', 3, [
      room('standard', 'standard', 3000, 2, 1, 800, { room_only: 0, breakfast: 200, half_board: 500, full_board: 800 }),
      room('deluxe', 'deluxe', 4500, 2, 1, 1000, { room_only: 0, breakfast: 0, half_board: 450 })]),
    hotel('demo_hotel_two', 'Demo Hotel Two', 'डेमो होटल दो', 'gj', 'surat', 2, [room('standard', 'standard', 1800, 2, 0, 0, { room_only: 0 })]),
    hotel('demo_hotel_kashi', 'Demo Guest House Three', 'डेमो अतिथि गृह तीन', 'up', 'varanasi', 2, [room('standard', 'standard', 2000, 3, 0, 0, { room_only: 0, breakfast: 150 })])
  ];

  function food(id, en, hi, kind, rates) {
    return { id: id, name: T(en, hi), kind: kind, rates: rates, menu: T('Sample menu', 'नमूना मेनू'), supplier: 'DEMO', cities: [], status: 'demo', checkedBy: '', checkedOn: '', active: true };
  }
  /* an empty city list means "any city"; a rate of 0 means "price by quotation" */
  seed.foodPackages = [
    food('basic_satvik', 'DEMO Basic Satvik Meal', 'डेमो सामान्य सात्विक भोजन', 'basic_satvik', { breakfast: 120, lunch: 220, dinner: 220 }),
    food('premium_satvik', 'DEMO Premium Satvik Meal', 'डेमो उत्तम सात्विक भोजन', 'premium_satvik', { breakfast: 200, lunch: 380, dinner: 380 }),
    food('fasting_meal', 'DEMO Special Fasting Meal', 'डेमो विशेष फलाहार', 'fasting', { breakfast: 150, lunch: 250, dinner: 250 }),
    food('custom_meal', 'DEMO Custom Meal Plan', 'डेमो अपनी भोजन योजना', 'custom', { breakfast: 0, lunch: 0, dinner: 0 })
  ];

  function vehicle(id, en, hi, type, passengers, luggage, base, includedKm, perKm, driver) {
    return { id: id, name: T(en, hi), type: type, operator: 'DEMO', passengers: passengers, luggage: luggage, base: base, includedKm: includedKm, perKm: perKm,
      driverPerDay: driver, nightCharge: 0, waitingPerHour: 0, stopCharge: 0, cities: [], status: 'demo', checkedBy: '', checkedOn: '', active: true };
  }
  seed.vehicles = [
    vehicle('demo_sedan', 'DEMO Sedan', 'डेमो सेडान', 'sedan', 3, 2, 2000, 80, 14, 300),
    vehicle('demo_suv', 'DEMO SUV', 'डेमो एसयूवी', 'suv', 6, 4, 3200, 80, 18, 300),
    vehicle('demo_premium', 'DEMO Premium Car', 'डेमो प्रीमियम कार', 'premium_car', 3, 3, 0, 0, 0, 0),
    vehicle('demo_tempo', 'DEMO Tempo Traveller', 'डेमो टेम्पो ट्रैवलर', 'tempo', 12, 10, 5500, 100, 26, 500),
    vehicle('demo_minibus', 'DEMO Mini Bus', 'डेमो मिनी बस', 'mini_bus', 24, 20, 8000, 100, 35, 600),
    vehicle('demo_bus', 'DEMO Bus', 'डेमो बस', 'bus', 45, 40, 14000, 120, 50, 800)
  ];

  /* sample room and vehicle numbers per date; anything not listed is "availability on request" */
  seed.inventory = { rooms: {}, vehicles: {}, temples: {} };

  seed.wiki.push({ id: 'stay-food-travel', title: T('Stay, food and travel', 'ठहरना, भोजन और यात्रा'),
    summary: T('Estimates, requests and confirmations.', 'अनुमान, अनुरोध और पुष्टि।'),
    body: [
      T('A hotel, vehicle or meal that you choose is only a wish in your draft. It is booked only after the supplier confirms it.', 'आपका चुना होटल, वाहन या भोजन ड्राफ़्ट में केवल आपकी इच्छा है। आपूर्तिकर्ता की पुष्टि के बाद ही वह बुक होता है।'),
      T('Room cost is the number of rooms multiplied by the nights and the tariff of each night. Meals, extra persons, taxes and other charges are shown separately.', 'कमरे का खर्च = कमरों की संख्या × रातें × हर रात की दर। भोजन, अतिरिक्त व्यक्ति, कर और अन्य शुल्क अलग दिखाए जाते हैं।'),
      T('A meal already included in a hotel meal plan is not charged again unless you ask for an extra one. Distances are your estimate. Train and flight fares appear only in a quotation.', 'होटल भोजन योजना में शामिल भोजन का दोबारा शुल्क नहीं लगता, जब तक आप अतिरिक्त न माँगें। दूरी आपका अनुमान है। रेल और हवाई किराया केवल कोटेशन में आता है।')
    ], links: ['booking-confirmation', 'how-booking-works'], services: [], sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });

  delete AS.data.temples;
})();

;
/* ===== content-data.js ===== */
/* Real temple information, Kathas, ritual activities, festivals and videos.
   - Real temples are public information gathered on 29 November 2026. The app has NO tie-up with them,
     the admin has NOT verified them, and no seva listed here is confirmed as offered by the temple.
   - Activity minutes and programmes are SAMPLES until the ritual content reviewer sets them.
   - Festival dates are from Drik Panchang, calculated for New Delhi. They differ by place and tradition. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  var seed = AS.seed;

  /* ---------- temples known for Anushthan, Jaap and special rituals ---------- */
  var RULES = T('Rules, timings, fees, and whether a private Anushthan or an outside priest is allowed, must be confirmed with the temple’s own administration. Beware of unofficial booking agents.',
    'नियम, समय, शुल्क, तथा निजी अनुष्ठान या बाहरी पुजारी की अनुमति की पुष्टि मंदिर के अपने प्रशासन से करें। अनधिकृत बुकिंग एजेंटों से सावधान रहें।');
  function temple(id, en, hi, state, city, known, knownHi, rituals, source, website) {
    return { id: id, name: T(en, hi), about: T('Real temple. Public information, not yet verified by us. We have no tie-up with it.', 'वास्तविक मंदिर। सार्वजनिक जानकारी, जिसे हमने अभी सत्यापित नहीं किया। हमारा इससे कोई अनुबंध नहीं है।'),
      knownFor: T(known, knownHi), state: state, city: city, address: '', website: website || '', mapLink: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(en),
      rules: RULES, permission: true, closedDays: [], sevas: rituals.concat(['temple-seva']).map(function (s) { return { service: s, charge: 0, leadDays: 0 }; }),
      status: 'reference', source: source, verifiedBy: '', verifiedOn: '', active: true };
  }
  var real = [
    temple('mahakaleshwar', 'Shri Mahakaleshwar Temple, Ujjain', 'श्री महाकालेश्वर मंदिर, उज्जैन', 'mp', 'ujjain', 'Jyotirlinga. People ask for Rudrabhishek and Mahamrityunjaya Jaap here.', 'ज्योतिर्लिंग। यहाँ रुद्राभिषेक और महामृत्युंजय जाप के लिए लोग आते हैं।', ['rudrabhishek', 'mantra-jaap'], 'https://temple.yatradham.org/index.php/temple/mahakaleshwar-jyotirlinga'),
    temple('omkareshwar', 'Shri Omkareshwar Temple', 'श्री ओंकारेश्वर मंदिर', 'mp', 'omkareshwar', 'Jyotirlinga with Abhishek bookings.', 'अभिषेक सेवा वाला ज्योतिर्लिंग।', ['rudrabhishek'], 'https://shriomkareshwar.org/AbhishekPuja.aspx', 'https://shriomkareshwar.org/'),
    temple('kashi_vishwanath', 'Shri Kashi Vishwanath Temple, Varanasi', 'श्री काशी विश्वनाथ मंदिर, वाराणसी', 'up', 'varanasi', 'Jyotirlinga. The temple trust lists Rudrabhishek.', 'ज्योतिर्लिंग। मंदिर न्यास रुद्राभिषेक सूचीबद्ध करता है।', ['rudrabhishek'], 'https://shrikashivishwanath.org/', 'https://shrikashivishwanath.org/'),
    temple('trimbakeshwar', 'Shri Trimbakeshwar Temple, Nashik', 'श्री त्र्यंबकेश्वर मंदिर, नासिक', 'mh', 'nashik', 'Jyotirlinga known for Mahamrityunjaya Jaap and Kaal Sarp Shanti.', 'महामृत्युंजय जाप और कालसर्प शांति के लिए प्रसिद्ध ज्योतिर्लिंग।', ['mantra-jaap', 'graha-shanti'], 'https://www.triptotemples.com/jyotirlinga/trimbakeshwar-jyotirlinga'),
    temple('somnath', 'Shree Somnath Temple', 'श्री सोमनाथ मंदिर', 'gj', 'somnath', 'Jyotirlinga. The trust asks devotees to book only on its own website.', 'ज्योतिर्लिंग। न्यास केवल अपनी वेबसाइट से बुकिंग का आग्रह करता है।', ['rudrabhishek', 'mantra-jaap'], 'https://somnath.org/faq', 'https://somnath.org/'),
    temple('baidyanath', 'Baba Baidyanath Dham, Deoghar', 'बाबा वैद्यनाथ धाम, देवघर', 'jh', 'deoghar', 'Shiva shrine known for Rudrabhishek and Jal Abhishek.', 'रुद्राभिषेक और जलाभिषेक के लिए प्रसिद्ध शिव धाम।', ['rudrabhishek'], 'https://blog.yatradham.org/baba-baidyanath-dham-temple-timings/'),
    temple('pitambara', 'Shri Pitambara Peeth, Datia', 'श्री पीताम्बरा पीठ, दतिया', 'mp', 'datia', 'Peeth of Devi Baglamukhi, known for Havan and Jaap.', 'देवी बगलामुखी की पीठ, हवन और जाप के लिए प्रसिद्ध।', ['havan-ritual', 'mantra-jaap', 'custom-anushthan'], 'https://www.incredibleindia.gov.in/en/madhya-pradesh/datia/shri-pitambara-peeth'),
    temple('nalkheda', 'Maa Baglamukhi Temple, Nalkheda', 'माँ बगलामुखी मंदिर, नलखेड़ा', 'mp', 'nalkheda', 'Known for Baglamukhi Havan.', 'बगलामुखी हवन के लिए प्रसिद्ध।', ['havan-ritual', 'custom-anushthan'], 'https://medium.com/utsav-app/baglamukhi-mata-temple-nalkheda-history-and-significance-details-online-puja-6dacd485c69'),
    temple('kamakhya', 'Maa Kamakhya Temple, Guwahati', 'माँ कामाख्या मंदिर, गुवाहाटी', 'as', 'guwahati', 'Shakti Peeth associated with Shakta and Tantra worship.', 'शाक्त और तंत्र उपासना से जुड़ा शक्तिपीठ।', ['custom-anushthan'], 'https://en.wikipedia.org/wiki/Kamakhya_Temple', 'https://www.maakamakhya.org/'),
    temple('vindhyavasini', 'Maa Vindhyavasini Temple, Vindhyachal', 'माँ विंध्यवासिनी मंदिर, विंध्याचल', 'up', 'vindhyachal', 'Devi shrine known for Durga Saptashati Paath, especially in Navratri.', 'विशेषकर नवरात्रि में दुर्गा सप्तशती पाठ के लिए प्रसिद्ध देवी धाम।', ['durga-saptashati', 'havan-ritual'], 'https://bhaktibharat.com/en/mandir/vindhyavasini-temple'),
    temple('srikalahasti', 'Sri Kalahasti Temple', 'श्री कालहस्ती मंदिर', 'ap', 'srikalahasti', 'Known for Rahu-Ketu Pooja.', 'राहु-केतु पूजा के लिए प्रसिद्ध।', ['graha-shanti'], 'https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati/srikalahasti-temple'),
    temple('kukke', 'Shri Kukke Subrahmanya Temple', 'श्री कुक्के सुब्रह्मण्य मंदिर', 'ka', 'kukke', 'Known for Sarpa Samskara and related sevas.', 'सर्प संस्कार और संबंधित सेवाओं के लिए प्रसिद्ध।', ['graha-shanti'], 'https://kukkedevasthanam.org.in/pujas-and-sevas', 'https://kukkedevasthanam.org.in/'),
    temple('mangalnath', 'Shri Mangalnath Temple, Ujjain', 'श्री मंगलनाथ मंदिर, उज्जैन', 'mp', 'ujjain', 'Known for Bhaat Pooja connected with Mangal Dosh.', 'मंगल दोष से जुड़ी भात पूजा के लिए प्रसिद्ध।', ['graha-shanti', 'navgraha'], 'https://www.mptourism.com/mangalnath-temple-ujjain.html')
  ];
  /* real temples first, the two invented demo temples after them */
  seed.temples = real.concat(seed.temples.map(function (x) { x.knownFor = T('Nothing. This temple is invented for the demo.', 'कुछ नहीं। यह मंदिर डेमो के लिए काल्पनिक है।'); x.website = ''; return x; }));

  /* ---------- Kathas ---------- */
  seed.categories.push({ id: 'katha', group: 'pooja-paath', icon: 'book', name: T('Katha', 'कथा'), note: T('Sacred narration', 'धार्मिक कथा वाचन') });
  function katha(id, en, hi, den, dhi) { return { id: id, category: 'katha', name: T(en, hi), about: T(den, dhi), modes: ['online', 'home', 'other'] }; }
  seed.kathas = [
    katha('satyanarayan-katha', 'Shri Satyanarayan Katha', 'श्री सत्यनारायण कथा', 'Vrat Katha of Shri Satyanarayan.', 'श्री सत्यनारायण भगवान की व्रत कथा।'),
    katha('bhagwat-katha', 'Shrimad Bhagwat Katha', 'श्रीमद्भागवत कथा', 'Narration of the Shrimad Bhagwat Purana.', 'श्रीमद्भागवत पुराण की कथा।'),
    katha('ram-katha', 'Shri Ram Katha', 'श्री राम कथा', 'Narration of the life of Shri Ram.', 'श्री राम के चरित्र की कथा।'),
    katha('shiv-puran-katha', 'Shiv Mahapuran Katha', 'शिव महापुराण कथा', 'Narration from the Shiv Mahapuran.', 'शिव महापुराण की कथा।'),
    katha('devi-bhagwat-katha', 'Devi Bhagwat Katha', 'देवी भागवत कथा', 'Narration from the Devi Bhagwat Purana.', 'देवी भागवत पुराण की कथा।'),
    katha('ganesh-puran-katha', 'Ganesh Puran Katha', 'गणेश पुराण कथा', 'Narration from the Ganesh Purana.', 'गणेश पुराण की कथा।'),
    katha('vishnu-puran-katha', 'Vishnu Puran Katha', 'विष्णु पुराण कथा', 'Narration from the Vishnu Purana.', 'विष्णु पुराण की कथा।'),
    katha('garud-puran-katha', 'Garud Puran Katha', 'गरुड़ पुराण कथा', 'Narration from the Garuda Purana, usually arranged after a death in the family.', 'गरुड़ पुराण की कथा, जो प्रायः परिवार में निधन के बाद कराई जाती है।'),
    katha('hanuman-katha', 'Shri Hanuman Katha', 'श्री हनुमान कथा', 'Narration of the life of Shri Hanuman.', 'श्री हनुमान जी के चरित्र की कथा।'),
    katha('bhaktamal-katha', 'Bhaktamal Katha', 'भक्तमाल कथा', 'Stories of the saints from the Bhaktamal.', 'भक्तमाल से संतों की कथाएँ।'),
    katha('nani-bai-mayra', 'Nani Bai Ro Mayro Katha', 'नानी बाई रो मायरो कथा', 'Narration about Narsi Mehta and Nani Bai.', 'नरसी मेहता और नानी बाई की कथा।'),
    katha('ekadashi-vrat-katha', 'Ekadashi Vrat Katha', 'एकादशी व्रत कथा', 'The Katha read for an Ekadashi fast.', 'एकादशी व्रत में पढ़ी जाने वाली कथा।'),
    katha('karwa-chauth-katha', 'Karwa Chauth Katha', 'करवा चौथ व्रत कथा', 'The Katha of the Karwa Chauth fast.', 'करवा चौथ व्रत की कथा।'),
    katha('vat-savitri-katha', 'Vat Savitri Katha', 'वट सावित्री व्रत कथा', 'The Katha of Savitri and Satyavan.', 'सावित्री-सत्यवान की व्रत कथा।'),
    katha('hartalika-teej-katha', 'Hartalika Teej Katha', 'हरतालिका तीज व्रत कथा', 'The Katha of the Hartalika Teej fast.', 'हरतालिका तीज व्रत की कथा।'),
    katha('ahoi-ashtami-katha', 'Ahoi Ashtami Katha', 'अहोई अष्टमी व्रत कथा', 'The Katha of the Ahoi Ashtami fast.', 'अहोई अष्टमी व्रत की कथा।'),
    katha('santoshi-mata-katha', 'Santoshi Mata Vrat Katha', 'संतोषी माता व्रत कथा', 'The Friday Vrat Katha of Santoshi Mata.', 'संतोषी माता के शुक्रवार व्रत की कथा।')
  ];
  seed.services = seed.services.concat(seed.kathas);
  seed.kathas.forEach(function (k) { seed.teams[k.id] = [{ role: 'katha_vachak', min: 1, max: 1, mandatory: true, perPerformer: false }]; });
  ['satyanarayan-katha', 'bhagwat-katha'].forEach(function (id) {
    seed.professionals[1].competencies.push({ service: id, role: 'katha_vachak', approvedBy: 'DEMO', validUntil: '', restricted: false });
  });

  /* ---------- ritual activities and sample programmes ---------- */
  function act(id, en, hi, minutes) { return { id: id, name: T(en, hi), minutes: minutes, active: true }; }
  seed.activities = [
    act('sankalp', 'Sankalp', 'संकल्प', 15), act('punyahavachan', 'Punyahavachan', 'पुण्याहवाचन', 15), act('ganesh_pujan', 'Ganesh Pujan', 'गणेश पूजन', 20),
    act('kalash_sthapana', 'Kalash Sthapana', 'कलश स्थापना', 20), act('matrika_pujan', 'Matrika Pujan', 'मातृका पूजन', 20), act('navgraha_pujan', 'Navgraha Pujan', 'नवग्रह पूजन', 30),
    act('avahan', 'Devta Avahan', 'देवता आवाहन', 15), act('shodashopachar', 'Shodashopachar Pujan', 'षोडशोपचार पूजन', 30), act('abhishek', 'Abhishek', 'अभिषेक', 45),
    act('paath', 'Paath', 'पाठ', 60), act('jaap', 'Jaap', 'जाप', 60), act('katha_vachan', 'Katha Vachan', 'कथा वाचन', 120), act('bhajan', 'Bhajan and Kirtan', 'भजन-कीर्तन', 30),
    act('havan', 'Havan', 'हवन', 45), act('tarpan', 'Tarpan', 'तर्पण', 20), act('marjan', 'Marjan', 'मार्जन', 15), act('purnahuti', 'Purnahuti', 'पूर्णाहुति', 15),
    act('aarti', 'Aarti', 'आरती', 10), act('pushpanjali', 'Pushpanjali', 'पुष्पांजलि', 10), act('shanti_path', 'Shanti Path', 'शांति पाठ', 10),
    act('visarjan', 'Visarjan', 'विसर्जन', 10), act('brahmin_bhoj', 'Brahmin Bhoj', 'ब्राह्मण भोज', 60), act('prasad', 'Prasad distribution', 'प्रसाद वितरण', 20)
  ];
  function programme(list) { return list.map(function (x) { return { activity: x[0], day: 1, minutes: x[1], start: '' }; }); }
  seed.schedules = {
    'rudrabhishek': programme([['sankalp', 15], ['ganesh_pujan', 20], ['kalash_sthapana', 20], ['abhishek', 60], ['aarti', 10], ['prasad', 15]]),
    'satyanarayan-katha': programme([['sankalp', 15], ['ganesh_pujan', 15], ['kalash_sthapana', 15], ['katha_vachan', 90], ['aarti', 10], ['prasad', 20]]),
    'havan-ritual': programme([['sankalp', 15], ['ganesh_pujan', 20], ['havan', 60], ['purnahuti', 15], ['aarti', 10]])
  };

  /* ---------- grades and Premium packages ---------- */
  /* a grade is declared by the platform admin; these ones are invented for the demo people */
  var grades = { demo_acharya_two: 'aaa', demo_priest_one: 'aa', demo_pandit_four: 'aa', demo_specialist_three: 'a', demo_pandit_five: 'a', demo_pandit_six: 'a' };
  seed.professionals.forEach(function (p) { p.grade = grades[p.id] || ''; p.gradeBasis = p.grade ? 'DEMO' : ''; p.gradedBy = p.grade ? 'DEMO' : ''; p.gradedOn = ''; });
  seed.premiumSchedules = {
    'rudrabhishek': programme([['sankalp', 20], ['punyahavachan', 15], ['ganesh_pujan', 20], ['kalash_sthapana', 20], ['navgraha_pujan', 30], ['abhishek', 90], ['jaap', 45], ['havan', 45], ['purnahuti', 15], ['aarti', 15], ['pushpanjali', 10], ['prasad', 20]]),
    'satyanarayan-katha': programme([['sankalp', 20], ['ganesh_pujan', 20], ['kalash_sthapana', 20], ['navgraha_pujan', 30], ['katha_vachan', 120], ['bhajan', 30], ['havan', 45], ['purnahuti', 15], ['aarti', 15], ['prasad', 20]]),
    'havan-ritual': programme([['sankalp', 20], ['ganesh_pujan', 20], ['kalash_sthapana', 20], ['navgraha_pujan', 30], ['havan', 90], ['purnahuti', 20], ['shanti_path', 15], ['aarti', 15], ['prasad', 20]])
  };

  /* ---------- festivals ---------- */
  var DRIK = 'https://www.drikpanchang.com/calendars/hindu/hinducalendar.html?year=';
  function fest(date, en, hi, services) {
    var id = (en.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') + '_' + date.slice(0, 4)).slice(0, 40);
    return { id: id, date: date, name: T(en, hi), note: T('', ''), services: services || [], source: DRIK + date.slice(0, 4), status: 'check', confirmedBy: '', active: true };
  }
  seed.festivals = [
    fest('2026-12-20', 'Gita Jayanti', 'गीता जयंती'), fest('2026-12-23', 'Dattatreya Jayanti', 'दत्तात्रेय जयंती'),
    fest('2027-01-15', 'Makar Sankranti', 'मकर संक्रांति', ['navgraha']), fest('2027-02-11', 'Vasant Panchami', 'वसंत पंचमी'),
    fest('2027-03-06', 'Maha Shivaratri', 'महाशिवरात्रि', ['rudrabhishek', 'shiv-puran-katha', 'mantra-jaap']), fest('2027-03-21', 'Holika Dahan', 'होलिका दहन'), fest('2027-03-22', 'Holi', 'होली'),
    fest('2027-04-07', 'Chaitra Navratri begins', 'चैत्र नवरात्रि आरंभ', ['durga-saptashati', 'devi-bhagwat-katha', 'havan-ritual']), fest('2027-04-15', 'Ram Navami', 'राम नवमी', ['ram-katha', 'sundarkand']),
    fest('2027-04-20', 'Hanuman Jayanti', 'हनुमान जयंती', ['sundarkand', 'hanuman-katha']), fest('2027-05-09', 'Akshaya Tritiya', 'अक्षय तृतीया', ['satyanarayan-katha', 'griha-pravesh']),
    fest('2027-05-20', 'Buddha Purnima', 'बुद्ध पूर्णिमा'), fest('2027-06-04', 'Vat Savitri Vrat', 'वट सावित्री व्रत', ['vat-savitri-katha']), fest('2027-07-05', 'Jagannath Rath Yatra', 'जगन्नाथ रथ यात्रा'),
    fest('2027-07-14', 'Devshayani Ekadashi', 'देवशयनी एकादशी', ['ekadashi-vrat-katha']), fest('2027-07-18', 'Guru Purnima', 'गुरु पूर्णिमा', ['satyanarayan-katha']),
    fest('2027-08-04', 'Hariyali Teej', 'हरियाली तीज'), fest('2027-08-06', 'Nag Panchami', 'नाग पंचमी', ['graha-shanti']), fest('2027-08-17', 'Raksha Bandhan', 'रक्षाबंधन'),
    fest('2027-08-25', 'Krishna Janmashtami', 'श्रीकृष्ण जन्माष्टमी', ['bhagwat-katha']), fest('2027-09-03', 'Hartalika Teej', 'हरतालिका तीज', ['hartalika-teej-katha']),
    fest('2027-09-04', 'Ganesh Chaturthi', 'गणेश चतुर्थी', ['ganesh-puran-katha']), fest('2027-09-16', 'Pitru Paksha begins', 'पितृ पक्ष आरंभ'), fest('2027-09-29', 'Sarva Pitru Amavasya', 'सर्वपितृ अमावस्या'),
    fest('2027-09-30', 'Sharad Navratri begins', 'शारदीय नवरात्रि आरंभ', ['durga-saptashati', 'devi-bhagwat-katha', 'havan-ritual']), fest('2027-10-07', 'Durga Ashtami', 'दुर्गा अष्टमी', ['havan-ritual', 'durga-saptashati']),
    fest('2027-10-09', 'Dussehra', 'दशहरा', ['ram-katha']), fest('2027-10-14', 'Sharad Purnima', 'शरद पूर्णिमा', ['satyanarayan-katha']), fest('2027-10-18', 'Karwa Chauth', 'करवा चौथ', ['karwa-chauth-katha']),
    fest('2027-10-27', 'Dhanteras', 'धनतेरस'), fest('2027-10-29', 'Diwali (Lakshmi Pooja)', 'दीपावली (लक्ष्मी पूजन)'), fest('2027-10-30', 'Govardhan Pooja', 'गोवर्धन पूजा'),
    fest('2027-10-31', 'Bhai Dooj', 'भाई दूज'), fest('2027-11-04', 'Chhath Pooja', 'छठ पूजा'), fest('2027-11-10', 'Devutthana Ekadashi', 'देवउठनी एकादशी', ['ekadashi-vrat-katha', 'satyanarayan-katha']),
    fest('2027-11-11', 'Tulsi Vivah', 'तुलसी विवाह'), fest('2027-11-14', 'Kartik Purnima', 'कार्तिक पूर्णिमा', ['satyanarayan-katha']), fest('2027-12-09', 'Gita Jayanti', 'गीता जयंती')
  ];

  /* ---------- videos and live links: kinds sample, pooja (live stream of a Pooja), darshan (temple live darshan) ---------- */
  seed.media = [
    { id: 'sample_purnahuti', kind: 'sample', name: T('Sample video: Purnahuti mantras with meaning', 'नमूना वीडियो: पूर्णाहुति के मंत्र अर्थ सहित'),
      note: T('About 2 minutes. An illustrated third-party video on YouTube by “Vedic Sanskaar”, tagged Arya Samaj. It shows one tradition and was not made by or for ANUSHTHAN SETU.',
        'लगभग 2 मिनट। YouTube पर “Vedic Sanskaar” का चित्रात्मक वीडियो, आर्य समाज टैग सहित। यह एक परंपरा दिखाता है और ANUSHTHAN SETU द्वारा या उसके लिए नहीं बना।'),
      url: 'https://www.youtube.com/watch?v=51ln0LHqjtc', region: 'india', place: '', starts: '', service: 'havan-ritual', source: 'https://www.youtube.com/watch?v=51ln0LHqjtc', status: 'reference', checkedBy: '', checkedOn: '', active: true }
  ];

  /* official darshan pages, checked on 29 November 2026 with a text-only reader: no video was watched.
     'opened'  = the official page was opened and it offers live darshan
     'search'  = the official address was seen in search results; it could not be opened or confirmed */
  var CHECK = {
    opened: T('Official page opened on 29 Nov 2026 and it offers live darshan. The video itself was not tested. Timings are set by the temple.', 'आधिकारिक पृष्ठ 29 नवंबर 2026 को खोला गया और उसमें लाइव दर्शन की सुविधा है। वीडियो की जाँच नहीं हुई। समय मंदिर तय करता है।'),
    search: T('NOT confirmed: this official address was only seen in search results on 29 Nov 2026. Please check it before relying on it.', 'पुष्टि नहीं: यह आधिकारिक पता 29 नवंबर 2026 को केवल खोज परिणामों में दिखा। भरोसा करने से पहले जाँचें।')
  };
  function darshan(id, en, hi, region, place, url, how) {
    return { id: 'darshan_' + id, kind: 'darshan', name: T(en, hi), note: CHECK[how], url: url, region: region, place: place, starts: '', service: '', source: url, status: 'reference', checkedBy: '', checkedOn: '', active: true };
  }
  seed.media = seed.media.concat([
    darshan('somnath', 'Somnath Temple', 'सोमनाथ मंदिर', 'india', 'Prabhas Patan, Gujarat', 'https://somnath.org/somnath-live-darshan', 'opened'),
    darshan('omkareshwar', 'Omkareshwar Temple', 'ओंकारेश्वर मंदिर', 'india', 'Omkareshwar, Madhya Pradesh', 'https://shriomkareshwar.org/LiveDarshan.aspx', 'opened'),
    darshan('dwarkadhish', 'Dwarkadhish Temple', 'द्वारकाधीश मंदिर', 'india', 'Dwarka, Gujarat', 'https://www.dwarkadhish.org/', 'opened'),
    darshan('siddhivinayak', 'Shree Siddhivinayak Temple', 'श्री सिद्धिविनायक मंदिर', 'india', 'Mumbai', 'https://siddhivinayak.org/live-darshan/', 'opened'),
    darshan('salangpur', 'Shri Kashtabhanjan Hanuman, Salangpur', 'श्री कष्टभंजन हनुमान, सालंगपुर', 'india', 'Salangpur, Gujarat', 'https://www.salangpurhanumanji.org/', 'opened'),
    darshan('iskcon_vrindavan', 'ISKCON Vrindavan', 'इस्कॉन वृंदावन', 'india', 'Vrindavan', 'https://iskconvrindavan.com/live-darshan', 'opened'),
    darshan('iskcon_delhi', 'ISKCON Delhi', 'इस्कॉन दिल्ली', 'india', 'New Delhi', 'https://www.iskcondelhi.com/live-darshan/', 'opened'),
    darshan('mayapur', 'ISKCON Mayapur (Mayapur TV)', 'इस्कॉन मायापुर (मायापुर टीवी)', 'india', 'Mayapur, West Bengal', 'https://www.mayapur.tv/', 'opened'),
    darshan('kashi', 'Shri Kashi Vishwanath Temple', 'श्री काशी विश्वनाथ मंदिर', 'india', 'Varanasi', 'https://shrikashivishwanath.org/', 'search'),
    darshan('mahakal', 'Shri Mahakaleshwar Temple', 'श्री महाकालेश्वर मंदिर', 'india', 'Ujjain', 'https://www.shrimahakaleshwar.mp.gov.in/live-darshan', 'search'),
    darshan('tirumala', 'Tirumala Tirupati (SVBC channel)', 'तिरुमला तिरुपति (SVBC चैनल)', 'india', 'Tirumala', 'https://www.youtube.com/@svbcttd/streams', 'search'),
    darshan('vaishno', 'Shri Mata Vaishno Devi', 'श्री माता वैष्णो देवी', 'india', 'Katra', 'https://maavaishnodevi.org/live', 'search'),
    darshan('shirdi', 'Shri Sai Baba, Shirdi', 'श्री साईं बाबा, शिरडी', 'india', 'Shirdi', 'https://sai.org.in/', 'search'),
    darshan('ambaji', 'Shri Ambaji Temple', 'श्री अंबाजी मंदिर', 'india', 'Ambaji, Gujarat', 'https://ambajitemple.in/live-darshan', 'search'),
    darshan('bhaktivedanta', 'ISKCON Bhaktivedanta Manor (Manor TV)', 'इस्कॉन भक्तिवेदांत मैनर (मैनर टीवी)', 'abroad', 'Near Watford, United Kingdom', 'https://www.manor.media/', 'opened'),
    darshan('neasden', 'BAPS Mandir Neasden (evening Arti webcast)', 'BAPS मंदिर नीसडेन (संध्या आरती प्रसारण)', 'abroad', 'London, United Kingdom', 'https://londonmandir.baps.org/', 'opened'),
    darshan('ganesh_ny', 'Sri Maha Vallabha Ganapati Devasthanam', 'श्री महा वल्लभ गणपति देवस्थानम्', 'abroad', 'New York, USA', 'https://nyganeshtemple.org/tv', 'opened'),
    darshan('hsv', 'Shri Shiva Vishnu Temple (streams may be old)', 'श्री शिव विष्णु मंदिर (प्रसारण पुराना हो सकता है)', 'abroad', 'Melbourne, Australia', 'https://www.hsvshivavishnutemple.org.au/temple-video-streaming-2020-live/', 'opened'),
    darshan('ottawa', 'Hindu Temple of Ottawa-Carleton (online meeting link)', 'हिंदू टेम्पल ऑफ़ ओटावा-कार्लटन (ऑनलाइन बैठक लिंक)', 'abroad', 'Ottawa, Canada', 'https://hindutemple.ca/', 'opened'),
    darshan('toronto', 'Toronto Krishna Temple (as stated on its website)', 'टोरंटो कृष्ण मंदिर (वेबसाइट के कथन अनुसार)', 'abroad', 'Toronto, Canada', 'https://torontokrishna.com/?p=10235', 'opened')
  ]);

  seed.wiki.push({ id: 'live-and-festivals', title: T('Live darshan, live Pooja and festivals', 'लाइव दर्शन, लाइव पूजा और त्योहार'),
    summary: T('Where the links and dates come from.', 'लिंक और तारीख़ें कहाँ से आती हैं।'),
    body: [
      T('Live darshan links open the temple’s or organiser’s own page or video. ANUSHTHAN SETU does not run these streams, and timings can change.', 'लाइव दर्शन लिंक मंदिर या आयोजक के अपने पृष्ठ या वीडियो खोलते हैं। ये प्रसारण ANUSHTHAN SETU नहीं चलाता और समय बदल सकता है।'),
      T('A public live Pooja link is added by the admin. A private link for your own booked Pooja will be shared only with you once bookings and sign-in exist.', 'सार्वजनिक लाइव पूजा लिंक एडमिन जोड़ता है। आपकी बुक की गई पूजा का निजी लिंक बुकिंग और साइन-इन आने पर केवल आपको दिया जाएगा।'),
      T('Festival dates depend on the Panchang, the place and the tradition. Confirm with your local Panchang before planning.', 'त्योहार की तारीख़ पंचांग, स्थान और परंपरा पर निर्भर है। योजना से पहले अपने स्थानीय पंचांग से पुष्टि करें।')
    ], links: ['how-booking-works'], services: [], sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });

  /* ---------- Shodash Sanskaar: each bookable as a Pooja or Vidhan ----------
     The commonly cited list of sixteen, without Antyeshti (the last rites), which the owner removed.Grihya Sutra and regional traditions differ in the list, the order, the age
     and the procedure: an Acharya must approve every entry. No programme, Samagri list or fee is supplied. */
  seed.categories.push({ id: 'sanskar', group: 'pooja-paath', icon: 'kalash', name: T('Shodash Sanskaar', 'षोडश संस्कार'), note: T('Sanskaras of life', 'जीवन के संस्कार') });
  function sanskar(id, en, hi, den, dhi, modes) { return { id: id + '-sanskar', category: 'sanskar', name: T(en, hi), about: T(den, dhi), modes: modes || ['home', 'temple', 'other'] }; }
  seed.sanskars = [
    sanskar('garbhadhan', 'Garbhadhan Sanskaar', 'गर्भाधान संस्कार', 'Prayers before conception for a healthy family life.', 'स्वस्थ पारिवारिक जीवन हेतु गर्भधारण से पहले की प्रार्थना।'),
    sanskar('pumsavan', 'Pumsavan Sanskaar', 'पुंसवन संस्कार', 'Prayers during pregnancy for the well-being of mother and child. No rite decides or changes a child’s sex.', 'गर्भावस्था में माँ और शिशु के कल्याण की प्रार्थना। कोई भी विधान शिशु का लिंग तय या परिवर्तित नहीं करता।'),
    sanskar('simantonnayan', 'Simantonnayan Sanskaar', 'सीमन्तोन्नयन संस्कार', 'Blessing of the expectant mother in later pregnancy.', 'गर्भावस्था के बाद के महीनों में गर्भवती माँ का मंगल विधान।'),
    sanskar('jatakarma', 'Jatakarma Sanskaar', 'जातकर्म संस्कार', 'Rites of welcome after birth. The medical care of mother and baby comes first; give the newborn nothing by mouth without the doctor’s advice.', 'जन्म के बाद स्वागत विधान। माँ और शिशु की चिकित्सा देखभाल पहले; डॉक्टर की सलाह के बिना नवजात को मुँह से कुछ न दें।'),
    sanskar('namakaran', 'Namakaran Sanskaar', 'नामकरण संस्कार', 'Naming of the child.', 'शिशु का नाम रखने का संस्कार।'),
    sanskar('nishkraman', 'Nishkraman Sanskaar', 'निष्क्रमण संस्कार', 'The child’s first outing, when the child is well.', 'शिशु को पहली बार बाहर ले जाने का संस्कार, जब शिशु स्वस्थ हो।'),
    sanskar('annaprashan', 'Annaprashan Sanskaar', 'अन्नप्राशन संस्कार', 'The child’s first solid food. Follow the doctor’s advice on when to begin and what to give.', 'शिशु का पहला अन्न ग्रहण। कब और क्या दें, इसमें डॉक्टर की सलाह मानें।'),
    sanskar('chudakarma', 'Chudakarma (Mundan) Sanskaar', 'चूड़ाकर्म (मुंडन) संस्कार', 'The first tonsure. Use a clean, new blade and gentle, experienced hands.', 'पहला मुंडन। साफ़ नया ब्लेड और अनुभवी, कोमल हाथ रखें।'),
    sanskar('karnavedh', 'Karnavedh Sanskaar', 'कर्णवेध संस्कार', 'Ear piercing. It should be done by a trained person with sterile tools.', 'कान छेदन। यह प्रशिक्षित व्यक्ति द्वारा कीटाणुरहित साधनों से हो।'),
    sanskar('vidyarambh', 'Vidyarambh Sanskaar', 'विद्यारम्भ संस्कार', 'The beginning of learning.', 'शिक्षा आरंभ करने का संस्कार।'),
    sanskar('upanayan', 'Upanayan (Yagyopavit) Sanskaar', 'उपनयन (यज्ञोपवीत) संस्कार', 'Investiture with the sacred thread.', 'यज्ञोपवीत धारण का संस्कार।'),
    sanskar('vedarambh', 'Vedarambh Sanskaar', 'वेदारम्भ संस्कार', 'The beginning of Vedic study.', 'वेद अध्ययन आरंभ करने का संस्कार।'),
    sanskar('keshant', 'Keshant Sanskaar', 'केशान्त संस्कार', 'The first shaving in youth, during the period of study.', 'अध्ययन काल में युवावस्था का पहला क्षौर संस्कार।'),
    sanskar('samavartan', 'Samavartan Sanskaar', 'समावर्तन संस्कार', 'Completion of studies and return home.', 'अध्ययन पूर्ण कर घर लौटने का संस्कार।'),
    sanskar('vivah', 'Vivah Sanskaar', 'विवाह संस्कार', 'The marriage sanskaar. Only when both are of legal marriage age (in India, the bride at least 18 and the groom at least 21) and both consent. The rite does not replace legal registration of the marriage.', 'विवाह संस्कार। केवल जब दोनों विवाह की क़ानूनी आयु के हों (भारत में वधू कम से कम 18 और वर कम से कम 21 वर्ष) और दोनों सहमत हों। यह विधान विवाह के क़ानूनी पंजीकरण का स्थान नहीं लेता।')  ];
  seed.services = seed.services.concat(seed.sanskars);
  seed.sanskars.forEach(function (s) {
    seed.teams[s.id] = [{ role: 'main_priest', min: 1, max: 1, mandatory: true, perPerformer: false }];
    /* so the practice booking can be followed to the end; both people are invented */
    seed.professionals.forEach(function (p) {
      if (p.id === 'demo_priest_one' || p.id === 'demo_pandit_four') p.competencies.push({ service: s.id, role: 'main_priest', approvedBy: 'DEMO', validUntil: '', restricted: false });
    });
  });
  /* only the invented demo temple lists them: no real temple is said to offer a sanskaar */
  seed.temples.filter(function (x) { return x.id === 't1'; }).forEach(function (x) {
    seed.sanskars.filter(function (s) { return s.modes.indexOf('temple') >= 0; }).forEach(function (s) { x.sevas.push({ service: s.id, charge: 0, leadDays: 3 }); });
  });
  seed.wiki.push({ id: 'shodash-sanskar', title: T('Shodash Sanskaar: sanskaras of life', 'षोडश संस्कार: जीवन के संस्कार'),
    summary: T('The sanskaras of life, from before birth to adult life.', 'जन्म से पहले से वयस्क जीवन तक के संस्कार।'),
    body: [
      T('Sanskaras offered here: ' +seed.sanskars.map(function (s, i) { return (i + 1) + '. ' + s.name.en.replace(' Sanskaar', ''); }).join(', ') + '.', 'यहाँ उपलब्ध संस्कार: ' + seed.sanskars.map(function (s, i) { return (i + 1) + '. ' + s.name.hi.replace(' संस्कार', ''); }).join(', ') + '।'),
      T('The traditional list of sixteen also counts Antyeshti, the last rites. It is not offered here.', 'सोलह की परंपरागत सूची में अंत्येष्टि (अंतिम संस्कार) भी गिना जाता है। वह यहाँ उपलब्ध नहीं है।'),
      T('Texts and family traditions differ in which sanskaras are counted, their order, the suitable age and the Vidhan. Please follow your Acharya and your family tradition.', 'कौन से संस्कार गिने जाते हैं, उनका क्रम, उचित आयु और विधान ग्रंथों और कुल परंपराओं में अलग हैं। अपने आचार्य और कुल परंपरा का पालन करें।'),
      T('A sanskaar is a religious observance. It promises no result and never replaces medical care or legal requirements.', 'संस्कार धार्मिक अनुष्ठान है। यह किसी फल का वादा नहीं करता और चिकित्सा या क़ानूनी आवश्यकताओं का स्थान कभी नहीं लेता।')
    ], links: ['how-booking-works'], services: seed.sanskars.map(function (s) { return s.id; }), sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });

  /* ---------- Dasha Mahavidya: the ten forms, each bookable as a Pooja or Anushthan ----------
     PUBLIC DEVOTIONAL WORSHIP ONLY. No Tantric initiation (Diksha), no restricted mantra or practice, and
     no promised result. The themes are introductory devotional themes; traditions and lineages interpret
     them differently. No programme, Samagri list or fee is supplied. An Acharya must approve every entry. */
  seed.categories.push({ id: 'mahavidya', group: 'pooja-paath', icon: 'diya', name: T('Dasha Mahavidya', 'दश महाविद्या'), note: T('Worship of the ten forms of the Devi', 'देवी के दस रूपों की उपासना') });
  function mahavidya(id, en, hi, themeEn, themeHi) {
    return { id: id + '-mahavidya', category: 'mahavidya', name: T(en + ' Pooja and Anushthan', hi + ' पूजा और अनुष्ठान'),
      about: T('Public devotional worship of ' + en + '. Introductory theme: ' + themeEn + '. No result is promised, and it is not Diksha.', hi + ' की सार्वजनिक भक्ति-उपासना। परिचयात्मक भाव: ' + themeHi + '। किसी फल का वादा नहीं, और यह दीक्षा नहीं है।'), modes: ['online', 'home', 'temple', 'other'] };
  }
  seed.mahavidyas = [
    mahavidya('kali', 'Maa Kali', 'माँ काली', 'transformation, time and liberation', 'रूपांतरण, काल और मुक्ति'),
    mahavidya('tara', 'Maa Tara', 'माँ तारा', 'protection, wisdom and guidance', 'रक्षा, ज्ञान और मार्गदर्शन'),
    mahavidya('tripura-sundari', 'Maa Tripura Sundari (Shodashi)', 'माँ त्रिपुरसुन्दरी (षोडशी)', 'beauty, harmony and consciousness', 'सौंदर्य, सामंजस्य और चेतना'),
    mahavidya('bhuvaneshwari', 'Maa Bhuvaneshwari', 'माँ भुवनेश्वरी', 'universal manifestation and space', 'विश्व की अभिव्यक्ति और आकाश'),
    mahavidya('tripura-bhairavi', 'Maa Tripura Bhairavi', 'माँ त्रिपुर भैरवी', 'discipline, energy and austerity', 'अनुशासन, ऊर्जा और तप'),
    mahavidya('chhinnamasta', 'Maa Chhinnamasta', 'माँ छिन्नमस्ता', 'self-transformation and transcendence', 'आत्म-रूपांतरण और परात्परता'),
    mahavidya('dhumavati', 'Maa Dhumavati', 'माँ धूमावती', 'detachment and spiritual discernment', 'वैराग्य और आध्यात्मिक विवेक'),
    mahavidya('bagalamukhi', 'Maa Bagalamukhi', 'माँ बगलामुखी', 'restraint, protection and stillness', 'संयम, रक्षा और स्थिरता'),
    mahavidya('matangi', 'Maa Matangi', 'माँ मातंगी', 'speech, music and knowledge', 'वाणी, संगीत और विद्या'),
    mahavidya('kamala', 'Maa Kamala', 'माँ कमला', 'prosperity, abundance and auspiciousness', 'समृद्धि, पूर्णता और मंगल')
  ];
  seed.services = seed.services.concat(seed.mahavidyas);
  seed.mahavidyas.forEach(function (s) {
    seed.teams[s.id] = [{ role: 'main_priest', min: 1, max: 1, mandatory: true, perPerformer: false }];
    /* so the practice booking can be followed to the end; both people are invented */
    seed.professionals.forEach(function (p) {
      if (p.id === 'demo_priest_one' || p.id === 'demo_pandit_four') p.competencies.push({ service: s.id, role: 'main_priest', approvedBy: 'DEMO', validUntil: '', restricted: false });
    });
  });
  /* only the invented demo temple lists them: no real temple is said to offer these services */
  seed.temples.filter(function (x) { return x.id === 't1'; }).forEach(function (x) {
    seed.mahavidyas.forEach(function (s) { x.sevas.push({ service: s.id, charge: 0, leadDays: 3 }); });
  });
  seed.wiki.push({ id: 'dasha-mahavidya', title: T('Dasha Mahavidya: the ten forms', 'दश महाविद्या: दस रूप'),
    summary: T('The ten forms, and what a booking here does and does not include.', 'दस रूप, और यहाँ की बुकिंग में क्या शामिल है और क्या नहीं।'),
    body: [
      T('The ten Mahavidyas: ' + seed.mahavidyas.map(function (s, i) { return (i + 1) + '. ' + s.name.en.replace(' Pooja and Anushthan', ''); }).join(', ') + '.', 'दस महाविद्याएँ: ' + seed.mahavidyas.map(function (s, i) { return (i + 1) + '. ' + s.name.hi.replace(' पूजा और अनुष्ठान', ''); }).join(', ') + '।'),
      T('Darshan at a temple, a devotional Pooja, an Acharya-led Anushthan, mantra initiation (Diksha) and specialised Tantric Sadhana are different things. A booking here is for public devotional worship only. It is not Diksha and gives no authority to practise.', 'मंदिर दर्शन, भक्ति पूजा, आचार्य के नेतृत्व में अनुष्ठान, मंत्र दीक्षा और विशेष तांत्रिक साधना अलग-अलग हैं। यहाँ की बुकिंग केवल सार्वजनिक भक्ति-उपासना के लिए है। यह दीक्षा नहीं है और किसी साधना का अधिकार नहीं देती।'),
      T('Initiation-based practice belongs with a qualified Guru of an authentic lineage. Restricted mantras and procedures are not published here.', 'दीक्षा पर आधारित साधना प्रामाणिक परंपरा के योग्य गुरु के पास होती है। प्रतिबंधित मंत्र और विधियाँ यहाँ प्रकाशित नहीं की जातीं।'),
      T('The themes shown are introductory devotional themes. Lineages interpret them differently. No spiritual, material or other result is promised.', 'दिखाए गए भाव परिचयात्मक भक्ति-भाव हैं। परंपराएँ इनकी अलग व्याख्या करती हैं। किसी आध्यात्मिक, भौतिक या अन्य फल का वादा नहीं है।')
    ], links: ['how-booking-works'], services: seed.mahavidyas.map(function (s) { return s.id; }), sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });
})();

;
/* ===== vidhi-data.js ===== */
/* DRAFT Pujan Vidhi for the sanskaars (blueprint stage 1). Antyeshti was removed at the owner's request.
   Source: the activity tables in the blueprint the owner supplied on 2026-11-29. They are a baseline
   outline, NOT verified against any scripture and NOT approved by an Acharya. No mantra text, duration
   or quantity is given. Grihya Sutra, regional and family traditions differ.
   Change made to the supplied tables: safety notes are added.
   A step marked [1] depends on tradition or is optional, as the supplied table says. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }

  /* activities that recur, as [English, Hindi] */
  var N = {
    sankalpa: ['Sankalpa', 'संकल्प'], ganesh: ['Ganesh Pujan', 'गणेश पूजन'], punyaha: ['Punyahavachan', 'पुण्याहवाचन'], kuldevta: ['Kuldevta Pujan', 'कुलदेवता पूजन'], ishta: ['Ishta Devata Pujan', 'इष्ट देवता पूजन'],
    graha: ['Graha Shanti', 'ग्रह शांति'], havan: ['Havan', 'हवन'], purnahuti: ['Purnahuti', 'पूर्णाहुति'], ashirwad: ['Ashirwad', 'आशीर्वाद'], kalash: ['Kalash Sthapana', 'कलश स्थापना'], matrika: ['Matrika Pujan', 'मातृका पूजन'],
    path: ['Mantra Path', 'मंत्र पाठ'], ayushya: ['Ayushya Mantra', 'आयुष्य मंत्र'], guru: ['Guru Pujan', 'गुरु पूजन'], saraswati: ['Saraswati Pujan', 'सरस्वती पूजन'], veda: ['Veda Pujan', 'वेद पूजन'], dakshina: ['Guru Dakshina', 'गुरु दक्षिणा'], snana: ['Snana', 'स्नान']
  };
  /* materials, English to Hindi */
  var M = {
    'Jal, Akshat': 'जल, अक्षत', 'Durva, Modak': 'दूर्वा, मोदक', 'Jal, Kalash': 'जल, कलश', 'Flowers, Deep': 'पुष्प, दीप', 'Pushpa, Naivedya': 'पुष्प, नैवेद्य', 'Graha Samagri': 'ग्रह सामग्री', 'Akshat, Pushpa': 'अक्षत, पुष्प',
    'Havan Samagri': 'हवन सामग्री', 'Prasad': 'प्रसाद', 'Durva': 'दूर्वा', 'Kalash, Mango leaves': 'कलश, आम के पत्ते', 'Flowers': 'पुष्प', 'Naivedya': 'नैवेद्य', 'Pushpa': 'पुष्प', 'Pustak': 'पुस्तक', 'Ghee, Samagri': 'घी, सामग्री',
    'Kalash': 'कलश', 'Kumkum, Flowers': 'कुमकुम, पुष्प', 'Comb, Flowers': 'कंघी, पुष्प', 'Sweets': 'मिठाई', 'Jal': 'जल', 'Akshat': 'अक्षत', 'Deep': 'दीप', 'Mantra text': 'मंत्र पाठ्य', 'Panchang': 'पंचांग', 'Name list': 'नाम सूची',
    'Red flowers': 'लाल पुष्प', 'White flowers': 'सफ़ेद पुष्प', 'Clean cloth': 'स्वच्छ वस्त्र', 'Rice, Flowers': 'चावल, पुष्प', 'Rice': 'चावल', 'Age-appropriate food': 'आयु के अनुसार भोजन', 'Clean tools': 'स्वच्छ औज़ार', 'Clean water': 'स्वच्छ जल', 'Chandan': 'चंदन',
    'Sterile equipment': 'कीटाणुरहित उपकरण', 'Medical supplies': 'चिकित्सा सामग्री', 'Books': 'पुस्तकें', 'Pen': 'लेखनी', 'Rice, Slate': 'चावल, स्लेट', 'Yajnopavita': 'यज्ञोपवीत', 'Mekhala': 'मेखला', 'Danda': 'दंड', 'Bhiksha Patra': 'भिक्षा पात्र',
    'Veda Granth': 'वेद ग्रंथ', 'Dakshina': 'दक्षिणा', 'Water': 'जल', 'New clothes': 'नए वस्त्र', 'Tilak': 'तिलक', 'Garlands': 'वरमाला', 'Laja': 'लाजा (खील)', 'Sindoor': 'सिंदूर', 'Mangalsutra': 'मंगलसूत्र',
    'Bamboo, Cloth': 'बाँस, वस्त्र', 'Prescribed materials': 'विधि अनुसार सामग्री'
  };
  function S(name, en, hi, material, conditional) {
    var n = typeof name === 'string' ? N[name] : name;
    return { name: T(n[0], n[1]), text: T(en, hi), samagri: T(material, M[material] || ''), conditional: !!conditional };
  }
  function V(id, steps, noteEn, noteHi) { return { id: id + '-sanskar', status: 'draft', steps: steps, note: noteEn ? T(noteEn, noteHi) : null }; }

  /* life stages, as grouped in the blueprint */
  AS.vidhiStages = [
    { id: 'prebirth', services: ['garbhadhan', 'pumsavan', 'simantonnayan'] },
    { id: 'childhood', services: ['jatakarma', 'namakaran', 'nishkraman', 'annaprashan', 'chudakarma', 'karnavedh'] },
    { id: 'education', services: ['vidyarambh', 'upanayan', 'vedarambh', 'keshant'] },
    { id: 'adult', services: ['samavartan', 'vivah'] }
  ].map(function (g) { g.services = g.services.map(function (x) { return x + '-sanskar'; }); return g; });

  AS.vidhis = [
    V('garbhadhan', [
      S('sankalpa', 'The couple takes the ritual resolve.', 'दंपति अनुष्ठान का संकल्प लेते हैं।', 'Jal, Akshat'),
      S('ganesh', 'Invocation of Shri Ganesh.', 'श्री गणेश का आवाहन।', 'Durva, Modak'),
      S('punyaha', 'Traditional purification and auspicious invocation.', 'परंपरागत शुद्धि और मंगल आवाहन।', 'Jal, Kalash'),
      S('kuldevta', 'Worship of the family deity.', 'कुलदेवता की पूजा।', 'Flowers, Deep'),
      S('ishta', 'Prayer to the chosen deity.', 'इष्ट देवता से प्रार्थना।', 'Pushpa, Naivedya'),
      S('graha', 'Optional planetary peace ritual.', 'वैकल्पिक ग्रह शांति विधान।', 'Graha Samagri', 1),
      S(['Dampati Sankalpa', 'दंपति संकल्प'], 'Joint prayer for responsible parenthood.', 'ज़िम्मेदार माता-पिता बनने की संयुक्त प्रार्थना।', 'Akshat, Pushpa'),
      S('havan', 'Mantra-based offerings according to the tradition.', 'परंपरा के अनुसार मंत्रों सहित आहुति।', 'Havan Samagri'),
      S('purnahuti', 'Completion of the fire offering.', 'हवन की पूर्णाहुति।', 'Havan Samagri'),
      S('ashirwad', 'Blessings and concluding prayer.', 'आशीर्वाद और समापन प्रार्थना।', 'Prasad')
    ]),
    V('pumsavan', [
      S('sankalpa', 'Prayer for the well-being of mother and child.', 'माँ और शिशु के कल्याण की प्रार्थना।', 'Jal, Akshat'),
      S('ganesh', 'Prayer for the removal of obstacles.', 'विघ्न निवारण की प्रार्थना।', 'Durva, Modak'),
      S('kalash', 'The sacred Kalash is established.', 'पवित्र कलश की स्थापना।', 'Kalash, Mango leaves'),
      S('matrika', 'Invocation of the divine mothers, where prescribed.', 'जहाँ विधान हो, मातृ शक्तियों का आवाहन।', 'Flowers', 1),
      S('kuldevta', 'Worship of the family deity.', 'कुलदेवता की पूजा।', 'Naivedya'),
      S('ishta', 'Blessings for a healthy pregnancy.', 'स्वस्थ गर्भावस्था हेतु आशीर्वाद की प्रार्थना।', 'Pushpa'),
      S('path', 'Vedic prayers approved by the tradition.', 'परंपरा द्वारा मान्य वैदिक प्रार्थनाएँ।', 'Pustak'),
      S('havan', 'Prescribed Havan, optional.', 'विधान अनुसार हवन, वैकल्पिक।', 'Havan Samagri', 1),
      S('purnahuti', 'Completion of the offerings.', 'आहुतियों की पूर्णता।', 'Ghee, Samagri'),
      S('ashirwad', 'Blessings for mother and child.', 'माँ और शिशु के लिए आशीर्वाद।', 'Prasad')
    ], 'The old association of this rite with a wish for a male child is not an aim of this service. No sex determination or sex selection is offered or supported.', 'पुत्र की इच्छा से इस संस्कार का पुराना संबंध इस सेवा का उद्देश्य नहीं है। लिंग जाँच या लिंग चयन की कोई सेवा या सहायता नहीं दी जाती।'),
    V('simantonnayan', [
      S('sankalpa', 'Resolve for mother and child.', 'माँ और शिशु के लिए संकल्प।', 'Jal, Akshat'),
      S('ganesh', 'Invocation of Ganesh.', 'गणेश का आवाहन।', 'Durva'),
      S('kalash', 'Sacred water is installed.', 'पवित्र जल कलश की स्थापना।', 'Kalash'),
      S('matrika', 'Invocation of the divine mother energies.', 'दिव्य मातृ शक्तियों का आवाहन।', 'Flowers'),
      S(['Gauri Pujan', 'गौरी पूजन'], 'Worship of Maa Gauri.', 'माँ गौरी की पूजा।', 'Kumkum, Flowers'),
      S('kuldevta', 'Worship of the family deity.', 'कुलदेवता की पूजा।', 'Naivedya'),
      S('path', 'Prayers for blessing and protection.', 'आशीर्वाद और रक्षा की प्रार्थनाएँ।', 'Pustak'),
      S(['Simanta Kriya', 'सीमंत क्रिया'], 'Symbolic parting of the hair, where prescribed.', 'जहाँ विधान हो, प्रतीकात्मक माँग भरने (केश विभाजन) की क्रिया।', 'Comb, Flowers', 1),
      S('havan', 'Optional Vedic fire ritual.', 'वैकल्पिक वैदिक अग्नि अनुष्ठान।', 'Havan Samagri', 1),
      S('ashirwad', 'Family blessings and Prasad.', 'परिवार का आशीर्वाद और प्रसाद।', 'Sweets')
    ]),
    V('jatakarma', [
      S(['Shuddhi', 'शुद्धि'], 'The ritual space is prepared.', 'अनुष्ठान स्थल की तैयारी।', 'Jal'),
      S('sankalpa', 'Birth details and the family’s intention.', 'जन्म विवरण और परिवार का भाव।', 'Akshat'),
      S(['Ganesh Smaran', 'गणेश स्मरण'], 'Prayer to Ganesh.', 'गणेश से प्रार्थना।', 'Flowers'),
      S(['Kuldevta Smaran', 'कुलदेवता स्मरण'], 'Invocation of the family deity.', 'कुलदेवता का आवाहन।', 'Deep'),
      S(['Jatakarma Mantra', 'जातकर्म मंत्र'], 'Recitation of the prescribed birth mantras.', 'निर्धारित जन्म मंत्रों का पाठ।', 'Mantra text'),
      S(['Medha Prayer', 'मेधा प्रार्थना'], 'Prayer for intelligence and well-being.', 'बुद्धि और कल्याण की प्रार्थना।', 'Pushpa'),
      S(['Ayushya Prayer', 'आयुष्य प्रार्थना'], 'Blessing for a long and healthy life.', 'दीर्घ और स्वस्थ जीवन का आशीर्वाद।', 'Akshat'),
      S('havan', 'If prescribed and safely arranged.', 'यदि विधान हो और सुरक्षित व्यवस्था हो।', 'Havan Samagri', 1),
      S('ashirwad', 'Blessings for the newborn and parents.', 'नवजात और माता-पिता के लिए आशीर्वाद।', 'Prasad')
    ], 'Safety: nothing, including honey, ghee, water or herbs, is to be put in a newborn’s mouth as part of this outline. Any symbolic act involving the baby needs review for newborn safety and never overrides medical advice.', 'सुरक्षा: इस रूपरेखा के अंतर्गत नवजात के मुँह में शहद, घी, जल या जड़ी-बूटी सहित कुछ भी न डालें। शिशु से जुड़ी कोई प्रतीकात्मक क्रिया नवजात सुरक्षा की जाँच के बाद ही हो और चिकित्सा सलाह से ऊपर कभी नहीं।'),
    V('namakaran', [
      S('sankalpa', 'Birth and family details are stated.', 'जन्म और परिवार का विवरण कहा जाता है।', 'Jal'),
      S('ganesh', 'Worship of Ganesh.', 'गणेश पूजा।', 'Durva'),
      S('kalash', 'The Kalash is installed.', 'कलश की स्थापना।', 'Kalash'),
      S(['Navagraha Pujan', 'नवग्रह पूजन'], 'Invocation of the Grahas, if prescribed.', 'यदि विधान हो, ग्रहों का आवाहन।', 'Graha Samagri', 1),
      S('kuldevta', 'Worship of the family deity.', 'कुलदेवता की पूजा।', 'Flowers'),
      S(['Nakshatra Consideration', 'नक्षत्र विचार'], 'The naming syllable is found according to the chosen tradition.', 'चुनी हुई परंपरा के अनुसार नामाक्षर निश्चित किया जाता है।', 'Panchang'),
      S(['Name Selection', 'नाम चयन'], 'The formal and family names are chosen.', 'औपचारिक और घर का नाम चुना जाता है।', 'Name list'),
      S(['Namakarana', 'नामकरण'], 'The name is announced or symbolically whispered, as prescribed.', 'विधान के अनुसार नाम घोषित किया या प्रतीक रूप से कान में कहा जाता है।', 'Pushpa'),
      S('ayushya', 'Prayer for health and long life.', 'स्वास्थ्य और दीर्घायु की प्रार्थना।', 'Mantra text'),
      S('ashirwad', 'Blessings from the elders.', 'बड़ों का आशीर्वाद।', 'Prasad')
    ]),
    V('nishkraman', [
      S('sankalpa', 'Resolve for the first-outing ceremony.', 'पहली बार बाहर ले जाने के विधान का संकल्प।', 'Jal'),
      S('ganesh', 'Worship of Ganesh.', 'गणेश पूजा।', 'Durva'),
      S(['Surya Pujan', 'सूर्य पूजन'], 'Prayer to Surya.', 'सूर्य से प्रार्थना।', 'Red flowers'),
      S(['Chandra Smaran', 'चंद्र स्मरण'], 'Prayer to Chandra, where prescribed.', 'जहाँ विधान हो, चंद्र से प्रार्थना।', 'White flowers', 1),
      S(['Disha Vandana', 'दिशा वंदना'], 'Prayer to the directions.', 'दिशाओं की वंदना।', 'Akshat'),
      S(['Devata Smaran', 'देवता स्मरण'], 'Invocation of the family deity.', 'कुलदेवता का आवाहन।', 'Deep'),
      S(['First Outing', 'प्रथम निष्क्रमण'], 'The child is symbolically introduced to the outside world.', 'शिशु का बाहरी संसार से प्रतीकात्मक परिचय।', 'Clean cloth'),
      S('ashirwad', 'Blessings for the child.', 'शिशु के लिए आशीर्वाद।', 'Prasad')
    ], 'Take the child out only when well, and protect the child from heat, cold, direct strong sun and crowds. Follow the doctor’s advice.', 'शिशु स्वस्थ हो तभी बाहर ले जाएँ और गर्मी, ठंड, तेज़ धूप और भीड़ से बचाएँ। डॉक्टर की सलाह मानें।'),
    V('annaprashan', [
      S('sankalpa', 'Resolve for the first-food ceremony.', 'अन्नप्राशन का संकल्प।', 'Jal'),
      S('ganesh', 'Worship of Ganesh.', 'गणेश पूजा।', 'Durva'),
      S(['Annapurna Pujan', 'अन्नपूर्णा पूजन'], 'Worship of Maa Annapurna.', 'माँ अन्नपूर्णा की पूजा।', 'Rice, Flowers'),
      S('kuldevta', 'Invocation of the family deity.', 'कुलदेवता का आवाहन।', 'Naivedya'),
      S(['Anna Pujan', 'अन्न पूजन'], 'Symbolic worship of food.', 'अन्न की प्रतीकात्मक पूजा।', 'Rice'),
      S('path', 'Prayers of gratitude for food and for well-being.', 'अन्न के प्रति कृतज्ञता और कल्याण की प्रार्थनाएँ।', 'Mantra text'),
      S(['First Feeding', 'प्रथम अन्न ग्रहण'], 'The first suitable solid food, under parental and medical guidance.', 'माता-पिता और चिकित्सक के मार्गदर्शन में पहला उचित ठोस आहार।', 'Age-appropriate food'),
      S(['Family Blessings', 'पारिवारिक आशीर्वाद'], 'Blessings for nourishment and health.', 'पोषण और स्वास्थ्य का आशीर्वाद।', 'Prasad'),
      S('purnahuti', 'Optional concluding Havan.', 'वैकल्पिक समापन हवन।', 'Havan Samagri', 1)
    ], 'Ask the child’s doctor when to begin solid food and what is safe. Watch for allergy and choking.', 'ठोस आहार कब शुरू करें और क्या सुरक्षित है, शिशु के डॉक्टर से पूछें। एलर्जी और गले में अटकने से सावधान रहें।'),
    V('chudakarma', [
      S('sankalpa', 'Resolve for the Mundan ceremony.', 'मुंडन संस्कार का संकल्प।', 'Jal'),
      S('ganesh', 'Invocation of Ganesh.', 'गणेश का आवाहन।', 'Durva'),
      S('kuldevta', 'Worship of the family deity.', 'कुलदेवता की पूजा।', 'Flowers'),
      S('matrika', 'Where prescribed.', 'जहाँ विधान हो।', 'Flowers', 1),
      S('ayushya', 'Prayer for the child’s health.', 'शिशु के स्वास्थ्य की प्रार्थना।', 'Mantra text'),
      S(['Chudakarma Vidhi', 'चूड़ाकर्म विधि'], 'Ceremonial haircut by a qualified person.', 'योग्य व्यक्ति द्वारा विधिवत केश कर्तन।', 'Clean tools'),
      S('snana', 'Cleansing after the haircut.', 'केश कर्तन के बाद स्नान।', 'Clean water'),
      S(['Tilak', 'तिलक'], 'Auspicious mark.', 'मंगल तिलक।', 'Chandan'),
      S('havan', 'Optional prescribed Havan.', 'वैकल्पिक विधान हवन।', 'Havan Samagri', 1),
      S('ashirwad', 'Blessings and Prasad.', 'आशीर्वाद और प्रसाद।', 'Prasad')
    ], 'Use a new or sterilised blade and a skilled, hygienic barber. Do not apply anything to cut or broken skin without medical advice.', 'नया या कीटाणुरहित ब्लेड और कुशल, स्वच्छ नाई रखें। कटी या घायल त्वचा पर डॉक्टर की सलाह बिना कुछ न लगाएँ।'),
    V('karnavedh', [
      S('sankalpa', 'Resolve for the ear-piercing ceremony.', 'कर्णवेध का संकल्प।', 'Jal'),
      S('ganesh', 'Invocation of Ganesh.', 'गणेश का आवाहन।', 'Durva'),
      S('kuldevta', 'Worship of the family deity.', 'कुलदेवता की पूजा।', 'Flowers'),
      S('ayushya', 'Blessing for the child.', 'शिशु के लिए आशीर्वाद।', 'Mantra text'),
      S(['Karnavedha Sankalpa', 'कर्णवेध संकल्प'], 'Formal declaration of the rite.', 'विधान की औपचारिक घोषणा।', 'Akshat'),
      S(['Ear Piercing', 'कर्ण छेदन'], 'Done by a trained, hygienic professional.', 'प्रशिक्षित, स्वच्छता रखने वाले व्यक्ति द्वारा।', 'Sterile equipment'),
      S(['Aftercare', 'बाद की देखभाल'], 'Suitable wound-care instructions.', 'घाव की देखभाल के उचित निर्देश।', 'Medical supplies'),
      S('ashirwad', 'Blessings and Prasad.', 'आशीर्वाद और प्रसाद।', 'Prasad')
    ], 'Piercing is a skin wound. See a doctor for swelling, pus, fever or bleeding that does not stop.', 'छेदन त्वचा का घाव है। सूजन, मवाद, बुख़ार या न रुकने वाले रक्तस्राव पर डॉक्टर को दिखाएँ।'),
    V('vidyarambh', [
      S('sankalpa', 'Resolve at the beginning of education.', 'विद्या आरंभ का संकल्प।', 'Jal'),
      S('ganesh', 'Worship of Ganesh.', 'गणेश पूजा।', 'Durva'),
      S('saraswati', 'Worship of Maa Saraswati.', 'माँ सरस्वती की पूजा।', 'White flowers'),
      S(['Pustak Pujan', 'पुस्तक पूजन'], 'Worship of books and learning material.', 'पुस्तकों और अध्ययन सामग्री की पूजा।', 'Books'),
      S(['Lekhani Pujan', 'लेखनी पूजन'], 'Worship of the writing instrument.', 'लेखनी की पूजा।', 'Pen'),
      S(['Guru Vandana', 'गुरु वंदना'], 'Respect to the teacher.', 'गुरु का सम्मान।', 'Flowers'),
      S(['Aksharabhyasa', 'अक्षराभ्यास'], 'The child writes the first letters.', 'बालक पहले अक्षर लिखता है।', 'Rice, Slate'),
      S('path', 'Prayer for knowledge.', 'ज्ञान की प्रार्थना।', 'Mantra text'),
      S('ashirwad', 'Blessings for learning.', 'विद्या के लिए आशीर्वाद।', 'Prasad')
    ]),
    V('upanayan', [
      S('sankalpa', 'Resolve for the initiation ceremony.', 'उपनयन का संकल्प।', 'Jal'),
      S('ganesh', 'Worship of Ganesh.', 'गणेश पूजा।', 'Durva'),
      S('punyaha', 'Ritual purification.', 'विधिवत शुद्धि।', 'Kalash'),
      S('matrika', 'Where prescribed.', 'जहाँ विधान हो।', 'Flowers', 1),
      S(['Devata Pujan', 'देवता पूजन'], 'Invocation of the deities.', 'देवताओं का आवाहन।', 'Naivedya'),
      S(['Acharya Invocation', 'आचार्य वरण'], 'Invocation of and respect for the Guru.', 'गुरु का आवाहन और सम्मान।', 'Pushpa'),
      S(['Yajnopavita Dharana', 'यज्ञोपवीत धारण'], 'The sacred thread ceremony.', 'यज्ञोपवीत धारण का विधान।', 'Yajnopavita'),
      S(['Mekhala Dharana', 'मेखला धारण'], 'The traditional girdle, where prescribed.', 'जहाँ विधान हो, मेखला धारण।', 'Mekhala', 1),
      S(['Danda Dharana', 'दंड धारण'], 'The traditional staff, where prescribed.', 'जहाँ विधान हो, दंड धारण।', 'Danda', 1),
      S(['Brahmacharya Sankalpa', 'ब्रह्मचर्य संकल्प'], 'Commitment to discipline and learning.', 'अनुशासन और अध्ययन का संकल्प।', 'Akshat'),
      S(['Gayatri Upadesha', 'गायत्री उपदेश'], 'Initiation according to the chosen tradition.', 'चुनी हुई परंपरा के अनुसार दीक्षा।', 'Mantra text'),
      S(['Bhikshacharana', 'भिक्षाचरण'], 'Symbolic asking of alms, where prescribed.', 'जहाँ विधान हो, प्रतीकात्मक भिक्षा।', 'Bhiksha Patra', 1),
      S('havan', 'Prescribed Vedic offerings.', 'निर्धारित वैदिक आहुतियाँ।', 'Havan Samagri'),
      S('ashirwad', 'Blessings of the Acharya and family.', 'आचार्य और परिवार का आशीर्वाद।', 'Prasad')
    ], 'Who may receive it, the procedure, the inclusion of girls and women and the mantras differ by lineage and family tradition.', 'कौन ग्रहण कर सकता है, विधि, बालिकाओं और महिलाओं का सम्मिलित होना और मंत्र, कुल और परंपरा के अनुसार अलग हैं।'),
    V('vedarambh', [
      S('sankalpa', 'Resolve at the beginning of Vedic learning.', 'वेद अध्ययन आरंभ का संकल्प।', 'Jal'),
      S('ganesh', 'Invocation of Ganesh.', 'गणेश का आवाहन।', 'Durva'),
      S('saraswati', 'Worship of the goddess of knowledge.', 'विद्या की देवी की पूजा।', 'Flowers'),
      S('guru', 'Worship of and respect for the Guru.', 'गुरु की पूजा और सम्मान।', 'Pushpa'),
      S('veda', 'Reverence to the Vedic texts.', 'वेद ग्रंथों का आदर।', 'Veda Granth'),
      S(['Swasti Path', 'स्वस्ति पाठ'], 'Auspicious Vedic recitation.', 'मंगल वैदिक पाठ।', 'Mantra text'),
      S(['Veda Adhyayan', 'वेद अध्ययन'], 'Vedic recitation begins.', 'वेद पाठ का आरंभ।', 'Veda Granth'),
      S('havan', 'Where prescribed.', 'जहाँ विधान हो।', 'Havan Samagri', 1),
      S('dakshina', 'Offering to the teacher.', 'गुरु को अर्पण।', 'Dakshina'),
      S('ashirwad', 'Blessings for study.', 'अध्ययन के लिए आशीर्वाद।', 'Prasad')
    ]),
    V('keshant', [
      S('sankalpa', 'Resolve for this traditional rite of youth.', 'युवावस्था के इस परंपरागत विधान का संकल्प।', 'Jal'),
      S('ganesh', 'Worship of Ganesh.', 'गणेश पूजा।', 'Durva'),
      S('guru', 'Invocation of the teacher.', 'गुरु का आवाहन।', 'Flowers'),
      S('kuldevta', 'Worship of the family deity.', 'कुलदेवता की पूजा।', 'Naivedya'),
      S('ayushya', 'Prayer for health and maturity.', 'स्वास्थ्य और परिपक्वता की प्रार्थना।', 'Mantra text'),
      S(['Keshanta Kriya', 'केशांत क्रिया'], 'Ceremonial grooming according to the tradition.', 'परंपरा के अनुसार विधिवत क्षौर।', 'Clean tools'),
      S('snana', 'Ritual bath.', 'विधिवत स्नान।', 'Water'),
      S('havan', 'Optional prescribed Havan.', 'वैकल्पिक विधान हवन।', 'Havan Samagri', 1),
      S(['Dakshina', 'दक्षिणा'], 'Offering to the Acharya.', 'आचार्य को अर्पण।', 'Dakshina'),
      S('ashirwad', 'Blessings.', 'आशीर्वाद।', 'Prasad')
    ]),
    V('samavartan', [
      S('sankalpa', 'Resolve at the completion of studentship.', 'अध्ययन पूर्णता का संकल्प।', 'Jal'),
      S('ganesh', 'Worship of Ganesh.', 'गणेश पूजा।', 'Durva'),
      S('guru', 'Respect to the Guru.', 'गुरु का सम्मान।', 'Flowers'),
      S('veda', 'Reverence to knowledge.', 'ज्ञान का आदर।', 'Veda Granth'),
      S('snana', 'Ceremonial bath.', 'विधिवत समावर्तन स्नान।', 'Clean water'),
      S(['Vastra Dharana', 'वस्त्र धारण'], 'Traditional dress.', 'परंपरागत वस्त्र।', 'New clothes'),
      S('dakshina', 'Offering to the Acharya.', 'आचार्य को अर्पण।', 'Dakshina'),
      S(['Ashirvachan', 'आशीर्वचन'], 'The teacher’s final instruction and blessing.', 'गुरु का अंतिम उपदेश और आशीर्वचन।', 'Mantra text'),
      S('havan', 'Where prescribed.', 'जहाँ विधान हो।', 'Havan Samagri', 1),
      S(['Samavartana', 'समावर्तन'], 'Formal completion of studentship.', 'विद्यार्थी जीवन का औपचारिक समापन।', 'Prasad')
    ]),
    V('vivah', [
      S('ganesh', 'Invocation of Ganesh.', 'गणेश का आवाहन।', 'Durva'),
      S('punyaha', 'Ritual purification.', 'विधिवत शुद्धि।', 'Kalash'),
      S(['Mandap Pujan', 'मंडप पूजन'], 'Worship of the wedding Mandap.', 'विवाह मंडप की पूजा।', 'Flowers'),
      S(['Var Pujan', 'वर पूजन'], 'Ceremonial welcome of the groom.', 'वर का विधिवत स्वागत।', 'Tilak'),
      S(['Kanya Aagaman', 'कन्या आगमन'], 'Ceremonial arrival of the bride.', 'वधू का विधिवत आगमन।', 'Flowers'),
      S(['Varmala', 'वरमाला'], 'Exchange of garlands.', 'वरमाला का आदान-प्रदान।', 'Garlands'),
      S(['Kanyadaan', 'कन्यादान'], 'The traditional giving of the bride, where followed.', 'जहाँ प्रचलित हो, परंपरागत कन्यादान।', 'Jal, Akshat', 1),
      S(['Vivaha Sankalpa', 'विवाह संकल्प'], 'Declaration of the marriage rite.', 'विवाह विधान का संकल्प।', 'Jal'),
      S(['Panigrahan', 'पाणिग्रहण'], 'Joining of hands.', 'हाथ ग्रहण करने का विधान।', 'Pushpa'),
      S(['Agni Sthapana', 'अग्नि स्थापना'], 'The sacred fire is established.', 'पवित्र अग्नि की स्थापना।', 'Havan Samagri'),
      S(['Laja Homa', 'लाजा होम'], 'Offering of puffed rice.', 'खील की आहुति।', 'Laja'),
      S(['Mangal Phera', 'मंगल फेरे'], 'Walking round the sacred fire according to the tradition.', 'परंपरा के अनुसार अग्नि की परिक्रमा।', 'Havan Samagri'),
      S(['Saptapadi', 'सप्तपदी'], 'Seven steps and vows.', 'सात पग और वचन।', 'Rice, Flowers'),
      S(['Sindoor Daan', 'सिंदूर दान'], 'Applying vermilion, where customary.', 'जहाँ प्रथा हो, सिंदूर दान।', 'Sindoor', 1),
      S(['Mangalsutra', 'मंगलसूत्र'], 'The marriage symbol, where customary.', 'जहाँ प्रथा हो, मंगलसूत्र।', 'Mangalsutra', 1),
      S('ashirwad', 'Blessings from the elders.', 'बड़ों का आशीर्वाद।', 'Akshat'),
      S(['Vidaai', 'विदाई'], 'Ceremonial farewell.', 'विधिवत विदाई।', 'Flowers')
    ], 'Only for adults of legal marriage age who both consent (in India, the bride at least 18 and the groom at least 21). The order and meaning of the Pheras, Saptapadi and other rites differ by region. The rite does not replace legal registration and other legal requirements.', 'केवल विवाह की क़ानूनी आयु के और दोनों की सहमति वाले वयस्कों के लिए (भारत में वधू कम से कम 18 और वर कम से कम 21 वर्ष)। फेरे, सप्तपदी और अन्य विधानों का क्रम और अर्थ क्षेत्र अनुसार अलग है। यह विधान क़ानूनी पंजीकरण और अन्य क़ानूनी आवश्यकताओं का स्थान नहीं लेता।')
  ];
  AS.vidhiFor = function (serviceId) { return AS.vidhis.filter(function (v) { return v.id === serviceId; })[0] || null; };
})();

;
/* ===== special-data.js ===== */
/* Special Anushthan: the fifteen main categories and Ganapati Seva as the sixteenth, each bookable on the same path as any Anushthan.
   The rituals offered under each one are a choice list the admin can change.
   Source: section 3 of the blueprint supplied on 2026-11-29. NOT verified or approved by an Acharya.
   No mantra, programme, Samagri list, fee or temple tie-up is supplied, and no result is promised. */
(function () {
  'use strict';
  var AS = window.AS, seed = AS.seed;
  function T(en, hi) { return { en: en, hi: hi }; }

  seed.categories.push({ id: 'special', group: 'jaap-anushthan', icon: 'kalash', name: T('Special Anushthan', 'विशेष अनुष्ठान'), note: T('Deity-wise Path, Jaap, Havan and Shanti rituals', 'देवता अनुसार पाठ, जाप, हवन और शांति अनुष्ठान') });

  /* [id, name, name in Hindi, kinds of ritual, rituals as 'English|Hindi', caution, caution in Hindi] */
  var DATA = [
    ['durga', 'Durga Saptashati and Chandi Anushthan', 'दुर्गा सप्तशती और चंडी अनुष्ठान', ['paath', 'havan', 'combined', 'custom'],
      ['Complete Saptashati Path|संपूर्ण सप्तशती पाठ', 'Sampurna Chandi Path|संपूर्ण चंडी पाठ', 'Navchandi Yagya|नवचंडी यज्ञ', 'Shatchandi Anushthan|शतचंडी अनुष्ठान', 'Sahasra Chandi|सहस्र चंडी', 'Devi Kavach|देवी कवच', 'Argala Stotra|अर्गला स्तोत्र', 'Keelak Stotra|कीलक स्तोत्र', 'Devi Suktam|देवी सूक्तम्', 'Chandi Havan|चंडी हवन', 'Navratri Special Puja|नवरात्रि विशेष पूजा', 'Durga Ashtami Puja|दुर्गा अष्टमी पूजा', 'Kanya Pujan|कन्या पूजन'],
      'Kanya Pujan only with the consent of each girl’s parents or guardians, who stay with her, and with care for her dignity, safety and food allergies. Very large rituals need an authorised team.', 'कन्या पूजन केवल हर बालिका के माता-पिता या अभिभावक की सहमति और उनकी उपस्थिति में, उसकी गरिमा, सुरक्षा और खाद्य एलर्जी का ध्यान रखकर। बहुत बड़े अनुष्ठान के लिए अधिकृत दल आवश्यक है।'],
    ['rudra', 'Rudra and Shiva Anushthan', 'रुद्र और शिव अनुष्ठान', ['pooja', 'paath', 'havan', 'combined', 'custom'],
      ['Rudrabhishek|रुद्राभिषेक', 'Ekadasha Rudra|एकादश रुद्र', 'Laghu Rudra|लघु रुद्र', 'Maharudra|महारुद्र', 'Ati Rudra|अतिरुद्र', 'Namakam-Chamakam Path|नमकम्-चमकम् पाठ', 'Rudra Sukta|रुद्र सूक्त', 'Panchamrit Abhishek|पंचामृत अभिषेक', 'Parthiv Shivling Puja|पार्थिव शिवलिंग पूजा', 'Rudra Havan|रुद्र हवन', 'Maha Shivratri Anushthan|महाशिवरात्रि अनुष्ठान'], '', ''],
    ['hanuman', 'Hanuman Puja and Path', 'हनुमान पूजा और पाठ', ['pooja', 'paath', 'combined', 'custom'],
      ['Hanuman Puja|हनुमान पूजा', 'Hanuman Chalisa|हनुमान चालीसा', '11 Hanuman Chalisa|11 हनुमान चालीसा', '108 Hanuman Chalisa|108 हनुमान चालीसा', 'Sundarkand Path|सुंदरकांड पाठ', 'Akhand Ramayan|अखंड रामायण', 'Bajrang Baan Path|बजरंग बाण पाठ', 'Hanuman Ashtak|हनुमान अष्टक', 'Panchmukhi Hanuman Puja|पंचमुखी हनुमान पूजा', 'Hanuman Jayanti Anushthan|हनुमान जयंती अनुष्ठान', 'Ram Naam Sankirtan|राम नाम संकीर्तन'], '', ''],
    ['bhairav', 'Bhairav Anushthan', 'भैरव अनुष्ठान', ['pooja', 'paath', 'havan', 'combined'],
      ['Kal Bhairav Puja|काल भैरव पूजा', 'Bhairav Ashtami Puja|भैरव अष्टमी पूजा', 'Kal Bhairav Ashtakam|काल भैरव अष्टकम्', 'Bhairav Kavach|भैरव कवच', 'Batuk Bhairav Puja|बटुक भैरव पूजा', 'Bhairav Havan|भैरव हवन', 'Bhairav Archana|भैरव अर्चना', 'Bhairav Jayanti|भैरव जयंती', 'Kshetrapal Bhairav Puja|क्षेत्रपाल भैरव पूजा'],
      'Offerings and practices differ widely. Only practices approved by the chosen temple or Acharya, and permitted by law, are arranged.', 'भोग और पद्धतियाँ बहुत भिन्न हैं। केवल चुने हुए मंदिर या आचार्य द्वारा स्वीकृत और क़ानून अनुसार अनुमत पद्धति की व्यवस्था होगी।'],
    ['datta', 'Dattatreya Puja and Guru Anushthan', 'दत्तात्रेय पूजा और गुरु अनुष्ठान', ['pooja', 'paath', 'havan', 'combined'],
      ['Dattatreya Puja|दत्तात्रेय पूजा', 'Guru Charitra Parayan|गुरु चरित्र पारायण', 'Guru Charitra Saptah|गुरु चरित्र सप्ताह', 'Dattatreya Sahasranama|दत्तात्रेय सहस्रनाम', 'Dattatreya Ashtottara|दत्तात्रेय अष्टोत्तर', 'Datta Jayanti|दत्त जयंती', 'Guru Paduka Puja|गुरु पादुका पूजा', 'Datta Havan|दत्त हवन', 'Avadhuta Gita Parayan|अवधूत गीता पारायण', 'Shripad Shri Vallabh Charitra Path|श्रीपाद श्रीवल्लभ चरित्र पाठ', 'Narasimha Saraswati Charitra Path|नृसिंह सरस्वती चरित्र पाठ'], '', ''],
    ['sarp', 'Sarp Dosha and Naga Shanti', 'सर्प दोष और नाग शांति', ['pooja', 'havan', 'combined', 'custom'],
      ['Nag Devata Puja|नाग देवता पूजा', 'Nag Panchami|नाग पंचमी', 'Kaal Sarp Dosha Shanti|काल सर्प दोष शांति', 'Ananta Padmanabha Puja|अनंत पद्मनाभ पूजा', 'Ashlesha Bali|आश्लेषा बलि', 'Sarpa Samskara|सर्प संस्कार', 'Rahu-Ketu Shanti|राहु-केतु शांति', 'Naga Pratishtha|नाग प्रतिष्ठा', 'Subrahmanya Puja|सुब्रह्मण्य पूजा', 'Sarpa Sukta Path|सर्प सूक्त पाठ', 'Naga Havan|नाग हवन'],
      'Astrological Sarp Dosha, Kaal Sarp Yoga and traditional serpent-deity worship are different things. No planetary position guarantees misfortune and no ritual is compulsory. No living snake or other animal is used or harmed.', 'ज्योतिष का सर्प दोष, काल सर्प योग और परंपरागत नाग देवता पूजा अलग-अलग हैं। कोई ग्रह स्थिति अनिष्ट निश्चित नहीं करती और कोई अनुष्ठान अनिवार्य नहीं है। किसी जीवित सर्प या अन्य जीव का उपयोग या उसे हानि नहीं।'],
    ['narasimha', 'Narasimha Puja and Anushthan', 'नृसिंह पूजा और अनुष्ठान', ['pooja', 'paath', 'havan', 'combined'],
      ['Lakshmi Narasimha Puja|लक्ष्मी नृसिंह पूजा', 'Narasimha Kavach|नृसिंह कवच', 'Narasimha Sahasranama|नृसिंह सहस्रनाम', 'Narasimha Ashtottara|नृसिंह अष्टोत्तर', 'Narasimha Jayanti|नृसिंह जयंती', 'Narasimha Havan|नृसिंह हवन', 'Sudarshana-Narasimha Puja|सुदर्शन-नृसिंह पूजा', 'Prahlad Charitra|प्रह्लाद चरित्र', 'Narasimha Stotra|नृसिंह स्तोत्र', 'Lakshmi Narasimha Anushthan|लक्ष्मी नृसिंह अनुष्ठान'], '', ''],
    ['lakshmi', 'Lakshmi Puja and Anushthan', 'लक्ष्मी पूजा और अनुष्ठान', ['pooja', 'paath', 'havan', 'combined'],
      ['Mahalaxmi Puja|महालक्ष्मी पूजा', 'Lakshmi Ashtottara|लक्ष्मी अष्टोत्तर', 'Lakshmi Sahasranama|लक्ष्मी सहस्रनाम', 'Shri Sukta|श्री सूक्त', 'Kanakadhara Stotra|कनकधारा स्तोत्र', 'Lakshmi Narayana Puja|लक्ष्मी नारायण पूजा', 'Ashtalakshmi Puja|अष्टलक्ष्मी पूजा', 'Diwali Lakshmi Puja|दीपावली लक्ष्मी पूजा', 'Varalakshmi Vrat|वरलक्ष्मी व्रत', 'Lakshmi Havan|लक्ष्मी हवन', 'Kubera Lakshmi Puja|कुबेर लक्ष्मी पूजा', 'Dhanteras Puja|धनतेरस पूजा'], '', ''],
    ['mrityunjaya', 'Maha Mrityunjaya Jaap Anushthan', 'महामृत्युंजय जाप अनुष्ठान', ['jaap', 'havan', 'combined', 'custom'],
      ['Maha Mrityunjaya Jaap|महामृत्युंजय जाप', '108 Jaap|108 जाप', '1,251 Jaap|1,251 जाप', '11,000 Jaap|11,000 जाप', '21,000 Jaap|21,000 जाप', '51,000 Jaap|51,000 जाप', '1,25,000 Jaap|1,25,000 जाप', 'Maha Mrityunjaya Havan|महामृत्युंजय हवन', 'Rudrabhishek with Jaap|जाप सहित रुद्राभिषेक', 'Complete Maha Mrityunjaya Anushthan|संपूर्ण महामृत्युंजय अनुष्ठान'],
      'This is a devotional prayer service. It does not cure illness and never replaces medical treatment. For a Jaap, also choose the count at the Jaap step; counts and days are confirmed by your Acharya.', 'यह भक्ति-प्रार्थना सेवा है। इससे रोग ठीक होने का दावा नहीं और यह इलाज का विकल्प कभी नहीं। जाप के लिए जाप चरण में संख्या भी चुनें; संख्या और दिन आचार्य तय करते हैं।'],
    ['vishnu', 'Vishnu Puja and Anushthan', 'विष्णु पूजा और अनुष्ठान', ['pooja', 'paath', 'havan', 'katha', 'combined'],
      ['Vishnu Puja|विष्णु पूजा', 'Vishnu Sahasranama|विष्णु सहस्रनाम', 'Purusha Sukta|पुरुष सूक्त', 'Narayana Sukta|नारायण सूक्त', 'Satyanarayan Katha|सत्यनारायण कथा', 'Lakshmi Narayana Puja|लक्ष्मी नारायण पूजा', 'Vishnu Havan|विष्णु हवन', 'Ekadashi Puja|एकादशी पूजा', 'Vishnu Yagya|विष्णु यज्ञ', 'Bhagavad Gita Parayan|भगवद्गीता पारायण', 'Vishnu Naam Sankirtan|विष्णु नाम संकीर्तन', 'Purushottam Maas Anushthan|पुरुषोत्तम मास अनुष्ठान'], '', ''],
    ['ramraksha', 'Ram Raksha and Ram Naam Anushthan', 'राम रक्षा और राम नाम अनुष्ठान', ['pooja', 'paath', 'jaap', 'combined'],
      ['Ram Raksha Stotra|राम रक्षा स्तोत्र', '11 Ram Raksha Path|11 राम रक्षा पाठ', '108 Ram Raksha Path|108 राम रक्षा पाठ', 'Ram Naam Jaap|राम नाम जाप', 'Shri Ram Puja|श्री राम पूजा', 'Ram Darbar Puja|राम दरबार पूजा', 'Ram Havan|राम हवन', 'Ram Navami Anushthan|राम नवमी अनुष्ठान', 'Ramcharitmanas Path|रामचरितमानस पाठ', 'Hanuman-Ram Puja|हनुमान-राम पूजा'], '', ''],
    ['sudarshan', 'Sudarshan Puja and Havan', 'सुदर्शन पूजा और हवन', ['pooja', 'jaap', 'havan', 'combined'],
      ['Sudarshan Puja|सुदर्शन पूजा', 'Sudarshan Homa|सुदर्शन होम', 'Sudarshan Ashtottara|सुदर्शन अष्टोत्तर', 'Sudarshan Sahasranama|सुदर्शन सहस्रनाम', 'Sudarshan Kavach|सुदर्शन कवच', 'Approved Sudarshan Mantra Jaap|स्वीकृत सुदर्शन मंत्र जाप', 'Lakshmi Narayana Sudarshan Puja|लक्ष्मी नारायण सुदर्शन पूजा', 'Sudarshan-Narasimha Homa|सुदर्शन-नृसिंह होम', 'Chakra Puja|चक्र पूजा', 'Special Sudarshan Anushthan|विशेष सुदर्शन अनुष्ठान'],
      'Restricted Tantric or lineage-specific practices are not offered or taught here.', 'प्रतिबंधित तांत्रिक या परंपरा-विशेष साधनाएँ यहाँ न दी जाती हैं न सिखाई जाती हैं।'],
    ['ganapati', 'Ganapati Puja and Anushthan', 'गणपति पूजा और अनुष्ठान', ['pooja', 'paath', 'havan', 'combined'],
      ['Ganesh Puja|गणेश पूजा', 'Ganesh Atharvashirsha|गणपति अथर्वशीर्ष', 'Sankashti Chaturthi Puja|संकष्टी चतुर्थी पूजा', 'Ganesh Sahasranama|गणेश सहस्रनाम', 'Ganesh Havan|गणेश हवन', 'Siddhivinayak Puja|सिद्धिविनायक पूजा', 'Ganesh Chaturthi Anushthan|गणेश चतुर्थी अनुष्ठान', 'Durva Archana|दूर्वा अर्चना'], '', ''],
    ['navagraha', 'Navagraha Shanti', 'नवग्रह शांति', ['pooja', 'jaap', 'havan', 'combined'],
      ['Navagraha Puja|नवग्रह पूजा', 'Navagraha Shanti Havan|नवग्रह शांति हवन', 'Surya Shanti|सूर्य शांति', 'Chandra Shanti|चंद्र शांति', 'Mangal Shanti|मंगल शांति', 'Budha Shanti|बुध शांति', 'Guru Shanti|गुरु शांति', 'Shukra Shanti|शुक्र शांति', 'Shani Shanti|शनि शांति', 'Rahu Shanti|राहु शांति', 'Ketu Shanti|केतु शांति'],
      'No planetary position guarantees misfortune and no Shanti ritual is compulsory. This is not astrological, financial or medical advice.', 'कोई ग्रह स्थिति अनिष्ट निश्चित नहीं करती और कोई शांति अनुष्ठान अनिवार्य नहीं है। यह ज्योतिष, वित्त या चिकित्सा सलाह नहीं है।'],
    ['satyanarayan', 'Satyanarayan Puja and Katha', 'सत्यनारायण पूजा और कथा', ['pooja', 'katha', 'combined'],
      ['Satyanarayan Puja|सत्यनारायण पूजा', 'Satyanarayan Katha|सत्यनारायण कथा', 'Satyanarayan Vrat|सत्यनारायण व्रत', 'Purnima Puja|पूर्णिमा पूजा', 'Griha Pravesh Satyanarayan|गृह प्रवेश सत्यनारायण', 'Family Satyanarayan Anushthan|पारिवारिक सत्यनारायण अनुष्ठान'], '', ''],
    /* the sixteenth, from the Ganapati blueprint. Left out on purpose: Uchchhishta Ganapati (the blueprint keeps
       restricted practice apart from public booking) and the pilgrimage items (no pilgrimage planner yet). */
    ['ganapatiseva', 'Ganapati Seva: Special Puja and Anushthan', 'गणपति सेवा: विशेष पूजा और अनुष्ठान', ['pooja', 'paath', 'jaap', 'havan', 'combined'],
      ['Ganesh Puja|गणेश पूजा', 'Panchopachara Puja|पंचोपचार पूजा', 'Shodashopachara Puja|षोडशोपचार पूजा', 'Ganesh Archana|गणेश अर्चना', 'Ganesh Aarti|गणेश आरती', 'Durva Archana|दूर्वा अर्चना', 'Modak Naivedya|मोदक नैवेद्य', 'Ganesh Havan|गणेश हवन', 'Family Ganesh Puja|पारिवारिक गणेश पूजा', 'Office Ganesh Puja|कार्यालय गणेश पूजा', 'New Venture Puja|नए कार्य की पूजा', 'Griha Pravesh Ganesh Puja|गृह प्रवेश गणेश पूजा',
        'Single Atharvashirsha Path|एक अथर्वशीर्ष पाठ', '11 Atharvashirsha Path|11 अथर्वशीर्ष पाठ', '21 Atharvashirsha Path|21 अथर्वशीर्ष पाठ', '51 Atharvashirsha Path|51 अथर्वशीर्ष पाठ', '108 Atharvashirsha Path|108 अथर्वशीर्ष पाठ', 'Atharvashirsha Havan|अथर्वशीर्ष हवन', 'Monthly Atharvashirsha|मासिक अथर्वशीर्ष', 'Festival Atharvashirsha|पर्व अथर्वशीर्ष',
        '108 Ganesh Jaap|108 गणेश जाप', '1,008 Ganesh Jaap|1,008 गणेश जाप', '5,000 Ganesh Jaap|5,000 गणेश जाप', '11,000 Ganesh Jaap|11,000 गणेश जाप', '21,000 Ganesh Jaap|21,000 गणेश जाप', '51,000 Ganesh Jaap|51,000 गणेश जाप', '1,25,000 Ganesh Jaap|1,25,000 गणेश जाप',
        'Sankashti Chaturthi|संकष्टी चतुर्थी', 'Angarki Sankashti|अंगारकी संकष्टी', 'Vinayaka Chaturthi|विनायक चतुर्थी', 'Ganesh Chaturthi|गणेश चतुर्थी', 'Ganesh Jayanti|गणेश जयंती', 'Ganesh Visarjan|गणेश विसर्जन', 'Monthly Chaturthi|मासिक चतुर्थी',
        'Siddhivinayak Puja|सिद्धिविनायक पूजा', 'Mahaganapati Puja|महागणपति पूजा', 'Vakratunda Puja|वक्रतुण्ड पूजा', 'Ekadanta Puja|एकदंत पूजा', 'Heramba Ganapati Puja|हेरम्ब गणपति पूजा', 'Riddhi Siddhi Ganapati Puja|रिद्धि सिद्धि गणपति पूजा', 'Haridra Ganapati Puja|हरिद्रा गणपति पूजा',
        'Ganesh Sahasranama|गणेश सहस्रनाम', 'Ganesh Ashtottara|गणेश अष्टोत्तर', 'Sankat Nashan Ganesh Stotra|संकटनाशन गणेश स्तोत्र', 'Ganesh Chalisa|गणेश चालीसा', 'Ganesh Purana Parayan|गणेश पुराण पारायण', 'Mudgala Purana Parayan|मुद्गल पुराण पारायण'],
      'Restricted Tantric forms are not offered. Pran Pratishtha is only by a qualified practitioner with an approved procedure; initiation needs for a mantra are respected. Immersion follows local and environmental rules, and fire safety applies to every Havan.', 'प्रतिबंधित तांत्रिक रूप नहीं दिए जाते। प्राण प्रतिष्ठा केवल योग्य साधक द्वारा स्वीकृत विधि से; मंत्र की दीक्षा संबंधी आवश्यकता का सम्मान होता है। विसर्जन स्थानीय और पर्यावरण नियमों के अनुसार, और हर हवन में अग्नि सुरक्षा।']
  ];

  var rites = [];
  AS.specialCautions = {};
  seed.specials = DATA.map(function (x) {
    var id = x[0] + '-special';
    if (x[5]) AS.specialCautions[id] = T(x[5], x[6]);
    x[4].forEach(function (line, i) { var p = line.split('|'); rites.push({ id: x[0] + '_' + (i + 1), parent: id, en: p[0], hi: p[1] }); });
    return { id: id, category: 'special', name: T(x[1], x[2]), ritualModes: x[3], modes: ['online', 'home', 'temple', 'other'],
      about: T((x[5] ? x[5] + ' ' : '') + 'Choose the ritual you wish at booking. No result is promised.', (x[6] ? x[6] + ' ' : '') + 'बुकिंग में अपना इच्छित अनुष्ठान चुनें। किसी फल का वादा नहीं है।') };
  });
  seed.specialRites = rites;
  seed.services = seed.services.concat(seed.specials);
  seed.specials.forEach(function (s) {
    /* one lead priest is required; more can be asked for, since several of these rituals use a team */
    seed.teams[s.id] = [{ role: 'main_priest', min: 1, max: 1, mandatory: true, perPerformer: false }, { role: 'support_pandit', min: 0, max: 10, mandatory: false, perPerformer: false }];
    /* so the practice booking can be followed to the end; both people are invented */
    seed.professionals.forEach(function (p) {
      if (p.id === 'demo_priest_one' || p.id === 'demo_pandit_four') p.competencies.push({ service: s.id, role: 'main_priest', approvedBy: 'DEMO', validUntil: '', restricted: false });
    });
  });
  /* only the invented demo temple lists them: no real temple is said to offer these services */
  seed.temples.filter(function (x) { return x.id === 't1'; }).forEach(function (x) {
    seed.specials.forEach(function (s) { x.sevas.push({ service: s.id, charge: 0, leadDays: 3 }); });
  });
  seed.wiki.push({ id: 'special-anushthan', title: T('Special Anushthan: choosing and booking', 'विशेष अनुष्ठान: चयन और बुकिंग'),
    summary: T('Sixteen categories and how to book one.', 'सोलह श्रेणियाँ और बुकिंग का तरीका।'),
    body: [
      T('Choose a category, then the ritual you wish. Booking then follows the same steps as any Anushthan: mode, language, place, date, ritual, Jaap where it applies, Samagri, priest team, stay and travel.', 'श्रेणी चुनें, फिर इच्छित अनुष्ठान। आगे बुकिंग किसी भी अनुष्ठान जैसी है: माध्यम, भाषा, स्थान, तारीख़, अनुष्ठान, जहाँ लागू हो जाप, सामग्री, पंडित दल, ठहरना और यात्रा।'),
      T('A listed ritual is not a promise that a priest, temple or date is available. Each service is confirmed separately.', 'सूची में अनुष्ठान होने का अर्थ यह नहीं कि पुजारी, मंदिर या तारीख़ उपलब्ध है। हर सेवा की पुष्टि अलग होती है।'),
      T('No ritual is compulsory, and none promises a spiritual, health, money, legal or other result. It never replaces medical, legal or financial help. Very large or restricted rituals need an authorised team and review.', 'कोई अनुष्ठान अनिवार्य नहीं है और कोई आध्यात्मिक, स्वास्थ्य, धन, क़ानूनी या अन्य फल का वादा नहीं करता। यह चिकित्सा, क़ानूनी या वित्तीय सहायता का विकल्प कभी नहीं। बहुत बड़े या प्रतिबंधित अनुष्ठान के लिए अधिकृत दल और जाँच आवश्यक है।')
    ], links: ['how-booking-works', 'booking-confirmation'], services: seed.specials.map(function (s) { return s.id; }), sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });
})();

;
/* ===== finance-data.js ===== */
/* Starting prices and money policies.
   EVERY price here is an invented DEMO sample, not a quotation.
   NO TAX RATE is entered: the admin sets rates only after advice from a tax adviser.
   Cancellation slabs are samples; the real terms are a business and legal decision.
   Commission and discounts are private and are therefore NOT part of these public settings. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  var seed = AS.seed;

  function rule(id, en, hi, component, calc, rate, more) {
    var r = { id: id, name: T(en, hi), component: component, role: '', calc: calc, rate: rate, block: 0, percentOf: [], services: [], tiers: [], modes: [], includes: [], taxCategory: 'ritual_service', from: '', to: '', priority: 0, sample: true, active: true };
    if (more) Object.keys(more).forEach(function (k) { r[k] = more[k]; });
    return r;
  }
  function ritual(service, en, hi, basic, premium) {
    var short = service.replace(/-/g, '_').slice(0, 28);
    var out = [rule('fee_' + short, en + ' fee', hi + ' शुल्क', 'ritual', 'fixed', basic, { services: [service], tiers: ['basic'] })];
    if (premium) out.push(rule('pfee_' + short, en + ' Premium fee', hi + ' प्रीमियम शुल्क', 'ritual', 'fixed', premium, { services: [service], tiers: ['premium'] }));
    return out;
  }
  function priest(id, en, hi, role, component, rate, calc) { return rule(id, en, hi, component, calc || 'per_performer', rate, { role: role, taxCategory: 'priest_service' }); }

  seed.priceRules = [].concat(
    ritual('rudrabhishek', 'Rudrabhishek', 'रुद्राभिषेक', 15000, 25000),
    ritual('satyanarayan-katha', 'Satyanarayan Katha', 'सत्यनारायण कथा', 5100, 11000),
    ritual('havan-ritual', 'Havan', 'हवन', 11000, 21000),
    ritual('griha-pravesh', 'Griha Pravesh', 'गृह प्रवेश', 11000, 0),
    ritual('sundarkand', 'Sundarkand Paath', 'सुंदरकांड पाठ', 3100, 0),
    [
      rule('jaap_per_thousand', 'Jaap fee per 1,000 recitations', 'प्रति 1,000 जप शुल्क', 'ritual', 'per_block', 500, { block: 1000, services: ['mantra-jaap'] }),
      priest('pr_main', 'Main Priest', 'मुख्य पुजारी', 'main_priest', 'main_priest', 5000),
      priest('pr_support', 'Supporting Pandit', 'सहायक पंडित', 'support_pandit', 'support_priest', 3000),
      priest('pr_paath', 'Paath specialist', 'पाठ विशेषज्ञ', 'paath_specialist', 'support_priest', 2100),
      priest('pr_jaap', 'Jaap performer, per day', 'जाप साधक, प्रतिदिन', 'jaap_specialist', 'support_priest', 1100, 'per_performer_day'),
      priest('pr_katha', 'Katha Vachak, per day', 'कथा वाचक, प्रतिदिन', 'katha_vachak', 'support_priest', 5100, 'per_performer_day'),
      priest('pr_havan', 'Havan specialist', 'हवन विशेषज्ञ', 'havan_specialist', 'support_priest', 2100),
      priest('pr_acharya', 'Chief Acharya, per day', 'मुख्य आचार्य, प्रतिदिन', 'chief_acharya', 'acharya', 7100, 'per_performer_day'),
      rule('samagri_premium_rudra', 'Premium Samagri package for Rudrabhishek', 'रुद्राभिषेक प्रीमियम सामग्री पैकेज', 'samagri', 'fixed', 4500, { services: ['rudrabhishek'], tiers: ['premium'], taxCategory: 'goods' })
    ]);

  /* price of one selling step of each item; 0 means price by quotation */
  var prices = { flowers: 40, leaves: 50, incense: 60, diya: 20, wicks: 30, ghee: 90, kalash: 250, vessels: 500, brass_vessels: 1500, rice: 30, fruits: 80, decoration: 1200, havan_mix: 120, havan_wood: 100, mala_item: 80 };
  seed.items.forEach(function (i) { i.price = prices[i.id] || 0; });

  var CATEGORIES = ['ritual', 'priest', 'samagri', 'temple', 'hotel', 'food', 'travel', 'platform', 'other'];
  function slabs() { return [{ minDays: 15, refund: 100 }, { minDays: 7, refund: 50 }, { minDays: 0, refund: 0 }]; }
  var cancellation = {};
  CATEGORIES.forEach(function (c) { cancellation[c] = { slabs: slabs(), nonRefundable: c === 'platform' }; });
  var tax = {};
  ['ritual_service', 'priest_service', 'goods', 'temple', 'hotel', 'food', 'transport', 'platform'].forEach(function (c) { tax[c] = { rate: null, inclusive: false }; });
  seed.policies = { advancePercent: 40, quoteValidDays: 7, roundRupee: false, sample: true, tax: tax, cancellation: cancellation };
  seed.financeCategories = CATEGORIES;

  seed.wiki.push({ id: 'prices-payments', title: T('Estimates, quotations and payments', 'अनुमान, कोटेशन और भुगतान'),
    summary: T('What each amount means.', 'हर राशि का अर्थ।'),
    body: [
      T('An estimate is worked out from published rates and your choices. Lines marked "by quotation" have no price yet, so the total is only partial.', 'अनुमान प्रकाशित दरों और आपके चयन से बनता है। "कोटेशन पर" वाली पंक्तियों का मूल्य अभी नहीं है, इसलिए योग आंशिक होता है।'),
      T('A quotation has a version number and a last date. Any change in price makes a new version. You accept one particular version.', 'कोटेशन का संस्करण क्रमांक और अंतिम तारीख़ होती है। मूल्य बदलने पर नया संस्करण बनता है। आप किसी एक संस्करण को स्वीकार करते हैं।'),
      T('Paying does not by itself confirm a booking. Each required service is confirmed separately.', 'केवल भुगतान से बुकिंग पक्की नहीं होती। हर आवश्यक सेवा की पुष्टि अलग होती है।'),
      T('In this demo no money is collected, and no document here is a tax invoice.', 'इस डेमो में कोई धन नहीं लिया जाता और यहाँ का कोई दस्तावेज़ कर चालान नहीं है।')
    ], links: ['booking-confirmation', 'how-booking-works'], services: [], sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });
})();

;
/* ===== ops-data.js ===== */
/* Starting message texts. They are public settings, so they must never carry personal, Sankalp or document details.
   Only these words in curly brackets are filled in: {booking} {service} {date}. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  var seed = AS.seed;
  seed.templates = {
    submitted: T('Request {booking} for {service} has been received.', '{service} का अनुरोध {booking} प्राप्त हुआ।'),
    quoted: T('A quotation for {booking} is ready to read.', '{booking} का कोटेशन पढ़ने के लिए तैयार है।'),
    payment_pending: T('Quotation accepted for {booking}. The required payment is now due.', '{booking} का कोटेशन स्वीकार हुआ। आवश्यक भुगतान अब देय है।'),
    payment_approved: T('A payment for {booking} has been approved.', '{booking} का एक भुगतान स्वीकृत हुआ।'),
    confirmed: T('Booking {booking} for {service} on {date} is confirmed.', '{date} को {service} की बुकिंग {booking} पक्की है।'),
    attention: T('A service in booking {booking} needs attention. Please open the booking.', 'बुकिंग {booking} की एक सेवा पर ध्यान देना है। कृपया बुकिंग खोलें।'),
    started: T('{service} in booking {booking} has started.', 'बुकिंग {booking} में {service} आरंभ हुआ।'),
    completed: T('{service} in booking {booking} is recorded as completed. You may give feedback.', 'बुकिंग {booking} में {service} पूर्ण दर्ज है। आप अपनी राय दे सकते हैं।'),
    cancelled: T('Booking {booking} has been cancelled.', 'बुकिंग {booking} रद्द हुई।'),
    refunded: T('A refund for booking {booking} is recorded as sent.', 'बुकिंग {booking} की धन वापसी भेजी हुई दर्ज है।'),
    request: T('A new request for {service} on {date} needs your reply ({booking}).', '{date} के {service} के लिए नया अनुरोध आपके उत्तर की प्रतीक्षा में है ({booking})।'),
    sign: T('The service agreement for booking {booking} is waiting for your signature.', 'बुकिंग {booking} का सेवा अनुबंध आपके हस्ताक्षर की प्रतीक्षा में है।'),
    agreement: T('The service agreement for booking {booking} has been signed by all parties.', 'बुकिंग {booking} के सेवा अनुबंध पर सभी पक्षों के हस्ताक्षर हो गए।'),
    support: T('There is a reply to your support request.', 'आपके सहायता अनुरोध का उत्तर आया है।'),
    reminder: T('Reminder: {service} is planned for {date} ({booking}).', 'स्मरण: {date} को {service} निर्धारित है ({booking})।')
  };
  seed.wiki.push({ id: 'after-booking', title: T('After you book: confirmation to completion', 'बुकिंग के बाद: पुष्टि से समापन तक'),
    summary: T('What each stage means.', 'हर चरण का अर्थ।'),
    body: [
      T('Each service in your booking is checked and confirmed separately. A priest is confirmed only after the person accepts, and a temple, hotel or vehicle only with a record from the supplier.', 'आपकी बुकिंग की हर सेवा अलग से जाँची और पक्की की जाती है। पुजारी की पुष्टि उनके स्वीकार करने पर, और मंदिर, होटल या वाहन की केवल आपूर्तिकर्ता के अभिलेख पर होती है।'),
      T('The booking is confirmed only when every required service is confirmed and the payment condition is met. If a supplier later cannot serve, the booking goes back to confirming and you are told.', 'हर आवश्यक सेवा की पुष्टि और भुगतान शर्त पूरी होने पर ही बुकिंग पक्की होती है। बाद में कोई आपूर्तिकर्ता सेवा न दे सके तो बुकिंग फिर पुष्टि में जाती है और आपको बताया जाता है।'),
      T('For a Jaap, the daily counts shown are those reported by the performers. A completion report states what was performed and reported. It promises no result.', 'जाप में दिखाई गई दैनिक संख्या साधकों द्वारा बताई गई होती है। समापन विवरण केवल किया और बताया गया कार्य दर्ज करता है। वह किसी फल का वादा नहीं करता।')
    ], links: ['booking-confirmation', 'jaap-duration'], services: [], sources: '', status: 'draft', reviewer: '', reviewedOn: '', active: true });
  /* how long an unanswered request or a hold lasts, and how early a reminder is shown */
  seed.policies.holdHours = 48;
  seed.policies.remindDays = 3;
  /* Testimonials entered by the office. NONE are supplied: only real words, published with the
     person's permission, may be added. Everything here is public. */
  seed.testimonials = [];
  var PRIVATE = /@|[0-9][0-9 -]{6,}[0-9]/;
  AS.hasContactDetail = function (text) { return PRIVATE.test(String(text || '')); };
  AS.testimonialChecks = function (c, err, label) {
    if (!Array.isArray(c.testimonials)) { err('chk_file', 'testimonials'); return; }
    var seen = {};
    c.testimonials.forEach(function (x) {
      var at = 'testimonial ' + (x && x.id);
      if (!x || !AS.cfg.isId(x.id) || seen['$' + x.id]) { err('chk_bad_id', at); return; }
      seen['$' + x.id] = true;
      label(x.text, at);
      if (!String(x.name || '').trim()) err('chk_tm_name', at);
      if ([x.name, x.place].concat(Object.keys(x.text || {}).map(function (n) { return x.text[n]; })).some(AS.hasContactDetail)) err('chk_tm_private', at);
      if (!(x.stars === 0 || (x.stars >= 1 && x.stars <= 5 && Math.floor(x.stars) === x.stars))) err('chk_tm_stars', at);
      /* nothing is shown without a record of when it was received, who has the permission and who entered it */
      if (x.active && !(x.consent === true && /^\d{4}-\d{2}-\d{2}$/.test(x.date || '') && x.date <= AS.cfg.today() && String(x.enteredBy || '').trim())) err('chk_tm_consent', at);
    });
  };
  /* The WhatsApp chat button, with the number the owner gave and confirmed on 2026-11-29.
     It is public. It only opens a chat; the app sends nothing by itself. The admin can change or hide it. */
  seed.contact = { whatsapp: '917999385831', show: true, message: { en: 'Namaste, I have a question about ANUSHTHAN SETU.', hi: 'नमस्ते, ANUSHTHAN SETU के बारे में मेरा एक प्रश्न है।' } };
  AS.waValid = function (n) { return /^[1-9][0-9]{10,14}$/.test(n) && (n.indexOf('91') !== 0 || /^91[6-9][0-9]{9}$/.test(n)); };
  AS.contactChecks = function (c, err, label) {
    var x = c.contact;
    if (!x || typeof x.whatsapp !== 'string' || !x.message) { err('chk_file', 'chat button'); return; }
    label(x.message, 'chat button');
    if ((x.show || x.whatsapp) && !AS.waValid(x.whatsapp)) err('chk_wa_number', 'chat button');
  };
})();

;
/* ===== legal-data.js ===== */
/* Disclaimer, terms, dispute steps, jurisdiction and refund rules.
   STARTING DRAFT, not legal advice: a lawyer must review every line, in both languages, before real use.
   Words in curly brackets are filled from the timing settings:
   {ackHours} {resolveDays} {idDays} {sendDays} {bankMin} {bankMax} {refundIds} {officer} */
(function () {
  'use strict';
  var AS = window.AS, seed = AS.seed;
  AS.legalWords = ['{ackHours}', '{resolveDays}', '{idDays}', '{sendDays}', '{bankMin}', '{bankMax}', '{refundIds}', '{officer}'];
  function section(id, en, hi, bodyEn, bodyHi) { return { id: id, title: { en: en, hi: hi }, body: { en: bodyEn.join('\n\n'), hi: bodyHi.join('\n\n') } }; }

  seed.legal = {
    grievance: { name: '', contact: '' },
    sections: [
      section('disclaimer', 'Disclaimer', 'अस्वीकरण', [
        'ANUSHTHAN SETU helps you request Pooja, Paath, Jaap, Katha, Anushthan and related arrangements. Religious services are matters of faith and tradition.',
        'No result is promised or guaranteed: not spiritual, health, marriage, children, money, job, court case or any other result. A completion report only states what was performed and reported.',
        'Nothing here is medical, legal or financial advice. Please do not delay or stop medical treatment or professional help because of any ritual.',
        'Traditions differ between regions and families. Dates, Muhurat, mantra counts and procedures shown here need confirmation by your Acharya.',
        'This is a demonstration version. No real booking is made and no money is collected. Prices, people and some listings are samples.'
      ], [
        'ANUSHTHAN SETU पूजा, पाठ, जाप, कथा, अनुष्ठान और उनसे जुड़ी व्यवस्थाओं का अनुरोध करने में सहायता करता है। धार्मिक सेवाएँ आस्था और परंपरा के विषय हैं।',
        'किसी भी फल का वादा या गारंटी नहीं है: न आध्यात्मिक, न स्वास्थ्य, विवाह, संतान, धन, नौकरी, मुकदमे या कोई अन्य। समापन विवरण केवल किया और बताया गया कार्य दर्ज करता है।',
        'यहाँ की कोई बात चिकित्सा, क़ानूनी या वित्तीय सलाह नहीं है। किसी अनुष्ठान के कारण इलाज या विशेषज्ञ की सहायता न टालें और न रोकें।',
        'क्षेत्र और परिवार के अनुसार परंपराएँ अलग होती हैं। यहाँ दिखाई तारीख़, मुहूर्त, मंत्र संख्या और विधि की पुष्टि अपने आचार्य से करें।',
        'यह प्रदर्शन (डेमो) संस्करण है। कोई वास्तविक बुकिंग नहीं होती और कोई धन नहीं लिया जाता। मूल्य, व्यक्ति और कुछ सूचियाँ नमूना हैं।'
      ]),
      section('rules', 'Rules of booking and conduct', 'बुकिंग और आचरण के नियम', [
        'You must be 18 or older to book, and the details you give must be true.',
        'An estimate is not a price. A price is fixed only by a quotation that you accept. Payment alone does not confirm a booking: every required service is confirmed separately.',
        'Rules of the temple, hotel, transport operator and venue apply along with these rules. Permission for the venue must be in place.',
        'Devotees, priests and staff must treat each other with respect. No unsafe act, harm to any living being or unlawful practice will be arranged. Restricted traditions need review and a verified practitioner.',
        'Please make changes and payments only through the recorded booking, and ask for a receipt for every payment.'
      ], [
        'बुकिंग के लिए आयु 18 वर्ष या अधिक होनी चाहिए और दिया गया विवरण सही होना चाहिए।',
        'अनुमान मूल्य नहीं है। मूल्य केवल आपके स्वीकार किए कोटेशन से तय होता है। केवल भुगतान से बुकिंग पक्की नहीं होती: हर आवश्यक सेवा की पुष्टि अलग होती है।',
        'इन नियमों के साथ मंदिर, होटल, वाहन संचालक और आयोजन स्थल के नियम भी लागू होंगे। स्थान की अनुमति होनी चाहिए।',
        'भक्त, पुजारी और कर्मचारी एक-दूसरे का सम्मान करें। कोई असुरक्षित कार्य, किसी जीव को हानि या ग़ैरक़ानूनी क्रिया की व्यवस्था नहीं होगी। प्रतिबंधित परंपराओं के लिए जाँच और सत्यापित साधक आवश्यक है।',
        'बदलाव और भुगतान केवल दर्ज बुकिंग के माध्यम से करें और हर भुगतान की रसीद लें।'
      ]),
      section('refunds', 'Cancellation and refund criteria', 'रद्दीकरण और धन वापसी के मानदंड', [
        'If you cancel: the refund of each service follows the days left before the service date, as shown in the table below and in your accepted quotation. Items marked non-refundable are not returned.',
        'If we or a supplier cannot provide a service: the money paid for that service is returned in full, unless you accept an alternative at the same price.',
        'If a service was partly performed: the amount for the part not performed is returned. The part performed is decided from the booking records, with written reasons.',
        'If a service was fully performed as agreed: no refund. Not getting a hoped-for result is not a ground for refund. A service not performed, or not as agreed, may be raised as a dispute.',
        'Money paid twice or paid in excess is returned in full.',
        'If a service cannot happen for reasons beyond anyone’s control (such as a government order, disaster or temple closure): a new date is offered, or the amount not already spent on your behalf is returned.'
      ], [
        'यदि आप रद्द करें: हर सेवा की वापसी सेवा तारीख़ से पहले बचे दिनों के अनुसार होगी, जैसा नीचे की तालिका और आपके स्वीकृत कोटेशन में है। "वापसी नहीं" वाली राशि वापस नहीं होगी।',
        'यदि हम या आपूर्तिकर्ता सेवा न दे सकें: आप उसी मूल्य का विकल्प स्वीकार न करें तो उस सेवा की पूरी चुकाई राशि वापस होगी।',
        'यदि सेवा आंशिक रूप से हुई: न हुए भाग की राशि वापस होगी। हुए भाग का निर्णय बुकिंग अभिलेखों से, लिखित कारणों के साथ होगा।',
        'यदि सेवा तय अनुसार पूरी हुई: कोई वापसी नहीं। इच्छित फल न मिलना वापसी का आधार नहीं है। सेवा न होने या तय अनुसार न होने पर विवाद उठाया जा सकता है।',
        'दो बार या अधिक चुकाई गई राशि पूरी वापस होगी।',
        'यदि ऐसे कारण से सेवा न हो सके जो किसी के वश में नहीं (जैसे सरकारी आदेश, आपदा या मंदिर बंद होना): नई तारीख़ दी जाएगी, या आपकी ओर से अभी तक ख़र्च न हुई राशि वापस होगी।'
      ]),
      section('refund_payment', 'How and when the refund reaches your bank', 'धन वापसी आपके बैंक में कैसे और कब', [
        'Before refund money is sent, the person who registered the booking must prove identity with one of: {refundIds}. The name must match the registrant, and the receiving bank account must be in the registrant’s own name. Where possible the money goes back to the account or method it was paid from.',
        'Identity is checked within {idDays} working days after you show the proof.',
        'After the refund is approved and your identity is checked, the money is sent within {sendDays} working days.',
        'After it is sent, your bank usually takes {bankMin} to {bankMax} working days to show it. The bank’s time is not under our control; the payment reference will be given to you.',
        'Working days here leave out Saturdays and Sundays. Bank and public holidays may add days.',
        'Giving Aadhaar is your choice: another proof from the list may be used. If you use Aadhaar, show only a masked copy with just the last four digits visible. Never share an OTP, PIN or password. This app does not ask you to type or upload any ID number or bank detail.'
      ], [
        'धन वापसी भेजने से पहले बुकिंग दर्ज कराने वाले व्यक्ति को इनमें से किसी एक से पहचान सिद्ध करनी होगी: {refundIds}। नाम पंजीकर्ता से मिलना चाहिए और राशि पाने वाला बैंक खाता पंजीकर्ता के अपने नाम पर होना चाहिए। जहाँ संभव हो, राशि उसी खाते या माध्यम में लौटेगी जिससे चुकाई गई थी।',
        'प्रमाण दिखाने के बाद {idDays} कार्य दिवस के भीतर पहचान जाँची जाएगी।',
        'वापसी स्वीकृत होने और पहचान जाँच के बाद {sendDays} कार्य दिवस के भीतर राशि भेजी जाएगी।',
        'भेजने के बाद आपका बैंक सामान्यतः {bankMin} से {bankMax} कार्य दिवस में राशि दिखाता है। बैंक का समय हमारे वश में नहीं है; भुगतान संदर्भ आपको दिया जाएगा।',
        'यहाँ कार्य दिवस में शनिवार और रविवार नहीं गिने जाते। बैंक और सार्वजनिक अवकाश से दिन बढ़ सकते हैं।',
        'आधार देना आपकी इच्छा है: सूची का कोई अन्य प्रमाण भी चलेगा। आधार दें तो केवल मास्क की हुई प्रति दिखाएँ जिसमें अंतिम चार अंक ही दिखें। OTP, PIN या पासवर्ड कभी न बताएँ। यह ऐप आपसे कोई पहचान संख्या या बैंक विवरण लिखने या अपलोड करने को नहीं कहता।'
      ]),
      section('disputes', 'Complaints and conflict management', 'शिकायत और विवाद निवारण', [
        'Step 1. Raise the complaint on the Support page, choose "Dispute", and give your booking number. It is acknowledged within {ackHours} hours.',
        'Step 2. The grievance officer ({officer}) looks at the booking records: quotation, payments, confirmations, daily entries and messages. You may add your account and proof. A written decision with reasons is given within {resolveDays} days of the complaint. Where a refund is due, the refund timings above apply from the decision.',
        'Step 3. If you do not agree, both sides may, by written consent, try conciliation or mediation held at Bhopal or online. Joining it is voluntary and does not remove any legal remedy.',
        'Step 4. If the matter is still not settled, it may be taken to the competent court or forum as stated under Jurisdiction.',
        'A priest or partner may raise a complaint about a booking in the same way. While a dispute is open, the booking records are kept and are not altered.'
      ], [
        'चरण 1. सहायता पृष्ठ पर शिकायत दर्ज करें, "विवाद" चुनें और बुकिंग क्रमांक दें। {ackHours} घंटे के भीतर प्राप्ति की सूचना दी जाएगी।',
        'चरण 2. शिकायत अधिकारी ({officer}) बुकिंग के अभिलेख देखेंगे: कोटेशन, भुगतान, पुष्टियाँ, दैनिक प्रविष्टियाँ और संदेश। आप अपना पक्ष और प्रमाण जोड़ सकते हैं। शिकायत से {resolveDays} दिन के भीतर कारण सहित लिखित निर्णय दिया जाएगा। वापसी देय हो तो ऊपर की वापसी अवधि निर्णय से लागू होगी।',
        'चरण 3. आप सहमत न हों तो दोनों पक्ष लिखित सहमति से भोपाल में या ऑनलाइन सुलह या मध्यस्थता कर सकते हैं। इसमें शामिल होना स्वैच्छिक है और इससे कोई क़ानूनी उपाय समाप्त नहीं होता।',
        'चरण 4. फिर भी हल न निकले तो मामला क्षेत्राधिकार में बताए सक्षम न्यायालय या मंच में ले जाया जा सकता है।',
        'पुजारी या सहयोगी भी इसी प्रकार शिकायत कर सकते हैं। विवाद खुला रहने तक बुकिंग अभिलेख सुरक्षित रखे जाते हैं और बदले नहीं जाते।'
      ]),
      section('jurisdiction', 'Governing law and jurisdiction: Bhopal', 'लागू क़ानून और क्षेत्राधिकार: भोपाल', [
        'These terms are governed by the laws of India. Subject to the next paragraph, the courts at Bhopal, Madhya Pradesh have jurisdiction over disputes about these terms or a booking.',
        'This does not take away any right that the law gives you. In particular, under the Consumer Protection Act, 2019 a consumer may be able to file a complaint before a Consumer Commission where the consumer lives or works. You may also contact the National Consumer Helpline (1915).'
      ], [
        'इन नियमों पर भारत के क़ानून लागू हैं। अगले अनुच्छेद के अधीन, इन नियमों या किसी बुकिंग से जुड़े विवादों पर भोपाल, मध्य प्रदेश के न्यायालयों का क्षेत्राधिकार होगा।',
        'इससे क़ानून से मिला आपका कोई अधिकार समाप्त नहीं होता। विशेष रूप से, उपभोक्ता संरक्षण अधिनियम, 2019 के अंतर्गत उपभोक्ता वहाँ के उपभोक्ता आयोग में शिकायत कर सकता है जहाँ वह रहता या काम करता है। आप राष्ट्रीय उपभोक्ता हेल्पलाइन (1915) से भी संपर्क कर सकते हैं।'
      ]),
      section('privacy', 'Privacy and identity details', 'निजता और पहचान विवरण', [
        'Your Sankalp, purpose, address and identity details are private. They are not shown publicly and are not put in notices.',
        'Choosing an ID type while booking is optional at this stage. Only the type you choose is noted, never its number.',
        'In this demo, your choices are kept only on this device. Clearing the app or browser data removes them.'
      ], [
        'आपका संकल्प, प्रयोजन, पता और पहचान विवरण निजी हैं। वे सार्वजनिक नहीं दिखाए जाते और सूचनाओं में नहीं डाले जाते।',
        'बुकिंग के समय पहचान पत्र का प्रकार चुनना अभी वैकल्पिक है। केवल चुना गया प्रकार दर्ज होता है, उसकी संख्या कभी नहीं।',
        'इस डेमो में आपकी जानकारी केवल इसी उपकरण पर रहती है। ऐप या ब्राउज़र का डेटा मिटाने पर हट जाती है।'
      ])
    ]
  };

  /* The agreement between the service provider, the client and the priest or Acharya, made before the
     Pooja or Anushthan. DRAFT for a lawyer. The booking details and signatures are added by the app. */
  seed.legal.agreement = [
    section('purpose', 'Parties and purpose', 'पक्ष और उद्देश्य', [
      'This agreement is between ANUSHTHAN SETU (the service provider), the client who booked (or the booking partner acting for the client with the client’s consent), and each priest or Acharya named in it. It covers only the booking described above.'
    ], [
      'यह अनुबंध ANUSHTHAN SETU (सेवा प्रदाता), बुकिंग करने वाले यजमान (या यजमान की सहमति से उनकी ओर से कार्य करने वाले बुकिंग सहयोगी) और इसमें नामित प्रत्येक पुजारी या आचार्य के बीच है। यह केवल ऊपर बताई बुकिंग पर लागू है।'
    ]),
    section('before_client', 'Guidelines before the Pooja: the client', 'पूजा से पहले के निर्देश: यजमान', [
      'Confirm the date, time, place, Sankalp details and the language wished for, well before the day.',
      'Keep the place clean and ready, with permission to use it, safe seating, ventilation and, for Havan, a safe place for fire.',
      'Keep ready the Samagri you agreed to bring. Follow the fasting or purity customs your Acharya advises, only as your health allows.',
      'Tell the priest and the provider in advance about any health, safety or family matter that affects the programme.'
    ], [
      'दिन से पर्याप्त पहले तारीख़, समय, स्थान, संकल्प विवरण और इच्छित भाषा की पुष्टि करें।',
      'स्थान स्वच्छ और तैयार रखें, उपयोग की अनुमति, सुरक्षित बैठक, हवा का प्रबंध और हवन के लिए अग्नि का सुरक्षित स्थान हो।',
      'जो सामग्री लाना तय हुआ है वह तैयार रखें। आचार्य के बताए व्रत या शुद्धि के नियम अपने स्वास्थ्य के अनुसार ही निभाएँ।',
      'कार्यक्रम पर असर डालने वाली स्वास्थ्य, सुरक्षा या पारिवारिक बात पहले ही पुजारी और सेवा प्रदाता को बताएँ।'
    ]),
    section('before_priest', 'Guidelines: the priest or Acharya', 'निर्देश: पुजारी या आचार्य', [
      'Arrive on time and perform the agreed vidhi, mantras and counts sincerely, in the agreed tradition and language. Explain any change before making it.',
      'Do not ask the client for money, gifts or extra rites beyond the agreed quotation. Dakshina given freely by the client is the client’s own choice.',
      'Report daily Jaap counts and work done truthfully. Do not promise any result.',
      'If you cannot attend, tell the provider at once. A replacement may serve only after the client agrees.',
      'Keep the client’s Sankalp, family details, address and photographs private.'
    ], [
      'समय पर पहुँचें और तय विधि, मंत्र और संख्या, तय परंपरा और भाषा में निष्ठा से करें। कोई बदलाव करने से पहले समझाएँ।',
      'स्वीकृत कोटेशन से अधिक धन, उपहार या अतिरिक्त कर्म यजमान से न माँगें। स्वेच्छा से दी गई दक्षिणा यजमान की अपनी इच्छा है।',
      'दैनिक जाप संख्या और किया कार्य सत्य बताएँ। किसी फल का वादा न करें।',
      'उपस्थित न हो सकें तो तुरंत सेवा प्रदाता को बताएँ। यजमान की सहमति के बाद ही कोई दूसरा व्यक्ति सेवा करेगा।',
      'यजमान का संकल्प, पारिवारिक विवरण, पता और चित्र निजी रखें।'
    ]),
    section('provider', 'Duties of the service provider', 'सेवा प्रदाता के कर्तव्य', [
      'Confirm each service separately and tell the client and the priest promptly about any change.',
      'Keep a record of the quotation, payments, confirmations, daily entries and messages.',
      'Arrange a replacement or an alternative only with the client’s agreement, and handle refunds and complaints as written here.'
    ], [
      'हर सेवा की अलग पुष्टि करें और कोई भी बदलाव यजमान और पुजारी को शीघ्र बताएँ।',
      'कोटेशन, भुगतान, पुष्टियाँ, दैनिक प्रविष्टियाँ और संदेशों का अभिलेख रखें।',
      'बदले व्यक्ति या विकल्प की व्यवस्था केवल यजमान की सहमति से करें, और वापसी व शिकायतें यहाँ लिखे अनुसार निपटाएँ।'
    ]),
    section('money', 'Payment, currency, cancellation and refund', 'भुगतान, मुद्रा, रद्दीकरण और वापसी', [
      'The price is the accepted quotation. It is billed in Indian rupees. Any US dollar figure is only for information, at the rate shown; your bank’s rate and charges may differ. Refunds are worked out and sent in rupees.',
      'Cancellation and refunds follow the slabs in the accepted quotation and the refund rules in the terms. Money to the priest or Acharya is settled by the service provider.'
    ], [
      'मूल्य स्वीकृत कोटेशन है। बिल भारतीय रुपये में बनता है। अमेरिकी डॉलर की राशि केवल जानकारी के लिए, दिखाई गई दर पर है; आपके बैंक की दर और शुल्क अलग हो सकते हैं। धन वापसी रुपये में गिनी और भेजी जाती है।',
      'रद्दीकरण और वापसी स्वीकृत कोटेशन के स्तरों और नियमों के वापसी मानदंड के अनुसार होगी। पुजारी या आचार्य का भुगतान सेवा प्रदाता निपटाता है।'
    ]),
    section('conduct', 'Respect, safety and no guarantee', 'सम्मान, सुरक्षा और कोई गारंटी नहीं', [
      'All parties behave with respect. Anyone may stop an activity that is unsafe or unlawful, and the reason is recorded. No religious, health, financial or other result is guaranteed.'
    ], [
      'सभी पक्ष सम्मान से व्यवहार करें। असुरक्षित या ग़ैरक़ानूनी कार्य कोई भी रोक सकता है और कारण दर्ज होगा। किसी धार्मिक, स्वास्थ्य, आर्थिक या अन्य फल की गारंटी नहीं है।'
    ]),
    section('conflict', 'Conflicts and their resolution', 'विवाद और उनका समाधान', [
      'A disagreement between any of the parties is raised on the Support page as "Dispute" with the booking number. It is acknowledged within {ackHours} hours.',
      'The grievance officer ({officer}) hears every side, looks at the records and gives a written decision with reasons within {resolveDays} days.',
      'A party who does not agree may, with the others’ written consent, try conciliation or mediation at Bhopal or online. This is voluntary and removes no legal remedy.',
      'The ritual in progress is not to be disrupted because of a money dispute where it can safely continue.'
    ], [
      'किन्हीं पक्षों के बीच असहमति सहायता पृष्ठ पर बुकिंग क्रमांक के साथ "विवाद" के रूप में दर्ज होगी। {ackHours} घंटे में प्राप्ति की सूचना दी जाएगी।',
      'शिकायत अधिकारी ({officer}) सभी पक्ष सुनकर और अभिलेख देखकर {resolveDays} दिन में कारण सहित लिखित निर्णय देंगे।',
      'असहमत पक्ष अन्य पक्षों की लिखित सहमति से भोपाल में या ऑनलाइन सुलह या मध्यस्थता कर सकता है। यह स्वैच्छिक है और कोई क़ानूनी उपाय समाप्त नहीं करता।',
      'धन संबंधी विवाद के कारण चल रहा अनुष्ठान, यदि सुरक्षित रूप से चल सकता हो, तो बाधित न किया जाए।'
    ]),
    section('jurisdiction', 'Law and jurisdiction', 'क़ानून और क्षेत्राधिकार', [
      'This agreement is governed by the laws of India. Subject to any right the law gives a party, including a consumer’s right to approach a Consumer Commission where the consumer lives or works, the courts at Bhopal, Madhya Pradesh, India have jurisdiction.'
    ], [
      'यह अनुबंध भारत के क़ानून से शासित है। क़ानून से किसी पक्ष को मिले अधिकार के अधीन, जिसमें उपभोक्ता का अपने निवास या कार्यस्थल के उपभोक्ता आयोग में जाने का अधिकार शामिल है, भोपाल, मध्य प्रदेश, भारत के न्यायालयों का क्षेत्राधिकार होगा।'
    ])
  ];
  seed.legal.sections.splice(2, 0,
    section('partners_currency', 'Booking partners and currency', 'बुकिंग सहयोगी और मुद्रा', [
      'An approved booking partner may book in the partner’s own name for a client, only with that client’s consent. The partner is responsible for passing on these terms, the quotation and any refund to the client.',
      'Prices are billed in Indian rupees. US dollar figures are only for information at the rate shown; payment in a foreign currency is not offered in this version.'
    ], [
      'स्वीकृत बुकिंग सहयोगी यजमान की सहमति से ही अपने नाम पर यजमान के लिए बुकिंग कर सकते हैं। ये नियम, कोटेशन और कोई भी धन वापसी यजमान तक पहुँचाना सहयोगी की ज़िम्मेदारी है।',
      'बिल भारतीय रुपये में बनता है। अमेरिकी डॉलर की राशि केवल दिखाई गई दर पर जानकारी के लिए है; इस संस्करण में विदेशी मुद्रा में भुगतान उपलब्ध नहीं है।'
    ]));

  /* rupees to one US dollar: a SAMPLE. The admin enters the current rate and its date. */
  seed.policies.fx = { usdInr: 85, date: '', sample: true };
  /* PROPOSED timings and ID choices: the business and its lawyer must approve them */
  seed.policies.service = { ackHours: 48, resolveDays: 30, idDays: 3, sendDays: 7, bankMin: 2, bankMax: 7 };
  seed.policies.refundIds = ['aadhaar', 'pan'];
})();

;
/* ===== reg-data.js ===== */
/* Registration forms for Acharyas, priests and vendors. The forms are public settings (questions only):
   the answers people give are private, kept apart, and are never part of the settings or an export.
   No form asks for an Aadhaar, PAN, GST or driving-licence number, a bank detail, a password or an OTP.
   The admin can reword, add, require or switch off questions. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  /* a question: id, type, English, Hindi, then extras (r: required) */
  function F(id, type, en, hi, more) {
    var f = { id: id, type: type, label: T(en, hi), required: false, active: true, system: true };
    if (more) Object.keys(more).forEach(function (k) { f[k === 'r' ? 'required' : k] = k === 'r' ? !!more[k] : more[k]; });
    return f;
  }
  var R = { r: 1 };
  function req(more) { var o = { r: 1 }; Object.keys(more || {}).forEach(function (k) { o[k] = more[k]; }); return o; }
  function opts(rows) { return rows.map(function (x) { return { id: x[0], label: T(x[1], x[2]) }; }); }
  function S(id, en, hi, fields) { return { id: id, title: T(en, hi), fields: fields }; }
  function D(id, en, hi, required) { return { id: id, label: T(en, hi), required: required !== false, active: true, system: true }; }

  var YESNO_NA = opts([['yes', 'Yes', 'हाँ'], ['no', 'No', 'नहीं'], ['na', 'Not applicable', 'लागू नहीं']]);
  var AVAIL = opts([['yes', 'Available', 'उपलब्ध'], ['paid', 'Available at extra charge', 'अतिरिक्त शुल्क पर'], ['no', 'Not available', 'उपलब्ध नहीं']]);

  function contact(nameEn, nameHi) {
    return S('contact', 'Name and contact (private)', 'नाम और संपर्क (निजी)', [
      F('name', 'text', nameEn, nameHi, R),
      F('contact_person', 'text', 'Contact person', 'संपर्क व्यक्ति'),
      F('phone', 'phone', 'Mobile number', 'मोबाइल नंबर', R),
      F('phone2', 'phone', 'Another phone number', 'दूसरा फ़ोन नंबर'),
      F('email', 'email', 'Email', 'ईमेल'),
      F('address', 'longtext', 'Address', 'पता', R),
      F('city', 'text', 'City or town', 'शहर या क़स्बा', R),
      F('state', 'single', 'State', 'राज्य', req({ list: 'states' })),
      F('pin', 'text', 'PIN code', 'पिन कोड', R),
      F('map_link', 'text', 'Map link', 'नक्शे का लिंक')
    ]);
  }
  var idChoice = F('id_proof', 'single', 'Identity proof you will show at verification (type only)', 'सत्यापन पर दिखाया जाने वाला पहचान प्रमाण (केवल प्रकार)', req({ list: 'id_types' }));

  /* Acharya and priest forms share most questions */
  function clergy(kind) {
    var senior = kind === 'acharya';
    return [
      contact(senior ? 'Full name of the Acharya' : 'Full name of the priest', senior ? 'आचार्य का पूरा नाम' : 'पुजारी का पूरा नाम'),
      S('personal', 'About you', 'आपके बारे में', [
        F('age', 'integer', 'Age in years', 'आयु (वर्ष)', req({ min: 18, max: 100 })),
        F('experience', 'integer', 'Years of experience', 'अनुभव (वर्ष)', req({ min: 0, max: 80 })),
        idChoice,
        F('languages', 'multi', 'Languages you speak', 'आप कौन-सी भाषाएँ बोलते हैं', req({ list: 'languages_people' })),
        F('mantra_languages', 'multi', 'Mantra and Paath languages', 'मंत्र और पाठ की भाषाएँ', { list: 'languages_mantra' }),
        F('bio', 'longtext', 'Short introduction (shown only after approval and your consent)', 'संक्षिप्त परिचय (स्वीकृति और आपकी सहमति के बाद ही दिखेगा)')
      ]),
      S('learning', 'Learning and tradition', 'शिक्षा और परंपरा', [
        F('qualifications', 'table', 'Qualifications', 'योग्यताएँ', { r: senior ? 1 : 0, columns: [F('type', 'single', 'Qualification', 'योग्यता', req({ list: 'qualification_types' })), F('subject', 'text', 'Subject', 'विषय'), F('institution', 'text', 'Institution or Gurukul', 'संस्थान या गुरुकुल', R), F('year', 'integer', 'Year', 'वर्ष', { min: 1940, max: 2100 })] }),
        F('guru', 'text', 'Guru and lineage', 'गुरु और परंपरा', { r: senior ? 1 : 0 }),
        F('veda', 'text', 'Veda and Shakha', 'वेद और शाखा'),
        F('tradition', 'text', 'Tradition or Sampradaya', 'परंपरा या संप्रदाय'),
        F('specialisations', 'multi', 'Specialisations', 'विशेषज्ञता', req({ list: 'specialisations' }))
      ]),
      S('services', 'Services you can perform', 'आप कौन-सी सेवाएँ कर सकते हैं', [
        F('roles', 'multi', 'Roles you can take', 'आप कौन-सी भूमिकाएँ निभा सकते हैं', req({ list: 'pro_roles' })),
        F('ritual_modes', 'multi', 'Kinds of ritual', 'अनुष्ठान के प्रकार', req({ list: 'ritual_modes' })),
        F('ritual_types', 'multi', 'Nature of Pooja', 'पूजा की प्रकृति', { list: 'ritual_types' }),
        F('service_list', 'longtext', 'Pooja, Paath, Jaap and Katha you perform', 'आप जो पूजा, पाठ, जाप और कथा करते हैं', R),
        F('team_size', 'integer', senior ? 'Size of the team you can lead' : 'Assistants who usually come with you', senior ? 'आप कितने लोगों के दल का नेतृत्व कर सकते हैं' : 'सामान्यतः साथ आने वाले सहायक', { min: 0, max: 500 })
      ]),
      S('availability', 'Availability, travel and Dakshina (private)', 'उपलब्धता, यात्रा और दक्षिणा (निजी)', [
        F('modes', 'multi', 'Where can you serve?', 'आप कहाँ सेवा दे सकते हैं?', req({ list: 'modes' })),
        F('travel', 'single', 'How far can you travel?', 'आप कितनी दूर जा सकते हैं?', req({ options: opts([['city', 'Within my city', 'अपने शहर में'], ['state', 'Within my state', 'अपने राज्य में'], ['india', 'Anywhere in India', 'भारत में कहीं भी'], ['abroad', 'India and abroad', 'भारत और विदेश']]) })),
        F('weekly_off', 'multi', 'Days you are usually not free', 'सामान्यतः अनुपलब्ध दिन', { list: 'weekdays' }),
        F('notice_days', 'integer', 'Notice needed (days)', 'पूर्व सूचना (दिन)', { min: 0, max: 365 }),
        F('dakshina', 'longtext', 'Expected Dakshina by service (private, never published)', 'सेवा अनुसार अपेक्षित दक्षिणा (निजी, कभी प्रकाशित नहीं)'),
        F('online_setup', 'yesno', 'Can you perform online (phone or video with good network)?', 'क्या आप ऑनलाइन (अच्छे नेटवर्क के साथ वीडियो) सेवा दे सकते हैं?'),
        F('references', 'longtext', 'References (temple, institution or person, with their consent)', 'संदर्भ (मंदिर, संस्था या व्यक्ति, उनकी सहमति से)')
      ])
    ];
  }

  function business(nameEn, nameHi) {
    return [
      contact(nameEn, nameHi),
      S('business', 'Business details', 'व्यवसाय विवरण', [
        F('owner', 'text', 'Owner or proprietor name', 'स्वामी का नाम', R),
        F('business_kind', 'single', 'Kind of business', 'व्यवसाय का प्रकार', req({ options: opts([['individual', 'Individual / proprietor', 'व्यक्तिगत / प्रोप्राइटर'], ['partnership', 'Partnership', 'साझेदारी'], ['company', 'Company', 'कंपनी'], ['trust', 'Trust or society', 'न्यास या समिति'], ['other', 'Other', 'अन्य']]) })),
        F('since', 'integer', 'In business since (year)', 'व्यवसाय आरंभ वर्ष', { min: 1800, max: 2100 }),
        F('registration_no', 'text', 'Shop, trade or business registration (office and number)', 'दुकान, व्यापार या व्यवसाय पंजीकरण (कार्यालय और क्रमांक)', { licence: true }),
        F('gst_registered', 'single', 'GST registered? (certificate is shown at verification; do not type the number)', 'क्या GST पंजीकृत है? (प्रमाणपत्र सत्यापन पर दिखाएँ; संख्या न लिखें)', req({ options: opts([['yes', 'Yes', 'हाँ'], ['no', 'No', 'नहीं']]) })),
        idChoice,
        F('website', 'text', 'Website or public page', 'वेबसाइट या सार्वजनिक पृष्ठ'),
        F('languages', 'multi', 'Languages your staff speak', 'आपके कर्मचारी कौन-सी भाषाएँ बोलते हैं', { list: 'languages_people' })
      ])
    ];
  }
  var money = S('terms', 'Payment and cancellation terms (private)', 'भुगतान और रद्दीकरण शर्तें (निजी)', [
    F('advance', 'integer', 'Advance you need (%)', 'आवश्यक अग्रिम (%)', { min: 0, max: 100 }),
    F('payment_terms', 'longtext', 'Payment terms', 'भुगतान शर्तें'),
    F('cancel_terms', 'longtext', 'Cancellation and refund terms', 'रद्दीकरण और वापसी शर्तें', R),
    F('notes', 'longtext', 'Anything else', 'अन्य कोई बात')
  ]);

  /* ---------- hotel, with its food facility ---------- */
  var food = { showIf: { field: 'food_available', value: 'yes' } };
  function foodQ(more) { var o = { showIf: food.showIf }; Object.keys(more || {}).forEach(function (k) { o[k] = more[k]; }); return o; }
  function facility(id, en, hi) { return F(id, 'single', en, hi, req({ options: AVAIL })); }
  var hotel = business('Hotel, Dharamshala or guest house name', 'होटल, धर्मशाला या अतिथि गृह का नाम').concat([
    S('property', 'Property', 'संपत्ति', [
      F('property_kind', 'single', 'Kind of stay', 'ठहरने का प्रकार', req({ options: opts([['hotel', 'Hotel', 'होटल'], ['dharamshala', 'Dharamshala', 'धर्मशाला'], ['ashram', 'Ashram stay', 'आश्रम निवास'], ['guest_house', 'Guest house', 'अतिथि गृह'], ['homestay', 'Homestay', 'होमस्टे'], ['resort', 'Resort', 'रिज़ॉर्ट']]) })),
      F('stars', 'single', 'Star category, if any', 'सितारा श्रेणी (यदि हो)', { list: 'hotel_stars' }),
      F('total_rooms', 'integer', 'Total rooms', 'कुल कमरे', req({ min: 1, max: 5000 })),
      F('checkin_time', 'time', 'Check-in time', 'चेक-इन समय', R),
      F('checkout_time', 'time', 'Check-out time', 'चेक-आउट समय', R),
      F('temple_distance', 'longtext', 'Nearby temples and distance in km', 'निकट के मंदिर और दूरी (किमी)'),
      F('station_distance', 'text', 'Distance from station, bus stand and airport', 'स्टेशन, बस अड्डे और हवाई अड्डे से दूरी')
    ]),
    S('rooms', 'Rooms and tariffs (private)', 'कमरे और दरें (निजी)', [
      F('room_list', 'table', 'Room types', 'कमरों के प्रकार', req({ columns: [F('category', 'single', 'Category', 'श्रेणी', req({ list: 'room_categories' })), F('count', 'integer', 'Rooms', 'कमरे', req({ min: 1, max: 5000 })), F('occupancy', 'integer', 'Persons per room', 'प्रति कमरा व्यक्ति', req({ min: 1, max: 50 })), F('ac', 'yesno', 'Air conditioned', 'वातानुकूलित', R), F('bathroom', 'yesno', 'Attached bathroom', 'संलग्न स्नानघर', R), F('rate', 'decimal', 'Rate per night ₹', 'प्रति रात दर ₹', req({ min: 0, max: 10000000 })), F('extra_bed', 'decimal', 'Extra bed ₹', 'अतिरिक्त बिस्तर ₹', { min: 0, max: 1000000 })] })),
      F('tax_included', 'yesno', 'Do these rates include tax?', 'क्या दरों में कर शामिल है?', R),
      F('peak_terms', 'longtext', 'Festival and season rates', 'त्योहार और सीज़न की दरें')
    ]),
    S('facilities', 'Facilities', 'सुविधाएँ', [
      facility('f_parking', 'Parking', 'पार्किंग'), facility('f_lift', 'Lift', 'लिफ़्ट'), facility('f_hotwater', 'Hot water', 'गर्म पानी'), facility('f_wifi', 'Wi-Fi', 'वाई-फ़ाई'), facility('f_power', 'Power backup', 'बिजली बैकअप'),
      facility('f_drinking', 'Purified drinking water', 'शुद्ध पेयजल'), facility('f_laundry', 'Laundry', 'कपड़े धुलाई'), facility('f_hall', 'Hall for Pooja or gathering', 'पूजा या सभा के लिए हॉल'), facility('f_puja_space', 'Space allowed for Havan or Pooja', 'हवन या पूजा हेतु अनुमत स्थान'),
      facility('f_wheelchair', 'Wheelchair access', 'व्हीलचेयर सुविधा'), facility('f_ground', 'Ground-floor rooms for elderly guests', 'वृद्धजनों हेतु भूतल कमरे'), facility('f_doctor', 'Doctor on call or first aid', 'डॉक्टर या प्राथमिक उपचार'), facility('f_pickup', 'Station or airport pickup', 'स्टेशन या हवाई अड्डे से लेना'),
      F('family_policy', 'longtext', 'Rules for families, groups, guests and prohibited items', 'परिवार, समूह, अतिथि और वर्जित वस्तुओं के नियम', R)
    ]),
    S('safety', 'Safety and licences', 'सुरक्षा और लाइसेंस', [
      F('cctv', 'yesno', 'CCTV in common areas only?', 'क्या CCTV केवल सार्वजनिक स्थानों में है?', R),
      F('security', 'yesno', 'Reception or security open all night?', 'क्या रातभर रिसेप्शन या सुरक्षा रहती है?', R),
      F('fire_safety', 'single', 'Fire safety certificate held', 'अग्नि सुरक्षा प्रमाणपत्र', req({ options: YESNO_NA })),
      F('hotel_licence_until', 'date', 'Local stay licence valid until', 'स्थानीय आवास लाइसेंस की वैधता'),
      F('emergency_phone', 'phone', 'Round-the-clock emergency number', '24 घंटे आपात नंबर', R)
    ]),
    S('food', 'Food facility', 'भोजन सुविधा', [
      F('food_available', 'yesno', 'Does the property provide food?', 'क्या यहाँ भोजन मिलता है?', R),
      F('kitchen', 'single', 'Kitchen', 'रसोई', foodQ({ r: true, options: opts([['pure_veg', 'Pure vegetarian only', 'केवल शुद्ध शाकाहारी'], ['separate', 'Separate vegetarian kitchen', 'अलग शाकाहारी रसोई'], ['shared', 'Shared kitchen', 'साझा रसोई'], ['outside', 'Food supplied from outside', 'भोजन बाहर से']]) })),
      F('satvik', 'single', 'Satvik food without onion and garlic', 'बिना प्याज़-लहसुन सात्विक भोजन', foodQ({ r: true, options: AVAIL })),
      F('fasting_food', 'single', 'Fasting food (Phalahar)', 'फलाहार', foodQ({ r: true, options: AVAIL })),
      F('jain_food', 'single', 'Jain food', 'जैन भोजन', foodQ({ options: AVAIL })),
      F('meal_list', 'table', 'Meals, timings and rates (private)', 'भोजन, समय और दरें (निजी)', foodQ({ r: true, columns: [F('meal', 'single', 'Meal', 'भोजन', req({ list: 'meals' })), F('timing', 'text', 'Serving time', 'परोसने का समय', R), F('menu', 'text', 'Usual menu', 'सामान्य मेनू', R), F('rate', 'decimal', 'Rate per person ₹', 'प्रति व्यक्ति दर ₹', req({ min: 0, max: 1000000 }))] })),
      F('dining_seats', 'integer', 'Dining seats', 'भोजन कक्ष में सीटें', foodQ({ min: 0, max: 5000 })),
      F('max_meals', 'integer', 'Most persons served at one meal', 'एक समय में अधिकतम भोजन करने वाले', foodQ({ min: 1, max: 100000 })),
      F('room_service', 'yesno', 'Food served in rooms?', 'क्या कमरे में भोजन मिलता है?', foodQ()),
      F('bhandara', 'yesno', 'Can you arrange group meals or Bhandara?', 'क्या सामूहिक भोजन या भंडारा करा सकते हैं?', foodQ()),
      F('food_notice', 'integer', 'Notice for group meals (hours)', 'सामूहिक भोजन हेतु पूर्व सूचना (घंटे)', foodQ({ min: 0, max: 720 })),
      F('fssai_no', 'text', 'FSSAI food licence or registration number', 'FSSAI खाद्य लाइसेंस या पंजीकरण संख्या', foodQ({ r: true, licence: true })),
      F('fssai_until', 'date', 'FSSAI valid until', 'FSSAI वैधता', foodQ({ r: true })),
      F('allergy_notes', 'longtext', 'Water, hygiene and allergy arrangements', 'पानी, स्वच्छता और एलर्जी की व्यवस्था', foodQ())
    ]),
    money
  ]);

  /* ---------- taxi ---------- */
  var taxi = business('Taxi or transport service name', 'टैक्सी या परिवहन सेवा का नाम').concat([
    S('fleet', 'Vehicles', 'वाहन', [
      F('vehicle_list', 'table', 'Vehicles and rates (private)', 'वाहन और दरें (निजी)', req({ columns: [F('type', 'single', 'Type', 'प्रकार', req({ list: 'vehicle_types' })), F('model', 'text', 'Make and model', 'कंपनी और मॉडल', R), F('number', 'text', 'Registration (number plate)', 'पंजीकरण (नंबर प्लेट)', req({ licence: true })), F('year', 'integer', 'Year', 'वर्ष', req({ min: 1990, max: 2100 })), F('seats', 'integer', 'Passenger seats', 'यात्री सीटें', req({ min: 1, max: 80 })), F('ac', 'yesno', 'AC', 'AC', R), F('fuel', 'single', 'Fuel', 'ईंधन', { options: opts([['petrol', 'Petrol', 'पेट्रोल'], ['diesel', 'Diesel', 'डीज़ल'], ['cng', 'CNG', 'CNG'], ['electric', 'Electric', 'इलेक्ट्रिक']]) }), F('per_km', 'decimal', 'Rate per km ₹', 'प्रति किमी दर ₹', req({ min: 0, max: 10000 })), F('per_day', 'decimal', 'Rate per day ₹', 'प्रतिदिन दर ₹', { min: 0, max: 10000000 }), F('commercial', 'yesno', 'Commercial permit', 'व्यावसायिक परमिट', R), F('permit_until', 'date', 'Permit valid until', 'परमिट वैधता', R), F('insurance_until', 'date', 'Insurance valid until', 'बीमा वैधता', R), F('fitness_until', 'date', 'Fitness certificate valid until', 'फ़िटनेस प्रमाणपत्र वैधता'), F('puc_until', 'date', 'Pollution certificate valid until', 'प्रदूषण प्रमाणपत्र वैधता')] }))
    ]),
    S('fares', 'Fare rules (private)', 'किराया नियम (निजी)', [
      F('min_km', 'integer', 'Minimum km per day', 'प्रतिदिन न्यूनतम किमी', req({ min: 0, max: 2000 })),
      F('driver_allowance', 'decimal', 'Driver allowance per day ₹', 'चालक भत्ता प्रतिदिन ₹', { min: 0, max: 100000 }),
      F('night_charge', 'decimal', 'Night halt charge ₹', 'रात्रि विश्राम शुल्क ₹', { min: 0, max: 100000 }),
      F('waiting_charge', 'decimal', 'Waiting charge per hour ₹', 'प्रति घंटा प्रतीक्षा शुल्क ₹', { min: 0, max: 100000 }),
      F('extras', 'longtext', 'Toll, parking, state tax and other extras', 'टोल, पार्किंग, राज्य कर और अन्य ख़र्च', R),
      F('local_packages', 'longtext', 'Local, station or airport and outstation packages', 'स्थानीय, स्टेशन/हवाई अड्डा और बाहरी पैकेज')
    ]),
    S('drivers', 'Drivers, area and safety', 'चालक, क्षेत्र और सुरक्षा', [
      F('driver_count', 'integer', 'Number of drivers', 'चालकों की संख्या', req({ min: 1, max: 5000 })),
      F('drivers_licensed', 'yesno', 'Do all drivers hold a valid commercial licence?', 'क्या सभी चालकों के पास वैध व्यावसायिक लाइसेंस है?', R),
      F('police_verified', 'yesno', 'Are all drivers police verified?', 'क्या सभी चालकों का पुलिस सत्यापन हुआ है?', R),
      F('driver_languages', 'multi', 'Languages drivers speak', 'चालक कौन-सी भाषाएँ बोलते हैं', { list: 'languages_people' }),
      F('service_area', 'longtext', 'Cities, routes and pilgrimage circuits served', 'सेवा के शहर, मार्ग और तीर्थ परिपथ', R),
      F('hours_24', 'yesno', 'Available 24 hours?', 'क्या 24 घंटे उपलब्ध?', R),
      F('first_aid', 'yesno', 'First-aid box and fire extinguisher in vehicles?', 'क्या वाहनों में प्राथमिक उपचार बॉक्स और अग्निशामक है?', R),
      F('elderly_help', 'yesno', 'Help for elderly or wheelchair passengers?', 'क्या वृद्ध या व्हीलचेयर यात्रियों की सहायता है?'),
      F('breakdown_plan', 'longtext', 'What happens if a vehicle breaks down?', 'वाहन ख़राब होने पर क्या व्यवस्था है?', R),
      F('emergency_phone', 'phone', 'Round-the-clock emergency number', '24 घंटे आपात नंबर', R)
    ]),
    money
  ]);

  /* ---------- Pujan Samagri supplier ---------- */
  var samagri = business('Shop or supplier name', 'दुकान या आपूर्तिकर्ता का नाम').concat([
    S('supply', 'What you supply', 'आप क्या आपूर्ति करते हैं', [
      F('categories', 'multi', 'Kinds of material', 'सामग्री के प्रकार', req({ options: opts([['pooja', 'Pooja material', 'पूजा सामग्री'], ['havan', 'Havan Samagri and wood', 'हवन सामग्री और लकड़ी'], ['flowers', 'Flowers and garlands', 'फूल और माला'], ['fruits', 'Fruits, sweets and Prasad items', 'फल, मिठाई और प्रसाद सामग्री'], ['dairy', 'Milk, curd and ghee', 'दूध, दही और घी'], ['vessels', 'Vessels and Kalash (sale or hire)', 'पात्र और कलश (बिक्री या किराया)'], ['cloth', 'Cloth and Vastra', 'वस्त्र'], ['idols', 'Idols, yantra and books', 'प्रतिमा, यंत्र और पुस्तकें'], ['decoration', 'Decoration and tent', 'सजावट और टेंट']]) })),
      F('kits', 'yesno', 'Do you make ready kits for a named Pooja?', 'क्या आप नामित पूजा की तैयार किट बनाते हैं?', R),
      F('kit_details', 'longtext', 'Ready kits, with contents and price', 'तैयार किट, सामग्री और मूल्य सहित', { showIf: { field: 'kits', value: 'yes' } }),
      F('item_list', 'table', 'Items and prices (private)', 'वस्तुएँ और मूल्य (निजी)', req({ columns: [F('item', 'text', 'Item', 'वस्तु', R), F('quality', 'text', 'Quality or brand', 'गुणवत्ता या ब्रांड'), F('unit', 'single', 'Unit', 'इकाई', req({ list: 'units' })), F('pack', 'text', 'Pack size', 'पैक आकार'), F('price', 'decimal', 'Price ₹', 'मूल्य ₹', req({ min: 0, max: 10000000 })), F('stock', 'text', 'Usual stock', 'सामान्य भंडार'), F('lead_days', 'integer', 'Days needed', 'आवश्यक दिन', { min: 0, max: 365 })] })),
      F('purity', 'longtext', 'How do you make sure material is pure and unadulterated?', 'सामग्री की शुद्धता कैसे सुनिश्चित करते हैं?', R),
      F('animal_free', 'yesno', 'Do you confirm that no banned wildlife or animal product is supplied?', 'क्या आप पुष्टि करते हैं कि कोई प्रतिबंधित वन्यजीव या पशु उत्पाद नहीं देते?', R),
      F('substitute_rule', 'longtext', 'What do you do when an item is not available?', 'वस्तु उपलब्ध न होने पर क्या करते हैं?', R),
      F('fssai_no', 'text', 'FSSAI number, if you supply food items', 'FSSAI संख्या (खाद्य वस्तु देते हों तो)', { licence: true })
    ]),
    S('delivery', 'Delivery', 'वितरण', [
      F('delivery_modes', 'multi', 'How is material delivered?', 'सामग्री कैसे पहुँचती है?', req({ options: opts([['pickup', 'Pickup from shop', 'दुकान से ले जाना'], ['local', 'Local delivery', 'स्थानीय वितरण'], ['temple', 'Delivery at temple or venue', 'मंदिर या स्थल पर वितरण'], ['courier', 'Courier to other cities', 'अन्य शहर कूरियर'], ['export', 'Courier abroad', 'विदेश कूरियर']]) })),
      F('delivery_area', 'longtext', 'Area served', 'सेवा क्षेत्र', R),
      F('delivery_charge', 'longtext', 'Delivery charges (private)', 'वितरण शुल्क (निजी)'),
      F('min_order', 'decimal', 'Minimum order ₹', 'न्यूनतम ऑर्डर ₹', { min: 0, max: 10000000 }),
      F('urgent', 'yesno', 'Same-day urgent supply?', 'क्या उसी दिन आपात आपूर्ति होती है?'),
      F('return_rule', 'longtext', 'Return and replacement rules', 'वापसी और बदलने के नियम', R)
    ]),
    money
  ]);

  /* ---------- temple coordinator ---------- */
  var temple = [
    contact('Full name of the coordinator', 'समन्वयक का पूरा नाम'),
    S('authority', 'Your role and authority', 'आपकी भूमिका और अधिकार', [
      F('role', 'single', 'Your role', 'आपकी भूमिका', req({ options: opts([['trustee', 'Trustee or committee member', 'न्यासी या समिति सदस्य'], ['manager', 'Temple office or manager', 'मंदिर कार्यालय या प्रबंधक'], ['priest', 'Temple priest', 'मंदिर के पुजारी'], ['authorised', 'Authorised coordinator', 'अधिकृत समन्वयक'], ['independent', 'Independent helper (not appointed by the temple)', 'स्वतंत्र सहायक (मंदिर द्वारा नियुक्त नहीं)']]) })),
      F('authority_letter', 'single', 'Written permission from the temple to coordinate', 'समन्वय हेतु मंदिर की लिखित अनुमति', req({ options: opts([['held', 'I hold it and will show it', 'मेरे पास है और दिखाऊँगा/दिखाऊँगी'], ['applied', 'Applied for', 'आवेदन किया है'], ['none', 'I do not have it', 'मेरे पास नहीं है']]) })),
      F('experience', 'integer', 'Years doing this work', 'इस कार्य का अनुभव (वर्ष)', req({ min: 0, max: 80 })),
      idChoice,
      F('languages', 'multi', 'Languages you speak', 'आप कौन-सी भाषाएँ बोलते हैं', req({ list: 'languages_people' }))
    ]),
    S('temple', 'The temple', 'मंदिर', [
      F('temple_name', 'text', 'Temple name', 'मंदिर का नाम', R),
      F('deity', 'text', 'Main deity', 'मुख्य देवता', R),
      F('temple_address', 'longtext', 'Temple address', 'मंदिर का पता', R),
      F('managed_by', 'text', 'Managed by (trust, board or government body)', 'प्रबंधन (न्यास, बोर्ड या सरकारी निकाय)', R),
      F('official_website', 'text', 'Official website', 'आधिकारिक वेबसाइट'),
      F('official_phone', 'phone', 'Temple office phone', 'मंदिर कार्यालय फ़ोन'),
      F('opening_hours', 'longtext', 'Opening, Aarti and closing times', 'खुलने, आरती और बंद होने का समय', R),
      F('closed_days', 'longtext', 'Closed days and festival restrictions', 'बंद दिन और त्योहार के प्रतिबंध'),
      F('temple_rules', 'longtext', 'Dress, entry, photography and ritual rules', 'वेश, प्रवेश, फ़ोटो और अनुष्ठान के नियम', R)
    ]),
    S('seva', 'Seva, Anushthan and facilities', 'सेवा, अनुष्ठान और सुविधाएँ', [
      F('seva_list', 'table', 'Seva and Anushthan offered', 'उपलब्ध सेवा और अनुष्ठान', req({ columns: [F('seva', 'text', 'Seva or Anushthan', 'सेवा या अनुष्ठान', R), F('timing', 'text', 'Time or slot', 'समय या स्लॉट'), F('duration', 'text', 'Duration', 'अवधि'), F('charge', 'decimal', 'Official charge ₹', 'आधिकारिक शुल्क ₹', { min: 0, max: 100000000 }), F('advance_days', 'integer', 'Book days ahead', 'कितने दिन पहले', { min: 0, max: 730 }), F('persons', 'integer', 'Persons allowed', 'अनुमत व्यक्ति', { min: 0, max: 10000 })] })),
      F('receipt_rule', 'longtext', 'How does the temple give a receipt and confirmation?', 'मंदिर रसीद और पुष्टि कैसे देता है?', R),
      F('outside_priest', 'yesno', 'May an outside priest or Acharya perform here?', 'क्या बाहरी पुजारी या आचार्य यहाँ अनुष्ठान कर सकते हैं?', R),
      F('temple_facilities', 'longtext', 'Havan space, hall, prasad, parking, cloak room and help for elderly', 'हवन स्थान, हॉल, प्रसाद, पार्किंग, अमानती कक्ष और वृद्ध सहायता'),
      F('live_darshan', 'text', 'Official live darshan link, if any', 'आधिकारिक लाइव दर्शन लिंक (यदि हो)'),
      F('coordination_fee', 'longtext', 'Your coordination charge, shown separately from temple charges (private)', 'आपका समन्वय शुल्क, मंदिर शुल्क से अलग (निजी)')
    ]),
    S('terms', 'Cancellation and notes', 'रद्दीकरण और टिप्पणी', [
      F('cancel_terms', 'longtext', 'Temple cancellation and refund rules', 'मंदिर के रद्दीकरण और वापसी नियम', R),
      F('notes', 'longtext', 'Anything else', 'अन्य कोई बात')
    ])
  ];

  function form(id, en, hi, aboutEn, aboutHi, sections, documents) { return { id: id, name: T(en, hi), about: T(aboutEn, aboutHi), active: true, sections: sections, documents: documents }; }
  var idDoc = D('identity', 'Identity proof seen (type noted, no number kept)', 'पहचान प्रमाण देखा (प्रकार दर्ज, संख्या नहीं)');
  var addressDoc = D('address', 'Address proof seen', 'पते का प्रमाण देखा');
  var consentDoc = D('call', 'Details confirmed by phone or in person', 'विवरण की फ़ोन या प्रत्यक्ष पुष्टि');

  AS.seed.regForms = [
    form('acharya', 'Acharya', 'आचार्य', 'For learned Acharyas who lead Anushthan, Yagya and Paath.', 'अनुष्ठान, यज्ञ और पाठ का नेतृत्व करने वाले विद्वान आचार्यों के लिए।', clergy('acharya'),
      [idDoc, addressDoc, D('qualification', 'Qualification certificates or Gurukul letter seen', 'योग्यता प्रमाणपत्र या गुरुकुल पत्र देखा'), D('reference', 'A reference was contacted', 'संदर्भ से संपर्क किया'), consentDoc]),
    form('priest', 'Priest (Pujari / Pandit)', 'पुजारी (पंडित)', 'For priests and Pandits who perform Pooja, Paath, Jaap, Havan or Katha.', 'पूजा, पाठ, जाप, हवन या कथा करने वाले पुजारी और पंडितों के लिए।', clergy('priest'),
      [idDoc, addressDoc, D('qualification', 'Training or experience proof seen', 'प्रशिक्षण या अनुभव प्रमाण देखा', false), D('reference', 'A reference was contacted', 'संदर्भ से संपर्क किया'), consentDoc]),
    form('hotel', 'Hotel and stay vendor', 'होटल और आवास विक्रेता', 'Hotels, Dharamshalas and guest houses, with rooms, facilities and food.', 'होटल, धर्मशाला और अतिथि गृह, कमरे, सुविधाएँ और भोजन सहित।', hotel,
      [idDoc, D('business', 'Business registration seen', 'व्यवसाय पंजीकरण देखा'), D('stay_licence', 'Stay licence and fire safety papers checked', 'आवास लाइसेंस और अग्नि सुरक्षा पत्र जाँचे'), D('fssai', 'FSSAI licence checked, if food is served', 'भोजन हो तो FSSAI लाइसेंस जाँचा'), D('visit', 'Property visit or photographs checked', 'स्थल निरीक्षण या फ़ोटो जाँचे'), consentDoc]),
    form('taxi', 'Taxi and transport service', 'टैक्सी और परिवहन सेवा', 'Cars, tempo travellers and buses with rates, permits and drivers.', 'कार, टेम्पो ट्रैवलर और बस, दरें, परमिट और चालक सहित।', taxi,
      [idDoc, D('business', 'Business registration seen', 'व्यवसाय पंजीकरण देखा'), D('permits', 'Vehicle registration, permits, insurance and fitness checked', 'वाहन पंजीकरण, परमिट, बीमा और फ़िटनेस जाँचे'), D('licences', 'Driver licences and police verification checked', 'चालक लाइसेंस और पुलिस सत्यापन जाँचे'), consentDoc]),
    form('samagri', 'Pujan Samagri supplier', 'पूजन सामग्री आपूर्तिकर्ता', 'Shops and suppliers of Pooja and Havan material.', 'पूजा और हवन सामग्री की दुकानें और आपूर्तिकर्ता।', samagri,
      [idDoc, D('business', 'Shop or business registration seen', 'दुकान या व्यवसाय पंजीकरण देखा'), D('food_licence', 'FSSAI checked, if food items are supplied', 'खाद्य वस्तु हो तो FSSAI जाँचा', false), D('sample', 'Sample material or shop checked', 'नमूना सामग्री या दुकान जाँची'), consentDoc]),
    form('temple', 'Temple coordinator', 'मंदिर समन्वयक', 'People who coordinate Seva and Anushthan at a temple.', 'मंदिर में सेवा और अनुष्ठान का समन्वय करने वाले।', temple,
      [idDoc, D('authority', 'Temple permission letter checked with the temple office', 'मंदिर अनुमति पत्र की कार्यालय से पुष्टि'), D('temple_office', 'Seva list and charges confirmed with the temple office', 'सेवा सूची और शुल्क की कार्यालय से पुष्टि'), consentDoc])
  ];

  /* the office is told that an application has arrived; the notice carries nothing from it */
  AS.seed.templates.registration = T('A new registration application is waiting for review.', 'एक नया पंजीकरण आवेदन जाँच की प्रतीक्षा में है।');

  /* ---------- checks on the forms the admin may change ---------- */
  AS.REG_TYPES = ['text', 'longtext', 'integer', 'decimal', 'date', 'time', 'yesno', 'single', 'multi', 'phone', 'email', 'table'];
  /* no question may ask for these */
  var FORBIDDEN = /aadhaar number|aadhar number|aadhaar no|aadhar no|आधार (संख्या|नंबर|क्रमांक)|\bpan (number|no\b)|पैन (संख्या|नंबर)|bank account|account number|बैंक खाता|\bifsc\b|\botp\b|password|पासवर्ड|\bcvv\b|card number|कार्ड (संख्या|नंबर)|(driving )?licen[cs]e number of (the )?driver|номер (паспорта|карты|счёта|счета)|банковск|пароль|contraseña|cuenta bancaria|número de (tarjeta|cuenta)|mot de passe|compte bancaire|numéro de (carte|compte)|\biban\b/i;
  AS.regForbidden = function (label) { return FORBIDDEN.test(Object.keys(label).map(function (x) { return String(label[x] || ''); }).join(' | ')); };

  AS.regChecks = function (c, err, label) {
    var forms = c.regForms;
    if (!Array.isArray(forms)) { err('chk_file', 'registration forms'); return; }
    AS.seed.regForms.forEach(function (need) { if (!forms.some(function (f) { return f.id === need.id; })) err('chk_reg_form', need.id); });
    var idOk = AS.cfg.isId;
    function options(f, at) {
      if (f.type !== 'single' && f.type !== 'multi') return;
      if (f.list) { if (!c.lists[f.list]) err('chk_reg_options', at); return; }
      if (!Array.isArray(f.options) || !f.options.length) { err('chk_reg_options', at); return; }
      var seen = {};
      f.options.forEach(function (o) { if (!idOk(o.id) || seen['$' + o.id]) err('chk_reg_options', at); seen['$' + o.id] = true; label(o.label, at); });
    }
    function field(f, at, inTable) {
      if (!f || !idOk(f.id) || AS.REG_TYPES.indexOf(f.type) < 0 || (inTable && f.type === 'table')) { err('chk_reg_field', at); return; }
      label(f.label, at);
      if (AS.regForbidden(f.label)) err('chk_reg_forbidden', at);
      options(f, at);
      if (f.type === 'table') {
        if (!Array.isArray(f.columns) || !f.columns.length) err('chk_reg_field', at);
        else f.columns.forEach(function (col) { field(col, at + ' ' + (col && col.id), true); });
      }
    }
    forms.forEach(function (form_) {
      if (!form_ || !idOk(form_.id) || !Array.isArray(form_.sections) || !Array.isArray(form_.documents)) { err('chk_reg_form', form_ && form_.id); return; }
      var at = 'form ' + form_.id, seen = {}, byId = {};
      label(form_.name, at);
      form_.sections.forEach(function (s) {
        label(s.title, at + ' ' + s.id);
        s.fields.forEach(function (f) {
          if (seen['$' + f.id]) err('chk_dup_id', at + ' ' + f.id);
          seen['$' + f.id] = true; byId['$' + f.id] = f;
          field(f, at + ' ' + f.id, false);
        });
      });
      /* an application cannot work without a name and a way to reach the applicant */
      ['name', 'phone'].forEach(function (k) { var f = byId['$' + k]; if (!f || !f.active || !f.required) err('chk_reg_core', at + ' ' + k); });
      var docs = {};
      form_.documents.forEach(function (d) { if (!idOk(d.id) || docs['$' + d.id]) err('chk_dup_id', at + ' ' + d.id); docs['$' + d.id] = true; label(d.label, at + ' ' + d.id); });
    });
  };
})();

;
/* ===== engine.js ===== */
/* Parameter engine. Everything the admin can change is one "configuration":
   lists, services, booking fields, conditions, feature switches and text changes.
   Admin edits a DRAFT. Publishing makes a numbered version that devotee screens read.
   DEMO: kept on this device only. With the database (supabase/), versions are shared by everyone.
   No admin text is ever run as code. */
(function () {
  'use strict';
  var AS = window.AS;
  function T(en, hi) { return { en: en, hi: hi }; }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  var ID = /^[a-z][a-z0-9_-]{0,40}$/;
  var RESERVED = ['constructor', 'prototype', 'hasownproperty', 'tostring', 'valueof'];
  var TYPES = ['text', 'longtext', 'integer', 'decimal', 'date', 'time', 'yesno', 'single', 'multi', 'phone', 'email'];
  var OPS = ['eq', 'neq', 'in', 'notin', 'gt', 'lt', 'empty', 'notempty'];
  var EFFECTS = ['show', 'hide', 'require'];
  var STAGES = 12; /* stages that have a working form in this version */
  var FORMAT = 13;
  var SCALES = ['fixed', 'per_day', 'per_performer', 'per_participant', 'per_block'];
  var SPECIAL = ['service', 'mantra', 'paath', 'temple']; /* answer types whose choices come from their own library */
  var SPECIAL_ID = { service: 'service', mantra: 'mantra', paath: 'paath_text', temple: 'temple' };
  var VENUES = ['temples', 'hotels', 'foodPackages', 'vehicles'];
  var CONTENT = ['activities', 'festivals', 'media'];
  var MONEY = ['priceRules'];
  var KEEP_VERSIONS = 15, KEEP_AUDIT = 200;
  var SWITCHES = ['temples', 'online', 'priests', 'stay', 'packages', 'festival', 'reviews', 'darshan', 'livepooja', 'video'];

  /* ---------- default configuration ---------- */
  function opt(id, en, hi, extra) {
    var o = { id: id, label: T(en, hi), active: true };
    if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }
  function list(en, hi, options, extra) {
    var l = { label: T(en, hi), system: true, options: options };
    if (extra) Object.keys(extra).forEach(function (k) { l[k] = extra[k]; });
    return l;
  }

  function seedLists() {
    var languages = [['sanskrit', 'Sanskrit', 'संस्कृत'], ['hindi', 'Hindi', 'हिंदी'], ['english', 'English', 'अंग्रेज़ी'], ['gujarati', 'Gujarati', 'गुजराती'], ['marathi', 'Marathi', 'मराठी'],
      ['bengali', 'Bengali', 'बांग्ला'], ['tamil', 'Tamil', 'तमिल'], ['telugu', 'Telugu', 'तेलुगु'], ['kannada', 'Kannada', 'कन्नड़'], ['malayalam', 'Malayalam', 'मलयालम'], ['punjabi', 'Punjabi', 'पंजाबी']];
    function langs() { return languages.map(function (x) { return opt(x[0], x[1], x[2]); }); }
    var people = langs().filter(function (o) { return o.id !== 'sanskrit'; });
    var mantra = langs().filter(function (o) { return o.id !== 'english'; });
    mantra.push(opt('as_tradition', 'As the tradition prescribes', 'परंपरा के अनुसार'));
    return {
      modes: list('Booking modes', 'बुकिंग माध्यम', [opt('online', 'Online', 'ऑनलाइन'), opt('home', 'At home', 'घर पर'), opt('temple', 'At a temple', 'मंदिर में'), opt('other', 'Other venue', 'अन्य स्थान')]),
      ritual_types: list('Nature of Pooja', 'पूजा की प्रकृति', [opt('satvik', 'Satvik', 'सात्विक'), opt('rajasik', 'Rajasik', 'राजसिक'), opt('tantrik', 'Tantrik / Tantrikokta', 'तांत्रिक / तंत्रोक्त')]),
      ritual_modes: list('Ritual modes', 'अनुष्ठान का प्रकार', [opt('pooja', 'Pooja', 'पूजा'), opt('vidhan', 'Vidhan (prescribed rite)', 'विधान'), opt('paath', 'Paath', 'पाठ'), opt('jaap', 'Jaap', 'जाप'), opt('havan', 'Havan', 'हवन'), opt('yagya', 'Yagya', 'यज्ञ'), opt('katha', 'Katha', 'कथा'), opt('combined', 'Combined Anushthan', 'संयुक्त अनुष्ठान'), opt('custom', 'Customised Anushthan', 'विशेष अनुष्ठान')]),
      languages_people: list('Languages for people', 'लोगों की भाषाएँ', people),
      languages_mantra: list('Mantra and Paath languages', 'मंत्र और पाठ की भाषाएँ', mantra),
      video: list('Video platforms', 'वीडियो माध्यम', [opt('meet', 'Google Meet', 'गूगल मीट'), opt('zoom', 'Zoom', 'ज़ूम'), opt('whatsapp', 'WhatsApp video', 'व्हाट्सऐप वीडियो'), opt('no_preference', 'No preference', 'कोई वरीयता नहीं')]),
      countries: list('Countries', 'देश', [opt('in', 'India', 'भारत'), opt('other_country', 'Other country', 'अन्य देश')]),
      states: list('States', 'राज्य', [['gj', 'Gujarat', 'गुजरात'], ['mh', 'Maharashtra', 'महाराष्ट्र'], ['up', 'Uttar Pradesh', 'उत्तर प्रदेश'], ['mp', 'Madhya Pradesh', 'मध्य प्रदेश'], ['rj', 'Rajasthan', 'राजस्थान'], ['dl', 'Delhi', 'दिल्ली'], ['jh', 'Jharkhand', 'झारखंड'], ['as', 'Assam', 'असम'], ['ap', 'Andhra Pradesh', 'आंध्र प्रदेश'], ['ka', 'Karnataka', 'कर्नाटक']].map(function (x) { return opt(x[0], x[1], x[2], { parent: 'in' }); }), { parentList: 'countries' }),
      cities: list('Cities', 'शहर', [['ahmedabad', 'gj', 'Ahmedabad', 'अहमदाबाद'], ['surat', 'gj', 'Surat', 'सूरत'], ['mumbai', 'mh', 'Mumbai', 'मुंबई'], ['pune', 'mh', 'Pune', 'पुणे'], ['varanasi', 'up', 'Varanasi', 'वाराणसी'], ['ayodhya', 'up', 'Ayodhya', 'अयोध्या'], ['ujjain', 'mp', 'Ujjain', 'उज्जैन'], ['indore', 'mp', 'Indore', 'इंदौर'], ['jaipur', 'rj', 'Jaipur', 'जयपुर'], ['new_delhi', 'dl', 'New Delhi', 'नई दिल्ली'], ['omkareshwar', 'mp', 'Omkareshwar', 'ओंकारेश्वर'], ['nashik', 'mh', 'Nashik (Trimbak)', 'नासिक (त्र्यंबक)'], ['somnath', 'gj', 'Somnath (Veraval)', 'सोमनाथ (वेरावल)'], ['deoghar', 'jh', 'Deoghar', 'देवघर'], ['datia', 'mp', 'Datia', 'दतिया'], ['nalkheda', 'mp', 'Nalkheda', 'नलखेड़ा'], ['guwahati', 'as', 'Guwahati', 'गुवाहाटी'], ['vindhyachal', 'up', 'Vindhyachal (Mirzapur)', 'विंध्याचल (मिर्ज़ापुर)'], ['srikalahasti', 'ap', 'Srikalahasti', 'श्रीकालहस्ती'], ['kukke', 'ka', 'Kukke Subrahmanya', 'कुक्के सुब्रह्मण्य']].map(function (x) { return opt(x[0], x[2], x[3], { parent: x[1] }); }), { parentList: 'states' }),
      time_zones: list('Time zones', 'समय क्षेत्र', [opt('asia_kolkata', 'India (Asia/Kolkata)', 'भारत (Asia/Kolkata)'), opt('asia_dubai', 'Gulf (Asia/Dubai)', 'खाड़ी (Asia/Dubai)'), opt('europe_london', 'United Kingdom (Europe/London)', 'ब्रिटेन (Europe/London)'), opt('us_eastern', 'US Eastern (America/New_York)', 'अमेरिका पूर्वी (America/New_York)'), opt('australia_sydney', 'Australia (Australia/Sydney)', 'ऑस्ट्रेलिया (Australia/Sydney)')]),
      day_parts: list('Time of day', 'दिन का समय', [opt('morning', 'Morning', 'सुबह'), opt('afternoon', 'Afternoon', 'दोपहर'), opt('evening', 'Evening', 'शाम')]),
      paath_types: list('Paath schedule', 'पाठ का क्रम', [opt('one_time', 'One-time Paath', 'एक बार पाठ'), opt('daily', 'Daily Paath', 'दैनिक पाठ'), opt('continuous', 'Continuous Paath', 'अखंड पाठ')]),
      paath_extent: list('Paath extent', 'पाठ की सीमा', [opt('complete', 'Complete Paath', 'संपूर्ण पाठ'), opt('partial', 'Partial Paath', 'आंशिक पाठ')]),
      paath_group: list('Paath participants', 'पाठकर्ता', [opt('individual', 'Individual', 'एक पाठकर्ता'), opt('group', 'Group', 'समूह')]),
      jaap_types: list('Jaap types', 'जाप के प्रकार', [opt('vedic', 'Vedic', 'वैदिक'), opt('puranic', 'Puranic', 'पौराणिक'), opt('tantrik', 'Tantrik', 'तांत्रिक', { restricted: true }), opt('beej', 'Beej Mantra', 'बीज मंत्र'), opt('other', 'Other', 'अन्य')]),
      jaap_counts: list('Jaap counts', 'जाप संख्या', [[1008, '1,008'], [5108, '5,108'], [10008, '10,008'], [21000, '21,000'], [51000, '51,000'], [100000, '1,00,000']].map(function (x) { return opt('c' + x[0], x[1], x[1], { value: x[0] }); }).concat([opt('custom', 'Custom number', 'अपनी संख्या')]), { numeric: true }),
      plan_by: list('Duration planning', 'अवधि योजना', [opt('auto', 'Calculate the number of days', 'दिनों की संख्या निकालें'), opt('fixed', 'I have a fixed number of days', 'दिनों की संख्या तय है')]),
      weekdays: list('Days of the week', 'सप्ताह के दिन', [opt('sun', 'Sunday', 'रविवार'), opt('mon', 'Monday', 'सोमवार'), opt('tue', 'Tuesday', 'मंगलवार'), opt('wed', 'Wednesday', 'बुधवार'), opt('thu', 'Thursday', 'गुरुवार'), opt('fri', 'Friday', 'शुक्रवार'), opt('sat', 'Saturday', 'शनिवार')]),
      samagri_arrangement: list('Samagri arrangement', 'सामग्री व्यवस्था', [opt('app', 'Arrange all Samagri for me', 'पूरी सामग्री की व्यवस्था करें'), opt('customer', 'I will provide the Samagri', 'सामग्री मैं दूँगा/दूँगी'), opt('partial', 'Partly me, partly arranged', 'कुछ मेरी, कुछ आपकी व्यवस्था')]),
      samagri_tiers: list('Samagri packages', 'सामग्री पैकेज', [opt('basic', 'Basic', 'सामान्य'), opt('premium', 'Premium', 'उत्तम'), opt('custom', 'Custom', 'अपनी पसंद')]),
      completion_rites: list('Completion rituals', 'समापन अनुष्ठान', [opt('havan', 'Havan', 'हवन'), opt('tarpan', 'Tarpan', 'तर्पण'), opt('marjan', 'Marjan', 'मार्जन'), opt('purnahuti', 'Purnahuti', 'पूर्णाहुति')]),
      units: list('Units', 'इकाइयाँ', [opt('piece', 'piece', 'नग'), opt('set', 'set', 'सेट'), opt('pack', 'pack', 'पैकेट'), opt('bundle', 'bundle', 'गट्ठा'), opt('g', 'g', 'ग्राम'), opt('kg', 'kg', 'किलो'), opt('litre', 'litre', 'लीटर')]),
      pro_roles: list('Team roles', 'दल की भूमिकाएँ', [opt('main_priest', 'Main Priest', 'मुख्य पुजारी'), opt('support_pandit', 'Supporting Pandit', 'सहायक पंडित'), opt('chief_acharya', 'Chief Acharya', 'मुख्य आचार्य'), opt('support_acharya', 'Supporting Acharya', 'सहायक आचार्य'), opt('paath_specialist', 'Paath specialist', 'पाठ विशेषज्ञ'), opt('jaap_specialist', 'Jaap performer', 'जाप साधक'), opt('havan_specialist', 'Havan / Yagya specialist', 'हवन / यज्ञ विशेषज्ञ'), opt('tantrik_practitioner', 'Specialised Tantrik practitioner', 'विशेष तांत्रिक साधक'), opt('katha_vachak', 'Katha Vachak', 'कथा वाचक'), opt('assistant', 'Assistant', 'सहायक')]),
      designations: list('Designations', 'पद', [opt('priest', 'Priest', 'पुजारी'), opt('acharya', 'Acharya', 'आचार्य'), opt('specialist', 'Specialist', 'विशेषज्ञ')]),
      qualification_types: list('Qualification types', 'योग्यता के प्रकार', [opt('shastri', 'Shastri', 'शास्त्री'), opt('acharya_degree', 'Acharya', 'आचार्य'), opt('vidya_varidhi', 'Vidya Varidhi', 'विद्या वारिधि'), opt('gurukul', 'Gurukul training', 'गुरुकुल शिक्षा'), opt('other', 'Other', 'अन्य')]),
      specialisations: list('Specialisations', 'विशेषज्ञता', [opt('veda', 'Veda', 'वेद'), opt('jyotish', 'Jyotish', 'ज्योतिष'), opt('karmakand', 'Karma Kand', 'कर्मकांड'), opt('tantra', 'Tantra', 'तंत्र'), opt('paath', 'Paath', 'पाठ')]),
      stay_options: list('Accommodation', 'ठहरने की व्यवस्था', [opt('none', 'No accommodation required', 'ठहरने की आवश्यकता नहीं'), opt('self', 'I will arrange my own hotel', 'होटल मैं स्वयं तय करूँगा/करूँगी'), opt('app', 'Arrange hotel booking for me', 'मेरे लिए होटल की व्यवस्था करें')]),
      room_categories: list('Room categories', 'कमरे की श्रेणी', [opt('standard', 'Standard', 'सामान्य'), opt('deluxe', 'Deluxe', 'डीलक्स'), opt('premium', 'Premium', 'प्रीमियम'), opt('suite', 'Suite', 'सुइट')]),
      hotel_stars: list('Hotel category', 'होटल श्रेणी', [2, 3, 4, 5].map(function (n) { return opt('star' + n, n + ' Star', n + ' सितारा', { value: n }); }), { numeric: true }),
      meal_plans: list('Hotel meal plans', 'होटल भोजन योजना', [opt('room_only', 'Room only', 'केवल कमरा', { includes: [] }), opt('breakfast', 'Breakfast', 'नाश्ता सहित', { includes: ['breakfast'] }), opt('half_board', 'Half board (breakfast and dinner)', 'हाफ़ बोर्ड (नाश्ता और रात्रि भोजन)', { includes: ['breakfast', 'dinner'] }), opt('full_board', 'Full board (all meals)', 'फ़ुल बोर्ड (सभी भोजन)', { includes: ['breakfast', 'lunch', 'dinner'] })]),
      food_options: list('Food arrangement', 'भोजन व्यवस्था', [opt('self', 'Self-arranged food', 'भोजन की व्यवस्था स्वयं'), opt('app', 'Arrange food for me', 'मेरे लिए भोजन की व्यवस्था करें'), opt('hotel_plan', 'Hotel meal plan', 'होटल भोजन योजना'), opt('temple_food', 'Temple or Ashram food', 'मंदिर या आश्रम का भोजन'), opt('satvik', 'Special Satvik Bhojan', 'विशेष सात्विक भोजन')]),
      meals: list('Meals', 'भोजन के समय', [opt('breakfast', 'Breakfast', 'नाश्ता'), opt('lunch', 'Lunch', 'दोपहर का भोजन'), opt('dinner', 'Dinner', 'रात्रि भोजन')]),
      food_kinds: list('Food package kinds', 'भोजन पैकेज के प्रकार', [opt('basic_satvik', 'Basic Satvik', 'सामान्य सात्विक'), opt('premium_satvik', 'Premium Satvik', 'उत्तम सात्विक'), opt('fasting', 'Fasting meal', 'फलाहार'), opt('custom', 'Custom', 'अपनी योजना')]),
      travel_options: list('Local travel', 'स्थानीय यात्रा', [opt('none', 'No travel required', 'यात्रा की आवश्यकता नहीं'), opt('self', 'Self-arranged travel', 'यात्रा की व्यवस्था स्वयं'), opt('app', 'Arrange travel for me', 'मेरे लिए यात्रा की व्यवस्था करें')]),
      trip_types: list('Trip type', 'यात्रा का प्रकार', [opt('round', 'Round trip', 'आना-जाना'), opt('one_way', 'One way', 'एक तरफ़')]),
      intercity_modes: list('Intercity travel', 'अंतर-शहर यात्रा', [opt('train', 'Train', 'रेल'), opt('flight', 'Flight', 'हवाई जहाज़'), opt('road', 'Road', 'सड़क')]),
      vehicle_types: list('Vehicle types', 'वाहन प्रकार', [opt('sedan', 'Sedan', 'सेडान'), opt('suv', 'SUV', 'एसयूवी'), opt('premium_car', 'Premium Car', 'प्रीमियम कार'), opt('tempo', 'Tempo Traveller', 'टेम्पो ट्रैवलर'), opt('mini_bus', 'Mini Bus', 'मिनी बस'), opt('bus', 'Bus', 'बस')]),
      service_tiers: list('Packages', 'पैकेज', [opt('basic', 'Basic', 'बेसिक'), opt('premium', 'Premium', 'प्रीमियम')]),
      grades: list('Priest and Acharya grades', 'पुजारी और आचार्य श्रेणी', [opt('aaa', 'AAA', 'AAA'), opt('aa', 'AA', 'AA'), opt('a', 'A', 'A')]),
      id_types: list('Identity proof types', 'पहचान प्रमाण के प्रकार', [opt('aadhaar', 'Aadhaar (masked copy)', 'आधार (मास्क की हुई प्रति)'), opt('pan', 'PAN card', 'पैन कार्ड'), opt('passport', 'Passport', 'पासपोर्ट'), opt('voter', 'Voter ID', 'मतदाता पहचान पत्र'), opt('driving', 'Driving licence', 'ड्राइविंग लाइसेंस'), opt('later', 'I will give it later', 'बाद में दूँगा/दूँगी')]),
      special_rites: list('Special Anushthan rituals', 'विशेष अनुष्ठान के विधान', AS.seed.specialRites.map(function (x) { return opt(x.id, x.en, x.hi, { parent: x.parent }); }), { parentServices: true }),
      team_methods: list('Ways to choose a team', 'दल चुनने के तरीके', [opt('choose', 'I will choose the people', 'व्यक्ति मैं चुनूँगा/चुनूँगी'), opt('any', 'Any available verified person', 'कोई भी उपलब्ध सत्यापित व्यक्ति'), opt('recommend', 'Recommend suitable people', 'उपयुक्त व्यक्ति सुझाएँ'), opt('senior', 'I want a senior Acharya', 'मुझे वरिष्ठ आचार्य चाहिए'), opt('full_team', 'Arrange the complete team', 'पूरा दल तय करें')])
    };
  }

  function field(id, step, type, en, hi, extra) {
    var f = { id: id, step: step, type: type, label: T(en, hi), required: false, locked: false, system: true, active: true, sensitive: false, modes: [], categories: [], services: [] };
    if (extra) Object.keys(extra).forEach(function (k) { f[k] = extra[k]; });
    return f;
  }
  var REQ = { required: true };
  function seedFields() {
    var fields = [
      field('service', 1, 'service', 'Service', 'सेवा', { required: true, locked: true }),
      field('package_tier', 1, 'single', 'Choose the package', 'पैकेज चुनें', { list: 'service_tiers' }),
      field('marriage_age_ack', 1, 'yesno', 'Are both bride and groom of legal marriage age and consenting?', 'क्या वधू और वर दोनों विवाह की क़ानूनी आयु के हैं और सहमत हैं?', { mustBeYes: true, help: T('In India the bride must be at least 18 and the groom at least 21. A Vivah is not booked otherwise.', 'भारत में वधू कम से कम 18 और वर कम से कम 21 वर्ष का होना चाहिए। अन्यथा विवाह बुक नहीं होता।') }),
      field('mahavidya_ack', 1, 'yesno', 'Do you understand that this is devotional worship, not Tantric Diksha or initiation-based Sadhana?', 'क्या आप समझते हैं कि यह भक्ति-उपासना है, तांत्रिक दीक्षा या दीक्षा-आधारित साधना नहीं?', { mustBeYes: true, help: T('Initiation and restricted practices are not booked or taught through this app.', 'दीक्षा और प्रतिबंधित साधनाएँ इस ऐप से न बुक होती हैं न सिखाई जाती हैं।') }),
      field('special_rite', 1, 'single', 'Which ritual do you wish?', 'आप कौन सा अनुष्ठान चाहते हैं?', { list: 'special_rites', dependsOn: 'service', help: T('The list depends on the category you chose. Ritual names are shown in English and Hindi.', 'सूची चुनी हुई श्रेणी पर निर्भर है। अनुष्ठानों के नाम अंग्रेज़ी और हिंदी में हैं।') }),
      field('special_ack', 1, 'yesno', 'Do you understand that no result is promised, no ritual is compulsory, and it does not replace medical, legal or financial help?', 'क्या आप समझते हैं कि किसी फल का वादा नहीं है, कोई अनुष्ठान अनिवार्य नहीं है, और यह चिकित्सा, क़ानूनी या वित्तीय सहायता का विकल्प नहीं है?', { mustBeYes: true }),
      field('purpose', 1, 'text', 'Purpose of the Pooja (optional)', 'पूजा का प्रयोजन (वैकल्पिक)', { maxLength: 150, sensitive: true }),
      field('mode', 2, 'single', 'How should it be performed?', 'अनुष्ठान किस माध्यम से हो?', { required: true, locked: true, list: 'modes', filterBy: 'modes' }),
      field('video_platform', 2, 'single', 'Preferred video platform', 'पसंदीदा वीडियो माध्यम', { list: 'video' }),
      field('access_notes', 2, 'longtext', 'Access to the home (floor, lift, parking, entry)', 'घर तक पहुँच (मंज़िल, लिफ़्ट, पार्किंग, प्रवेश)', { maxLength: 400 }),
      field('travel_note', 2, 'text', 'Nearest station or local travel note', 'निकटतम स्टेशन या स्थानीय यात्रा जानकारी', { maxLength: 150 }),
      field('temple', 2, 'temple', 'Temple', 'मंदिर', { required: true }),
      field('venue_permission', 2, 'yesno', 'Do you have permission to use this venue?', 'क्या इस स्थान के उपयोग की अनुमति आपके पास है?', REQ),
      field('lang_contact', 3, 'single', 'Language for talking with you', 'आपसे बातचीत की भाषा', { required: true, list: 'languages_people' }),
      field('lang_priest', 3, 'single', 'Priest’s preferred language', 'पुजारी की पसंदीदा भाषा', { required: true, list: 'languages_people' }),
      field('lang_mantra', 3, 'single', 'Mantra / Paath language', 'मंत्र / पाठ की भाषा', { required: true, list: 'languages_mantra' }),
      field('lang_explain', 3, 'single', 'Language for explanation', 'विधि समझाने की भाषा', { required: true, list: 'languages_people' }),
      field('booker_id', 3, 'single', 'Identity proof of the person booking (optional now)', 'बुकिंग करने वाले का पहचान प्रमाण (अभी वैकल्पिक)', { list: 'id_types', help: T('Only the type is noted. No ID number is asked and nothing is uploaded. A refund needs identity proof later.', 'केवल प्रकार दर्ज होता है। कोई पहचान संख्या नहीं माँगी जाती और कुछ अपलोड नहीं होता। धन वापसी के समय पहचान प्रमाण आवश्यक होगा।') }),
      field('booker_id_own', 3, 'yesno', 'Is that ID in the name of the person booking?', 'क्या वह पहचान पत्र बुकिंग करने वाले के नाम पर है?', {}),
      field('country', 4, 'single', 'Country', 'देश', { required: true, list: 'countries' }),
      field('time_zone', 4, 'single', 'Your time zone', 'आपका समय क्षेत्र', { required: true, list: 'time_zones' }),
      field('state', 4, 'single', 'State / Province', 'राज्य / प्रांत', { list: 'states', dependsOn: 'country' }),
      field('city', 4, 'single', 'City', 'शहर', { list: 'cities', dependsOn: 'state' }),
      field('city_other', 4, 'text', 'City (if not in the list)', 'शहर (यदि सूची में न हो)', { maxLength: 80 }),
      field('district', 4, 'text', 'District', 'ज़िला', { maxLength: 80 }),
      field('postal_code', 4, 'text', 'PIN / Postal code', 'पिन / डाक कोड', { maxLength: 12 }),
      field('address', 4, 'longtext', 'Complete address', 'पूरा पता', { maxLength: 400, sensitive: true }),
      field('landmark', 4, 'text', 'Landmark', 'पहचान स्थल', { maxLength: 150, sensitive: true }),
      field('map_link', 4, 'text', 'Map link or pin (optional)', 'नक्शे का लिंक या पिन (वैकल्पिक)', { maxLength: 300, sensitive: true }),
      field('pref_date', 5, 'date', 'Preferred date', 'पसंदीदा तारीख़', { required: true, minToday: true }),
      field('alt_date', 5, 'date', 'Alternative date', 'वैकल्पिक तारीख़', { minToday: true, differsFrom: 'pref_date' }),
      field('day_part', 5, 'single', 'Time of day', 'दिन का समय', { list: 'day_parts' }),
      field('start_time', 5, 'time', 'Preferred start time', 'पसंदीदा आरंभ समय'),
      field('end_time', 5, 'time', 'Preferred end time', 'पसंदीदा समाप्ति समय', { afterField: 'start_time' }),
      field('flexible', 5, 'yesno', 'Is your timing flexible?', 'क्या समय में लचीलापन है?'),
      field('muhurat', 5, 'yesno', 'Is a Muhurat required?', 'क्या मुहूर्त आवश्यक है?', REQ),
      field('muhurat_consult', 5, 'yesno', 'Do you want a consultation for the Muhurat?', 'क्या मुहूर्त के लिए परामर्श चाहिए?', REQ),
      field('ritual_type', 6, 'single', 'Nature of Pooja (tradition or category)', 'पूजा की प्रकृति (परंपरा या श्रेणी)', { required: true, list: 'ritual_types', filterBy: 'ritualTypes' }),
      field('restricted_ack', 6, 'yesno', 'Do you accept that this needs review and a verified practitioner?', 'क्या आप मानते हैं कि इसके लिए जाँच और सत्यापित साधक आवश्यक है?', { mustBeYes: true }),
      field('ritual_mode', 6, 'single', 'Mode of Anushthan', 'अनुष्ठान का प्रकार', { required: true, locked: true, list: 'ritual_modes', filterBy: 'ritualModes' }),
      field('includes_jaap', 6, 'yesno', 'Does it include Jaap?', 'क्या इसमें जाप शामिल है?', REQ),
      field('includes_paath', 6, 'yesno', 'Does it include Paath?', 'क्या इसमें पाठ शामिल है?', REQ),
      field('paath_text', 6, 'paath', 'Scripture', 'धर्मग्रंथ', {}),
      field('paath_type', 6, 'single', 'Paath schedule', 'पाठ का क्रम', { required: true, list: 'paath_types' }),
      field('paath_extent', 6, 'single', 'Complete or partial', 'संपूर्ण या आंशिक', { required: true, list: 'paath_extent' }),
      field('paath_sections', 6, 'text', 'Which sections?', 'कौन से अध्याय?', { required: true, maxLength: 200 }),
      field('paath_group', 6, 'single', 'Individual or group Paath', 'एकल या सामूहिक पाठ', { list: 'paath_group' }),
      field('paath_count', 6, 'integer', 'Number of recitations', 'पाठ की संख्या', { min: 1, max: 1008 }),
      field('anushthan_days', 6, 'integer', 'Number of days', 'दिनों की संख्या', { required: true, min: 1, max: 365 }),
      field('daily_schedule', 6, 'longtext', 'Daily schedule you have in mind', 'आपके विचार में प्रतिदिन का क्रम', { maxLength: 500 }),
      field('custom_description', 6, 'longtext', 'Describe the Anushthan you want', 'इच्छित अनुष्ठान का विवरण', { required: true, maxLength: 800 }),
      field('jaap_type', 7, 'single', 'Jaap type', 'जाप का प्रकार', { list: 'jaap_types' }),
      field('mantra', 7, 'mantra', 'Mantra (leave empty if you want guidance)', 'मंत्र (मार्गदर्शन चाहिए तो खाली छोड़ें)', {}),
      field('jaap_count', 7, 'single', 'Total Jaap count', 'कुल जाप संख्या', { required: true, list: 'jaap_counts' }),
      field('jaap_custom', 7, 'integer', 'Enter the total count', 'कुल संख्या लिखें', { required: true, min: 1, max: 100000000 }),
      field('perform_count', 8, 'integer', 'Number of Jaap performers', 'जाप करने वालों की संख्या', { required: true, min: 1, max: 101 }),
      field('hours_per_day', 8, 'decimal', 'Effective hours each day (without breaks)', 'प्रतिदिन प्रभावी घंटे (विश्राम छोड़कर)', { required: true, min: 0.5, max: 24 }),
      field('plan_by', 8, 'single', 'How should days be planned?', 'दिनों की योजना कैसे बने?', { required: true, list: 'plan_by' }),
      field('fixed_days', 8, 'integer', 'Number of days for the Jaap', 'जाप के दिनों की संख्या', { required: true, min: 1, max: 1000 }),
      field('skip_weekdays', 8, 'multi', 'Weekdays without Jaap (optional)', 'जिन वारों को जाप न हो (वैकल्पिक)', { list: 'weekdays' }),
      field('samagri_arrangement', 9, 'single', 'Who arranges the Samagri?', 'सामग्री की व्यवस्था कौन करेगा?', { required: true, list: 'samagri_arrangement' }),
      field('samagri_tier', 9, 'single', 'Samagri package', 'सामग्री पैकेज', { required: true, list: 'samagri_tiers' }),
      field('participants', 9, 'integer', 'Number of participants (optional)', 'प्रतिभागियों की संख्या (वैकल्पिक)', { min: 1, max: 1000 }),
      field('team_method', 10, 'single', 'How should the priest team be chosen?', 'पंडित दल कैसे चुना जाए?', { required: true, list: 'team_methods' }),
      field('team_note', 10, 'longtext', 'Any wish about the team (optional)', 'दल के बारे में कोई इच्छा (वैकल्पिक)', { maxLength: 300, sensitive: true }),
      field('stay_need', 11, 'single', 'Do you require accommodation?', 'क्या आपको ठहरने की व्यवस्था चाहिए?', { required: true, list: 'stay_options' }),
      field('self_hotel_name', 11, 'text', 'Name of your hotel', 'आपके होटल का नाम', { required: true, maxLength: 120 }),
      field('self_hotel_address', 11, 'longtext', 'Hotel address (optional)', 'होटल का पता (वैकल्पिक)', { maxLength: 300, sensitive: true }),
      field('self_booking_ref', 11, 'text', 'Your hotel booking reference (optional)', 'आपका होटल बुकिंग क्रमांक (वैकल्पिक)', { maxLength: 60, sensitive: true }),
      field('checkin', 11, 'date', 'Check-in date', 'चेक-इन तारीख़', { required: true, minToday: true }),
      field('checkout', 11, 'date', 'Check-out date', 'चेक-आउट तारीख़', { required: true, minToday: true, afterField: 'checkin' }),
      field('stay_persons', 11, 'integer', 'Number of persons staying', 'ठहरने वालों की संख्या', { required: true, min: 1, max: 500 }),
      field('rooms', 11, 'integer', 'Number of rooms', 'कमरों की संख्या', { required: true, min: 1, max: 200 }),
      field('room_category', 11, 'single', 'Preferred room category (optional)', 'पसंदीदा कमरा श्रेणी (वैकल्पिक)', { list: 'room_categories' }),
      field('hotel_stars', 11, 'single', 'Preferred hotel category (optional)', 'पसंदीदा होटल श्रेणी (वैकल्पिक)', { list: 'hotel_stars' }),
      field('budget', 11, 'decimal', 'Budget per room per night in ₹ (optional)', 'प्रति कमरा प्रति रात बजट ₹ (वैकल्पिक)', { min: 0, max: 10000000 }),
      field('meal_plan', 11, 'single', 'Hotel meal plan', 'होटल भोजन योजना', { required: true, list: 'meal_plans' }),
      field('food_need', 11, 'single', 'How should food be arranged?', 'भोजन की व्यवस्था कैसे हो?', { required: true, list: 'food_options' }),
      field('food_package', 11, 'single', 'Food package', 'भोजन पैकेज', { required: true, list: 'food_kinds' }),
      field('food_persons', 11, 'integer', 'Number of persons for food', 'भोजन करने वालों की संख्या', { required: true, min: 1, max: 5000 }),
      field('food_days', 11, 'integer', 'Number of days with food', 'भोजन के दिनों की संख्या', { required: true, min: 1, max: 365 }),
      field('meals', 11, 'multi', 'Which meals?', 'कौन से भोजन चाहिए?', { required: true, list: 'meals' }),
      field('food_extra', 11, 'yesno', 'Charge a second serving of meals the hotel plan already includes?', 'होटल योजना में शामिल भोजन अतिरिक्त भी चाहिए (शुल्क सहित)?', {}),
      field('fasting_need', 11, 'yesno', 'Is fasting food needed?', 'क्या फलाहार चाहिए?', {}),
      field('food_preference', 11, 'text', 'Food preference (optional)', 'भोजन की पसंद (वैकल्पिक)', { maxLength: 150 }),
      field('food_notes', 11, 'longtext', 'Special dietary instructions (optional)', 'आहार संबंधी विशेष निर्देश (वैकल्पिक)', { maxLength: 400, sensitive: true }),
      field('travel_need', 12, 'single', 'Is local transport required?', 'क्या स्थानीय वाहन चाहिए?', { required: true, list: 'travel_options' }),
      field('pickup', 12, 'text', 'Pickup location', 'लेने का स्थान', { required: true, maxLength: 200, sensitive: true }),
      field('destination', 12, 'text', 'Destination', 'गंतव्य', { required: true, maxLength: 200, sensitive: true }),
      field('pickup_date', 12, 'date', 'Pickup date', 'लेने की तारीख़', { required: true, minToday: true }),
      field('pickup_time', 12, 'time', 'Pickup time', 'लेने का समय', {}),
      field('drop_date', 12, 'date', 'Drop date', 'छोड़ने की तारीख़', { required: true, minToday: true, notBefore: 'pickup_date' }),
      field('passengers', 12, 'integer', 'Number of passengers', 'यात्रियों की संख्या', { required: true, min: 1, max: 500 }),
      field('luggage', 12, 'integer', 'Pieces of luggage', 'सामान के नग', { min: 0, max: 1000 }),
      field('trip_type', 12, 'single', 'Round trip or one way', 'आना-जाना या एक तरफ़', { required: true, list: 'trip_types' }),
      field('stops_count', 12, 'integer', 'Number of extra stops', 'अतिरिक्त पड़ाव की संख्या', { min: 0, max: 30 }),
      field('stops', 12, 'longtext', 'Where are the extra stops? (optional)', 'अतिरिक्त पड़ाव कहाँ हैं? (वैकल्पिक)', { maxLength: 300, sensitive: true }),
      field('distance_km', 12, 'decimal', 'Estimated total distance of the whole trip in km', 'पूरी यात्रा की अनुमानित कुल दूरी (किमी)', { min: 0, max: 100000 }),
      field('waiting_hours', 12, 'integer', 'Expected waiting hours (optional)', 'अनुमानित प्रतीक्षा घंटे (वैकल्पिक)', { min: 0, max: 1000 }),
      field('night_count', 12, 'integer', 'Night halts for the driver (optional)', 'चालक के रात्रि विश्राम (वैकल्पिक)', { min: 0, max: 365 }),
      field('intercity_need', 12, 'yesno', 'Also need train, flight or road travel between cities?', 'क्या शहरों के बीच रेल, हवाई या सड़क यात्रा भी चाहिए?', {}),
      field('intercity_mode', 12, 'single', 'Travel by', 'यात्रा का साधन', { required: true, list: 'intercity_modes' }),
      field('intercity_from', 12, 'text', 'From city', 'किस शहर से', { required: true, maxLength: 80 }),
      field('intercity_to', 12, 'text', 'To city', 'किस शहर तक', { required: true, maxLength: 80 }),
      field('intercity_date', 12, 'date', 'Travel date', 'यात्रा तारीख़', { required: true, minToday: true }),
      field('intercity_persons', 12, 'integer', 'Number of travellers', 'यात्रियों की संख्या', { required: true, min: 1, max: 500 })
    ];
    var perStep = {};
    fields.forEach(function (f) { perStep[f.step] = (perStep[f.step] || 0) + 10; f.order = perStep[f.step]; });
    return fields;
  }

  function seedConditions() {
    function c(id, en, hi, fact, op, value, effects) {
      return { id: id, name: T(en, hi), active: true, match: 'all', tests: [{ fact: fact, op: op, value: value }],
        effects: effects.map(function (e) { return { action: e[0], field: e[1] }; }) };
    }
    function show(ids) { return ids.map(function (i) { return ['show', i]; }); }
    return [
      c('vivah_age', 'Marriage age for Vivah', 'विवाह हेतु आयु', 'service', 'eq', 'vivah-sanskar', show(['marriage_age_ack']).concat([['require', 'marriage_age_ack']])),
      c('mahavidya_public', 'Mahavidya: devotional worship only', 'महाविद्या: केवल भक्ति-उपासना', 'category', 'eq', 'mahavidya', show(['mahavidya_ack']).concat([['require', 'mahavidya_ack']])),
      c('special_fields', 'Special Anushthan: ritual and understanding', 'विशेष अनुष्ठान: विधान और सहमति', 'category', 'eq', 'special', show(['special_rite', 'special_ack']).concat([['require', 'special_rite'], ['require', 'special_ack']])),
      c('id_own', 'Name on the identity proof', 'पहचान पत्र पर नाम', 'booker_id', 'in', ['aadhaar', 'pan', 'passport', 'voter', 'driving'], show(['booker_id_own'])),
      c('online_fields', 'Online details', 'ऑनलाइन विवरण', 'mode', 'eq', 'online', show(['video_platform', 'time_zone'])),
      c('home_fields', 'Home details', 'घर का विवरण', 'mode', 'eq', 'home', show(['access_notes', 'travel_note'])),
      c('temple_fields', 'Temple details', 'मंदिर का विवरण', 'mode', 'eq', 'temple', show(['temple'])),
      c('other_fields', 'Other venue details', 'अन्य स्थान का विवरण', 'mode', 'eq', 'other', show(['venue_permission'])),
      c('place_fields', 'State and city', 'राज्य और शहर', 'mode', 'in', ['online', 'home', 'other'], show(['state', 'city', 'city_other'])),
      c('venue_address', 'Venue address', 'स्थान का पता', 'mode', 'in', ['home', 'other'], show(['district', 'postal_code', 'address', 'landmark', 'map_link']).concat([['require', 'address'], ['require', 'postal_code']])),
      c('muhurat_help', 'Muhurat consultation', 'मुहूर्त परामर्श', 'muhurat', 'eq', 'yes', show(['muhurat_consult'])),
      c('restricted', 'Restricted tradition', 'प्रतिबंधित श्रेणी', 'ritual_type', 'eq', 'tantrik', show(['restricted_ack']).concat([['require', 'restricted_ack']])),
      c('paath_fields', 'Paath settings', 'पाठ सेटिंग', 'ritual_mode', 'eq', 'paath', show(['paath_type', 'paath_extent', 'paath_group', 'paath_count'])),
      c('paath_part', 'Partial Paath', 'आंशिक पाठ', 'paath_extent', 'eq', 'partial', show(['paath_sections'])),
      c('anushthan_fields', 'Anushthan settings', 'अनुष्ठान सेटिंग', 'ritual_mode', 'in', ['combined', 'custom'], show(['anushthan_days', 'daily_schedule'])),
      c('custom_fields_rule', 'Customised Anushthan', 'विशेष अनुष्ठान', 'ritual_mode', 'eq', 'custom', show(['custom_description'])),
      c('combined_parts', 'Parts of a combined Anushthan', 'संयुक्त अनुष्ठान के भाग', 'ritual_mode', 'in', ['combined', 'custom'], show(['includes_jaap', 'includes_paath'])),
      c('paath_text_rule', 'Scripture for Paath', 'पाठ का ग्रंथ', 'ritual_mode', 'eq', 'paath', show(['paath_text'])),
      c('paath_in_combined', 'Paath inside an Anushthan', 'अनुष्ठान में पाठ', 'includes_paath', 'eq', 'yes', show(['paath_text', 'paath_type', 'paath_extent', 'paath_group', 'paath_count'])),
      anyOf('jaap_fields', 'Jaap settings', 'जाप सेटिंग', [['ritual_mode', 'eq', 'jaap'], ['includes_jaap', 'eq', 'yes']], show(['jaap_type', 'mantra', 'jaap_count', 'perform_count', 'hours_per_day', 'plan_by', 'skip_weekdays'])),
      c('jaap_own_count', 'Custom Jaap count', 'अपनी जाप संख्या', 'jaap_count', 'eq', 'custom', show(['jaap_custom'])),
      c('jaap_fixed_days', 'Fixed number of days', 'तय दिन', 'plan_by', 'eq', 'fixed', show(['fixed_days'])),
      c('paath_hours', 'Daily hours for Paath', 'पाठ के दैनिक घंटे', 'paath_type', 'in', ['daily', 'one_time'], show(['hours_per_day'])),
      c('stay_app', 'Hotel arranged by us', 'हमारे द्वारा होटल', 'stay_need', 'eq', 'app', show(['checkin', 'checkout', 'stay_persons', 'rooms', 'room_category', 'hotel_stars', 'budget', 'meal_plan'])),
      c('stay_self', 'Own hotel', 'अपना होटल', 'stay_need', 'eq', 'self', show(['self_hotel_name', 'self_hotel_address', 'self_booking_ref', 'checkin', 'checkout'])),
      c('food_order', 'Food arranged by us', 'हमारे द्वारा भोजन', 'food_need', 'in', ['app', 'satvik'], show(['food_package', 'food_persons', 'food_days', 'meals', 'fasting_need'])),
      c('food_wishes', 'Food wishes', 'भोजन की पसंद', 'food_need', 'in', ['app', 'satvik', 'hotel_plan', 'temple_food'], show(['food_preference', 'food_notes'])),
      allOf('food_twice', 'Hotel plan and our food', 'होटल योजना और हमारा भोजन', [['stay_need', 'eq', 'app'], ['food_need', 'in', ['app', 'satvik']], ['meal_plan', 'in', ['breakfast', 'half_board', 'full_board']]], show(['food_extra'])),
      c('travel_app', 'Transport arranged by us', 'हमारे द्वारा वाहन', 'travel_need', 'eq', 'app', show(['pickup', 'destination', 'pickup_date', 'pickup_time', 'drop_date', 'passengers', 'luggage', 'trip_type', 'stops_count', 'stops', 'distance_km', 'waiting_hours', 'night_count'])),
      c('intercity', 'Intercity travel', 'अंतर-शहर यात्रा', 'intercity_need', 'eq', 'yes', show(['intercity_mode', 'intercity_from', 'intercity_to', 'intercity_date', 'intercity_persons']))
    ];
    function allOf(id, en, hi, tests, effects) {
      var rule = anyOf(id, en, hi, tests, effects);
      rule.match = 'all';
      return rule;
    }
    function anyOf(id, en, hi, tests, effects) {
      var rule = c(id, en, hi, '', '', '', effects);
      rule.match = 'any';
      rule.tests = tests.map(function (x) { return { fact: x[0], op: x[1], value: x[2] }; });
      return rule;
    }
  }

  function emptyPremium() { return { offered: true, minGrade: 'aaa', schedule: [], totalMinutes: 0, sample: false, note: { en: '', hi: '' } }; }
  function premiumFor(s, id) { var p = emptyPremium(); if (own(s.premiumSchedules, id)) { p.schedule = s.premiumSchedules[id]; p.sample = true; } return p; }
  function emptyRitual() { return { steps: [], completion: [], completionDays: 0, minDays: 0, maxDays: 0, maxHours: 0 }; }

  /* Settings saved by an earlier version get the new parts added. Nothing the admin made is removed.
     An admin-made list or field whose key is now used by the app is renamed with "_custom". */
  function upgrade(c) {
    if (!c || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].indexOf(c.format) < 0 || !c.lists || !Array.isArray(c.fields) || !Array.isArray(c.conditions) || !Array.isArray(c.services)) return c;
    var base = seed();
    Object.keys(base.lists).forEach(function (k) {
      if (own(c.lists, k) && !c.lists[k].system) {
        var renamed = k + '_custom';
        c.lists[renamed] = c.lists[k]; delete c.lists[k];
        c.fields.forEach(function (f) { if (f.list === k) f.list = renamed; });
      }
      if (!own(c.lists, k)) c.lists[k] = base.lists[k];
    });
    base.fields.forEach(function (f) {
      var mine = c.fields.filter(function (x) { return x.id === f.id; })[0];
      if (mine && !mine.system) {
        var renamed = f.id + '_custom';
        c.conditions.forEach(function (r) {
          (r.tests || []).forEach(function (t) { if (t.fact === f.id) t.fact = renamed; });
          (r.effects || []).forEach(function (e) { if (e.field === f.id) e.field = renamed; });
        });
        c.fields.forEach(function (x) { ['dependsOn', 'differsFrom', 'afterField'].forEach(function (key) { if (x[key] === f.id) x[key] = renamed; }); });
        mine.id = renamed; mine = null;
      }
      if (!mine) c.fields.push(f);
    });
    base.conditions.forEach(function (r) { if (!c.conditions.some(function (x) { return x.id === r.id; })) c.conditions.push(r); });
    ['mantras', 'paaths', 'items', 'wiki', 'professionals', 'policies', 'templates', 'legal', 'regForms', 'testimonials', 'contact'].concat(VENUES, CONTENT, MONEY).forEach(function (k) { if (!c[k]) c[k] = base[k]; });
    ['holdHours', 'remindDays', 'service', 'refundIds', 'fx'].forEach(function (k) { if (c.policies[k] === undefined) c.policies[k] = base.policies[k]; });
    Object.keys(base.templates).forEach(function (k) { if (!own(c.templates, k)) c.templates[k] = base.templates[k]; });
    /* items had no price before version 0.6; built-in items get the sample price, others stay "by quotation" */
    c.items.forEach(function (i) {
      if (i.price !== undefined) return;
      var from = base.items.filter(function (x) { return x.id === i.id; })[0];
      i.price = from ? from.price : 0;
    });
    /* built-in entries that arrived with a later version are added; existing ones are left as they are */
    function addMissing(mine, from) { from.forEach(function (x) { if (!mine.some(function (y) { return y.id === x.id; })) mine.push(x); }); }
    ['states', 'cities', 'pro_roles', 'ritual_modes'].forEach(function (k) { addMissing(c.lists[k].options, base.lists[k].options); });
    addMissing(c.categories, base.categories);
    addMissing(c.services, base.services);
    SWITCHES.forEach(function (k) { if (c.switches && c.switches[k] === undefined) c.switches[k] = true; });
    /* temples were a plain list before version 0.5. Ones the admin added become draft temple records:
       they are offered again once their details are filled in. */
    if (own(c.lists, 'temples') && c.lists.temples.system) {
      c.lists.temples.options.forEach(function (o) {
        if (c.temples.some(function (x) { return x.id === o.id; })) {
          if (o.active === false) c.temples.filter(function (x) { return x.id === o.id; })[0].active = false;
          return;
        }
        c.temples.push({ id: o.id, name: o.label, about: { en: 'Details to be added.', hi: 'विवरण जोड़ना बाकी है।' }, state: '', city: '', address: '', mapLink: '', rules: { en: 'To be added.', hi: 'जोड़ना बाकी है।' },
          permission: true, closedDays: [], sevas: [], status: 'draft', source: '', verifiedBy: '', verifiedOn: '', active: o.active !== false });
      });
      delete c.lists.temples;
    }
    c.fields.forEach(function (f) { if (f.id === 'temple' && f.system) { f.type = 'temple'; delete f.list; } });
    /* built-in wiki pages that arrived with a later version */
    base.wiki.forEach(function (w) { if (!c.wiki.some(function (x) { return x.id === w.id; })) c.wiki.push(w); });
    c.services.forEach(function (s) {
      var from = base.services.filter(function (x) { return x.id === s.id; })[0];
      if (!s.samagri) s.samagri = from ? from.samagri : [];
      if (!s.ritual) s.ritual = from ? from.ritual : emptyRitual();
      if (!s.team) s.team = from ? from.team : [];
      if (!s.schedule) { s.schedule = from ? from.schedule : []; s.totalMinutes = 0; s.scheduleSample = from ? from.scheduleSample : false; }
      if (!s.premium) s.premium = from ? from.premium : emptyPremium();
    });
    c.professionals.forEach(function (p) {
      if (p.grade !== undefined) return;
      var from = base.professionals.filter(function (x) { return x.id === p.id && p.status === 'demo'; })[0];
      p.grade = from ? from.grade : ''; p.gradeBasis = from ? from.gradeBasis : ''; p.gradedBy = from ? from.gradedBy : ''; p.gradedOn = '';
    });
    /* format 13: the owner removed Antyeshti Sanskaar. In settings saved earlier it is switched off, not
       erased, so earlier bookings keep its name. The built-in wording that counted sixteen is replaced,
       unless the admin had rewritten it. */
    c.services.forEach(function (s) { if (s.id === 'antyeshti-sanskar') s.active = false; });
    c.categories.forEach(function (x) {
      if (x.id === 'sanskar' && x.note && x.note.en === 'The sixteen sanskaras of life') x.note = base.categories.filter(function (y) { return y.id === 'sanskar'; })[0].note;
    });
    c.wiki = c.wiki.map(function (w) {
      return w.id === 'shodash-sanskar' && w.title && w.title.en === 'Shodash Sanskaar: the sixteen sanskaras' ? base.wiki.filter(function (y) { return y.id === w.id; })[0] : w;
    });
    c.format = FORMAT;
    return c;
  }

  var RITUAL_MODES_BY_CATEGORY = { mahavidya: ['pooja', 'combined'], sanskar: ['pooja', 'vidhan'], pooja: ['pooja'], paath: ['paath'], jaap: ['jaap'], anushthan: ['combined', 'custom'], havan: ['havan', 'yagya'], seva: ['pooja'], katha: ['katha'] };
  function seed() {
    var s = AS.seed;
    var switches = {};
    SWITCHES.forEach(function (k) { switches[k] = true; });
    return copy({
      format: FORMAT,
      categories: s.categories.map(function (c) { return { id: c.id, group: c.group, icon: c.icon, name: c.name, note: c.note, active: true }; }),
      services: s.services.map(function (x) {
        /* Tantrik is offered by no service until the admin enables it for a service */
        return { id: x.id, category: x.category, name: x.name, about: x.about, modes: x.modes, ritualModes: x.ritualModes || RITUAL_MODES_BY_CATEGORY[x.category], ritualTypes: ['satvik', 'rajasik'], active: true,
          samagri: (own(s.samagri, x.id) && s.samagri[x.id]) || [], ritual: (own(s.rituals, x.id) && s.rituals[x.id]) || emptyRitual(), team: (own(s.teams, x.id) && s.teams[x.id]) || [],
          schedule: (own(s.schedules, x.id) && s.schedules[x.id]) || [], totalMinutes: 0, scheduleSample: own(s.schedules, x.id), premium: premiumFor(s, x.id) };
      }),
      mantras: s.mantras, paaths: s.paaths, items: s.items, wiki: s.wiki, professionals: s.professionals,
      temples: s.temples, hotels: s.hotels, foodPackages: s.foodPackages, vehicles: s.vehicles,
      activities: s.activities, festivals: s.festivals, media: s.media,
      priceRules: s.priceRules, policies: s.policies, templates: s.templates, legal: s.legal, regForms: s.regForms, testimonials: s.testimonials, contact: s.contact,
      lists: seedLists(), fields: seedFields(), conditions: seedConditions(), switches: switches, text: {}
    });
  }

  /* ---------- storage: draft, versions, audit ---------- */
  var state = null;
  function now() { return new Date().toISOString(); }
  function load() {
    if (state) return state;
    var saved = AS.store.get('cfg', null);
    if (saved && saved.draft && saved.versions && saved.versions.length) {
      state = saved;
      upgrade(state.draft);
      state.versions.forEach(function (v) { upgrade(v.config); });
    }
    else {
      var base = seed();
      state = { versions: [{ n: 1, at: now(), note: 'Starting settings', config: base }], draft: copy(base), audit: [] };
    }
    return state;
  }
  function save() { AS.store.set('cfg', state); }
  function latest() { var v = load().versions; return v[v.length - 1]; }
  function log(action, detail) {
    var a = load().audit;
    a.unshift({ at: now(), who: 'Demo admin', action: action, detail: detail || '' });
    if (a.length > KEEP_AUDIT) a.length = KEEP_AUDIT;
  }
  /* two settings are the same when their content is, whatever order the fields were written in */
  function stable(x) {
    if (Array.isArray(x)) return '[' + x.map(stable).join(',') + ']';
    if (x && typeof x === 'object') return '{' + Object.keys(x).filter(function (k) { return x[k] !== undefined; }).sort().map(function (k) { return JSON.stringify(k) + ':' + stable(x[k]); }).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  function same(a, b) { return stable(a) === stable(b); }

  var cfg = AS.cfg = {
    TYPES: TYPES, OPS: OPS, EFFECTS: EFFECTS, STAGES: STAGES, SWITCHES: SWITCHES, SCALES: SCALES, SPECIAL: SPECIAL, emptyRitual: emptyRitual, emptyPremium: emptyPremium, upgrade: upgrade, preview: false,
    reload: function () { state = null; cfg.preview = false; },
    seed: seed,
    copy: copy,
    /* only ordinary https web addresses are ever turned into links */
    safeUrl: function (u) { return typeof u === 'string' && u.length <= 500 && /^https:\/\/[A-Za-z0-9.-]+(:\d+)?(\/[^\s"'<>\\]*)?$/.test(u); },
    isId: function (id) { return typeof id === 'string' && ID.test(id) && RESERVED.indexOf(id) < 0; },
    makeId: function (text, taken) {
      var base = String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^[^a-z]+|_+$/g, '').slice(0, 32) || 'item';
      if (!cfg.isId(base)) base = 'item';
      var id = base, i = 2;
      while (taken.indexOf(id) >= 0) id = base + '_' + (i++);
      return id;
    },
    version: function () { return latest().n; },
    published: function () { return latest().config; },
    draft: function () { return load().draft; },
    active: function () { return cfg.preview ? load().draft : latest().config; },
    versions: function () { return load().versions; },
    audit: function () { return load().audit; },
    dirty: function () { return !same(load().draft, latest().config); },
    wasPublished: function (kind, id, sub) {
      return load().versions.some(function (v) {
        var c = v.config;
        if (kind === 'option') return own(c.lists, sub) && c.lists[sub].options.some(function (o) { return o.id === id; });
        if (kind === 'list') return own(c.lists, id);
        return c[kind].some(function (x) { return x.id === id; });
      });
    },
    /* every change to the draft goes through here so that it is saved and logged */
    edit: function (action, detail, fn) { fn(load().draft); log(action, detail); save(); },
    discard: function () { load().draft = copy(latest().config); log('Draft discarded'); save(); },
    publish: function (note) {
      var result = cfg.validate(load().draft);
      if (result.errors.length) return { ok: false, errors: result.errors };
      if (!cfg.dirty()) return { ok: false, errors: [{ key: 'chk_nothing', at: '' }] };
      var n = latest().n + 1;
      state.versions.push({ n: n, at: now(), note: String(note || '').slice(0, 200), config: copy(state.draft) });
      if (state.versions.length > KEEP_VERSIONS) state.versions.splice(0, state.versions.length - KEEP_VERSIONS);
      cfg.preview = false;
      log('Published version ' + n, note);
      save();
      return { ok: true, n: n };
    },
    /* rollback: an old version becomes the draft; publishing it makes a new version, so history is kept */
    restore: function (n) {
      var v = load().versions.filter(function (x) { return x.n === n; })[0];
      if (!v) return false;
      state.draft = copy(v.config); log('Version ' + n + ' copied to draft'); save();
      return true;
    },
    reset: function () { state = null; AS.store.set('cfg', null); cfg.preview = false; load(); save(); },
    importConfig: function (text) {
      var data;
      try { data = JSON.parse(text); } catch (e) { return { ok: false, errors: [{ key: 'chk_file', at: '' }] }; }
      data = upgrade(data);
      var result = cfg.validate(data);
      if (result.errors.length) return { ok: false, errors: result.errors };
      load().draft = data; log('Settings file imported to draft'); save();
      return { ok: true, warnings: result.warnings };
    },
    diff: function () {
      var a = latest().config, b = load().draft, out = [];
      function rows(name, x, y) {
        var ax = {}, by = {};
        x.forEach(function (i) { ax['$' + i.id] = i; }); y.forEach(function (i) { by['$' + i.id] = i; });
        Object.keys(by).forEach(function (k) {
          if (!own(ax, k)) out.push({ area: name, id: k.slice(1), change: 'added' });
          else if (!same(ax[k], by[k])) out.push({ area: name, id: k.slice(1), change: 'changed' });
        });
        Object.keys(ax).forEach(function (k) { if (!own(by, k)) out.push({ area: name, id: k.slice(1), change: 'removed' }); });
      }
      rows('services', a.services, b.services);
      rows('categories', a.categories, b.categories);
      rows('fields', a.fields, b.fields);
      rows('conditions', a.conditions, b.conditions);
      ['mantras', 'paaths', 'items', 'wiki', 'professionals'].concat(VENUES, CONTENT, MONEY).forEach(function (k) { rows(k, a[k], b[k]); });
      rows('policies', [{ id: 'money', v: a.policies }], [{ id: 'money', v: b.policies }]);
      rows('legal', [{ id: 'terms', v: a.legal }], [{ id: 'terms', v: b.legal }]);
      rows('regForms', a.regForms, b.regForms);
      rows('testimonials', a.testimonials, b.testimonials);
      rows('contact', [{ id: 'whatsapp', v: a.contact }], [{ id: 'whatsapp', v: b.contact }]);
      rows('templates', Object.keys(a.templates).map(function (k) { return { id: k, v: a.templates[k] }; }), Object.keys(b.templates).map(function (k) { return { id: k, v: b.templates[k] }; }));
      rows('lists', Object.keys(a.lists).map(function (k) { return { id: k, v: a.lists[k] }; }), Object.keys(b.lists).map(function (k) { return { id: k, v: b.lists[k] }; }));
      rows('switches', SWITCHES.map(function (k) { return { id: k, v: a.switches[k] }; }), SWITCHES.map(function (k) { return { id: k, v: b.switches[k] }; }));
      rows('text', Object.keys(a.text).map(function (k) { return { id: k, v: a.text[k] }; }), Object.keys(b.text).map(function (k) { return { id: k, v: b.text[k] }; }));
      return out;
    }
  };

  /* ---------- checks before publishing ---------- */
  function placeholders(s) { return (String(s).match(/\{\w+\}/g) || []).sort().join(); }
  cfg.validate = function (c) {
    var errors = [], warnings = [];
    function err(key, at) { errors.push({ key: key, at: at }); }
    function label(o, at) {
      if (!o || typeof o.en !== 'string' || !o.en.trim()) err('chk_no_english', at);
      else if (typeof o.hi !== 'string' || !o.hi.trim()) warnings.push({ key: 'chk_no_hindi', at: at });
    }
    function ids(items, at) {
      var seen = [];
      items.forEach(function (x) {
        if (!cfg.isId(x.id)) err('chk_bad_id', at + ' ' + x.id);
        if (seen.indexOf(x.id) >= 0) err('chk_dup_id', at + ' ' + x.id);
        seen.push(x.id);
      });
      return seen;
    }
    function arr(x) { return Array.isArray(x); }
    try {
      if (!c || c.format !== FORMAT || !c.policies || !c.templates || !c.legal || !c.regForms || !c.testimonials || !c.contact || VENUES.concat(CONTENT, MONEY).some(function (k) { return !arr(c[k]); }) || !arr(c.professionals) || !arr(c.mantras) || !arr(c.paaths) || !arr(c.items) || !arr(c.wiki) || !arr(c.categories) || !arr(c.services) || !arr(c.fields) || !arr(c.conditions) || !c.lists || !c.switches || !c.text) { err('chk_file', ''); return { errors: errors, warnings: warnings }; }
      var catIds = ids(c.categories, 'category');
      c.categories.forEach(function (x) {
        label(x.name, 'category ' + x.id); label(x.note, 'category note ' + x.id);
        if (['pooja-paath', 'jaap-anushthan'].indexOf(x.group) < 0) err('chk_file', 'category ' + x.id);
      });
      var listIds = Object.keys(c.lists);
      listIds.forEach(function (k) {
        var l = c.lists[k];
        if (!cfg.isId(k)) err('chk_bad_id', 'list ' + k);
        label(l.label, 'list ' + k);
        ids(l.options, 'list ' + k);
        l.options.forEach(function (o) { label(o.label, k + ' / ' + o.id); });
        if (l.parentList && !own(c.lists, l.parentList)) err('chk_missing_list', 'list ' + k);
        if (l.parentServices) {
          var services = (c.services || []).map(function (s) { return s.id; });
          l.options.forEach(function (o) { if (services.indexOf(o.parent) < 0) err('chk_no_parent', k + ' / ' + o.id); });
        }
        if (l.parentList && own(c.lists, l.parentList)) {
          var parents = c.lists[l.parentList].options.map(function (o) { return o.id; });
          l.options.forEach(function (o) { if (parents.indexOf(o.parent) < 0) err('chk_no_parent', k + ' / ' + o.id); });
        }
      });
      function known(listId, values, at) {
        var have = own(c.lists, listId) ? c.lists[listId].options.map(function (o) { return o.id; }) : [];
        values.forEach(function (v) { if (have.indexOf(v) < 0) err('chk_unknown_option', at + ': ' + v); });
      }
      ids(c.services, 'service');
      c.services.forEach(function (s) {
        var at = 'service ' + s.id;
        label(s.name, at); label(s.about, at);
        if (catIds.indexOf(s.category) < 0) err('chk_no_category', at);
        if (!arr(s.modes) || !arr(s.ritualModes) || !arr(s.ritualTypes)) { err('chk_file', at); return; }
        if (s.active && (!s.modes.length || !s.ritualModes.length || !s.ritualTypes.length)) err('chk_service_empty', at);
        known('modes', s.modes, at); known('ritual_modes', s.ritualModes, at); known('ritual_types', s.ritualTypes, at);
      });
      var fieldIds = ids(c.fields, 'field');
      c.fields.forEach(function (f) {
        var at = 'field ' + f.id;
        label(f.label, at);
        if (TYPES.indexOf(f.type) < 0 && !(SPECIAL.indexOf(f.type) >= 0 && f.id === SPECIAL_ID[f.type])) err('chk_bad_type', at);
        if (!(f.step >= 1 && f.step <= STAGES)) err('chk_bad_stage', at);
        if (f.type === 'single' || f.type === 'multi') {
          if (!f.list || !own(c.lists, f.list)) err('chk_missing_list', at);
          else if (f.active && !c.lists[f.list].options.some(function (o) { return o.active; })) err('chk_empty_list', at);
        }
        if (typeof f.min === 'number' && typeof f.max === 'number' && f.min > f.max) err('chk_min_max', at);
        [f.dependsOn, f.differsFrom, f.afterField, f.notBefore].forEach(function (r) { if (r && fieldIds.indexOf(r) < 0) err('chk_unknown_field', at + ': ' + r); });
        if (!arr(f.modes) || !arr(f.categories) || !arr(f.services)) err('chk_file', at);
      });
      /* the form cannot work without these */
      ['service', 'mode', 'ritual_mode'].forEach(function (id) {
        var f = c.fields.filter(function (x) { return x.id === id; })[0];
        if (!f || !f.active || !f.required) err('chk_locked', 'field ' + id);
      });
      libraries(c, err, label, ids, known);
      people(c, err, label, ids, known);
      venues(c, err, label, ids, known);
      content(c, err, label, ids);
      moneyChecks(c, err, label, ids, known);
      if (!(c.policies.holdHours >= 1 && c.policies.holdHours <= 720 && c.policies.remindDays >= 0 && c.policies.remindDays <= 60)) err('chk_policy', 'hold and reminder');
      legalChecks(c, err, label);
      AS.regChecks(c, err, label);
      AS.testimonialChecks(c, err, label);
      AS.contactChecks(c, err, label);
      /* messages may use only the three safe words, so nothing private can be merged into them */
      Object.keys(AS.seed.templates).forEach(function (k) {
        var m = c.templates[k], at = 'message ' + k;
        if (!m) { err('chk_file', at); return; }
        label(m, at);
        Object.keys(m).map(function (x) { return m[x]; }).forEach(function (s) { (String(s || '').match(/\{[^}]*\}/g) || []).forEach(function (w) { if (['{booking}', '{service}', '{date}'].indexOf(w) < 0) err('chk_message_word', at + ' ' + w); }); });
      });
      ['modes', 'ritual_modes', 'ritual_types'].forEach(function (k) { if (!own(c.lists, k)) err('chk_missing_list', k); });
      ids(c.conditions, 'condition');
      var graph = {};
      c.conditions.forEach(function (r) {
        var at = 'condition ' + r.id;
        label(r.name, at);
        if (!arr(r.tests) || !r.tests.length || !arr(r.effects) || !r.effects.length) { err('chk_condition_empty', at); return; }
        if (r.match !== 'all' && r.match !== 'any') err('chk_file', at);
        r.tests.forEach(function (t) {
          if (t.fact !== 'category' && fieldIds.indexOf(t.fact) < 0) err('chk_unknown_field', at + ': ' + t.fact);
          if (OPS.indexOf(t.op) < 0) err('chk_file', at);
          if ((t.op === 'in' || t.op === 'notin') && !arr(t.value)) err('chk_file', at);
          if (t.op !== 'empty' && t.op !== 'notempty' && (t.value === '' || t.value === undefined || (arr(t.value) && !t.value.length))) err('chk_no_value', at);
        });
        r.effects.forEach(function (e) {
          if (EFFECTS.indexOf(e.action) < 0) err('chk_file', at);
          var target = c.fields.filter(function (f) { return f.id === e.field; })[0];
          if (!target) { err('chk_unknown_field', at + ': ' + e.field); return; }
          if (target.locked && e.action !== 'require') err('chk_locked', at + ': ' + e.field);
          if (!r.active) return;
          r.tests.forEach(function (t) {
            if (t.fact === 'category') return;
            var fact = c.fields.filter(function (f) { return f.id === t.fact; })[0];
            if (fact && fact.step > target.step) err('chk_later_stage', at + ': ' + t.fact + ' / ' + e.field);
            if (!own(graph, e.field)) graph[e.field] = [];
            graph[e.field].push(t.fact);
          });
        });
      });
      var seen = {};
      (function () {
        function walk(n, path) {
          if (path.indexOf(n) >= 0) { err('chk_circular', path.concat(n).join(' → ')); return; }
          if (seen['$' + n]) return;
          if (own(graph, n)) graph[n].forEach(function (m) { walk(m, path.concat(n)); });
          seen['$' + n] = true;
        }
        Object.keys(graph).forEach(function (n) { walk(n, []); });
      })();
      Object.keys(c.text).forEach(function (k) {
        var v = c.text[k], base = AS.S[k];
        if (!base || !own(AS.S, k)) { err('chk_file', 'text ' + k); return; }
        label(v, 'text ' + k);
        if (v.en && (placeholders(v.en) !== placeholders(base[0]) || placeholders(v.hi || base[1]) !== placeholders(base[1]) ||
          AS.EXTRA.some(function (x) { return v[x] && placeholders(v[x]) !== placeholders(base[0]); }))) err('chk_placeholder', 'text ' + k);
      });
    } catch (e) { err('chk_file', ''); }
    return { errors: errors, warnings: warnings };
  };

  /* mantra, Paath, Samagri, ritual and wiki checks */
  function libraries(c, err, label, ids, known) {
    var STATUS = ['draft', 'demo', 'approved'];
    function count(n) { return typeof n === 'number' && isFinite(n) && n >= 0; }
    function text(s) { return typeof s === 'string' && s.trim() !== ''; }
    ids(c.mantras, 'mantra');
    c.mantras.forEach(function (m) {
      var at = 'mantra ' + m.id;
      label(m.name, at);
      if (STATUS.indexOf(m.status) < 0 || !count(m.rate) || !count(m.traditionalCount) || !(m.perMala > 0)) err('chk_file', at);
      known('jaap_types', [m.category], at);
      if (m.status === 'approved' && !(text(m.approvedBy) && text(m.text) && text(m.reference))) err('chk_approval', at);
      if (m.rateVerified && !(m.rate > 0 && text(m.verifiedBy))) err('chk_rate', at);
    });
    var serviceIds = c.services.map(function (s) { return s.id; });
    ids(c.paaths, 'paath');
    c.paaths.forEach(function (p) {
      var at = 'paath ' + p.id;
      label(p.name, at);
      if (STATUS.indexOf(p.status) < 0 || !count(p.hours) || !Array.isArray(p.services)) { err('chk_file', at); return; }
      p.services.forEach(function (s) { if (serviceIds.indexOf(s) < 0) err('chk_unknown_option', at + ': ' + s); });
      if (p.status === 'approved' && !(text(p.approvedBy) && text(p.reference))) err('chk_approval', at);
      if (p.verified && !(p.hours > 0 && text(p.verifiedBy))) err('chk_rate', at);
    });
    var itemIds = ids(c.items, 'item');
    c.items.forEach(function (i) {
      var at = 'item ' + i.id;
      label(i.name, at);
      known('units', [i.unit], at);
      if (!(i.step > 0) || !Array.isArray(i.substitutes)) { err('chk_item_step', at); return; }
      i.substitutes.forEach(function (s) { if (itemIds.indexOf(s) < 0 || s === i.id) err('chk_unknown_item', at + ': ' + s); });
    });
    c.services.forEach(function (s) {
      var at = 'service ' + s.id, r = s.ritual;
      if (!Array.isArray(s.samagri) || !r || !Array.isArray(r.steps) || !Array.isArray(r.completion)) { err('chk_file', at); return; }
      var used = [];
      s.samagri.forEach(function (e) {
        var here = at + ' / ' + e.item;
        if (itemIds.indexOf(e.item) < 0) err('chk_unknown_item', here);
        if (used.indexOf(e.item) >= 0) err('chk_dup_id', here);
        used.push(e.item);
        if (!(e.qty > 0) || (e.tier !== 'basic' && e.tier !== 'premium') || SCALES.indexOf(e.scale) < 0) err('chk_item_entry', here);
        if (e.scale === 'per_block' && !(e.block > 0)) err('chk_item_entry', here);
        if (e.replaces && !(e.tier === 'premium' && s.samagri.some(function (x) { return x.item === e.replaces && x.tier === 'basic'; }))) err('chk_replaces', here);
      });
      r.steps.forEach(function (x) { label(x, at + ' procedure'); });
      known('completion_rites', r.completion.map(function (x) { return x.rite; }), at);
      r.completion.forEach(function (x) { if (!count(x.divisor)) err('chk_file', at); });
      if (![r.completionDays, r.minDays, r.maxDays, r.maxHours].every(count) || r.maxHours > 24) err('chk_file', at);
      else if (r.minDays > 0 && r.maxDays > 0 && r.minDays > r.maxDays) err('chk_min_max', at);
    });
    var pageIds = ids(c.wiki.map(function (w) { return { id: w.id }; }), 'wiki');
    c.wiki.forEach(function (w) {
      var at = 'wiki ' + w.id;
      label(w.title, at); label(w.summary, at);
      if (!Array.isArray(w.body) || !w.body.length || !Array.isArray(w.links) || !Array.isArray(w.services) || (w.status !== 'draft' && w.status !== 'reviewed')) { err('chk_wiki_body', at); return; }
      w.body.forEach(function (b) { label(b, at + ' text'); });
      w.links.forEach(function (l) { if (pageIds.indexOf(l) < 0) err('chk_unknown_page', at + ': ' + l); });
      if (w.status === 'reviewed' && !(text(w.reviewer) && text(w.reviewedOn) && text(w.sources))) err('chk_wiki_review', at);
    });
  }

  /* team needs and professional profiles */
  function people(c, err, label, ids, known) {
    function text(s) { return typeof s === 'string' && s.trim() !== ''; }
    function whole(n) { return typeof n === 'number' && n >= 0 && Math.floor(n) === n; }
    c.services.forEach(function (s) {
      var at = 'service ' + s.id + ' team';
      if (!Array.isArray(s.team)) { err('chk_file', at); return; }
      var used = [];
      s.team.forEach(function (n) {
        known('pro_roles', [n.role], at);
        if (used.indexOf(n.role) >= 0) err('chk_dup_id', at + ' ' + n.role);
        used.push(n.role);
        if (!whole(n.min) || !whole(n.max) || n.max < 1 || n.min > n.max || n.max > 101 || (n.mandatory && n.min < 1)) err('chk_team_need', at + ' ' + n.role);
      });
    });
    var serviceIds = c.services.map(function (s) { return s.id; });
    ids(c.professionals, 'person');
    c.professionals.forEach(function (p) {
      var at = 'person ' + p.id;
      label(p.name, at);
      if (!Array.isArray(p.competencies) || !Array.isArray(p.qualifications) || !Array.isArray(p.documents) || !Array.isArray(p.languages) || !Array.isArray(p.specialisations)) { err('chk_file', at); return; }
      if (['draft', 'demo', 'verified', 'suspended'].indexOf(p.status) < 0 || ['city', 'state', 'country'].indexOf(p.travel) < 0 || !whole(p.experience) || p.experience > 90) err('chk_file', at);
      known('designations', [p.designation], at);
      if (['', 'aaa', 'aa', 'a'].indexOf(p.grade) < 0) err('chk_file', at);
      /* a grade of a verified person must say who declared it, when and on what basis */
      else if (p.grade && p.status === 'verified' && !(text(p.gradedBy) && p.gradedBy !== 'DEMO' && realDate(p.gradedOn || '') && text(p.gradeBasis))) err('chk_grade', at);
      known('specialisations', p.specialisations, at);
      p.qualifications.forEach(function (q) { known('qualification_types', [q.type], at); });
      if (p.state) known('states', [p.state], at);
      if (p.city) known('cities', [p.city], at);
      p.competencies.forEach(function (x) {
        if (serviceIds.indexOf(x.service) < 0) err('chk_unknown_option', at + ': ' + x.service);
        known('pro_roles', [x.role], at);
        if (!text(x.approvedBy)) err('chk_competency', at);
        if (x.validUntil && !realDate(x.validUntil)) err('err_date', at);
      });
      /* a person may be shown as verified only with a recorded check, consent and a checked identity document */
      if (p.status === 'verified') {
        var identity = p.documents.some(function (d) { return d.kind === 'identity' && d.status === 'checked' && text(d.checkedBy); });
        if (!(text(p.verifiedBy) && realDate(p.verifiedOn || '') && p.consent && identity)) err('chk_verify', at);
        if (p.competencies.some(function (x) { return x.approvedBy === 'DEMO'; })) err('chk_competency', at);
      }
    });
  }

  /* temple, hotel, food and vehicle records */
  function venues(c, err, label, ids, known) {
    function text(s) { return typeof s === 'string' && s.trim() !== ''; }
    function money(n) { return typeof n === 'number' && isFinite(n) && n >= 0 && n <= 100000000; }
    function whole(n) { return typeof n === 'number' && n >= 0 && Math.floor(n) === n; }
    var serviceIds = c.services.map(function (s) { return s.id; });
    function place(x, at) {
      if (x.state) known('states', [x.state], at);
      if (x.city) known('cities', [x.city], at);
    }
    function status(x, at, allowed) { if (['draft', 'demo', allowed, 'suspended'].concat(allowed === 'verified' ? ['reference'] : []).indexOf(x.status) < 0) err('chk_file', at); }
    ids(c.temples, 'temple');
    c.temples.forEach(function (x) {
      var at = 'temple ' + x.id;
      label(x.name, at); status(x, at, 'verified'); place(x, at);
      if (!Array.isArray(x.sevas) || !Array.isArray(x.closedDays)) { err('chk_file', at); return; }
      known('weekdays', x.closedDays, at);
      var used = [];
      x.sevas.forEach(function (s) {
        if (serviceIds.indexOf(s.service) < 0) err('chk_unknown_option', at + ': ' + s.service);
        if (used.indexOf(s.service) >= 0) err('chk_dup_id', at + ' ' + s.service);
        used.push(s.service);
        if (!money(s.charge) || !whole(s.leadDays) || s.leadDays > 730) err('chk_venue_number', at);
      });
      /* a temple is shown as verified only with a recorded source, checker and date */
      if (x.status === 'verified' && !(text(x.source) && text(x.verifiedBy) && realDate(x.verifiedOn || '') && x.city)) err('chk_temple_verify', at);
      /* a real temple listed from public information must say where that came from */
      if (x.status === 'reference' && !(cfg.safeUrl(x.source) && x.city)) err('chk_reference', at);
      if (x.website && !cfg.safeUrl(x.website)) err('chk_url', at);
    });
    function supplier(x, at) {
      status(x, at, 'listed');
      if (x.status === 'listed' && !(text(x.checkedBy) && realDate(x.checkedOn || ''))) err('chk_listed', at);
    }
    ids(c.hotels, 'hotel');
    c.hotels.forEach(function (x) {
      var at = 'hotel ' + x.id;
      label(x.name, at); supplier(x, at); place(x, at);
      if (!Array.isArray(x.rooms) || !money(x.taxPercent) || x.taxPercent > 100 || !(x.stars >= 0 && x.stars <= 7)) { err('chk_venue_number', at); return; }
      ids(x.rooms, at + ' room');
      x.rooms.forEach(function (r) {
        known('room_categories', [r.category], at);
        if (!money(r.tariff) || !money(r.extraCharge) || !whole(r.capacity) || r.capacity < 1 || !whole(r.extraAllowed) || !r.plans || !Array.isArray(r.seasons)) { err('chk_venue_number', at + ' ' + r.id); return; }
        known('meal_plans', Object.keys(r.plans), at);
        if (Object.keys(r.plans).some(function (k) { return !money(r.plans[k]); })) err('chk_venue_number', at + ' ' + r.id);
        r.seasons.forEach(function (s, i) {
          if (!realDate(s.from || '') || !realDate(s.to || '') || s.to < s.from || !money(s.tariff)) err('chk_season', at + ' ' + r.id);
          else if (r.seasons.some(function (o, j) { return j < i && o.from <= s.to && s.from <= o.to; })) err('chk_season', at + ' ' + r.id);
        });
      });
    });
    ids(c.foodPackages, 'food');
    c.foodPackages.forEach(function (x) {
      var at = 'food ' + x.id;
      label(x.name, at); supplier(x, at);
      known('food_kinds', [x.kind], at);
      if (!Array.isArray(x.cities) || !x.rates || !['breakfast', 'lunch', 'dinner'].every(function (m) { return money(x.rates[m]); })) { err('chk_venue_number', at); return; }
      known('cities', x.cities, at);
    });
    ids(c.vehicles, 'vehicle');
    c.vehicles.forEach(function (x) {
      var at = 'vehicle ' + x.id;
      label(x.name, at); supplier(x, at);
      known('vehicle_types', [x.type], at);
      if (!Array.isArray(x.cities) || !whole(x.passengers) || x.passengers < 1 || !whole(x.luggage) || !['base', 'includedKm', 'perKm', 'driverPerDay', 'nightCharge', 'waitingPerHour', 'stopCharge'].every(function (k) { return money(x[k]); })) { err('chk_venue_number', at); return; }
      known('cities', x.cities, at);
    });
  }

  /* activities, programmes, festivals, videos and live links */
  function content(c, err, label, ids) {
    function text(s) { return typeof s === 'string' && s.trim() !== ''; }
    function int(n, lo, hi) { return typeof n === 'number' && Math.floor(n) === n && n >= lo && n <= hi; }
    var activityIds = ids(c.activities, 'activity');
    c.activities.forEach(function (a) {
      label(a.name, 'activity ' + a.id);
      if (!int(a.minutes, 1, 1440)) err('chk_minutes', 'activity ' + a.id);
    });
    function programmeRows(rows, at) {
      var perDay = {};
      rows.forEach(function (r) {
        if (activityIds.indexOf(r.activity) < 0) err('chk_unknown_activity', at + ': ' + r.activity);
        if (!int(r.minutes, 1, 1440) || !int(r.day, 1, 365)) { err('chk_minutes', at); return; }
        if (r.start && !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.start)) { err('err_time', at); return; }
        var day = perDay['d' + r.day] || (perDay['d' + r.day] = { total: 0, timed: [] });
        day.total += r.minutes;
        if (r.start) {
          var from = Number(r.start.slice(0, 2)) * 60 + Number(r.start.slice(3));
          if (day.timed.some(function (x) { return from < x[1] && x[0] < from + r.minutes; })) err('chk_overlap', at + ' ' + r.start);
          day.timed.push([from, from + r.minutes]);
        }
      });
      Object.keys(perDay).forEach(function (k) { if (perDay[k].total > 1440) err('chk_day_too_long', at); });
    }
    c.services.forEach(function (s) {
      var at = 'service ' + s.id + ' programme', p = s.premium;
      if (!Array.isArray(s.schedule) || !int(s.totalMinutes, 0, 600000) || !p || !Array.isArray(p.schedule) || !int(p.totalMinutes, 0, 600000) || ['aaa', 'aa', 'a'].indexOf(p.minGrade) < 0) { err('chk_file', at); return; }
      programmeRows(s.schedule, at);
      programmeRows(p.schedule, at + ' (Premium)');
    });
    var serviceIds = c.services.map(function (s) { return s.id; });
    ids(c.festivals, 'festival');
    c.festivals.forEach(function (f) {
      var at = 'festival ' + f.id;
      label(f.name, at);
      if (!realDate(f.date || '')) err('err_date', at);
      if (!Array.isArray(f.services) || ['check', 'confirmed'].indexOf(f.status) < 0) { err('chk_file', at); return; }
      f.services.forEach(function (x) { if (serviceIds.indexOf(x) < 0) err('chk_unknown_option', at + ': ' + x); });
      if (f.status === 'confirmed' && !text(f.confirmedBy)) err('chk_festival', at);
    });
    ids(c.media, 'media');
    c.media.forEach(function (m) {
      var at = 'link ' + m.id;
      label(m.name, at);
      if (['sample', 'pooja', 'darshan'].indexOf(m.kind) < 0 || ['india', 'abroad'].indexOf(m.region) < 0 || ['draft', 'demo', 'reference', 'listed', 'suspended'].indexOf(m.status) < 0) { err('chk_file', at); return; }
      if (m.status !== 'draft' && !cfg.safeUrl(m.url)) err('chk_url', at);
      if (m.url && !cfg.safeUrl(m.url)) err('chk_url', at);
      if (m.status === 'reference' && !cfg.safeUrl(m.source)) err('chk_reference', at);
      if (m.status === 'listed' && !(text(m.checkedBy) && realDate(m.checkedOn || ''))) err('chk_listed', at);
      if (m.starts && !(/^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/.test(m.starts) && realDate(m.starts.slice(0, 10)))) err('err_date', at);
      if (m.service && serviceIds.indexOf(m.service) < 0) err('chk_unknown_option', at + ': ' + m.service);
    });
  }

  /* the agreement texts, refund timings, identity choices and the dollar rate */
  function legalChecks(c, err, label) {
    var base = AS.seed.legal, g = c.legal, s = c.policies.service, fx = c.policies.fx, ids = c.policies.refundIds;
    if (!g || !g.grievance || !Array.isArray(g.sections) || !Array.isArray(g.agreement)) { err('chk_file', 'terms'); return; }
    [['sections', base.sections], ['agreement', base.agreement]].forEach(function (group) {
      group[1].forEach(function (need) {
        var x = g[group[0]].filter(function (y) { return y && y.id === need.id; })[0];
        var at = 'terms ' + need.id;
        if (!x || !x.title || !x.body) { err('chk_legal', at); return; }
        label(x.title, at); label(x.body, at);
        Object.keys(x.body).map(function (n) { return x.body[n]; }).forEach(function (text) {
          (String(text || '').match(/\{[^}]*\}/g) || []).forEach(function (w) { if (AS.legalWords.indexOf(w) < 0) err('chk_message_word', at + ' ' + w); });
        });
      });
    });
    function whole(n, low, high) { return n >= low && n <= high && Math.floor(n) === n; }
    if (!s || !(whole(s.ackHours, 1, 720) && whole(s.resolveDays, 1, 365) && whole(s.idDays, 1, 90) && whole(s.sendDays, 1, 90) && whole(s.bankMin, 0, 60) && whole(s.bankMax, 1, 60) && s.bankMin <= s.bankMax)) err('chk_policy', 'refund and complaint timings');
    var types = c.lists.id_types ? c.lists.id_types.options.map(function (o) { return o.id; }) : [];
    if (!Array.isArray(ids) || !ids.length || ids.some(function (x) { return x === 'later' || types.indexOf(x) < 0; })) err('chk_policy', 'identity proof for refunds');
    if (!fx || !(fx.usdInr === 0 || (fx.usdInr >= 1 && fx.usdInr <= 10000))) err('chk_policy', 'US dollar rate');
  }
  /* price rules, item prices, tax, advance and cancellation settings */  function moneyChecks(c, err, label, ids, known) {
    var fin = ['ritual', 'main_priest', 'support_priest', 'acharya', 'samagri', 'special', 'platform', 'other'];
    var calcs = ['fixed', 'per_day', 'per_person', 'per_performer', 'per_performer_day', 'per_block', 'percent', 'quote'];
    function money(n) { return typeof n === 'number' && isFinite(n) && n >= 0 && n <= 100000000; }
    function percent(n) { return typeof n === 'number' && n >= 0 && n <= 100; }
    c.items.forEach(function (i) { if (!money(i.price)) err('chk_venue_number', 'item ' + i.id); });
    var p = c.policies;
    if (!p || !p.tax || !p.cancellation || !percent(p.advancePercent) || !(p.quoteValidDays >= 1 && p.quoteValidDays <= 365 && Math.floor(p.quoteValidDays) === p.quoteValidDays)) { err('chk_policy', 'policies'); return; }
    Object.keys(p.tax).forEach(function (k) { var x = p.tax[k]; if (!x || (x.rate !== null && !percent(x.rate))) err('chk_policy', 'tax ' + k); });
    Object.keys(p.cancellation).forEach(function (k) {
      var x = p.cancellation[k];
      if (!x || !Array.isArray(x.slabs)) { err('chk_policy', 'cancellation ' + k); return; }
      var days = [];
      x.slabs.forEach(function (s) {
        if (!(s.minDays >= 0 && Math.floor(s.minDays) === s.minDays) || !percent(s.refund) || days.indexOf(s.minDays) >= 0) err('chk_policy', 'cancellation ' + k);
        days.push(s.minDays);
      });
    });
    var serviceIds = c.services.map(function (s) { return s.id; });
    ids(c.priceRules, 'price');
    c.priceRules.forEach(function (r, index) {
      var at = 'price ' + r.id;
      label(r.name, at);
      if (fin.indexOf(r.component) < 0 || calcs.indexOf(r.calc) < 0 || !Array.isArray(r.services) || !Array.isArray(r.tiers) || !Array.isArray(r.modes) || !Array.isArray(r.includes) || !Array.isArray(r.percentOf)) { err('chk_file', at); return; }
      if (!money(r.rate)) err('chk_venue_number', at);
      if (r.calc === 'per_block' && !(r.block >= 1 && Math.floor(r.block) === r.block)) err('chk_price_block', at);
      if (r.calc === 'percent' && (r.component !== 'platform' || !percent(r.rate) || !r.percentOf.length || r.percentOf.indexOf('platform') >= 0)) err('chk_price_percent', at);
      if (r.includes.length && r.component !== 'ritual') err('chk_price_includes', at);
      if (['main_priest', 'support_priest', 'acharya'].indexOf(r.component) >= 0) { if (!r.role) err('chk_price_role', at); else known('pro_roles', [r.role], at); } else if (r.role) err('chk_price_role', at);
      r.services.forEach(function (s) { if (serviceIds.indexOf(s) < 0) err('chk_unknown_option', at + ': ' + s); });
      if ((r.from && !realDate(r.from)) || (r.to && !realDate(r.to)) || (r.from && r.to && r.to < r.from)) err('err_date', at);
      if (!(r.priority >= -100 && r.priority <= 100)) err('chk_venue_number', at);
      if (!p.tax[r.taxCategory]) err('chk_policy', at);
      if (!r.active) return;
      /* two equally ranked rules that can both apply would make the price a matter of chance */
      function overlap(a, b) { return !a.length || !b.length || a.some(function (x) { return b.indexOf(x) >= 0; }); }
      function spec(x) { return (x.services.length ? 4 : 0) + (x.tiers.length ? 2 : 0) + (x.modes.length ? 1 : 0); }
      c.priceRules.slice(0, index).forEach(function (o) {
        if (o.active && o.component === r.component && (o.role || '') === (r.role || '') && o.priority === r.priority && Array.isArray(o.services) && spec(o) === spec(r) &&
          overlap(o.services, r.services) && overlap(o.tiers, r.tiers) && overlap(o.modes, r.modes) && (!o.to || !r.from || o.to >= r.from) && (!r.to || !o.from || r.to >= o.from)) err('chk_price_clash', at + ' / ' + o.id);
      });
    });
  }

  /* ---------- using a configuration ---------- */
  function byId(items, id) { return items.filter(function (x) { return x.id === id; })[0] || null; }
  cfg.byId = byId;
  function filled(v) { return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== ''; }

  function test(t, value) {
    if (t.op === 'empty') return !filled(value);
    if (t.op === 'notempty') return filled(value);
    if (!filled(value)) return false;
    var values = Array.isArray(value) ? value : [String(value)];
    var wanted = (Array.isArray(t.value) ? t.value : [t.value]).map(String);
    var hit = values.some(function (v) { return wanted.indexOf(String(v)) >= 0; });
    if (t.op === 'eq' || t.op === 'in') return hit;
    if (t.op === 'neq' || t.op === 'notin') return !hit;
    if (t.op === 'gt') return Number(value) > Number(t.value);
    if (t.op === 'lt') return Number(value) < Number(t.value);
    return false;
  }

  function usablePlace(x, ready) { return x.active && (x.status === ready || x.status === 'demo' || (ready === 'verified' && x.status === 'reference')); }
  cfg.usable = usablePlace;
  cfg.options = function (c, f, answers) {
    if (f.type === 'service') return c.services.filter(function (s) { return s.active && (byId(c.categories, s.category) || {}).active; }).map(function (s) { return { id: s.id, label: s.name }; });
    /* only approved entries, or clearly marked demo entries, can be chosen */
    function usable(x) { return x.active && (x.status === 'approved' || x.status === 'demo'); }
    if (f.type === 'mantra') return c.mantras.filter(function (m) { return usable(m) && (!answers.jaap_type || m.category === answers.jaap_type) && (!m.restricted || answers.ritual_type === 'tantrik'); }).map(function (m) { return { id: m.id, label: m.name }; });
    if (f.type === 'paath') return c.paaths.filter(function (p) { return usable(p) && (!p.services.length || p.services.indexOf(answers.service) >= 0); }).map(function (p) { return { id: p.id, label: p.name }; });
    /* temples that offer this service */
    if (f.type === 'temple') return c.temples.filter(function (x) { return usablePlace(x, 'verified') && x.sevas.some(function (s) { return s.service === answers.service; }); }).map(function (x) { return { id: x.id, label: x.name }; });
    if (f.type === 'yesno') return [{ id: 'yes', label: { en: 'Yes', hi: 'हाँ' } }, { id: 'no', label: { en: 'No', hi: 'नहीं' } }];
    if (!f.list || !own(c.lists, f.list)) return [];
    var list_ = c.lists[f.list].options.filter(function (o) { return o.active && (!o.restricted || answers.ritual_type === 'tantrik'); });
    if (f.id === 'package_tier') {
      var chosenService = byId(c.services, answers.service);
      if (chosenService && chosenService.premium && !chosenService.premium.offered) list_ = list_.filter(function (o) { return o.id !== 'premium'; });
    }
    if (f.id === 'samagri_tier' && cfg.tierOf(c, answers) === 'premium') list_ = list_.filter(function (o) { return o.id !== 'basic'; });
    if (f.filterBy) {
      var s = byId(c.services, answers.service);
      list_ = s ? list_.filter(function (o) { return s[f.filterBy].indexOf(o.id) >= 0; }) : [];
    }
    if (f.dependsOn) list_ = list_.filter(function (o) { return o.parent === answers[f.dependsOn]; });
    return list_;
  };

  /* Which fields are shown and required for these answers. A hidden field's answer is ignored, so the
     result is worked out again until it stops changing. */
  cfg.evaluate = function (c, answers) {
    var service = byId(c.services, answers.service);
    var showTargets = {};
    c.conditions.forEach(function (r) { if (r.active) r.effects.forEach(function (e) { if (e.action === 'show') showTargets['$' + e.field] = true; }); });
    var visible = {}, required = {};
    function applies(f) {
      if (!f.active) return false;
      if (f.modes.length && f.modes.indexOf(answers.mode) < 0) return false;
      if (f.services.length && f.services.indexOf(answers.service) < 0) return false;
      if (f.categories.length && (!service || f.categories.indexOf(service.category) < 0)) return false;
      return true;
    }
    c.fields.forEach(function (f) { visible[f.id] = applies(f) && !showTargets['$' + f.id]; required[f.id] = f.required; });
    for (var pass = 0; pass <= c.fields.length; pass++) {
      var nextVisible = {}, nextRequired = {}, shown = {}, hidden = {}, forced = {};
      c.conditions.forEach(function (r) {
        if (!r.active) return;
        var results = r.tests.map(function (t) {
          if (t.fact === 'category') return test(t, service ? service.category : '');
          return test(t, visible[t.fact] ? answers[t.fact] : '');
        });
        var yes = r.match === 'any' ? results.indexOf(true) >= 0 : results.indexOf(false) < 0;
        if (!yes) return;
        r.effects.forEach(function (e) {
          if (e.action === 'show') shown['$' + e.field] = true;
          if (e.action === 'hide') hidden['$' + e.field] = true;
          if (e.action === 'require') forced['$' + e.field] = true;
        });
      });
      var changed = false;
      c.fields.forEach(function (f) {
        nextVisible[f.id] = applies(f) && (!showTargets['$' + f.id] || !!shown['$' + f.id]) && !hidden['$' + f.id];
        nextRequired[f.id] = f.required || !!forced['$' + f.id];
        if (nextVisible[f.id] !== visible[f.id]) changed = true;
      });
      visible = nextVisible; required = nextRequired;
      if (!changed) break;
    }
    return { visible: visible, required: required };
  };

  cfg.fieldsFor = function (c, answers, step) {
    var r = cfg.evaluate(c, answers);
    return c.fields.filter(function (f) { return f.step === step && r.visible[f.id]; })
      .sort(function (a, b) { return a.order - b.order; })
      .map(function (f) { return { field: f, required: r.required[f.id] }; });
  };

  /* Drop answers that no longer fit (service changed, option switched off), and fill choices that have only one value. */
  /* 'premium' only when chosen and the service offers it */
  cfg.tierOf = function (c, answers) {
    var s = byId(c.services, answers.service);
    return answers.package_tier === 'premium' && (!s || !s.premium || s.premium.offered) ? 'premium' : 'basic';
  };
  cfg.tidy = function (c, answers) {
    c.fields.slice().sort(function (a, b) { return a.step - b.step || a.order - b.order; }).forEach(function (f) {
      var choice = f.type === 'single' || f.type === 'multi' || SPECIAL.indexOf(f.type) >= 0;
      if (!choice) return;
      var allowed = cfg.options(c, f, answers).map(function (o) { return o.id; });
      if (f.type === 'multi') { if (answers[f.id]) answers[f.id] = [].concat(answers[f.id]).filter(function (v) { return allowed.indexOf(v) >= 0; }); }
      else if (filled(answers[f.id]) && allowed.indexOf(answers[f.id]) < 0) delete answers[f.id];
      if (f.filterBy && allowed.length === 1) answers[f.id] = allowed[0];
    });
    if (cfg.tierOf(c, answers) === 'premium' && !answers.samagri_tier) answers.samagri_tier = 'premium';
    return answers;
  };

  function localDate(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  cfg.today = function () { return localDate(new Date()); };
  function realDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return false;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return localDate(d) === s;
  }

  function check(c, f, value, required, answers, today) {
    if (!filled(value)) return required ? 'err_required' : null;
    var v = String(value).trim();
    if (f.type === 'single' || f.type === 'multi' || SPECIAL.indexOf(f.type) >= 0 || f.type === 'yesno') {
      var allowed = cfg.options(c, f, answers).map(function (o) { return o.id; });
      if ([].concat(value).some(function (x) { return allowed.indexOf(x) < 0; })) return 'err_choice';
      if (f.mustBeYes && value !== 'yes') return 'err_must_yes';
    }
    if (f.type === 'integer' || f.type === 'decimal') {
      if (!(f.type === 'integer' ? /^-?\d+$/ : /^-?\d+(\.\d+)?$/).test(v)) return 'err_number';
      if (typeof f.min === 'number' && Number(v) < f.min) return 'err_min';
      if (typeof f.max === 'number' && Number(v) > f.max) return 'err_max';
    }
    if (f.type === 'date') {
      if (!realDate(v)) return 'err_date';
      if (f.minToday && v < today) return 'err_past';
    }
    if (f.type === 'time' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) return 'err_time';
    if (f.type === 'phone' && !/^\+?[0-9 ()-]{7,20}$/.test(v)) return 'err_phone';
    if (f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return 'err_email';
    if (f.maxLength && String(value).length > f.maxLength) return 'err_long';
    if (f.differsFrom && v === answers[f.differsFrom]) return 'err_same';
    if (f.notBefore && filled(answers[f.notBefore]) && v < answers[f.notBefore]) return 'err_not_before';
    if (f.afterField && filled(answers[f.afterField]) && v <= answers[f.afterField]) return 'err_after';
    return null;
  }

  cfg.validateStep = function (c, answers, step, today) {
    var errors = {};
    cfg.fieldsFor(c, answers, step).forEach(function (x) {
      var e = check(c, x.field, answers[x.field.id], x.required, answers, today || cfg.today());
      if (e) errors[x.field.id] = e;
    });
    if (step === 8 && !errors.hours_per_day) {
      var chosen = byId(c.services, answers.service), limit = chosen && chosen.ritual ? chosen.ritual.maxHours : 0;
      if (limit > 0 && cfg.evaluate(c, answers).visible.hours_per_day && Number(answers.hours_per_day) > limit) errors.hours_per_day = 'err_max_hours';
    }
    if (step === 10 && AS.team) {
      var problem = AS.team.error(c, answers, today || cfg.today());
      if (problem) errors.team = problem;
    }
    if (AS.venue) {
      var venueProblem = AS.venue.error(c, answers, step, today || cfg.today());
      if (venueProblem) errors[venueProblem.field] = errors[venueProblem.field] || venueProblem.key;
    }
    /* a city must be chosen from the list or typed */
    if (step === 4) {
      var shown = cfg.evaluate(c, answers).visible;
      if (shown.city && shown.city_other && !filled(answers.city) && !filled(answers.city_other)) errors.city = 'err_city';
    }
    return errors;
  };

  /* ---------- CSV for master lists ---------- */
  cfg.toCsv = function (rows) {
    return rows.map(function (r) {
      return r.map(function (v) {
        var s = String(v === undefined || v === null ? '' : v);
        if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; /* stops spreadsheet formulas */
        return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\r\n') + '\r\n';
  };
  cfg.fromCsv = function (text) {
    var rows = [], row = [], cell = '', quoted = false, s = String(text).replace(/^﻿/, '');
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (quoted) {
        if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && s[i + 1] === '\n') i++;
        row.push(cell); cell = ''; rows.push(row); row = [];
      } else cell += ch;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return x.trim() !== ''; }); });
  };
  /* Adds or updates options from CSV rows: id, english, hindi, parent, active. Nothing is changed if any row is wrong. */
  cfg.mergeCsv = function (listObj, text, parentIds) {
    var rows = cfg.fromCsv(text), problems = [], out = copy(listObj.options), added = 0, updated = 0, seen = [];
    var head = (rows.shift() || []).map(function (x) { return x.trim().toLowerCase(); });
    if (head.slice(0, 3).join() !== 'id,english,hindi') return { ok: false, problems: [{ row: 1, key: 'csv_header' }] };
    if (rows.length > 2000) return { ok: false, problems: [{ row: 1, key: 'csv_big' }] };
    rows.forEach(function (r, n) {
      var id = (r[0] || '').trim(), en = (r[1] || '').trim(), hi = (r[2] || '').trim(), parent = (r[3] || '').trim(), active = (r[4] || '').trim().toLowerCase() !== 'no';
      var line = n + 2;
      if (!cfg.isId(id)) { problems.push({ row: line, key: 'chk_bad_id' }); return; }
      if (seen.indexOf(id) >= 0) { problems.push({ row: line, key: 'chk_dup_id' }); return; }
      seen.push(id);
      if (!en) { problems.push({ row: line, key: 'chk_no_english' }); return; }
      if (en.length > 120 || hi.length > 120) { problems.push({ row: line, key: 'err_long' }); return; }
      if ((listObj.parentList || listObj.parentServices) && parentIds.indexOf(parent) < 0) { problems.push({ row: line, key: 'chk_no_parent' }); return; }
      var o = byId(out, id), number = null;
      if (listObj.numeric && id !== 'custom') {
        var given = (r[5] || '').trim();
        number = given ? Number(given) : (o ? o.value : NaN);
        if (!(number > 0 && Math.floor(number) === number)) { problems.push({ row: line, key: 'err_number' }); return; }
      }
      if (o) updated++; else { o = { id: id }; out.push(o); added++; }
      if (number) o.value = number;
      /* a column that is absent leaves that language as it was; an empty cell clears it */
      var label = copy(o.label || {});
      label.en = en; label.hi = hi;
      [['ru', 'russian'], ['es', 'spanish'], ['fr', 'french']].forEach(function (x) {
        var at = head.indexOf(x[1]);
        if (at < 0) return;
        var v = (r[at] || '').trim();
        if (v) label[x[0]] = v.slice(0, 120); else delete label[x[0]];
      });
      o.label = label; o.active = active;
      if (listObj.parentList || listObj.parentServices) o.parent = parent;
    });
    return problems.length ? { ok: false, problems: problems } : { ok: true, options: out, added: added, updated: updated };
  };

  AS.coverage = function (config) {
    var texts = [];
    (function walk(x) {
      if (Array.isArray(x)) x.forEach(walk);
      else if (x && typeof x === 'object') {
        if (typeof x.en === 'string' && typeof x.hi === 'string') { if (x.en.trim()) texts.push(x); }
        else Object.keys(x).forEach(function (k) { if (k !== 'text') walk(x[k]); });
      }
    })(config);
    var keys = Object.keys(AS.S);
    return AS.LANGUAGES.filter(function (l) { return AS.EXTRA.indexOf(l.id) >= 0; }).map(function (l) {
      return { id: l.id, name: l.name, uiTotal: keys.length, uiMissing: keys.filter(function (k) { return !AS.SX[l.id][k] && !(config.text[k] && config.text[k][l.id]); }).length,
        contentTotal: texts.length, contentMissing: texts.filter(function (x) { return !String(x[l.id] || '').trim() && !AS.builtContent(l.id, x.en); }).length };
    });
  };

  /* ---------- what devotee screens read ---------- */
  var seedData = AS.seed;
  Object.defineProperty(AS.data, 'categories', { enumerable: true, get: function () { return cfg.active().categories.filter(function (x) { return x.active; }); } });
  Object.defineProperty(AS.data, 'services', { enumerable: true, get: function () {
    var c = cfg.active();
    return c.services.filter(function (s) { return s.active && (byId(c.categories, s.category) || {}).active; });
  } });
  Object.defineProperty(AS.data, 'priests', { enumerable: true, configurable: true, get: function () { return cfg.active().professionals.filter(function (p) { return p.active && (p.status === 'verified' || p.status === 'demo'); }); } });
  Object.defineProperty(AS.data, 'temples', { enumerable: true, configurable: true, get: function () { return cfg.active().temples.filter(function (x) { return usablePlace(x, 'verified'); }); } });
  Object.defineProperty(AS.data, 'wiki', { enumerable: true, configurable: true, get: function () { return cfg.active().wiki.filter(function (w) { return w.active; }); } });
  AS.serviceName = function (id) {
    var s = byId(cfg.active().services, id) || byId(seedData.services, id);
    return s ? AS.L(s.name) : id;
  };
  AS.on = function (key) { return cfg.active().switches[key] !== false; };
  /* admin text changes replace the built-in interface text */
  AS.textOverride = function (key) {
    var t = cfg.active().text;
    return own(t, key) ? t[key] : null;
  };
})();

;
/* ===== calc.js ===== */
/* Duration and Samagri calculations (docs/06-business-rules.md, sections 6.1 to 6.3).
   Planning arithmetic only: it does not decide what a tradition requires. */
(function () {
  'use strict';
  var AS = window.AS;
  var calc = AS.calc = {};
  var EPS = 1e-9, MAX_DAYS = 36500;

  function whole(n) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n; }
  function down(n) { return Math.floor(n + EPS); }
  function up(n) { return Math.ceil(n - EPS); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  /* The date on which the given number of working days ends, counting the start day if it is a working day.
     skip: weekday numbers, 0 = Sunday. */
  calc.endDate = function (start, days, skip) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(start || '');
    var closed = (skip || []).map(Number);
    if (!m || !whole(days) || days < 1 || days > MAX_DAYS) return null;
    var open = [0, 1, 2, 3, 4, 5, 6].filter(function (w) { return closed.indexOf(w) < 0; });
    if (!open.length) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]), done = 0;
    for (;;) {
      if (closed.indexOf(d.getDay()) < 0) done++;
      if (done === days) return iso(d);
      d.setDate(d.getDate() + 1);
    }
  };

  /* in: total, performers, rate (per performer per hour), hours (effective, per day), planBy 'auto'|'fixed', fixedDays,
         perMala, completionDays, minDays, maxDays, maxHours, startDate, skip */
  calc.jaap = function (o) {
    if (!whole(o.total) || o.total < 1 || o.total > 1e9) return { ok: false, error: 'dur_need_count' };
    if (!whole(o.performers) || o.performers < 1) return { ok: false, error: 'dur_need_performers' };
    if (!(o.rate > 0)) return { ok: false, error: 'dur_need_rate' };
    if (!(o.hours > 0) || o.hours > 24) return { ok: false, error: 'dur_need_hours' };
    function capacityOf(n) { return down(n * o.rate * o.hours); }
    var capacity = capacityOf(o.performers);
    var r = { ok: true, total: o.total, dailyCapacity: capacity, warnings: [] };
    if (o.planBy === 'fixed') {
      if (!whole(o.fixedDays) || o.fixedDays < 1 || o.fixedDays > MAX_DAYS) return { ok: false, error: 'dur_need_days' };
      r.requiredDaily = up(o.total / o.fixedDays);
      var needed = Math.max(1, up(r.requiredDaily / (o.rate * o.hours)));
      while (capacityOf(needed) < r.requiredDaily) needed++;
      r.performersNeeded = needed;
      r.dailyTarget = r.requiredDaily;
      r.jaapDays = up(o.total / r.requiredDaily);
      if (capacity < r.requiredDaily) r.warnings.push('dur_short');
    } else {
      if (capacity < 1) return { ok: false, error: 'dur_no_capacity' };
      r.jaapDays = up(o.total / capacity);
      r.dailyTarget = Math.min(capacity, o.total);
    }
    if (r.jaapDays > MAX_DAYS) return { ok: false, error: 'dur_too_long' };
    r.lastDay = o.total - (r.jaapDays - 1) * r.dailyTarget;
    r.plannedDays = r.jaapDays;
    /* a minimum number of days set for the ritual overrides the arithmetic */
    if (o.minDays > 0 && r.plannedDays < o.minDays) { r.plannedDays = o.minDays; r.warnings.push('dur_min_days'); }
    if (o.maxDays > 0 && r.plannedDays > o.maxDays) r.warnings.push('dur_max_days');
    if (o.maxHours > 0 && o.hours > o.maxHours) r.warnings.push('dur_max_hours');
    r.completionDays = o.completionDays > 0 ? o.completionDays : 0;
    r.totalDays = r.plannedDays + r.completionDays;
    if (o.perMala > 0) r.malasPerDay = up(r.dailyTarget / o.perMala);
    r.endDate = calc.endDate(o.startDate, r.totalDays, o.skip);
    return r;
  };

  /* Completion counts. A ratio (divisor) is used only where the admin entered one; each is taken from the
     count of the previous counted step, starting with the Jaap total. */
  calc.completion = function (total, steps) {
    var previous = total;
    return (steps || []).map(function (s) {
      if (s.divisor > 0 && previous > 0) { previous = up(previous / s.divisor); return { rite: s.rite, count: previous }; }
      return { rite: s.rite, count: null };
    });
  };

  /* in: hoursPerRecitation, recitations, type 'one_time'|'daily'|'continuous', hoursPerDay, partial */
  calc.paath = function (o) {
    if (o.partial) return { ok: false, error: 'dur_partial' };
    if (!(o.hoursPerRecitation > 0)) return { ok: false, error: 'dur_need_paath' };
    var n = o.recitations || 1;
    var total = Math.round(n * o.hoursPerRecitation * 100) / 100;
    var r = { ok: true, totalHours: total, recitations: n, warnings: [] };
    if (o.type === 'continuous') { r.days = up(total / 24); r.warnings.push('dur_shifts'); return r; }
    if (o.type === 'daily') {
      if (!(o.hoursPerDay > 0) || o.hoursPerDay > 24) return { ok: false, error: 'dur_need_hours' };
      r.days = up(total / o.hoursPerDay);
      return r;
    }
    r.days = o.hoursPerDay > 0 ? up(total / o.hoursPerDay) : 1;
    if (r.days > 1) r.warnings.push('dur_not_one_sitting');
    return r;
  };

  function num(v) { return v === undefined || v === null || String(v).trim() === '' || isNaN(Number(v)) ? 0 : Number(v); }
  function find(list, id) { return (list || []).filter(function (x) { return x.id === id; })[0] || null; }
  calc.find = find;

  /* Everything the duration stage needs, worked out from the booking answers. Answers of hidden questions are ignored. */
  calc.plan = function (c, answers) {
    var shown = AS.cfg.evaluate(c, answers).visible;
    function a(id) { return shown[id] ? answers[id] : undefined; }
    var service = find(c.services, answers.service);
    var ritual = service && service.ritual ? service.ritual : { completion: [], completionDays: 0, minDays: 0, maxDays: 0, maxHours: 0, steps: [] };
    var out = { ritual: ritual, jaap: null, paath: null, anushthanDays: num(a('anushthan_days')) || 0 };
    var start = a('pref_date');
    var skip = [].concat(a('skip_weekdays') || []).map(function (w) { return ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].indexOf(w); }).filter(function (w) { return w >= 0; });
    if (shown.jaap_count) {
      var option = find(c.lists.jaap_counts.options, a('jaap_count'));
      var total = option ? (option.id === 'custom' ? num(a('jaap_custom')) : option.value) : 0;
      var mantra = find(c.mantras, a('mantra'));
      var result = calc.jaap({ total: total, performers: num(a('perform_count')), rate: mantra ? mantra.rate : 0, hours: num(a('hours_per_day')),
        planBy: a('plan_by'), fixedDays: num(a('fixed_days')), perMala: mantra ? mantra.perMala : 0, completionDays: ritual.completionDays,
        minDays: ritual.minDays, maxDays: ritual.maxDays, maxHours: ritual.maxHours, startDate: start, skip: skip });
      out.jaap = { result: result, mantra: mantra, verified: !!(mantra && mantra.rateVerified), completion: calc.completion(total, ritual.completion) };
    }
    if (shown.paath_text) {
      var text = find(c.paaths, a('paath_text'));
      var p = calc.paath({ hoursPerRecitation: text ? text.hours : 0, recitations: num(a('paath_count')) || 1, type: a('paath_type'),
        hoursPerDay: num(a('hours_per_day')), partial: a('paath_extent') === 'partial' });
      if (p.ok) p.endDate = calc.endDate(start, p.days, []);
      out.paath = { result: p, text: text, verified: !!(text && text.verified) };
    }
    var j = out.jaap && out.jaap.result.ok ? out.jaap.result.totalDays : 0;
    var q = out.paath && out.paath.result.ok ? out.paath.result.days : 0;
    /* the longest part is used; whether parts run one after another is decided at review */
    /* a programme spread over several days (often the Premium one) also decides how many days are needed */
    var tier = AS.cfg.tierOf(c, answers);
    var rows = !service ? [] : tier === 'premium' && service.premium && service.premium.schedule.length ? service.premium.schedule : service.schedule || [];
    out.programmeDays = rows.reduce(function (m, r) { return Math.max(m, r.day); }, 0);
    out.days = Math.max(1, j, q, out.anushthanDays, out.programmeDays);
    out.performers = Math.max(1, num(a('perform_count')));
    out.totalCount = out.jaap && out.jaap.result.ok ? out.jaap.result.total : 0;
    return out;
  };

  /* Samagri list for a service. choices: { itemId: { by: 'app'|'customer', add: true } } */
  calc.samagri = function (c, answers, choices) {
    var service = find(c.services, answers.service);
    var entries = service && service.samagri ? service.samagri : [];
    var tier = answers.samagri_tier || 'basic', arrangement = answers.samagri_arrangement || 'app';
    var plan = calc.plan(c, answers);
    var participants = Math.max(1, num(answers.participants));
    var picked = choices || {};
    var replaced = {};
    if (tier === 'premium') entries.forEach(function (e) { if (e.tier === 'premium' && e.replaces) replaced[e.replaces] = true; });
    /* a premium item that takes the place of a required item is required too */
    var requiredBase = {};
    entries.forEach(function (e) { if (e.tier === 'basic' && e.mandatory) requiredBase[e.item] = true; });
    var rows = [], extras = [];
    entries.forEach(function (e) {
      var item = find(c.items, e.item);
      if (!item || !item.active) return;
      var choice = Object.prototype.hasOwnProperty.call(picked, e.item) ? picked[e.item] : {};
      var included;
      if (tier === 'premium') included = !replaced[e.item];
      else if (tier === 'basic') included = e.tier === 'basic';
      else included = (e.tier === 'basic' && e.mandatory) || !!choice.add;
      var factor = 1;
      if (e.scale === 'per_day') factor = plan.days;
      if (e.scale === 'per_performer') factor = plan.performers;
      if (e.scale === 'per_participant') factor = participants;
      if (e.scale === 'per_block') factor = e.block > 0 ? Math.max(1, up(plan.totalCount / e.block)) : 1;
      var step = item.step > 0 ? item.step : 1;
      var qty = Math.round(up((e.qty * factor) / step) * step * 1000) / 1000;
      var by = arrangement === 'customer' ? 'customer' : arrangement === 'partial' && choice.by === 'customer' ? 'customer' : 'app';
      /* some items may only be arranged by the service */
      if (!item.customerMayProvide) by = 'app';
      var required = !!e.mandatory || (tier === 'premium' && !!e.replaces && !!requiredBase[e.replaces]);
      var row = { id: e.item, item: item, qty: qty, unit: item.unit, mandatory: required && included, tier: e.tier, by: by, scale: e.scale,
        canBring: item.customerMayProvide, unavailable: by === 'app' && !item.available,
        substitutes: e.substitutable ? (item.substitutes || []).map(function (s) { return find(c.items, s); }).filter(function (s) { return s && s.active; }) : [] };
      if (included) rows.push(row);
      if (tier === 'custom' && !(e.tier === 'basic' && e.mandatory)) extras.push({ row: row, added: !!choice.add });
    });
    return { rows: rows, extras: extras, hasList: entries.length > 0, days: plan.days, performers: plan.performers, participants: participants };
  };
})();

;
/* ===== team.js ===== */
/* Availability and team selection (docs/06-business-rules.md, sections 6.4 and 6.5).
   DEMO: calendars are kept on this device and nothing is ever reserved. Holds and protection against
   double booking need the database (supabase/migrations/0004_professionals.sql). */
(function () {
  'use strict';
  var AS = window.AS, cfg = AS.cfg, calc = AS.calc;
  var WEEK = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var MAX_CHECKED_DAYS = 400;
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* ---------- calendars ---------- */
  function stored() { var a = AS.store.get('availability', {}); return a && typeof a === 'object' ? a : {}; }
  var avail = AS.avail = {
    get: function (id) {
      var mine = stored();
      var a = own(mine, id) ? mine[id] : own(AS.seed.availability, id) ? AS.seed.availability[id] : null;
      return a ? { days: (a.days || []).slice(), parts: (a.parts || []).slice(), busy: (a.busy || []).slice(), free: (a.free || []).slice() } : null;
    },
    set: function (id, value) { var all = stored(); all[id] = value; AS.store.set('availability', all); },
    clear: function (id) { var all = stored(); all[id] = null; AS.store.set('availability', all); },
    /* 'free' | 'busy' | 'off' | 'unknown'. Without information the answer is always 'unknown', never free. */
    status: function (id, date, part) {
      var a = avail.get(id);
      if (!a) return 'unknown';
      if (a.busy.indexOf(date) >= 0) return 'busy';
      if (a.free.indexOf(date) >= 0) return 'free';
      if (!a.days.length) return 'unknown';
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
      if (!m) return 'unknown';
      var weekday = WEEK[new Date(+m[1], +m[2] - 1, +m[3]).getDay()];
      if (a.days.indexOf(weekday) < 0) return 'off';
      if (part && a.parts.indexOf(part) < 0) return 'off';
      return 'free';
    },
    /* every day is checked: one busy day makes the whole period unavailable; one unknown day keeps it on request */
    period: function (id, dates, part) {
      if (!dates.length) return { state: 'unknown', blocked: [], total: 0 };
      var blocked = [], unknown = 0;
      dates.forEach(function (d) {
        var s = avail.status(id, d, part);
        if (s === 'busy' || s === 'off') blocked.push(d);
        else if (s === 'unknown') unknown++;
      });
      return { state: blocked.length ? 'unavailable' : unknown ? 'unknown' : 'free', blocked: blocked, total: dates.length };
    }
  };

  var team = AS.team = { WEEK: WEEK };

  /* the working days of this booking, from the preferred date and the duration estimate */
  team.dates = function (c, answers) {
    var shown = cfg.evaluate(c, answers).visible;
    var start = shown.pref_date ? answers.pref_date : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(start || '')) return [];
    var plan = calc.plan(c, answers);
    var days = Math.min(plan.days, MAX_CHECKED_DAYS);
    var closed = plan.jaap && shown.skip_weekdays ? [].concat(answers.skip_weekdays || []) : [];
    if (WEEK.every(function (w) { return closed.indexOf(w) >= 0; })) return [];
    var p = start.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]), out = [];
    while (out.length < days) {
      if (closed.indexOf(WEEK[d.getDay()]) < 0) out.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2));
      d.setDate(d.getDate() + 1);
    }
    return out;
  };

  var GRADE = team.GRADE = { aaa: 3, aa: 2, a: 1 };

  function offered(p) { return p.active && (p.status === 'verified' || p.status === 'demo'); }
  team.offered = offered;

  /* May this person take this role in this booking? area: 'online' | 'city' | 'state' | 'travels' | 'confirm' */
  team.check = function (c, person, role, ctx) {
    var why = [];
    if (!offered(person)) why.push('no_status');
    var until = ctx.dates.length ? ctx.dates[ctx.dates.length - 1] : ctx.today;
    var matching = person.competencies.filter(function (x) { return x.service === ctx.service && x.role === role; });
    var current = matching.filter(function (x) { return !x.validUntil || x.validUntil >= until; });
    if (!matching.length) why.push('no_competency');
    else if (!current.length) why.push('expired');
    else if (ctx.restricted && !current.some(function (x) { return x.restricted; })) why.push('no_restricted');
    if (ctx.language && person.languages.indexOf(ctx.language) < 0) why.push('no_language');
    var area = 'confirm';
    if (ctx.mode === 'online') { area = 'online'; if (!person.online) why.push('no_online'); }
    else if (ctx.mode === 'home' || ctx.mode === 'other' || (ctx.mode === 'temple' && ctx.city)) {
      if (ctx.country && ctx.country !== 'in') area = 'confirm';
      else if (ctx.city && person.city === ctx.city) area = 'city';
      else if (person.travel === 'country') area = 'travels';
      else if (ctx.state && person.state === ctx.state) { if (person.travel === 'state') area = 'state'; else if (ctx.city) why.push('no_area'); }
      else if (ctx.state && person.state) why.push('no_area');
    }
    return { ok: !why.length, why: why, area: area };
  };

  team.context = function (c, answers, today) {
    var shown = cfg.evaluate(c, answers).visible;
    function a(id) { return shown[id] ? answers[id] : undefined; }
    /* a temple booking happens in the temple's city */
    var temple = a('mode') === 'temple' && a('temple') ? cfg.byId(c.temples, a('temple')) : null;
    var premium = cfg.tierOf(c, answers) === 'premium';
    var chosenService = cfg.byId(c.services, answers.service);
    return { premium: premium, minGrade: premium && chosenService && chosenService.premium ? chosenService.premium.minGrade : '', service: answers.service, mode: a('mode'), country: a('country'), state: temple && temple.city ? temple.state : a('state'), city: temple && temple.city ? temple.city : a('city'), language: a('lang_priest'), mantraLanguage: a('lang_mantra'),
      restricted: a('ritual_type') === 'tantrik', part: a('day_part') || '', dates: team.dates(c, answers), today: today || cfg.today() };
  };

  /* roles and numbers needed for this booking */
  team.needs = function (c, answers) {
    var service = cfg.byId(c.services, answers.service);
    if (!service) return [];
    var plan = calc.plan(c, answers);
    var shown = cfg.evaluate(c, answers).visible;
    var needs = (service.team || []).map(function (n) {
      var min = n.min, max = n.max;
      /* performers entered at the duration stage are all needed */
      if (n.perPerformer && shown.perform_count && plan.performers > 0) { min = Math.max(n.min, plan.performers); max = Math.max(n.max, min); }
      return { role: n.role, min: min, max: max, mandatory: !!n.mandatory, perPerformer: !!n.perPerformer };
    });
    if (shown.ritual_type && answers.ritual_type === 'tantrik' && !needs.some(function (n) { return n.role === 'tantrik_practitioner'; })) {
      needs.push({ role: 'tantrik_practitioner', min: 1, max: 3, mandatory: true, perPerformer: false });
    }
    var counts = answers.team_counts || {};
    needs.forEach(function (n) {
      var wanted = own(counts, n.role) ? Number(counts[n.role]) : n.min;
      if (!(wanted >= 0) || Math.floor(wanted) !== wanted) wanted = n.min;
      n.count = n.perPerformer ? n.min : Math.min(n.max, Math.max(n.min, wanted));
    });
    return needs;
  };

  /* Order for suggestions. Only suitability counts: no payment, commission or fee is used. */
  function rank(person, verdict, period, ctx) {
    var score = 0, reasons = ['r_competent'];
    if (ctx.language) reasons.push('r_language');
    if (ctx.mantraLanguage && person.languages.indexOf(ctx.mantraLanguage) >= 0) { score += 50; reasons.push('r_mantra_language'); }
    if (period.state === 'free') { score += 1000; reasons.push('r_free'); } else reasons.push('r_on_request');
    if (verdict.area === 'city') { score += 300; reasons.push('r_city'); }
    else if (verdict.area === 'state') { score += 200; reasons.push('r_state'); }
    else if (verdict.area === 'travels') { score += 100; reasons.push('r_travels'); }
    else if (verdict.area === 'confirm') reasons.push('r_area_confirm');
    score += Math.min(person.experience, 49);
    /* the declared grade counts only for a Premium booking, below availability and place */
    if (ctx.premium && person.grade) { score += GRADE[person.grade] * 20; reasons.push('r_grade_' + person.grade); }
    return { score: score, reasons: reasons };
  }

  team.candidates = function (c, role, ctx) {
    return c.professionals.map(function (p) {
      var verdict = team.check(c, p, role, ctx);
      if (!verdict.ok) return null;
      var period = avail.period(p.id, ctx.dates, ctx.part);
      var r = rank(p, verdict, period, ctx);
      return { person: p, area: verdict.area, period: period, score: r.score, reasons: r.reasons };
    }).filter(Boolean).sort(function (x, y) { return y.score - x.score || (x.person.id < y.person.id ? -1 : 1); });
  };

  /* Fill as many places as possible with different people, preferring higher ranked ones.
     Places move between people when that is the only way to fill another place. */
  function fill(places, taken) {
    var holder = {}; /* person id -> place index */
    var result = places.map(function () { return null; });
    function tryPlace(i, seen) {
      var list = places[i].candidates, j, id;
      function open(x) { return taken.indexOf(x) < 0 && !own(seen, x); }
      /* first the best person nobody holds yet, so that earlier places keep their better choice */
      for (j = 0; j < list.length; j++) {
        id = list[j];
        if (open(id) && !own(holder, id)) { seen[id] = true; holder[id] = i; result[i] = id; return true; }
      }
      /* only then move someone, if their place can be filled by another person */
      for (j = 0; j < list.length; j++) {
        id = list[j];
        if (!open(id)) continue;
        seen[id] = true;
        if (tryPlace(holder[id], seen)) { holder[id] = i; result[i] = id; return true; }
      }
      return false;
    }
    places.forEach(function (_, i) { tryPlace(i, {}); });
    return result;
  }

  team.plan = function (c, answers, today) {
    var ctx = team.context(c, answers, today);
    var method = answers.team_method || '';
    var chosen = answers.team_choices || {};
    var needs = team.needs(c, answers);
    var lead = needs.filter(function (n) { return n.mandatory; })[0];
    var used = [];
    var roles = needs.map(function (n) {
      var list = team.candidates(c, n.role, ctx);
      var seniorOnly = method === 'senior' && lead && n.role === lead.role;
      /* in a Premium booking the lead must have at least the grade set for the service; it is never lowered quietly */
      var gradeNeeded = ctx.premium && lead && n.role === lead.role ? ctx.minGrade : '';
      if (gradeNeeded) list = list.filter(function (x) { return (GRADE[x.person.grade] || 0) >= GRADE[gradeNeeded]; });
      if (seniorOnly) list = list.filter(function (x) { return x.person.senior; });
      var picked = [];
      if (method === 'choose' || method === 'senior' || method === 'recommend') {
        picked = (own(chosen, n.role) ? [].concat(chosen[n.role]) : []).filter(function (id) { return list.some(function (x) { return x.person.id === id; }); }).slice(0, n.count);
        used = used.concat(picked);
      }
      return { role: n.role, min: n.min, max: n.max, count: n.count, mandatory: n.mandatory, perPerformer: n.perPerformer, candidates: list, picked: picked, suggested: [], seniorOnly: seniorOnly, gradeNeeded: gradeNeeded };
    });
    /* places still open: could eligible, not unavailable people fill them? */
    var places = [];
    [true, false].forEach(function (must) {
      roles.forEach(function (r) {
        if (r.mandatory !== must) return;
        var open = r.count - r.picked.length;
        var ids = r.candidates.filter(function (x) { return x.period.state !== 'unavailable'; }).map(function (x) { return x.person.id; });
        for (var i = 0; i < open; i++) places.push({ role: r, candidates: ids });
      });
    });
    var filled = fill(places, used);
    filled.forEach(function (id, i) { if (id) places[i].role.suggested.push(id); });

    var named = method === 'full_team';
    var shortage = [], members = [];
    roles.forEach(function (r) {
      r.canFill = r.picked.length + r.suggested.length;
      if (r.canFill < r.count) shortage.push({ role: r.role, missing: r.count - r.canFill, mandatory: r.mandatory });
      r.members = r.picked.concat(named ? r.suggested : []);
      r.members.forEach(function (id) { members.push({ role: r, id: id }); });
    });
    var places_needed = roles.reduce(function (s, r) { return s + (r.mandatory ? r.count : 0); }, 0);
    var named_mandatory = roles.reduce(function (s, r) { return s + (r.mandatory ? r.members.length : 0); }, 0);
    var states = members.map(function (m) { return avail.period(m.id, ctx.dates, ctx.part).state; });
    var status;
    if (!needs.length) status = 'team_none';
    else if (shortage.some(function (s) { return s.mandatory; })) status = 'team_short';
    else if (states.indexOf('unavailable') >= 0) status = 'team_conflict';
    /* "all free" is said only when every required place has a named person who is free on every day */
    else if (named_mandatory === places_needed && places_needed > 0 && ctx.dates.length && states.every(function (s) { return s === 'free'; })) status = 'team_free';
    else status = named_mandatory === places_needed && places_needed > 0 ? 'team_request' : 'team_assign';
    return { ctx: ctx, method: method, roles: roles, shortage: shortage, status: status, dates: ctx.dates };
  };

  /* Choices that block the next step. A shortage does not block: operations review it. */
  team.error = function (c, answers, today) {
    var chosen = answers.team_choices || {};
    if (['choose', 'senior', 'recommend'].indexOf(answers.team_method) < 0) return null;
    var plan = team.plan(c, answers, today);
    var all = [];
    plan.roles.forEach(function (r) { all = all.concat(r.picked); });
    if (all.some(function (id, i) { return all.indexOf(id) !== i; })) return 'err_team_twice';
    var busy = plan.roles.some(function (r) { return r.picked.some(function (id) { return avail.period(id, plan.dates, plan.ctx.part).state === 'unavailable'; }); });
    if (busy) return 'err_team_busy';
    var dropped = plan.roles.some(function (r) { return own(chosen, r.role) && [].concat(chosen[r.role]).slice(0, r.count).some(function (id) { return r.picked.indexOf(id) < 0; }); });
    return dropped ? 'err_team_gone' : null;
  };

  /* forget chosen people who no longer fit, for example after the date or city changes */
  team.tidy = function (c, answers, today) {
    if (!answers.team_choices) return;
    var plan = team.plan(c, answers, today), kept = {};
    plan.roles.forEach(function (r) { if (r.picked.length) kept[r.role] = r.picked.slice(); });
    answers.team_choices = kept;
  };
})();

;
/* ===== venue.js ===== */
/* Temple, hotel, food and vehicle calculations (docs/06-business-rules.md, sections 6.5 and 6.6).
   Estimates only. Nothing is reserved. Money is added in paise so that rupee amounts stay exact. */
(function () {
  'use strict';
  var AS = window.AS, cfg = AS.cfg, team = AS.team;
  var venue = AS.venue = {};
  var MEALS = ['breakfast', 'lunch', 'dinner'];
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function num(v) { return v === undefined || v === null || String(v).trim() === '' || isNaN(Number(v)) ? 0 : Number(v); }
  function paise(rupees) { return Math.round(rupees * 100); }
  function rupees(p) { return p / 100; }
  function sum(list) { return list.reduce(function (a, b) { return a + b; }, 0); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dateOf(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }

  /* each night from check-in up to the day before check-out */
  venue.nights = function (checkin, checkout) {
    var a = dateOf(checkin), b = dateOf(checkout), out = [];
    if (!a || !b) return out;
    while (a < b && out.length < 400) { out.push(iso(a)); a.setDate(a.getDate() + 1); }
    return out;
  };
  venue.addDays = function (date, n) { var d = dateOf(date); if (!d) return ''; d.setDate(d.getDate() + n); return iso(d); };
  function shown(c, answers) {
    var v = cfg.evaluate(c, answers).visible;
    return function (id) { return v[id] ? answers[id] : undefined; };
  }

  /* ---------- demo numbers per date ---------- */
  function inventory() {
    var v = AS.store.get('inventory', null) || AS.seed.inventory;
    return { rooms: v.rooms || {}, vehicles: v.vehicles || {}, temples: v.temples || {} };
  }
  venue.inventory = {
    get: inventory,
    /* count === null removes the entry, so the date is "on request" again */
    setCount: function (kind, key, date, count) {
      var all = JSON.parse(JSON.stringify(inventory()));
      if (!own(all[kind], key)) all[kind][key] = {};
      if (count === null) delete all[kind][key][date]; else all[kind][key][date] = count;
      AS.store.set('inventory', all);
    },
    toggleClosed: function (templeId, date) {
      var all = JSON.parse(JSON.stringify(inventory()));
      var list = own(all.temples, templeId) ? all.temples[templeId] : [];
      all.temples[templeId] = list.indexOf(date) >= 0 ? list.filter(function (d) { return d !== date; }) : list.concat(date);
      AS.store.set('inventory', all);
    },
    /* 'enough' | 'short' | 'unknown'. A date without a number is unknown, never available. */
    check: function (kind, key, dates, needed) {
      var days = own(inventory()[kind], key) ? inventory()[kind][key] : {};
      var unknown = false, lowest = null;
      for (var i = 0; i < dates.length; i++) {
        if (!own(days, dates[i])) { unknown = true; continue; }
        if (lowest === null || days[dates[i]] < lowest) lowest = days[dates[i]];
      }
      if (lowest !== null && lowest < needed) return { state: 'short', free: lowest };
      if (!dates.length || unknown) return { state: 'unknown', free: null };
      return { state: 'enough', free: lowest };
    }
  };

  /* the place the booking happens: the temple's city, or the city entered */
  venue.temple = function (c, answers) {
    var a = shown(c, answers);
    return a('mode') === 'temple' && a('temple') ? cfg.byId(c.temples, a('temple')) : null;
  };
  venue.city = function (c, answers) {
    var temple = venue.temple(c, answers);
    if (temple) return temple.city || '';
    return shown(c, answers)('city') || '';
  };

  /* ---------- temple ---------- */
  venue.templeCheck = function (c, answers, today) {
    var temple = venue.temple(c, answers);
    if (!temple) return null;
    var seva = temple.sevas.filter(function (s) { return s.service === answers.service; })[0];
    var dates = team.dates(c, answers);
    var closedDates = own(inventory().temples, temple.id) ? inventory().temples[temple.id] : [];
    var closed = dates.filter(function (d) { return closedDates.indexOf(d) >= 0 || temple.closedDays.indexOf(team.WEEK[dateOf(d).getDay()]) >= 0; });
    var earliest = seva ? venue.addDays(today || cfg.today(), seva.leadDays) : '';
    return { temple: temple, seva: seva || null, dates: dates, closed: closed, earliest: earliest, tooSoon: !!(dates.length && earliest && dates[0] < earliest) };
  };

  /* ---------- hotel ---------- */
  venue.tariffOn = function (room, date) {
    var season = room.seasons.filter(function (s) { return s.from <= date && date <= s.to; })[0];
    return season ? season.tariff : room.tariff;
  };
  /* in: room, rooms, nights (list of dates), persons, plan, taxPercent */
  venue.hotelCost = function (o) {
    if (!o.nights.length) return { ok: false, error: 'stay_need_dates' };
    if (!(o.rooms >= 1) || !(o.persons >= 1)) return { ok: false, error: 'stay_need_numbers' };
    var room = o.room;
    if (o.persons > o.rooms * (room.capacity + room.extraAllowed)) return { ok: false, error: 'stay_over_capacity' };
    if (o.plan && !own(room.plans, o.plan)) return { ok: false, error: 'stay_no_plan' };
    var tariffs = o.nights.map(function (d) { return venue.tariffOn(room, d); });
    var quote = tariffs.some(function (x) { return !(x > 0); });
    var extraPersons = Math.max(0, o.persons - o.rooms * room.capacity);
    var roomP = sum(tariffs.map(function (x) { return paise(x) * o.rooms; }));
    var extraP = paise(room.extraCharge) * extraPersons * o.nights.length;
    var mealsP = o.plan ? paise(room.plans[o.plan]) * o.persons * o.nights.length : 0;
    var before = roomP + extraP + mealsP;
    var taxP = o.taxPercent > 0 ? Math.round(before * o.taxPercent / 100) : 0;
    return { ok: true, quote: quote, nights: o.nights.length, extraPersons: extraPersons, roomCharge: rupees(roomP), extraCharge: rupees(extraP), mealCharge: rupees(mealsP),
      tax: rupees(taxP), taxKnown: o.taxPercent > 0, total: rupees(before + taxP) };
  };

  venue.hotels = function (c, answers) {
    var a = shown(c, answers);
    var city = venue.city(c, answers);
    var nights = venue.nights(a('checkin'), a('checkout'));
    var rooms = num(a('rooms')), persons = num(a('stay_persons')), plan = a('meal_plan') || '';
    var budget = num(a('budget')), wantStars = a('hotel_stars'), wantCategory = a('room_category');
    var starsOption = wantStars ? cfg.byId(c.lists.hotel_stars.options, wantStars) : null;
    var rows = [];
    c.hotels.forEach(function (hotel) {
      if (!cfg.usable(hotel, 'listed') || !city || hotel.city !== city) return;
      hotel.rooms.forEach(function (room) {
        if (!room.active) return;
        var cost = venue.hotelCost({ room: room, rooms: rooms, persons: persons, nights: nights, plan: plan, taxPercent: hotel.taxPercent });
        var avail = venue.inventory.check('rooms', hotel.id + '/' + room.id, nights, Math.max(1, rooms));
        var first = nights.length ? venue.tariffOn(room, nights[0]) : room.tariff;
        /* preferences order the list and are marked; they never hide a choice */
        var matches = (!starsOption || hotel.stars === starsOption.value) && (!wantCategory || room.category === wantCategory);
        var overBudget = budget > 0 && first > budget;
        rows.push({ key: hotel.id + '/' + room.id, hotel: hotel, room: room, tariff: first, cost: cost, avail: avail, matches: matches, overBudget: overBudget,
          fits: !rooms || !persons || persons <= rooms * (room.capacity + room.extraAllowed), planOffered: !plan || own(room.plans, plan) });
      });
    });
    rows.sort(function (x, y) {
      return (y.fits && y.planOffered ? 1 : 0) - (x.fits && x.planOffered ? 1 : 0) || (y.matches ? 1 : 0) - (x.matches ? 1 : 0) || (x.overBudget ? 1 : 0) - (y.overBudget ? 1 : 0) || x.tariff - y.tariff || (x.key < y.key ? -1 : 1);
    });
    return { city: city, nights: nights, rooms: rooms, persons: persons, plan: plan, rows: rows };
  };
  venue.hotelChoice = function (c, answers) {
    if (shown(c, answers)('stay_need') !== 'app' || !answers.hotel_choice) return null;
    return venue.hotels(c, answers).rows.filter(function (r) { return r.key === answers.hotel_choice; })[0] || null;
  };

  /* ---------- food ---------- */
  /* meals already in the hotel plan, for the people and nights staying */
  function covered(c, answers) {
    var a = shown(c, answers);
    if (a('stay_need') !== 'app') return { meals: [], persons: 0, nights: 0 };
    var plan = cfg.byId(c.lists.meal_plans.options, a('meal_plan'));
    return { meals: plan ? plan.includes || [] : [], persons: num(a('stay_persons')), nights: venue.nights(a('checkin'), a('checkout')).length };
  }
  /* meal-wise persons and days: answers.food_meals[meal] = { persons, days } overrides the general numbers */
  venue.food = function (c, answers) {
    var a = shown(c, answers);
    var chosen = [].concat(a('meals') || []);
    var kind = a('food_package');
    if (!kind) return null;
    var city = venue.city(c, answers);
    var pack = c.foodPackages.filter(function (p) { return cfg.usable(p, 'listed') && p.kind === kind && (!p.cities.length || p.cities.indexOf(city) >= 0); })[0] || null;
    var plan = covered(c, answers);
    var extra = a('food_extra') === 'yes';
    var own_ = answers.food_meals || {};
    var rows = MEALS.filter(function (m) { return chosen.indexOf(m) >= 0; }).map(function (meal) {
      var mine = own(own_, meal) ? own_[meal] : {};
      function count(v, d, max) { var n = v === undefined || v === '' ? d : Number(v); return n >= 0 && Math.floor(n) === n && n <= max ? n : d; }
      var persons = count(mine.persons, num(a('food_persons')), 5000), days = count(mine.days, num(a('food_days')), 365);
      var meals = persons * days;
      var inPlan = !extra && plan.meals.indexOf(meal) >= 0 ? Math.min(persons, plan.persons) * Math.min(days, plan.nights) : 0;
      var chargeable = meals - inPlan;
      var rate = pack ? pack.rates[meal] : 0;
      return { meal: meal, persons: persons, days: days, meals: meals, inPlan: inPlan, chargeable: chargeable, rate: rate, amount: rupees(paise(rate) * chargeable), quote: chargeable > 0 && !(rate > 0) };
    });
    return { pack: pack, rows: rows, total: rupees(sum(rows.map(function (r) { return paise(r.amount); }))), quote: !pack || rows.some(function (r) { return r.quote; }) };
  };

  /* ---------- vehicles ---------- */
  venue.suggestedCount = function (v, passengers, luggage) {
    return Math.max(1, Math.ceil(passengers / v.passengers), luggage > 0 && v.luggage > 0 ? Math.ceil(luggage / v.luggage) : 1);
  };
  /* in: vehicle, count, days, distance, waiting, nights, stops */
  venue.fare = function (o) {
    var v = o.vehicle;
    var quote = !(v.base > 0) && !(v.perKm > 0);
    var extraKm = Math.max(0, o.distance - v.includedKm * o.days);
    var lines = {
      base: paise(v.base) * o.days * o.count,
      distance: Math.round(paise(v.perKm) * extraKm) * o.count,
      driver: paise(v.driverPerDay) * o.days * o.count,
      night: paise(v.nightCharge) * o.nights * o.count,
      waiting: paise(v.waitingPerHour) * o.waiting * o.count,
      stops: paise(v.stopCharge) * o.stops * o.count
    };
    var out = { quote: quote, extraKm: extraKm, distanceGiven: o.distance > 0, total: 0 };
    Object.keys(lines).forEach(function (k) { out.total += lines[k]; out[k] = rupees(lines[k]); });
    out.total = rupees(out.total);
    return out;
  };
  venue.vehicles = function (c, answers) {
    var a = shown(c, answers);
    var city = venue.city(c, answers);
    var passengers = num(a('passengers')), luggage = num(a('luggage'));
    var from = a('pickup_date'), to = a('drop_date');
    var dates = from && to && to >= from ? venue.nights(from, venue.addDays(to, 1)) : [];
    var choice = answers.vehicle_choice || {};
    var rows = c.vehicles.filter(function (v) { return cfg.usable(v, 'listed') && (!v.cities.length || !city || v.cities.indexOf(city) >= 0); }).map(function (v) {
      var suggested = venue.suggestedCount(v, Math.max(1, passengers), luggage);
      var count = choice.id === v.id && choice.count >= 1 ? Math.floor(choice.count) : suggested;
      return { vehicle: v, count: count, suggested: suggested, chosen: choice.id === v.id,
        holds: passengers <= v.passengers * count && (luggage === 0 || luggage <= v.luggage * count),
        avail: venue.inventory.check('vehicles', v.id, dates, count),
        fare: dates.length ? venue.fare({ vehicle: v, count: count, days: dates.length, distance: num(a('distance_km')), waiting: num(a('waiting_hours')), nights: num(a('night_count')), stops: num(a('stops_count')) }) : null };
    });
    rows.sort(function (x, y) { return x.suggested - y.suggested || x.vehicle.passengers - y.vehicle.passengers || (x.vehicle.id < y.vehicle.id ? -1 : 1); });
    return { rows: rows, dates: dates, passengers: passengers, luggage: luggage };
  };
  venue.vehicleChoice = function (c, answers) {
    if (shown(c, answers)('travel_need') !== 'app') return null;
    return venue.vehicles(c, answers).rows.filter(function (r) { return r.chosen; })[0] || null;
  };

  /* ---------- checks that block a stage ---------- */
  venue.error = function (c, answers, step, today) {
    var a = shown(c, answers);
    function bad(field, key) { return { field: field, key: key }; }
    if (step === 5 || step === 8) {
      var t = venue.templeCheck(c, answers, today);
      if (t && t.tooSoon) return bad(step === 5 ? 'pref_date' : 'schedule', 'err_temple_lead');
      if (t && t.closed.length) return bad(step === 5 ? 'pref_date' : 'schedule', 'err_temple_closed');
    }
    if (step === 11) {
      if (a('food_need') === 'hotel_plan') {
        var stay = a('stay_need');
        if (stay === 'none' || (stay === 'app' && (!a('meal_plan') || a('meal_plan') === 'room_only'))) return bad('food_need', 'err_no_hotel_plan');
      }
      if (a('stay_need') === 'app' && answers.hotel_choice) {
        var row = venue.hotelChoice(c, answers);
        if (!row) return bad('hotel', 'err_hotel_gone');
        if (!row.fits) return bad('hotel', 'err_capacity');
        if (!row.planOffered) return bad('hotel', 'err_plan_not_offered');
        if (row.avail.state === 'short') return bad('hotel', 'err_rooms_short');
      }
    }
    if (step === 12 && a('travel_need') === 'app' && answers.vehicle_choice && answers.vehicle_choice.id) {
      var v = venue.vehicleChoice(c, answers);
      if (!v) return bad('vehicle', 'err_vehicle_gone');
      if (!v.holds) return bad('vehicle', 'err_vehicle_capacity');
      if (v.avail.state === 'short') return bad('vehicle', 'err_vehicle_short');
    }
    return null;
  };

  /* forget a hotel or vehicle that no longer belongs to the chosen place */
  venue.tidy = function (c, answers) {
    if (answers.hotel_choice) {
      var city = venue.city(c, answers), id = String(answers.hotel_choice).split('/')[0];
      var hotel = cfg.byId(c.hotels, id);
      if (!hotel || !cfg.usable(hotel, 'listed') || (city && hotel.city !== city)) delete answers.hotel_choice;
    }
    if (answers.vehicle_choice) {
      var v = cfg.byId(c.vehicles, answers.vehicle_choice.id), where = venue.city(c, answers);
      if (!v || !cfg.usable(v, 'listed') || (v.cities.length && where && v.cities.indexOf(where) < 0)) delete answers.vehicle_choice;
    }
  };
  venue.MEALS = MEALS;
})();

;
/* ===== finance.js ===== */
/* Pricing, quotations, payments, invoices, cancellation and refunds (docs/06-business-rules.md, 6.7 to 6.9).
   DEMO: everything is kept on this device. NO MONEY is collected or moved. Names typed as "recorded by" or
   "approved by" are not verified. With the database these rules run on the server (supabase/migrations/0006).
   All sums are done in paise (whole numbers) so that rupee amounts stay exact. */
(function () {
  'use strict';
  var AS = window.AS, cfg = AS.cfg, calc = AS.calc, venue = AS.venue, team = AS.team;
  var fin = AS.finance = {};
  var COMPONENTS = fin.COMPONENTS = ['ritual', 'main_priest', 'support_priest', 'acharya', 'samagri', 'special', 'platform', 'other'];
  var CALCS = fin.CALCS = ['fixed', 'per_day', 'per_person', 'per_performer', 'per_performer_day', 'per_block', 'percent', 'quote'];
  var METHODS = fin.METHODS = ['cash', 'bank_transfer', 'upi', 'cheque'];
  var SUPPLIERS = fin.SUPPLIERS = ['priest', 'samagri', 'temple', 'hotel', 'food', 'transport'];
  /* which cancellation policy and supplier a kind of line belongs to */
  var CATEGORY = { ritual: 'ritual', main_priest: 'priest', support_priest: 'priest', acharya: 'priest', samagri: 'samagri', temple: 'temple', hotel: 'hotel', food: 'food', travel: 'travel', special: 'other', platform: 'platform', other: 'other' };
  var SUPPLIER_OF = { main_priest: 'priest', support_priest: 'priest', acharya: 'priest', samagri: 'samagri', temple: 'temple', hotel: 'hotel', food: 'food', travel: 'transport' };
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  var P = fin.paise = function (rupees) { return Math.round(Number(rupees) * 100); };
  var R = fin.rupees = function (paise) { return paise / 100; };
  function sum(list) { return list.reduce(function (a, b) { return a + b; }, 0); }

  /* Share a whole number of paise in proportion to weights, so that the parts add up exactly. */
  fin.share = function (total, weights) {
    var all = sum(weights);
    if (!(total > 0) || !(all > 0)) return weights.map(function () { return 0; });
    var parts = weights.map(function (w) { return Math.floor(total * w / all); });
    var rest = total - sum(parts);
    weights.map(function (w, i) { return { i: i, r: (total * w / all) - Math.floor(total * w / all), w: w }; })
      .filter(function (x) { return x.w > 0; })
      .sort(function (a, b) { return b.r - a.r || a.i - b.i; })
      .forEach(function (x) { if (rest > 0) { parts[x.i]++; rest--; } });
    return parts;
  };

  /* ---------- price rules ---------- */
  function matches(r, ctx) {
    return r.active && (!r.services.length || r.services.indexOf(ctx.service) >= 0) && (!r.tiers.length || r.tiers.indexOf(ctx.tier) >= 0) &&
      (!r.modes.length || r.modes.indexOf(ctx.mode) >= 0) && (!r.from || ctx.date >= r.from) && (!r.to || ctx.date <= r.to);
  }
  fin.specificity = function (r) { return (r.services.length ? 4 : 0) + (r.tiers.length ? 2 : 0) + (r.modes.length ? 1 : 0); };
  /* exactly one rule per component and role: highest priority, then the most specific. This stops double charging. */
  fin.pickRule = function (c, component, role, ctx) {
    return c.priceRules.filter(function (r) { return r.component === component && (r.role || '') === (role || '') && matches(r, ctx); })
      .sort(function (a, b) { return b.priority - a.priority || fin.specificity(b) - fin.specificity(a) || (a.id < b.id ? -1 : 1); })[0] || null;
  };

  function line(key, component, label, amount, more) {
    var l = { key: key, component: component, label: label, quantity: 1, rate: null, amount: amount === null ? null : R(P(amount)), state: amount === null ? 'quote' : 'fixed', taxCategory: 'ritual_service', taxRate: null, excluded: false, reason: '', rule: '' };
    if (more) Object.keys(more).forEach(function (k) { l[k] = more[k]; });
    return l;
  }
  function T(en, hi) { return { en: en, hi: hi }; }
  function words(key) { var pair = AS.S[key]; return pair ? T(pair[0], pair[1]) : T(key, key); }
  function join(a, b) {
    var out = T(a.en + ': ' + b.en, (a.hi || a.en) + ': ' + (b.hi || b.en));
    AS.EXTRA.forEach(function (x) { if (a[x] || b[x]) out[x] = (a[x] || a.en) + ': ' + (b[x] || b.en); });
    return out;
  }

  /* The estimate for a set of booking answers. Hidden answers are ignored. */
  fin.lines = function (c, answers, today) {
    var shown = cfg.evaluate(c, answers).visible;
    function a(id) { return shown[id] ? answers[id] : undefined; }
    var service = cfg.byId(c.services, answers.service);
    if (!service) return [];
    var plan = calc.plan(c, answers), tier = cfg.tierOf(c, answers);
    var ctx = { service: service.id, tier: tier, mode: a('mode') || '', date: a('pref_date') || today || cfg.today() };
    var out = [], included = [];

    function priced(rule, key, component, label, performers) {
      var q = 1;
      if (rule.calc === 'per_day') q = plan.days;
      if (rule.calc === 'per_person') q = Math.max(1, Number(a('participants')) || 1);
      if (rule.calc === 'per_performer') q = performers;
      if (rule.calc === 'per_performer_day') q = performers * plan.days;
      if (rule.calc === 'per_block') {
        if (!plan.totalCount) return line(key, component, label, null, { taxCategory: rule.taxCategory, rule: rule.id });
        q = Math.ceil(plan.totalCount / rule.block);
      }
      if (rule.calc === 'quote' || !(rule.rate > 0)) return line(key, component, label, null, { taxCategory: rule.taxCategory, rule: rule.id });
      return line(key, component, label, R(P(rule.rate) * q), { quantity: q, rate: rule.rate, taxCategory: rule.taxCategory, rule: rule.id });
    }

    /* ritual fee; what it includes is not charged again */
    var fee = fin.pickRule(c, 'ritual', '', ctx);
    if (fee) { out.push(priced(fee, 'ritual', 'ritual', fee.name, 1)); included = fee.includes; }
    else out.push(line('ritual', 'ritual', join(words('comp_ritual'), service.name), null));

    team.needs(c, answers).forEach(function (n) {
      if (!(n.count > 0)) return;
      var component = n.role === 'main_priest' ? 'main_priest' : /acharya/.test(n.role) ? 'acharya' : 'support_priest';
      if (included.indexOf(component) >= 0) return;
      var role = cfg.byId(c.lists.pro_roles.options, n.role);
      var rule = fin.pickRule(c, component, n.role, ctx);
      var label = T(role.label.en + ' × ' + n.count, (role.label.hi || role.label.en) + ' × ' + n.count);
      AS.EXTRA.forEach(function (x) { if (role.label[x]) label[x] = role.label[x] + ' × ' + n.count; });
      out.push(rule ? priced(rule, 'team_' + n.role, component, label, n.count) : line('team_' + n.role, component, label, null, { taxCategory: 'priest_service' }));
    });

    /* Samagri: either the package price or the sum of the items, never both */
    if (a('samagri_arrangement') && included.indexOf('samagri') < 0) {
      var s = calc.samagri(c, answers, answers.samagri_choices);
      var ours = s.rows.filter(function (r) { return r.by === 'app'; });
      var pack = fin.pickRule(c, 'samagri', '', ctx);
      if (pack && a('samagri_arrangement') === 'app' && a('samagri_tier') !== 'custom') out.push(priced(pack, 'samagri', 'samagri', pack.name, 1));
      else if (!s.hasList) { if (a('samagri_arrangement') !== 'customer') out.push(line('samagri', 'samagri', words('comp_samagri'), null, { taxCategory: 'goods' })); }
      else if (ours.length) {
        var known = 0, missing = 0;
        ours.forEach(function (r) { if (r.item.price > 0) known += Math.round(P(r.item.price) * r.qty / r.item.step); else missing++; });
        if (known) out.push(line('samagri', 'samagri', words('samagri_items_line'), R(known), { state: 'estimated', taxCategory: 'goods' }));
        if (missing) out.push(line('samagri_more', 'samagri', words('samagri_more_line'), null, { taxCategory: 'goods' }));
      }
    }

    var temple = venue.temple(c, answers);
    if (temple) {
      var seva = temple.sevas.filter(function (x) { return x.service === service.id; })[0];
      out.push(line('temple', 'temple', join(words('seva_charge'), temple.name), seva && seva.charge > 0 ? seva.charge : null, { state: seva && seva.charge > 0 ? 'estimated' : 'quote', taxCategory: 'temple' }));
    }

    if (a('stay_need') === 'app') {
      var room = venue.hotelChoice(c, answers);
      if (room && room.cost.ok && !room.cost.quote) {
        /* the hotel's own tax percent, when entered, is used instead of the general rate */
        var before = R(P(room.cost.total) - P(room.cost.tax));
        out.push(line('hotel', 'hotel', join(words('comp_hotel'), room.hotel.name), before, { state: 'estimated', taxCategory: 'hotel', taxRate: room.hotel.taxPercent > 0 ? room.hotel.taxPercent : null }));
      } else out.push(line('hotel', 'hotel', words('comp_hotel'), null, { taxCategory: 'hotel' }));
    }
    var food = a('food_need');
    if (food === 'app' || food === 'satvik') {
      var meals = venue.food(c, answers);
      if (meals && meals.rows.length) {
        if (meals.total > 0) out.push(line('food', 'food', words('comp_food'), meals.total, { state: 'estimated', taxCategory: 'food' }));
        if (meals.quote) out.push(line('food_more', 'food', words('food_more_line'), null, { taxCategory: 'food' }));
      } else out.push(line('food', 'food', words('comp_food'), null, { taxCategory: 'food' }));
    }
    if (food === 'temple_food') out.push(line('food', 'food', words('comp_food'), null, { taxCategory: 'food' }));
    if (a('travel_need') === 'app') {
      var car = venue.vehicleChoice(c, answers);
      if (car && car.fare && !car.fare.quote) out.push(line('travel', 'travel', join(words('comp_travel'), car.vehicle.name), car.fare.total, { state: 'estimated', taxCategory: 'transport' }));
      else out.push(line('travel', 'travel', words('comp_travel'), null, { taxCategory: 'transport' }));
    }
    if (a('intercity_need') === 'yes') out.push(line('intercity', 'travel', words('intercity_h'), null, { taxCategory: 'transport' }));

    ['special', 'other'].forEach(function (component) {
      var rule = fin.pickRule(c, component, '', ctx);
      if (rule) out.push(priced(rule, component, component, rule.name, 1));
    });
    /* the platform fee comes last because it may be a percentage of other lines */
    var platform = fin.pickRule(c, 'platform', '', ctx);
    if (platform) {
      if (platform.calc === 'percent') {
        var base = sum(out.filter(function (l) { return l.amount !== null && platform.percentOf.indexOf(l.component) >= 0; }).map(function (l) { return P(l.amount); }));
        out.push(line('platform', 'platform', platform.name, R(Math.round(base * platform.rate / 100)), { taxCategory: platform.taxCategory, rule: platform.id }));
      } else out.push(priced(platform, 'platform', 'platform', platform.name, 1));
    }
    return out;
  };

  /* Discount first (shared over the lines), then tax line by line. A rate that was never entered is "not known",
     which is different from 0%. */
  fin.totals = function (lines, policies, discount) {
    var used = lines.filter(function (l) { return !l.excluded && l.amount !== null; });
    var subtotal = sum(used.map(function (l) { return P(l.amount); }));
    var eligible = used.map(function (l) { return l.component === 'temple' ? 0 : P(l.amount); }); /* temple charges are passed through undiscounted */
    var off = Math.min(Math.max(0, P(discount || 0)), sum(eligible));
    var shares = fin.share(off, eligible);
    var taxAdded = 0, taxInside = 0, unknown = false;
    var rows = used.map(function (l, i) {
      var taxable = P(l.amount) - shares[i];
      var policy = policies.tax[l.taxCategory] || { rate: null, inclusive: false };
      var rate = l.taxRate !== null && l.taxRate !== undefined ? l.taxRate : policy.rate;
      var added = 0, inside = 0;
      if (rate === null || rate === undefined) { if (taxable > 0) unknown = true; }
      else if (policy.inclusive && (l.taxRate === null || l.taxRate === undefined)) inside = taxable - Math.round(taxable * 100 / (100 + rate));
      else added = Math.round(taxable * rate / 100);
      taxAdded += added; taxInside += inside;
      return { key: l.key, component: l.component, category: CATEGORY[l.component] || 'other', amount: R(P(l.amount)), discount: R(shares[i]), tax: R(added), taxInside: R(inside), total: R(taxable + added) };
    });
    var total = subtotal - off + taxAdded;
    var round = policies.roundRupee ? Math.round(total / 100) * 100 - total : 0;
    return { rows: rows, subtotal: R(subtotal), discount: R(off), tax: R(taxAdded), taxInside: R(taxInside), taxUnknown: unknown, roundOff: R(round), total: R(total + round),
      unpriced: lines.filter(function (l) { return !l.excluded && l.amount === null; }).length };
  };

  /* ---------- private settings: commission and discount codes are never published ---------- */
  fin.privateSettings = function () {
    var x = AS.store.get('finance_private', null) || {};
    return { commission: x.commission || {}, discounts: x.discounts || [] };
  };
  fin.savePrivate = function (value) { AS.store.set('finance_private', value); };
  /* commission is taken out of what a supplier receives; it never changes what the devotee pays */
  fin.supplierBreakdown = function (totals, commission) {
    return SUPPLIERS.map(function (supplier) {
      var gross = sum(totals.rows.filter(function (r) { return SUPPLIER_OF[r.component] === supplier; }).map(function (r) { return P(r.amount) - P(r.discount); }));
      if (!gross) return null;
      var rule = own(commission, supplier) ? commission[supplier] : null;
      var cut = !rule ? 0 : rule.type === 'percent' ? Math.round(gross * rule.value / 100) : P(rule.value);
      cut = Math.min(gross, Math.max(0, cut));
      return { supplier: supplier, gross: R(gross), commission: R(cut), net: R(gross - cut) };
    }).filter(Boolean);
  };
  fin.discountFor = function (code, amountBefore, today) {
    var d = fin.privateSettings().discounts.filter(function (x) { return x.active && x.code === String(code || '').trim().toUpperCase(); })[0];
    if (!d || (d.from && today < d.from) || (d.to && today > d.to)) return null;
    var value = d.type === 'percent' ? R(Math.round(P(amountBefore) * d.value / 100)) : d.value;
    return { code: d.code, amount: Math.min(value, amountBefore) };
  };

  /* ---------- bookings (demo orders) ---------- */
  var orders = fin.orders = {};
  orders.all = function () { var x = AS.store.get('orders', []); return Array.isArray(x) ? x : []; };
  orders.get = function (no) { return orders.all().filter(function (o) { return o.no === no; })[0] || null; };
  function counter(name) {
    var all = AS.store.get('counters', {});
    all[name] = (all[name] || 0) + 1;
    AS.store.set('counters', all);
    return all[name];
  }
  function number(prefix, name) { return 'DEMO-' + prefix + '-' + ('000' + counter(name)).slice(-4); }
  function save(order) {
    var list = orders.all(), found = false;
    list = list.map(function (o) { if (o.no === order.no) { found = true; return order; } return o; });
    if (!found) list.unshift(order);
    AS.store.set('orders', list);
  }
  function note(order, action, who, detail) {
    order.history.push({ at: new Date().toISOString(), action: action, who: who || '', detail: detail || '', status: order.status });
    if (fin.onEvent) fin.onEvent(order, action);
  }
  function no(key) { return { ok: false, error: key }; }
  function yes(order, extra) { save(order); var r = { ok: true, order: order }; if (extra) Object.keys(extra).forEach(function (k) { r[k] = extra[k]; }); return r; }
  function named(x) { return String(x || '').trim(); }
  function same(a, b) { return named(a).toLowerCase() === named(b).toLowerCase(); }
  /* works on a copy, so a refused action changes nothing */
  function open(id) { var o = orders.get(id); return o ? copy(o) : null; }

  fin.current = function (order) { return order.quotes.length ? order.quotes[order.quotes.length - 1] : null; };
  fin.accepted = function (order) { return order.quotes.filter(function (q) { return q.status === 'accepted'; })[0] || null; };
  function approved(order) { return sum(order.payments.filter(function (p) { return p.state === 'approved'; }).map(function (p) { return P(p.amount); })); }
  function waiting(order) { return sum(order.payments.filter(function (p) { return p.state === 'recorded'; }).map(function (p) { return P(p.amount); })); }
  function refunded(order) { return (order.refund && order.refund.state === 'paid' ? P(order.refund.amount) : 0) + sum((order.lineRefunds || []).filter(function (x) { return x.state === 'paid'; }).map(function (x) { return P(x.amount); })); }

  /* what must be paid before confirmation: all of it, or the advance (non-refundable lines in full) */
  fin.required = function (quote, plan) {
    if (plan !== 'partial') return quote.totals.total;
    var policy = quote.policies;
    var full = 0, rest = 0;
    quote.totals.rows.forEach(function (r) { if ((policy.cancellation[r.category] || {}).nonRefundable) full += P(r.total); else rest += P(r.total); });
    return R(Math.min(P(quote.totals.total), full + Math.ceil(rest * policy.advancePercent / 100)));
  };
  /* paid money is allotted to the lines: non-refundable lines first, then the others in proportion */
  fin.allocate = function (quote, paid) {
    var rows = quote.totals.rows, policy = quote.policies;
    var first = rows.map(function (r) { return (policy.cancellation[r.category] || {}).nonRefundable ? P(r.total) : 0; });
    var given = Math.min(paid, sum(first));
    var a = fin.share(given, first);
    var others = rows.map(function (r, i) { return first[i] ? 0 : P(r.total); });
    var left = Math.min(paid - given, sum(others));
    var b = fin.share(left, others);
    return rows.map(function (r, i) { return a[i] + b[i]; });
  };
  fin.money = function (order) {
    var quote = fin.accepted(order);
    var view = quote ? fin.effectiveQuote(order, quote) : null;
    var total = view ? P(view.totals.total) : 0, paid = approved(order), back = refunded(order), held = paid - lineBack(order);
    var state = back > 0 ? (back >= paid ? 'refunded' : 'partly_refunded') : held === 0 ? 'unpaid' : held >= total ? 'paid' : 'partly_paid';
    return { total: R(total), paid: R(paid), waiting: R(waiting(order)), refunded: R(back), balance: R(Math.max(0, total - held)), state: state,
      required: view ? fin.required(view, order.plan) : 0 };
  };

  /* submit: every stage must be valid. Private fields are not kept in this demo. */
  orders.submit = function (answers, today) {
    var c = cfg.active();
    if (cfg.preview) return no('o_preview');
    var clean = AS.drafts.storable(c, answers);
    var day = today || cfg.today();
    for (var step = 1; step <= cfg.STAGES; step++) {
      var errors = cfg.validateStep(c, answers, step, day);
      if (Object.keys(errors).length) return { ok: false, error: 'o_incomplete', step: step };
    }
    var twin = orders.all().filter(function (o) { return ['cancelled', 'refund_pending', 'refunded', 'completed'].indexOf(o.status) < 0 && JSON.stringify(o.answers) === JSON.stringify(clean); })[0];
    if (twin && !(answers.allow_duplicate === true)) return { ok: false, error: 'o_duplicate_booking', other: twin.no };
    var bookedBy = null;
    if (answers.partner_id) {
      var partnerCheck = AS.partners.forBooking(answers.partner_id, answers.client_ref, answers.client_consent === true);
      if (!partnerCheck.ok) return { ok: false, error: partnerCheck.error };
      bookedBy = partnerCheck.bookedBy;
    }
    var order = { no: number('B', 'booking'), bookedBy: bookedBy, terms: AS.legal.record(), createdAt: new Date().toISOString(), service: answers.service, tier: cfg.tierOf(c, answers), date: answers.pref_date || '', configVersion: cfg.version(),
      answers: clean, lines: fin.lines(c, answers, day), status: 'submitted', plan: '', quotes: [], payments: [], refund: null, documents: [], history: [], request: '' };
    note(order, 'h_submitted', 'customer');
    return yes(order);
  };

  var PAYABLE = fin.PAYABLE = ['payment_pending', 'partially_confirmed', 'confirmed', 'in_progress', 'completed'];
  /* money going back for single services that were left out (ops.js) */
  function lineBack(order) { return sum((order.lineRefunds || []).map(function (x) { return P(x.amount); })); }
  /* the accepted quotation without the services that were later left out */
  fin.effectiveQuote = function (order, quote) {
    var gone = [];
    (order.services || []).forEach(function (l) { if (l.status === 'dropped') gone = gone.concat(l.quoteKeys); });
    if (!gone.length) return quote;
    var out = copy(quote);
    var removed = sum(out.totals.rows.filter(function (x) { return gone.indexOf(x.key) >= 0; }).map(function (x) { return P(x.total); }));
    out.totals.rows = out.totals.rows.filter(function (x) { return gone.indexOf(x.key) < 0; });
    out.totals.total = R(P(out.totals.total) - removed);
    return out;
  };
  var QUOTABLE = ['submitted', 'under_review', 'awaiting_approval', 'payment_pending'];
  /* input: lines (edited), discount, discountReason, by */
  orders.sendQuote = function (id, input, today) {
    var order = open(id);
    if (!order) return no('o_missing');
    if (QUOTABLE.indexOf(order.status) < 0 || approved(order) > 0 || waiting(order) > 0) return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    var policies = copy(cfg.published().policies);
    var lines = copy(input.lines || []);
    var keys = {};
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (own(keys, '$' + l.key)) return no('o_duplicate_line');
      keys['$' + l.key] = true;
      if (l.excluded && !named(l.reason)) return no('o_need_reason');
      if (!l.excluded && l.amount === null) return no('o_unpriced');
      if (!l.excluded && !(l.amount >= 0 && l.amount <= 100000000)) return no('o_amount');
      if (l.state === 'custom' && !named(l.reason)) return no('o_need_reason');
    }
    var discount = Number(input.discount || 0);
    if (!(discount >= 0)) return no('o_amount');
    if (discount > 0 && !named(input.discountReason)) return no('o_need_reason');
    var totals = fin.totals(lines, policies, discount);
    if (!(totals.total > 0)) return no('o_zero');
    var day = today || cfg.today();
    order.quotes.forEach(function (q) { if (q.status === 'sent' || q.status === 'accepted') q.status = 'superseded'; });
    var quote = { no: number('Q', 'quote'), version: order.quotes.length + 1, lines: lines, totals: totals, discountReason: named(input.discountReason), policies: policies,
      date: day, validUntil: venue.addDays(day, policies.quoteValidDays), status: 'sent', by: named(input.by), acceptedOn: '' };
    order.quotes.push(quote);
    order.status = 'awaiting_approval'; order.plan = ''; order.request = '';
    note(order, 'h_quoted', quote.by, quote.no);
    return yes(order, { quote: quote });
  };
  orders.accept = function (id, version, plan, today) {
    var order = open(id);
    if (!order) return no('o_missing');
    var quote = fin.current(order);
    if (order.status !== 'awaiting_approval' || !quote || quote.status !== 'sent' || quote.version !== version) return no('o_old_quote');
    var day = today || cfg.today();
    if (day > quote.validUntil) return no('o_expired');
    if (plan !== 'full' && plan !== 'partial') return no('o_need_plan');
    quote.status = 'accepted'; quote.acceptedOn = day; quote.terms = AS.legal.record();
    order.plan = plan; order.status = 'payment_pending';
    note(order, 'h_accepted', 'customer', quote.no);
    return yes(order);
  };
  orders.askChange = function (id, text) {
    var order = open(id);
    if (!order) return no('o_missing');
    if (['awaiting_approval', 'payment_pending'].indexOf(order.status) < 0 || approved(order) > 0 || waiting(order) > 0) return no('o_state');
    if (!named(text)) return no('o_need_reason');
    order.quotes.forEach(function (q) { if (q.status === 'sent' || q.status === 'accepted') q.status = 'superseded'; });
    order.status = 'under_review'; order.plan = ''; order.request = named(text).slice(0, 500);
    note(order, 'h_change', 'customer');
    return yes(order);
  };

  /* Offline money is first RECORDED, then APPROVED by a second person. Only approved money counts. */
  orders.recordPayment = function (id, input, today) {
    var order = open(id);
    if (!order) return no('o_missing');
    if (PAYABLE.indexOf(order.status) < 0) return no('o_state');
    var amount = Number(input.amount);
    if (!(amount > 0) || Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-6) return no('o_amount');
    if (METHODS.indexOf(input.method) < 0) return no('o_method');
    var reference = named(input.reference);
    if (!reference) return no('o_need_reference');
    if (!named(input.by)) return no('o_need_name');
    var day = today || cfg.today();
    var date = input.date || day;
    if (date > day) return no('o_future');
    /* the same payment cannot be entered twice, on this or any other booking */
    var used = orders.all().some(function (o) { return o.payments.some(function (p) { return p.state !== 'rejected' && p.method === input.method && p.reference.toLowerCase() === reference.toLowerCase(); }); });
    if (used) return no('o_duplicate_payment');
    var quote = fin.accepted(order);
    if (P(amount) > P(fin.effectiveQuote(order, quote).totals.total) - (approved(order) - lineBack(order)) - waiting(order)) return no('o_over');
    order.payments.push({ id: 'p' + (order.payments.length + 1), amount: R(P(amount)), method: input.method, reference: reference, date: date, by: named(input.by), state: 'recorded', approvedBy: '', receipt: '' });
    note(order, 'h_recorded', input.by);
    return yes(order);
  };
  orders.decidePayment = function (id, paymentId, approve, by) {
    var order = open(id);
    if (!order) return no('o_missing');
    var p = order.payments.filter(function (x) { return x.id === paymentId; })[0];
    if (!p || p.state !== 'recorded' || PAYABLE.indexOf(order.status) < 0) return no('o_state');
    if (!named(by)) return no('o_need_name');
    if (approve && same(by, p.by)) return no('o_second_person');
    p.state = approve ? 'approved' : 'rejected'; p.approvedBy = named(by);
    if (approve) {
      p.receipt = number('R', 'receipt');
      order.documents.push({ id: p.receipt, type: 'receipt', date: cfg.today(), payment: p.id, quote: fin.accepted(order).no });
      /* money does not confirm a booking: the services still have to be confirmed one by one */
      if (order.status === 'payment_pending' && approved(order) - lineBack(order) >= P(fin.required(fin.effectiveQuote(order, fin.accepted(order)), order.plan))) order.status = 'partially_confirmed';
    }
    note(order, approve ? 'h_approved' : 'h_rejected', by, p.receipt);
    return yes(order);
  };
  orders.invoice = function (id) {
    var order = open(id);
    if (!order) return no('o_missing');
    var quote = fin.accepted(order);
    if (!quote || PAYABLE.indexOf(order.status) < 0) return no('o_state');
    var have = order.documents.filter(function (d) { return d.type === 'invoice' && d.quote === quote.no; })[0];
    if (have) return { ok: true, order: order, document: have };
    var doc = { id: number('INV', 'invoice'), type: 'invoice', date: cfg.today(), quote: quote.no };
    order.documents.push(doc);
    note(order, 'h_invoice', '', doc.id);
    return yes(order, { document: doc });
  };

  /* refund per line = paid on the line - cancellation charge - already refunded; never below zero or above paid */
  fin.refundCalculation = function (order, today, supplierFailure) {
    var quote = fin.accepted(order);
    var paid = approved(order) - lineBack(order);
    if (quote) quote = fin.effectiveQuote(order, quote);
    if (!quote || !paid) return { amount: 0, rows: [], days: null };
    var day = today || cfg.today();
    var days = order.date ? Math.max(0, Math.round((new Date(order.date + 'T00:00:00') - new Date(day + 'T00:00:00')) / 86400000)) : 0;
    var given = fin.allocate(quote, paid);
    var rows = quote.totals.rows.map(function (r, i) {
      var policy = quote.policies.cancellation[r.category] || { slabs: [], nonRefundable: true };
      var percent = 0;
      if (supplierFailure) percent = 100;
      else if (!policy.nonRefundable) {
        var slab = policy.slabs.slice().sort(function (a, b) { return b.minDays - a.minDays; }).filter(function (s) { return days >= s.minDays; })[0];
        percent = slab ? slab.refund : 0;
      }
      var charge = Math.round(P(r.total) * (100 - percent) / 100);
      var refund = Math.min(given[i], Math.max(0, given[i] - charge));
      return { key: r.key, category: r.category, paid: R(given[i]), charge: R(Math.min(charge, given[i])), percent: percent, refund: R(refund) };
    });
    /* a rounding line has no policy of its own; it is returned only when everything else is */
    var extra = paid - sum(given);
    var amount = sum(rows.map(function (r) { return P(r.refund); }));
    if (supplierFailure) amount = paid;
    return { amount: R(Math.min(paid, amount)), rows: rows, days: days, unallotted: R(extra) };
  };
  orders.cancel = function (id, input, today) {
    var order = open(id);
    if (!order) return no('o_missing');
    if (['completed', 'cancelled', 'refund_pending', 'refunded'].indexOf(order.status) >= 0) return no('o_state');
    if (!named(input.reason)) return no('o_need_reason');
    if (!named(input.by)) return no('o_need_name');
    if (waiting(order) > 0) return no('o_waiting_payment');
    var calculation = fin.refundCalculation(order, today, !!input.supplierFailure);
    order.quotes.forEach(function (q) { if (q.status === 'sent') q.status = 'superseded'; });
    order.cancelled = { reason: named(input.reason).slice(0, 500), by: named(input.by), supplierFailure: !!input.supplierFailure, calculation: calculation };
    if (calculation.amount > 0) {
      order.status = 'refund_pending';
      order.refund = { amount: calculation.amount, state: 'requested', approvedBy: '', paidBy: '', reference: '' };
    } else order.status = 'cancelled';
    note(order, 'h_cancelled', input.by);
    return yes(order, { calculation: calculation });
  };
  orders.approveRefund = function (id, by) {
    var order = open(id);
    if (!order || order.status !== 'refund_pending' || order.refund.state !== 'requested') return no('o_state');
    if (!named(by)) return no('o_need_name');
    if (same(by, order.cancelled.by)) return no('o_second_person');
    order.refund.state = 'approved'; order.refund.approvedBy = named(by); order.refund.approvedOn = cfg.today();
    note(order, 'h_refund_approved', by);
    return yes(order);
  };
  /* "refunded" only with proof that the money was sent */
  orders.refundPaid = function (id, input) {
    var order = open(id);
    if (!order || order.status !== 'refund_pending' || order.refund.state !== 'approved') return no('o_state');
    var blocked = AS.legal.refundBlock(order);
    if (blocked) return no(blocked);
    if (!named(input.reference)) return no('o_need_reference');
    if (!named(input.by)) return no('o_need_name');
    order.refund.paidOn = cfg.today();
    order.refund.state = 'paid'; order.refund.reference = named(input.reference); order.refund.paidBy = named(input.by);
    order.status = 'refunded';
    var doc = { id: number('CN', 'credit'), type: 'credit_note', date: cfg.today(), quote: fin.accepted(order).no };
    order.documents.push(doc);
    note(order, 'h_refunded', input.by, doc.id);
    return yes(order);
  };
  fin.save = save;
  fin.number = number;
  orders.remove = function (id) { AS.store.set('orders', orders.all().filter(function (o) { return o.no !== id; })); };
})();

;
/* ===== ops.js ===== */
/* What happens after a quotation is accepted (docs/05-booking-flow.md 5.4 to 5.6, docs/06 6.5 and 6.10):
   service by service confirmation, people allocated without double booking, the booking status that follows from
   those facts, Jaap progress, completion, notices, reviews, support requests and report figures.
   DEMO: everything is on this device. Typed names are not verified and no message leaves the app. */
(function () {
  'use strict';
  var AS = window.AS, cfg = AS.cfg, calc = AS.calc, team = AS.team, venue = AS.venue, avail = AS.avail, fin = AS.finance, orders = fin.orders;
  var ops = AS.ops = {};
  var P = fin.paise, R = fin.rupees;
  /* bookings in these states no longer hold anyone or anything */
  var CLOSED = ['cancelled', 'refund_pending', 'refunded', 'completed'];
  var LIVE = ['payment_pending', 'partially_confirmed', 'confirmed', 'in_progress'];
  var HIDE_REASONS = ops.HIDE_REASONS = ['abuse', 'privacy', 'off_topic', 'spam'];
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function named(x) { return String(x === undefined || x === null ? '' : x).trim(); }
  function sum(list) { return list.reduce(function (a, b) { return a + b; }, 0); }
  function no(key) { return { ok: false, error: key }; }
  function open(id) { var o = orders.get(id); return o ? copy(o) : null; }
  function stamp(now) { return (now ? new Date(now) : new Date()).toISOString(); }
  ops.later = function (iso, hours) { return new Date(new Date(iso).getTime() + hours * 3600000).toISOString(); };

  /* ---------- notices (in the app only) ---------- */
  function box() { var x = AS.store.get('notices', []); return Array.isArray(x) ? x : []; }
  ops.notices = function (to) { return box().filter(function (n) { return !to || n.to === to; }); };
  ops.notify = function (to, template, order) {
    var list = box();
    list.unshift({ id: 'n' + Date.now().toString(36) + list.length + Math.floor(Math.random() * 999), to: to, template: template,
      booking: order ? order.no : '', service: order ? order.service : '', date: order ? order.date : '', at: stamp(), read: false });
    AS.store.set('notices', list.slice(0, 200));
  };
  /* the text is built when shown, in the reader's language, from the published template */
  ops.noticeText = function (n) {
    var template = cfg.published().templates[n.template];
    if (!template) return n.template;
    var values = { booking: n.booking, service: n.service ? AS.serviceName(n.service) : '', date: n.date ? (AS.dateText ? AS.dateText(n.date) : n.date) : '' };
    return AS.L(template).replace(/\{(booking|service|date)\}/g, function (m, k) { return values[k]; });
  };
  ops.markRead = function (to) { AS.store.set('notices', box().map(function (n) { if (n.to === to) n.read = true; return n; })); };
  /* reminders are worked out when the page is opened; sending them on time needs a server */
  ops.reminders = function (today) {
    var days = cfg.published().policies.remindDays, day = today || cfg.today(), until = venue.addDays(day, days);
    return orders.all().filter(function (o) { return o.status === 'confirmed' && o.date && o.date >= day && o.date <= until; })
      .map(function (o) { return { template: 'reminder', booking: o.no, service: o.service, date: o.date }; });
  };

  /* ---------- service lines ---------- */
  function line(key, type, more) {
    var l = { key: key, type: type, role: '', count: 0, mandatory: true, fixed: false, status: 'requested', quoteKeys: [], people: [], hold: '', confirmation: null, problem: '', alternative: '', note: '' };
    if (more) Object.keys(more).forEach(function (k) { l[k] = more[k]; });
    return l;
  }
  ops.buildLines = function (order) {
    var quote = fin.accepted(order);
    if (!quote) return [];
    var c = cfg.published(), a = order.answers;
    var shown = cfg.evaluate(c, a).visible;
    function ans(id) { return shown[id] ? a[id] : undefined; }
    var priced = quote.lines.filter(function (l) { return !l.excluded; });
    var left = quote.lines.filter(function (l) { return l.excluded; }).map(function (l) { return l.key; });
    function keys(list) { return priced.filter(function (l) { return list.indexOf(l.key) >= 0; }).map(function (l) { return l.key; }); }
    var out = [line('ritual', 'ritual', { fixed: true, quoteKeys: keys(['ritual']) })];
    var needs = team.needs(c, a), lead = needs.filter(function (n) { return n.mandatory; })[0];
    needs.forEach(function (n) {
      if (!(n.count > 0) || left.indexOf('team_' + n.role) >= 0) return;
      out.push(line('team_' + n.role, 'priest', { role: n.role, count: n.count, mandatory: n.mandatory, fixed: !!lead && lead.role === n.role, quoteKeys: keys(['team_' + n.role]) }));
    });
    if (keys(['samagri', 'samagri_more']).length) out.push(line('samagri', 'samagri', { quoteKeys: keys(['samagri', 'samagri_more']) }));
    if (ans('mode') === 'temple') out.push(line('temple', 'temple', { fixed: true, quoteKeys: keys(['temple']) }));
    [['hotel', ['hotel'], ans('stay_need') === 'app'], ['food', ['food', 'food_more'], ['app', 'satvik', 'temple_food'].indexOf(ans('food_need')) >= 0],
      ['travel', ['travel'], ans('travel_need') === 'app'], ['intercity', ['intercity'], ans('intercity_need') === 'yes']].forEach(function (x) {
      if (x[2] && x[1].some(function (k) { return left.indexOf(k) < 0; })) out.push(line(x[0], x[0], { quoteKeys: keys(x[1]) }));
    });
    priced.filter(function (l) { return l.key.indexOf('extra_') === 0 || l.key === 'special'; }).forEach(function (l) { out.push(line(l.key, 'other', { note: l.label.en, quoteKeys: [l.key] })); });
    /* what the devotee arranges is listed, and is never shown as confirmed by us */
    [['stay_need', 'hotel'], ['food_need', 'food'], ['travel_need', 'travel']].forEach(function (x) {
      if (ans(x[0]) === 'self') out.push(line('self_' + x[1], x[1], { status: 'self', mandatory: false }));
    });
    return out;
  };
  function find(order, key) { return (order.services || []).filter(function (l) { return l.key === key; })[0] || null; }
  ops.line = find;

  /* ---------- people and double booking ---------- */
  function active(person, now) { return person.state === 'accepted' || (person.state === 'proposed' && person.expires > stamp(now)); }
  ops.personState = function (person, now) { return person.state === 'proposed' && person.expires <= stamp(now) ? 'expired' : person.state; };
  function overlap(a, b) { return a.some(function (d) { return b.indexOf(d) >= 0; }); }
  /* another open booking (or another role in this one) that already holds this person on any of the days.
     A booking without dates cannot be compared, so it is reported as a clash to be sorted out by hand. */
  ops.clash = function (id, order, key, now) {
    var all = orders.all().filter(function (o) { return o.no !== order.no; }).concat([order]);
    for (var i = 0; i < all.length; i++) {
      var o = all[i];
      if (CLOSED.indexOf(o.status) >= 0) continue;
      var held = (o.services || []).some(function (l) {
        if (o.no === order.no && l.key === key) return false;
        if (l.status === 'dropped' || l.status === 'unavailable') return false;
        return l.people.some(function (p) { return p.id === id && active(p, now); });
      });
      if (held && (o.no === order.no || !o.dates.length || !order.dates.length || overlap(o.dates, order.dates))) return o.no;
    }
    return null;
  };
  /* who could be asked for this place */
  ops.candidates = function (order, key, now) {
    var c = cfg.published(), l = find(order, key);
    if (!l || l.type !== 'priest') return [];
    var ctx = team.context(c, order.answers);
    ctx.dates = order.dates;
    var lead = (order.services || []).filter(function (x) { return x.type === 'priest' && x.fixed; })[0];
    return team.candidates(c, l.role, ctx).filter(function (x) {
      return !ctx.premium || !lead || lead.key !== key || (team.GRADE[x.person.grade] || 0) >= team.GRADE[ctx.minGrade];
    }).map(function (x) { return { person: x.person, period: x.period, clash: ops.clash(x.person.id, order, key, now), already: l.people.some(function (p) { return p.id === x.person.id && active(p, now); }) }; });
  };

  /* rooms and vehicles already confirmed to other open bookings */
  function taken(order, kind, key, days) {
    var most = 0;
    days.forEach(function (day) {
      var used = 0;
      orders.all().forEach(function (o) {
        if (o.no === order.no || CLOSED.indexOf(o.status) >= 0) return;
        (o.services || []).forEach(function (l) {
          var s = l.stock;
          if (s && s.kind === kind && s.key === key && s.days.indexOf(day) >= 0 && (l.status === 'confirmed' || l.status === 'delivered')) used += s.quantity;
        });
      });
      if (used > most) most = used;
    });
    return most;
  }
  /* what this line would take from the numbers by date, if the devotee preferred a listed room or vehicle */
  ops.stockNeed = function (order, key) {
    var c = cfg.published(), a = order.answers;
    if (key === 'hotel') {
      var room = venue.hotelChoice(c, a);
      return room ? { kind: 'rooms', key: room.key, days: venue.nights(a.checkin, a.checkout), quantity: Number(a.rooms) || 1 } : null;
    }
    if (key === 'travel') {
      var car = venue.vehicleChoice(c, a);
      return car ? { kind: 'vehicles', key: car.vehicle.id, days: venue.nights(a.pickup_date, venue.addDays(a.drop_date, 1)), quantity: car.count } : null;
    }
    return null;
  };
  function stockProblem(order, need) {
    if (!need || !need.days.length) return null;
    var numbers = venue.inventory.get()[need.kind];
    var days = own(numbers, need.key) ? numbers[need.key] : {};
    for (var i = 0; i < need.days.length; i++) {
      var d = need.days[i];
      if (own(days, d) && days[d] - taken(order, need.kind, need.key, [d]) < need.quantity) return 'ops_stock';
    }
    return null;
  };

  /* ---------- the booking status follows from the facts ---------- */
  ops.requiredFor = function (order) {
    var quote = fin.accepted(order);
    return quote ? fin.required(fin.effectiveQuote(order, quote), order.plan) : 0;
  };
  ops.readiness = function (order) {
    var open_ = (order.services || []).filter(function (l) { return l.mandatory && l.status !== 'dropped' && l.status !== 'confirmed' && l.status !== 'delivered'; });
    var quote = fin.accepted(order);
    var paid = sum(order.payments.filter(function (p) { return p.state === 'approved'; }).map(function (p) { return P(p.amount); })) - sum((order.lineRefunds || []).map(function (x) { return P(x.amount); }));
    var paidEnough = !!quote && paid >= P(ops.requiredFor(order));
    return { open: open_.map(function (l) { return l.key; }), paidEnough: paidEnough, ready: !!quote && !open_.length && paidEnough && !!(order.services || []).length };
  };
  /* nobody sets "confirmed" by hand */
  ops.recompute = function (order) {
    if (order.status !== 'partially_confirmed' && order.status !== 'confirmed') return;
    var next = ops.readiness(order).ready ? 'confirmed' : 'partially_confirmed';
    if (next === order.status) return;
    order.status = next;
    order.history.push({ at: stamp(), action: next === 'confirmed' ? 'h_confirmed' : 'h_unconfirmed', who: '', detail: '', status: next });
    ops.notify('customer', next === 'confirmed' ? 'confirmed' : 'attention', order);
  };
  var NOTICE = { h_submitted: ['staff', 'submitted'], h_quoted: ['customer', 'quoted'], h_accepted: ['customer', 'payment_pending'], h_approved: ['customer', 'payment_approved'], h_cancelled: ['customer', 'cancelled'], h_refunded: ['customer', 'refunded'] };
  /* called by the money rules (finance.js) after each of their actions */
  fin.onEvent = function (order, action) {
    if (action === 'h_accepted') { order.services = ops.buildLines(order); order.dates = team.dates(cfg.published(), order.answers); order.tracker = newTracker(order); order.lineRefunds = []; }
    if (action === 'h_change' || action === 'h_quoted') { order.services = []; }
    if (own(NOTICE, action)) ops.notify(NOTICE[action][0], NOTICE[action][1], order);
    if (action === 'h_approved') ops.recompute(order);
  };

  function history(order, action, who, detail) { order.history.push({ at: stamp(), action: action, who: who || '', detail: detail || '', status: order.status }); }
  function keep(order, extra) { fin.save(order); var r = { ok: true, order: order }; if (extra) Object.keys(extra).forEach(function (k) { r[k] = extra[k]; }); return r; }
  function done(order, action, who, detail) { history(order, action, who, detail); ops.recompute(order); return keep(order); }
  /* common opening checks for work on one service line */
  function begin(id, key, states) {
    var order = open(id);
    if (!order) return { error: 'o_missing' };
    if ((states || LIVE).indexOf(order.status) < 0) return { error: 'o_state' };
    var l = find(order, key);
    if (!l || l.status === 'self' || l.status === 'dropped') return { error: 'ops_line' };
    return { order: order, line: l };
  }

  var BEFORE = ['requested', 'checking', 'held', 'unavailable'];
  ops.check = function (id, key, by) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    if (x.line.status !== 'requested' && x.line.status !== 'held') return no('o_state');
    if (!named(by)) return no('o_need_name');
    x.line.status = 'checking'; x.line.hold = '';
    return done(x.order, 'h_checking', by, key);
  };
  ops.hold = function (id, key, by, now) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    if (['requested', 'checking', 'held'].indexOf(x.line.status) < 0) return no('o_state');
    if (!named(by)) return no('o_need_name');
    var problem = stockProblem(x.order, ops.stockNeed(x.order, key));
    if (problem) return no(problem);
    x.line.status = 'held'; x.line.hold = ops.later(stamp(now), cfg.published().policies.holdHours);
    return done(x.order, 'h_held', by, key);
  };

  /* ask a person; they are held for this booking until they answer or the time runs out */
  ops.assign = function (id, key, personId, by, now) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    var l = x.line;
    if (l.type !== 'priest') return no('ops_line');
    if (BEFORE.indexOf(l.status) < 0 || l.status === 'unavailable') return no('o_state');
    if (!named(by)) return no('o_need_name');
    var candidate = ops.candidates(x.order, key, now).filter(function (c) { return c.person.id === personId; })[0];
    if (!candidate) return no('ops_not_eligible');
    if (candidate.already) return no('ops_already');
    if (candidate.clash) return { ok: false, error: 'ops_double', other: candidate.clash };
    if (candidate.period.state === 'unavailable') return no('ops_calendar');
    if (l.people.filter(function (p) { return active(p, now); }).length >= l.count) return no('ops_full');
    l.people = l.people.filter(function (p) { return p.id !== personId; });
    l.people.push({ id: personId, state: 'proposed', asked: stamp(now), expires: ops.later(stamp(now), cfg.published().policies.holdHours), answered: '' });
    l.status = 'checking';
    ops.notify('person:' + personId, 'request', x.order);
    return done(x.order, 'h_asked', by, key);
  };
  ops.unassign = function (id, key, personId, by) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    if (x.line.status === 'confirmed' || x.line.status === 'delivered') return no('ops_confirmed_first');
    if (!named(by)) return no('o_need_name');
    x.line.people = x.line.people.filter(function (p) { return p.id !== personId; });
    return done(x.order, 'h_unassigned', by, key);
  };
  ops.respond = function (id, key, personId, accept, now) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    var p = x.line.people.filter(function (q) { return q.id === personId; })[0];
    if (!p || p.state !== 'proposed') return no('o_state');
    if (p.expires <= stamp(now)) return no('ops_expired');
    /* the calendar or another booking may have changed since the request */
    if (accept) {
      if (ops.clash(personId, x.order, key, now)) return no('ops_double');
      if (avail.period(personId, x.order.dates, x.order.answers.day_part || '').state === 'unavailable') return no('ops_calendar');
    }
    p.state = accept ? 'accepted' : 'declined'; p.answered = stamp(now);
    ops.notify('staff', 'attention', x.order);
    return done(x.order, accept ? 'h_person_accepted' : 'h_person_declined', personId, key);
  };

  /* A confirmation is a record: who confirmed, their reference, and who entered it. */
  ops.confirm = function (id, key, input, now) {
    var x = begin(id, key, ['payment_pending', 'partially_confirmed', 'confirmed']);
    if (x.error) return no(x.error);
    var l = x.line;
    if (['requested', 'checking', 'held'].indexOf(l.status) < 0) return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    if (!named(input.party)) return no('ops_need_party');
    if (!named(input.reference)) return no('o_need_reference');
    if (l.status === 'held' && l.hold <= stamp(now)) return no('ops_expired');
    if (l.type === 'priest') {
      var yes = l.people.filter(function (p) { return p.state === 'accepted'; });
      if (yes.length < l.count) return no('ops_need_people');
      if (yes.some(function (p) { return ops.clash(p.id, x.order, key, now); })) return no('ops_double');
      if (yes.some(function (p) { return avail.period(p.id, x.order.dates, x.order.answers.day_part || '').state === 'unavailable'; })) return no('ops_calendar');
    }
    if (l.type === 'temple') {
      var temple = venue.templeCheck(cfg.published(), x.order.answers);
      if (temple && temple.closed.length) return no('ops_temple_closed');
    }
    var need = ops.stockNeed(x.order, key);
    var problem = stockProblem(x.order, need);
    if (problem) return no(problem);
    if (need) l.stock = need;
    l.status = 'confirmed'; l.hold = ''; l.problem = '';
    l.confirmation = { party: named(input.party).slice(0, 120), reference: named(input.reference).slice(0, 80), proof: named(input.proof).slice(0, 300), by: named(input.by), at: stamp(now) };
    return done(x.order, 'h_line_confirmed', input.by, key);
  };
  /* a supplier cannot serve, also after confirming: the booking goes back and the devotee is told */
  ops.unavailable = function (id, key, input) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    if (x.line.status === 'delivered' || x.line.status === 'unavailable') return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    if (!named(input.reason)) return no('o_need_reason');
    x.line.status = 'unavailable'; x.line.problem = named(input.reason).slice(0, 300); x.line.confirmation = null; x.line.people = []; x.line.stock = null; x.line.alternative = ''; x.line.hold = '';
    if (x.order.status !== 'confirmed') ops.notify('customer', 'attention', x.order);
    return done(x.order, 'h_unavailable', input.by, key);
  };
  /* an alternative at the same price; a different price means cancelling and booking again */
  ops.offer = function (id, key, input) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    if (x.line.status !== 'unavailable') return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    if (!named(input.text)) return no('o_need_reason');
    x.line.alternative = named(input.text).slice(0, 300);
    ops.notify('customer', 'attention', x.order);
    return done(x.order, 'h_offered', input.by, key);
  };
  ops.answerOffer = function (id, key, accept) {
    var x = begin(id, key);
    if (x.error) return no(x.error);
    if (x.line.status !== 'unavailable' || !x.line.alternative) return no('o_state');
    if (accept) { x.line.status = 'checking'; x.line.note = x.line.alternative; x.line.problem = ''; }
    x.line.alternative = '';
    ops.notify('staff', 'attention', x.order);
    return done(x.order, accept ? 'h_offer_accepted' : 'h_offer_declined', 'customer', key);
  };
  /* only an optional service may be left out, and only with the devotee's agreement; money paid for it goes back */
  ops.drop = function (id, key, input) {
    var x = begin(id, key, ['payment_pending', 'partially_confirmed', 'confirmed']);
    if (x.error) return no(x.error);
    if (x.line.mandatory) return no('ops_mandatory');
    if (x.line.status !== 'unavailable') return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    if (!input.consent) return no('ops_need_consent');
    if (x.order.payments.some(function (p) { return p.state === 'recorded'; })) return no('o_waiting_payment');
    var quote = fin.accepted(x.order), view = fin.effectiveQuote(x.order, quote);
    var paid = sum(x.order.payments.filter(function (p) { return p.state === 'approved'; }).map(function (p) { return P(p.amount); })) - sum((x.order.lineRefunds || []).map(function (r) { return P(r.amount); }));
    var given = fin.allocate(view, paid);
    var back = 0;
    view.totals.rows.forEach(function (row, i) { if (x.line.quoteKeys.indexOf(row.key) >= 0) back += given[i]; });
    x.line.status = 'dropped';
    if (back > 0) (x.order.lineRefunds = x.order.lineRefunds || []).push({ id: 'lr' + ((x.order.lineRefunds || []).length + 1), key: key, amount: R(back), state: 'requested', askedBy: named(input.by), approvedBy: '', reference: '', paidBy: '' });
    return done(x.order, 'h_dropped', input.by, key);
  };
  ops.lineRefund = function (id, refundId, step, input) {
    var order = open(id);
    if (!order) return no('o_missing');
    var r = (order.lineRefunds || []).filter(function (q) { return q.id === refundId; })[0];
    if (!r) return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    if (step === 'approve') {
      if (r.state !== 'requested') return no('o_state');
      if (named(input.by).toLowerCase() === r.askedBy.toLowerCase()) return no('o_second_person');
      r.state = 'approved'; r.approvedBy = named(input.by); r.approvedOn = cfg.today();
      history(order, 'h_refund_approved', input.by, r.key);
    } else {
      if (r.state !== 'approved') return no('o_state');
      var blocked = AS.legal.refundBlock(order);
      if (blocked) return no(blocked);
      r.paidOn = cfg.today();
      if (!named(input.reference)) return no('o_need_reference');
      r.state = 'paid'; r.reference = named(input.reference); r.paidBy = named(input.by);
      var doc = { id: fin.number('CN', 'credit'), type: 'line_credit', date: cfg.today(), quote: fin.accepted(order).no, refund: r.id };
      order.documents.push(doc);
      history(order, 'h_refunded', input.by, doc.id);
      ops.notify('customer', 'refunded', order);
    }
    return keep(order);
  };
  /* a service may be marked optional only with a reason; the ritual, the temple and the lead stay required */
  ops.setMandatory = function (id, key, mandatory, input) {
    var x = begin(id, key, ['payment_pending', 'partially_confirmed', 'confirmed']);
    if (x.error) return no(x.error);
    if (x.line.fixed) return no('ops_fixed');
    if (!named(input.by)) return no('o_need_name');
    if (!named(input.reason)) return no('o_need_reason');
    x.line.mandatory = !!mandatory;
    return done(x.order, mandatory ? 'h_required' : 'h_optional', input.by, key + ': ' + named(input.reason));
  };

  /* ---------- the service itself ---------- */
  function newTracker(order) {
    var c = cfg.published(), a = order.answers;
    var plan = calc.plan(c, a);
    var jaap = plan.jaap && plan.jaap.result.ok ? plan.jaap.result : null;
    /* the count to be recited is what was asked for, even when no verified speed exists to plan the days */
    var option = cfg.evaluate(c, a).visible.jaap_count ? calc.find(c.lists.jaap_counts.options, a.jaap_count) : null;
    var total = option ? Number(option.id === 'custom' ? a.jaap_custom : option.value) || 0 : 0;
    return { required: total, plannedDays: jaap ? jaap.totalDays : Math.max(plan.days, Number(a.fixed_days) || 0), minDays: plan.ritual.minDays || 0,
      rites: total ? (plan.ritual.completion || []).map(function (x) { return { rite: x.rite, done: false, date: '', by: '' }; }) : [], entries: [], overrides: [] };
  }
  ops.progress = function (order) {
    var tr = order.tracker || { required: 0, entries: [], rites: [], plannedDays: 0, minDays: 0 };
    var byDay = {};
    tr.entries.forEach(function (e) { byDay[e.date] = (byDay[e.date] || 0) + e.count; });
    var done_ = sum(tr.entries.map(function (e) { return e.count; }));
    var days = Object.keys(byDay).filter(function (d) { return byDay[d] > 0; }).sort();
    return { required: tr.required, done: done_, remaining: Math.max(0, tr.required - done_), days: days.length, plannedDays: tr.plannedDays, daily: days.map(function (d) { return { date: d, count: byDay[d] }; }),
      countReached: tr.required > 0 && done_ >= tr.required, daysMet: days.length >= (tr.minDays || 0), ritesDone: tr.rites.every(function (r) { return r.done; }) };
  };
  /* an admin may change the planned days, always with a reason; the old value is kept */
  ops.override = function (id, input) {
    var order = open(id);
    if (!order || LIVE.indexOf(order.status) < 0 || !order.tracker) return no('o_state');
    var days = Number(input.days);
    if (!(days >= 1 && days <= 36500 && Math.floor(days) === days)) return no('dur_need_days');
    if (!named(input.by)) return no('o_need_name');
    if (!named(input.reason)) return no('o_need_reason');
    order.tracker.overrides.push({ from: order.tracker.plannedDays, to: days, reason: named(input.reason).slice(0, 300), by: named(input.by), at: stamp() });
    order.tracker.plannedDays = days;
    history(order, 'h_override', input.by, String(days));
    return keep(order);
  };
  ops.start = function (id, by, today) {
    var order = open(id);
    if (!order || order.status !== 'confirmed') return no('o_state');
    if (!named(by)) return no('o_need_name');
    if (order.date && (today || cfg.today()) < order.date) return no('ops_too_early');
    if (AS.agreement.state(order) !== 'in_force') return no('ops_need_agreement');
    order.status = 'in_progress';
    history(order, 'h_started', by);
    ops.notify('customer', 'started', order);
    return keep(order);
  };
  /* a mistake is put right by a new record that points at the old one; nothing is overwritten */
  ops.addProgress = function (id, input, today) {
    var order = open(id);
    if (!order || order.status !== 'in_progress' || !order.tracker || !(order.tracker.required > 0)) return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    var count = Number(input.count), day = today || cfg.today(), date = input.date || day;
    if (!(count !== 0 && Math.floor(count) === count && isFinite(count))) return no('ops_count');
    if (date > day) return no('o_future');
    if (order.date && date < order.date) return no('ops_before_start');
    var entries = order.tracker.entries;
    var original = null;
    if (input.correctionOf) {
      original = entries.filter(function (e) { return e.id === input.correctionOf && !e.correctionOf; })[0];
      if (!original) return no('ops_line');
      if (!named(input.note)) return no('o_need_reason');
      date = original.date;
      var net = original.count + sum(entries.filter(function (e) { return e.correctionOf === original.id; }).map(function (e) { return e.count; }));
      if (net + count < 0) return no('ops_count');
    } else if (count < 0) return no('ops_count');
    if (count > ops.progress(order).remaining) return no('ops_over_count');
    entries.push({ id: 'e' + (entries.length + 1), date: date, count: count, performer: original ? original.performer : named(input.performer), note: named(input.note).slice(0, 300), by: named(input.by), at: stamp(), correctionOf: original ? original.id : '' });
    history(order, original ? 'h_correction' : 'h_progress', input.by, String(count));
    return keep(order);
  };
  ops.rite = function (id, rite, by, today) {
    var order = open(id);
    if (!order || order.status !== 'in_progress' || !order.tracker) return no('o_state');
    var r = order.tracker.rites.filter(function (x) { return x.rite === rite; })[0];
    if (!r || r.done) return no('o_state');
    if (!named(by)) return no('o_need_name');
    if (!ops.progress(order).countReached) return no('ops_count_first');
    r.done = true; r.date = today || cfg.today(); r.by = named(by);
    history(order, 'h_rite', by, rite);
    return keep(order);
  };
  ops.deliver = function (id, key, by) {
    var x = begin(id, key, ['in_progress']);
    if (x.error) return no(x.error);
    if (x.line.status !== 'confirmed') return no('o_state');
    if (!named(by)) return no('o_need_name');
    x.line.status = 'delivered';
    return done(x.order, 'h_delivered', by, key);
  };
  ops.completion = function (order) {
    var missing = [];
    if ((order.services || []).some(function (l) { return l.mandatory && l.status !== 'delivered' && l.status !== 'dropped'; })) missing.push('ops_need_delivered');
    if (order.tracker && order.tracker.required > 0) {
      var p = ops.progress(order);
      if (!p.countReached) missing.push('ops_need_count');
      if (!p.daysMet) missing.push('ops_need_days');
      if (!p.ritesDone) missing.push('ops_need_rites');
    }
    return missing;
  };
  ops.complete = function (id, by) {
    var order = open(id);
    if (!order || order.status !== 'in_progress') return no('o_state');
    if (!named(by)) return no('o_need_name');
    var missing = ops.completion(order);
    if (missing.length) return no(missing[0]);
    order.status = 'completed';
    order.documents.push({ id: fin.number('CR', 'completion'), type: 'completion', date: cfg.today(), quote: fin.accepted(order).no });
    history(order, 'h_completed', by);
    ops.notify('customer', 'completed', order);
    return keep(order);
  };

  /* a private link for one booking: kept with that booking only, never in the published settings */
  ops.setLive = function (id, input) {
    var order = open(id);
    if (!order || LIVE.indexOf(order.status) < 0) return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    var url = named(input.url);
    if (url && !cfg.safeUrl(url)) return no('chk_url');
    order.live = url ? { url: url, recording: !!input.recording, by: named(input.by) } : null;
    history(order, 'h_live', input.by);
    return keep(order);
  };

  /* ---------- reviews and support ---------- */
  function stored(name) { var x = AS.store.get(name, []); return Array.isArray(x) ? x : []; }
  ops.reviews = function () { return stored('reviews'); };
  ops.publicReviews = function (subject) { return ops.reviews().filter(function (r) { return r.state === 'shown' && (!subject || (r.subject || 'service') === subject); }); };
  /* the priests and Acharyas who actually served this booking */
  ops.served = function (order) {
    var out = [];
    (order.services || []).forEach(function (l) {
      if (l.type !== 'priest' || l.status !== 'delivered') return;
      l.people.forEach(function (p) { if (p.state === 'accepted' && out.indexOf(p.id) < 0) out.push(p.id); });
    });
    return out;
  };
  ops.reviewed = function (id, subject) { return ops.reviews().filter(function (r) { return r.booking === id && (r.subject || 'service') === subject; })[0] || null; };
  ops.addReview = function (id, input) {
    var order = orders.get(id), subject = input.subject || 'service';
    if (!order || order.status !== 'completed') return no('o_state');
    if (subject !== 'service' && ops.served(order).indexOf(subject) < 0) return no('ops_not_served');
    if (ops.reviewed(id, subject)) return no('ops_reviewed');
    var rating = Number(input.rating);
    if (!(rating >= 1 && rating <= 5 && Math.floor(rating) === rating)) return no('ops_rating');
    /* showing the words on the home page needs its own permission, for the service rating only */
    var home = null;
    if (subject === 'service' && input.homeConsent === true) {
      var shownName = named(input.homeName).slice(0, 60);
      if (!named(input.text)) return no('tm_need_words');
      if (AS.hasContactDetail(shownName) || AS.hasContactDetail(input.text)) return no('tm_private');
      home = { name: shownName, at: stamp() };
    }
    var list = ops.reviews();
    list.unshift({ id: 'rv' + (list.length + 1), booking: id, subject: subject, service: order.service, rating: rating, text: named(input.text).slice(0, 600), at: stamp(), state: 'waiting', reason: '', by: '', home: home, featured: false });
    AS.store.set('reviews', list);
    ops.notify('staff', 'attention', order);
    return { ok: true };
  };
  /* what devotees say about one person: only checked ratings, and separate from the declared grade */
  ops.personRating = function (id) {
    var list = ops.publicReviews().filter(function (r) { return r.subject === id; });
    return { count: list.length, average: list.length ? Math.round(sum(list.map(function (r) { return r.rating; })) * 10 / list.length) / 10 : null };
  };
  /* a review may be hidden only for a listed reason; disagreeing with it is not one */
  ops.moderate = function (reviewId, show, input) {
    var list = ops.reviews(), r = list.filter(function (x) { return x.id === reviewId; })[0];
    if (!r) return no('o_missing');
    if (!named(input.by)) return no('o_need_name');
    if (!show && HIDE_REASONS.indexOf(input.reason) < 0) return no('ops_hide_reason');
    r.state = show ? 'shown' : 'hidden'; r.reason = show ? '' : input.reason; r.by = named(input.by);
    if (!show) r.featured = false;
    AS.store.set('reviews', list);
    return { ok: true };
  };
  /* only a checked rating whose writer gave permission can be put on the home page */
  ops.feature = function (reviewId, on, by) {
    var list = ops.reviews(), r = list.filter(function (x) { return x.id === reviewId; })[0];
    if (!r) return no('o_missing');
    if (!named(by)) return no('o_need_name');
    if (on && r.state !== 'shown') return no('tm_check_first');
    if (on && !r.home) return no('tm_no_consent');
    r.featured = !!on; r.featuredBy = named(by);
    AS.store.set('reviews', list);
    return { ok: true };
  };
  /* the writer may take the permission back at any time */
  ops.withdrawHome = function (reviewId) {
    var list = ops.reviews(), r = list.filter(function (x) { return x.id === reviewId; })[0];
    if (!r || !r.home) return no('o_missing');
    r.home = null; r.featured = false;
    AS.store.set('reviews', list);
    return { ok: true };
  };
  /* what the home page shows: the office's published testimonials and featured ratings */
  ops.testimonials = function () {
    var featured = ops.reviews().filter(function (r) { return r.featured && r.home && r.state === 'shown'; }).map(function (r) {
      return { source: 'booking', name: r.home.name, place: '', service: r.service, stars: r.rating, text: { en: r.text, hi: r.text }, date: r.at.slice(0, 10) };
    });
    var office = cfg.active().testimonials.filter(function (x) { return x.active && x.consent; }).map(function (x) {
      return { source: 'office', name: x.name, place: x.place, service: x.service, stars: x.stars, text: x.text, date: x.date };
    });
    return featured.concat(office).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  };
  ops.tickets = function () { return stored('tickets'); };
  ops.addTicket = function (input) {
    var text = named(input.text);
    if (!text) return no('o_need_reason');
    var list = ops.tickets();
    list.unshift({ id: 'T-' + ('000' + (list.length + 1)).slice(-4), topic: named(input.topic) || 'other', booking: orders.get(input.booking) ? input.booking : '', messages: [{ from: 'customer', text: text.slice(0, 800), at: stamp() }], state: 'open' });
    AS.store.set('tickets', list.slice(0, 100));
    ops.notify('staff', 'attention', input.booking ? orders.get(input.booking) : null);
    return { ok: true, id: list[0].id };
  };
  ops.reply = function (ticketId, input) {
    var list = ops.tickets(), ticket = list.filter(function (x) { return x.id === ticketId; })[0];
    if (!ticket) return no('o_missing');
    if (input.close) ticket.state = 'closed';
    else {
      if (!named(input.text)) return no('o_need_reason');
      if (input.from === 'staff' && !named(input.by)) return no('o_need_name');
      ticket.messages.push({ from: input.from === 'staff' ? 'staff' : 'customer', text: named(input.text).slice(0, 800), by: named(input.by), at: stamp() });
      ticket.state = input.from === 'staff' ? 'answered' : 'open';
      ops.notify(input.from === 'staff' ? 'customer' : 'staff', 'support', null);
    }
    AS.store.set('tickets', list);
    return { ok: true };
  };

  /* ---------- report figures, from the demo bookings kept on this device ---------- */
  ops.report = function (from, to) {
    var list = orders.all().filter(function (o) { var d = o.createdAt.slice(0, 10); return (!from || d >= from) && (!to || d <= to); });
    var r = { bookings: list.length, byStatus: {}, byService: {}, accepted: 0, received: 0, refunded: 0, outstanding: 0, taxInvoiced: 0, commission: 0, cancellations: [], people: {} };
    var commission = fin.privateSettings().commission;
    var add = function (a, b) { return R(P(a) + P(b)); };
    list.forEach(function (o) {
      r.byStatus[o.status] = (r.byStatus[o.status] || 0) + 1;
      var s = r.byService[o.service] || (r.byService[o.service] = { bookings: 0, received: 0, refunded: 0, cancelled: 0 });
      s.bookings++;
      var m = fin.money(o);
      r.received = add(r.received, m.paid); r.refunded = add(r.refunded, m.refunded);
      s.received = add(s.received, m.paid); s.refunded = add(s.refunded, m.refunded);
      var quote = fin.accepted(o);
      if (o.cancelled) { s.cancelled++; r.cancellations.push({ no: o.no, service: o.service, by: o.cancelled.by, supplier: o.cancelled.supplierFailure, reason: o.cancelled.reason }); }
      else if (quote) {
        r.accepted = add(r.accepted, m.total); r.outstanding = add(r.outstanding, m.balance);
        var view = fin.effectiveQuote(o, quote);
        if (o.documents.some(function (d) { return d.type === 'invoice' && d.quote === quote.no; })) view.totals.rows.forEach(function (row) { r.taxInvoiced = add(r.taxInvoiced, row.tax || row.taxInside); });
        if (m.paid > 0) fin.supplierBreakdown(view.totals, commission).forEach(function (x) { r.commission = add(r.commission, x.commission); });
      }
      (o.services || []).forEach(function (l) {
        l.people.forEach(function (p) {
          var x = r.people[p.id] || (r.people[p.id] = { asked: 0, accepted: 0, declined: 0 });
          x.asked++;
          if (p.state === 'accepted') x.accepted++;
          if (p.state === 'declined') x.declined++;
        });
      });
    });
    r.net = R(P(r.received) - P(r.refunded));
    return r;
  };
  ops.LIVE = LIVE; ops.CLOSED = CLOSED;
})();

;
/* ===== legal.js ===== */
/* Agreement to the terms, working-day dates, refund timeline, identity check record and complaint deadlines.
   The app never asks for or keeps an identity number or a bank detail. */
(function () {
  'use strict';
  var AS = window.AS, cfg = AS.cfg, fin = AS.finance, orders = fin.orders, ops = AS.ops, venue = AS.venue;
  var legal = AS.legal = {};
  function named(x) { return String(x === undefined || x === null ? '' : x).trim(); }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }

  /* the same content gives the same code, whatever order it was saved in */
  function stable(x) {
    if (Array.isArray(x)) return '[' + x.map(stable).join(',') + ']';
    if (x && typeof x === 'object') return '{' + Object.keys(x).sort().map(function (k) { return JSON.stringify(k) + ':' + stable(x[k]); }).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  /* changes whenever the wording, the timings, the ID choices or the refund slabs change,
     so people are asked to agree again to what is now in force */
  legal.version = function (config) {
    var c = config || cfg.published();
    return legal.hash([c.legal.sections, c.legal.grievance, c.policies.service, c.policies.refundIds, c.policies.cancellation]);
  };
  legal.hash = function (value) {
    var text = stable(value), n = 5381;
    for (var i = 0; i < text.length; i++) n = ((n * 33) ^ text.charCodeAt(i)) >>> 0;
    return 'T' + n.toString(36);
  };
  legal.record = function () { var x = AS.store.get('agreement', null); return x && typeof x === 'object' ? x : null; };
  legal.accepted = function () { var x = legal.record(); return !!x && x.version === legal.version(); };
  legal.accept = function (ticks) {
    if (!ticks || ticks.read !== true || ticks.adult !== true) return { ok: false, error: 'agree_need_both' };
    AS.store.set('agreement', { version: legal.version(), at: new Date().toISOString(), lang: AS.prefs ? AS.prefs.lang : '' });
    return { ok: true };
  };
  legal.withdraw = function () { AS.store.set('agreement', null); };

  legal.idName = function (id) { var o = cfg.byId(cfg.published().lists.id_types.options, id); return o ? AS.L(o.label) : id; };
  function pick(label, lang) { return lang ? (label[lang] || label.en) : AS.L(label); }
  function words(config, lang) {
    var c = config || cfg.published(), s = c.policies.service, officer = c.legal.grievance;
    var names = c.policies.refundIds.map(function (id) { var o = cfg.byId(c.lists.id_types.options, id); return o ? pick(o.label, lang) : id; });
    var using = lang || (AS.prefs && AS.prefs.lang) || 'en';
    return { ackHours: s.ackHours, resolveDays: s.resolveDays, idDays: s.idDays, sendDays: s.sendDays, bankMin: s.bankMin, bankMax: s.bankMax,
      refundIds: names.join({ hi: ' या ', ru: ' или ', es: ' o ', fr: ' ou ' }[using] || ' or '),
      officer: officer.name ? officer.name + (officer.contact ? ', ' + officer.contact : '') : ({ hi: 'अभी नियुक्त नहीं', ru: 'пока не назначен', es: 'aún no designado', fr: 'pas encore désigné' }[using] || 'not yet appointed') };
  }
  function replace(text, values) { return String(text).replace(/\{(\w+)\}/g, function (m, k) { return Object.prototype.hasOwnProperty.call(values, k) ? values[k] : m; }); }
  legal.fill = function (text, config) { return replace(text, words(config, '')); };
  legal.fillIn = function (text, lang, config) { return replace(text, words(config, lang)); };
  legal.shownText = function (section, config) {
    var lang = (AS.prefs && AS.prefs.lang) || 'en';
    var own = section.body[lang] ? lang : 'en';
    return legal.fillIn(section.body[own] || '', own, config);
  };
  legal.paragraphs = function (section, config) { return legal.shownText(section, config).split(/\n\s*\n/).filter(function (p) { return p.trim(); }); };

  /* Saturdays and Sundays are skipped; holidays are not known to the app */
  legal.addWorkingDays = function (iso, n) {
    var day = iso, left = n;
    while (left > 0) {
      day = venue.addDays(day, 1);
      var weekday = new Date(day + 'T00:00:00').getDay();
      if (weekday !== 0 && weekday !== 6) left--;
    }
    return day;
  };

  /* The latest dates by which money should be sent and should show in the bank.
     The clock starts when BOTH the approval and the identity check are done. */
  legal.timeline = function (order, refund) {
    var quote = fin.accepted(order);
    var s = (quote && quote.policies.service) || cfg.published().policies.service;
    var out = { stage: 'waiting_approval', sendBy: '', bankFrom: '', bankBy: '', sentOn: '' };
    if (!refund) return out;
    if (refund.state === 'requested') return out;
    var check = order.idCheck;
    if (refund.state === 'approved') {
      if (!check) { out.stage = 'waiting_id'; return out; }
      var from = check.at.slice(0, 10) > refund.approvedOn ? check.at.slice(0, 10) : refund.approvedOn;
      out.stage = 'to_send';
      out.sendBy = legal.addWorkingDays(from, s.sendDays);
      out.bankBy = legal.addWorkingDays(out.sendBy, s.bankMax);
      return out;
    }
    out.stage = 'sent'; out.sentOn = refund.paidOn;
    out.bankFrom = legal.addWorkingDays(refund.paidOn, s.bankMin);
    out.bankBy = legal.addWorkingDays(refund.paidOn, s.bankMax);
    return out;
  };

  /* a person records that they looked at the proof; the number itself is not entered */
  legal.checkIdentity = function (id, input) {
    var order = orders.get(id);
    if (!order) return { ok: false, error: 'o_missing' };
    order = copy(order);
    if (!named(input.by)) return { ok: false, error: 'o_need_name' };
    if (!cfg.byId(cfg.published().lists.id_types.options, input.type) || input.type === 'later') return { ok: false, error: 'id_need_type' };
    if (input.nameMatches !== true) return { ok: false, error: 'id_need_name_match' };
    order.idCheck = { type: input.type, nameMatches: true, accountOwn: input.accountOwn === true, by: named(input.by), at: new Date().toISOString() };
    order.history.push({ at: order.idCheck.at, action: 'h_id_checked', who: order.idCheck.by, detail: input.type, status: order.status });
    fin.save(order);
    return { ok: true, order: order };
  };
  /* why money may not be sent yet, or null */
  legal.refundBlock = function (order) {
    var check = order.idCheck;
    if (!check) return 'o_need_idcheck';
    if (cfg.published().policies.refundIds.indexOf(check.type) < 0) return 'o_idcheck_type';
    if (!check.accountOwn) return 'o_idcheck_account';
    return null;
  };

  /* complaint deadlines */
  legal.deadlines = function (ticket, now) {
    var s = cfg.published().policies.service;
    var start = ticket.messages[0].at;
    var ackBy = ops.later(start, s.ackHours), resolveBy = ops.later(start, s.resolveDays * 24);
    var at = (now ? new Date(now) : new Date()).toISOString();
    var answered = ticket.messages.some(function (m) { return m.from === 'staff'; });
    return { ackBy: ackBy, resolveBy: resolveBy, ackLate: !answered && at > ackBy, resolveLate: ticket.state !== 'closed' && at > resolveBy };
  };
})();

;
/* ===== community.js ===== */
/* Booking partners, a client's service history and satisfaction, and the agreement between the
   service provider, the client and the priest or Acharya.
   DEMO: kept on this device. Nobody signs in, so a typed name is a record, not a verified signature. */
(function () {
  'use strict';
  var AS = window.AS, cfg = AS.cfg, fin = AS.finance, orders = fin.orders, ops = AS.ops, legal = AS.legal;
  function named(x) { return String(x === undefined || x === null ? '' : x).trim(); }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function no(key) { return { ok: false, error: key }; }

  /* ---------- booking partners: they book in their own name for their clients ---------- */
  var partners = AS.partners = {};
  partners.KINDS = ['temple_trust', 'travel_agent', 'society', 'coordinator', 'business', 'other'];
  partners.all = function () { var x = AS.store.get('partners', []); return Array.isArray(x) ? x : []; };
  partners.get = function (id) { return partners.all().filter(function (p) { return p.id === id; })[0] || null; };
  partners.approved = function () { return partners.all().filter(function (p) { return p.state === 'approved'; }); };
  /* no contact, identity or bank detail is collected here */
  partners.apply = function (input) {
    var name = named(input.name).slice(0, 100), city = named(input.city).slice(0, 80);
    if (!name || !city) return no('bp_need_name');
    if (partners.KINDS.indexOf(input.kind) < 0) return no('bp_need_kind');
    if (input.agree !== true) return no('bp_need_agree');
    var list = partners.all();
    if (list.some(function (p) { return p.name.toLowerCase() === name.toLowerCase() && p.city.toLowerCase() === city.toLowerCase(); })) return no('bp_exists');
    var record = { id: 'BP-' + ('000' + (list.length + 1)).slice(-4), name: name, city: city, kind: input.kind, state: 'applied', at: new Date().toISOString(), terms: legal.record(), by: '', note: '' };
    list.push(record);
    AS.store.set('partners', list);
    return { ok: true, partner: record };
  };
  partners.decide = function (id, state, input) {
    var list = partners.all(), p = list.filter(function (x) { return x.id === id; })[0];
    if (!p || ['approved', 'suspended', 'refused'].indexOf(state) < 0) return no('o_state');
    if (!named(input.by)) return no('o_need_name');
    if (state !== 'approved' && !named(input.note)) return no('o_need_reason');
    p.state = state; p.by = named(input.by); p.note = state === 'approved' ? '' : named(input.note).slice(0, 300);
    AS.store.set('partners', list);
    return { ok: true };
  };
  /* a client is told apart by a short reference chosen by the partner, not by identity details */
  partners.forBooking = function (id, clientRef, consent) {
    var p = partners.get(id);
    if (!p || p.state !== 'approved') return no('bp_not_approved');
    var ref = named(clientRef).slice(0, 40);
    if (!ref) return no('bp_need_ref');
    if (/\d{8,}/.test(ref.replace(/[\s-]/g, ''))) return no('bp_ref_number');
    if (!consent) return no('bp_need_consent');
    return { ok: true, bookedBy: { partner: p.id, name: p.name, clientRef: ref, consentAt: new Date().toISOString() } };
  };

  /* ---------- how many services a client has had, and how satisfied they were ---------- */
  var history = AS.history = {};
  history.clientKey = function (order) { return order.bookedBy ? order.bookedBy.partner + '|' + order.bookedBy.clientRef.toLowerCase() : 'self'; };
  history.summary = function (list) {
    var ids = list.map(function (o) { return o.no; });
    var rated = ops.reviews().filter(function (r) { return ids.indexOf(r.booking) >= 0; });
    var service = rated.filter(function (r) { return (r.subject || 'service') === 'service'; });
    var people = rated.filter(function (r) { return r.subject && r.subject !== 'service'; });
    function average(x) { return x.length ? Math.round(x.reduce(function (a, r) { return a + r.rating; }, 0) * 10 / x.length) / 10 : null; }
    var paid = 0, refunded = 0, delivered = 0, byService = {};
    list.forEach(function (o) {
      var m = fin.money(o);
      paid += fin.paise(m.paid); refunded += fin.paise(m.refunded);
      byService[o.service] = (byService[o.service] || 0) + 1;
      delivered += (o.services || []).filter(function (l) { return l.status === 'delivered'; }).length;
    });
    return {
      requested: list.length,
      completed: list.filter(function (o) { return o.status === 'completed'; }).length,
      cancelled: list.filter(function (o) { return ['cancelled', 'refund_pending', 'refunded'].indexOf(o.status) >= 0; }).length,
      open: list.filter(function (o) { return ['completed', 'cancelled', 'refund_pending', 'refunded'].indexOf(o.status) < 0; }).length,
      delivered: delivered, byService: byService,
      paid: fin.rupees(paid), refunded: fin.rupees(refunded),
      ratings: service.length, satisfaction: average(service),
      /* share of service ratings that were 4 or 5 */
      satisfied: service.length ? Math.round(service.filter(function (r) { return r.rating >= 4; }).length * 100 / service.length) : null,
      peopleRatings: people.length, peopleAverage: average(people),
      complaints: ops.tickets().filter(function (k) { return k.topic === 'dispute' && ids.indexOf(k.booking) >= 0; }).length
    };
  };
  history.clients = function () {
    var groups = {}, out = [];
    orders.all().forEach(function (o) {
      var key = history.clientKey(o);
      if (!Object.prototype.hasOwnProperty.call(groups, key)) {
        groups[key] = { key: key, partner: o.bookedBy ? o.bookedBy.name : '', ref: o.bookedBy ? o.bookedBy.clientRef : '', orders: [] };
        out.push(groups[key]);
      }
      groups[key].orders.push(o);
    });
    out.forEach(function (g) { g.summary = history.summary(g.orders); });
    return out;
  };

  /* ---------- the agreement before the Pooja or Anushthan ---------- */
  var agreement = AS.agreement = {};
  function priestLines(order) { return (order.services || []).filter(function (l) { return l.type === 'priest' && l.status !== 'dropped'; }); }
  agreement.people = function (order) {
    var out = [];
    priestLines(order).forEach(function (l) { l.people.forEach(function (p) { if (p.state === 'accepted') out.push({ id: p.id, role: l.role }); }); });
    return out.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
  };
  /* it can be made once a quotation is accepted and every required priest has said yes */
  agreement.ready = function (order) {
    if (!fin.accepted(order) || !(order.services || []).length) return false;
    var lines = priestLines(order);
    return lines.every(function (l) { return !l.mandatory || l.people.filter(function (p) { return p.state === 'accepted'; }).length >= l.count; }) && agreement.people(order).length > 0;
  };
  /* the facts that, if they change, make earlier signatures lapse */
  agreement.facts = function (order) {
    var quote = fin.accepted(order), view = fin.effectiveQuote(order, quote);
    return { booking: order.no, service: order.service, tier: order.tier, quote: quote.no, total: view.totals.total, plan: order.plan, dates: order.dates || [],
      people: agreement.people(order), services: order.services.filter(function (l) { return l.status !== 'dropped' && l.status !== 'self'; }).map(function (l) { return { key: l.key, mandatory: l.mandatory, change: l.type === 'other' ? '' : l.note }; }),
      bookedBy: order.bookedBy ? { name: order.bookedBy.name, ref: order.bookedBy.clientRef } : null,
      fx: copy(quote.policies.fx || cfg.published().policies.fx) };
  };
  function wording() {
    var c = cfg.published();
    return { sections: c.legal.agreement, grievance: c.legal.grievance, service: c.policies.service };
  }
  agreement.code = function (order) { return legal.hash([agreement.facts(order), wording()]); };
  agreement.parties = function (order) { return ['provider', 'client'].concat(agreement.people(order).map(function (p) { return 'person:' + p.id; })); };
  agreement.signatures = function (order) {
    if (!order.agreement || !agreement.ready(order) || order.agreement.code !== agreement.code(order)) return {};
    return order.agreement.signatures;
  };
  /* once the booking is closed, what was signed stays as it was */
  agreement.final = function (order) { return order.status === 'completed' && !!order.agreement; };
  agreement.state = function (order) {
    if (agreement.final(order)) return order.agreement.inForceAt ? 'in_force' : 'partly';
    if (!agreement.ready(order)) return 'not_ready';
    var signed = agreement.signatures(order), count = agreement.parties(order).filter(function (p) { return signed[p]; }).length;
    if (!count) return order.agreement ? 'again' : 'unsigned';
    return count === agreement.parties(order).length ? 'in_force' : 'partly';
  };
  /* the text as it stands: from the signed copy if it still matches, otherwise from today's wording */
  agreement.document = function (order) {
    if (agreement.final(order) || (order.agreement && agreement.ready(order) && order.agreement.code === agreement.code(order))) {
      return { code: order.agreement.code, facts: order.agreement.facts, sections: order.agreement.sections, signatures: order.agreement.signatures, inForceAt: order.agreement.inForceAt };
    }
    if (!agreement.ready(order)) return null;
    return { code: agreement.code(order), facts: agreement.facts(order), sections: cfg.published().legal.agreement, signatures: {}, inForceAt: '' };
  };
  agreement.sign = function (id, party, input) {
    var order = orders.get(id);
    if (!order) return no('o_missing');
    order = copy(order);
    if (ops.CLOSED.indexOf(order.status) >= 0) return no('o_state');
    if (!agreement.ready(order)) return no('ag_not_ready');
    if (agreement.parties(order).indexOf(party) < 0) return no('ag_not_party');
    if (!named(input.name)) return no('o_need_name');
    if (input.agree !== true) return no('ag_need_tick');
    var code = agreement.code(order);
    /* the person signs the copy that was on their screen */
    if (input.code && input.code !== code) return no('ag_changed');
    if (!order.agreement || order.agreement.code !== code) {
      if (order.agreement) (order.agreementHistory = order.agreementHistory || []).push(order.agreement);
      var rules = wording();
      order.agreement = { code: code, facts: agreement.facts(order), sections: copy(rules.sections.map(function (s) {
        var body = {};
        Object.keys(s.body).forEach(function (lang) { body[lang] = legal.fillIn(s.body[lang], lang); });
        return { id: s.id, title: s.title, body: body };
      })), signatures: {}, inForceAt: '' };
    }
    if (order.agreement.signatures[party]) return no('ag_signed_already');
    order.agreement.signatures[party] = { name: named(input.name).slice(0, 80), at: new Date().toISOString(), lang: AS.prefs ? AS.prefs.lang : '' };
    var full = agreement.parties(order).every(function (p) { return order.agreement.signatures[p]; });
    if (full) order.agreement.inForceAt = new Date().toISOString();
    order.history.push({ at: new Date().toISOString(), action: full ? 'h_agreement_force' : 'h_signed', who: named(input.name).slice(0, 80), detail: party, status: order.status });
    fin.save(order);
    if (full) ops.notify('customer', 'agreement', order);
    else if (party !== 'client' && !order.agreement.signatures.client) ops.notify('customer', 'sign', order);
    return { ok: true, order: order };
  };
})();

;
/* ===== registration.js ===== */
/* Registration applications: checking answers, saving, the office's review and approval.
   Answers are PRIVATE: kept apart from the settings, never published or exported with them.
   DEMO: kept on this device only; nobody receives them yet. */
(function () {
  'use strict';
  var AS = window.AS, cfg = AS.cfg;
  var reg = AS.reg = {};
  var MAX_ROWS = 40;
  var OPEN = ['submitted', 'under_review', 'more_info'];
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function named(x) { return String(x === undefined || x === null ? '' : x).trim(); }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function no(key, more) { var r = { ok: false, error: key }; if (more) Object.keys(more).forEach(function (k) { r[k] = more[k]; }); return r; }

  reg.form = function (kind, config) { return (config || cfg.published()).regForms.filter(function (f) { return f.id === kind; })[0] || null; };
  reg.forms = function () { return cfg.published().regForms.filter(function (f) { return f.active; }); };
  reg.options = function (f, config) {
    var c = config || cfg.published();
    if (f.type === 'yesno') return [{ id: 'yes', label: { en: 'Yes', hi: 'हाँ' } }, { id: 'no', label: { en: 'No', hi: 'नहीं' } }];
    if (f.list) return c.lists[f.list] ? c.lists[f.list].options.filter(function (o) { return o.active !== false; }) : [];
    return f.options || [];
  };
  reg.shown = function (f, answers) { return f.active && (!f.showIf || answers[f.showIf.field] === f.showIf.value); };
  reg.fields = function (form) { return form.sections.reduce(function (a, s) { return a.concat(s.fields); }, []); };
  function empty(v) { return v === undefined || v === null || (Array.isArray(v) ? !v.length : String(v).trim() === ''); }

  /* identity numbers must not slip in through an ordinary text box */
  reg.looksLikeIdNumber = function (text) {
    var s = String(text);
    if (/(^|[^0-9])[2-9][0-9]{3}[ -]?[0-9]{4}[ -]?[0-9]{4}([^0-9]|$)/.test(s)) return true; /* twelve digits like Aadhaar */
    if (/[A-Z]{5}[0-9]{4}[A-Z]/i.test(s)) return true; /* PAN, also inside a GST number */
    return false;
  };

  /* one answer; returns an error key or null */
  reg.checkValue = function (f, value, config) {
    if (empty(value)) return f.required ? 'err_required' : null;
    if (f.type === 'single' || f.type === 'yesno' || f.type === 'multi') {
      var allowed = reg.options(f, config).map(function (o) { return o.id; });
      var given = f.type === 'multi' ? [].concat(value) : [value];
      return given.every(function (v) { return allowed.indexOf(v) >= 0; }) ? null : 'reg_bad_choice';
    }
    var s = String(value).trim();
    if (f.type === 'integer' || f.type === 'decimal') {
      var n = Number(s);
      if (!(f.type === 'integer' ? /^\d+$/ : /^\d+(\.\d{1,2})?$/).test(s) || !isFinite(n)) return 'err_number';
      return n < (f.min === undefined ? 0 : f.min) || n > (f.max === undefined ? 100000000 : f.max) ? 'reg_range' : null;
    }
    if (f.type === 'date') return /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T00:00:00').getTime()) ? null : 'reg_bad_date';
    if (f.type === 'time') return /^([01]\d|2[0-3]):[0-5]\d$/.test(s) ? null : 'reg_bad_time';
    if (f.type === 'phone') { var digits = s.replace(/[ -]/g, '').replace(/^\+/, ''); return /^\+?[0-9 -]+$/.test(s) && digits.length >= 10 && digits.length <= 14 ? null : 'reg_bad_phone'; }
    if (f.type === 'email') return s.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? null : 'reg_bad_email';
    if (s.length > (f.type === 'longtext' ? 1500 : 200)) return 'reg_too_long';
    if (!f.licence && reg.looksLikeIdNumber(s)) return 'reg_no_id_numbers';
    return null;
  };

  /* all answers; errors are keyed by question id, or id.row.column inside a table */
  reg.validate = function (kind, answers, config) {
    var form = reg.form(kind, config), errors = {};
    if (!form) return { form: 'o_missing' };
    reg.fields(form).forEach(function (f) {
      if (!reg.shown(f, answers)) return;
      if (f.type !== 'table') {
        var e = reg.checkValue(f, answers[f.id], config);
        if (e) errors[f.id] = e;
        return;
      }
      var rows = (answers[f.id] || []).filter(function (row) { return Object.keys(row).some(function (k) { return !empty(row[k]); }); });
      if (!rows.length) { if (f.required) errors[f.id] = 'reg_need_row'; return; }
      if (rows.length > MAX_ROWS) errors[f.id] = 'reg_too_many';
      (answers[f.id] || []).forEach(function (row, i) {
        if (!Object.keys(row).some(function (k) { return !empty(row[k]); })) return;
        f.columns.forEach(function (col) {
          if (!col.active) return;
          var e2 = reg.checkValue(col, row[col.id], config);
          if (e2) errors[f.id + '.' + i + '.' + col.id] = e2;
        });
      });
    });
    return errors;
  };

  /* only answers to questions that are shown are kept; empty rows are dropped */
  reg.clean = function (kind, answers) {
    var form = reg.form(kind), out = {};
    reg.fields(form).forEach(function (f) {
      if (!reg.shown(f, answers) || !own(answers, f.id)) return;
      var v = answers[f.id];
      if (f.type === 'table') {
        var rows = (v || []).map(function (row) {
          var r = {};
          f.columns.forEach(function (col) { if (col.active && !empty(row[col.id])) r[col.id] = String(row[col.id]).trim(); });
          return r;
        }).filter(function (r) { return Object.keys(r).length; });
        if (rows.length) out[f.id] = rows;
      } else if (!empty(v)) out[f.id] = Array.isArray(v) ? v.slice() : String(v).trim();
    });
    return out;
  };

  reg.all = function () { var x = AS.store.get('registrations', []); return Array.isArray(x) ? x : []; };
  reg.get = function (id) { return reg.all().filter(function (r) { return r.id === id; })[0] || null; };
  function save(record) {
    var list = reg.all(), found = false;
    list = list.map(function (r) { if (r.id === record.id) { found = true; return record; } return r; });
    if (!found) list.unshift(record);
    AS.store.set('registrations', list.slice(0, 200));
  }
  function note(record, action, who, text) { record.history.push({ at: new Date().toISOString(), action: action, who: who || '', note: text || '', state: record.state }); }
  function digitsOf(p) { return String(p || '').replace(/\D/g, '').slice(-10); }

  reg.DECLARATIONS = ['true_details', 'consent', 'adult', 'terms'];
  /* input: answers, declarations {true_details, consent, adult, terms}; id when sending corrections */
  reg.submit = function (kind, answers, declarations, id) {
    var form = reg.form(kind);
    if (!form || !form.active) return no('reg_closed');
    if (cfg.preview) return no('o_preview');
    var errors = reg.validate(kind, answers);
    if (Object.keys(errors).length) return no('reg_fix', { errors: errors });
    if (!reg.DECLARATIONS.every(function (k) { return declarations && declarations[k] === true; })) return no('reg_need_declarations');
    var clean = reg.clean(kind, answers);
    var record = null;
    if (id) {
      record = reg.get(id);
      if (!record || record.kind !== kind || record.state !== 'more_info') return no('o_state');
      record = copy(record);
      /* anything may have changed, so the office checks the papers again */
      record.docs = {};
    }
    var twin = reg.all().filter(function (r) { return r.id !== id && r.kind === kind && OPEN.concat(['approved']).indexOf(r.state) >= 0 && digitsOf(r.answers.phone) === digitsOf(clean.phone); })[0];
    if (twin) return no('reg_duplicate', { other: twin.id });
    if (!record) {
      var counters = AS.store.get('counters', {}) || {};
      counters.registration = (counters.registration || 0) + 1;
      AS.store.set('counters', counters);
      record = { id: 'DEMO-REG-' + ('000' + counters.registration).slice(-4), kind: kind, at: new Date().toISOString(), state: 'submitted', docs: {}, history: [], reason: '', reviewer: '' };
    }
    record.answers = clean;
    record.state = 'submitted'; record.reason = '';
    record.declared = { at: new Date().toISOString(), terms: AS.legal && AS.legal.record() };
    note(record, id ? 'rh_resubmitted' : 'rh_submitted', 'applicant');
    save(record);
    if (AS.ops) AS.ops.notify('staff', 'registration', null);
    return { ok: true, record: record };
  };

  reg.documents = function (record) { var f = reg.form(record.kind); return f ? f.documents.filter(function (d) { return d.active; }) : []; };
  reg.missingDocuments = function (record) { return reg.documents(record).filter(function (d) { return d.required && !record.docs[d.id]; }); };
  function begin(id, states) {
    var r = reg.get(id);
    if (!r) return { error: 'o_missing' };
    if (states.indexOf(r.state) < 0) return { error: 'o_state' };
    return { record: copy(r) };
  }
  /* a tick records who looked at a paper and when; no copy or number of it is kept */
  reg.checkDocument = function (id, docId, seen, by) {
    var x = begin(id, ['submitted', 'under_review']);
    if (x.error) return no(x.error);
    if (!named(by)) return no('o_need_name');
    if (!reg.documents(x.record).some(function (d) { return d.id === docId; })) return no('o_state');
    if (seen) x.record.docs[docId] = { by: named(by), at: new Date().toISOString() }; else delete x.record.docs[docId];
    if (x.record.state === 'submitted') { x.record.state = 'under_review'; note(x.record, 'rh_review', named(by)); }
    save(x.record);
    return { ok: true, record: x.record };
  };
  var STEPS = { under_review: ['submitted'], more_info: ['submitted', 'under_review'], approved: ['under_review', 'suspended'], rejected: ['submitted', 'under_review', 'more_info'], suspended: ['approved'] };
  var ACTIONS = { under_review: 'rh_review', more_info: 'rh_more', approved: 'rh_approved', rejected: 'rh_rejected', suspended: 'rh_suspended' };
  reg.decide = function (id, state, input) {
    if (!own(STEPS, state)) return no('o_state');
    var x = begin(id, STEPS[state]);
    if (x.error) return no(x.error);
    if (!named(input.by)) return no('o_need_name');
    if (['more_info', 'rejected', 'suspended'].indexOf(state) >= 0 && !named(input.reason)) return no('o_need_reason');
    if (state === 'approved') {
      var missing = reg.missingDocuments(x.record);
      if (missing.length) return no('reg_need_documents', { missing: missing.map(function (d) { return d.id; }) });
      /* a licence that has already run out cannot be approved */
      if (reg.expired(x.record).length) return no('reg_expired');
    }
    x.record.state = state; x.record.reviewer = named(input.by);
    x.record.reason = state === 'approved' || state === 'under_review' ? '' : named(input.reason).slice(0, 500);
    note(x.record, ACTIONS[state], named(input.by), x.record.reason);
    save(x.record);
    return { ok: true, record: x.record };
  };
  /* "valid until" dates that are in the past */
  reg.expired = function (record, today) {
    var form = reg.form(record.kind), day = today || cfg.today(), out = [];
    if (!form) return out;
    reg.fields(form).forEach(function (f) {
      if (f.type === 'date' && /_until$/.test(f.id) && record.answers[f.id] && record.answers[f.id] < day) out.push({ field: f, row: null });
      if (f.type !== 'table') return;
      (record.answers[f.id] || []).forEach(function (row, i) {
        f.columns.forEach(function (col) { if (col.type === 'date' && /_until$/.test(col.id) && row[col.id] && row[col.id] < day) out.push({ field: col, row: i }); });
      });
    });
    return out;
  };
  /* the applicant, or the office on request, may remove an application altogether */
  reg.remove = function (id) {
    if (!reg.get(id)) return no('o_missing');
    AS.store.set('registrations', reg.all().filter(function (r) { return r.id !== id; }));
    return { ok: true };
  };
  reg.answerText = function (f, value) {
    if (empty(value)) return '—';
    if (f.type === 'single' || f.type === 'multi' || f.type === 'yesno') {
      var list = reg.options(f);
      return [].concat(value).map(function (v) { var o = list.filter(function (x) { return x.id === v; })[0]; return o ? AS.L(o.label) : v; }).join(', ');
    }
    return String(value);
  };
  /* "id | English | Hindi" lines typed by the admin become choices */
  reg.parseOptions = function (text) {
    var out = [], used = [];
    String(text || '').split('\n').forEach(function (line) {
      var parts = line.split('|').map(function (p) { return p.trim(); });
      if (!parts[0]) return;
      var id, en, hi;
      if (parts.length >= 3) { id = parts[0]; en = parts[1]; hi = parts[2]; } else { en = parts[0]; hi = parts[1] || ''; id = cfg.makeId(en, used); }
      used.push(id);
      var label = { en: en, hi: hi };
      AS.EXTRA.forEach(function (x, i) { if (parts[3 + i]) label[x] = parts[3 + i]; });
      out.push({ id: id, label: label });
    });
    return out;
  };
  reg.optionsText = function (options) {
    return (options || []).map(function (o) {
      var parts = [o.id, o.label.en, o.label.hi];
      if (AS.EXTRA.some(function (x) { return o.label[x]; })) parts = parts.concat(AS.EXTRA.map(function (x) { return o.label[x] || ''; }));
      return parts.join(' | ');
    }).join('\n');
  };
  reg.OPEN = OPEN;
})();

;
