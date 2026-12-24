(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const state = {
    subtab: 'lesson1',
    showVn: true,
    // Lesson 1
    l1Act2Active: null,
    l1Act4Answers: {},
    l1Act4Checked: false,
    l1Act5Answers: {},
    l1Act5Checked: false,
    l1Mem: { cards: [], flipped: [], matched: {}, moves: 0, locked: false },
    // Lesson 2
    l2Act2Active: null,
    l2Act4Answers: { a: '', b: '', c: '', d: '' },
    l2Act4Checked: false,
    l2Act5Answers: {},
    l2Act5Checked: false,
    // Lesson 3
    l3Act2Answers: {},
    l3Act2Checked: false,
    l3Act4Answers: {},
    l3Act4Checked: false,
    l3Act5Text: { adj1: 'big', item1: 'bed', adj2: 'new', item2: 'chairs', adj3: 'small' },
    // SBT
    sbtA1Answers: { a: '', b: '' },
    sbtA1Checked: false,
    sbtA2Inputs: { 1: '', 2: '', 3: '', 4: '', 5: '' },
    sbtA2Checked: false,
    sbtA3Answers: { 1: '', 2: '', 3: '', 4: '', 5: '' },
    sbtA3Checked: false,
    sbtB1Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtB1Checked: false,
    sbtB2Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtB2Checked: false,
    sbtB3Built: { 1: [], 2: [], 3: [], 4: [] },
    sbtB3Checked: false,
    sbtD1Answers: { 1: '', 2: '', 3: '', 4: '', 5: '' },
    sbtD1ActiveBlank: 1,
    sbtD1Checked: false,
    sbtD2Answers: {},
    sbtD2Checked: false,
    sbtE1Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtE1Checked: false,
    sbtE2Draft: { name: 'Nam', adj1: 'big', item1: 'bed', adj2: 'new', item2: 'two windows', adj3: 'small' }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(s) {
    return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function normSent(s) {
    return String(s || '').trim().replace(/\s+/g, ' ').replace(/[.?!]+$/, '').toLowerCase();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function initMemoryGame() {
    const pairs = App.UNIT14.lesson1.act6.pairs;
    const deck = [];
    pairs.forEach(function (p) {
      deck.push({ uid: p.id + '_img', pairId: p.id, kind: 'img', img: p.img, label: p.label });
      deck.push({ uid: p.id + '_txt', pairId: p.id, kind: 'txt', label: p.label });
    });
    state.l1Mem = {
      cards: shuffle(deck),
      flipped: [],
      matched: {},
      moves: 0,
      locked: false
    };
  }

  function renderAudioBox(src, title) {
    return (
      '<div class="audio-bar">' +
        '<span>🔊 <strong>' + esc(title) + '</strong></span>' +
        '<audio controls preload="none" src="' + encodeURI(src) + '"></audio>' +
      '</div>'
    );
  }

  function renderLesson1(ctx) {
    const l1 = App.UNIT14.lesson1;
    if (!state.l1Mem.cards.length) initMemoryGame();

    let html = '';

    // Act 1
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">1. Look, listen and repeat</h3><span class="badge badge-blue">Track 32</span></div>' +
      renderAudioBox(l1.act1.audio, 'SGK Track 32 — Lesson 1 Activity 1') +
      '<div class="grid-2">';
    l1.act1.dialogues.forEach(function (d) {
      html += '<div class="dialogue-card">' +
        '<img src="' + d.img + '" alt="Lesson 1 ' + d.label + '" class="sgk-img" loading="lazy">' +
        '<div class="dialogue-lines">';
      d.lines.forEach(function (ln) {
        html += '<div class="dialogue-line">' +
          '<button type="button" class="btn-icon speak-line-btn" data-speak="' + esc(ln.en) + '" title="Nghe câu này">🔊</button>' +
          '<div><strong>' + esc(ln.speaker) + ':</strong> ' + esc(ln.en) +
          (state.showVn ? '<div class="vn-sub">' + esc(ln.vn) + '</div>' : '') +
          '</div></div>';
      });
      html += '</div></div>';
    });
    html += '</div></div>';

    // Act 2
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">2. Listen, point and say</h3><span class="badge badge-blue">Track 33</span></div>' +
      renderAudioBox(l1.act2.audio, 'SGK Track 33 — Mẫu câu ' + l1.act2.pattern) +
      '<div class="pattern-banner"><strong>Mẫu câu:</strong> ' + esc(l1.act2.pattern) +
      (state.showVn ? '<div class="vn-sub">' + esc(l1.act2.patternVn) + '</div>' : '') +
      '</div><div class="grid-4">';
    l1.act2.cards.forEach(function (c) {
      const active = state.l1Act2Active === c.id ? ' active' : '';
      html += '<button type="button" class="vocab-tile' + active + '" data-l1-act2="' + c.id + '">' +
        '<img src="' + c.img + '" alt="' + esc(c.label) + '" class="tile-img">' +
        '<div class="tile-word">' + esc(c.label) + '</div>' +
        '<div class="tile-sub">' + esc(c.full) + '</div>' +
        (state.showVn ? '<div class="vn-sub">' + esc(c.vn) + '</div>' : '') +
        '</button>';
    });
    html += '</div></div>';

    // Act 3
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">3. Let\'s talk</h3><span class="badge badge-green">Luyện nói</span></div>' +
      '<div class="talk-layout">' +
      '<img src="' + l1.act3.img + '" alt="Bedroom talk" class="sgk-img" style="max-height:260px;object-fit:contain;">' +
      '<div class="talk-prompts"><p class="muted">Chạm vào từng câu mẫu để nghe và đọc theo:</p>';
    l1.act3.prompts.forEach(function (p) {
      html += '<button type="button" class="prompt-pill" data-speak="' + esc(p.en) + '">🔊 ' + esc(p.en) +
        (state.showVn ? ' <span class="vn-inline">(' + esc(p.vn) + ')</span>' : '') + '</button>';
    });
    html += '</div></div></div>';

    // Act 4
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">4. Listen and tick</h3><span class="badge badge-blue">Track 34</span></div>' +
      renderAudioBox(l1.act4.audio, 'SGK Track 34 — Nghe và tích chọn tranh đúng') +
      '<div class="grid-2">';
    l1.act4.items.forEach(function (item) {
      const picked = state.l1Act4Answers[item.id] || '';
      const clsA = picked === 'a' ? ' selected' : '';
      const clsB = picked === 'b' ? ' selected' : '';
      const resA = state.l1Act4Checked ? (item.answer === 'a' ? ' is-right' : (picked === 'a' ? ' is-wrong' : '')) : '';
      const resB = state.l1Act4Checked ? (item.answer === 'b' ? ' is-right' : (picked === 'b' ? ' is-wrong' : '')) : '';
      html += '<div class="exercise-box"><strong>' + esc(item.prompt) + '</strong>' +
        '<div class="grid-2" style="margin-top:8px;">' +
        '<button type="button" class="img-choice-btn' + clsA + resA + '" data-l1-act4="' + item.id + ':a">' +
          '<img src="' + item.imgA + '" alt="a"><div>' + esc(item.labelA) + '</div></button>' +
        '<button type="button" class="img-choice-btn' + clsB + resB + '" data-l1-act4="' + item.id + ':b">' +
          '<img src="' + item.imgB + '" alt="b"><div>' + esc(item.labelB) + '</div></button>' +
        '</div>' +
        (state.l1Act4Checked ? '<div class="hint-text" style="margin-top:6px;">🔊 Lời thoại: <em>' + esc(item.transcript) + '</em></div>' : '') +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u14-l1-act4-check">✅ Chấm bài Act 4</button>' +
      '<button type="button" class="btn btn-ghost" id="u14-l1-act4-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 5
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">5. Look, complete and read</h3><span class="badge badge-orange">Điền từ</span></div>' +
      '<div class="grid-2">';
    l1.act5.forEach(function (item) {
      const val = state.l1Act5Answers[item.id] || '';
      const ok = state.l1Act5Checked && norm(val) === norm(item.answer);
      const bad = state.l1Act5Checked && val && !ok;
      html += '<div class="exercise-box">' +
        '<img src="' + item.img + '" alt="Act 5 ' + item.id + '" class="sgk-img" style="max-height:140px;object-fit:contain;margin-bottom:8px;">' +
        '<div class="fill-line"><strong>' + item.id + '.</strong> ' + esc(item.before) +
        '<input type="text" class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-l1-act5="' + item.id + '" value="' + esc(val) + '" placeholder="..."> ' +
        esc(item.after) +
        ' <button type="button" class="btn-icon" data-speak="' + esc(item.full) + '" title="Nghe câu đầy đủ">🔊</button></div>' +
        '<div class="vn-sub">Gợi ý: ' + esc(item.hint) + (state.l1Act5Checked && !ok ? ' → Đáp án: <strong>' + esc(item.answer) + '</strong>' : '') + '</div>' +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u14-l1-act5-check">✅ Chấm bài Act 5</button>' +
      '<button type="button" class="btn btn-ghost" id="u14-l1-act5-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 6 Memory Game
    const matchedCount = Object.keys(state.l1Mem.matched).length;
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">6. Let\'s play: Memory game</h3><span class="badge badge-purple">Đã ghép: ' + matchedCount + '/' + l1.act6.pairs.length + ' • Lượt: ' + state.l1Mem.moves + '</span></div>' +
      '<div class="memory-grid">';
    state.l1Mem.cards.forEach(function (card, idx) {
      const isOpen = state.l1Mem.matched[card.pairId] || state.l1Mem.flipped.indexOf(idx) !== -1;
      const isDone = !!state.l1Mem.matched[card.pairId];
      html += '<button type="button" class="mem-card' + (isOpen ? ' flipped' : '') + (isDone ? ' matched' : '') + '" data-l1-mem="' + idx + '">' +
        (isOpen
          ? (card.kind === 'img'
              ? '<img src="' + card.img + '" alt="' + esc(card.label) + '" style="max-height:58px;object-fit:contain;">'
              : '<span class="mem-word">' + esc(card.label) + '</span>')
          : '<span class="mem-q">?</span>') +
        '</button>';
    });
    html += '</div><div class="action-row"><button type="button" class="btn btn-ghost" id="u14-l1-mem-reset">🔄 Xếp lại thẻ</button></div></div>';

    return html;
  }

  function renderLesson2(ctx) {
    const l2 = App.UNIT14.lesson2;
    let html = '';

    // Act 1
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">1. Look, listen and repeat</h3><span class="badge badge-blue">Track 35</span></div>' +
      renderAudioBox(l2.act1.audio, 'SGK Track 35 — Lesson 2 Activity 1') +
      '<div class="grid-2">';
    l2.act1.dialogues.forEach(function (d) {
      html += '<div class="dialogue-card">' +
        '<img src="' + d.img + '" alt="Lesson 2 ' + d.label + '" class="sgk-img" loading="lazy">' +
        '<div class="dialogue-lines">';
      d.lines.forEach(function (ln) {
        html += '<div class="dialogue-line">' +
          '<button type="button" class="btn-icon" data-speak="' + esc(ln.en) + '">🔊</button>' +
          '<div><strong>' + esc(ln.speaker) + ':</strong> ' + esc(ln.en) +
          (state.showVn ? '<div class="vn-sub">' + esc(ln.vn) + '</div>' : '') +
          '</div></div>';
      });
      html += '</div></div>';
    });
    html += '</div></div>';

    // Act 2
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">2. Listen, point and say</h3><span class="badge badge-blue">Track 36</span></div>' +
      renderAudioBox(l2.act2.audio, 'SGK Track 36 — Mẫu câu ' + l2.act2.pattern) +
      '<div class="pattern-banner"><strong>Mẫu câu:</strong> ' + esc(l2.act2.pattern) +
      (state.showVn ? '<div class="vn-sub">' + esc(l2.act2.patternVn) + '</div>' : '') +
      '</div><div class="grid-4">';
    l2.act2.cards.forEach(function (c) {
      const active = state.l2Act2Active === c.id ? ' active' : '';
      html += '<button type="button" class="vocab-tile' + active + '" data-l2-act2="' + c.id + '">' +
        '<img src="' + c.img + '" alt="' + esc(c.label) + '" class="tile-img">' +
        '<div class="tile-word">' + esc(c.label) + '</div>' +
        '<div class="tile-sub">' + esc(c.full) + '</div>' +
        (state.showVn ? '<div class="vn-sub">' + esc(c.vn) + '</div>' : '') +
        '</button>';
    });
    html += '</div></div>';

    // Act 3
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">3. Let\'s talk</h3><span class="badge badge-green">Luyện nói</span></div>' +
      '<div class="talk-layout">' +
      '<img src="' + l2.act3.img + '" alt="Bedroom talk 2" class="sgk-img" style="max-height:250px;object-fit:contain;">' +
      '<div class="talk-prompts">';
    l2.act3.prompts.forEach(function (p) {
      html += '<button type="button" class="prompt-pill" data-speak="' + esc(p.en) + '">🔊 ' + esc(p.en) +
        (state.showVn ? ' <span class="vn-inline">(' + esc(p.vn) + ')</span>' : '') + '</button>';
    });
    html += '</div></div></div>';

    // Act 4 Listen and number
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">4. Listen and number</h3><span class="badge badge-blue">Track 37</span></div>' +
      renderAudioBox(l2.act4.audio, 'SGK Track 37 — Nghe và đánh số 1–4') +
      '<div class="grid-4">';
    l2.act4.items.forEach(function (item) {
      const val = state.l2Act4Answers[item.id] || '';
      const ok = state.l2Act4Checked && val === item.answer;
      const bad = state.l2Act4Checked && val && !ok;
      html += '<div class="exercise-box" style="text-align:center;">' +
        '<img src="' + item.img + '" alt="' + item.id + '" class="sgk-img" style="max-height:130px;object-fit:contain;">' +
        '<div style="margin:6px 0;font-size:0.85rem;">' + esc(item.caption) + '</div>' +
        '<select class="inline-select' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-l2-act4="' + item.id + '">' +
        '<option value="">-- Số --</option>' +
        ['1', '2', '3', '4'].map(function (n) {
          return '<option value="' + n + '"' + (val === n ? ' selected' : '') + '>' + n + '</option>';
        }).join('') +
        '</select>' +
        (state.l2Act4Checked ? '<div class="vn-sub">Đáp án: <strong>' + item.answer + '</strong></div>' : '') +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u14-l2-act4-check">✅ Chấm bài Act 4</button>' +
      '<button type="button" class="btn btn-ghost" id="u14-l2-act4-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 5
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">5. Look, complete and read</h3><span class="badge badge-orange">Điền từ</span></div>' +
      '<div class="grid-2">';
    l2.act5.forEach(function (item) {
      const val = state.l2Act5Answers[item.id] || '';
      const ok = state.l2Act5Checked && norm(val) === norm(item.answer);
      const bad = state.l2Act5Checked && val && !ok;
      html += '<div class="exercise-box">' +
        '<img src="' + item.img + '" alt="Act 5 ' + item.id + '" class="sgk-img" style="max-height:125px;object-fit:contain;margin-bottom:8px;">' +
        '<div class="fill-line"><strong>' + item.id + '.</strong> ' + esc(item.before) +
        '<input type="text" class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-l2-act5="' + item.id + '" value="' + esc(val) + '" placeholder="..."> ' +
        esc(item.after) +
        ' <button type="button" class="btn-icon" data-speak="' + esc(item.full) + '">🔊</button></div>' +
        '<div class="vn-sub">Gợi ý: ' + esc(item.hint) + (state.l2Act5Checked && !ok ? ' → Đáp án: <strong>' + esc(item.answer) + '</strong>' : '') + '</div>' +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u14-l2-act5-check">✅ Chấm bài Act 5</button>' +
      '<button type="button" class="btn btn-ghost" id="u14-l2-act5-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 6 Sing
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">6. Let\'s sing: ' + esc(l2.act6.title) + '</h3><span class="badge badge-blue">Track 38</span></div>' +
      renderAudioBox(l2.act6.audio, 'SGK Track 38 — Bài hát My bedroom') +
      '<div class="talk-layout">' +
      '<img src="' + l2.act6.img + '" alt="My bedroom song" class="sgk-img" style="max-height:240px;object-fit:contain;">' +
      '<div class="chant-box">';
    l2.act6.stanzas.forEach(function (stanza) {
      html += '<div class="stanza-block">' + stanza.map(esc).join('<br>') + '</div>';
    });
    html += '<button type="button" class="btn btn-secondary" data-speak="' + esc(l2.act6.stanzas.map(function (s) { return s.join(' '); }).join(' ')) + '">🔊 Đọc lời bài hát</button>' +
      '</div></div></div>';

    return html;
  }

  function renderLesson3() {
    const l3 = App.UNIT14.lesson3;
    let html = '';

    // Act 1 Phonics
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">1. Listen and repeat</h3><span class="badge badge-blue">Track 39 • Phonics "oo"</span></div>' +
      renderAudioBox(l3.act1.audio, 'SGK Track 39 — Phát âm oo (room / door)') +
      '<div class="grid-2">';
    l3.act1.phonics.forEach(function (p) {
      html += '<div class="exercise-box">' +
        '<div style="font-size:1.3rem;font-weight:800;color:#2563eb;">' + esc(p.letters) + ' <span class="muted" style="font-size:0.95rem;">' + esc(p.sound) + '</span> → ' + esc(p.word) +
        ' <button type="button" class="btn-icon" data-speak="' + esc(p.word + '. ' + p.sentence) + '">🔊</button></div>' +
        '<div style="margin-top:6px;">' + esc(p.sentence) + '</div>' +
        (state.showVn ? '<div class="vn-sub">' + esc(p.vn) + '</div>' : '') +
        '</div>';
    });
    html += '</div></div>';

    // Act 2 Listen and circle
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">2. Listen and circle</h3><span class="badge badge-blue">Track 40</span></div>' +
      renderAudioBox(l3.act2.audio, 'SGK Track 40 — Nghe và khoanh tròn đáp án đúng') +
      '<div class="grid-2">';
    l3.act2.items.forEach(function (item) {
      const picked = state.l3Act2Answers[item.id] || '';
      html += '<div class="exercise-box"><strong>' + esc(item.prompt) + '</strong><div class="choice-row" style="margin-top:8px;">';
      item.options.forEach(function (op) {
        const sel = picked === op.key ? ' selected' : '';
        const res = state.l3Act2Checked ? (op.key === item.answer ? ' is-right' : (picked === op.key ? ' is-wrong' : '')) : '';
        html += '<button type="button" class="choice-pill' + sel + res + '" data-l3-act2="' + item.id + ':' + op.key + '">' + esc(op.label) + '</button>';
      });
      html += '</div>' + (state.l3Act2Checked ? '<div class="vn-sub">Đáp án: <strong>' + esc(item.full) + '</strong></div>' : '') + '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u14-l3-act2-check">✅ Chấm bài Act 2</button>' +
      '<button type="button" class="btn btn-ghost" id="u14-l3-act2-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 3 Chant
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">3. Let\'s chant</h3><span class="badge badge-blue">Track 41</span></div>' +
      renderAudioBox(l3.act3.audio, 'SGK Track 41 — Bài vè (Chant)') +
      '<div class="grid-2">';
    l3.act3.stanzas.forEach(function (st) {
      html += '<div class="exercise-box">' +
        '<img src="' + st.img + '" alt="Chant" class="sgk-img" style="max-height:170px;object-fit:contain;margin-bottom:8px;">' +
        '<div class="chant-box">' + st.lines.map(esc).join('<br>') + '</div>' +
        '<button type="button" class="btn btn-ghost" style="margin-top:8px;" data-speak="' + esc(st.lines.join(' ')) + '">🔊 Đọc đoạn này</button>' +
        '</div>';
    });
    html += '</div></div>';

    // Act 4 Read and complete
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">4. Read and complete</h3><span class="badge badge-orange">Đọc hiểu</span></div>' +
      '<div class="reading-box">' +
      '<p>' + esc(l3.act4.passage) + ' <button type="button" class="btn-icon" data-speak="' + esc(l3.act4.passage) + '">🔊</button></p>' +
      (state.showVn ? '<div class="vn-sub">' + esc(l3.act4.passageVn) + '</div>' : '') +
      '</div><div class="grid-2" style="margin-top:12px;">';
    l3.act4.blanks.forEach(function (b) {
      const val = state.l3Act4Answers[b.id] || '';
      const ok = state.l3Act4Checked && norm(val) === norm(b.answer);
      const bad = state.l3Act4Checked && val && !ok;
      html += '<div class="fill-line"><strong>' + b.id + '.</strong> ' + esc(b.before) +
        '<input type="text" class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-l3-act4="' + b.id + '" value="' + esc(val) + '" placeholder="..."> ' +
        esc(b.after) +
        (state.l3Act4Checked && !ok ? ' <span class="vn-inline">(' + esc(b.answer) + ')</span>' : '') +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u14-l3-act4-check">✅ Chấm bài Act 4</button>' +
      '<button type="button" class="btn btn-ghost" id="u14-l3-act4-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 5 Let's write + Act 6 Project
    const w = state.l3Act5Text;
    const composed = 'This is my bedroom. It is ' + w.adj1 + '. There is a ' + w.item1 + '. It is ' + w.adj2 + '. There are two ' + w.item2 + '. They are ' + w.adj3 + '.';
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">5. Let\'s write & 6. Project</h3><span class="badge badge-green">Viết sáng tạo</span></div>' +
      '<div class="grid-2">' +
      '<div class="exercise-box">' +
        '<img src="' + l3.act5.img + '" alt="Write bedroom" class="sgk-img" style="max-height:170px;object-fit:contain;margin-bottom:8px;">' +
        '<div class="fill-line">This is my bedroom. It is <input class="inline-input" data-l3-w="adj1" value="' + esc(w.adj1) + '">.</div>' +
        '<div class="fill-line">There is a <input class="inline-input" data-l3-w="item1" value="' + esc(w.item1) + '">. It is <input class="inline-input" data-l3-w="adj2" value="' + esc(w.adj2) + '">.</div>' +
        '<div class="fill-line">There are two <input class="inline-input" data-l3-w="item2" value="' + esc(w.item2) + '">. They are <input class="inline-input" data-l3-w="adj3" value="' + esc(w.adj3) + '">.</div>' +
        '<div class="action-row"><button type="button" class="btn btn-secondary" data-speak="' + esc(composed) + '">🔊 Nghe đoạn văn của em</button></div>' +
      '</div>' +
      '<div class="exercise-box" style="text-align:center;">' +
        '<img src="' + l3.act6.img + '" alt="Project" class="sgk-img" style="max-height:185px;object-fit:contain;margin-bottom:8px;">' +
        '<p><strong>Project: Things in my bedroom</strong></p>' +
        '<p class="muted">' + esc(l3.act6.prompt) + '</p>' +
      '</div></div></div>';

    return html;
  }

  function renderSbtCrossword(a2) {
    const grid = [];
    for (let r = 0; r < a2.rows; r++) {
      grid[r] = [];
      for (let c = 0; c < a2.cols; c++) {
        grid[r][c] = { active: false, ch: '', fixed: false, num: '' };
      }
    }
    a2.prefilled.forEach(function (p) {
      grid[p.r][p.c] = { active: true, ch: p.ch, fixed: true, num: '' };
    });
    a2.clues.forEach(function (clue) {
      const typed = norm(state.sbtA2Inputs[clue.num] || '');
      clue.cells.forEach(function (cell, idx) {
        const g = grid[cell.r][cell.c];
        g.active = true;
        if (idx === 0) g.num = String(clue.num);
        if (cell.fixed) {
          g.ch = cell.fixed;
          g.fixed = true;
        } else if (typed[idx]) {
          g.ch = typed[idx];
        }
      });
    });

    let html = '<div class="cw-wrap"><div class="cw-grid" style="grid-template-columns:repeat(' + a2.cols + ', 40px);">';
    for (let r = 0; r < a2.rows; r++) {
      for (let c = 0; c < a2.cols; c++) {
        const cell = grid[r][c];
        if (!cell.active) {
          html += '<div class="cw-cell cw-empty"></div>';
        } else {
          html += '<div class="cw-cell' + (cell.fixed ? ' cw-fixed' : '') + '">' +
            (cell.num ? '<span class="cw-num">' + cell.num + '</span>' : '') +
            '<span>' + esc(cell.ch.toUpperCase()) + '</span></div>';
        }
      }
    }
    html += '</div><div class="cw-clues">';
    a2.clues.forEach(function (clue) {
      const val = state.sbtA2Inputs[clue.num] || '';
      const ok = state.sbtA2Checked && norm(val) === clue.answer;
      const bad = state.sbtA2Checked && val && !ok;
      html += '<div class="cw-clue-row">' +
        '<img src="' + clue.img + '" alt="Clue ' + clue.num + '" style="width:48px;height:40px;object-fit:contain;">' +
        '<span><strong>' + clue.num + '. ' + clue.dir + '</strong> (' + clue.answer.length + ' chữ)</span>' +
        '<input type="text" class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-sbt-a2="' + clue.num + '" value="' + esc(val) + '" placeholder="' + clue.answer.length + ' chữ cái">' +
        (state.sbtA2Checked && !ok ? ' <span class="vn-inline">(' + clue.answer + ')</span>' : '') +
        '</div>';
    });
    html += '</div></div>';
    return html;
  }

  function renderSbt() {
    const sbt = App.UNIT14.sbt;
    let html = '';

    // Part A1, A2, A3
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">A. Phonics and Vocabulary (SBT Tr. 64)</h3><span class="badge badge-blue">Phần A</span></div>' +
      '<h4>A1. Complete and say (điền "oo")</h4><div class="grid-2">';
    sbt.partA.a1.forEach(function (item) {
      const val = state.sbtA1Answers[item.id] || '';
      const ok = state.sbtA1Checked && norm(val) === item.answer;
      const bad = state.sbtA1Checked && val && !ok;
      html += '<div class="exercise-box fill-line"><strong>' + item.id + '.</strong> ' + item.before +
        '<input class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:68px;" data-sbt-a1="' + item.id + '" value="' + esc(val) + '" placeholder="oo">' +
        item.after + ' <button type="button" class="btn-icon" data-speak="' + item.word + '">🔊</button>' +
        (state.showVn ? ' <span class="vn-inline">(' + item.vn + ')</span>' : '') + '</div>';
    });
    html += '</div><h4 style="margin-top:14px;">A2. Do the puzzle (Ô chữ phòng ngủ — hàng giữa đã có "bedroom")</h4>' +
      renderSbtCrossword(sbt.partA.a2) +
      '<h4 style="margin-top:14px;">A3. Look, write and read</h4>' +
      '<div class="talk-layout"><img src="' + sbt.partA.a3.img + '" alt="SBT A3" class="sgk-img" style="max-height:200px;object-fit:contain;"><div>';
    sbt.partA.a3.items.forEach(function (item) {
      const val = state.sbtA3Answers[item.id] || '';
      const ok = state.sbtA3Checked && norm(val) === item.answer;
      const bad = state.sbtA3Checked && val && !ok;
      html += '<div class="fill-line"><strong>' + item.id + '.</strong> ' + esc(item.before) +
        '<input class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:95px;" data-sbt-a3="' + item.id + '" value="' + esc(val) + '" placeholder="...">' +
        esc(item.after) +
        (state.sbtA3Checked && !ok ? ' <span class="vn-inline">(' + item.fullWord + ')</span>' : '') +
        '</div>';
    });
    html += '</div></div></div>';

    // Part B1, B2, B3
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">B. Sentence Patterns (SBT Tr. 65)</h3><span class="badge badge-green">Phần B</span></div>' +
      '<h4>B1. Read and match (chọn a–d)</h4><div class="grid-2"><div>';
    sbt.partB.b1.left.forEach(function (item) {
      const val = state.sbtB1Answers[item.id] || '';
      const ok = state.sbtB1Checked && val === item.answer;
      const bad = state.sbtB1Checked && val && !ok;
      html += '<div class="fill-line">' + esc(item.text) + ' → ' +
        '<select class="inline-select' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-sbt-b1="' + item.id + '">' +
        '<option value="">-- Chọn --</option>' +
        ['a', 'b', 'c', 'd'].map(function (k) { return '<option value="' + k + '"' + (val === k ? ' selected' : '') + '>' + k + '</option>'; }).join('') +
        '</select>' + (state.sbtB1Checked && !ok ? ' <span class="vn-inline">(' + item.answer + ')</span>' : '') + '</div>';
    });
    html += '</div><div class="exercise-box">';
    sbt.partB.b1.right.forEach(function (r) { html += '<div style="margin:6px 0;"><strong>' + esc(r.text) + '</strong></div>'; });
    html += '</div></div>';

    html += '<h4 style="margin-top:14px;">B2. Read and match (nối câu với tranh a–d)</h4><div class="grid-2"><div>';
    sbt.partB.b2.sentences.forEach(function (s) {
      const val = state.sbtB2Answers[s.id] || '';
      const ok = state.sbtB2Checked && val === s.answer;
      const bad = state.sbtB2Checked && val && !ok;
      html += '<div class="fill-line">' + esc(s.text) + ' → ' +
        '<select class="inline-select' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-sbt-b2="' + s.id + '">' +
        '<option value="">-- Tranh --</option>' +
        ['a', 'b', 'c', 'd'].map(function (k) { return '<option value="' + k + '"' + (val === k ? ' selected' : '') + '>' + k + '</option>'; }).join('') +
        '</select>' + (state.sbtB2Checked && !ok ? ' <span class="vn-inline">(Tranh ' + s.answer + ')</span>' : '') + '</div>';
    });
    html += '</div><div class="grid-2">';
    sbt.partB.b2.pictures.forEach(function (p) {
      html += '<div style="text-align:center;"><img src="' + p.img + '" alt="' + p.key + '" style="max-height:95px;object-fit:contain;"><div class="vn-sub">' + esc(p.label) + '</div></div>';
    });
    html += '</div></div>';

    html += '<h4 style="margin-top:14px;">B3. Make sentences (nhấn cụm từ theo đúng thứ tự)</h4><div class="grid-2">';
    sbt.partB.b3.forEach(function (item) {
      const chunks = item.scrambled.split(' / ');
      const built = state.sbtB3Built[item.id] || [];
      const builtStr = built.join(' ') + (built.length ? '.' : '');
      const ok = state.sbtB3Checked && normSent(builtStr) === normSent(item.answer);
      const bad = state.sbtB3Checked && built.length && !ok;
      html += '<div class="exercise-box"><strong>Câu ' + item.id + ':</strong> ' +
        '<div class="choice-row" style="margin:6px 0;">' +
        chunks.map(function (ch) {
          const used = built.indexOf(ch) !== -1;
          return '<button type="button" class="choice-pill' + (used ? ' selected' : '') + '" data-sbt-b3-add="' + item.id + '" data-chunk="' + esc(ch) + '"' + (used ? ' disabled' : '') + '>' + esc(ch) + '</button>';
        }).join('') +
        '</div>' +
        '<div class="built-box' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '">' + (built.length ? esc(builtStr) : '<span class="muted">Chạm các cụm từ ở trên...</span>') + '</div>' +
        '<button type="button" class="btn btn-ghost" style="margin-top:4px;padding:4px 10px;font-size:0.82rem;" data-sbt-b3-clear="' + item.id + '">Xóa câu ' + item.id + '</button>' +
        (state.sbtB3Checked && !ok ? '<div class="vn-sub">Đáp án: <strong>' + esc(item.answer) + '</strong></div>' : '') +
        '</div>';
    });
    html += '</div></div>';

    // Part C Speaking
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">C. Speaking — Point and say (SBT Tr. 66)</h3><span class="badge badge-purple">Phần C</span></div>' +
      '<div class="grid-2">';
    sbt.partC.forEach(function (item) {
      html += '<div class="exercise-box">' +
        '<img src="' + item.img + '" alt="Speaking ' + item.id + '" class="sgk-img" style="max-height:160px;object-fit:contain;margin-bottom:8px;">' +
        item.prompts.map(function (p) {
          return '<button type="button" class="prompt-pill" style="margin:4px 0;width:100%;text-align:left;" data-speak="' + esc(p.en) + '">🔊 ' + esc(p.en) +
            (state.showVn ? ' <span class="vn-inline">(' + esc(p.vn) + ')</span>' : '') + '</button>';
        }).join('') +
        '</div>';
    });
    html += '</div></div>';

    // Part D Reading
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">D. Reading (SBT Tr. 66–67)</h3><span class="badge badge-orange">Phần D</span></div>' +
      '<h4>D1. Read and complete</h4>' +
      '<div class="choice-row" style="margin-bottom:10px;"><span>Ngân hàng từ:</span>' +
      sbt.partD.d1.wordBank.map(function (w) {
        return '<button type="button" class="choice-pill" data-sbt-d1-word="' + esc(w) + '">' + esc(w) + '</button>';
      }).join('') +
      '</div><div class="exercise-box">';
    sbt.partD.d1.lines.forEach(function (ln, idx) {
      if (!ln.answer) {
        html += '<div class="fill-line"><strong>' + ln.speaker + ':</strong> ' + esc(ln.before) + '</div>';
      } else {
        const blankId = idx === 0 ? 1 : (idx === 2 ? 2 : (idx === 3 ? 3 : (idx === 4 ? 4 : 5)));
        const val = state.sbtD1Answers[blankId] || '';
        const ok = state.sbtD1Checked && norm(val) === norm(ln.answer);
        const bad = state.sbtD1Checked && val && !ok;
        html += '<div class="fill-line"><strong>' + ln.speaker + ':</strong> ' + esc(ln.before) +
          '<input class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:100px;" data-sbt-d1="' + blankId + '" value="' + esc(val) + '" placeholder="(' + blankId + ')">' +
          esc(ln.after) +
          (state.sbtD1Checked && !ok ? ' <span class="vn-inline">(' + ln.answer + ')</span>' : '') +
          '</div>';
      }
    });
    html += '</div><h4 style="margin-top:14px;">D2. Read and tick True or False</h4>' +
      '<div class="reading-box"><p>' + esc(sbt.partD.d2.passage) + ' <button type="button" class="btn-icon" data-speak="' + esc(sbt.partD.d2.passage) + '">🔊</button></p>' +
      (state.showVn ? '<div class="vn-sub">' + esc(sbt.partD.d2.passageVn) + '</div>' : '') +
      '</div><div style="margin-top:10px;">';
    sbt.partD.d2.items.forEach(function (item) {
      const picked = state.sbtD2Answers[item.id];
      const ok = state.sbtD2Checked && picked === item.answer;
      const bad = state.sbtD2Checked && picked !== undefined && !ok;
      html += '<div class="tf-row' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '">' +
        '<span>' + esc(item.statement) + '</span>' +
        '<div class="choice-row">' +
        '<button type="button" class="choice-pill' + (picked === true ? ' selected' : '') + '" data-sbt-d2="' + item.id + ':true">True</button>' +
        '<button type="button" class="choice-pill' + (picked === false ? ' selected' : '') + '" data-sbt-d2="' + item.id + ':false">False</button>' +
        '</div></div>';
    });
    html += '</div></div>';

    // Part E Writing
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">E. Writing (SBT Tr. 67)</h3><span class="badge badge-green">Phần E</span></div>' +
      '<h4>E1. Look and write</h4><div class="grid-2">';
    sbt.partE.e1.forEach(function (item) {
      const val = state.sbtE1Answers[item.id] || '';
      const ok = state.sbtE1Checked && norm(val) === norm(item.answer);
      const bad = state.sbtE1Checked && val && !ok;
      html += '<div class="exercise-box">' +
        '<img src="' + item.img + '" alt="E1 ' + item.id + '" style="max-height:90px;object-fit:contain;margin-bottom:6px;">' +
        '<div class="fill-line">' + esc(item.before) +
        '<input class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:105px;" data-sbt-e1="' + item.id + '" value="' + esc(val) + '" placeholder="...">' +
        esc(item.after) +
        (state.sbtE1Checked && !ok ? ' <span class="vn-inline">(' + item.answer + ')</span>' : '') +
        '</div></div>';
    });
    html += '</div><h4 style="margin-top:14px;">E2. Write about your bedroom</h4>' +
      '<div class="exercise-box">' +
      '<div class="fill-line">Hi. My name is <input class="inline-input" data-sbt-e2="name" value="' + esc(state.sbtE2Draft.name) + '">. This is my bedroom. It is <input class="inline-input" data-sbt-e2="adj1" value="' + esc(state.sbtE2Draft.adj1) + '">.</div>' +
      '<div class="fill-line">There is a <input class="inline-input" data-sbt-e2="item1" value="' + esc(state.sbtE2Draft.item1) + '"> in the room. It is <input class="inline-input" data-sbt-e2="adj2" value="' + esc(state.sbtE2Draft.adj2) + '">.</div>' +
      '<div class="fill-line">There are <input class="inline-input" data-sbt-e2="item2" value="' + esc(state.sbtE2Draft.item2) + '">. They are <input class="inline-input" data-sbt-e2="adj3" value="' + esc(state.sbtE2Draft.adj3) + '">.</div>' +
      '<p class="vn-sub" style="margin-top:6px;">Bài mẫu: ' + esc(sbt.partE.e2Sample) + '</p>' +
      '</div>' +
      '<div class="action-row"><button type="button" class="btn btn-primary" id="u14-sbt-check-all">✅ Chấm toàn bộ SBT Unit 14 & Lưu điểm</button></div>' +
      '</div>';

    return html;
  }

  function saveUnit14Result(ctx, lesson, activityKey, activityName, mode, score, maxScore, details) {
    return ctx.recordResult({
      unit: 'Unit 14: My bedroom',
      lesson: lesson,
      activityKey: activityKey,
      activityName: activityName,
      mode: mode,
      score: score,
      maxScore: maxScore,
      details: details || ''
    });
  }

  function wireEvents(container, ctx, switcherHtml) {
    container.querySelectorAll('[data-switch-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const uid = btn.getAttribute('data-switch-unit');
        if (ctx && ctx.setActiveUnitId) ctx.setActiveUnitId(uid, true);
      });
    });

    container.querySelectorAll('[data-u14-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) App.QuizletVocabView.stopTimers();
        state.subtab = btn.getAttribute('data-u14-tab');
        render(container, ctx, switcherHtml);
      });
    });

    const vnToggle = container.querySelector('#u14-vn-toggle');
    if (vnToggle) {
      vnToggle.addEventListener('click', function () {
        state.showVn = !state.showVn;
        render(container, ctx, switcherHtml);
      });
    }

    container.querySelectorAll('[data-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.speak(btn.getAttribute('data-speak'));
      });
    });

    if (state.subtab === 'lesson1') {
      const l1 = App.UNIT14.lesson1;
      container.querySelectorAll('[data-l1-act2]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-l1-act2');
          state.l1Act2Active = id;
          const card = l1.act2.cards.find(function (c) { return c.id === id; });
          if (card) App.Audio.speak(card.full);
          render(container, ctx, switcherHtml);
        });
      });

      container.querySelectorAll('[data-l1-act4]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const parts = btn.getAttribute('data-l1-act4').split(':');
          state.l1Act4Answers[parts[0]] = parts[1];
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });

      const check4 = container.querySelector('#u14-l1-act4-check');
      if (check4) {
        check4.addEventListener('click', function () {
          state.l1Act4Checked = true;
          let ok = 0;
          l1.act4.items.forEach(function (it) { if (state.l1Act4Answers[it.id] === it.answer) ok++; });
          if (ok === l1.act4.items.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
          ctx.recordResult({
            activityKey: 'u14_lesson_1_act_4_listen_and_tick',
            mode: 'Luyện tập',
            unit: 'Unit 14: My bedroom',
            lesson: 'Lesson 1',
            activityName: 'Act 4: Listen and tick',
            score: ok,
            maxScore: l1.act4.items.length,
            details: 'Đúng ' + ok + '/' + l1.act4.items.length
          });
          render(container, ctx, switcherHtml);
        });
      }

      const reset4 = container.querySelector('#u14-l1-act4-reset');
      if (reset4) reset4.addEventListener('click', function () { state.l1Act4Answers = {}; state.l1Act4Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l1-act5]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.l1Act5Answers[inp.getAttribute('data-l1-act5')] = inp.value; });
      });

      const check5 = container.querySelector('#u14-l1-act5-check');
      if (check5) {
        check5.addEventListener('click', function () {
          state.l1Act5Checked = true;
          let ok = 0;
          l1.act5.forEach(function (it) { if (norm(state.l1Act5Answers[it.id]) === norm(it.answer)) ok++; });
          if (ok === l1.act5.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
          ctx.recordResult({
            activityKey: 'u14_lesson_1_act_5_look_complete_and_read',
            mode: 'Luyện tập',
            unit: 'Unit 14: My bedroom',
            lesson: 'Lesson 1',
            activityName: 'Act 5: Look, complete and read',
            score: ok,
            maxScore: l1.act5.length,
            details: 'Đúng ' + ok + '/' + l1.act5.length
          });
          render(container, ctx, switcherHtml);
        });
      }

      const reset5 = container.querySelector('#u14-l1-act5-reset');
      if (reset5) reset5.addEventListener('click', function () { state.l1Act5Answers = {}; state.l1Act5Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l1-mem]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = Number(btn.getAttribute('data-l1-mem'));
          const mem = state.l1Mem;
          const card = mem.cards[idx];
          if (mem.locked || mem.matched[card.pairId] || mem.flipped.indexOf(idx) !== -1) return;
          App.Audio.playClick();
          mem.flipped.push(idx);
          if (card.kind === 'txt') App.Audio.speak(card.label);
          if (mem.flipped.length === 2) {
            mem.moves++;
            const c1 = mem.cards[mem.flipped[0]];
            const c2 = mem.cards[mem.flipped[1]];
            if (c1.pairId === c2.pairId) {
              mem.matched[c1.pairId] = true;
              mem.flipped = [];
              App.Audio.playSuccess();
              if (Object.keys(mem.matched).length === l1.act6.pairs.length) {
                App.Audio.playFanfare();
                ctx.launchConfetti();
                ctx.recordResult({
            activityKey: 'u14_lesson_1_act_6_memory_game',
            mode: 'Luyện tập',
                  unit: 'Unit 14: My bedroom',
                  lesson: 'Lesson 1',
                  activityName: 'Act 6: Memory game',
                  score: l1.act6.pairs.length,
                  maxScore: l1.act6.pairs.length,
                  details: 'Hoàn thành trong ' + mem.moves + ' lượt'
                });
              }
              render(container, ctx, switcherHtml);
            } else {
              mem.locked = true;
              render(container, ctx, switcherHtml);
              setTimeout(function () {
                mem.flipped = [];
                mem.locked = false;
                render(container, ctx, switcherHtml);
              }, 700);
            }
          } else {
            render(container, ctx, switcherHtml);
          }
        });
      });

      const resetMem = container.querySelector('#u14-l1-mem-reset');
      if (resetMem) resetMem.addEventListener('click', function () { initMemoryGame(); render(container, ctx, switcherHtml); });
    } else if (state.subtab === 'lesson2') {
      const l2 = App.UNIT14.lesson2;
      container.querySelectorAll('[data-l2-act2]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-l2-act2');
          state.l2Act2Active = id;
          const card = l2.act2.cards.find(function (c) { return c.id === id; });
          if (card) App.Audio.speak(card.full);
          render(container, ctx, switcherHtml);
        });
      });

      container.querySelectorAll('[data-l2-act4]').forEach(function (sel) {
        sel.addEventListener('change', function () { state.l2Act4Answers[sel.getAttribute('data-l2-act4')] = sel.value; });
      });

      const check4 = container.querySelector('#u14-l2-act4-check');
      if (check4) {
        check4.addEventListener('click', function () {
          state.l2Act4Checked = true;
          let ok = 0;
          l2.act4.items.forEach(function (it) { if (state.l2Act4Answers[it.id] === it.answer) ok++; });
          if (ok === l2.act4.items.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
          ctx.recordResult({
            activityKey: 'u14_lesson_2_act_4_listen_and_number',
            mode: 'Luyện tập',
            unit: 'Unit 14: My bedroom',
            lesson: 'Lesson 2',
            activityName: 'Act 4: Listen and number',
            score: ok,
            maxScore: l2.act4.items.length,
            details: 'Đúng ' + ok + '/' + l2.act4.items.length
          });
          render(container, ctx, switcherHtml);
        });
      }
      const reset4 = container.querySelector('#u14-l2-act4-reset');
      if (reset4) reset4.addEventListener('click', function () { state.l2Act4Answers = { a: '', b: '', c: '', d: '' }; state.l2Act4Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l2-act5]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.l2Act5Answers[inp.getAttribute('data-l2-act5')] = inp.value; });
      });
      const check5 = container.querySelector('#u14-l2-act5-check');
      if (check5) {
        check5.addEventListener('click', function () {
          state.l2Act5Checked = true;
          let ok = 0;
          l2.act5.forEach(function (it) { if (norm(state.l2Act5Answers[it.id]) === norm(it.answer)) ok++; });
          if (ok === l2.act5.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
          ctx.recordResult({
            activityKey: 'u14_lesson_2_act_5_look_complete_and_read',
            mode: 'Luyện tập',
            unit: 'Unit 14: My bedroom',
            lesson: 'Lesson 2',
            activityName: 'Act 5: Look, complete and read',
            score: ok,
            maxScore: l2.act5.length,
            details: 'Đúng ' + ok + '/' + l2.act5.length
          });
          render(container, ctx, switcherHtml);
        });
      }
      const reset5 = container.querySelector('#u14-l2-act5-reset');
      if (reset5) reset5.addEventListener('click', function () { state.l2Act5Answers = {}; state.l2Act5Checked = false; render(container, ctx, switcherHtml); });
    } else if (state.subtab === 'lesson3') {
      const l3 = App.UNIT14.lesson3;
      container.querySelectorAll('[data-l3-act2]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const parts = btn.getAttribute('data-l3-act2').split(':');
          state.l3Act2Answers[parts[0]] = parts[1];
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      const check2 = container.querySelector('#u14-l3-act2-check');
      if (check2) {
        check2.addEventListener('click', function () {
          state.l3Act2Checked = true;
          let ok = 0;
          l3.act2.items.forEach(function (it) { if (state.l3Act2Answers[it.id] === it.answer) ok++; });
          if (ok === l3.act2.items.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
          ctx.recordResult({
            activityKey: 'u14_lesson_3_act_2_listen_and_circle',
            mode: 'Luyện tập',
            unit: 'Unit 14: My bedroom',
            lesson: 'Lesson 3',
            activityName: 'Act 2: Listen and circle',
            score: ok,
            maxScore: l3.act2.items.length,
            details: 'Đúng ' + ok + '/' + l3.act2.items.length
          });
          render(container, ctx, switcherHtml);
        });
      }
      const reset2 = container.querySelector('#u14-l3-act2-reset');
      if (reset2) reset2.addEventListener('click', function () { state.l3Act2Answers = {}; state.l3Act2Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l3-act4]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.l3Act4Answers[inp.getAttribute('data-l3-act4')] = inp.value; });
      });
      const check4 = container.querySelector('#u14-l3-act4-check');
      if (check4) {
        check4.addEventListener('click', function () {
          state.l3Act4Checked = true;
          let ok = 0;
          l3.act4.blanks.forEach(function (b) { if (norm(state.l3Act4Answers[b.id]) === norm(b.answer)) ok++; });
          if (ok === l3.act4.blanks.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
          ctx.recordResult({
            activityKey: 'u14_lesson_3_act_4_read_and_complete',
            mode: 'Luyện tập',
            unit: 'Unit 14: My bedroom',
            lesson: 'Lesson 3',
            activityName: 'Act 4: Read and complete',
            score: ok,
            maxScore: l3.act4.blanks.length,
            details: 'Đúng ' + ok + '/' + l3.act4.blanks.length
          });
          render(container, ctx, switcherHtml);
        });
      }
      const reset4 = container.querySelector('#u14-l3-act4-reset');
      if (reset4) reset4.addEventListener('click', function () { state.l3Act4Answers = {}; state.l3Act4Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l3-w]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.l3Act5Text[inp.getAttribute('data-l3-w')] = inp.value; });
      });
    } else if (state.subtab === 'sbt') {
      const sbt = App.UNIT14.sbt;
      container.querySelectorAll('[data-sbt-a1]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtA1Answers[inp.getAttribute('data-sbt-a1')] = inp.value; });
      });
      container.querySelectorAll('[data-sbt-a2]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          state.sbtA2Inputs[inp.getAttribute('data-sbt-a2')] = inp.value;
          const cw = container.querySelector('.cw-wrap');
          if (cw) {
            const tmp = document.createElement('div');
            tmp.innerHTML = renderSbtCrossword(sbt.partA.a2);
            const newGrid = tmp.querySelector('.cw-grid');
            const oldGrid = cw.querySelector('.cw-grid');
            if (newGrid && oldGrid) oldGrid.innerHTML = newGrid.innerHTML;
          }
        });
      });
      container.querySelectorAll('[data-sbt-a3]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtA3Answers[inp.getAttribute('data-sbt-a3')] = inp.value; });
      });
      container.querySelectorAll('[data-sbt-b1]').forEach(function (sel) {
        sel.addEventListener('change', function () { state.sbtB1Answers[sel.getAttribute('data-sbt-b1')] = sel.value; });
      });
      container.querySelectorAll('[data-sbt-b2]').forEach(function (sel) {
        sel.addEventListener('change', function () { state.sbtB2Answers[sel.getAttribute('data-sbt-b2')] = sel.value; });
      });
      container.querySelectorAll('[data-sbt-b3-add]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-sbt-b3-add');
          const chunk = btn.getAttribute('data-chunk');
          state.sbtB3Built[id] = (state.sbtB3Built[id] || []).concat([chunk]);
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      container.querySelectorAll('[data-sbt-b3-clear]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.sbtB3Built[btn.getAttribute('data-sbt-b3-clear')] = [];
          render(container, ctx, switcherHtml);
        });
      });
      container.querySelectorAll('[data-sbt-d1]').forEach(function (inp) {
        inp.addEventListener('focus', function () { state.sbtD1ActiveBlank = Number(inp.getAttribute('data-sbt-d1')); });
        inp.addEventListener('input', function () { state.sbtD1Answers[inp.getAttribute('data-sbt-d1')] = inp.value; });
      });
      container.querySelectorAll('[data-sbt-d1-word]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const w = btn.getAttribute('data-sbt-d1-word');
          const idx = state.sbtD1ActiveBlank || 1;
          state.sbtD1Answers[idx] = w;
          state.sbtD1ActiveBlank = idx < 5 ? idx + 1 : 1;
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      container.querySelectorAll('[data-sbt-d2]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const parts = btn.getAttribute('data-sbt-d2').split(':');
          state.sbtD2Answers[parts[0]] = parts[1] === 'true';
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      container.querySelectorAll('[data-sbt-e1]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtE1Answers[inp.getAttribute('data-sbt-e1')] = inp.value; });
      });
      container.querySelectorAll('[data-sbt-e2]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtE2Draft[inp.getAttribute('data-sbt-e2')] = inp.value; });
      });

      const checkAll = container.querySelector('#u14-sbt-check-all');
      if (checkAll) {
        checkAll.addEventListener('click', function () {
          state.sbtA1Checked = state.sbtA2Checked = state.sbtA3Checked = true;
          state.sbtB1Checked = state.sbtB2Checked = state.sbtB3Checked = true;
          state.sbtD1Checked = state.sbtD2Checked = state.sbtE1Checked = true;

          let score = 0;
          let total = 0;
          sbt.partA.a1.forEach(function (it) { total++; if (norm(state.sbtA1Answers[it.id]) === it.answer) score++; });
          sbt.partA.a2.clues.forEach(function (c) { total++; if (norm(state.sbtA2Inputs[c.num]) === c.answer) score++; });
          sbt.partA.a3.items.forEach(function (it) { total++; if (norm(state.sbtA3Answers[it.id]) === it.answer) score++; });
          sbt.partB.b1.left.forEach(function (it) { total++; if (state.sbtB1Answers[it.id] === it.answer) score++; });
          sbt.partB.b2.sentences.forEach(function (s) { total++; if (state.sbtB2Answers[s.id] === s.answer) score++; });
          sbt.partB.b3.forEach(function (it) {
            total++;
            const built = state.sbtB3Built[it.id] || [];
            if (normSent(built.join(' ')) === normSent(it.answer)) score++;
          });
          sbt.partD.d1.lines.forEach(function (ln, idx) {
            if (!ln.answer) return;
            total++;
            const blankId = idx === 0 ? 1 : (idx === 2 ? 2 : (idx === 3 ? 3 : (idx === 4 ? 4 : 5)));
            if (norm(state.sbtD1Answers[blankId]) === norm(ln.answer)) score++;
          });
          sbt.partD.d2.items.forEach(function (it) { total++; if (state.sbtD2Answers[it.id] === it.answer) score++; });
          sbt.partE.e1.forEach(function (it) { total++; if (norm(state.sbtE1Answers[it.id]) === it.answer) score++; });

          if (score >= Math.ceil(total * 0.8)) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
          ctx.recordResult({
            activityKey: 'u14_s_ch_b_i_t_p_unit_14_t_ng_h_p_ph_n_a_e_sbt_tr_64_67',
            mode: 'Luyện tập',
            unit: 'Unit 14: My bedroom',
            lesson: 'Sách Bài Tập Unit 14',
            activityName: 'Tổng hợp Phần A–E (SBT Tr. 64–67)',
            score: score,
            maxScore: total,
            details: 'Đúng ' + score + '/' + total + ' câu SBT Unit 14'
          });
          render(container, ctx, switcherHtml);
        });
      }
    }
  }

  function render(container, ctx, switcherHtml) {
    if (!App.UNIT14) {
      container.innerHTML = '<div class="card">Đang tải dữ liệu Unit 14...</div>';
      return;
    }

    const reqSub = ctx && ctx.consumePendingSubtab && ctx.consumePendingSubtab();
    if (reqSub) {
      state.subtab = reqSub === 'flashcards' ? 'vocab' : reqSub;
    }

    const tabs = [
      { id: 'lesson1', label: '📖 Lesson 1 (Tr. 24–25)' },
      { id: 'lesson2', label: '🗣️ Lesson 2 (Tr. 26–27)' },
      { id: 'lesson3', label: '🔤 Lesson 3 (Tr. 28–29)' },
      { id: 'sbt', label: '📒 Sách Bài Tập (Tr. 64–67)' },
      { id: 'vocab', label: '📇 Từ vựng Quizlet' }
    ];

    let html = (switcherHtml || '') +
      '<div class="hero-card" style="padding:18px 22px;margin-bottom:14px;">' +
        '<div class="hero-row">' +
          '<div>' +
            '<span class="badge badge-blue">UNIT 14 • GLOBAL SUCCESS 3</span>' +
            '<h2 style="margin:6px 0 4px;">🛏️ ' + esc(App.UNIT14.unitLabel) + '</h2>' +
            '<p class="muted" style="margin:0;">' + esc(App.UNIT14.vnSubtitle) + '</p>' +
          '</div>' +
          '<button type="button" class="btn btn-ghost" id="u14-vn-toggle">' +
            (state.showVn ? '🇻🇳 Đang hiện nghĩa TV' : '🇬🇧 Chỉ hiện tiếng Anh') +
          '</button>' +
        '</div>' +
        '<div class="subtab-bar" style="margin-top:14px;">' +
          tabs.map(function (t) {
            return '<button type="button" class="subtab-btn' + (state.subtab === t.id ? ' active' : '') + '" data-u14-tab="' + t.id + '">' + t.label + '</button>';
          }).join('') +
        '</div>' +
      '</div>';

    if (state.subtab === 'lesson1') html += renderLesson1(ctx);
    else if (state.subtab === 'lesson2') html += renderLesson2(ctx);
    else if (state.subtab === 'lesson3') html += renderLesson3();
    else if (state.subtab === 'sbt') html += renderSbt();
    else if (state.subtab === 'vocab') html += '<div id="u14-quizlet-mount"></div>';

    container.innerHTML = html;

    if (state.subtab === 'vocab' && App.QuizletVocabView) {
      const mount = container.querySelector('#u14-quizlet-mount');
      if (mount) App.QuizletVocabView.render(mount, ctx, 'unit14');
    }

    wireEvents(container, ctx, switcherHtml);
  }

  App.Unit14LessonView = {
    render: render
  };
})(window);
