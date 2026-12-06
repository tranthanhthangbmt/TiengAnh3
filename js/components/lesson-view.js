(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const state = {
    subtab: 'lesson1',
    showVn: true,
    flashFilter: 'all',
    flashFlipped: {},
    // Lesson 1 states
    l1Act2Active: null,
    l1TalkVisited: {},
    l1TalkCurrent: null,
    l1Act4Answers: {},
    l1Act4Checked: false,
    l1Act5Answers: { l1_c1: '', l1_c2: '', l1_c3: '', l1_c4: '' },
    l1Act5ActiveBlank: 'l1_c1',
    l1Act5Checked: false,
    // Lesson 2 states
    l2Act2Active: null,
    l2TalkVisited: {},
    l2TalkCurrent: null,
    l2Act4Answers: { a: null, b: null, c: null, d: null },
    l2Act4Checked: false,
    l2Act5Answers: { b2: '', b3a: '', b3b: '', b4a: '', b4b: '', b4c: '' },
    l2Act5ActiveBlank: 'b2',
    l2Act5Checked: false,
    boardRace: { running: false, idx: 0, score: 0, finished: false, lastFeedback: null, startTime: 0 },
    // Lesson 3 states
    l3Act2Answers: {},
    l3Act2Checked: false,
    l3Act4Answers: { r1: '', r2: '', r3: '', r4: '' },
    l3Act4ActiveBlank: 'r1',
    l3Act4Checked: false,
    l3Write: { myName: '', myAge: '', relType: 'sister', relName: '', relPronoun: 'She', relAge: '' },
    l3Project: { fatherAge: '38', motherAge: '36', siblingType: 'sister', siblingAge: '12', myAge: '8' }
  };

  function getUnit() {
    return App.UNIT11;
  }

  function render(container, ctx) {
    const unit = getUnit();
    const lessons = unit.lessons;

    let html = '';
    html += '<div class="card" style="background:linear-gradient(135deg,#0284c7,#38bdf8);color:#fff;border:none;">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">';
    html += '    <div>';
    html += '      <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">📖 Bám sát SGK Global Success</span>';
    html += '      <h2 style="margin:6px 0 2px;font-size:26px;font-weight:900;">' + unit.unitLabel + '</h2>';
    html += '      <div style="opacity:0.95;font-weight:700;">' + unit.vnSubtitle + '</div>';
    html += '    </div>';
    html += '    <div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += '      <button class="btn btn-white btn-sm" id="toggle-vn-btn">' + (state.showVn ? '🇻🇳 Đang hiện tiếng Việt' : '🇬🇧 Đang ẩn tiếng Việt') + '</button>';
    html += '      <button class="btn btn-orange btn-sm" id="go-practice-btn">🎮 Luyện tập nâng cao</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="subtabs">';
    lessons.forEach(function (ls, i) {
      const icons = ['📘', '📗', '📙'];
      html += '<button class="subtab ' + (state.subtab === ls.id ? 'active' : '') + '" data-subtab="' + ls.id + '">' + icons[i] + ' ' + ls.title + ' (' + ls.pages + ')</button>';
    });
    html += '<button class="subtab ' + (state.subtab === 'flashcards' ? 'active' : '') + '" data-subtab="flashcards">🗂️ Thẻ từ vựng & Số 11–20</button>';
    html += '</div>';

    html += '<div id="lesson-body"></div>';
    container.innerHTML = html;

    container.querySelector('#toggle-vn-btn').addEventListener('click', function () {
      App.Audio.playClick();
      state.showVn = !state.showVn;
      render(container, ctx);
    });

    container.querySelector('#go-practice-btn').addEventListener('click', function () {
      App.Audio.playClick();
      ctx.navigate('practice');
    });

    container.querySelectorAll('[data-subtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        App.Audio.stopSpeaking();
        state.subtab = btn.getAttribute('data-subtab');
        render(container, ctx);
      });
    });

    const body = container.querySelector('#lesson-body');
    if (state.subtab === 'lesson1') renderLesson1(body, ctx);
    else if (state.subtab === 'lesson2') renderLesson2(body, ctx);
    else if (state.subtab === 'lesson3') renderLesson3(body, ctx);
    else renderFlashcards(body, ctx);
  }

  function renderGrammarTip(lesson) {
    let html = '<div class="grammar-box">';
    html += '  <h3>💡 ' + lesson.grammarTip.title + '</h3>';
    html += '  <ul>';
    lesson.grammarTip.points.forEach(function (pt) {
      html += '<li>' + pt + '</li>';
    });
    html += '  </ul>';
    html += '</div>';
    return html;
  }

  function renderDialogueActivity(act, lessonLabel, activityKey, ctx) {
    let html = '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + act.title + '</h3><div class="activity-sub">' + act.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="' + activityKey + '">✅ Đã học xong (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="scenes-grid">';

    act.scenes.forEach(function (sc, sIdx) {
      html += '<div class="scene-box">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
      html += '    <span class="badge badge-blue">Tranh ' + sc.label + '</span>';
      html += '    <button class="speak-btn" data-play-scene="' + sIdx + '">🔊 Nghe cả đoạn ' + sc.label + '</button>';
      html += '  </div>';
      html += '  <img class="scene-img" src="' + sc.img + '" alt="Scene ' + sc.label + '">';
      html += '  <div style="font-size:12px;color:#64748b;margin-bottom:8px;font-weight:700;">' + sc.caption + ' (Chạm từng câu để nghe)</div>';
      sc.lines.forEach(function (ln, lIdx) {
        html += '  <div class="dialogue-line" data-speak-line="' + sIdx + '-' + lIdx + '">';
        html += '    <div>';
        html += '      <div class="dialogue-speaker">' + ln.speaker + '</div>';
        html += '      <div class="dialogue-en">' + ctx.escapeHtml(ln.en) + '</div>';
        if (state.showVn) {
          html += '    <div class="dialogue-vn">' + ctx.escapeHtml(ln.vn) + '</div>';
        }
        html += '    </div>';
        html += '    <span class="speak-btn">🔊</span>';
        html += '  </div>';
      });
      html += '</div>';
    });

    html += '  </div>';
    html += '</section>';
    return html;
  }

  function wireDialogueEvents(root, act, lessonLabel, activityKey, ctx) {
    root.querySelectorAll('[data-speak-line]').forEach(function (el) {
      el.addEventListener('click', function () {
        const parts = el.getAttribute('data-speak-line').split('-');
        const sc = act.scenes[Number(parts[0])];
        const ln = sc.lines[Number(parts[1])];
        root.querySelectorAll('.dialogue-line').forEach(function (d) { d.classList.remove('speaking'); });
        el.classList.add('speaking');
        App.Audio.speak(ln.en, {
          voiceVariant: ln.voiceVariant,
          onEnd: function () { el.classList.remove('speaking'); }
        });
      });
    });

    root.querySelectorAll('[data-play-scene]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sIdx = Number(btn.getAttribute('data-play-scene'));
        const sc = act.scenes[sIdx];
        const seq = sc.lines.map(function (ln) {
          return { text: ln.en, voiceVariant: ln.voiceVariant, pauseMs: 420 };
        });
        App.Audio.speakSequence(seq, function (lineIdx) {
          root.querySelectorAll('.dialogue-line').forEach(function (d) { d.classList.remove('speaking'); });
          if (lineIdx >= 0) {
            const target = root.querySelector('[data-speak-line="' + sIdx + '-' + lineIdx + '"]');
            if (target) target.classList.add('speaking');
          }
        });
      });
    });

    const markBtn = root.querySelector('[data-mark-learn="' + activityKey + '"]');
    if (markBtn) {
      markBtn.addEventListener('click', function () {
        App.Audio.playFanfare();
        ctx.launchConfetti();
        ctx.recordResult({
          lesson: lessonLabel,
          activityKey: activityKey,
          activityName: act.title,
          mode: 'Học',
          score: 1,
          maxScore: 1,
          stars: 3,
          durationSeconds: 30,
          details: 'Đã nghe và luyện đọc mẫu câu ' + act.title
        });
      });
    }
  }

  /* ======================== LESSON 1 ======================== */
  function renderLesson1(body, ctx) {
    const lesson = getUnit().lessons[0];
    const acts = lesson.activities;
    const startTime = Date.now();

    let html = renderGrammarTip(lesson);

    // Act 1 container
    html += '<div id="l1-act1-wrap">' + renderDialogueActivity(acts.act1, 'Lesson 1', 'u11_l1_act1', ctx) + '</div>';

    // Act 2: Listen, point and say
    html += '<section class="activity-card" id="l1-act2-wrap">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="l1-act2-done">✅ Đã luyện nói (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="feedback-box info" style="margin-top:0;margin-bottom:14px;">';
    html += '    <div>Mẫu câu: <strong>' + acts.act2.patternQ + '</strong> → <strong>' + acts.act2.patternA + '</strong> (Chạm vào từng ảnh để nghe từ & câu mẫu!)</div>';
    html += '  </div>';
    html += '  <div class="cards-4grid">';
    acts.act2.cards.forEach(function (c, i) {
      const isAct = state.l1Act2Active === i;
      html += '<div class="vocab-card ' + (isAct ? 'active-card' : '') + '" data-l1-card="' + i + '">';
      html += '  <span class="badge badge-blue" style="margin-bottom:6px;">' + c.label + '</span>';
      html += '  <img src="' + c.img + '" alt="' + c.word + '">';
      html += '  <div class="vocab-word">' + c.word + '</div>';
      html += '  <div class="vocab-ipa">' + c.ipa + '</div>';
      if (state.showVn) html += '  <div class="vocab-vn">' + c.vn + '</div>';
      html += '  <div style="margin-top:8px;"><span class="speak-btn">🔊 Nghe câu</span></div>';
      html += '</div>';
    });
    html += '  </div>';
    if (state.l1Act2Active !== null) {
      const chosen = acts.act2.cards[state.l1Act2Active];
      html += '<div class="talk-bubble-result">';
      html += '  <div><strong>Hỏi:</strong> ' + chosen.q + ' &nbsp;→&nbsp; <strong>Đáp:</strong> <span style="color:#0284c7;font-weight:900;">' + chosen.a + '</span></div>';
      html += '  <button class="speak-btn" id="l1-act2-replay">🔊 Nghe lại</button>';
      html += '</div>';
    }
    html += '</section>';

    // Act 3: Let's talk
    html += '<section class="activity-card" id="l1-act3-wrap">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <span class="badge badge-orange">Đã chạm ' + Object.keys(state.l1TalkVisited).length + '/4 người</span>';
    html += '  </div>';
    html += '  <div class="hotspot-stage">';
    html += '    <img src="' + acts.act3.img + '" alt="Park family scene">';
    acts.act3.hotspots.forEach(function (hs) {
      const sel = state.l1TalkVisited[hs.id] ? 'selected' : '';
      html += '    <button class="hotspot-pin ' + sel + '" style="left:' + hs.x + '%;top:' + hs.y + '%;" data-l1-hs="' + hs.id + '">' + hs.label + '</button>';
    });
    html += '  </div>';
    if (state.l1TalkCurrent) {
      const cur = state.l1TalkCurrent;
      html += '<div class="talk-bubble-result">';
      html += '  <div><div style="font-size:18px;font-weight:900;color:#0369a1;">' + cur.q + ' — ' + cur.a + '</div>';
      if (state.showVn) html += '<div style="font-size:14px;color:#475569;">' + cur.vn + '</div>';
      html += '  </div>';
      html += '  <button class="speak-btn" id="l1-hs-replay">🔊 Nghe lại</button>';
      html += '</div>';
    }
    html += '</section>';

    // Act 4: Listen and tick
    html += '<section class="activity-card" id="l1-act4-wrap">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <span class="badge badge-pink">Chấm bài ngay</span>';
    html += '  </div>';
    acts.act4.questions.forEach(function (q, qIdx) {
      const picked = state.l1Act4Answers[q.id];
      html += '<div style="padding:14px;border:2px solid #e2e8f0;border-radius:16px;margin-bottom:14px;background:#fafcff;">';
      html += '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">';
      html += '    <strong>' + q.prompt + '</strong>';
      html += '    <button class="speak-btn" data-l1-q-audio="' + qIdx + '">🔊 Nghe câu ' + (qIdx + 1) + '</button>';
      html += '  </div>';
      html += '  <div class="option-grid">';
      q.options.forEach(function (opt) {
        let cls = 'option-btn';
        if (state.l1Act4Checked) {
          if (opt.key === q.answer) cls += ' correct';
          else if (picked === opt.key) cls += ' wrong';
        } else if (picked === opt.key) {
          cls += ' selected';
        }
        html += '<button class="' + cls + '" data-l1-q-opt="' + q.id + ':' + opt.key + '">';
        html += '  <span class="badge badge-blue">' + opt.key + '</span>';
        html += '  <img src="' + opt.img + '" alt="' + opt.caption + '">';
        if (state.l1Act4Checked) html += '<span>' + opt.caption + '</span>';
        html += '</button>';
      });
      html += '  </div>';
      if (state.l1Act4Checked) {
        const ok = picked === q.answer;
        html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">';
        html += '  <div>' + (ok ? '✅ Chính xác!' : '❌ Chưa đúng.') + ' (' + q.transcript + ')</div>';
        html += '  <div style="font-weight:600;">' + q.explain + '</div>';
        html += '</div>';
      }
      html += '</div>';
    });
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;">';
    html += '    <button class="btn btn-primary" id="l1-act4-check">✔️ Chấm điểm ngay</button>';
    if (state.l1Act4Checked) html += '<button class="btn btn-outline" id="l1-act4-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // Act 5: Look, complete and read
    html += '<section class="activity-card" id="l1-act5-wrap">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act5.title + '</h3><div class="activity-sub">' + acts.act5.vnTitle + '</div></div>';
    html += '    <span class="badge badge-pink">Chạm ô trống rồi chạm từ</span>';
    html += '  </div>';
    html += '  <div class="word-bank">';
    html += '    <span style="font-weight:800;align-self:center;color:#475569;">Ngân hàng từ:</span>';
    acts.act5.wordBank.forEach(function (w) {
      html += '<button class="word-tile" data-l1-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    acts.act5.items.forEach(function (it) {
      const val = state.l1Act5Answers[it.id] || '';
      let slotCls = 'blank-slot';
      if (val) slotCls += ' filled';
      if (state.l1Act5ActiveBlank === it.id && !state.l1Act5Checked) slotCls += ' active-blank';
      if (state.l1Act5Checked) slotCls += val.toLowerCase() === it.answer.toLowerCase() ? ' correct' : ' wrong';
      html += '<div class="scene-box">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
      html += '    <span class="badge badge-blue">Hình ' + it.num + '</span>';
      if (state.showVn) html += '<span style="font-size:12px;color:#64748b;font-weight:700;">' + it.vnHint + '</span>';
      html += '  </div>';
      html += '  <img src="' + it.img + '" alt="' + it.answer + '" style="height:165px;margin:0 auto 10px;border-radius:12px;">';
      html += '  <div style="font-size:17px;font-weight:800;">' + it.q + '</div>';
      html += '  <div style="font-size:17px;font-weight:800;margin-top:4px;">' + it.prefix + '<span class="' + slotCls + '" data-l1-blank="' + it.id + '">' + (val || '____') + '</span>' + it.suffix + '</div>';
      if (state.l1Act5Checked) {
        const ok = val.toLowerCase() === it.answer.toLowerCase();
        html += '<div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;">';
        html += ok ? '<span class="badge badge-green">✅ Đúng (' + it.answer + ')</span>' : '<span class="badge badge-orange">Đáp án: ' + it.answer + '</span>';
        html += '<button class="speak-btn" data-l1-read-item="' + it.id + '">🔊 Đọc câu</button>';
        html += '</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="l1-act5-check">✔️ Chấm điểm ngay</button>';
    if (state.l1Act5Checked) html += '<button class="btn btn-outline" id="l1-act5-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // Act 6: Let's sing
    html += '<section class="activity-card" id="l1-act6-wrap">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-orange btn-sm" id="l1-sing-play">🎵 Phát bài hát</button>';
    html += '      <button class="btn btn-green btn-sm" id="l1-sing-done">✅ Đã hát xong (+3 ⭐)</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    html += '    <div>';
    let flatIdx = 0;
    acts.act6.stanzas.forEach(function (stanza) {
      html += '<div style="margin-bottom:14px;">';
      stanza.forEach(function (ln) {
        html += '<div class="lyric-line" data-l1-lyric="' + flatIdx + '" data-text="' + ctx.escapeHtml(ln.en) + '">';
        html += '  <div style="font-weight:800;font-size:17px;">🎵 ' + ln.en + '</div>';
        if (state.showVn) html += '<div style="font-size:13px;color:#64748b;">' + ln.vn + '</div>';
        html += '</div>';
        flatIdx++;
      });
      html += '</div>';
    });
    html += '    </div>';
    html += '    <div style="display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;">';
    html += '      <img src="' + acts.act6.imgs[0] + '" alt="Kids singing" style="max-height:220px;border-radius:16px;">';
    html += '      <img src="' + acts.act6.imgs[1] + '" alt="Parents" style="max-height:170px;border-radius:16px;">';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    body.innerHTML = html;

    // Wire events
    wireDialogueEvents(body.querySelector('#l1-act1-wrap'), acts.act1, 'Lesson 1', 'u11_l1_act1', ctx);

    // Act 2 events
    body.querySelectorAll('[data-l1-card]').forEach(function (cardEl) {
      cardEl.addEventListener('click', function () {
        const i = Number(cardEl.getAttribute('data-l1-card'));
        const c = acts.act2.cards[i];
        state.l1Act2Active = i;
        App.Audio.speakSequence([
          { text: c.word, pauseMs: 250 },
          { text: c.q, voiceVariant: 'A', pauseMs: 260 },
          { text: c.a, voiceVariant: 'B' }
        ]);
        renderLesson1(body, ctx);
      });
    });
    const l1Replay = body.querySelector('#l1-act2-replay');
    if (l1Replay && state.l1Act2Active !== null) {
      l1Replay.addEventListener('click', function () {
        const c = acts.act2.cards[state.l1Act2Active];
        App.Audio.speakSequence([{ text: c.q, voiceVariant: 'A', pauseMs: 250 }, { text: c.a, voiceVariant: 'B' }]);
      });
    }
    body.querySelector('#l1-act2-done').addEventListener('click', function () {
      App.Audio.playFanfare();
      ctx.launchConfetti();
      ctx.recordResult({
        lesson: 'Lesson 1',
        activityKey: 'u11_l1_act2',
        activityName: acts.act2.title,
        mode: 'Học',
        score: 1,
        maxScore: 1,
        stars: 3,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: 'Đã luyện phát âm và mẫu câu mother, father, brother, sister'
      });
    });

    // Act 3 events
    body.querySelectorAll('[data-l1-hs]').forEach(function (pin) {
      pin.addEventListener('click', function () {
        const id = pin.getAttribute('data-l1-hs');
        const hs = acts.act3.hotspots.find(function (h) { return h.id === id; });
        if (!hs) return;
        const prevCount = Object.keys(state.l1TalkVisited).length;
        state.l1TalkVisited[id] = true;
        state.l1TalkCurrent = hs;
        App.Audio.speakSequence([{ text: hs.q, voiceVariant: 'A', pauseMs: 300 }, { text: hs.a, voiceVariant: 'B' }]);
        if (prevCount < 4 && Object.keys(state.l1TalkVisited).length === 4) {
          App.Audio.playFanfare();
          ctx.launchConfetti();
          ctx.recordResult({
            lesson: 'Lesson 1',
            activityKey: 'u11_l1_act3',
            activityName: acts.act3.title,
            mode: 'Học',
            score: 4,
            maxScore: 4,
            stars: 3,
            durationSeconds: Math.round((Date.now() - startTime) / 1000),
            details: "Đã luyện nói đủ 4 nhân vật trong tranh công viên (Who's this / that?)"
          });
        }
        renderLesson1(body, ctx);
      });
    });
    const l1HsReplay = body.querySelector('#l1-hs-replay');
    if (l1HsReplay && state.l1TalkCurrent) {
      l1HsReplay.addEventListener('click', function () {
        App.Audio.speakSequence([
          { text: state.l1TalkCurrent.q, voiceVariant: 'A', pauseMs: 300 },
          { text: state.l1TalkCurrent.a, voiceVariant: 'B' }
        ]);
      });
    }

    // Act 4 events
    body.querySelectorAll('[data-l1-q-audio]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const q = acts.act4.questions[Number(btn.getAttribute('data-l1-q-audio'))];
        App.Audio.speakSequence(q.audioLines.map(function (a) { return { text: a.text, voiceVariant: a.voiceVariant, pauseMs: 300 }; }));
      });
    });
    body.querySelectorAll('[data-l1-q-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.l1Act4Checked) return;
        App.Audio.playClick();
        const parts = btn.getAttribute('data-l1-q-opt').split(':');
        state.l1Act4Answers[parts[0]] = parts[1];
        renderLesson1(body, ctx);
      });
    });
    body.querySelector('#l1-act4-check').addEventListener('click', function () {
      let score = 0;
      const details = [];
      acts.act4.questions.forEach(function (q, idx) {
        const picked = state.l1Act4Answers[q.id] || '(chưa chọn)';
        const ok = picked === q.answer;
        if (ok) score++;
        details.push('Câu ' + (idx + 1) + ': ' + (ok ? 'Đúng' : 'Sai (chọn ' + picked + ', đúng ' + q.answer + ')'));
      });
      state.l1Act4Checked = true;
      if (score === acts.act4.questions.length) {
        App.Audio.playFanfare();
        ctx.launchConfetti();
      } else {
        App.Audio.playTryAgain();
      }
      ctx.recordResult({
        lesson: 'Lesson 1',
        activityKey: 'u11_l1_act4',
        activityName: acts.act4.title,
        mode: 'Luyện tập',
        score: score,
        maxScore: acts.act4.questions.length,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: details.join(' | ')
      });
      renderLesson1(body, ctx);
    });
    const l1Act4Retry = body.querySelector('#l1-act4-retry');
    if (l1Act4Retry) {
      l1Act4Retry.addEventListener('click', function () {
        App.Audio.playClick();
        state.l1Act4Answers = {};
        state.l1Act4Checked = false;
        renderLesson1(body, ctx);
      });
    }

    // Act 5 events
    body.querySelectorAll('[data-l1-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.l1Act5Checked) return;
        App.Audio.playClick();
        const id = el.getAttribute('data-l1-blank');
        if (state.l1Act5ActiveBlank === id && state.l1Act5Answers[id]) {
          state.l1Act5Answers[id] = '';
        } else {
          state.l1Act5ActiveBlank = id;
        }
        renderLesson1(body, ctx);
      });
    });
    body.querySelectorAll('[data-l1-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.l1Act5Checked) return;
        const w = btn.getAttribute('data-l1-bank');
        App.Audio.speak(w);
        const ids = ['l1_c1', 'l1_c2', 'l1_c3', 'l1_c4'];
        if (!ids.includes(state.l1Act5ActiveBlank)) state.l1Act5ActiveBlank = ids[0];
        state.l1Act5Answers[state.l1Act5ActiveBlank] = w;
        // Auto-advance to next empty blank
        const nextEmpty = ids.find(function (k) { return !state.l1Act5Answers[k]; });
        if (nextEmpty) state.l1Act5ActiveBlank = nextEmpty;
        renderLesson1(body, ctx);
      });
    });
    body.querySelectorAll('[data-l1-read-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const it = acts.act5.items.find(function (x) { return x.id === btn.getAttribute('data-l1-read-item'); });
        if (!it) return;
        App.Audio.speakSequence([
          { text: it.q.replace('A: ', ''), voiceVariant: 'A', pauseMs: 280 },
          { text: "It's my " + it.answer + '.', voiceVariant: 'B' }
        ]);
      });
    });
    body.querySelector('#l1-act5-check').addEventListener('click', function () {
      let score = 0;
      const details = [];
      acts.act5.items.forEach(function (it) {
        const val = (state.l1Act5Answers[it.id] || '').trim();
        const ok = val.toLowerCase() === it.answer.toLowerCase();
        if (ok) score++;
        details.push('Hình ' + it.num + ': ' + (ok ? 'Đúng (' + it.answer + ')' : 'Sai (điền "' + (val || 'trống') + '", đúng "' + it.answer + '")'));
      });
      state.l1Act5Checked = true;
      if (score === acts.act5.items.length) {
        App.Audio.playFanfare();
        ctx.launchConfetti();
      } else {
        App.Audio.playTryAgain();
      }
      ctx.recordResult({
        lesson: 'Lesson 1',
        activityKey: 'u11_l1_act5',
        activityName: acts.act5.title,
        mode: 'Luyện tập',
        score: score,
        maxScore: acts.act5.items.length,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: details.join(' | ')
      });
      renderLesson1(body, ctx);
    });
    const l1Act5Retry = body.querySelector('#l1-act5-retry');
    if (l1Act5Retry) {
      l1Act5Retry.addEventListener('click', function () {
        App.Audio.playClick();
        state.l1Act5Answers = { l1_c1: '', l1_c2: '', l1_c3: '', l1_c4: '' };
        state.l1Act5ActiveBlank = 'l1_c1';
        state.l1Act5Checked = false;
        renderLesson1(body, ctx);
      });
    }

    // Act 6 events
    body.querySelectorAll('[data-l1-lyric]').forEach(function (el) {
      el.addEventListener('click', function () {
        App.Audio.speak(el.getAttribute('data-text'));
      });
    });
    body.querySelector('#l1-sing-play').addEventListener('click', function () {
      const lines = [];
      acts.act6.stanzas.forEach(function (st) {
        st.forEach(function (ln) { lines.push({ text: ln.en, pauseMs: 260 }); });
      });
      App.Audio.playSuccess();
      App.Audio.speakSequence(lines, function (idx) {
        body.querySelectorAll('[data-l1-lyric]').forEach(function (el) { el.classList.remove('active-line'); });
        if (idx >= 0) {
          const t = body.querySelector('[data-l1-lyric="' + idx + '"]');
          if (t) t.classList.add('active-line');
        }
      });
    });
    body.querySelector('#l1-sing-done').addEventListener('click', function () {
      App.Audio.playFanfare();
      ctx.launchConfetti();
      ctx.recordResult({
        lesson: 'Lesson 1',
        activityKey: 'u11_l1_act6',
        activityName: acts.act6.title,
        mode: 'Học',
        score: 1,
        maxScore: 1,
        stars: 3,
        durationSeconds: 35,
        details: 'Đã hát cùng bài hát My family'
      });
    });
  }

  /* ======================== LESSON 2 ======================== */
  function renderLesson2(body, ctx) {
    const unit = getUnit();
    const lesson = unit.lessons[1];
    const acts = lesson.activities;
    const startTime = Date.now();

    let html = renderGrammarTip(lesson);
    html += '<div id="l2-act1-wrap">' + renderDialogueActivity(acts.act1, 'Lesson 2', 'u11_l2_act1', ctx) + '</div>';

    // Act 2: Listen, point and say + Numbers 11-20 board
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="l2-act2-done">✅ Đã học số 11–20 (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="cards-4grid">';
    acts.act2.cards.forEach(function (c, i) {
      html += '<div class="vocab-card ' + (state.l2Act2Active === i ? 'active-card' : '') + '" data-l2-card="' + i + '">';
      html += '  <span class="badge badge-orange" style="margin-bottom:6px;">' + c.label + ' • ' + c.num + '</span>';
      html += '  <img src="' + c.img + '" alt="' + c.word + '">';
      html += '  <div class="vocab-word">' + c.word + '</div>';
      html += '  <div class="vocab-vn">' + c.a + '</div>';
      html += '  <div style="margin-top:8px;"><span class="speak-btn">🔊 Nghe câu</span></div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '  <div style="margin-top:18px;font-weight:900;color:#0369a1;">🔢 Bảng số đếm đầy đủ từ 11 đến 20 (Chạm vào số để nghe phát âm):</div>';
    html += '  <div class="numbers-board">';
    unit.vocabulary.numbers.forEach(function (n) {
      html += '<div class="num-tile" data-speak-num="' + n.word + '">';
      html += '  <div class="num-digit">' + n.num + '</div>';
      html += '  <div class="num-word">' + n.word + '</div>';
      html += '  <div class="num-ipa">' + n.ipa + '</div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 3: Let's talk
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <span class="badge badge-orange">Đã chạm ' + Object.keys(state.l2TalkVisited).length + '/4 người</span>';
    html += '  </div>';
    html += '  <div class="hotspot-stage">';
    html += '    <img src="' + acts.act3.img + '" alt="Playground scene">';
    acts.act3.hotspots.forEach(function (hs) {
      const sel = state.l2TalkVisited[hs.id] ? 'selected' : '';
      html += '    <button class="hotspot-pin ' + sel + '" style="left:' + hs.x + '%;top:' + hs.y + '%;" data-l2-hs="' + hs.id + '">' + hs.label + '</button>';
    });
    html += '  </div>';
    if (state.l2TalkCurrent) {
      html += '<div class="talk-bubble-result">';
      html += '  <div><div style="font-size:18px;font-weight:900;color:#0369a1;">' + state.l2TalkCurrent.q + ' — ' + state.l2TalkCurrent.a + '</div>';
      if (state.showVn) html += '<div style="font-size:14px;color:#475569;">' + state.l2TalkCurrent.vn + '</div>';
      html += '  </div>';
      html += '  <button class="speak-btn" id="l2-hs-replay">🔊 Nghe lại</button>';
      html += '</div>';
    }
    html += '</section>';

    // Act 4: Listen and number
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="speak-btn" id="l2-act4-playall">🔊 Nghe lần lượt 1 → 4</button>';
    html += '  </div>';
    html += '  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">';
    acts.act4.audioItems.forEach(function (aItem, idx) {
      html += '<button class="btn btn-soft btn-sm" data-l2-num-audio="' + idx + '">🔊 Nghe đoạn số ' + aItem.num + '</button>';
    });
    html += '  </div>';
    html += '  <div class="cards-4grid">';
    acts.act4.pictures.forEach(function (pic) {
      const chosen = state.l2Act4Answers[pic.key];
      let borderCol = '#bae6fd';
      if (state.l2Act4Checked) {
        borderCol = chosen === pic.correctNum ? '#16a34a' : '#dc2626';
      }
      html += '<div class="vocab-card" style="border-color:' + borderCol + ';cursor:default;">';
      html += '  <span class="badge badge-blue" style="margin-bottom:6px;">Tranh ' + pic.key + '</span>';
      html += '  <img src="' + pic.img + '" alt="' + pic.caption + '">';
      html += '  <div style="font-size:13px;color:#475569;font-weight:700;margin-bottom:8px;">Chọn số (1–4):</div>';
      html += '  <div style="display:flex;justify-content:center;gap:6px;">';
      [1, 2, 3, 4].forEach(function (n) {
        const isSel = chosen === n;
        let btnBg = isSel ? '#0284c7' : '#f1f5f9';
        let btnCol = isSel ? '#fff' : '#334155';
        if (state.l2Act4Checked) {
          if (n === pic.correctNum) { btnBg = '#16a34a'; btnCol = '#fff'; }
          else if (isSel && n !== pic.correctNum) { btnBg = '#dc2626'; btnCol = '#fff'; }
        }
        html += '<button class="btn btn-sm" style="min-width:42px;padding:6px 10px;background:' + btnBg + ';color:' + btnCol + ';" data-l2-pick-num="' + pic.key + ':' + n + '">' + n + '</button>';
      });
      html += '  </div>';
      if (state.l2Act4Checked) {
        html += '<div style="margin-top:8px;font-size:12px;font-weight:800;color:' + (chosen === pic.correctNum ? '#15803d' : '#b91c1c') + ';">' + (chosen === pic.correctNum ? '✅ Đúng' : 'Đúng là số ' + pic.correctNum) + '</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    if (state.l2Act4Checked) {
      html += '<div class="feedback-box info">';
      acts.act4.audioItems.forEach(function (a) {
        html += '<div>🎧 ' + a.transcript + ' (→ Tranh <strong>' + a.targetKey + '</strong>)</div>';
      });
      html += '</div>';
    }
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="l2-act4-check">✔️ Chấm điểm ngay</button>';
    if (state.l2Act4Checked) html += '<button class="btn btn-outline" id="l2-act4-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // Act 5: Look, complete and read (birthday cakes)
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act5.title + '</h3><div class="activity-sub">' + acts.act5.vnTitle + '</div></div>';
    html += '    <span class="badge badge-pink">Chạm ô trống rồi chọn từ</span>';
    html += '  </div>';
    html += '  <div class="word-bank">';
    html += '    <span style="font-weight:800;align-self:center;color:#475569;">Ngân hàng từ:</span>';
    acts.act5.wordBank.forEach(function (w) {
      html += '<button class="word-tile" data-l2-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    acts.act5.items.forEach(function (it, idx) {
      html += '<div class="scene-box">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
      html += '    <span class="badge badge-blue">Hình ' + it.num + (idx === 0 ? ' (Ví dụ mẫu)' : '') + '</span>';
      html += '    <button class="speak-btn" data-l2-cake-speak="' + idx + '">🔊 Nghe</button>';
      html += '  </div>';
      html += '  <img class="scene-img" src="' + it.img + '" alt="Birthday cake ' + it.num + '">';
      if (idx === 0) {
        html += '<div style="font-size:17px;font-weight:800;">A: How old is your sister?</div>';
        html += '<div style="font-size:17px;font-weight:800;">B: She\'s <span class="blank-slot correct" style="cursor:default;">eleven</span> years old.</div>';
      } else {
        const renderParts = function (parts) {
          return parts.map(function (p) {
            if (p.text) return ctx.escapeHtml(p.text);
            const val = state.l2Act5Answers[p.blankId] || '';
            let cls = 'blank-slot';
            if (val) cls += ' filled';
            if (state.l2Act5ActiveBlank === p.blankId && !state.l2Act5Checked) cls += ' active-blank';
            if (state.l2Act5Checked) cls += val.toLowerCase() === p.answer.toLowerCase() ? ' correct' : ' wrong';
            return '<span class="' + cls + '" data-l2-blank="' + p.blankId + '">' + (val || '____') + '</span>';
          }).join('');
        };
        html += '<div style="font-size:17px;font-weight:800;line-height:2.1;">' + renderParts(it.qParts) + '</div>';
        html += '<div style="font-size:17px;font-weight:800;line-height:2.1;">' + renderParts(it.aParts) + '</div>';
        if (state.l2Act5Checked) {
          const allBlanks = it.qParts.concat(it.aParts).filter(function (p) { return p.blankId; });
          const answersStr = allBlanks.map(function (b) { return b.answer; }).join(' / ');
          html += '<div style="margin-top:6px;font-size:13px;font-weight:800;color:#0369a1;">Đáp án chuẩn: ' + answersStr + '</div>';
        }
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="l2-act5-check">✔️ Chấm điểm ngay</button>';
    if (state.l2Act5Checked) html += '<button class="btn btn-outline" id="l2-act5-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // Act 6: Let's play Board race
    html += '<section class="activity-card" id="l2-board-race">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <span class="badge badge-orange">Trò chơi phân loại</span>';
    html += '  </div>';
    const br = state.boardRace;
    if (!br.running && !br.finished) {
      html += '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:18px;">';
      html += '  <img src="' + acts.act6.img + '" alt="Board race" style="max-width:300px;border-radius:16px;">';
      html += '  <div style="flex:1;min-width:240px;">';
      html += '    <p style="font-weight:700;">Luật chơi: Bé sẽ lần lượt nhìn và nghe <strong>10 từ vựng</strong> của Unit 11. Hãy bấm thật nhanh vào bảng <strong>Family (Gia đình)</strong> hoặc <strong>Number (Số đếm)</strong>!</p>';
      html += '    <button class="btn btn-orange" id="l2-br-start">🚀 Bắt đầu chơi Board Race</button>';
      html += '  </div>';
      html += '</div>';
    } else if (br.running) {
      const card = acts.act6.cards[br.idx];
      html += '<div style="text-align:center;padding:12px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
      html += '    <span class="badge badge-blue">Từ ' + (br.idx + 1) + ' / ' + acts.act6.cards.length + '</span>';
      html += '    <span class="badge badge-green">Điểm: ' + br.score + '</span>';
      html += '  </div>';
      html += '  <div style="background:#f0f9ff;border:3px solid #38bdf8;border-radius:20px;padding:22px;margin-bottom:16px;">';
      html += '    <div style="font-size:34px;font-weight:900;color:#0c4a6e;">' + card.word + '</div>';
      html += '    <button class="speak-btn" style="margin-top:8px;" id="l2-br-speak">🔊 Nghe lại từ này</button>';
      html += '  </div>';
      html += '  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">';
      html += '    <button class="btn btn-primary" style="min-height:76px;font-size:20px;" data-br-pick="Family">👨‍👩‍👧‍👦 Family<br><span style="font-size:13px;font-weight:700;opacity:0.9;">(Gia đình)</span></button>';
      html += '    <button class="btn btn-orange" style="min-height:76px;font-size:20px;" data-br-pick="Number">🔢 Number<br><span style="font-size:13px;font-weight:700;opacity:0.9;">(Số đếm 11–20)</span></button>';
      html += '  </div>';
      if (br.lastFeedback) {
        html += '<div style="margin-top:10px;font-weight:800;color:' + (br.lastFeedback.ok ? '#15803d' : '#b91c1c') + ';">' + br.lastFeedback.msg + '</div>';
      }
      html += '</div>';
    } else {
      html += '<div class="feedback-box ok" style="text-align:center;">';
      html += '  <div style="font-size:22px;">🏆 Hoàn thành Board Race! Điểm: ' + br.score + ' / ' + acts.act6.cards.length + '</div>';
      html += '  <div>Kết quả đã được tự động lưu vào bảng Kết quả học tập!</div>';
      html += '  <div><button class="btn btn-orange btn-sm" id="l2-br-start">🔄 Chơi lại lần nữa</button></div>';
      html += '</div>';
    }
    html += '</section>';

    body.innerHTML = html;

    wireDialogueEvents(body.querySelector('#l2-act1-wrap'), acts.act1, 'Lesson 2', 'u11_l2_act1', ctx);

    body.querySelectorAll('[data-l2-card]').forEach(function (el) {
      el.addEventListener('click', function () {
        const i = Number(el.getAttribute('data-l2-card'));
        const c = acts.act2.cards[i];
        state.l2Act2Active = i;
        App.Audio.speakSequence([{ text: c.word, pauseMs: 250 }, { text: c.q, voiceVariant: 'A', pauseMs: 250 }, { text: c.a, voiceVariant: 'B' }]);
        renderLesson2(body, ctx);
      });
    });

    body.querySelectorAll('[data-speak-num]').forEach(function (el) {
      el.addEventListener('click', function () {
        App.Audio.speak(el.getAttribute('data-speak-num'));
      });
    });

    body.querySelector('#l2-act2-done').addEventListener('click', function () {
      App.Audio.playFanfare();
      ctx.launchConfetti();
      ctx.recordResult({
        lesson: 'Lesson 2',
        activityKey: 'u11_l2_act2',
        activityName: acts.act2.title,
        mode: 'Học',
        score: 1,
        maxScore: 1,
        stars: 3,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: 'Đã luyện đọc số 11 đến 20 và mẫu câu How old is he / she?'
      });
    });

    // Act 3
    body.querySelectorAll('[data-l2-hs]').forEach(function (pin) {
      pin.addEventListener('click', function () {
        const id = pin.getAttribute('data-l2-hs');
        const hs = acts.act3.hotspots.find(function (h) { return h.id === id; });
        if (!hs) return;
        const prev = Object.keys(state.l2TalkVisited).length;
        state.l2TalkVisited[id] = true;
        state.l2TalkCurrent = hs;
        App.Audio.speakSequence([{ text: hs.q, voiceVariant: 'A', pauseMs: 300 }, { text: hs.a, voiceVariant: 'B' }]);
        if (prev < 4 && Object.keys(state.l2TalkVisited).length === 4) {
          App.Audio.playFanfare();
          ctx.launchConfetti();
          ctx.recordResult({
            lesson: 'Lesson 2',
            activityKey: 'u11_l2_act3',
            activityName: acts.act3.title,
            mode: 'Học',
            score: 4,
            maxScore: 4,
            stars: 3,
            durationSeconds: Math.round((Date.now() - startTime) / 1000),
            details: 'Đã luyện hỏi và đáp tuổi cho 4 người ở sân chơi'
          });
        }
        renderLesson2(body, ctx);
      });
    });
    const l2HsReplay = body.querySelector('#l2-hs-replay');
    if (l2HsReplay && state.l2TalkCurrent) {
      l2HsReplay.addEventListener('click', function () {
        App.Audio.speakSequence([{ text: state.l2TalkCurrent.q, voiceVariant: 'A', pauseMs: 300 }, { text: state.l2TalkCurrent.a, voiceVariant: 'B' }]);
      });
    }

    // Act 4
    body.querySelectorAll('[data-l2-num-audio]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const aItem = acts.act4.audioItems[Number(btn.getAttribute('data-l2-num-audio'))];
        App.Audio.speakSequence(aItem.lines.map(function (l) { return { text: l.text, voiceVariant: l.voiceVariant, pauseMs: 280 }; }));
      });
    });
    body.querySelector('#l2-act4-playall').addEventListener('click', function () {
      const seq = [];
      acts.act4.audioItems.forEach(function (a) {
        seq.push({ text: 'Number ' + a.num, pauseMs: 320 });
        a.lines.forEach(function (l) { seq.push({ text: l.text, voiceVariant: l.voiceVariant, pauseMs: 320 }); });
      });
      App.Audio.speakSequence(seq);
    });
    body.querySelectorAll('[data-l2-pick-num]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.l2Act4Checked) return;
        App.Audio.playClick();
        const parts = btn.getAttribute('data-l2-pick-num').split(':');
        state.l2Act4Answers[parts[0]] = Number(parts[1]);
        renderLesson2(body, ctx);
      });
    });
    body.querySelector('#l2-act4-check').addEventListener('click', function () {
      let score = 0;
      const details = [];
      acts.act4.pictures.forEach(function (p) {
        const picked = state.l2Act4Answers[p.key];
        const ok = picked === p.correctNum;
        if (ok) score++;
        details.push('Tranh ' + p.key + ': ' + (ok ? 'Đúng (' + p.correctNum + ')' : 'Sai (chọn ' + (picked || 'trống') + ', đúng ' + p.correctNum + ')'));
      });
      state.l2Act4Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); }
      else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Lesson 2',
        activityKey: 'u11_l2_act4',
        activityName: acts.act4.title,
        mode: 'Luyện tập',
        score: score,
        maxScore: 4,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: details.join(' | ')
      });
      renderLesson2(body, ctx);
    });
    const l2Act4Retry = body.querySelector('#l2-act4-retry');
    if (l2Act4Retry) {
      l2Act4Retry.addEventListener('click', function () {
        App.Audio.playClick();
        state.l2Act4Answers = { a: null, b: null, c: null, d: null };
        state.l2Act4Checked = false;
        renderLesson2(body, ctx);
      });
    }

    // Act 5
    const blankOrder = ['b2', 'b3a', 'b3b', 'b4a', 'b4b', 'b4c'];
    body.querySelectorAll('[data-l2-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.l2Act5Checked) return;
        App.Audio.playClick();
        const id = el.getAttribute('data-l2-blank');
        if (state.l2Act5ActiveBlank === id && state.l2Act5Answers[id]) {
          state.l2Act5Answers[id] = '';
        } else {
          state.l2Act5ActiveBlank = id;
        }
        renderLesson2(body, ctx);
      });
    });
    body.querySelectorAll('[data-l2-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.l2Act5Checked) return;
        const w = btn.getAttribute('data-l2-bank');
        App.Audio.speak(w);
        if (!blankOrder.includes(state.l2Act5ActiveBlank)) state.l2Act5ActiveBlank = blankOrder[0];
        state.l2Act5Answers[state.l2Act5ActiveBlank] = w;
        const nextEmpty = blankOrder.find(function (k) { return !state.l2Act5Answers[k]; });
        if (nextEmpty) state.l2Act5ActiveBlank = nextEmpty;
        renderLesson2(body, ctx);
      });
    });
    body.querySelectorAll('[data-l2-cake-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const it = acts.act5.items[Number(btn.getAttribute('data-l2-cake-speak'))];
        App.Audio.speak(it.spoken);
      });
    });
    body.querySelector('#l2-act5-check').addEventListener('click', function () {
      const expected = { b2: 'twelve', b3a: 'old', b3b: 'eighteen', b4a: 'How', b4b: 'old', b4c: 'fifteen' };
      let score = 0;
      const details = [];
      blankOrder.forEach(function (k) {
        const val = (state.l2Act5Answers[k] || '').trim();
        const ok = val.toLowerCase() === expected[k].toLowerCase();
        if (ok) score++;
        details.push(k + ': ' + (ok ? 'Đúng (' + expected[k] + ')' : 'Sai ("' + (val || 'trống') + '" ≠ "' + expected[k] + '")'));
      });
      state.l2Act5Checked = true;
      if (score === blankOrder.length) { App.Audio.playFanfare(); ctx.launchConfetti(); }
      else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Lesson 2',
        activityKey: 'u11_l2_act5',
        activityName: acts.act5.title,
        mode: 'Luyện tập',
        score: score,
        maxScore: blankOrder.length,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: details.join(' | ')
      });
      renderLesson2(body, ctx);
    });
    const l2Act5Retry = body.querySelector('#l2-act5-retry');
    if (l2Act5Retry) {
      l2Act5Retry.addEventListener('click', function () {
        App.Audio.playClick();
        state.l2Act5Answers = { b2: '', b3a: '', b3b: '', b4a: '', b4b: '', b4c: '' };
        state.l2Act5ActiveBlank = 'b2';
        state.l2Act5Checked = false;
        renderLesson2(body, ctx);
      });
    }

    // Act 6: Board race
    const startBrBtn = body.querySelector('#l2-br-start');
    if (startBrBtn) {
      startBrBtn.addEventListener('click', function () {
        state.boardRace = { running: true, idx: 0, score: 0, finished: false, lastFeedback: null, startTime: Date.now() };
        App.Audio.speak(acts.act6.cards[0].word);
        renderLesson2(body, ctx);
      });
    }
    const brSpeakBtn = body.querySelector('#l2-br-speak');
    if (brSpeakBtn) {
      brSpeakBtn.addEventListener('click', function () {
        App.Audio.speak(acts.act6.cards[state.boardRace.idx].word);
      });
    }
    body.querySelectorAll('[data-br-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pick = btn.getAttribute('data-br-pick');
        const curCard = acts.act6.cards[state.boardRace.idx];
        const ok = pick === curCard.category;
        if (ok) {
          state.boardRace.score++;
          App.Audio.playSuccess();
          state.boardRace.lastFeedback = { ok: true, msg: '✅ Chính xác! ' + curCard.word + ' (' + curCard.vn + ') thuộc nhóm ' + curCard.category };
        } else {
          App.Audio.playTryAgain();
          state.boardRace.lastFeedback = { ok: false, msg: '❌ ' + curCard.word + ' (' + curCard.vn + ') phải thuộc nhóm ' + curCard.category };
        }
        state.boardRace.idx++;
        if (state.boardRace.idx >= acts.act6.cards.length) {
          state.boardRace.running = false;
          state.boardRace.finished = true;
          App.Audio.playFanfare();
          ctx.launchConfetti();
          ctx.recordResult({
            lesson: 'Lesson 2',
            activityKey: 'u11_l2_act6',
            activityName: acts.act6.title,
            mode: 'Luyện tập',
            score: state.boardRace.score,
            maxScore: acts.act6.cards.length,
            durationSeconds: Math.max(5, Math.round((Date.now() - state.boardRace.startTime) / 1000)),
            details: 'Hoàn thành Board Race phân loại Family / Number: ' + state.boardRace.score + '/' + acts.act6.cards.length
          });
        } else {
          App.Audio.speak(acts.act6.cards[state.boardRace.idx].word);
        }
        renderLesson2(body, ctx);
      });
    });
  }

  /* ======================== LESSON 3 ======================== */
  function renderLesson3(body, ctx) {
    const lesson = getUnit().lessons[2];
    const acts = lesson.activities;
    const startTime = Date.now();

    let html = renderGrammarTip(lesson);

    // Act 1: Listen and repeat (Phonics)
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act1.title + '</h3><div class="activity-sub">' + acts.act1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="l3-act1-done">✅ Đã luyện phát âm (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    acts.act1.phonics.forEach(function (ph, idx) {
      const highlightedWord = ph.word.replace(ph.highlight, '<span style="color:#dc2626;text-decoration:underline;">' + ph.highlight + '</span>');
      html += '<div class="scene-box" style="display:flex;flex-direction:column;gap:8px;">';
      html += '  <div style="display:flex;align-items:center;justify-content:space-between;">';
      html += '    <span style="font-size:28px;font-weight:900;color:#dc2626;">' + ph.sound + ' <span style="font-size:15px;color:#64748b;">' + ph.ipa + '</span></span>';
      html += '    <button class="speak-btn" data-l3-ph="' + idx + '">🔊 Nghe từ & câu</button>';
      html += '  </div>';
      html += '  <div style="font-size:24px;font-weight:900;">' + highlightedWord + '</div>';
      html += '  <div style="font-size:18px;font-weight:800;color:#0369a1;">' + ph.sentence + '</div>';
      if (state.showVn) html += '<div style="font-size:14px;color:#64748b;">' + ph.vn + '</div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 2: Listen and circle
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <span class="badge badge-pink">Chấm điểm ngay</span>';
    html += '  </div>';
    acts.act2.questions.forEach(function (q, qIdx) {
      const picked = state.l3Act2Answers[q.id];
      html += '<div style="padding:14px;border:2px solid #e2e8f0;border-radius:16px;margin-bottom:14px;background:#fafcff;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">';
      html += '    <strong>Câu ' + q.num + ': Nghe và chọn đáp án được đọc</strong>';
      html += '    <button class="speak-btn" data-l3-q-audio="' + qIdx + '">🔊 Nghe câu ' + q.num + '</button>';
      html += '  </div>';
      html += '  <div class="option-grid">';
      q.options.forEach(function (opt) {
        let cls = 'option-btn';
        if (state.l3Act2Checked) {
          if (opt.key === q.answer) cls += ' correct';
          else if (picked === opt.key) cls += ' wrong';
        } else if (picked === opt.key) {
          cls += ' selected';
        }
        html += '<button class="' + cls + '" data-l3-q-opt="' + q.id + ':' + opt.key + '">';
        html += '  <span><strong>' + opt.key + '.</strong> ' + ctx.escapeHtml(opt.text) + '</span>';
        html += '</button>';
      });
      html += '  </div>';
      if (state.l3Act2Checked) {
        const ok = picked === q.answer;
        html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">' + (ok ? '✅ Chính xác! ' : '❌ Chưa đúng. ') + q.explain + '</div>';
      }
      html += '</div>';
    });
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;">';
    html += '    <button class="btn btn-primary" id="l3-act2-check">✔️ Chấm điểm ngay</button>';
    if (state.l3Act2Checked) html += '<button class="btn btn-outline" id="l3-act2-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // Act 3: Let's chant
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-orange btn-sm" id="l3-chant-play">🥁 Đọc vè theo nhịp</button>';
    html += '      <button class="btn btn-green btn-sm" id="l3-chant-done">✅ Đã đọc vè (+3 ⭐)</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    html += '    <div>';
    let cIdx = 0;
    acts.act3.stanzas.forEach(function (st) {
      html += '<div style="margin-bottom:14px;">';
      st.forEach(function (ln) {
        html += '<div class="lyric-line" data-l3-chant="' + cIdx + '" data-text="' + ctx.escapeHtml(ln.en) + '">';
        html += '  <div style="font-weight:800;font-size:17px;">🥁 ' + ln.en + '</div>';
        if (state.showVn) html += '<div style="font-size:13px;color:#64748b;">' + ln.vn + '</div>';
        html += '</div>';
        cIdx++;
      });
      html += '</div>';
    });
    html += '    </div>';
    html += '    <div style="display:flex;align-items:center;justify-content:center;">';
    html += '      <img src="' + acts.act3.img + '" alt="Let us chant" style="max-height:330px;border-radius:18px;">';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    // Act 4: Read and complete
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="speak-btn" id="l3-act4-speak">🔊 Nghe đoạn văn mẫu</button>';
    html += '  </div>';
    html += '  <div class="word-bank">';
    html += '    <span style="font-weight:800;align-self:center;color:#475569;">Ngân hàng từ:</span>';
    acts.act4.wordBank.forEach(function (w) {
      html += '<button class="word-tile" data-l3-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div class="scenes-grid" style="align-items:center;">';
    html += '    <div style="font-size:18px;font-weight:700;line-height:2.2;background:#f8fbff;padding:18px;border-radius:16px;border:2px solid #dbeafe;">';
    acts.act4.segments.forEach(function (seg) {
      if (seg.text) {
        html += ctx.escapeHtml(seg.text);
      } else {
        const val = state.l3Act4Answers[seg.blankId] || '';
        let cls = 'blank-slot';
        if (val) cls += ' filled';
        if (state.l3Act4ActiveBlank === seg.blankId && !state.l3Act4Checked) cls += ' active-blank';
        if (state.l3Act4Checked) cls += val.toLowerCase() === seg.answer.toLowerCase() ? ' correct' : ' wrong';
        html += '<span class="' + cls + '" data-l3-blank="' + seg.blankId + '">' + (val || '____') + '</span>';
      }
    });
    html += '    </div>';
    html += '    <img class="scene-img" src="' + acts.act4.img + '" alt="Siblings photo">';
    html += '  </div>';
    if (state.l3Act4Checked) {
      html += '<div class="feedback-box info">Đáp án chuẩn: (1) <strong>my</strong> • (2) <strong>sister</strong> • (3) <strong>old</strong> • (4) <strong>am</strong></div>';
    }
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="l3-act4-check">✔️ Chấm điểm ngay</button>';
    if (state.l3Act4Checked) html += '<button class="btn btn-outline" id="l3-act4-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // Act 5: Let's write
    const w = state.l3Write;
    const defaultName = w.myName || App.Sync.getStudentName();
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act5.title + '</h3><div class="activity-sub">' + acts.act5.vnTitle + '</div></div>';
    html += '    <button class="btn btn-soft btn-sm" id="l3-write-sample">✨ Điền gợi ý mẫu</button>';
    html += '  </div>';
    html += '  <div style="background:#fffbeb;border:2px dashed #fbbf24;border-radius:18px;padding:18px;display:grid;gap:12px;">';
    html += '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:17px;font-weight:800;">';
    html += '      <span>My name is</span><input class="text-input" style="max-width:160px;" id="lw-name" placeholder="Cherry" value="' + ctx.escapeHtml(w.myName) + '">';
    html += '      <span>. I am</span><input class="text-input" style="max-width:140px;" id="lw-age" placeholder="eight / 8" value="' + ctx.escapeHtml(w.myAge) + '"><span>years old.</span>';
    html += '    </div>';
    html += '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:17px;font-weight:800;">';
    html += '      <span>My</span>';
    html += '      <select class="text-input" style="max-width:140px;" id="lw-rel"><option value="sister" ' + (w.relType === 'sister' ? 'selected' : '') + '>sister</option><option value="brother" ' + (w.relType === 'brother' ? 'selected' : '') + '>brother</option></select>';
    html += '      <span>is</span><input class="text-input" style="max-width:160px;" id="lw-relname" placeholder="Tên anh/chị/em" value="' + ctx.escapeHtml(w.relName) + '"><span>.</span>';
    html += '    </div>';
    html += '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:17px;font-weight:800;">';
    html += '      <span>' + (w.relType === 'brother' ? 'He' : 'She') + ' is</span>';
    html += '      <input class="text-input" style="max-width:150px;" id="lw-relage" placeholder="twelve / 12" value="' + ctx.escapeHtml(w.relAge) + '"><span>years old.</span>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">';
    html += '    <button class="speak-btn" id="l3-write-speak">🔊 Nghe đoạn viết của em</button>';
    html += '    <button class="btn btn-green" id="l3-write-save">✅ Hoàn thành & Lưu bài viết (+3 ⭐)</button>';
    html += '  </div>';
    html += '</section>';

    // Act 6: Project My family photo
    const pr = state.l3Project;
    const projectSpeech = 'Hello! My name is ' + defaultName + '. Look at my family photo. This is my father. He is ' + pr.fatherAge + ' years old. This is my mother. She is ' + pr.motherAge + ' years old. This is my ' + pr.siblingType + '. ' + (pr.siblingType === 'brother' ? 'He' : 'She') + ' is ' + pr.siblingAge + ' years old. And this is me. I am ' + pr.myAge + ' years old. I love my family!';
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <span class="badge badge-pink">Dự án cuối Unit 11</span>';
    html += '  </div>';
    html += '  <div class="scenes-grid" style="align-items:center;">';
    html += '    <img class="scene-img" src="' + acts.act6.img + '" alt="Family photo project">';
    html += '    <div style="display:grid;gap:10px;">';
    html += '      <div style="font-weight:800;color:#0369a1;">Tùy chỉnh tuổi các thành viên để máy đọc bài thuyết trình của bé:</div>';
    html += '      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">';
    html += '        <label style="font-size:13px;font-weight:800;">Tuổi Bố (father)<input class="text-input" id="pr-father" value="' + ctx.escapeHtml(pr.fatherAge) + '"></label>';
    html += '        <label style="font-size:13px;font-weight:800;">Tuổi Mẹ (mother)<input class="text-input" id="pr-mother" value="' + ctx.escapeHtml(pr.motherAge) + '"></label>';
    html += '        <label style="font-size:13px;font-weight:800;">Anh/chị/em<select class="text-input" id="pr-sib"><option value="sister" ' + (pr.siblingType === 'sister' ? 'selected' : '') + '>sister</option><option value="brother" ' + (pr.siblingType === 'brother' ? 'selected' : '') + '>brother</option></select></label>';
    html += '        <label style="font-size:13px;font-weight:800;">Tuổi anh/chị/em<input class="text-input" id="pr-sibage" value="' + ctx.escapeHtml(pr.siblingAge) + '"></label>';
    html += '      </div>';
    html += '      <div style="background:#f0f9ff;padding:12px;border-radius:12px;font-size:15px;font-weight:700;">' + ctx.escapeHtml(projectSpeech) + '</div>';
    html += '      <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '        <button class="btn btn-orange btn-sm" id="l3-pr-speak">🎤 Nghe bài thuyết trình</button>';
    html += '        <button class="btn btn-green btn-sm" id="l3-pr-save">🏆 Hoàn thành Dự án (+3 ⭐)</button>';
    html += '      </div>';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    body.innerHTML = html;

    // Act 1 events
    body.querySelectorAll('[data-l3-ph]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const ph = acts.act1.phonics[Number(btn.getAttribute('data-l3-ph'))];
        App.Audio.speakSequence([{ text: ph.word, pauseMs: 320 }, { text: ph.sentence }]);
      });
    });
    body.querySelector('#l3-act1-done').addEventListener('click', function () {
      App.Audio.playFanfare();
      ctx.launchConfetti();
      ctx.recordResult({
        lesson: 'Lesson 3',
        activityKey: 'u11_l3_act1',
        activityName: acts.act1.title,
        mode: 'Học',
        score: 1,
        maxScore: 1,
        stars: 3,
        durationSeconds: 25,
        details: 'Đã luyện phát âm ngữ âm o (old) và ure (sure)'
      });
    });

    // Act 2 events
    body.querySelectorAll('[data-l3-q-audio]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const q = acts.act2.questions[Number(btn.getAttribute('data-l3-q-audio'))];
        App.Audio.speak(q.audioText);
      });
    });
    body.querySelectorAll('[data-l3-q-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.l3Act2Checked) return;
        App.Audio.playClick();
        const parts = btn.getAttribute('data-l3-q-opt').split(':');
        state.l3Act2Answers[parts[0]] = parts[1];
        renderLesson3(body, ctx);
      });
    });
    body.querySelector('#l3-act2-check').addEventListener('click', function () {
      let score = 0;
      const details = [];
      acts.act2.questions.forEach(function (q) {
        const picked = state.l3Act2Answers[q.id] || '(trống)';
        const ok = picked === q.answer;
        if (ok) score++;
        details.push('Câu ' + q.num + ': ' + (ok ? 'Đúng' : 'Sai (' + picked + ' ≠ ' + q.answer + ')'));
      });
      state.l3Act2Checked = true;
      if (score === acts.act2.questions.length) { App.Audio.playFanfare(); ctx.launchConfetti(); }
      else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Lesson 3',
        activityKey: 'u11_l3_act2',
        activityName: acts.act2.title,
        mode: 'Luyện tập',
        score: score,
        maxScore: acts.act2.questions.length,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: details.join(' | ')
      });
      renderLesson3(body, ctx);
    });
    const l3Act2Retry = body.querySelector('#l3-act2-retry');
    if (l3Act2Retry) {
      l3Act2Retry.addEventListener('click', function () {
        state.l3Act2Answers = {};
        state.l3Act2Checked = false;
        renderLesson3(body, ctx);
      });
    }

    // Act 3 chant
    body.querySelectorAll('[data-l3-chant]').forEach(function (el) {
      el.addEventListener('click', function () {
        App.Audio.playBeatTick(true);
        App.Audio.speak(el.getAttribute('data-text'));
      });
    });
    body.querySelector('#l3-chant-play').addEventListener('click', function () {
      const lines = [];
      acts.act3.stanzas.forEach(function (st) {
        st.forEach(function (ln) { lines.push({ text: ln.en, pauseMs: 220 }); });
      });
      App.Audio.speakSequence(lines, function (idx) {
        body.querySelectorAll('[data-l3-chant]').forEach(function (el) { el.classList.remove('active-line'); });
        if (idx >= 0) {
          App.Audio.playBeatTick(idx % 2 === 0);
          const t = body.querySelector('[data-l3-chant="' + idx + '"]');
          if (t) t.classList.add('active-line');
        }
      });
    });
    body.querySelector('#l3-chant-done').addEventListener('click', function () {
      App.Audio.playFanfare();
      ctx.launchConfetti();
      ctx.recordResult({
        lesson: 'Lesson 3',
        activityKey: 'u11_l3_act3',
        activityName: acts.act3.title,
        mode: 'Học',
        score: 1,
        maxScore: 1,
        stars: 3,
        durationSeconds: 30,
        details: 'Đã luyện đọc vè nhịp điệu Let\'s chant'
      });
    });

    // Act 4 Read and complete
    const l3Blanks = ['r1', 'r2', 'r3', 'r4'];
    body.querySelector('#l3-act4-speak').addEventListener('click', function () {
      App.Audio.speak(acts.act4.fullText);
    });
    body.querySelectorAll('[data-l3-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.l3Act4Checked) return;
        App.Audio.playClick();
        const id = el.getAttribute('data-l3-blank');
        if (state.l3Act4ActiveBlank === id && state.l3Act4Answers[id]) state.l3Act4Answers[id] = '';
        else state.l3Act4ActiveBlank = id;
        renderLesson3(body, ctx);
      });
    });
    body.querySelectorAll('[data-l3-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.l3Act4Checked) return;
        const w = btn.getAttribute('data-l3-bank');
        App.Audio.speak(w);
        if (!l3Blanks.includes(state.l3Act4ActiveBlank)) state.l3Act4ActiveBlank = 'r1';
        state.l3Act4Answers[state.l3Act4ActiveBlank] = w;
        const nextEmpty = l3Blanks.find(function (k) { return !state.l3Act4Answers[k]; });
        if (nextEmpty) state.l3Act4ActiveBlank = nextEmpty;
        renderLesson3(body, ctx);
      });
    });
    body.querySelector('#l3-act4-check').addEventListener('click', function () {
      const expected = { r1: 'my', r2: 'sister', r3: 'old', r4: 'am' };
      let score = 0;
      const details = [];
      l3Blanks.forEach(function (k, idx) {
        const val = (state.l3Act4Answers[k] || '').trim();
        const ok = val.toLowerCase() === expected[k];
        if (ok) score++;
        details.push('(' + (idx + 1) + '): ' + (ok ? 'Đúng (' + expected[k] + ')' : 'Sai ("' + (val || 'trống') + '")'));
      });
      state.l3Act4Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); }
      else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Lesson 3',
        activityKey: 'u11_l3_act4',
        activityName: acts.act4.title,
        mode: 'Luyện tập',
        score: score,
        maxScore: 4,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: details.join(' | ')
      });
      renderLesson3(body, ctx);
    });
    const l3Act4Retry = body.querySelector('#l3-act4-retry');
    if (l3Act4Retry) {
      l3Act4Retry.addEventListener('click', function () {
        state.l3Act4Answers = { r1: '', r2: '', r3: '', r4: '' };
        state.l3Act4ActiveBlank = 'r1';
        state.l3Act4Checked = false;
        renderLesson3(body, ctx);
      });
    }

    // Act 5 Let's write
    function syncWriteInputs() {
      state.l3Write.myName = body.querySelector('#lw-name').value;
      state.l3Write.myAge = body.querySelector('#lw-age').value;
      state.l3Write.relType = body.querySelector('#lw-rel').value;
      state.l3Write.relName = body.querySelector('#lw-relname').value;
      state.l3Write.relAge = body.querySelector('#lw-relage').value;
      state.l3Write.relPronoun = state.l3Write.relType === 'brother' ? 'He' : 'She';
    }
    ['#lw-name', '#lw-age', '#lw-rel', '#lw-relname', '#lw-relage'].forEach(function (sel) {
      const el = body.querySelector(sel);
      el.addEventListener('change', function () {
        syncWriteInputs();
        if (sel === '#lw-rel') renderLesson3(body, ctx);
      });
      el.addEventListener('input', syncWriteInputs);
    });
    body.querySelector('#l3-write-sample').addEventListener('click', function () {
      state.l3Write = Object.assign({}, acts.act5.sample, { myName: App.Sync.getStudentName() });
      renderLesson3(body, ctx);
    });
    function buildWrittenParagraph() {
      syncWriteInputs();
      const s = state.l3Write;
      const nm = (s.myName || App.Sync.getStudentName()).trim();
      const ag = (s.myAge || 'eight').trim();
      const rn = (s.relName || 'Linh').trim();
      const ra = (s.relAge || 'twelve').trim();
      return 'My name is ' + nm + '. I am ' + ag + ' years old. My ' + s.relType + ' is ' + rn + '. ' + s.relPronoun + ' is ' + ra + ' years old.';
    }
    body.querySelector('#l3-write-speak').addEventListener('click', function () {
      App.Audio.speak(buildWrittenParagraph());
    });
    body.querySelector('#l3-write-save').addEventListener('click', function () {
      syncWriteInputs();
      if (!state.l3Write.myName.trim() || !state.l3Write.myAge.trim() || !state.l3Write.relName.trim() || !state.l3Write.relAge.trim()) {
        ctx.showToast('Em hãy điền đủ 4 chỗ trống (hoặc bấm Điền gợi ý mẫu) trước nhé!');
        App.Audio.playTryAgain();
        return;
      }
      const txt = buildWrittenParagraph();
      App.Audio.playFanfare();
      ctx.launchConfetti();
      App.Audio.speak(txt);
      ctx.recordResult({
        lesson: 'Lesson 3',
        activityKey: 'u11_l3_act5',
        activityName: acts.act5.title,
        mode: 'Luyện tập',
        score: 4,
        maxScore: 4,
        stars: 3,
        durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: txt
      });
    });

    // Act 6 Project
    function syncProjectInputs() {
      state.l3Project.fatherAge = body.querySelector('#pr-father').value || '38';
      state.l3Project.motherAge = body.querySelector('#pr-mother').value || '36';
      state.l3Project.siblingType = body.querySelector('#pr-sib').value;
      state.l3Project.siblingAge = body.querySelector('#pr-sibage').value || '12';
    }
    ['#pr-father', '#pr-mother', '#pr-sib', '#pr-sibage'].forEach(function (sel) {
      body.querySelector(sel).addEventListener('change', function () {
        syncProjectInputs();
        renderLesson3(body, ctx);
      });
    });
    body.querySelector('#l3-pr-speak').addEventListener('click', function () {
      syncProjectInputs();
      App.Audio.speak(projectSpeech);
    });
    body.querySelector('#l3-pr-save').addEventListener('click', function () {
      syncProjectInputs();
      App.Audio.playFanfare();
      ctx.launchConfetti();
      App.Audio.speak(projectSpeech);
      ctx.recordResult({
        lesson: 'Lesson 3',
        activityKey: 'u11_l3_act6',
        activityName: acts.act6.title,
        mode: 'Học',
        score: 1,
        maxScore: 1,
        stars: 3,
        durationSeconds: 45,
        details: projectSpeech
      });
    });
  }

  /* ======================== FLASHCARDS ======================== */
  function renderFlashcards(body, ctx) {
    const vocab = getUnit().vocabulary;
    let items = [];
    vocab.family.forEach(function (v) { items.push(Object.assign({ group: 'Gia đình' }, v)); });
    vocab.numbers.forEach(function (n) {
      items.push({ group: 'Số 11–20', word: n.word, ipa: n.ipa, meaning: n.meaning, emoji: String(n.num), example: "He's " + n.word + ' years old.' });
    });
    vocab.extras.forEach(function (v) { items.push(Object.assign({ group: 'Mở rộng' }, v)); });

    if (state.flashFilter !== 'all') {
      items = items.filter(function (it) { return it.group === state.flashFilter; });
    }

    let html = '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">🗂️ Thẻ từ vựng Unit 11</h3><div class="activity-sub">Chạm vào thẻ để nghe phát âm và lật xem nghĩa tiếng Việt</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    ['all', 'Gia đình', 'Số 11–20', 'Mở rộng'].forEach(function (f) {
      const label = f === 'all' ? 'Tất cả (' + (vocab.family.length + vocab.numbers.length + vocab.extras.length) + ')' : f;
      html += '<button class="btn btn-sm ' + (state.flashFilter === f ? 'btn-primary' : 'btn-outline') + '" data-fc-filter="' + f + '">' + label + '</button>';
    });
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="cards-4grid">';
    items.forEach(function (it) {
      const flipped = !!state.flashFlipped[it.word];
      html += '<div class="vocab-card ' + (flipped ? 'active-card' : '') + '" data-fc-word="' + it.word + '">';
      html += '  <span class="badge badge-blue" style="margin-bottom:6px;">' + it.group + '</span>';
      if (it.img) {
        html += '<img src="' + it.img + '" alt="' + it.word + '" style="height:110px;">';
      } else {
        html += '<div style="font-size:44px;font-weight:900;color:#f97316;line-height:90px;">' + it.emoji + '</div>';
      }
      html += '  <div class="vocab-word">' + it.word + '</div>';
      html += '  <div class="vocab-ipa">' + it.ipa + '</div>';
      if (flipped || state.showVn) {
        html += '<div class="vocab-vn">' + it.meaning + '</div>';
        html += '<div style="font-size:12px;color:#0284c7;margin-top:4px;font-weight:700;">' + ctx.escapeHtml(it.example) + '</div>';
      } else {
        html += '<div style="font-size:12px;color:#94a3b8;margin-top:4px;">Chạm để lật nghĩa</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    body.innerHTML = html;

    body.querySelectorAll('[data-fc-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        state.flashFilter = btn.getAttribute('data-fc-filter');
        renderFlashcards(body, ctx);
      });
    });

    body.querySelectorAll('[data-fc-word]').forEach(function (card) {
      card.addEventListener('click', function () {
        const word = card.getAttribute('data-fc-word');
        state.flashFlipped[word] = !state.flashFlipped[word];
        App.Audio.speak(word);
        renderFlashcards(body, ctx);
      });
    });
  }

  App.LessonView = { render: render };
})(window);
