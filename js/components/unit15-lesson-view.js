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
    // Lesson 2
    l2Act2Active: null,
    l2Act4Answers: { a: '', b: '', c: '', d: '' },
    l2Act4Checked: false,
    l2Act5Answers: {},
    l2Act5Checked: false,
    l2BoardPicks: {},
    l2BoardChecked: false,
    // Lesson 3
    l3Act2Answers: {},
    l3Act2Checked: false,
    l3Act4Answers: {},
    l3Act4Active: 1,
    l3Act4Checked: false,
    l3Act5Draft: { parents: 'rice and fish', sibling: 'bread and milk', me1: 'chicken', me2: 'juice' },
    // SBT
    sbtA1Answers: { a: '', b: '' },
    sbtA1Checked: false,
    sbtA2Picks: {},
    sbtA2Checked: false,
    sbtA3Answers: { 1: '', 2: '', 3: '', 4: '', 5: '', 6: '' },
    sbtA3Checked: false,
    sbtB1Answers: { '1a': '', '1b': '', '2a': '', '2b': '', '3a': '', '3b': '', '4a': '', '4b': '' },
    sbtB1Checked: false,
    sbtB2Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtB2Checked: false,
    sbtB3Built: { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] },
    sbtB3Checked: false,
    sbtD1Answers: { '1a': '', '1b': '', '2a': '', '2b': '', '3a': '' },
    sbtD1Active: '1a',
    sbtD1Checked: false,
    sbtD2Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtD2Checked: false,
    sbtE3Draft: { ans1: "I'd like some chicken, please.", ans2: "I'd like some juice, please.", ask3: 'bread', ans3: 'Yes, please.' }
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

  function renderAudioBox(src, title) {
    return (
      '<div class="audio-bar">' +
        '<span>🔊 <strong>' + esc(title) + '</strong></span>' +
        '<audio controls preload="none" src="' + encodeURI(src) + '"></audio>' +
      '</div>'
    );
  }

  function saveUnit15Result(ctx, lesson, activityKey, activityName, score, maxScore, details) {
    return ctx.recordResult({
      unit: 'Unit 15: At the dining table',
      lesson: lesson,
      activityKey: activityKey,
      activityName: activityName,
      mode: 'Luyện tập',
      score: score,
      maxScore: maxScore,
      details: details || ''
    });
  }

  function renderLesson1() {
    const l1 = App.UNIT15.lesson1;
    let html = '';

    // Act 1
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">1. Look, listen and repeat</h3><span class="badge badge-blue">Track 42</span></div>' +
      renderAudioBox(l1.act1.audio, 'SGK Track 42 — Lesson 1 Activity 1') +
      '<div class="grid-2">';
    l1.act1.dialogues.forEach(function (d) {
      html += '<div class="dialogue-card">' +
        '<img src="' + d.img + '" alt="Lesson 1 ' + d.label + '" class="sgk-img" loading="lazy">' +
        '<div class="dialogue-lines">';
      d.lines.forEach(function (ln) {
        html += '<div class="dialogue-line">' +
          '<button type="button" class="btn-icon" data-speak="' + esc(ln.en) + '" title="Nghe câu này">🔊</button>' +
          '<div><strong>' + esc(ln.speaker) + ':</strong> ' + esc(ln.en) +
          (state.showVn ? '<div class="vn-sub">' + esc(ln.vn) + '</div>' : '') +
          '</div></div>';
      });
      html += '</div></div>';
    });
    html += '</div></div>';

    // Act 2
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">2. Listen, point and say</h3><span class="badge badge-blue">Track 43</span></div>' +
      renderAudioBox(l1.act2.audio, 'SGK Track 43 — Mẫu câu ' + l1.act2.pattern) +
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
      '<img src="' + l1.act3.img + '" alt="Dining talk" class="sgk-img" style="max-height:240px;object-fit:contain;">' +
      '<div class="talk-prompts"><p class="muted">Chạm vào từng câu mẫu để nghe và đọc theo:</p>';
    l1.act3.prompts.forEach(function (p) {
      html += '<button type="button" class="prompt-pill" data-speak="' + esc(p.en) + '">🔊 ' + esc(p.en) +
        (state.showVn ? ' <span class="vn-inline">(' + esc(p.vn) + ')</span>' : '') + '</button>';
    });
    html += '</div></div></div>';

    // Act 4
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">4. Listen and tick</h3><span class="badge badge-blue">Track 44</span></div>' +
      renderAudioBox(l1.act4.audio, 'SGK Track 44 — Nghe và tích chọn tranh đúng') +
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
      '<button type="button" class="btn btn-primary" id="u15-l1-act4-check">✅ Chấm bài Act 4</button>' +
      '<button type="button" class="btn btn-ghost" id="u15-l1-act4-reset">🔄 Làm lại</button>' +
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
        '<img src="' + item.img + '" alt="Act 5 ' + item.id + '" class="sgk-img" style="max-height:125px;object-fit:contain;margin-bottom:8px;">' +
        '<div class="fill-line"><strong>' + item.id + '.</strong> ' + esc(item.before) +
        '<input type="text" class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-l1-act5="' + item.id + '" value="' + esc(val) + '" placeholder="..."> ' +
        esc(item.after) +
        ' <button type="button" class="btn-icon" data-speak="' + esc(item.full) + '">🔊</button></div>' +
        '<div class="vn-sub">Gợi ý: ' + esc(item.hint) + (state.l1Act5Checked && !ok ? ' → Đáp án: <strong>' + esc(item.answer) + '</strong>' : '') + '</div>' +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u15-l1-act5-check">✅ Chấm bài Act 5</button>' +
      '<button type="button" class="btn btn-ghost" id="u15-l1-act5-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 6 Sing
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">6. Let\'s sing: ' + esc(l1.act6.title) + '</h3><span class="badge badge-blue">Track 45</span></div>' +
      renderAudioBox(l1.act6.audio, 'SGK Track 45 — Bài hát Would you like some ...?') +
      '<div class="talk-layout">' +
      '<img src="' + l1.act6.img + '" alt="Unit 15 song" class="sgk-img" style="max-height:220px;object-fit:contain;">' +
      '<div class="chant-box">';
    l1.act6.stanzas.forEach(function (stanza) {
      html += '<div class="stanza-block">' + stanza.map(esc).join('<br>') + '</div>';
    });
    html += '<button type="button" class="btn btn-secondary" data-speak="' + esc(l1.act6.stanzas.map(function (s) { return s.join(' '); }).join(' ')) + '">🔊 Đọc lời bài hát</button>' +
      '</div></div></div>';

    return html;
  }

  function renderLesson2() {
    const l2 = App.UNIT15.lesson2;
    let html = '';

    // Act 1
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">1. Look, listen and repeat</h3><span class="badge badge-blue">Track 46</span></div>' +
      renderAudioBox(l2.act1.audio, 'SGK Track 46 — Lesson 2 Activity 1') +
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
      '<div class="card-header"><h3 class="card-title">2. Listen, point and say</h3><span class="badge badge-blue">Track 47</span></div>' +
      renderAudioBox(l2.act2.audio, 'SGK Track 47 — Mẫu câu ' + l2.act2.pattern) +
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
      '<img src="' + l2.act3.img + '" alt="Canteen talk" class="sgk-img" style="max-height:240px;object-fit:contain;">' +
      '<div class="talk-prompts">';
    l2.act3.prompts.forEach(function (p) {
      html += '<button type="button" class="prompt-pill" data-speak="' + esc(p.en) + '">🔊 ' + esc(p.en) +
        (state.showVn ? ' <span class="vn-inline">(' + esc(p.vn) + ')</span>' : '') + '</button>';
    });
    html += '</div></div></div>';

    // Act 4
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">4. Listen and number</h3><span class="badge badge-blue">Track 48</span></div>' +
      renderAudioBox(l2.act4.audio, 'SGK Track 48 — Nghe và đánh số 1–4') +
      '<div class="grid-4">';
    l2.act4.items.forEach(function (item) {
      const val = state.l2Act4Answers[item.id] || '';
      const ok = state.l2Act4Checked && val === item.answer;
      const bad = state.l2Act4Checked && val && !ok;
      html += '<div class="exercise-box" style="text-align:center;">' +
        '<img src="' + item.img + '" alt="' + item.id + '" class="sgk-img" style="max-height:125px;object-fit:contain;">' +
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
      '<button type="button" class="btn btn-primary" id="u15-l2-act4-check">✅ Chấm bài Act 4</button>' +
      '<button type="button" class="btn btn-ghost" id="u15-l2-act4-reset">🔄 Làm lại</button>' +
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
        '<img src="' + item.img + '" alt="Act 5 ' + item.id + '" class="sgk-img" style="max-height:120px;object-fit:contain;margin-bottom:8px;">' +
        '<div class="fill-line"><strong>' + item.id + '.</strong> ' + esc(item.before) +
        '<input type="text" class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-l2-act5="' + item.id + '" value="' + esc(val) + '" placeholder="..."> ' +
        esc(item.after) +
        ' <button type="button" class="btn-icon" data-speak="' + esc(item.full) + '">🔊</button></div>' +
        '<div class="vn-sub">Gợi ý: ' + esc(item.hint) + (state.l2Act5Checked && !ok ? ' → Đáp án: <strong>' + esc(item.answer) + '</strong>' : '') + '</div>' +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u15-l2-act5-check">✅ Chấm bài Act 5</button>' +
      '<button type="button" class="btn btn-ghost" id="u15-l2-act5-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 6 Board race
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">6. Let\'s play: Board race (Phân loại Food &amp; Drinks)</h3><span class="badge badge-purple">Trò chơi</span></div>' +
      '<div class="grid-4" style="margin-bottom:10px;">';
    l2.act6.words.forEach(function (w) {
      const picked = state.l2BoardPicks[w.word] || '';
      const ok = state.l2BoardChecked && picked === w.group;
      const bad = state.l2BoardChecked && picked && !ok;
      html += '<div class="exercise-box' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="text-align:center;">' +
        '<div style="font-weight:800;font-size:1.05rem;margin-bottom:6px;">' + esc(w.word) + '</div>' +
        '<div class="choice-row" style="justify-content:center;">' +
        '<button type="button" class="choice-pill' + (picked === 'food' ? ' selected' : '') + '" data-u15-board="' + esc(w.word) + ':food">🍽️ Food</button>' +
        '<button type="button" class="choice-pill' + (picked === 'drinks' ? ' selected' : '') + '" data-u15-board="' + esc(w.word) + ':drinks">🧃 Drinks</button>' +
        '</div></div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u15-l2-board-check">✅ Chấm Board race</button>' +
      '<button type="button" class="btn btn-ghost" id="u15-l2-board-reset">🔄 Làm lại</button>' +
      '</div></div>';

    return html;
  }

  function renderLesson3() {
    const l3 = App.UNIT15.lesson3;
    let html = '';

    // Act 1 Phonics
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">1. Listen and repeat</h3><span class="badge badge-blue">Track 49 • Phonics "ea"</span></div>' +
      renderAudioBox(l3.act1.audio, 'SGK Track 49 — Phát âm ea (bread / meat)') +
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

    // Act 2
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">2. Listen and tick</h3><span class="badge badge-blue">Track 50</span></div>' +
      renderAudioBox(l3.act2.audio, 'SGK Track 50 — Nghe và tích chọn đáp án đúng') +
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
      '<button type="button" class="btn btn-primary" id="u15-l3-act2-check">✅ Chấm bài Act 2</button>' +
      '<button type="button" class="btn btn-ghost" id="u15-l3-act2-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 3 Chant
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">3. Let\'s chant</h3><span class="badge badge-blue">Track 51</span></div>' +
      renderAudioBox(l3.act3.audio, 'SGK Track 51 — Bài vè (Chant)') +
      '<div class="talk-layout">' +
      '<img src="' + l3.act3.img + '" alt="Chant" class="sgk-img" style="max-height:220px;object-fit:contain;">' +
      '<div class="chant-box">';
    l3.act3.stanzas.forEach(function (st) {
      html += '<div class="stanza-block">' + st.map(esc).join('<br>') + '</div>';
    });
    html += '<button type="button" class="btn btn-secondary" data-speak="' + esc(l3.act3.stanzas.map(function (s) { return s.join(' '); }).join(' ')) + '">🔊 Đọc bài vè</button>' +
      '</div></div></div>';

    // Act 4 Read and complete
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">4. Read and complete</h3><span class="badge badge-orange">Đọc hiểu</span></div>' +
      '<div class="choice-row" style="margin-bottom:10px;"><span>Ngân hàng từ:</span>' +
      l3.act4.wordBank.map(function (w) {
        return '<button type="button" class="choice-pill" data-l3-bank="' + esc(w) + '">' + esc(w) + '</button>';
      }).join('') +
      '</div><div class="reading-box">';
    l3.act4.lines.forEach(function (ln) {
      const val = state.l3Act4Answers[ln.id] || '';
      const ok = state.l3Act4Checked && norm(val) === norm(ln.answer);
      const bad = state.l3Act4Checked && val && !ok;
      html += '<div class="fill-line">' + esc(ln.before) +
        '<input type="text" class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:105px;" data-l3-act4="' + ln.id + '" value="' + esc(val) + '" placeholder="(' + ln.id + ')">' +
        esc(ln.after) +
        (state.l3Act4Checked && !ok ? ' <span class="vn-inline">(' + esc(ln.answer) + ')</span>' : '') +
        '</div>';
    });
    html += '</div><div class="action-row">' +
      '<button type="button" class="btn btn-primary" id="u15-l3-act4-check">✅ Chấm bài Act 4</button>' +
      '<button type="button" class="btn btn-ghost" id="u15-l3-act4-reset">🔄 Làm lại</button>' +
      '</div></div>';

    // Act 5 & Act 6
    const d = state.l3Act5Draft;
    const composed = 'My father and my mother would like some ' + d.parents + '. My sister would like ' + d.sibling + '. I would like ' + d.me1 + ' and ' + d.me2 + '.';
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">5. Let\'s write &amp; 6. Project</h3><span class="badge badge-green">Viết &amp; Khảo sát</span></div>' +
      '<div class="grid-2">' +
      '<div class="exercise-box">' +
        '<img src="' + l3.act5.img + '" alt="Family dining" class="sgk-img" style="max-height:170px;object-fit:contain;margin-bottom:8px;">' +
        '<div class="fill-line">My father and my mother would like some <input class="inline-input" data-l3-w="parents" value="' + esc(d.parents) + '">.</div>' +
        '<div class="fill-line">My sister / brother would like <input class="inline-input" data-l3-w="sibling" value="' + esc(d.sibling) + '">.</div>' +
        '<div class="fill-line">I would like <input class="inline-input" data-l3-w="me1" value="' + esc(d.me1) + '"> and <input class="inline-input" data-l3-w="me2" value="' + esc(d.me2) + '">.</div>' +
        '<div class="action-row"><button type="button" class="btn btn-secondary" data-speak="' + esc(composed) + '">🔊 Nghe đoạn văn của em</button></div>' +
      '</div>' +
      '<div class="exercise-box" style="text-align:center;">' +
        '<img src="' + l3.act6.img + '" alt="Survey" class="sgk-img" style="max-height:185px;object-fit:contain;margin-bottom:8px;">' +
        '<p><strong>Project: Food and drinks survey</strong></p>' +
        '<p class="muted">' + esc(l3.act6.prompt) + '</p>' +
      '</div></div></div>';

    return html;
  }

  function renderSbt() {
    const sbt = App.UNIT15.sbt;
    let html = '';

    // Part A1, A2, A3
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">A. Phonics and Vocabulary (SBT Tr. 68)</h3><span class="badge badge-blue">Phần A</span></div>' +
      '<h4>A1. Complete and say (điền "ea")</h4><div class="grid-2">';
    sbt.partA.a1.forEach(function (item) {
      const val = state.sbtA1Answers[item.id] || '';
      const ok = state.sbtA1Checked && norm(val) === item.answer;
      const bad = state.sbtA1Checked && val && !ok;
      html += '<div class="exercise-box fill-line"><strong>' + item.id + '.</strong> ' + item.before +
        '<input class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:68px;" data-sbt-a1="' + item.id + '" value="' + esc(val) + '" placeholder="ea">' +
        item.after + ' <button type="button" class="btn-icon" data-speak="' + item.word + '">🔊</button>' +
        (state.showVn ? ' <span class="vn-inline">(' + item.vn + ')</span>' : '') + '</div>';
    });
    html += '</div><h4 style="margin-top:14px;">A2. Complete the table (Phân loại Food &amp; Drinks)</h4><div class="grid-3">';
    sbt.partA.a2.words.forEach(function (w) {
      const picked = state.sbtA2Picks[w.word] || '';
      const ok = state.sbtA2Checked && picked === w.group;
      const bad = state.sbtA2Checked && picked && !ok;
      html += '<div class="exercise-box' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
        '<strong>' + esc(w.word) + '</strong>' +
        '<div class="choice-row">' +
        '<button type="button" class="choice-pill' + (picked === 'food' ? ' selected' : '') + '" data-sbt-a2="' + esc(w.word) + ':food">Food</button>' +
        '<button type="button" class="choice-pill' + (picked === 'drinks' ? ' selected' : '') + '" data-sbt-a2="' + esc(w.word) + ':drinks">Drinks</button>' +
        '</div></div>';
    });
    html += '</div><h4 style="margin-top:14px;">A3. Look, write and read (Sắp xếp chữ cái thành từ đúng)</h4><div class="grid-3">';
    sbt.partA.a3.forEach(function (item) {
      const val = state.sbtA3Answers[item.id] || '';
      const ok = state.sbtA3Checked && norm(val) === item.answer;
      const bad = state.sbtA3Checked && val && !ok;
      html += '<div class="exercise-box" style="text-align:center;">' +
        '<img src="' + item.img + '" alt="A3 ' + item.id + '" style="max-height:72px;object-fit:contain;margin-bottom:6px;">' +
        '<div style="font-size:0.9rem;"><strong>' + item.id + '.</strong> ' + esc(item.scrambled) + ' →</div>' +
        '<input class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:110px;margin-top:6px;" data-sbt-a3="' + item.id + '" value="' + esc(val) + '" placeholder="...">' +
        (state.sbtA3Checked && !ok ? '<div class="vn-sub">Đáp án: <strong>' + item.answer + '</strong></div>' : '') +
        '</div>';
    });
    html += '</div></div>';

    // Part B1, B2, B3
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">B. Sentence Patterns (SBT Tr. 69)</h3><span class="badge badge-green">Phần B</span></div>' +
      '<h4>B1. Look, complete and read</h4><div class="grid-2">';
    sbt.partB.b1.forEach(function (item) {
      const k1 = item.id + 'a';
      const k2 = item.id + 'b';
      const v1 = state.sbtB1Answers[k1] || '';
      const v2 = state.sbtB1Answers[k2] || '';
      const ok1 = state.sbtB1Checked && norm(v1) === norm(item.ans1);
      const ok2 = state.sbtB1Checked && norm(v2) === norm(item.ans2);
      html += '<div class="exercise-box">' +
        '<img src="' + item.img + '" alt="B1 ' + item.id + '" style="max-height:78px;object-fit:contain;margin-bottom:6px;">' +
        '<div class="fill-line"><strong>' + item.id + '.</strong> ' + esc(item.lineA) +
        '<input class="inline-input' + (state.sbtB1Checked ? (ok1 ? ' is-right' : ' is-wrong') : '') + '" style="width:90px;" data-sbt-b1="' + k1 + '" value="' + esc(v1) + '" placeholder="...">' +
        esc(item.lineA2) + '</div>' +
        '<div class="fill-line">' + esc(item.lineB) +
        '<input class="inline-input' + (state.sbtB1Checked ? (ok2 ? ' is-right' : ' is-wrong') : '') + '" style="width:95px;" data-sbt-b1="' + k2 + '" value="' + esc(v2) + '" placeholder="...">' +
        esc(item.lineB2) + '</div>' +
        (state.sbtB1Checked && (!ok1 || !ok2) ? '<div class="vn-sub">Đáp án: <strong>' + item.ans1 + '; ' + item.ans2 + '</strong></div>' : '') +
        '</div>';
    });
    html += '</div><h4 style="margin-top:14px;">B2. Read and match (chọn a–d)</h4><div class="grid-2"><div>';
    sbt.partB.b2.left.forEach(function (item) {
      const val = state.sbtB2Answers[item.id] || '';
      const ok = state.sbtB2Checked && val === item.answer;
      const bad = state.sbtB2Checked && val && !ok;
      html += '<div class="fill-line">' + esc(item.text) + ' → ' +
        '<select class="inline-select' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" data-sbt-b2="' + item.id + '">' +
        '<option value="">-- Chọn --</option>' +
        ['a', 'b', 'c', 'd'].map(function (k) { return '<option value="' + k + '"' + (val === k ? ' selected' : '') + '>' + k + '</option>'; }).join('') +
        '</select>' + (state.sbtB2Checked && !ok ? ' <span class="vn-inline">(' + item.answer + ')</span>' : '') + '</div>';
    });
    html += '</div><div class="exercise-box">';
    sbt.partB.b2.right.forEach(function (r) { html += '<div style="margin:6px 0;"><strong>' + esc(r.text) + '</strong></div>'; });
    html += '</div></div>';

    html += '<h4 style="margin-top:14px;">B3. Make sentences (nhấn cụm từ theo đúng thứ tự)</h4><div class="grid-2">';
    sbt.partB.b3.forEach(function (item) {
      const chunks = item.scrambled.split(' / ');
      const built = state.sbtB3Built[item.id] || [];
      let joined = built.join(' ');
      if (item.id === 2 || item.id === 4) {
        joined = joined.replace(' please', ', please');
      } else if (item.id === 6) {
        joined = joined.replace('No thanks', 'No, thanks');
      }
      const punct = (item.id === 1 || item.id === 3 || item.id === 5) ? '?' : '.';
      const builtStr = built.length ? (joined + punct) : '';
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
      '<div class="card-header"><h3 class="card-title">C. Speaking — Ask and answer (SBT Tr. 70)</h3><span class="badge badge-purple">Phần C</span></div>' +
      '<div class="grid-2">';
    sbt.partC.forEach(function (item) {
      html += '<div class="exercise-box" style="display:flex;align-items:center;gap:12px;">' +
        '<img src="' + item.img + '" alt="C ' + item.id + '" style="width:96px;height:80px;object-fit:contain;">' +
        '<div><button type="button" class="prompt-pill" data-speak="' + esc(item.q + ' ' + item.a) + '">🔊 ' + esc(item.q) + '<br><strong>' + esc(item.a) + '</strong></button>' +
        (state.showVn ? '<div class="vn-sub">' + esc(item.vn) + '</div>' : '') + '</div></div>';
    });
    html += '</div></div>';

    // Part D Reading
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">D. Reading (SBT Tr. 70)</h3><span class="badge badge-orange">Phần D</span></div>' +
      '<h4>D1. Read and complete</h4>' +
      '<div class="choice-row" style="margin-bottom:10px;"><span>Ngân hàng từ:</span>' +
      sbt.partD.d1.wordBank.map(function (w) {
        return '<button type="button" class="choice-pill" data-sbt-d1-word="' + esc(w) + '">' + esc(w) + '</button>';
      }).join('') +
      '</div><div class="exercise-box">';
    const d1Fields = [
      { before: '1. A: What would you like to ', k1: '1a', mid: '?  B: I\'d ', k2: '1b', after: ' some fish, please.', ans1: 'eat', ans2: 'like' },
      { before: '2. A: ', k1: '2a', mid: ' would you like to drink?  B: I\'d like some ', k2: '2b', after: ', please.', ans1: 'What', ans2: 'juice' },
      { before: '3. A: Would you like some beans?  B: ', k1: '3a', mid: '', k2: null, after: ', please.', ans1: 'Yes', ans2: '' }
    ];
    d1Fields.forEach(function (f) {
      const v1 = state.sbtD1Answers[f.k1] || '';
      const ok1 = state.sbtD1Checked && norm(v1) === norm(f.ans1);
      html += '<div class="fill-line">' + esc(f.before) +
        '<input class="inline-input' + (state.sbtD1Checked ? (ok1 ? ' is-right' : ' is-wrong') : '') + '" style="width:88px;" data-sbt-d1="' + f.k1 + '" value="' + esc(v1) + '" placeholder="...">';
      if (f.k2) {
        const v2 = state.sbtD1Answers[f.k2] || '';
        const ok2 = state.sbtD1Checked && norm(v2) === norm(f.ans2);
        html += esc(f.mid) + '<input class="inline-input' + (state.sbtD1Checked ? (ok2 ? ' is-right' : ' is-wrong') : '') + '" style="width:88px;" data-sbt-d1="' + f.k2 + '" value="' + esc(v2) + '" placeholder="...">';
      }
      html += esc(f.after) + (state.sbtD1Checked ? ' <span class="vn-inline">(' + f.ans1 + (f.k2 ? '; ' + f.ans2 : '') + ')</span>' : '') + '</div>';
    });
    html += '</div><h4 style="margin-top:14px;">D2. Read and complete the sentences</h4>' +
      '<div class="reading-box"><p>' + esc(sbt.partD.d2.passage) + ' <button type="button" class="btn-icon" data-speak="' + esc(sbt.partD.d2.passage) + '">🔊</button></p>' +
      (state.showVn ? '<div class="vn-sub">' + esc(sbt.partD.d2.passageVn) + '</div>' : '') +
      '</div><div style="margin-top:10px;">';
    sbt.partD.d2.items.forEach(function (item) {
      const val = state.sbtD2Answers[item.id] || '';
      const ok = state.sbtD2Checked && norm(val) === norm(item.answer);
      const bad = state.sbtD2Checked && val && !ok;
      html += '<div class="fill-line">' + esc(item.before) +
        '<input class="inline-input' + (ok ? ' is-right' : (bad ? ' is-wrong' : '')) + '" style="width:220px;" data-sbt-d2="' + item.id + '" value="' + esc(val) + '" placeholder="...">' +
        esc(item.after) +
        (state.sbtD2Checked && !ok ? ' <span class="vn-inline">(' + esc(item.answer) + ')</span>' : '') +
        '</div>';
    });
    html += '</div></div>';

    // Part E Writing
    html += '<div class="card">' +
      '<div class="card-header"><h3 class="card-title">E. Writing (SBT Tr. 71)</h3><span class="badge badge-green">Phần E</span></div>' +
      '<div class="talk-layout">' +
      '<img src="' + sbt.partE.menuImg + '" alt="Menu" style="max-height:220px;object-fit:contain;">' +
      '<div><h4>E3. Look at the Menu and write your answers</h4>' +
      '<div class="fill-line">1. Waiter: What would you like to eat? → <input class="inline-input" style="width:240px;" data-sbt-e3="ans1" value="' + esc(state.sbtE3Draft.ans1) + '"></div>' +
      '<div class="fill-line">2. Waiter: What would you like to drink? → <input class="inline-input" style="width:240px;" data-sbt-e3="ans2" value="' + esc(state.sbtE3Draft.ans2) + '"></div>' +
      '<div class="fill-line">3. Waiter: Would you like some <input class="inline-input" style="width:90px;" data-sbt-e3="ask3" value="' + esc(state.sbtE3Draft.ask3) + '">? → <input class="inline-input" style="width:150px;" data-sbt-e3="ans3" value="' + esc(state.sbtE3Draft.ans3) + '"></div>' +
      '</div></div>' +
      '<div class="action-row"><button type="button" class="btn btn-primary" id="u15-sbt-check-all">✅ Chấm toàn bộ SBT Unit 15 &amp; Lưu điểm</button></div>' +
      '</div>';

    return html;
  }

  function wireEvents(container, ctx, switcherHtml) {
    container.querySelectorAll('[data-switch-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const uid = btn.getAttribute('data-switch-unit');
        if (ctx && ctx.setActiveUnitId) ctx.setActiveUnitId(uid, true);
      });
    });

    container.querySelectorAll('[data-u15-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) App.QuizletVocabView.stopTimers();
        state.subtab = btn.getAttribute('data-u15-tab');
        render(container, ctx, switcherHtml);
      });
    });

    const vnToggle = container.querySelector('#u15-vn-toggle');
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
      const l1 = App.UNIT15.lesson1;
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
          const p = btn.getAttribute('data-l1-act4').split(':');
          state.l1Act4Answers[p[0]] = p[1];
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      const c4 = container.querySelector('#u15-l1-act4-check');
      if (c4) c4.addEventListener('click', function () {
        state.l1Act4Checked = true;
        let ok = 0;
        l1.act4.items.forEach(function (it) { if (state.l1Act4Answers[it.id] === it.answer) ok++; });
        if (ok === l1.act4.items.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Lesson 1', 'u15_l1_act4', 'Act 4: Listen and tick', ok, l1.act4.items.length, 'Đúng ' + ok + '/' + l1.act4.items.length);
        render(container, ctx, switcherHtml);
      });
      const r4 = container.querySelector('#u15-l1-act4-reset');
      if (r4) r4.addEventListener('click', function () { state.l1Act4Answers = {}; state.l1Act4Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l1-act5]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.l1Act5Answers[inp.getAttribute('data-l1-act5')] = inp.value; });
      });
      const c5 = container.querySelector('#u15-l1-act5-check');
      if (c5) c5.addEventListener('click', function () {
        state.l1Act5Checked = true;
        let ok = 0;
        l1.act5.forEach(function (it) { if (norm(state.l1Act5Answers[it.id]) === norm(it.answer)) ok++; });
        if (ok === l1.act5.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Lesson 1', 'u15_l1_act5', 'Act 5: Look, complete and read', ok, l1.act5.length, 'Đúng ' + ok + '/' + l1.act5.length);
        render(container, ctx, switcherHtml);
      });
      const r5 = container.querySelector('#u15-l1-act5-reset');
      if (r5) r5.addEventListener('click', function () { state.l1Act5Answers = {}; state.l1Act5Checked = false; render(container, ctx, switcherHtml); });
    } else if (state.subtab === 'lesson2') {
      const l2 = App.UNIT15.lesson2;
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
      const c4 = container.querySelector('#u15-l2-act4-check');
      if (c4) c4.addEventListener('click', function () {
        state.l2Act4Checked = true;
        let ok = 0;
        l2.act4.items.forEach(function (it) { if (state.l2Act4Answers[it.id] === it.answer) ok++; });
        if (ok === l2.act4.items.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Lesson 2', 'u15_l2_act4', 'Act 4: Listen and number', ok, l2.act4.items.length, 'Đúng ' + ok + '/' + l2.act4.items.length);
        render(container, ctx, switcherHtml);
      });
      const r4 = container.querySelector('#u15-l2-act4-reset');
      if (r4) r4.addEventListener('click', function () { state.l2Act4Answers = { a: '', b: '', c: '', d: '' }; state.l2Act4Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l2-act5]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.l2Act5Answers[inp.getAttribute('data-l2-act5')] = inp.value; });
      });
      const c5 = container.querySelector('#u15-l2-act5-check');
      if (c5) c5.addEventListener('click', function () {
        state.l2Act5Checked = true;
        let ok = 0;
        l2.act5.forEach(function (it) { if (norm(state.l2Act5Answers[it.id]) === norm(it.answer)) ok++; });
        if (ok === l2.act5.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Lesson 2', 'u15_l2_act5', 'Act 5: Look, complete and read', ok, l2.act5.length, 'Đúng ' + ok + '/' + l2.act5.length);
        render(container, ctx, switcherHtml);
      });
      const r5 = container.querySelector('#u15-l2-act5-reset');
      if (r5) r5.addEventListener('click', function () { state.l2Act5Answers = {}; state.l2Act5Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-u15-board]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const p = btn.getAttribute('data-u15-board').split(':');
          state.l2BoardPicks[p[0]] = p[1];
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      const cb = container.querySelector('#u15-l2-board-check');
      if (cb) cb.addEventListener('click', function () {
        state.l2BoardChecked = true;
        let ok = 0;
        l2.act6.words.forEach(function (w) { if (state.l2BoardPicks[w.word] === w.group) ok++; });
        if (ok === l2.act6.words.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Lesson 2', 'u15_l2_board', 'Act 6: Board race', ok, l2.act6.words.length, 'Đúng ' + ok + '/' + l2.act6.words.length);
        render(container, ctx, switcherHtml);
      });
      const rb = container.querySelector('#u15-l2-board-reset');
      if (rb) rb.addEventListener('click', function () { state.l2BoardPicks = {}; state.l2BoardChecked = false; render(container, ctx, switcherHtml); });
    } else if (state.subtab === 'lesson3') {
      const l3 = App.UNIT15.lesson3;
      container.querySelectorAll('[data-l3-act2]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const p = btn.getAttribute('data-l3-act2').split(':');
          state.l3Act2Answers[p[0]] = p[1];
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      const c2 = container.querySelector('#u15-l3-act2-check');
      if (c2) c2.addEventListener('click', function () {
        state.l3Act2Checked = true;
        let ok = 0;
        l3.act2.items.forEach(function (it) { if (state.l3Act2Answers[it.id] === it.answer) ok++; });
        if (ok === l3.act2.items.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Lesson 3', 'u15_l3_act2', 'Act 2: Listen and tick', ok, l3.act2.items.length, 'Đúng ' + ok + '/' + l3.act2.items.length);
        render(container, ctx, switcherHtml);
      });
      const r2 = container.querySelector('#u15-l3-act2-reset');
      if (r2) r2.addEventListener('click', function () { state.l3Act2Answers = {}; state.l3Act2Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l3-act4]').forEach(function (inp) {
        inp.addEventListener('focus', function () { state.l3Act4Active = Number(inp.getAttribute('data-l3-act4')); });
        inp.addEventListener('input', function () { state.l3Act4Answers[inp.getAttribute('data-l3-act4')] = inp.value; });
      });
      container.querySelectorAll('[data-l3-bank]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = state.l3Act4Active || 1;
          state.l3Act4Answers[idx] = btn.getAttribute('data-l3-bank');
          state.l3Act4Active = idx < 5 ? idx + 1 : 1;
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      const c4 = container.querySelector('#u15-l3-act4-check');
      if (c4) c4.addEventListener('click', function () {
        state.l3Act4Checked = true;
        let ok = 0;
        l3.act4.lines.forEach(function (ln) { if (norm(state.l3Act4Answers[ln.id]) === norm(ln.answer)) ok++; });
        if (ok === l3.act4.lines.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Lesson 3', 'u15_l3_act4', 'Act 4: Read and complete', ok, l3.act4.lines.length, 'Đúng ' + ok + '/' + l3.act4.lines.length);
        render(container, ctx, switcherHtml);
      });
      const r4 = container.querySelector('#u15-l3-act4-reset');
      if (r4) r4.addEventListener('click', function () { state.l3Act4Answers = {}; state.l3Act4Checked = false; render(container, ctx, switcherHtml); });

      container.querySelectorAll('[data-l3-w]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.l3Act5Draft[inp.getAttribute('data-l3-w')] = inp.value; });
      });
    } else if (state.subtab === 'sbt') {
      const sbt = App.UNIT15.sbt;
      container.querySelectorAll('[data-sbt-a1]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtA1Answers[inp.getAttribute('data-sbt-a1')] = inp.value; });
      });
      container.querySelectorAll('[data-sbt-a2]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const p = btn.getAttribute('data-sbt-a2').split(':');
          state.sbtA2Picks[p[0]] = p[1];
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      container.querySelectorAll('[data-sbt-a3]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtA3Answers[inp.getAttribute('data-sbt-a3')] = inp.value; });
      });
      container.querySelectorAll('[data-sbt-b1]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtB1Answers[inp.getAttribute('data-sbt-b1')] = inp.value; });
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
        inp.addEventListener('focus', function () { state.sbtD1Active = inp.getAttribute('data-sbt-d1'); });
        inp.addEventListener('input', function () { state.sbtD1Answers[inp.getAttribute('data-sbt-d1')] = inp.value; });
      });
      const d1Order = ['1a', '1b', '2a', '2b', '3a'];
      container.querySelectorAll('[data-sbt-d1-word]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const k = state.sbtD1Active || '1a';
          state.sbtD1Answers[k] = btn.getAttribute('data-sbt-d1-word');
          const idx = d1Order.indexOf(k);
          state.sbtD1Active = d1Order[(idx + 1) % d1Order.length];
          App.Audio.playClick();
          render(container, ctx, switcherHtml);
        });
      });
      container.querySelectorAll('[data-sbt-d2]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtD2Answers[inp.getAttribute('data-sbt-d2')] = inp.value; });
      });
      container.querySelectorAll('[data-sbt-e3]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbtE3Draft[inp.getAttribute('data-sbt-e3')] = inp.value; });
      });

      const checkAll = container.querySelector('#u15-sbt-check-all');
      if (checkAll) checkAll.addEventListener('click', function () {
        state.sbtA1Checked = state.sbtA2Checked = state.sbtA3Checked = true;
        state.sbtB1Checked = state.sbtB2Checked = state.sbtB3Checked = true;
        state.sbtD1Checked = state.sbtD2Checked = true;

        let score = 0;
        let total = 0;
        sbt.partA.a1.forEach(function (it) { total++; if (norm(state.sbtA1Answers[it.id]) === it.answer) score++; });
        sbt.partA.a2.words.forEach(function (w) { total++; if (state.sbtA2Picks[w.word] === w.group) score++; });
        sbt.partA.a3.forEach(function (it) { total++; if (norm(state.sbtA3Answers[it.id]) === it.answer) score++; });
        sbt.partB.b1.forEach(function (it) {
          total += 2;
          if (norm(state.sbtB1Answers[it.id + 'a']) === norm(it.ans1)) score++;
          if (norm(state.sbtB1Answers[it.id + 'b']) === norm(it.ans2)) score++;
        });
        sbt.partB.b2.left.forEach(function (it) { total++; if (state.sbtB2Answers[it.id] === it.answer) score++; });
        sbt.partB.b3.forEach(function (it) {
          total++;
          let j = (state.sbtB3Built[it.id] || []).join(' ');
          if (it.id === 2 || it.id === 4) j = j.replace(' please', ', please');
          if (it.id === 6) j = j.replace('No thanks', 'No, thanks');
          if (normSent(j) === normSent(it.answer)) score++;
        });
        sbt.partD.d1.items.forEach(function (it) {
          total++;
          if (norm(state.sbtD1Answers[it.id + 'a']) === norm(it.ans1)) score++;
          if (it.ans2) {
            total++;
            if (norm(state.sbtD1Answers[it.id + 'b']) === norm(it.ans2)) score++;
          }
        });
        sbt.partD.d2.items.forEach(function (it) { total++; if (norm(state.sbtD2Answers[it.id]) === norm(it.answer)) score++; });

        if (score >= Math.ceil(total * 0.8)) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
        saveUnit15Result(ctx, 'Sách Bài Tập Unit 15', 'u15_sbt_all', 'Tổng hợp Phần A–D (SBT Tr. 68–71)', score, total, 'Đúng ' + score + '/' + total + ' câu SBT Unit 15');
        render(container, ctx, switcherHtml);
      });
    }
  }

  function render(container, ctx, switcherHtml) {
    if (!App.UNIT15) {
      container.innerHTML = '<div class="card">Đang tải dữ liệu Unit 15...</div>';
      return;
    }

    const reqSub = ctx && ctx.consumePendingSubtab && ctx.consumePendingSubtab();
    if (reqSub) {
      state.subtab = reqSub === 'flashcards' ? 'vocab' : reqSub;
    }

    const tabs = [
      { id: 'lesson1', label: '📖 Lesson 1 (Tr. 30–31)' },
      { id: 'lesson2', label: '🗣️ Lesson 2 (Tr. 32–33)' },
      { id: 'lesson3', label: '🔤 Lesson 3 (Tr. 34–35)' },
      { id: 'sbt', label: '📒 Sách Bài Tập (Tr. 68–71)' },
      { id: 'vocab', label: '📇 Từ vựng Quizlet' }
    ];

    let html = (switcherHtml || '') +
      '<div class="hero-card" style="padding:18px 22px;margin-bottom:14px;">' +
        '<div class="hero-row">' +
          '<div>' +
            '<span class="badge badge-blue">UNIT 15 • GLOBAL SUCCESS 3</span>' +
            '<h2 style="margin:6px 0 4px;">🍽️ ' + esc(App.UNIT15.unitLabel) + '</h2>' +
            '<p class="muted" style="margin:0;">' + esc(App.UNIT15.vnSubtitle) + '</p>' +
          '</div>' +
          '<button type="button" class="btn btn-ghost" id="u15-vn-toggle">' +
            (state.showVn ? '🇻🇳 Đang hiện nghĩa TV' : '🇬🇧 Chỉ hiện tiếng Anh') +
          '</button>' +
        '</div>' +
        '<div class="subtab-bar" style="margin-top:14px;">' +
          tabs.map(function (t) {
            return '<button type="button" class="subtab-btn' + (state.subtab === t.id ? ' active' : '') + '" data-u15-tab="' + t.id + '">' + t.label + '</button>';
          }).join('') +
        '</div>' +
      '</div>';

    if (state.subtab === 'lesson1') html += renderLesson1();
    else if (state.subtab === 'lesson2') html += renderLesson2();
    else if (state.subtab === 'lesson3') html += renderLesson3();
    else if (state.subtab === 'sbt') html += renderSbt();
    else if (state.subtab === 'vocab') html += '<div id="u15-quizlet-mount"></div>';

    container.innerHTML = html;

    if (state.subtab === 'vocab' && App.QuizletVocabView) {
      const mount = container.querySelector('#u15-quizlet-mount');
      if (mount) App.QuizletVocabView.render(mount, ctx, 'unit15');
    }

    wireEvents(container, ctx, switcherHtml);
  }

  App.Unit15LessonView = {
    render: render
  };
})(window);
