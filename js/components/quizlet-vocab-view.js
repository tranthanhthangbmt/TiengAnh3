(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const state = {
    activeUnitId: 'unit11',
    mode: 'flashcards', // 'flashcards' | 'learn' | 'write' | 'match' | 'test'
    filter: 'all',      // 'all' | unit groups | 'starred'
    deckOrder: [],
    fcIndex: 0,
    fcFlipped: false,
    autoSpeak: true,
    autoPlaying: false,
    autoPlayTimer: null,
    // Learn adaptive state
    learnQueue: [],
    learnIdx: 0,
    learnTotal: 0,
    learnCorrect: 0,
    learnAttempts: 0,
    learnAnswered: false,
    learnPicked: null,
    learnDone: false,
    learnStart: 0,
    learnOptions: [],
    learnStyle: 'picToWord', // 'picToWord' | 'audioToVn' | 'fillExample'
    // Write / Spell state
    writeList: [],
    writeIdx: 0,
    writeInput: '',
    writeHintUsed: 0,
    writeChecked: false,
    writeOk: false,
    writeScore: 0,
    writeDone: false,
    writeStart: 0,
    // Match timer game state
    matchTiles: [],
    matchTotalPairs: 6,
    matchPicked: [],
    matchMatched: {},
    matchWrongPair: [],
    matchStartedAt: 0,
    matchElapsedMs: 0,
    matchTimerId: null,
    matchPenalties: 0,
    matchDone: false,
    // Keyboard handler registration guard
    kbContainer: null,
    kbCtx: null,
    kbBound: false,
    // Test & list state
    testItems: [],
    testAnswers: {},
    testChecked: false,
    testScore: 0,
    listSearch: ''
  };

  function getUnitDeckConfig() {
    if (state.activeUnitId === 'unit15' && App.UNIT15) {
      const vocab15 = App.UNIT15.vocabulary;
      const cards15 = []
        .concat(vocab15.food.map(function (v) { return Object.assign({ group: 'Đồ ăn (Food)' }, v); }))
        .concat(vocab15.drinks.map(function (v) { return Object.assign({ group: 'Đồ uống & Bàn ăn' }, v); }));
      return {
        unitId: 'unit15',
        unitName: 'Unit 15: At the dining table',
        unitShort: 'Unit 15',
        heroBadge: '📚 QUIZLET STUDIO • UNIT 15 VOCABULARY',
        title: 'Học từ vựng Unit 15 chuẩn Quizlet',
        lessonLabel: 'Từ vựng Quizlet Unit 15',
        prefix: 'u15_',
        masteryKey: 'tienganh3_quizlet_u15_v1',
        bestMatchKey: 'tienganh3_quizlet_best_match_u15_v1',
        filters: [
          { id: 'all', label: 'Tất cả (' + cards15.length + ')' },
          { id: 'Đồ ăn (Food)', label: '🍽️ Đồ ăn (' + vocab15.food.length + ')' },
          { id: 'Đồ uống & Bàn ăn', label: '🧃 Đồ uống & Bàn ăn (' + vocab15.drinks.length + ')' }
        ],
        cards: cards15
      };
    }

    if (state.activeUnitId === 'unit14' && App.UNIT14) {
      const vocab14 = App.UNIT14.vocabulary;
      const cards14 = []
        .concat(vocab14.things.map(function (v) { return Object.assign({ group: 'Đồ vật & Phòng' }, v); }))
        .concat(vocab14.adjectives.map(function (v) { return Object.assign({ group: 'Tính từ miêu tả' }, v); }));
      return {
        unitId: 'unit14',
        unitName: 'Unit 14: My bedroom',
        unitShort: 'Unit 14',
        heroBadge: '📚 QUIZLET STUDIO • UNIT 14 VOCABULARY',
        title: 'Học từ vựng Unit 14 chuẩn Quizlet',
        lessonLabel: 'Từ vựng Quizlet Unit 14',
        prefix: 'u14_',
        masteryKey: 'tienganh3_quizlet_u14_v1',
        bestMatchKey: 'tienganh3_quizlet_best_match_u14_v1',
        filters: [
          { id: 'all', label: 'Tất cả (' + cards14.length + ')' },
          { id: 'Đồ vật & Phòng', label: '🛏️ Đồ vật & Phòng (' + vocab14.things.length + ')' },
          { id: 'Tính từ miêu tả', label: '📏 Tính từ miêu tả (' + vocab14.adjectives.length + ')' }
        ],
        cards: cards14
      };
    }

    if (state.activeUnitId === 'unit13' && App.UNIT13) {
      const vocab13 = App.UNIT13.vocabulary;
      const cards13 = []
        .concat(vocab13.rooms.map(function (v) { return Object.assign({ group: 'Phòng & Nhà' }, v); }))
        .concat(vocab13.items.map(function (v) { return Object.assign({ group: 'Đồ vật' }, v); }))
        .concat(vocab13.positions.map(function (v) { return Object.assign({ group: 'Vị trí & Ngữ âm' }, v); }));
      return {
        unitId: 'unit13',
        unitName: 'Unit 13: My house',
        unitShort: 'Unit 13',
        heroBadge: '📚 QUIZLET STUDIO • UNIT 13 VOCABULARY',
        title: 'Học từ vựng Unit 13 chuẩn Quizlet',
        lessonLabel: 'Từ vựng Quizlet Unit 13',
        prefix: 'u13_',
        masteryKey: 'tienganh3_quizlet_u13_v1',
        bestMatchKey: 'tienganh3_quizlet_best_match_u13_v1',
        filters: [
          { id: 'all', label: 'Tất cả (' + cards13.length + ')' },
          { id: 'Phòng & Nhà', label: '🏠 Phòng & Nhà (' + vocab13.rooms.length + ')' },
          { id: 'Đồ vật', label: '🪑 Đồ vật (' + vocab13.items.length + ')' },
          { id: 'Vị trí & Ngữ âm', label: '📍 Vị trí & Âm (' + vocab13.positions.length + ')' }
        ],
        cards: cards13
      };
    }

    if (state.activeUnitId === 'unit12' && App.UNIT12) {
      const vocab = App.UNIT12.vocabulary;
      const cards = []
        .concat(vocab.jobs.map(function (v) { return Object.assign({ group: 'Nghề nghiệp' }, v); }))
        .concat(vocab.extras.map(function (v) { return Object.assign({ group: 'Từ khóa' }, v); }));
      return {
        unitId: 'unit12',
        unitName: 'Unit 12: Jobs',
        unitShort: 'Unit 12',
        heroBadge: '📚 QUIZLET STUDIO • UNIT 12 VOCABULARY',
        title: 'Học từ vựng Unit 12 chuẩn Quizlet',
        lessonLabel: 'Từ vựng Quizlet Unit 12',
        prefix: 'u12_',
        masteryKey: 'tienganh3_quizlet_u12_v1',
        bestMatchKey: 'tienganh3_quizlet_best_match_u12_v1',
        filters: [
          { id: 'all', label: 'Tất cả (' + cards.length + ')' },
          { id: 'Nghề nghiệp', label: '👩‍⚕️ Nghề nghiệp (' + vocab.jobs.length + ')' },
          { id: 'Từ khóa', label: '✨ Từ khóa & Ngữ âm (' + vocab.extras.length + ')' }
        ],
        cards: cards
      };
    }

    const vocab11 = App.UNIT11.vocabulary;
    const cards11 = []
      .concat(vocab11.family.map(function (v) { return Object.assign({ group: 'Gia đình' }, v); }))
      .concat(vocab11.numbers.map(function (n) { return Object.assign({ group: 'Số 11–20', emoji: String(n.num) }, n); }))
      .concat(vocab11.extras.map(function (v) { return Object.assign({ group: 'Mở rộng' }, v); }));
    return {
      unitId: 'unit11',
      unitName: 'Unit 11: My family',
      unitShort: 'Unit 11',
      heroBadge: '📚 QUIZLET STUDIO • UNIT 11 VOCABULARY',
      title: 'Học từ vựng Unit 11 chuẩn Quizlet',
      lessonLabel: 'Từ vựng Quizlet Unit 11',
      prefix: 'u11_',
      masteryKey: 'tienganh3_quizlet_u11_v1',
      bestMatchKey: 'tienganh3_quizlet_best_match_u11_v1',
      filters: [
        { id: 'all', label: 'Tất cả (' + cards11.length + ')' },
        { id: 'Gia đình', label: '👨‍👩‍👧‍👦 Gia đình (' + vocab11.family.length + ')' },
        { id: 'Số 11–20', label: '🎂 Số 11–20 (' + vocab11.numbers.length + ')' },
        { id: 'Mở rộng', label: '✨ Mở rộng (' + vocab11.extras.length + ')' }
      ],
      cards: cards11
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(getUnitDeckConfig().masteryKey);
      return raw ? JSON.parse(raw) : { mastered: {}, starred: {} };
    } catch (e) {
      return { mastered: {}, starred: {} };
    }
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(getUnitDeckConfig().masteryKey, JSON.stringify(prog));
    } catch (e) {}
  }

  function loadBestMatchMs() {
    try {
      const v = Number(localStorage.getItem(getUnitDeckConfig().bestMatchKey));
      return v > 0 ? v : 0;
    } catch (e) {
      return 0;
    }
  }

  function saveBestMatchMs(ms) {
    try {
      localStorage.setItem(getUnitDeckConfig().bestMatchKey, String(ms));
    } catch (e) {}
  }

  function getAllCards() {
    return getUnitDeckConfig().cards;
  }

  function getFilteredCards() {
    const all = getAllCards();
    const prog = loadProgress();
    let list;
    if (state.filter === 'all') list = all;
    else if (state.filter === 'starred') {
      list = all.filter(function (c) { return !!prog.starred[c.word]; });
    } else {
      list = all.filter(function (c) { return c.group === state.filter; });
    }
    return list.length ? list : all;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function clearTimers() {
    if (state.autoPlayTimer) {
      clearTimeout(state.autoPlayTimer);
      state.autoPlayTimer = null;
    }
    state.autoPlaying = false;
    if (state.matchTimerId) {
      clearInterval(state.matchTimerId);
      state.matchTimerId = null;
    }
  }

  function syncDeckOrder(forceShuffle) {
    const cards = getFilteredCards();
    const validMap = {};
    cards.forEach(function (c) { validMap[c.word] = true; });
    const sameSet = state.deckOrder.length === cards.length && state.deckOrder.every(function (w) { return validMap[w]; });
    if (forceShuffle || !sameSet) {
      const words = cards.map(function (c) { return c.word; });
      state.deckOrder = forceShuffle ? shuffle(words) : words;
      state.fcIndex = 0;
      state.fcFlipped = false;
    }
    if (state.fcIndex >= state.deckOrder.length) state.fcIndex = 0;
  }

  function getOrderedDeckCards() {
    syncDeckOrder(false);
    const byWord = {};
    getAllCards().forEach(function (c) { byWord[c.word] = c; });
    return state.deckOrder.map(function (w) { return byWord[w]; }).filter(Boolean);
  }

  function buildNumberCakeSvg(num) {
    const n = String(num);
    return (
      '<svg width="116" height="106" viewBox="0 0 116 106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Số ' + n + '">' +
      '  <rect x="6" y="6" width="104" height="94" rx="18" fill="#fff7ed" stroke="#fdba74" stroke-width="3"/>' +
      '  <rect x="34" y="18" width="8" height="16" rx="2" fill="#38bdf8"/>' +
      '  <rect x="54" y="15" width="8" height="19" rx="2" fill="#f472b6"/>' +
      '  <rect x="74" y="18" width="8" height="16" rx="2" fill="#4ade80"/>' +
      '  <circle cx="38" cy="14" r="4" fill="#f59e0b"/>' +
      '  <circle cx="58" cy="11" r="4.5" fill="#f97316"/>' +
      '  <circle cx="78" cy="14" r="4" fill="#f59e0b"/>' +
      '  <rect x="24" y="34" width="68" height="54" rx="14" fill="#fed7aa" stroke="#f97316" stroke-width="2.5"/>' +
      '  <path d="M24 44 Q35 52 46 44 T68 44 T92 44 L92 34 L24 34 Z" fill="#fb7185"/>' +
      '  <text x="58" y="77" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-size="32" font-weight="900" fill="#c2410c">' + n + '</text>' +
      '</svg>'
    );
  }

  function renderVisual(card, compact, ctx) {
    const h = compact ? '68px' : '126px';
    if (card.img) {
      let out = '<div class="qz-visual-box">';
      out += '<img class="qz-visual-img" style="height:' + h + ';" src="' + card.img + '" alt="' + ctx.escapeHtml(card.word) + '">';
      if (card.num) {
        out += '<span class="qz-num-corner">' + card.num + '</span>';
      }
      out += '</div>';
      return out;
    }
    if (card.num) {
      return '<div class="qz-visual-box" style="transform:' + (compact ? 'scale(0.68)' : 'scale(1)') + ';transform-origin:center;">' + buildNumberCakeSvg(card.num) + '</div>';
    }
    return '<div style="font-size:' + (compact ? '34px' : '54px') + ';line-height:1;">' + ctx.escapeHtml(card.emoji || '📘') + '</div>';
  }

  function maskWordInExample(example, word) {
    if (!example) return '';
    const safeWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(safeWord, 'ig');
    if (re.test(example)) {
      return example.replace(re, '_____');
    }
    return example + ' (_____)';
  }

  function formatExampleBold(example, word, escapeFn) {
    if (!example) return '';
    const safeWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(' + safeWord + ')', 'ig');
    const parts = example.split(re);
    return parts.map(function (p) {
      if (p.toLowerCase() === word.toLowerCase()) {
        return '<strong style="color:#4338ca;background:#e0e7ff;padding:0 5px;border-radius:6px;">' + escapeFn(p) + '</strong>';
      }
      return escapeFn(p);
    }).join('');
  }

  function saveQuizletRecord(ctx, keySuffix, name, modeLabel, score, maxScore, durationSec, details) {
    const cfg = getUnitDeckConfig();
    return ctx.recordResult({
      unit: cfg.unitName,
      lesson: cfg.lessonLabel,
      activityKey: cfg.prefix + keySuffix,
      activityName: name + ' (' + cfg.unitShort + ')',
      mode: modeLabel,
      score: score,
      maxScore: maxScore,
      durationSeconds: Math.max(4, Math.round(durationSec || 0)),
      details: details || ''
    });
  }

  /* ==================== LEARN MODE INIT ==================== */
  function initLearnSession() {
    const cards = shuffle(getFilteredCards());
    state.learnQueue = cards;
    state.learnIdx = 0;
    state.learnTotal = cards.length;
    state.learnCorrect = 0;
    state.learnAttempts = 0;
    state.learnDone = false;
    state.learnStart = Date.now();
    prepareLearnQuestion();
  }

  function prepareLearnQuestion() {
    const all = getAllCards();
    const target = state.learnQueue[state.learnIdx];
    if (!target) {
      state.learnDone = true;
      return;
    }
    const styles = ['picToWord', 'audioToVn', 'fillExample'];
    state.learnStyle = styles[state.learnIdx % styles.length];
    if (state.learnStyle === 'fillExample' && !target.example) {
      state.learnStyle = 'picToWord';
    }
    const sameGroup = all.filter(function (c) { return c.word !== target.word && c.group === target.group; });
    const otherGroup = all.filter(function (c) { return c.word !== target.word && c.group !== target.group; });
    const distractors = shuffle(sameGroup).concat(shuffle(otherGroup)).slice(0, 3);
    state.learnOptions = shuffle([target].concat(distractors));
    state.learnAnswered = false;
    state.learnPicked = null;
  }

  /* ==================== WRITE MODE INIT ==================== */
  function initWriteSession() {
    state.writeList = shuffle(getFilteredCards());
    state.writeIdx = 0;
    state.writeInput = '';
    state.writeHintUsed = 0;
    state.writeChecked = false;
    state.writeOk = false;
    state.writeScore = 0;
    state.writeDone = false;
    state.writeStart = Date.now();
  }

  /* ==================== MATCH MODE INIT ==================== */
  function initMatchSession() {
    if (state.matchTimerId) {
      clearInterval(state.matchTimerId);
      state.matchTimerId = null;
    }
    let chosen = shuffle(getFilteredCards()).slice(0, 6);
    if (chosen.length < 2) {
      chosen = shuffle(getAllCards()).slice(0, 6);
    }
    state.matchTotalPairs = chosen.length;
    const tiles = [];
    chosen.forEach(function (c) {
      tiles.push({
        uid: c.word + '_en',
        pairWord: c.word,
        kind: 'en',
        word: c.word,
        ipa: c.ipa,
        img: c.img || '',
        num: c.num || ''
      });
      tiles.push({
        uid: c.word + '_vn',
        pairWord: c.word,
        kind: 'vn',
        meaning: c.meaning,
        exampleVn: c.exampleVn || '',
        emoji: c.emoji || ''
      });
    });
    state.matchTiles = shuffle(tiles);
    state.matchPicked = [];
    state.matchMatched = {};
    state.matchWrongPair = [];
    state.matchStartedAt = 0;
    state.matchElapsedMs = 0;
    state.matchPenalties = 0;
    state.matchDone = false;
  }

  /* ==================== TEST MODE INIT ==================== */
  function initTestSession() {
    const all = getAllCards();
    const cards = shuffle(getFilteredCards()).slice(0, 10);
    state.testItems = cards.map(function (c, i) {
      const distractors = shuffle(all.filter(function (x) { return x.word !== c.word; })).slice(0, 3);
      const opts = shuffle([c].concat(distractors));
      const modeType = i % 3 === 0 ? 'audio' : (i % 3 === 1 ? 'example' : 'meaning');
      return { card: c, modeType: modeType, opts: opts };
    });
    state.testAnswers = {};
    state.testChecked = false;
    state.testScore = 0;
  }

  /* ==================== RENDER MODES ==================== */
  function renderFlashcardMode(deck, prog, container, ctx) {
    const card = deck[state.fcIndex] || deck[0];
    const isMastered = !!prog.mastered[card.word];
    const isStarred = !!prog.starred[card.word];

    let html = '<div class="card">';
    html += '  <div class="qz-card-stage">';
    html += '    <div class="qz-card-3d ' + (state.fcFlipped ? 'is-flipped' : '') + '" id="qz-main-card">';

    // Front face
    html += '      <div class="qz-card-face qz-card-front">';
    html += '        <div class="qz-card-top">';
    html += '          <div style="display:flex;gap:6px;align-items:center;">';
    html += '            <span class="badge badge-blue">' + card.group + '</span>';
    html += '            <span class="badge ' + (isMastered ? 'badge-green' : 'badge-gray') + '">' + (isMastered ? '✅ Đã thuộc' : '📖 Đang học') + '</span>';
    html += '          </div>';
    html += '          <div style="display:flex;gap:6px;">';
    html += '            <button class="qz-star-btn ' + (isStarred ? 'starred' : '') + '" data-qz-star="' + ctx.escapeHtml(card.word) + '">' + (isStarred ? '⭐ Cần ôn' : '☆ Đánh dấu') + '</button>';
    html += '          </div>';
    html += '        </div>';

    html += '        <div class="qz-card-center">';
    html += renderVisual(card, false, ctx);
    html += '          <div class="qz-word-lg">' + ctx.escapeHtml(card.word) + '</div>';
    html += '          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;">';
    html += '            <span class="qz-ipa-pill">' + ctx.escapeHtml(card.ipa) + '</span>';
    if (card.partOfSpeech) {
      html += '          <span class="badge badge-pink">' + ctx.escapeHtml(card.partOfSpeech) + '</span>';
    }
    html += '          </div>';
    html += '          <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap;justify-content:center;">';
    html += '            <button class="btn btn-primary btn-sm" id="qz-speak-word">🔊 Đọc từ</button>';
    html += '            <button class="btn btn-soft btn-sm" id="qz-speak-slow">🐢 Đọc chậm</button>';
    html += '          </div>';
    html += '        </div>';

    html += '        <div style="text-align:center;font-size:13px;font-weight:800;color:#64748b;">👆 Chạm vào thẻ (hoặc phím Space) để lật xem nghĩa &amp; câu ví dụ ↻</div>';
    html += '      </div>';

    // Back face
    html += '      <div class="qz-card-face qz-card-back">';
    html += '        <div class="qz-card-top">';
    html += '          <div style="display:flex;gap:8px;align-items:center;">';
    html += '            <strong style="font-size:18px;color:#1e3a8a;">' + ctx.escapeHtml(card.word) + '</strong>';
    html += '            <span style="font-size:14px;color:#4f46e5;font-weight:700;">' + ctx.escapeHtml(card.ipa) + '</span>';
    html += '          </div>';
    html += '          <button class="qz-star-btn ' + (isStarred ? 'starred' : '') + '" data-qz-star="' + ctx.escapeHtml(card.word) + '">' + (isStarred ? '⭐ Cần ôn' : '☆ Đánh dấu') + '</button>';
    html += '        </div>';

    html += '        <div class="qz-card-center" style="gap:10px;">';
    html += '          <div class="qz-meaning-lg">' + ctx.escapeHtml(card.meaning) + '</div>';
    html += '          <div class="qz-example-box">';
    html += '            <div>';
    html += '              <div style="font-size:11px;font-weight:900;color:#6366f1;text-transform:uppercase;">💬 Câu ví dụ minh họa</div>';
    html += '              <div style="font-size:17px;font-weight:800;color:#0f172a;margin-top:2px;">' + formatExampleBold(card.example, card.word, ctx.escapeHtml) + '</div>';
    if (card.exampleVn) {
      html += '            <div style="font-size:13px;font-weight:700;color:#475569;margin-top:2px;">→ ' + ctx.escapeHtml(card.exampleVn) + '</div>';
    }
    html += '            </div>';
    html += '            <button class="btn btn-primary btn-sm" id="qz-speak-ex">🔊 Nghe ví dụ</button>';
    html += '          </div>';
    if (card.tip) {
      html += '        <div class="qz-tip-box">💡 ' + ctx.escapeHtml(card.tip) + '</div>';
    }
    html += '        </div>';

    html += '        <div style="text-align:center;font-size:12px;font-weight:800;color:#6366f1;">👆 Chạm để lật lại mặt trước</div>';
    html += '      </div>';

    html += '    </div>';
    html += '  </div>';

    html += '  <div class="qz-eval-row">';
    html += '    <button class="btn btn-orange" id="qz-mark-again">🟠 Cần ôn thêm (' + (state.fcIndex + 1) + ')</button>';
    html += '    <button class="btn btn-green" id="qz-mark-know">🟢 Đã thuộc từ này! ✓</button>';
    html += '  </div>';

    html += '  <div class="qz-nav-strip">';
    html += '    <div style="display:flex;gap:8px;align-items:center;">';
    html += '      <button class="btn btn-outline btn-sm" id="qz-prev-btn">◀ Trước</button>';
    html += '      <span class="badge badge-blue" style="font-size:14px;">' + (state.fcIndex + 1) + ' / ' + deck.length + '</span>';
    html += '      <button class="btn btn-outline btn-sm" id="qz-next-btn">Tiếp ▶</button>';
    html += '    </div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-sm ' + (state.autoPlaying ? 'btn-orange' : 'btn-soft') + '" id="qz-autoplay-btn">' + (state.autoPlaying ? '⏸️ Dừng tự học' : '▶️ Tự động phát & lật') + '</button>';
    html += '      <button class="btn btn-outline btn-sm" id="qz-shuffle-btn">🔀 Xáo trộn</button>';
    html += '      <button class="btn btn-outline btn-sm" id="qz-reset-prog-btn">↺ Xóa tiến độ</button>';
    html += '    </div>';
    html += '  </div>';

    html += '  <div style="margin-top:12px;font-size:12px;font-weight:800;color:#64748b;">Chuyển nhanh tới thẻ bất kỳ:</div>';
    html += '  <div class="qz-dock">';
    deck.forEach(function (c, i) {
      const m = !!prog.mastered[c.word];
      const s = !!prog.starred[c.word];
      html += '<button class="qz-dock-chip ' + (i === state.fcIndex ? 'active ' : '') + (m ? 'mastered' : '') + '" data-qz-jump="' + i + '">';
      html += (m ? '✅ ' : '') + (s ? '⭐ ' : '') + ctx.escapeHtml(c.word);
      html += '</button>';
    });
    html += '  </div>';

    html += '</div>';
    return html;
  }

  function wireFlashcardEvents(body, deck, container, ctx) {
    const card = deck[state.fcIndex] || deck[0];

    function goNextCard() {
      state.fcIndex = (state.fcIndex + 1) % deck.length;
      state.fcFlipped = false;
      const nxt = deck[state.fcIndex];
      if (state.autoSpeak && nxt) App.Audio.speak(nxt.word);
      render(container, ctx);
    }

    const mainCard = body.querySelector('#qz-main-card');
    if (mainCard) {
      mainCard.addEventListener('click', function (e) {
        if (e.target.closest('button')) return;
        state.fcFlipped = !state.fcFlipped;
        mainCard.classList.toggle('is-flipped', state.fcFlipped);
        if (state.fcFlipped && state.autoSpeak && card.example) {
          App.Audio.speak(card.example);
        } else if (!state.fcFlipped && state.autoSpeak) {
          App.Audio.speak(card.word);
        }
      });
    }

    const spkWord = body.querySelector('#qz-speak-word');
    if (spkWord) spkWord.addEventListener('click', function () { App.Audio.speak(card.word); });
    const spkSlow = body.querySelector('#qz-speak-slow');
    if (spkSlow) spkSlow.addEventListener('click', function () { App.Audio.speak(card.word, { rate: 0.62 }); });
    const spkEx = body.querySelector('#qz-speak-ex');
    if (spkEx) spkEx.addEventListener('click', function () { App.Audio.speak(card.example); });

    body.querySelectorAll('[data-qz-star]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const w = btn.getAttribute('data-qz-star');
        const p = loadProgress();
        if (p.starred[w]) delete p.starred[w];
        else p.starred[w] = true;
        saveProgress(p);
        render(container, ctx);
      });
    });

    body.querySelector('#qz-mark-know').addEventListener('click', function () {
      clearTimers();
      const p = loadProgress();
      p.mastered[card.word] = true;
      saveProgress(p);
      App.Audio.playSuccess();
      const totalAll = getAllCards().length;
      const masteredTotal = Object.keys(p.mastered).length;
      if (masteredTotal === totalAll) {
        ctx.launchConfetti();
        ctx.showToast('🎉 Tuyệt vời! Bé đã thuộc hết ' + totalAll + ' từ ' + getUnitDeckConfig().unitShort + '!');
      }
      goNextCard();
    });

    body.querySelector('#qz-mark-again').addEventListener('click', function () {
      clearTimers();
      const p = loadProgress();
      delete p.mastered[card.word];
      p.starred[card.word] = true;
      saveProgress(p);
      App.Audio.playClick();
      goNextCard();
    });

    body.querySelector('#qz-prev-btn').addEventListener('click', function () {
      clearTimers();
      state.fcIndex = (state.fcIndex - 1 + deck.length) % deck.length;
      state.fcFlipped = false;
      if (state.autoSpeak) App.Audio.speak(deck[state.fcIndex].word);
      render(container, ctx);
    });

    body.querySelector('#qz-next-btn').addEventListener('click', function () {
      clearTimers();
      goNextCard();
    });

    body.querySelector('#qz-shuffle-btn').addEventListener('click', function () {
      clearTimers();
      App.Audio.playClick();
      syncDeckOrder(true);
      render(container, ctx);
    });

    body.querySelector('#qz-reset-prog-btn').addEventListener('click', function () {
      clearTimers();
      saveProgress({ mastered: {}, starred: {} });
      App.Audio.playClick();
      ctx.showToast('Đã đặt lại trạng thái ghi nhớ về ban đầu.');
      render(container, ctx);
    });

    body.querySelector('#qz-autoplay-btn').addEventListener('click', function () {
      if (state.autoPlaying) {
        clearTimers();
        render(container, ctx);
        return;
      }
      state.autoPlaying = true;
      state.fcFlipped = false;
      render(container, ctx);

      function stepAutoPlay() {
        if (!state.autoPlaying || state.mode !== 'flashcards') return;
        const curDeck = getOrderedDeckCards();
        const curCard = curDeck[state.fcIndex] || curDeck[0];
        App.Audio.speak(curCard.word);
        state.autoPlayTimer = setTimeout(function () {
          if (!state.autoPlaying) return;
          state.fcFlipped = true;
          const el = container.querySelector('#qz-main-card');
          if (el) el.classList.add('is-flipped');
          if (curCard.example) App.Audio.speak(curCard.example);
          state.autoPlayTimer = setTimeout(function () {
            if (!state.autoPlaying) return;
            state.fcIndex = (state.fcIndex + 1) % curDeck.length;
            state.fcFlipped = false;
            render(container, ctx);
            if (state.autoPlaying) {
              stepAutoPlay();
            }
          }, 2800);
        }, 1800);
      }
      stepAutoPlay();
    });

    body.querySelectorAll('[data-qz-jump]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        clearTimers();
        state.fcIndex = Number(chip.getAttribute('data-qz-jump'));
        state.fcFlipped = false;
        const picked = deck[state.fcIndex];
        if (state.autoSpeak && picked) App.Audio.speak(picked.word);
        render(container, ctx);
      });
    });
  }

  /* ==================== MODE 2: LEARN ==================== */
  function renderLearnMode(ctx) {
    let html = '<div class="card">';
    if (state.learnDone) {
      const pct = Math.round((state.learnCorrect / Math.max(1, state.learnAttempts)) * 100);
      html += '<div style="text-align:center;padding:20px;">';
      html += '  <div style="font-size:52px;">🏆</div>';
      html += '  <h3 style="font-size:24px;font-weight:900;color:#4338ca;margin:8px 0;">Hoàn thành chế độ Learn (Học thông minh)!</h3>';
      html += '  <p style="font-weight:700;color:#475569;">Độ chính xác ngay lần đầu: <strong>' + state.learnCorrect + ' / ' + state.learnAttempts + ' (' + pct + '%)</strong> — Tất cả từ vừa ôn đã được đánh dấu Thuộc!</p>';
      html += '  <div class="feedback-box ok" style="max-width:520px;margin:12px auto;">✅ Đã lưu điểm chế độ Quizlet Learn lên bảng Kết quả &amp; Google Sheets!</div>';
      html += '  <button class="btn btn-primary" id="qz-learn-restart">🔄 Học vòng mới</button>';
      html += '</div></div>';
      return html;
    }

    const qCard = state.learnQueue[state.learnIdx];
    const progressPct = Math.round((state.learnIdx / Math.max(1, state.learnQueue.length)) * 100);
    html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">';
    html += '  <span class="badge badge-blue">🎯 Vòng học thích ứng: ' + (state.learnIdx + 1) + ' / ' + state.learnQueue.length + '</span>';
    html += '  <button class="btn btn-outline btn-sm" id="qz-learn-restart">🔀 Tạo phiên mới</button>';
    html += '</div>';
    html += '<div class="progress-bar-bg" style="margin-bottom:16px;"><div class="progress-bar-fill" style="width:' + progressPct + '%;background:linear-gradient(90deg,#4f46e5,#0ea5e9);"></div></div>';

    html += '<div style="text-align:center;margin-bottom:16px;">';
    if (state.learnStyle === 'picToWord') {
      html += renderVisual(qCard, false, ctx);
      html += '<h3 style="margin:10px 0 4px;font-size:22px;color:#1e3a8a;">Từ tiếng Anh của “' + ctx.escapeHtml(qCard.meaning) + '” là gì?</h3>';
      html += '<div style="font-size:13px;color:#64748b;font-weight:700;">Gợi ý câu: ' + ctx.escapeHtml(maskWordInExample(qCard.example, qCard.word)) + '</div>';
    } else if (state.learnStyle === 'audioToVn') {
      html += renderVisual(qCard, true, ctx);
      html += '<h3 style="margin:10px 0 8px;font-size:22px;color:#1e3a8a;">Nghe từ &amp; chọn nghĩa tiếng Việt đúng:</h3>';
      html += '<button class="btn btn-primary btn-sm" id="qz-learn-spk">🔊 Nghe lại: “' + ctx.escapeHtml(qCard.word) + '”</button>';
    } else {
      html += renderVisual(qCard, true, ctx);
      html += '<h3 style="margin:10px 0 4px;font-size:21px;color:#1e3a8a;">Chọn từ đúng điền vào câu ví dụ:</h3>';
      html += '<div style="font-size:20px;font-weight:900;color:#4338ca;background:#eef2ff;padding:10px 14px;border-radius:14px;display:inline-block;margin:6px 0;">“' + ctx.escapeHtml(maskWordInExample(qCard.example, qCard.word)) + '”</div>';
      if (qCard.exampleVn) {
        html += '<div style="font-size:13px;font-weight:700;color:#475569;">(' + ctx.escapeHtml(qCard.exampleVn) + ')</div>';
      }
    }
    html += '</div>';

    html += '<div class="option-grid">';
    state.learnOptions.forEach(function (opt) {
      let cls = 'option-btn';
      if (state.learnAnswered) {
        if (opt.word === qCard.word) cls += ' correct';
        else if (state.learnPicked === opt.word) cls += ' wrong';
      }
      html += '<button class="' + cls + '" data-qz-learn-pick="' + ctx.escapeHtml(opt.word) + '">';
      if (state.learnStyle === 'audioToVn') {
        html += '<span>' + ctx.escapeHtml(opt.meaning) + '</span>';
      } else {
        html += '<span><strong>' + ctx.escapeHtml(opt.word) + '</strong> <span style="font-size:13px;color:#64748b;">' + ctx.escapeHtml(opt.ipa) + '</span></span>';
      }
      html += '</button>';
    });
    html += '</div>';

    if (state.learnAnswered) {
      const ok = state.learnPicked === qCard.word;
      html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">';
      html += '  <div>' + (ok ? '🎉 Xuất sắc! ' : '💡 Sai rồi — thẻ này sẽ xuất hiện lại để bé nhớ chắc! Đáp án: ') + '<strong>' + ctx.escapeHtml(qCard.word) + '</strong> (' + ctx.escapeHtml(qCard.meaning) + ')</div>';
      html += '  <div style="font-size:13px;font-weight:700;">💬 ' + ctx.escapeHtml(qCard.example) + ' • ' + ctx.escapeHtml(qCard.exampleVn || '') + '</div>';
      if (qCard.tip) html += '<div style="font-size:12px;">💡 ' + ctx.escapeHtml(qCard.tip) + '</div>';
      html += '</div>';
      html += '<div style="display:flex;justify-content:flex-end;margin-top:12px;"><button class="btn btn-primary" id="qz-learn-next">' + (state.learnIdx + 1 >= state.learnQueue.length ? '🏁 Hoàn thành vòng học' : 'Thẻ tiếp theo →') + '</button></div>';
    }

    html += '</div>';
    return html;
  }

  function wireLearnEvents(body, container, ctx) {
    const qCard = state.learnQueue[state.learnIdx];
    const restartBtn = body.querySelector('#qz-learn-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        App.Audio.playClick();
        initLearnSession();
        render(container, ctx);
      });
    }
    const spkBtn = body.querySelector('#qz-learn-spk');
    if (spkBtn && qCard) spkBtn.addEventListener('click', function () { App.Audio.speak(qCard.word); });

    body.querySelectorAll('[data-qz-learn-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.learnAnswered) return;
        const pick = btn.getAttribute('data-qz-learn-pick');
        state.learnPicked = pick;
        state.learnAnswered = true;
        state.learnAttempts++;
        const ok = pick === qCard.word;
        if (ok) {
          state.learnCorrect++;
          App.Audio.playSuccess();
          const p = loadProgress();
          p.mastered[qCard.word] = true;
          saveProgress(p);
        } else {
          App.Audio.playTryAgain();
          if (state.learnQueue.length < 30) {
            state.learnQueue.push(qCard);
          }
        }
        App.Audio.speak(qCard.example || qCard.word);
        render(container, ctx);
      });
    });

    const nextBtn = body.querySelector('#qz-learn-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        App.Audio.playClick();
        if (state.learnIdx + 1 >= state.learnQueue.length) {
          state.learnDone = true;
          App.Audio.playFanfare();
          ctx.launchConfetti();
          saveQuizletRecord(
            ctx,
            'quizlet_learn',
            'Quizlet Learn: Từ vựng',
            'Luyện tập',
            state.learnCorrect,
            Math.max(1, state.learnAttempts),
            (Date.now() - state.learnStart) / 1000,
            'Thuộc ' + state.learnTotal + ' thẻ • Đúng ' + state.learnCorrect + '/' + state.learnAttempts
          );
        } else {
          state.learnIdx++;
          prepareLearnQuestion();
          if (state.learnStyle === 'audioToVn' && state.learnQueue[state.learnIdx]) {
            App.Audio.speak(state.learnQueue[state.learnIdx].word);
          }
        }
        render(container, ctx);
      });
    }
  }

  /* ==================== MODE 3: WRITE & SPELL ==================== */
  function renderWriteMode(ctx) {
    let html = '<div class="card">';
    if (state.writeDone) {
      html += '<div style="text-align:center;padding:20px;">';
      html += '  <div style="font-size:50px;">⌨️</div>';
      html += '  <h3 style="font-size:24px;font-weight:900;color:#4338ca;">Hoàn thành Quizlet Write &amp; Spell!</h3>';
      html += '  <p style="font-size:18px;font-weight:900;color:#16a34a;">Đúng ' + state.writeScore + ' / ' + state.writeList.length + ' từ</p>';
      html += '  <div class="feedback-box ok" style="max-width:520px;margin:12px auto;">✅ Đã lưu điểm luyện viết chính tả lên bảng Kết quả &amp; Google Sheets!</div>';
      html += '  <button class="btn btn-primary" id="qz-write-restart">🔄 Luyện viết lại</button>';
      html += '</div></div>';
      return html;
    }

    const card = state.writeList[state.writeIdx];
    const uniqueLetters = shuffle(Array.from(new Set(card.word.replace(/\s+/g, '').split(''))).concat(['a', 'e', 'i', 'o', 'u', 't', 'n', 'r'].slice(0, 3))).filter(function (v, idx, arr) { return arr.indexOf(v) === idx; });

    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">';
    html += '  <span class="badge badge-blue">⌨️ Từ ' + (state.writeIdx + 1) + ' / ' + state.writeList.length + '</span>';
    html += '  <span class="badge badge-green">Điểm: ' + state.writeScore + '</span>';
    html += '</div>';

    html += '<div style="text-align:center;margin-bottom:14px;">';
    html += renderVisual(card, false, ctx);
    html += '  <div style="font-size:22px;font-weight:900;color:#4338ca;margin-top:8px;">Nghĩa: “' + ctx.escapeHtml(card.meaning) + '”</div>';
    html += '  <div style="font-size:15px;font-weight:700;color:#475569;margin:4px 0 8px;">Ví dụ: ' + ctx.escapeHtml(maskWordInExample(card.example, card.word)) + '</div>';
    html += '  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">';
    html += '    <button class="btn btn-primary btn-sm" id="qz-write-spk">🔊 Nghe từ</button>';
    html += '    <button class="btn btn-soft btn-sm" id="qz-write-slow">🐢 Nghe chậm</button>';
    html += '    <button class="btn btn-outline btn-sm" id="qz-write-hint">💡 Gợi ý chữ cái</button>';
    html += '  </div>';
    html += '</div>';

    html += '<div style="max-width:440px;margin:0 auto;">';
    html += '  <input type="text" class="text-input" id="qz-write-input" style="text-align:center;font-size:22px;font-weight:900;letter-spacing:1px;" placeholder="Gõ từ tiếng Anh hoặc bấm chữ bên dưới..." value="' + ctx.escapeHtml(state.writeInput) + '" autocapitalize="off" autocomplete="off" spellcheck="false" ' + (state.writeChecked ? 'disabled' : '') + '>';
    html += '  <div class="word-bank" style="justify-content:center;margin-top:10px;min-height:0;">';
    uniqueLetters.forEach(function (ch) {
      html += '<button class="word-tile" style="min-width:40px;padding:7px 11px;font-size:18px;" data-qz-wkey="' + ch + '" ' + (state.writeChecked ? 'disabled' : '') + '>' + ch + '</button>';
    });
    if (card.word.indexOf(' ') !== -1) {
      html += '<button class="word-tile" style="padding:7px 12px;font-size:14px;" data-qz-wkey=" ">Dấu cách</button>';
    }
    html += '    <button class="word-tile" style="padding:7px 12px;font-size:15px;background:#fff7ed;" id="qz-write-bksp" ' + (state.writeChecked ? 'disabled' : '') + '>⌫ Xóa</button>';
    html += '  </div>';

    if (!state.writeChecked) {
      html += '  <div style="text-align:center;margin-top:12px;"><button class="btn btn-primary" id="qz-write-check">✔️ Kiểm tra chính tả</button></div>';
    } else {
      html += '  <div class="feedback-box ' + (state.writeOk ? 'ok' : 'err') + '" style="margin-top:12px;">';
      html += '    <div>' + (state.writeOk ? '🎉 Viết chuẩn xác! ' : '💡 Chưa đúng — Đáp án đúng là: ') + '<strong>' + ctx.escapeHtml(card.word) + '</strong> (' + ctx.escapeHtml(card.ipa) + ')</div>';
      html += '    <div style="font-size:13px;font-weight:700;">💬 ' + ctx.escapeHtml(card.example) + '</div>';
      if (card.tip) html += '<div style="font-size:12px;">💡 ' + ctx.escapeHtml(card.tip) + '</div>';
      html += '  </div>';
      html += '  <div style="text-align:center;margin-top:12px;"><button class="btn btn-primary" id="qz-write-next">' + (state.writeIdx + 1 >= state.writeList.length ? '🏁 Hoàn thành &amp; Lưu điểm' : 'Từ tiếp theo →') + '</button></div>';
    }
    html += '</div></div>';
    return html;
  }

  function wireWriteEvents(body, container, ctx) {
    const restart = body.querySelector('#qz-write-restart');
    if (restart) {
      restart.addEventListener('click', function () {
        App.Audio.playClick();
        initWriteSession();
        render(container, ctx);
      });
      return;
    }

    const card = state.writeList[state.writeIdx];
    const inp = body.querySelector('#qz-write-input');
    if (inp) {
      inp.addEventListener('input', function (e) { state.writeInput = e.target.value; });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !state.writeChecked) {
          const chk = body.querySelector('#qz-write-check');
          if (chk) chk.click();
        }
      });
    }

    body.querySelector('#qz-write-spk').addEventListener('click', function () { App.Audio.speak(card.word); });
    body.querySelector('#qz-write-slow').addEventListener('click', function () { App.Audio.speak(card.word, { rate: 0.62 }); });
    body.querySelector('#qz-write-hint').addEventListener('click', function () {
      state.writeHintUsed++;
      state.writeInput = card.word.slice(0, Math.min(card.word.length, state.writeInput.length + 1));
      App.Audio.playClick();
      render(container, ctx);
    });

    body.querySelectorAll('[data-qz-wkey]').forEach(function (b) {
      b.addEventListener('click', function () {
        App.Audio.playClick();
        state.writeInput += b.getAttribute('data-qz-wkey');
        render(container, ctx);
      });
    });

    const bksp = body.querySelector('#qz-write-bksp');
    if (bksp) {
      bksp.addEventListener('click', function () {
        state.writeInput = state.writeInput.slice(0, -1);
        render(container, ctx);
      });
    }

    const chkBtn = body.querySelector('#qz-write-check');
    if (chkBtn) {
      chkBtn.addEventListener('click', function () {
        const cleanUser = state.writeInput.trim().toLowerCase().replace(/\s+/g, ' ');
        const cleanAns = card.word.trim().toLowerCase();
        state.writeOk = cleanUser === cleanAns || cleanUser.replace(/\s+/g, '') === cleanAns.replace(/\s+/g, '');
        state.writeChecked = true;
        if (state.writeOk) {
          state.writeScore++;
          App.Audio.playSuccess();
        } else {
          App.Audio.playTryAgain();
        }
        App.Audio.speak(card.example || card.word);
        render(container, ctx);
      });
    }

    const nxtBtn = body.querySelector('#qz-write-next');
    if (nxtBtn) {
      nxtBtn.addEventListener('click', function () {
        if (state.writeIdx + 1 >= state.writeList.length) {
          state.writeDone = true;
          App.Audio.playFanfare();
          ctx.launchConfetti();
          saveQuizletRecord(
            ctx,
            'quizlet_write',
            'Quizlet Write: Chính tả',
            'Luyện tập',
            state.writeScore,
            state.writeList.length,
            (Date.now() - state.writeStart) / 1000,
            'Viết đúng ' + state.writeScore + '/' + state.writeList.length + ' từ'
          );
        } else {
          state.writeIdx++;
          state.writeInput = '';
          state.writeChecked = false;
          state.writeHintUsed = 0;
          App.Audio.speak(state.writeList[state.writeIdx].word);
        }
        render(container, ctx);
      });
    }
  }

  /* ==================== MODE 4: MATCH ==================== */
  function renderMatchMode(ctx) {
    const bestMs = loadBestMatchMs();
    const matchedPairs = Object.keys(state.matchMatched).length;

    let html = '<div class="card">';
    html += '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">';
    html += '    <div><h3 style="margin:0;font-size:19px;font-weight:900;color:#4338ca;">🔗 Quizlet Match: Ghép tốc độ ' + state.matchTotalPairs + ' cặp</h3>';
    html += '    <div style="font-size:13px;font-weight:700;color:#64748b;">Chạm 1 thẻ Tiếng Anh và 1 thẻ Nghĩa Tiếng Việt tương ứng càng nhanh càng tốt!</div></div>';
    html += '    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">';
    html += '      <span class="badge badge-orange" style="font-size:15px;" id="qz-match-clock">⏱ ' + (state.matchElapsedMs / 1000).toFixed(1) + 's</span>';
    if (bestMs > 0) html += '<span class="badge badge-green">🏆 Kỷ lục: ' + (bestMs / 1000).toFixed(1) + 's</span>';
    html += '      <button class="btn btn-primary btn-sm" id="qz-match-new">🔀 Chơi vòng mới</button>';
    html += '    </div>';
    html += '  </div>';

    if (state.matchDone) {
      const sec = (state.matchElapsedMs / 1000).toFixed(1);
      html += '<div style="text-align:center;padding:24px;background:#f0fdf4;border-radius:18px;border:2px solid #86efac;">';
      html += '  <div style="font-size:50px;">⚡</div>';
      html += '  <h3 style="font-size:26px;font-weight:900;color:#15803d;margin:6px 0;">Quá đỉnh! Hoàn thành trong ' + sec + ' giây!</h3>';
      html += '  <p style="font-weight:700;color:#166534;">Đã lưu thành tích Quizlet Match (' + sec + 's) lên bảng Kết quả &amp; Google Sheets!</p>';
      html += '  <button class="btn btn-orange" id="qz-match-again">🚀 Thử phá kỷ lục!</button>';
      html += '</div>';
      html += '</div>';
      return html;
    }

    html += '  <div class="qz-match-grid">';
    state.matchTiles.forEach(function (t, idx) {
      const isMatched = !!state.matchMatched[t.pairWord];
      const isPicked = state.matchPicked.indexOf(idx) !== -1;
      const isWrong = state.matchWrongPair.indexOf(idx) !== -1;
      let cls = 'qz-match-tile';
      if (isMatched) cls += ' matched';
      else if (isWrong) cls += ' wrong';
      else if (isPicked) cls += ' selected';

      html += '<button class="' + cls + '" data-qz-tile="' + idx + '" ' + (isMatched ? 'disabled' : '') + '>';
      if (t.kind === 'en') {
        if (t.img) html += '<img src="' + t.img + '" alt="" style="height:44px;object-fit:contain;border-radius:6px;">';
        else if (t.num) html += '<span style="font-size:20px;font-weight:900;color:#ea580c;">' + t.num + '</span>';
        html += '<div style="font-size:18px;font-weight:900;color:#1e3a8a;">' + ctx.escapeHtml(t.word) + '</div>';
        html += '<div style="font-size:11px;color:#64748b;">' + ctx.escapeHtml(t.ipa) + '</div>';
      } else {
        html += '<div style="font-size:22px;">' + ctx.escapeHtml(t.emoji || '🇻🇳') + '</div>';
        html += '<div style="font-size:15px;font-weight:800;color:#0f172a;">' + ctx.escapeHtml(t.meaning) + '</div>';
      }
      html += '</button>';
    });
    html += '  </div>';
    html += '  <div style="margin-top:10px;font-size:13px;font-weight:800;color:#475569;">Đã ghép: ' + matchedPairs + ' / ' + state.matchTotalPairs + ' cặp</div>';
    html += '</div>';
    return html;
  }

  function wireMatchEvents(body, container, ctx) {
    const newBtn = body.querySelector('#qz-match-new') || body.querySelector('#qz-match-again');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        App.Audio.playClick();
        initMatchSession();
        render(container, ctx);
      });
    }
    const againBtn = body.querySelector('#qz-match-again');
    if (againBtn && againBtn !== newBtn) {
      againBtn.addEventListener('click', function () {
        App.Audio.playClick();
        initMatchSession();
        render(container, ctx);
      });
    }

    body.querySelectorAll('[data-qz-tile]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-qz-tile'));
        const tile = state.matchTiles[idx];
        if (!tile || state.matchMatched[tile.pairWord] || state.matchPicked.indexOf(idx) !== -1) return;

        if (!state.matchStartedAt) {
          state.matchStartedAt = Date.now();
          state.matchTimerId = setInterval(function () {
            state.matchElapsedMs = Date.now() - state.matchStartedAt + state.matchPenalties * 500;
            const clk = container.querySelector('#qz-match-clock');
            if (clk) clk.textContent = '⏱ ' + (state.matchElapsedMs / 1000).toFixed(1) + 's';
          }, 100);
        }

        if (tile.kind === 'en') App.Audio.speak(tile.word);
        else App.Audio.playClick();

        state.matchPicked.push(idx);
        if (state.matchPicked.length < 2) {
          render(container, ctx);
          return;
        }

        const i1 = state.matchPicked[0], i2 = state.matchPicked[1];
        const t1 = state.matchTiles[i1], t2 = state.matchTiles[i2];
        if (t1.pairWord === t2.pairWord && t1.kind !== t2.kind) {
          state.matchMatched[t1.pairWord] = true;
          state.matchPicked = [];
          App.Audio.playSuccess();
          if (Object.keys(state.matchMatched).length === state.matchTotalPairs) {
            clearInterval(state.matchTimerId);
            state.matchTimerId = null;
            state.matchElapsedMs = Date.now() - state.matchStartedAt + state.matchPenalties * 500;
            state.matchDone = true;
            const best = loadBestMatchMs();
            if (!best || state.matchElapsedMs < best) {
              saveBestMatchMs(state.matchElapsedMs);
            }
            const sec = Math.max(1, Math.round(state.matchElapsedMs / 1000));
            const pts = sec <= 15 ? 10 : (sec <= 25 ? 9 : 8);
            App.Audio.playFanfare();
            ctx.launchConfetti();
            saveQuizletRecord(
              ctx,
              'quizlet_match',
              'Quizlet Match: Ghép tốc độ',
              'Luyện tập',
              pts,
              10,
              sec,
              'Ghép ' + state.matchTotalPairs + ' cặp trong ' + (state.matchElapsedMs / 1000).toFixed(1) + ' giây'
            );
          }
          render(container, ctx);
        } else {
          state.matchPenalties++;
          state.matchWrongPair = [i1, i2];
          App.Audio.playTryAgain();
          render(container, ctx);
          setTimeout(function () {
            state.matchWrongPair = [];
            state.matchPicked = [];
            render(container, ctx);
          }, 420);
        }
      });
    });
  }

  /* ==================== MODE 5: TEST & FULL VOCAB LIST ==================== */
  function renderTestAndListMode(ctx) {
    const all = getAllCards();
    const q = state.listSearch.trim().toLowerCase();
    const listShown = all.filter(function (c) {
      if (!q) return true;
      return c.word.toLowerCase().indexOf(q) !== -1 || c.meaning.toLowerCase().indexOf(q) !== -1 || (c.example && c.example.toLowerCase().indexOf(q) !== -1);
    });
    const prog = loadProgress();

    const cfg = getUnitDeckConfig();
    let html = '<div class="card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">📝 Quizlet Test: Kiểm tra ' + state.testItems.length + ' câu từ vựng ' + cfg.unitShort + '</h3><div class="activity-sub">Làm xong bấm Chấm bài để xem đáp án từng câu &amp; lưu điểm!</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-outline btn-sm" id="qz-test-new">🔀 Đề mới</button>';
    html += '      <button class="btn btn-primary btn-sm" id="qz-test-submit">📝 Chấm bài Test</button>';
    html += '    </div>';
    html += '  </div>';

    if (state.testChecked) {
      html += '<div class="feedback-box ' + (state.testScore >= 8 ? 'ok' : 'info') + '" style="margin-bottom:14px;">🏆 Điểm kiểm tra từ vựng: <strong>' + state.testScore + ' / ' + state.testItems.length + '</strong> (Đã tự động lưu lên Google Sheets!)</div>';
    }

    html += '  <div style="display:grid;gap:12px;">';
    state.testItems.forEach(function (it, i) {
      const c = it.card;
      const picked = state.testAnswers[c.word] || '';
      html += '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:12px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">';
      if (it.modeType === 'audio') {
        html += '  <strong>Câu ' + (i + 1) + ' (Nghe): Bấm loa nghe và chọn từ tiếng Anh đúng</strong>';
        html += '  <button class="speak-btn" data-qz-tspk="' + ctx.escapeHtml(c.word) + '">🔊 Nghe từ</button>';
      } else if (it.modeType === 'example') {
        html += '  <strong>Câu ' + (i + 1) + ' (Câu ví dụ): “' + ctx.escapeHtml(maskWordInExample(c.example, c.word)) + '” (' + ctx.escapeHtml(c.meaning) + ')</strong>';
      } else {
        html += '  <strong>Câu ' + (i + 1) + ' (Nghĩa): Nghĩa tiếng Anh của “' + ctx.escapeHtml(c.meaning) + '” là gì?</strong>';
      }
      html += '  </div>';
      html += '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;">';
      it.opts.forEach(function (o) {
        let cls = 'option-btn';
        if (state.testChecked) {
          if (o.word === c.word) cls += ' correct';
          else if (picked === o.word) cls += ' wrong';
        } else if (picked === o.word) {
          cls += ' selected';
        }
        html += '<button class="' + cls + '" style="padding:10px;" data-qz-tans="' + ctx.escapeHtml(c.word) + '" data-val="' + ctx.escapeHtml(o.word) + '">' + ctx.escapeHtml(o.word) + '</button>';
      });
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</div>';

    // Full term list table (Quizlet Term List)
    html += '<div class="card" style="margin-top:16px;">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">📖 Toàn bộ ' + all.length + ' từ vựng ' + cfg.unitShort + ' (Bảng tra cứu &amp; Nghe)</h3><div class="activity-sub">Đầy đủ hình ảnh, phiên âm, ví dụ và phát âm từng từ hoặc toàn danh sách</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">';
    html += '      <input class="text-input" style="width:185px;min-height:40px;padding:6px 12px;" id="qz-list-search" placeholder="Tìm từ / nghĩa..." value="' + ctx.escapeHtml(state.listSearch) + '">';
    html += '      <button class="btn btn-primary btn-sm" id="qz-speak-all-btn">🔊 Đọc tất cả từ</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div style="display:grid;gap:10px;">';
    listShown.forEach(function (c) {
      const m = !!prog.mastered[c.word];
      const s = !!prog.starred[c.word];
      html += '<div class="qz-term-row">';
      html += '  <div style="display:flex;justify-content:center;">' + renderVisual(c, true, ctx) + '</div>';
      html += '  <div>';
      html += '    <div style="font-size:20px;font-weight:900;color:#1e3a8a;">' + ctx.escapeHtml(c.word) + (m ? ' <span style="font-size:13px;">✅</span>' : '') + '</div>';
      html += '    <div style="font-size:13px;color:#4f46e5;font-weight:800;">' + ctx.escapeHtml(c.ipa) + ' • ' + ctx.escapeHtml(c.meaning) + '</div>';
      html += '  </div>';
      html += '  <div>';
      html += '    <div style="font-size:14px;font-weight:800;color:#0f172a;">' + formatExampleBold(c.example, c.word, ctx.escapeHtml) + '</div>';
      if (c.exampleVn) html += '<div style="font-size:12px;color:#64748b;font-weight:700;">' + ctx.escapeHtml(c.exampleVn) + '</div>';
      html += '  </div>';
      html += '  <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">';
      html += '    <button class="speak-btn" data-qz-lspk="' + ctx.escapeHtml(c.word) + '">🔊 Từ</button>';
      html += '    <button class="speak-btn" data-qz-lex="' + ctx.escapeHtml(c.example) + '">💬 Ví dụ</button>';
      html += '    <button class="qz-star-btn ' + (s ? 'starred' : '') + '" data-qz-lstar="' + ctx.escapeHtml(c.word) + '">' + (s ? '⭐' : '☆') + '</button>';
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</div>';

    return html;
  }

  function wireTestAndListEvents(body, container, ctx) {
    body.querySelector('#qz-test-new').addEventListener('click', function () {
      App.Audio.playClick();
      initTestSession();
      render(container, ctx);
    });
    body.querySelectorAll('[data-qz-tspk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-qz-tspk')); });
    });
    body.querySelectorAll('[data-qz-tans]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.testChecked) return;
        App.Audio.playClick();
        state.testAnswers[b.getAttribute('data-qz-tans')] = b.getAttribute('data-val');
        render(container, ctx);
      });
    });
    body.querySelector('#qz-test-submit').addEventListener('click', function () {
      state.testChecked = true;
      let sc = 0;
      state.testItems.forEach(function (it) {
        if (state.testAnswers[it.card.word] === it.card.word) sc++;
      });
      state.testScore = sc;
      if (sc === state.testItems.length) {
        App.Audio.playFanfare();
        ctx.launchConfetti();
      } else {
        App.Audio.playSuccess();
      }
      saveQuizletRecord(
        ctx,
        'quizlet_test',
        'Quizlet Test: Kiểm tra từ vựng',
        'Kiểm tra',
        sc,
        state.testItems.length,
        45,
        'Đạt ' + sc + '/' + state.testItems.length + ' câu'
      );
      render(container, ctx);
    });

    body.querySelector('#qz-list-search').addEventListener('input', function (e) {
      state.listSearch = e.target.value;
      render(container, ctx);
      const el = container.querySelector('#qz-list-search');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
    body.querySelector('#qz-speak-all-btn').addEventListener('click', function () {
      const seq = getFilteredCards().map(function (c) { return { text: c.word }; });
      App.Audio.speakSequence(seq);
    });
    body.querySelectorAll('[data-qz-lspk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-qz-lspk')); });
    });
    body.querySelectorAll('[data-qz-lex]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-qz-lex')); });
    });
    body.querySelectorAll('[data-qz-lstar]').forEach(function (b) {
      b.addEventListener('click', function () {
        const w = b.getAttribute('data-qz-lstar');
        const p = loadProgress();
        if (p.starred[w]) delete p.starred[w];
        else p.starred[w] = true;
        saveProgress(p);
        App.Audio.playClick();
        render(container, ctx);
      });
    });
  }

  /* ==================== MAIN SHELL ==================== */
  function render(container, ctx, unitId) {
    const resolvedUnit = (unitId === 'unit11' || unitId === 'unit12' || unitId === 'unit13')
      ? unitId
      : ((ctx && ctx.getActiveUnitId && ctx.getActiveUnitId()) || state.activeUnitId || 'unit11');
    if (state.activeUnitId !== resolvedUnit) {
      clearTimers();
      state.activeUnitId = resolvedUnit;
      state.filter = 'all';
      state.deckOrder = [];
      state.fcIndex = 0;
      state.fcFlipped = false;
      state.learnQueue = [];
      state.writeList = [];
      state.matchTiles = [];
      state.testItems = [];
      state.listSearch = '';
    }

    const cfg = getUnitDeckConfig();
    const allCards = getAllCards();
    const prog = loadProgress();
    const masteredCount = allCards.filter(function (c) { return !!prog.mastered[c.word]; }).length;
    const starredCount = allCards.filter(function (c) { return !!prog.starred[c.word]; }).length;
    const masteryPct = Math.round((masteredCount / Math.max(1, allCards.length)) * 100);
    const deck = getOrderedDeckCards();

    if (state.mode === 'learn' && !state.learnQueue.length) initLearnSession();
    if (state.mode === 'write' && !state.writeList.length) initWriteSession();
    if (state.mode === 'match' && !state.matchTiles.length) initMatchSession();
    if (state.mode === 'test' && !state.testItems.length) initTestSession();

    const modes = [
      { id: 'flashcards', icon: '🃏', title: 'Flashcards', sub: 'Lật thẻ 3D & Tự phát' },
      { id: 'learn', icon: '🎯', title: 'Learn', sub: 'Học thích ứng Quizlet' },
      { id: 'write', icon: '⌨️', title: 'Write & Spell', sub: 'Nghe & Viết chính tả' },
      { id: 'match', icon: '🔗', title: 'Match', sub: 'Ghép cặp tính giờ' },
      { id: 'test', icon: '📝', title: 'Test & Bảng từ', sub: 'Kiểm tra + ' + allCards.length + ' từ' }
    ];

    let html = '<div class="qz-shell">';
    html += '<section class="card qz-hero">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">';
    html += '    <div>';
    html += '      <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">' + cfg.heroBadge + '</span>';
    html += '      <h3 style="margin:6px 0 2px;font-size:24px;font-weight:900;">' + cfg.title + '</h3>';
    html += '      <div style="font-size:14px;opacity:0.94;font-weight:700;">Hình ảnh trực quan • Phát âm chuẩn &amp; Chậm • Câu ví dụ minh họa • 5 chế độ luyện ghi nhớ</div>';
    html += '    </div>';
    html += '    <div style="min-width:210px;background:rgba(255,255,255,0.16);padding:10px 14px;border-radius:14px;">';
    html += '      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800;margin-bottom:4px;"><span>Đã thuộc: ' + masteredCount + '/' + allCards.length + ' từ</span><span>' + masteryPct + '%</span></div>';
    html += '      <div class="progress-bar-bg" style="background:rgba(255,255,255,0.28);height:10px;"><div class="progress-bar-fill" style="width:' + masteryPct + '%;background:#4ade80;"></div></div>';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    // Filter pills
    html += '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">';
    html += '  <div style="display:flex;flex-wrap:wrap;gap:6px;">';
    cfg.filters.concat([{ id: 'starred', label: '⭐ Cần ôn (' + starredCount + ')' }]).forEach(function (f) {
      html += '<button class="btn btn-sm ' + (state.filter === f.id ? 'btn-primary' : 'btn-outline') + '" data-qz-filter="' + f.id + '">' + f.label + '</button>';
    });
    html += '  </div>';
    html += '  <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:800;color:#334155;cursor:pointer;">';
    html += '    <input type="checkbox" id="qz-autospeak-chk" ' + (state.autoSpeak ? 'checked' : '') + '> 🔊 Tự đọc khi mở/lật thẻ';
    html += '  </label>';
    html += '</div>';

    // Mode Bar
    html += '<div class="qz-modes-bar">';
    modes.forEach(function (m) {
      html += '<button class="qz-mode-btn ' + (state.mode === m.id ? 'active' : '') + '" data-qz-mode="' + m.id + '">';
      html += '  <div class="qz-mode-title">' + m.icon + ' ' + m.title + '</div>';
      html += '  <div class="qz-mode-sub">' + m.sub + '</div>';
      html += '</button>';
    });
    html += '</div>';

    // Active mode body
    html += '<div id="qz-mode-body">';
    if (state.mode === 'flashcards') html += renderFlashcardMode(deck, prog, container, ctx);
    else if (state.mode === 'learn') html += renderLearnMode(ctx);
    else if (state.mode === 'write') html += renderWriteMode(ctx);
    else if (state.mode === 'match') html += renderMatchMode(ctx);
    else html += renderTestAndListMode(ctx);
    html += '</div>';

    html += '</div>';
    container.innerHTML = html;

    // Top filter & mode wiring
    container.querySelectorAll('[data-qz-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        const f = b.getAttribute('data-qz-filter');
        if (f === 'starred' && !starredCount) {
          ctx.showToast('Chưa có từ nào được gắn sao ⭐. Hãy chạm nút ☆ Đánh dấu trên thẻ để thêm vào danh sách ôn!');
          return;
        }
        clearTimers();
        App.Audio.playClick();
        state.filter = f;
        syncDeckOrder(false);
        initLearnSession();
        initWriteSession();
        initMatchSession();
        initTestSession();
        render(container, ctx);
      });
    });

    container.querySelector('#qz-autospeak-chk').addEventListener('change', function (e) {
      state.autoSpeak = !!e.target.checked;
    });

    container.querySelectorAll('[data-qz-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        clearTimers();
        App.Audio.playClick();
        const m = b.getAttribute('data-qz-mode');
        state.mode = m;
        if (m === 'learn') initLearnSession();
        else if (m === 'write') initWriteSession();
        else if (m === 'match') initMatchSession();
        else if (m === 'test') initTestSession();
        render(container, ctx);
      });
    });

    const modeBody = container.querySelector('#qz-mode-body');
    if (state.mode === 'flashcards') wireFlashcardEvents(modeBody, deck, container, ctx);
    else if (state.mode === 'learn') wireLearnEvents(modeBody, container, ctx);
    else if (state.mode === 'write') wireWriteEvents(modeBody, container, ctx);
    else if (state.mode === 'match') wireMatchEvents(modeBody, container, ctx);
    else wireTestAndListEvents(modeBody, container, ctx);

    state.kbContainer = container;
    state.kbCtx = ctx;
    if (!state.kbBound && global.document && global.document.addEventListener) {
      state.kbBound = true;
      global.document.addEventListener('keydown', function (e) {
        if (state.mode !== 'flashcards') return;
        const c = state.kbContainer;
        if (!c || (typeof c.isConnected === 'boolean' && !c.isConnected) || !c.querySelector('#qz-main-card')) return;
        const tag = e.target && e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (e.code === 'Space') {
          e.preventDefault();
          const cardEl = c.querySelector('#qz-main-card');
          if (cardEl) cardEl.click();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          const nextEl = c.querySelector('#qz-next-btn');
          if (nextEl) nextEl.click();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          const prevEl = c.querySelector('#qz-prev-btn');
          if (prevEl) prevEl.click();
        }
      });
    }
  }

  App.QuizletVocabView = {
    render: render,
    stopTimers: clearTimers
  };
})(window);
