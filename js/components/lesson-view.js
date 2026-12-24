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
    l3Project: { fatherAge: '38', motherAge: '36', siblingType: 'sister', siblingAge: '12', myAge: '8' },
    // Workbook (SBT) states
    sbtA1Answers: { a1_a: '', a1_b: '' },
    sbtA1Checked: false,
    sbtA2Answers: { a2_1: '', a2_2: '', a2_3: '', a2_4: '' },
    sbtA2Checked: false,
    sbtA3Answers: { a3_1: '', a3_2: '', a3_3: '', a3_4: '' },
    sbtA3Active: 'a3_1',
    sbtA3Checked: false,
    sbtB1Answers: { 1: '', 2: '', 3: '', 4: '', 5: '' },
    sbtB1ActiveLeft: 1,
    sbtB1Checked: false,
    sbtB2Answers: {},
    sbtB2Checked: false,
    sbtB3Built: { b3_1: [], b3_2: [], b3_3: [], b3_4: [] },
    sbtB3Checked: false,
    sbtC1Answers: {},
    sbtD1Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtD1ActiveLeft: 1,
    sbtD1Checked: false,
    sbtD2Answers: { d2_1: '', d2_2: '', d2_3: '', d2_4: '' },
    sbtD2Active: 'd2_1',
    sbtD2Checked: false,
    sbtE1Answers: { e1_1: '', e1_2: '', e1_3: '', e1_4: '', e1_5: '', e1_6: '' },
    sbtE1Active: 'e1_1',
    sbtE1Checked: false,
    sbtE2: { myName: '', myAge: '', member: 'mother', memberAge: '' }
  };

  function getUnit() {
    return App.UNIT11;
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + String(r).padStart(2, '0');
  }

  function renderTrackBar(trackId, audioSrc, trackLabel) {
    if (!audioSrc) return '';
    const playing = App.Audio.isTrackPlaying(audioSrc);
    let html = '<div class="feedback-box info" style="margin-top:0;margin-bottom:14px;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">';
    html += '  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">';
    html += '    <button class="btn ' + (playing ? 'btn-orange' : 'btn-primary') + ' btn-sm" data-track-btn="' + trackId + '" data-track-src="' + encodeURI(audioSrc) + '">';
    html += playing ? '⏸️ Dừng Audio' : '🎧 Nghe Audio chuẩn SGK';
    html += '    </button>';
    html += '    <span style="font-size:14px;font-weight:800;">' + trackLabel + '</span>';
    html += '  </div>';
    html += '  <span data-track-time="' + trackId + '" style="font-size:13px;font-weight:800;color:#0369a1;">' + (playing ? 'Đang phát...' : 'Sẵn sàng') + '</span>';
    html += '</div>';
    return html;
  }

  function wireTrackBars(root, fallbackMap) {
    root.querySelectorAll('[data-track-btn]').forEach(function (btn) {
      const tid = btn.getAttribute('data-track-btn');
      const rawSrc = decodeURI(btn.getAttribute('data-track-src'));
      const timeEl = root.querySelector('[data-track-time="' + tid + '"]');

      btn.addEventListener('click', function () {
        App.Audio.playTrack(rawSrc, {
          onStateChange: function (isPlaying) {
            btn.className = 'btn ' + (isPlaying ? 'btn-orange' : 'btn-primary') + ' btn-sm';
            btn.textContent = isPlaying ? '⏸️ Dừng Audio' : '🎧 Nghe Audio chuẩn SGK';
            if (!isPlaying && timeEl) timeEl.textContent = 'Sẵn sàng';
          },
          onProgress: function (cur, dur) {
            if (timeEl) {
              timeEl.textContent = dur ? (formatSec(cur) + ' / ' + formatSec(dur)) : formatSec(cur);
            }
          },
          fallbackSpeak: fallbackMap && fallbackMap[tid] ? fallbackMap[tid] : null
        });
      });
    });
  }

  function renderUnitSwitcherBar(ctx) {
    const activeId = (ctx && ctx.getActiveUnitId && ctx.getActiveUnitId()) || 'unit11';
    let html = '<div class="unit-switcher-bar">';
    html += '  <span style="font-weight:800;color:#0369a1;font-size:14px;">📚 Đang học bài:</span>';
    html += '  <div class="unit-switcher-pills">';
    html += '    <button class="unit-switch-btn ' + (activeId === 'unit11' ? 'active' : '') + '" data-switch-unit="unit11">📖 Unit 11: My family</button>';
    html += '    <button class="unit-switch-btn ' + (activeId === 'unit12' ? 'active' : '') + '" data-switch-unit="unit12">💼 Unit 12: Jobs</button>';
    html += '    <button class="unit-switch-btn ' + (activeId === 'unit13' ? 'active' : '') + '" data-switch-unit="unit13">🏠 Unit 13: My house</button>';
    html += '    <button class="unit-switch-btn ' + (activeId === 'unit14' ? 'active' : '') + '" data-switch-unit="unit14">🛏️ Unit 14: My bedroom</button>';
    html += '    <button class="unit-switch-btn ' + (activeId === 'unit15' ? 'active' : '') + '" data-switch-unit="unit15">🍽️ Unit 15: At the dining table <span class="badge badge-green" style="font-size:11px;padding:1px 6px;">Mới</span></button>';
    html += '  </div>';
    html += '</div>';
    return html;
  }

  function render(container, ctx) {
    const activeId = (ctx && ctx.getActiveUnitId && ctx.getActiveUnitId()) || 'unit11';
    if (activeId === 'unit15' && App.Unit15LessonView) {
      if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
        App.QuizletVocabView.stopTimers();
      }
      App.Unit15LessonView.render(container, ctx, renderUnitSwitcherBar(ctx));
      return;
    }
    if (activeId === 'unit14' && App.Unit14LessonView) {
      if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
        App.QuizletVocabView.stopTimers();
      }
      App.Unit14LessonView.render(container, ctx, renderUnitSwitcherBar(ctx));
      return;
    }
    if (activeId === 'unit12' && App.Unit12LessonView) {
      if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
        App.QuizletVocabView.stopTimers();
      }
      App.Unit12LessonView.render(container, ctx, renderUnitSwitcherBar(ctx));
      return;
    }
    if (activeId === 'unit13' && App.Unit13LessonView) {
      if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
        App.QuizletVocabView.stopTimers();
      }
      App.Unit13LessonView.render(container, ctx, renderUnitSwitcherBar(ctx));
      return;
    }

    const reqSub = ctx && ctx.consumePendingSubtab && ctx.consumePendingSubtab();
    if (reqSub) {
      state.subtab = reqSub;
    }

    const unit = getUnit();
    const lessons = unit.lessons;

    let html = renderUnitSwitcherBar(ctx);
    html += '<div class="card page-hero-banner" style="background:linear-gradient(135deg,#0284c7,#38bdf8);color:#fff;border:none;">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">';
    html += '    <div>';
    html += '      <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">📖 Bám sát SGK &amp; SBT Global Success + Audio gốc</span>';
    html += '      <h2 style="margin:6px 0 2px;font-size:26px;font-weight:900;">' + unit.unitLabel + '</h2>';
    html += '      <div style="opacity:0.95;font-weight:700;">' + unit.vnSubtitle + '</div>';
    html += '    </div>';
    html += '    <div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += '      <button class="btn btn-white btn-sm" id="toggle-vn-btn">' + (state.showVn ? '🇻🇳 Đang hiện tiếng Việt' : '🇬🇧 Đang ẩn tiếng Việt') + '</button>';
    html += '      <button class="btn btn-soft btn-sm" id="go-quizlet-btn">📚 Quizlet Từ vựng</button>';
    html += '      <button class="btn btn-orange btn-sm" id="go-practice-btn">🎮 Luyện tập nâng cao</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="subtabs">';
    lessons.forEach(function (ls, i) {
      const icons = ['📘', '📗', '📙'];
      html += '<button class="subtab ' + (state.subtab === ls.id ? 'active' : '') + '" data-subtab="' + ls.id + '">' + icons[i] + ' ' + ls.title + ' (' + ls.pages + ')</button>';
    });
    html += '<button class="subtab ' + (state.subtab === 'workbook' ? 'active' : '') + '" data-subtab="workbook">📓 Sách Bài Tập (SBT Tr. 52–55)</button>';
    html += '<button class="subtab ' + (state.subtab === 'flashcards' ? 'active' : '') + '" data-subtab="flashcards">📚 Quizlet Từ vựng (18 từ)</button>';
    html += '</div>';

    html += '<div id="lesson-body"></div>';
    container.innerHTML = html;

    container.querySelectorAll('[data-switch-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const uid = btn.getAttribute('data-switch-unit');
        if (ctx.setActiveUnitId) ctx.setActiveUnitId(uid, true);
      });
    });

    container.querySelector('#toggle-vn-btn').addEventListener('click', function () {
      App.Audio.playClick();
      state.showVn = !state.showVn;
      render(container, ctx);
    });

    container.querySelector('#go-quizlet-btn').addEventListener('click', function () {
      App.Audio.playClick();
      App.Audio.stopSpeaking();
      state.subtab = 'flashcards';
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
        if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
          App.QuizletVocabView.stopTimers();
        }
        state.subtab = btn.getAttribute('data-subtab');
        render(container, ctx);
      });
    });

    const body = container.querySelector('#lesson-body');
    if (state.subtab === 'lesson1') renderLesson1(body, ctx);
    else if (state.subtab === 'lesson2') renderLesson2(body, ctx);
    else if (state.subtab === 'lesson3') renderLesson3(body, ctx);
    else if (state.subtab === 'workbook') renderWorkbook(body, ctx);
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
    html += renderTrackBar(activityKey + '_track', act.audioSrc, act.trackLabel);
    html += '  <div class="scenes-grid">';

    act.scenes.forEach(function (sc, sIdx) {
      html += '<div class="scene-box">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
      html += '    <span class="badge badge-blue">Tranh ' + sc.label + '</span>';
      html += '    <button class="speak-btn" data-play-scene="' + sIdx + '">🔊 Đọc từng câu ' + sc.label + '</button>';
      html += '  </div>';
      html += '  <img class="scene-img" src="' + sc.img + '" alt="Scene ' + sc.label + '">';
      html += '  <div style="font-size:12px;color:#64748b;margin-bottom:8px;font-weight:700;">' + sc.caption + ' (Chạm từng câu để nghe riêng)</div>';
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
    const fallbackMap = {};
    fallbackMap[activityKey + '_track'] = function () {
      const seq = [];
      act.scenes.forEach(function (sc) {
        sc.lines.forEach(function (ln) {
          seq.push({ text: ln.en, voiceVariant: ln.voiceVariant, pauseMs: 380 });
        });
      });
      App.Audio.speakSequence(seq);
    };
    wireTrackBars(root, fallbackMap);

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
    html += '<div id="l1-act1-wrap">' + renderDialogueActivity(acts.act1, 'Lesson 1', 'u11_l1_act1', ctx) + '</div>';

    // Act 2
    html += '<section class="activity-card" id="l1-act2-wrap">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="l1-act2-done">✅ Đã luyện nói (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u11_l1_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    html += '  <div class="cards-4grid">';
    acts.act2.cards.forEach(function (c, i) {
      const isAct = state.l1Act2Active === i;
      html += '<div class="vocab-card ' + (isAct ? 'active-card' : '') + '" data-l1-card="' + i + '">';
      html += '  <span class="badge badge-blue" style="margin-bottom:6px;">' + c.label + '</span>';
      html += '  <img src="' + c.img + '" alt="' + c.word + '">';
      html += '  <div class="vocab-word">' + c.word + '</div>';
      html += '  <div class="vocab-ipa">' + c.ipa + '</div>';
      if (state.showVn) html += '  <div class="vocab-vn">' + c.vn + '</div>';
      html += '  <div style="margin-top:8px;"><span class="speak-btn">🔊 Nghe từ &amp; câu</span></div>';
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

    // Act 3
    html += '<section class="activity-card">';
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

    // Act 4
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <span class="badge badge-pink">Chấm bài ngay</span>';
    html += '  </div>';
    html += renderTrackBar('u11_l1_act4_track', acts.act4.audioSrc, acts.act4.trackLabel);
    acts.act4.questions.forEach(function (q, qIdx) {
      const picked = state.l1Act4Answers[q.id];
      html += '<div style="padding:14px;border:2px solid #e2e8f0;border-radius:16px;margin-bottom:14px;background:#fafcff;">';
      html += '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">';
      html += '    <strong>' + q.prompt + '</strong>';
      html += '    <button class="speak-btn" data-l1-q-audio="' + qIdx + '">🔊 Đọc riêng câu ' + (qIdx + 1) + '</button>';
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

    // Act 5
    html += '<section class="activity-card">';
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

    // Act 6: Let's sing with real Track 5!
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-orange btn-sm" id="l1-sing-play">🔊 Đọc lời từng câu</button>';
    html += '      <button class="btn btn-green btn-sm" id="l1-sing-done">✅ Đã hát xong (+3 ⭐)</button>';
    html += '    </div>';
    html += '  </div>';
    html += renderTrackBar('u11_l1_act6_track', acts.act6.audioSrc, acts.act6.trackLabel);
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

    wireDialogueEvents(body.querySelector('#l1-act1-wrap'), acts.act1, 'Lesson 1', 'u11_l1_act1', ctx);
    wireTrackBars(body, {
      u11_l1_act2_track: function () {
        App.Audio.speakSequence(acts.act2.cards.map(function (c) { return { text: c.word + '. ' + c.q + ' ' + c.a, pauseMs: 350 }; }));
      },
      u11_l1_act4_track: function () {
        const seq = [];
        acts.act4.questions.forEach(function (q, idx) {
          seq.push({ text: idx === 0 ? 'One.' : 'Two.', pauseMs: 250 });
          q.audioLines.forEach(function (l) { seq.push({ text: l.text, voiceVariant: l.voiceVariant, pauseMs: 320 }); });
        });
        App.Audio.speakSequence(seq);
      },
      u11_l1_act6_track: function () {
        const lines = [];
        acts.act6.stanzas.forEach(function (st) { st.forEach(function (ln) { lines.push({ text: ln.en, pauseMs: 260 }); }); });
        App.Audio.speakSequence(lines);
      }
    });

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
      if (score === acts.act4.questions.length) { App.Audio.playFanfare(); ctx.launchConfetti(); }
      else App.Audio.playTryAgain();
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

    body.querySelectorAll('[data-l1-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.l1Act5Checked) return;
        App.Audio.playClick();
        const id = el.getAttribute('data-l1-blank');
        if (state.l1Act5ActiveBlank === id && state.l1Act5Answers[id]) state.l1Act5Answers[id] = '';
        else state.l1Act5ActiveBlank = id;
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
      if (score === acts.act5.items.length) { App.Audio.playFanfare(); ctx.launchConfetti(); }
      else App.Audio.playTryAgain();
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

    body.querySelectorAll('[data-l1-lyric]').forEach(function (el) {
      el.addEventListener('click', function () {
        App.Audio.speak(el.getAttribute('data-text'));
      });
    });
    body.querySelector('#l1-sing-play').addEventListener('click', function () {
      const lines = [];
      acts.act6.stanzas.forEach(function (st) { st.forEach(function (ln) { lines.push({ text: ln.en, pauseMs: 260 }); }); });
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

    // Act 2
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="l2-act2-done">✅ Đã học số 11–20 (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u11_l2_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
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

    // Act 3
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

    // Act 4: Listen and number (Aligned with Track 8!)
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="speak-btn" id="l2-act4-playall">🔊 Đọc chậm 1 → 4</button>';
    html += '  </div>';
    html += renderTrackBar('u11_l2_act4_track', acts.act4.audioSrc, acts.act4.trackLabel);
    html += '  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">';
    acts.act4.audioItems.forEach(function (aItem, idx) {
      html += '<button class="btn btn-soft btn-sm" data-l2-num-audio="' + idx + '">🔊 Nghe riêng đoạn ' + aItem.num + '</button>';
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
        html += '<div>🎧 ' + a.transcript + '</div>';
      });
      html += '</div>';
    }
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="l2-act4-check">✔️ Chấm điểm ngay</button>';
    if (state.l2Act4Checked) html += '<button class="btn btn-outline" id="l2-act4-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // Act 5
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
          html += '<div style="margin-top:6px;font-size:13px;font-weight:800;color:#0369a1;">Đáp án chuẩn: ' + allBlanks.map(function (b) { return b.answer; }).join(' / ') + '</div>';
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

    // Act 6: Board race
    html += '<section class="activity-card">';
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
    wireTrackBars(body, {
      u11_l2_act2_track: function () {
        App.Audio.speakSequence(acts.act2.cards.map(function (c) { return { text: c.word + '. ' + c.q + ' ' + c.a, pauseMs: 350 }; }));
      },
      u11_l2_act4_track: function () {
        const seq = [];
        acts.act4.audioItems.forEach(function (a) {
          seq.push({ text: 'Number ' + a.num, pauseMs: 300 });
          a.lines.forEach(function (l) { seq.push({ text: l.text, voiceVariant: l.voiceVariant, pauseMs: 300 }); });
        });
        App.Audio.speakSequence(seq);
      }
    });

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
      el.addEventListener('click', function () { App.Audio.speak(el.getAttribute('data-speak-num')); });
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

    const blankOrder = ['b2', 'b3a', 'b3b', 'b4a', 'b4b', 'b4c'];
    body.querySelectorAll('[data-l2-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.l2Act5Checked) return;
        App.Audio.playClick();
        const id = el.getAttribute('data-l2-blank');
        if (state.l2Act5ActiveBlank === id && state.l2Act5Answers[id]) state.l2Act5Answers[id] = '';
        else state.l2Act5ActiveBlank = id;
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
      btn.addEventListener('click', function () { App.Audio.speak(acts.act5.items[Number(btn.getAttribute('data-l2-cake-speak'))].spoken); });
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
      brSpeakBtn.addEventListener('click', function () { App.Audio.speak(acts.act6.cards[state.boardRace.idx].word); });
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

    // Act 1
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act1.title + '</h3><div class="activity-sub">' + acts.act1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="l3-act1-done">✅ Đã luyện phát âm (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u11_l3_act1_track', acts.act1.audioSrc, acts.act1.trackLabel);
    html += '  <div class="scenes-grid">';
    acts.act1.phonics.forEach(function (ph, idx) {
      const highlightedWord = ph.word.replace(ph.highlight, '<span style="color:#dc2626;text-decoration:underline;">' + ph.highlight + '</span>');
      html += '<div class="scene-box" style="display:flex;flex-direction:column;gap:8px;">';
      html += '  <div style="display:flex;align-items:center;justify-content:space-between;">';
      html += '    <span style="font-size:28px;font-weight:900;color:#dc2626;">' + ph.sound + ' <span style="font-size:15px;color:#64748b;">' + ph.ipa + '</span></span>';
      html += '    <button class="speak-btn" data-l3-ph="' + idx + '">🔊 Nghe từ &amp; câu</button>';
      html += '  </div>';
      html += '  <div style="font-size:24px;font-weight:900;">' + highlightedWord + '</div>';
      html += '  <div style="font-size:18px;font-weight:800;color:#0369a1;">' + ph.sentence + '</div>';
      if (state.showVn) html += '<div style="font-size:14px;color:#64748b;">' + ph.vn + '</div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 2
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <span class="badge badge-pink">Chấm điểm ngay</span>';
    html += '  </div>';
    html += renderTrackBar('u11_l3_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    acts.act2.questions.forEach(function (q, qIdx) {
      const picked = state.l3Act2Answers[q.id];
      html += '<div style="padding:14px;border:2px solid #e2e8f0;border-radius:16px;margin-bottom:14px;background:#fafcff;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">';
      html += '    <strong>Câu ' + q.num + ': Nghe và chọn đáp án được đọc</strong>';
      html += '    <button class="speak-btn" data-l3-q-audio="' + qIdx + '">🔊 Đọc riêng câu ' + q.num + '</button>';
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

    // Act 3: Let's chant with real Track 11!
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-orange btn-sm" id="l3-chant-play">🥁 Đọc từng dòng theo nhịp</button>';
    html += '      <button class="btn btn-green btn-sm" id="l3-chant-done">✅ Đã đọc vè (+3 ⭐)</button>';
    html += '    </div>';
    html += '  </div>';
    html += renderTrackBar('u11_l3_act3_track', acts.act3.audioSrc, acts.act3.trackLabel);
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

    // Act 4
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

    // Act 5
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
    html += '    <button class="btn btn-green" id="l3-write-save">✅ Hoàn thành &amp; Lưu bài viết (+3 ⭐)</button>';
    html += '  </div>';
    html += '</section>';

    // Act 6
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

    wireTrackBars(body, {
      u11_l3_act1_track: function () {
        App.Audio.speakSequence(acts.act1.phonics.map(function (ph) { return { text: ph.word + '. ' + ph.sentence, pauseMs: 320 }; }));
      },
      u11_l3_act2_track: function () {
        App.Audio.speakSequence(acts.act2.questions.map(function (q) { return { text: q.num + '. ' + q.audioText, pauseMs: 420 }; }));
      },
      u11_l3_act3_track: function () {
        const lines = [];
        acts.act3.stanzas.forEach(function (st) { st.forEach(function (ln) { lines.push({ text: ln.en, pauseMs: 220 }); }); });
        App.Audio.speakSequence(lines);
      }
    });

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

    body.querySelectorAll('[data-l3-chant]').forEach(function (el) {
      el.addEventListener('click', function () {
        App.Audio.playBeatTick(true);
        App.Audio.speak(el.getAttribute('data-text'));
      });
    });
    body.querySelector('#l3-chant-play').addEventListener('click', function () {
      const lines = [];
      acts.act3.stanzas.forEach(function (st) { st.forEach(function (ln) { lines.push({ text: ln.en, pauseMs: 220 }); }); });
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
        details: "Đã luyện đọc vè nhịp điệu Let's chant"
      });
    });

    const l3Blanks = ['r1', 'r2', 'r3', 'r4'];
    body.querySelector('#l3-act4-speak').addEventListener('click', function () { App.Audio.speak(acts.act4.fullText); });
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
    body.querySelector('#l3-write-speak').addEventListener('click', function () { App.Audio.speak(buildWrittenParagraph()); });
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

  /* ======================== WORKBOOK (SÁCH BÀI TẬP) ======================== */
  function renderWorkbook(body, ctx) {
    const wb = getUnit().workbook;
    const startTime = Date.now();
    let html = '';

    html += '<div class="grammar-box" style="background:linear-gradient(135deg,#fdf2f8,#fff7ed);border-color:#f9a8d4;">';
    html += '  <h3 style="color:#be185d;">📓 ' + wb.title + '</h3>';
    html += '  <div style="font-size:14px;font-weight:700;color:#831843;">' + wb.pages + ' • Đầy đủ 5 phần A, B, C, D, E chấm bài ngay và lưu kết quả lên Google Sheets!</div>';
    html += '</div>';

    // A1. Complete and say
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.a1.title + '</h3><div class="activity-sub">' + wb.a1.vnTitle + '</div></div><span class="badge badge-pink">A. Phonics &amp; Vocabulary</span></div>';
    html += '  <div class="scenes-grid">';
    wb.a1.items.forEach(function (it) {
      const picked = state.sbtA1Answers[it.id] || '';
      const ok = state.sbtA1Checked && picked === it.answer;
      html += '<div class="scene-box" style="text-align:center;">';
      html += '  <span class="badge badge-blue">' + it.label + '</span>';
      html += '  <div style="font-size:28px;font-weight:900;margin:10px 0;">' + it.prefix + '<span class="blank-slot ' + (picked ? 'filled ' : '') + (state.sbtA1Checked ? (ok ? 'correct' : 'wrong') : '') + '">' + (picked || '___') + '</span>' + it.suffix + '</div>';
      html += '  <div style="display:flex;justify-content:center;gap:10px;">';
      wb.a1.choices.forEach(function (ch) {
        html += '<button class="word-tile ' + (picked === ch ? 'active-tile' : '') + '" data-a1-pick="' + it.id + ':' + ch + '">' + ch + '</button>';
      });
      html += '  </div>';
      if (state.sbtA1Checked) {
        html += '<div style="margin-top:8px;"><button class="speak-btn" data-speak-text="' + it.fullWord + '">🔊 ' + it.fullWord + ' (' + it.vn + ')</button></div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-a1-check">✔️ Chấm điểm A1</button>';
    if (state.sbtA1Checked) html += '<button class="btn btn-outline" id="sbt-a1-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // A2. Look, write and read (anagram letters)
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.a2.title + '</h3><div class="activity-sub">' + wb.a2.vnTitle + '</div></div><span class="badge badge-pink">Chạm chọn hoặc gõ chữ</span></div>';
    html += '  <div class="scenes-grid">';
    wb.a2.items.forEach(function (it) {
      const val = (state.sbtA2Answers[it.id] || '').trim();
      const ok = state.sbtA2Checked && val.toLowerCase() === it.answer;
      html += '<div class="scene-box" style="display:flex;align-items:center;gap:14px;">';
      html += '  <img src="' + it.img + '" alt="' + it.answer + '" style="width:76px;height:76px;object-fit:contain;border-radius:50%;flex-shrink:0;">';
      html += '  <div style="flex:1;">';
      html += '    <div style="font-weight:900;color:#0369a1;">' + it.num + '. <span style="letter-spacing:2px;color:#ea580c;">' + it.scrambled + '</span></div>';
      html += '    <div style="font-size:12px;color:#64748b;margin-bottom:6px;">Gợi ý: ' + it.hint + '</div>';
      html += '    <input class="text-input" style="min-height:42px;padding:6px 12px;' + (state.sbtA2Checked ? (ok ? 'border-color:#16a34a;background:#dcfce7;' : 'border-color:#dc2626;background:#fee2e2;') : '') + '" data-a2-input="' + it.id + '" value="' + ctx.escapeHtml(val) + '" placeholder="Gõ từ đúng...">';
      if (state.sbtA2Checked) {
        html += '<div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center;">';
        html += ok ? '<span class="badge badge-green">✅ Đúng!</span>' : '<span class="badge badge-orange">Đáp án: ' + it.answer + '</span>';
        html += '<button class="speak-btn" data-speak-text="' + it.answer + '">🔊 ' + it.answer + '</button></div>';
      }
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-a2-check">✔️ Chấm điểm A2</button>';
    if (state.sbtA2Checked) html += '<button class="btn btn-outline" id="sbt-a2-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // A3. Look, complete and read (SBT cakes)
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.a3.title + '</h3><div class="activity-sub">' + wb.a3.vnTitle + '</div></div><span class="badge badge-pink">Chạm ô trống rồi chạm số</span></div>';
    html += '  <div class="word-bank">';
    wb.a3.wordBank.forEach(function (w) {
      html += '<button class="word-tile" data-a3-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    wb.a3.items.forEach(function (it) {
      const val = state.sbtA3Answers[it.id] || '';
      const ok = state.sbtA3Checked && (it.freeChoice ? val.trim().length > 0 : val.toLowerCase() === it.answer);
      let cls = 'blank-slot';
      if (val) cls += ' filled';
      if (state.sbtA3Active === it.id && !state.sbtA3Checked) cls += ' active-blank';
      if (state.sbtA3Checked) cls += ok ? ' correct' : ' wrong';
      html += '<div class="scene-box" style="display:flex;align-items:center;gap:12px;">';
      html += '  <img src="' + it.img + '" alt="Cake" style="width:86px;height:86px;object-fit:contain;flex-shrink:0;">';
      html += '  <div>';
      html += '    <div style="font-weight:800;font-size:16px;">' + it.num + '. ' + it.prefix + '<span class="' + cls + '" data-a3-blank="' + it.id + '">' + (val || '____') + '</span>' + it.suffix + '</div>';
      if (it.note) html += '<div style="font-size:12px;color:#64748b;margin-top:4px;">' + it.note + '</div>';
      if (state.sbtA3Checked) {
        html += '<div style="margin-top:6px;"><span class="badge ' + (ok ? 'badge-green' : 'badge-orange') + '">' + (ok ? '✅ Đúng' : 'Đáp án: ' + it.answer) + '</span></div>';
      }
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-a3-check">✔️ Chấm điểm A3</button>';
    if (state.sbtA3Checked) html += '<button class="btn btn-outline" id="sbt-a3-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // B1. Read and match
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.b1.title + '</h3><div class="activity-sub">' + wb.b1.vnTitle + ' (Chạm vế trái rồi chạm vế phải)</div></div><span class="badge badge-blue">B. Sentence Patterns</span></div>';
    html += '  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">';
    html += '    <div style="display:grid;gap:8px;">';
    wb.b1.left.forEach(function (l) {
      const picked = state.sbtB1Answers[l.num];
      const isAct = state.sbtB1ActiveLeft === l.num && !state.sbtB1Checked;
      let style = 'justify-content:space-between;text-align:left;';
      if (state.sbtB1Checked) style += picked === l.answer ? 'border-color:#16a34a;background:#dcfce7;' : 'border-color:#dc2626;background:#fee2e2;';
      else if (isAct) style += 'border-color:#f97316;background:#fff7ed;';
      html += '<button class="option-btn" style="flex-direction:row;' + style + '" data-b1-left="' + l.num + '"><span><strong>' + l.num + '.</strong> ' + ctx.escapeHtml(l.text) + '</span><span class="badge badge-orange">' + (picked || '?') + '</span></button>';
    });
    html += '    </div><div style="display:grid;gap:8px;">';
    wb.b1.right.forEach(function (r) {
      html += '<button class="option-btn" style="flex-direction:row;justify-content:flex-start;text-align:left;" data-b1-right="' + r.key + '"><span class="badge badge-blue">' + r.key + '</span> <span>' + ctx.escapeHtml(r.text) + '</span></button>';
    });
    html += '    </div>';
    html += '  </div>';
    if (state.sbtB1Checked) {
      html += '<div class="feedback-box info">Đáp án chuẩn SBT: 1–d • 2–a • 3–e • 4–b • 5–c</div>';
    }
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-b1-check">✔️ Chấm điểm B1</button>';
    if (state.sbtB1Checked) html += '<button class="btn btn-outline" id="sbt-b1-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // B2. Read and circle
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.b2.title + '</h3><div class="activity-sub">' + wb.b2.vnTitle + '</div></div><span class="badge badge-blue">4 câu trắc nghiệm</span></div>';
    html += '  <div class="scenes-grid">';
    wb.b2.items.forEach(function (it) {
      const picked = state.sbtB2Answers[it.id];
      html += '<div class="scene-box">';
      html += '  <div style="font-weight:800;font-size:17px;margin-bottom:8px;">' + it.num + '. ' + ctx.escapeHtml(it.prompt) + '</div>';
      html += '  <div style="display:flex;gap:10px;">';
      it.options.forEach(function (opt) {
        let cls = 'option-btn';
        if (state.sbtB2Checked) {
          if (opt.key === it.answer) cls += ' correct';
          else if (picked === opt.key) cls += ' wrong';
        } else if (picked === opt.key) cls += ' selected';
        html += '<button class="' + cls + '" style="flex:1;min-height:46px;" data-b2-pick="' + it.id + ':' + opt.key + '">' + opt.key + '. ' + opt.text + '</button>';
      });
      html += '  </div>';
      if (state.sbtB2Checked) {
        html += '<div style="margin-top:8px;font-size:13px;font-weight:700;color:' + (picked === it.answer ? '#15803d' : '#b91c1c') + ';">' + (picked === it.answer ? '✅ Đúng! ' : '❌ Sai. ') + it.explain + '</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-b2-check">✔️ Chấm điểm B2</button>';
    if (state.sbtB2Checked) html += '<button class="btn btn-outline" id="sbt-b2-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // B3. Make sentences
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.b3.title + '</h3><div class="activity-sub">' + wb.b3.vnTitle + '</div></div><span class="badge badge-blue">Xếp câu trên iPad</span></div>';
    wb.b3.items.forEach(function (it) {
      const built = state.sbtB3Built[it.id] || [];
      const builtStr = built.join(' ');
      const ok = state.sbtB3Checked && builtStr === it.answer;
      const usedSet = {};
      built.forEach(function (b) { usedSet[b] = (usedSet[b] || 0) + 1; });
      html += '<div class="scene-box" style="margin-bottom:12px;">';
      html += '  <div style="font-weight:800;margin-bottom:8px;">' + it.num + '. ' + ctx.escapeHtml(it.tokens.join(' / ')) + '</div>';
      html += '  <div style="min-height:48px;padding:8px 12px;border-radius:12px;border:2px dashed ' + (state.sbtB3Checked ? (ok ? '#16a34a' : '#dc2626') : '#38bdf8') + ';background:#fff;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;">';
      if (!built.length) html += '<span style="color:#94a3b8;font-size:14px;">Chạm từng cụm từ bên dưới để xếp câu...</span>';
      built.forEach(function (tok, idx) {
        html += '<button class="word-tile active-tile" style="min-height:38px;padding:4px 12px;font-size:15px;" data-b3-rem="' + it.id + ':' + idx + '">' + ctx.escapeHtml(tok) + '</button>';
      });
      html += '  </div>';
      html += '  <div style="display:flex;flex-wrap:wrap;gap:6px;">';
      it.tokens.forEach(function (tok) {
        const isUsed = built.indexOf(tok) !== -1;
        html += '<button class="word-tile ' + (isUsed ? 'used' : '') + '" style="min-height:38px;padding:4px 12px;font-size:15px;" ' + (isUsed ? 'disabled' : '') + ' data-b3-add="' + it.id + '" data-tok="' + ctx.escapeHtml(tok) + '">' + ctx.escapeHtml(tok) + '</button>';
      });
      html += '  </div>';
      if (state.sbtB3Checked) {
        html += '<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">';
        html += ok ? '<span class="badge badge-green">✅ Đúng!</span>' : '<span class="badge badge-orange">Đúng là: ' + ctx.escapeHtml(it.spoken) + '</span>';
        html += '<button class="speak-btn" data-speak-text="' + ctx.escapeHtml(it.spoken) + '">🔊 Nghe câu chuẩn</button></div>';
      }
      html += '</div>';
    });
    html += '  <div style="display:flex;gap:10px;margin-top:8px;">';
    html += '    <button class="btn btn-primary" id="sbt-b3-check">✔️ Chấm điểm B3</button>';
    if (state.sbtB3Checked) html += '<button class="btn btn-outline" id="sbt-b3-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // C. Speaking
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.c1.title + '</h3><div class="activity-sub">' + wb.c1.vnTitle + '</div></div><button class="btn btn-green btn-sm" id="sbt-c1-done">✅ Đã luyện nói (+3 ⭐)</button></div>';
    html += '  <div class="scenes-grid">';
    wb.c1.items.forEach(function (it) {
      const picked = state.sbtC1Answers[it.id];
      html += '<div class="scene-box">';
      html += '  <span class="badge badge-orange" style="margin-bottom:8px;">Tranh ' + it.label + '</span>';
      html += '  <img class="scene-img" src="' + it.img + '" alt="Speaking ' + it.label + '">';
      html += '  <div style="font-weight:800;margin-bottom:8px;">' + it.q + ' → ' + it.prefix + '<strong>' + (picked || '____') + '</strong>' + it.suffix + '</div>';
      html += '  <div style="display:flex;flex-wrap:wrap;gap:8px;">';
      it.options.forEach(function (opt) {
        let cls = 'word-tile';
        if (picked === opt) cls += opt === it.answer ? ' active-tile' : '';
        html += '<button class="' + cls + '" data-c1-pick="' + it.id + '" data-opt="' + ctx.escapeHtml(opt) + '">' + ctx.escapeHtml(opt) + '</button>';
      });
      html += '  </div>';
      if (picked) {
        const ok = picked === it.answer;
        html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '" style="margin-top:8px;">' + (ok ? '✅ Chuẩn rồi! ' + it.spoken : '💡 Nhìn ảnh trên tablet gợi ý: "' + it.answer + '" nhé!') + '</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // D1. Read and match
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.d1.title + '</h3><div class="activity-sub">' + wb.d1.vnTitle + '</div></div><span class="badge badge-green">D. Reading</span></div>';
    html += '  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">';
    html += '    <div style="display:grid;gap:8px;">';
    wb.d1.left.forEach(function (l) {
      const picked = state.sbtD1Answers[l.num];
      const isAct = state.sbtD1ActiveLeft === l.num && !state.sbtD1Checked;
      let style = 'justify-content:space-between;text-align:left;';
      if (state.sbtD1Checked) style += picked === l.answer ? 'border-color:#16a34a;background:#dcfce7;' : 'border-color:#dc2626;background:#fee2e2;';
      else if (isAct) style += 'border-color:#f97316;background:#fff7ed;';
      html += '<button class="option-btn" style="flex-direction:row;' + style + '" data-d1-left="' + l.num + '"><span><strong>' + l.num + '.</strong> ' + ctx.escapeHtml(l.text) + '</span><span class="badge badge-orange">' + (picked || '?') + '</span></button>';
    });
    html += '    </div><div style="display:grid;gap:8px;">';
    wb.d1.right.forEach(function (r) {
      html += '<button class="option-btn" style="flex-direction:row;justify-content:flex-start;text-align:left;" data-d1-right="' + r.key + '"><span class="badge badge-blue">' + r.key + '</span> <span>' + ctx.escapeHtml(r.text) + '</span></button>';
    });
    html += '    </div>';
    html += '  </div>';
    if (state.sbtD1Checked) html += '<div class="feedback-box info">Đáp án chuẩn SBT: 1–c • 2–d • 3–a • 4–b</div>';
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-d1-check">✔️ Chấm điểm D1</button>';
    if (state.sbtD1Checked) html += '<button class="btn btn-outline" id="sbt-d1-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // D2. Read and complete
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.d2.title + '</h3><div class="activity-sub">' + wb.d2.vnTitle + '</div></div><button class="speak-btn" data-speak-text="' + ctx.escapeHtml(wb.d2.fullText) + '">🔊 Nghe đoạn văn</button></div>';
    html += '  <div class="word-bank">';
    wb.d2.wordBank.forEach(function (w) {
      html += '<button class="word-tile" data-d2-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div class="scenes-grid" style="align-items:center;">';
    html += '    <div style="font-size:18px;font-weight:700;line-height:2.2;background:#fff7ed;padding:18px;border-radius:16px;border:2px solid #fed7aa;">';
    wb.d2.segments.forEach(function (seg) {
      if (seg.text) html += ctx.escapeHtml(seg.text);
      else {
        const val = state.sbtD2Answers[seg.blankId] || '';
        let cls = 'blank-slot';
        if (val) cls += ' filled';
        if (state.sbtD2Active === seg.blankId && !state.sbtD2Checked) cls += ' active-blank';
        if (state.sbtD2Checked) cls += val.toLowerCase() === seg.answer ? ' correct' : ' wrong';
        html += '<span class="' + cls + '" data-d2-blank="' + seg.blankId + '">' + (val || '____') + '</span>';
      }
    });
    html += '    </div>';
    html += '    <img src="' + wb.d2.img + '" alt="Nam holding photo" style="max-height:240px;margin:0 auto;">';
    html += '  </div>';
    if (state.sbtD2Checked) html += '<div class="feedback-box info">Đáp án chuẩn SBT: (1) sister • (2) years • (3) brother • (4) eleven</div>';
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-d2-check">✔️ Chấm điểm D2</button>';
    if (state.sbtD2Checked) html += '<button class="btn btn-outline" id="sbt-d2-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // E1. Look and write
    const e1Slot = function (id, expected) {
      const val = state.sbtE1Answers[id] || '';
      let cls = 'blank-slot';
      if (val) cls += ' filled';
      if (state.sbtE1Active === id && !state.sbtE1Checked) cls += ' active-blank';
      if (state.sbtE1Checked) cls += val.toLowerCase() === expected.toLowerCase() ? ' correct' : ' wrong';
      return '<span class="' + cls + '" data-e1-blank="' + id + '">' + (val || '____') + '</span>';
    };
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.e1.title + '</h3><div class="activity-sub">' + wb.e1.vnTitle + '</div></div><span class="badge badge-orange">E. Writing</span></div>';
    html += '  <div class="word-bank">';
    wb.e1.wordBank.forEach(function (w) {
      html += '<button class="word-tile" data-e1-bank="' + ctx.escapeHtml(w) + '">' + ctx.escapeHtml(w) + '</button>';
    });
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    html += '    <div class="scene-box">';
    html += '      <img src="' + wb.e1.imgs[0] + '" alt="Sister age 6" style="max-height:150px;margin:0 auto 10px;">';
    html += '      <div style="line-height:2.2;font-weight:700;">';
    html += '        <div><strong>Mai:</strong> Who\'s (1) ' + e1Slot('e1_1', 'this') + ' ?</div>';
    html += '        <div><strong>Ben:</strong> It\'s my (2) ' + e1Slot('e1_2', 'sister') + ' .</div>';
    html += '        <div><strong>Mai:</strong> How old is she?</div>';
    html += '        <div><strong>Ben:</strong> (3) ' + e1Slot('e1_3', "She's six years old") + ' .</div>';
    html += '      </div>';
    html += '    </div>';
    html += '    <div class="scene-box">';
    html += '      <img src="' + wb.e1.imgs[1] + '" alt="Brother age 20" style="max-height:175px;margin:0 auto 10px;">';
    html += '      <div style="line-height:2.2;font-weight:700;">';
    html += '        <div><strong>Mai:</strong> Who\'s (4) ' + e1Slot('e1_4', 'that') + ' ?</div>';
    html += '        <div><strong>Linh:</strong> (5) ' + e1Slot('e1_5', "It's my brother") + ' .</div>';
    html += '        <div><strong>Mai:</strong> How old is he?</div>';
    html += '        <div><strong>Linh:</strong> He\'s (6) ' + e1Slot('e1_6', 'twenty years old') + ' .</div>';
    html += '      </div>';
    html += '    </div>';
    html += '  </div>';
    if (state.sbtE1Checked) html += '<div class="feedback-box info">Đáp án SBT: (1) this • (2) sister • (3) She\'s six years old • (4) that • (5) It\'s my brother • (6) twenty years old</div>';
    html += '  <div style="display:flex;gap:10px;margin-top:14px;">';
    html += '    <button class="btn btn-primary" id="sbt-e1-check">✔️ Chấm điểm E1</button>';
    if (state.sbtE1Checked) html += '<button class="btn btn-outline" id="sbt-e1-retry">🔄 Làm lại</button>';
    html += '  </div>';
    html += '</section>';

    // E2. Write about you and a family member
    const e2 = state.sbtE2;
    html += '<section class="activity-card">';
    html += '  <div class="activity-header"><div><h3 class="activity-title">' + wb.e2.title + '</h3><div class="activity-sub">' + wb.e2.vnTitle + '</div></div><button class="btn btn-soft btn-sm" id="sbt-e2-sample">✨ Điền mẫu</button></div>';
    html += '  <div style="background:#fffbeb;border:2px dashed #fbbf24;border-radius:16px;padding:16px;display:grid;gap:10px;font-weight:800;">';
    html += '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;"><span>I am</span><input class="text-input" style="max-width:170px;" id="e2-name" placeholder="Tên bé" value="' + ctx.escapeHtml(e2.myName) + '"><span>.</span></div>';
    html += '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;"><span>I am</span><input class="text-input" style="max-width:140px;" id="e2-age" placeholder="eight / 8" value="' + ctx.escapeHtml(e2.myAge) + '"><span>years old.</span></div>';
    html += '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;"><span>This is my</span><select class="text-input" style="max-width:140px;" id="e2-mem"><option value="mother" ' + (e2.member === 'mother' ? 'selected' : '') + '>mother</option><option value="father" ' + (e2.member === 'father' ? 'selected' : '') + '>father</option><option value="sister" ' + (e2.member === 'sister' ? 'selected' : '') + '>sister</option><option value="brother" ' + (e2.member === 'brother' ? 'selected' : '') + '>brother</option></select><span>. ' + ((e2.member === 'father' || e2.member === 'brother') ? 'He' : 'She') + ' is</span><input class="text-input" style="max-width:140px;" id="e2-memage" placeholder="35 / twelve" value="' + ctx.escapeHtml(e2.memberAge) + '"><span>years old.</span></div>';
    html += '  </div>';
    html += '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">';
    html += '    <button class="speak-btn" id="sbt-e2-speak">🔊 Nghe câu đã viết</button>';
    html += '    <button class="btn btn-green" id="sbt-e2-save">✅ Hoàn thành &amp; Lưu E2 (+3 ⭐)</button>';
    html += '  </div>';
    html += '</section>';

    body.innerHTML = html;

    // Generic speak buttons
    body.querySelectorAll('[data-speak-text]').forEach(function (btn) {
      btn.addEventListener('click', function () { App.Audio.speak(btn.getAttribute('data-speak-text')); });
    });

    // A1 events
    body.querySelectorAll('[data-a1-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtA1Checked) return;
        App.Audio.playClick();
        const parts = btn.getAttribute('data-a1-pick').split(':');
        state.sbtA1Answers[parts[0]] = parts[1];
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-a1-check').addEventListener('click', function () {
      let score = 0;
      wb.a1.items.forEach(function (it) { if (state.sbtA1Answers[it.id] === it.answer) score++; });
      state.sbtA1Checked = true;
      if (score === 2) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_a1', activityName: 'SBT ' + wb.a1.title,
        mode: 'Luyện tập', score: score, maxScore: 2, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: 'a: ' + (state.sbtA1Answers.a1_a || 'trống') + ' | b: ' + (state.sbtA1Answers.a1_b || 'trống')
      });
      renderWorkbook(body, ctx);
    });
    const a1Re = body.querySelector('#sbt-a1-retry');
    if (a1Re) a1Re.addEventListener('click', function () { state.sbtA1Answers = { a1_a: '', a1_b: '' }; state.sbtA1Checked = false; renderWorkbook(body, ctx); });

    // A2 events
    body.querySelectorAll('[data-a2-input]').forEach(function (inp) {
      inp.addEventListener('input', function () { state.sbtA2Answers[inp.getAttribute('data-a2-input')] = inp.value; });
    });
    body.querySelector('#sbt-a2-check').addEventListener('click', function () {
      let score = 0;
      const details = [];
      wb.a2.items.forEach(function (it) {
        const v = (state.sbtA2Answers[it.id] || '').trim().toLowerCase();
        const ok = v === it.answer;
        if (ok) score++;
        details.push(it.num + ':' + (ok ? 'Đ' : 'S(' + (v || 'trống') + ')'));
      });
      state.sbtA2Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_a2', activityName: 'SBT ' + wb.a2.title,
        mode: 'Luyện tập', score: score, maxScore: 4, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: details.join(' | ')
      });
      renderWorkbook(body, ctx);
    });
    const a2Re = body.querySelector('#sbt-a2-retry');
    if (a2Re) a2Re.addEventListener('click', function () { state.sbtA2Answers = { a2_1: '', a2_2: '', a2_3: '', a2_4: '' }; state.sbtA2Checked = false; renderWorkbook(body, ctx); });

    // A3 events
    const a3Order = ['a3_1', 'a3_2', 'a3_3', 'a3_4'];
    body.querySelectorAll('[data-a3-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.sbtA3Checked) return;
        const id = el.getAttribute('data-a3-blank');
        if (state.sbtA3Active === id && state.sbtA3Answers[id]) state.sbtA3Answers[id] = '';
        else state.sbtA3Active = id;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelectorAll('[data-a3-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtA3Checked) return;
        const w = btn.getAttribute('data-a3-bank');
        App.Audio.speak(w);
        state.sbtA3Answers[state.sbtA3Active] = w;
        const nx = a3Order.find(function (k) { return !state.sbtA3Answers[k]; });
        if (nx) state.sbtA3Active = nx;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-a3-check').addEventListener('click', function () {
      let score = 0;
      wb.a3.items.forEach(function (it) {
        const v = (state.sbtA3Answers[it.id] || '').trim().toLowerCase();
        if (it.freeChoice ? v.length > 0 : v === it.answer) score++;
      });
      state.sbtA3Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_a3', activityName: 'SBT ' + wb.a3.title,
        mode: 'Luyện tập', score: score, maxScore: 4, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: a3Order.map(function (k, i) { return (i + 1) + ':' + (state.sbtA3Answers[k] || 'trống'); }).join(' | ')
      });
      renderWorkbook(body, ctx);
    });
    const a3Re = body.querySelector('#sbt-a3-retry');
    if (a3Re) a3Re.addEventListener('click', function () { state.sbtA3Answers = { a3_1: '', a3_2: '', a3_3: '', a3_4: '' }; state.sbtA3Active = 'a3_1'; state.sbtA3Checked = false; renderWorkbook(body, ctx); });

    // B1 events
    body.querySelectorAll('[data-b1-left]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtB1Checked) return;
        state.sbtB1ActiveLeft = Number(btn.getAttribute('data-b1-left'));
        renderWorkbook(body, ctx);
      });
    });
    body.querySelectorAll('[data-b1-right]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtB1Checked) return;
        App.Audio.playClick();
        state.sbtB1Answers[state.sbtB1ActiveLeft] = btn.getAttribute('data-b1-right');
        const nx = [1, 2, 3, 4, 5].find(function (n) { return !state.sbtB1Answers[n]; });
        if (nx) state.sbtB1ActiveLeft = nx;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-b1-check').addEventListener('click', function () {
      let score = 0;
      wb.b1.left.forEach(function (l) { if (state.sbtB1Answers[l.num] === l.answer) score++; });
      state.sbtB1Checked = true;
      if (score === 5) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_b1', activityName: 'SBT ' + wb.b1.title,
        mode: 'Luyện tập', score: score, maxScore: 5, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: wb.b1.left.map(function (l) { return l.num + '->' + (state.sbtB1Answers[l.num] || '?'); }).join(', ')
      });
      renderWorkbook(body, ctx);
    });
    const b1Re = body.querySelector('#sbt-b1-retry');
    if (b1Re) b1Re.addEventListener('click', function () { state.sbtB1Answers = { 1: '', 2: '', 3: '', 4: '', 5: '' }; state.sbtB1ActiveLeft = 1; state.sbtB1Checked = false; renderWorkbook(body, ctx); });

    // B2 events
    body.querySelectorAll('[data-b2-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtB2Checked) return;
        App.Audio.playClick();
        const parts = btn.getAttribute('data-b2-pick').split(':');
        state.sbtB2Answers[parts[0]] = parts[1];
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-b2-check').addEventListener('click', function () {
      let score = 0;
      wb.b2.items.forEach(function (it) { if (state.sbtB2Answers[it.id] === it.answer) score++; });
      state.sbtB2Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_b2', activityName: 'SBT ' + wb.b2.title,
        mode: 'Luyện tập', score: score, maxScore: 4, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: wb.b2.items.map(function (it) { return it.num + ':' + (state.sbtB2Answers[it.id] || '?'); }).join(', ')
      });
      renderWorkbook(body, ctx);
    });
    const b2Re = body.querySelector('#sbt-b2-retry');
    if (b2Re) b2Re.addEventListener('click', function () { state.sbtB2Answers = {}; state.sbtB2Checked = false; renderWorkbook(body, ctx); });

    // B3 events
    body.querySelectorAll('[data-b3-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtB3Checked) return;
        const id = btn.getAttribute('data-b3-add');
        const tok = btn.getAttribute('data-tok');
        App.Audio.speak(tok);
        state.sbtB3Built[id].push(tok);
        renderWorkbook(body, ctx);
      });
    });
    body.querySelectorAll('[data-b3-rem]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtB3Checked) return;
        const parts = btn.getAttribute('data-b3-rem').split(':');
        state.sbtB3Built[parts[0]].splice(Number(parts[1]), 1);
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-b3-check').addEventListener('click', function () {
      let score = 0;
      wb.b3.items.forEach(function (it) {
        if (state.sbtB3Built[it.id].join(' ') === it.answer) score++;
      });
      state.sbtB3Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_b3', activityName: 'SBT ' + wb.b3.title,
        mode: 'Luyện tập', score: score, maxScore: 4, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: wb.b3.items.map(function (it) { return it.num + ': ' + (state.sbtB3Built[it.id].join(' ') || 'trống'); }).join(' | ')
      });
      renderWorkbook(body, ctx);
    });
    const b3Re = body.querySelector('#sbt-b3-retry');
    if (b3Re) b3Re.addEventListener('click', function () { state.sbtB3Built = { b3_1: [], b3_2: [], b3_3: [], b3_4: [] }; state.sbtB3Checked = false; renderWorkbook(body, ctx); });

    // C1 events
    body.querySelectorAll('[data-c1-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-c1-pick');
        const opt = btn.getAttribute('data-opt');
        state.sbtC1Answers[id] = opt;
        const it = wb.c1.items.find(function (x) { return x.id === id; });
        if (it && opt === it.answer) {
          App.Audio.playSuccess();
          App.Audio.speak(it.spoken);
        } else {
          App.Audio.playTryAgain();
        }
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-c1-done').addEventListener('click', function () {
      App.Audio.playFanfare();
      ctx.launchConfetti();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_c1', activityName: 'SBT ' + wb.c1.title,
        mode: 'Học', score: 2, maxScore: 2, stars: 3, durationSeconds: 30,
        details: 'Đã luyện nói 2 hội thoại trong SBT Speaking'
      });
    });

    // D1 events
    body.querySelectorAll('[data-d1-left]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtD1Checked) return;
        state.sbtD1ActiveLeft = Number(btn.getAttribute('data-d1-left'));
        renderWorkbook(body, ctx);
      });
    });
    body.querySelectorAll('[data-d1-right]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtD1Checked) return;
        App.Audio.playClick();
        state.sbtD1Answers[state.sbtD1ActiveLeft] = btn.getAttribute('data-d1-right');
        const nx = [1, 2, 3, 4].find(function (n) { return !state.sbtD1Answers[n]; });
        if (nx) state.sbtD1ActiveLeft = nx;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-d1-check').addEventListener('click', function () {
      let score = 0;
      wb.d1.left.forEach(function (l) { if (state.sbtD1Answers[l.num] === l.answer) score++; });
      state.sbtD1Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_d1', activityName: 'SBT ' + wb.d1.title,
        mode: 'Luyện tập', score: score, maxScore: 4, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: wb.d1.left.map(function (l) { return l.num + '->' + (state.sbtD1Answers[l.num] || '?'); }).join(', ')
      });
      renderWorkbook(body, ctx);
    });
    const d1Re = body.querySelector('#sbt-d1-retry');
    if (d1Re) d1Re.addEventListener('click', function () { state.sbtD1Answers = { 1: '', 2: '', 3: '', 4: '' }; state.sbtD1ActiveLeft = 1; state.sbtD1Checked = false; renderWorkbook(body, ctx); });

    // D2 events
    const d2Order = ['d2_1', 'd2_2', 'd2_3', 'd2_4'];
    body.querySelectorAll('[data-d2-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.sbtD2Checked) return;
        const id = el.getAttribute('data-d2-blank');
        if (state.sbtD2Active === id && state.sbtD2Answers[id]) state.sbtD2Answers[id] = '';
        else state.sbtD2Active = id;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelectorAll('[data-d2-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtD2Checked) return;
        const w = btn.getAttribute('data-d2-bank');
        App.Audio.speak(w);
        state.sbtD2Answers[state.sbtD2Active] = w;
        const nx = d2Order.find(function (k) { return !state.sbtD2Answers[k]; });
        if (nx) state.sbtD2Active = nx;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-d2-check').addEventListener('click', function () {
      const exp = { d2_1: 'sister', d2_2: 'years', d2_3: 'brother', d2_4: 'eleven' };
      let score = 0;
      d2Order.forEach(function (k) { if ((state.sbtD2Answers[k] || '').toLowerCase() === exp[k]) score++; });
      state.sbtD2Checked = true;
      if (score === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_d2', activityName: 'SBT ' + wb.d2.title,
        mode: 'Luyện tập', score: score, maxScore: 4, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: d2Order.map(function (k, i) { return '(' + (i + 1) + '):' + (state.sbtD2Answers[k] || 'trống'); }).join(' | ')
      });
      renderWorkbook(body, ctx);
    });
    const d2Re = body.querySelector('#sbt-d2-retry');
    if (d2Re) d2Re.addEventListener('click', function () { state.sbtD2Answers = { d2_1: '', d2_2: '', d2_3: '', d2_4: '' }; state.sbtD2Active = 'd2_1'; state.sbtD2Checked = false; renderWorkbook(body, ctx); });

    // E1 events
    const e1Order = ['e1_1', 'e1_2', 'e1_3', 'e1_4', 'e1_5', 'e1_6'];
    body.querySelectorAll('[data-e1-blank]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.sbtE1Checked) return;
        const id = el.getAttribute('data-e1-blank');
        if (state.sbtE1Active === id && state.sbtE1Answers[id]) state.sbtE1Answers[id] = '';
        else state.sbtE1Active = id;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelectorAll('[data-e1-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.sbtE1Checked) return;
        const w = btn.getAttribute('data-e1-bank');
        App.Audio.speak(w);
        state.sbtE1Answers[state.sbtE1Active] = w;
        const nx = e1Order.find(function (k) { return !state.sbtE1Answers[k]; });
        if (nx) state.sbtE1Active = nx;
        renderWorkbook(body, ctx);
      });
    });
    body.querySelector('#sbt-e1-check').addEventListener('click', function () {
      let score = 0;
      wb.e1.blanks.forEach(function (b) {
        if ((state.sbtE1Answers[b.id] || '').toLowerCase() === b.answer.toLowerCase()) score++;
      });
      state.sbtE1Checked = true;
      if (score === 6) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_e1', activityName: 'SBT ' + wb.e1.title,
        mode: 'Luyện tập', score: score, maxScore: 6, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: e1Order.map(function (k, i) { return '(' + (i + 1) + '):' + (state.sbtE1Answers[k] || 'trống'); }).join(' | ')
      });
      renderWorkbook(body, ctx);
    });
    const e1Re = body.querySelector('#sbt-e1-retry');
    if (e1Re) e1Re.addEventListener('click', function () { state.sbtE1Answers = { e1_1: '', e1_2: '', e1_3: '', e1_4: '', e1_5: '', e1_6: '' }; state.sbtE1Active = 'e1_1'; state.sbtE1Checked = false; renderWorkbook(body, ctx); });

    // E2 events
    function syncE2() {
      state.sbtE2.myName = body.querySelector('#e2-name').value;
      state.sbtE2.myAge = body.querySelector('#e2-age').value;
      state.sbtE2.member = body.querySelector('#e2-mem').value;
      state.sbtE2.memberAge = body.querySelector('#e2-memage').value;
    }
    ['#e2-name', '#e2-age', '#e2-mem', '#e2-memage'].forEach(function (s) {
      body.querySelector(s).addEventListener('input', syncE2);
      if (s === '#e2-mem') body.querySelector(s).addEventListener('change', function () { syncE2(); renderWorkbook(body, ctx); });
    });
    body.querySelector('#sbt-e2-sample').addEventListener('click', function () {
      state.sbtE2 = Object.assign({}, wb.e2.sample, { myName: App.Sync.getStudentName() });
      renderWorkbook(body, ctx);
    });
    function buildE2Text() {
      syncE2();
      const s = state.sbtE2;
      const pr = (s.member === 'father' || s.member === 'brother') ? 'He' : 'She';
      return 'I am ' + (s.myName || App.Sync.getStudentName()) + '. I am ' + (s.myAge || 'eight') + ' years old. This is my ' + s.member + '. ' + pr + ' is ' + (s.memberAge || 'twelve') + ' years old.';
    }
    body.querySelector('#sbt-e2-speak').addEventListener('click', function () { App.Audio.speak(buildE2Text()); });
    body.querySelector('#sbt-e2-save').addEventListener('click', function () {
      syncE2();
      if (!state.sbtE2.myName.trim() || !state.sbtE2.myAge.trim() || !state.sbtE2.memberAge.trim()) {
        ctx.showToast('Em hãy điền đủ thông tin (hoặc bấm Điền mẫu) rồi lưu nhé!');
        App.Audio.playTryAgain();
        return;
      }
      const txt = buildE2Text();
      App.Audio.playFanfare();
      ctx.launchConfetti();
      App.Audio.speak(txt);
      ctx.recordResult({
        lesson: 'Sách Bài Tập Unit 11', activityKey: 'u11_sbt_e2', activityName: 'SBT ' + wb.e2.title,
        mode: 'Luyện tập', score: 3, maxScore: 3, stars: 3, durationSeconds: Math.round((Date.now() - startTime) / 1000),
        details: txt
      });
    });
  }

  /* ======================== FLASHCARDS (QUIZLET STUDIO) ======================== */
  function renderFlashcards(body, ctx) {
    if (App.QuizletVocabView) {
      App.QuizletVocabView.render(body, ctx);
    }
  }

  App.LessonView = { render: render };
})(window);
