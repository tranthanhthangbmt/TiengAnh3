(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const state = {
    subtab: 'lesson1',
    showVn: true,
    flashFilter: 'all',
    flashFlipped: {},
    // Lesson 1
    l1Act2Active: null,
    l1TalkVisited: {},
    l1TalkCurrent: null,
    l1Act4Answers: {},
    l1Act4Checked: false,
    l1Act5Answers: {},
    l1Act5Active: 'b1',
    l1Act5Checked: false,
    // Lesson 2
    l2Act2Active: null,
    l2TalkActive: null,
    l2TalkMode: 'yes',
    l2Act4Answers: { a: '', b: '', c: '', d: '' },
    l2Act4Checked: false,
    l2Act5Answers: {},
    l2Act5Active: 'b1',
    l2Act5Checked: false,
    clapGame: { running: false, idx: 0, score: 0, finished: false, lastFeedback: null, startTime: 0 },
    // Lesson 3
    l3Act2Answers: {},
    l3Act2Checked: false,
    l3Act4Answers: {},
    l3Act4Active: 'r1',
    l3Act4Checked: false,
    l3Write: { motherJob: 'a teacher', fatherJob: 'a doctor', selfJob: 'a pupil' },
    l3Project: { motherJob: 'a teacher', fatherJob: 'a worker', selfJob: 'a pupil' },
    // Workbook (SBT)
    sbtA1Answers: { u12_a1_a: '', u12_a1_b: '' },
    sbtA1Checked: false,
    sbtA2Start: null,
    sbtA2Found: {},
    sbtA2Saved: false,
    sbtA3Answers: { '1': '', '2': '', '3': '', '4': '' },
    sbtA3Active: '1',
    sbtA3Checked: false,
    sbtB1Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtB1Active: 1,
    sbtB1Checked: false,
    sbtB2Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtB2Active: 1,
    sbtB2Checked: false,
    sbtB3Built: { u12_b3_1: [], u12_b3_2: [], u12_b3_3: [], u12_b3_4: [] },
    sbtB3Checked: false,
    sbtCAnswers: {},
    sbtCChecked: false,
    sbtD1Answers: {},
    sbtD1Active: 'd1_1',
    sbtD1Checked: false,
    sbtD2Answers: {},
    sbtD2Checked: false,
    sbtE1Answers: {},
    sbtE1Active: 'e1_1',
    sbtE1Checked: false,
    sbtE2: { classmate: 'Lan', q0: 'Yes, she is.', q1: "No, she isn't.", q2: "No, he isn't.", q3: 'Yes, he is.' }
  };

  function getUnit() {
    return App.UNIT12;
  }

  /** Save any Unit 12 learning/exercise record with consistent unit tag. */
  function saveU12(ctx, lesson, activityKey, activityName, mode, score, maxScore, details) {
    return ctx.recordResult({
      unit: 'Unit 12: Jobs',
      lesson: lesson,
      activityKey: activityKey,
      activityName: activityName,
      mode: mode,
      score: score,
      maxScore: maxScore,
      details: details || ''
    });
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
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

  function wireLearnButtons(root, ctx, lessonLabel, metaMap) {
    root.querySelectorAll('[data-mark-learn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-mark-learn');
        const info = metaMap[key] || { name: key, details: 'Đã học xong' };
        App.Audio.playSuccess();
        ctx.launchConfetti();
        saveU12(ctx, lessonLabel, key, info.name, 'Học', 1, 1, info.details);
        btn.textContent = '🌟 Đã ghi nhận hoàn thành!';
        btn.disabled = true;
      });
    });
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

  function renderDialogueActivity(act, activityKey) {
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
      html += '  <img src="' + sc.img + '" alt="' + sc.caption + '">';
      if (state.showVn) {
        html += '  <div style="font-size:13px;color:#64748b;font-weight:700;margin-bottom:8px;">' + sc.caption + '</div>';
      }
      sc.lines.forEach(function (ln, lIdx) {
        html += '  <div class="dialogue-line" data-speak-line="' + sIdx + '-' + lIdx + '">';
        html += '    <span class="spk-pill">' + ln.speaker + '</span>';
        html += '    <div>';
        html += '      <div class="line-en">' + ln.en + '</div>';
        if (state.showVn) html += '<div class="line-vn">' + ln.vn + '</div>';
        html += '    </div>';
        html += '  </div>';
      });
      html += '</div>';
    });

    html += '  </div>';
    html += '</section>';
    return html;
  }

  function wireDialogueEvents(root, act) {
    root.querySelectorAll('[data-speak-line]').forEach(function (el) {
      el.addEventListener('click', function () {
        const parts = el.getAttribute('data-speak-line').split('-');
        const ln = act.scenes[Number(parts[0])].lines[Number(parts[1])];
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
        const els = Array.from(root.querySelectorAll('[data-speak-line^="' + sIdx + '-"]'));
        App.Audio.speakSequence(
          sc.lines.map(function (ln) { return { text: ln.en, voiceVariant: ln.voiceVariant }; }),
          function (idx) {
            els.forEach(function (e, i) { e.classList.toggle('speaking', i === idx); });
          },
          function () {
            els.forEach(function (e) { e.classList.remove('speaking'); });
          }
        );
      });
    });
  }

  function getOrderedBlankIds(items) {
    const ids = [];
    items.forEach(function (it) {
      it.parts.forEach(function (p) {
        if (typeof p !== 'string') ids.push(p.id);
      });
    });
    return ids;
  }

  /** Shared fill-in-the-blank card renderer (used in L1 Act 5 & L2 Act 5). */
  function renderFillBlankCard(title, subtitle, items, bank, ansObj, activeId, checked, prefix, ctx) {
    const orderedIds = getOrderedBlankIds(items);
    let html = '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + title + '</h3><div class="activity-sub">' + subtitle + '</div></div>';
    html += '    <button class="btn btn-outline btn-sm" id="' + prefix + '-reset">🔄 Làm lại</button>';
    html += '  </div>';

    html += '  <div class="word-bank" style="background:#f0f9ff;padding:10px;border-radius:14px;border:2px dashed #38bdf8;margin-bottom:14px;">';
    html += '    <span style="font-size:13px;font-weight:800;color:#0369a1;align-self:center;margin-right:4px;">Kho từ gợi ý (chạm để điền):</span>';
    bank.forEach(function (w) {
      html += '<button class="word-tile" data-' + prefix + '-bank="' + ctx.escapeHtml(w) + '">' + ctx.escapeHtml(w) + '</button>';
    });
    html += '  </div>';

    html += '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px;">';
    items.forEach(function (it, idx) {
      html += '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:12px;">';
      html += '  <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">';
      html += '    <img src="' + it.img + '" alt="" style="width:92px;height:68px;object-fit:cover;border-radius:10px;border:1px solid #cbd5e1;">';
      html += '    <div style="flex:1;">';
      html += '      <span class="badge badge-blue">Câu ' + (idx + 1) + '</span>';
      if (state.showVn && it.vn) html += '<div style="font-size:12px;color:#64748b;font-weight:700;margin-top:4px;">' + it.vn + '</div>';
      html += '    </div>';
      html += '    <button class="speak-btn" data-' + prefix + '-speak="' + idx + '">🔊</button>';
      html += '  </div>';
      html += '  <div style="font-size:17px;font-weight:800;line-height:2;">';
      it.parts.forEach(function (p) {
        if (typeof p === 'string') {
          html += '<span>' + ctx.escapeHtml(p) + '</span>';
        } else {
          const val = ansObj[p.id] || '';
          let cls = 'blank-slot';
          if (activeId === p.id) cls += ' active-blank';
          if (checked && val) {
            cls += (val === p.answer ? ' correct' : ' wrong');
          }
          html += '<button type="button" class="' + cls + '" data-' + prefix + '-slot="' + p.id + '">' + (val ? ctx.escapeHtml(val) : '_____') + '</button>';
        }
      });
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';

    html += '  <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">';
    html += '    <button class="btn btn-primary" id="' + prefix + '-check">📝 Chấm điểm bài điền từ</button>';
    if (checked) {
      let okCount = 0;
      items.forEach(function (it) {
        it.parts.forEach(function (p) {
          if (typeof p !== 'string' && ansObj[p.id] === p.answer) okCount++;
        });
      });
      html += '<span class="badge ' + (okCount === orderedIds.length ? 'badge-green' : 'badge-orange') + '">Kết quả: ' + okCount + '/' + orderedIds.length + ' ô đúng</span>';
    }
    html += '  </div>';
    html += '</section>';
    return html;
  }

  function wireFillBlankCard(root, items, ansObj, getActive, setActive, getChecked, setChecked, prefix, onComplete, rerender) {
    const orderedIds = getOrderedBlankIds(items);

    root.querySelectorAll('[data-' + prefix + '-slot]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const sid = btn.getAttribute('data-' + prefix + '-slot');
        if (ansObj[sid]) {
          ansObj[sid] = '';
        }
        setActive(sid);
        setChecked(false);
        rerender();
      });
    });

    root.querySelectorAll('[data-' + prefix + '-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const w = btn.getAttribute('data-' + prefix + '-bank');
        const cur = getActive() || orderedIds[0];
        ansObj[cur] = w;
        App.Audio.speak(w);
        setChecked(false);
        const nextEmpty = orderedIds.find(function (id) { return !ansObj[id]; });
        if (nextEmpty) setActive(nextEmpty);
        rerender();
      });
    });

    root.querySelectorAll('[data-' + prefix + '-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const it = items[Number(btn.getAttribute('data-' + prefix + '-speak'))];
        App.Audio.speak(it.speakFull);
      });
    });

    const resetBtn = root.querySelector('#' + prefix + '-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        orderedIds.forEach(function (id) { delete ansObj[id]; });
        setActive(orderedIds[0]);
        setChecked(false);
        rerender();
      });
    }

    const checkBtn = root.querySelector('#' + prefix + '-check');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        setChecked(true);
        let okCount = 0;
        items.forEach(function (it) {
          it.parts.forEach(function (p) {
            if (typeof p !== 'string' && ansObj[p.id] === p.answer) okCount++;
          });
        });
        if (okCount === orderedIds.length) {
          App.Audio.playFanfare();
          onComplete(okCount, orderedIds.length, true);
        } else {
          App.Audio.playTryAgain();
          onComplete(okCount, orderedIds.length, false);
        }
        rerender();
      });
    }
  }

  /* ================= LESSON 1 ================= */
  function renderLesson1(container, ctx) {
    const lesson = getUnit().lessons[0];
    const acts = lesson.activities;
    let html = '';

    html += renderGrammarTip(lesson);
    html += renderDialogueActivity(acts.act1, 'u12_l1_act1');

    // Act 2: Listen, point and say
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u12_l1_act2">✅ Đã luyện nói xong (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l1_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    html += '  <div class="pattern-banner">';
    html += '    <span>🗣️ Mẫu câu: <strong>' + acts.act2.patternQ + '</strong></span>';
    html += '    <span>💬 Trả lời: <strong>' + acts.act2.patternA + '</strong></span>';
    html += '  </div>';
    html += '  <div class="say-grid">';
    acts.act2.cards.forEach(function (c, i) {
      const isAct = state.l1Act2Active === i;
      html += '<div class="say-card ' + (isAct ? 'active' : '') + '" data-u12-l1-say="' + i + '">';
      html += '  <img src="' + c.img + '" alt="' + c.word + '">';
      html += '  <div class="word">' + c.label + '. ' + c.word + '</div>';
      html += '  <div style="font-size:13px;color:#64748b;font-weight:700;">' + c.ipa + (state.showVn ? ' • ' + c.vn : '') + '</div>';
      html += '</div>';
    });
    html += '  </div>';
    if (state.l1Act2Active !== null) {
      const ac = acts.act2.cards[state.l1Act2Active];
      html += '<div class="feedback-box ok"><div>🔊 Đang luyện: <strong>' + ac.q + '</strong> → <strong>' + ac.a + '</strong></div></div>';
    }
    html += '</section>';

    // Act 3: Let's talk hotspots
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u12_l1_act3">✅ Hoàn thành Let\'s talk (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="talk-stage">';
    html += '    <img src="' + acts.act3.img + '" alt="Family photo frame">';
    acts.act3.hotspots.forEach(function (hs) {
      const visited = state.l1TalkVisited[hs.id];
      const active = state.l1TalkCurrent && state.l1TalkCurrent.id === hs.id;
      html += '<button class="talk-hotspot ' + (visited ? 'visited' : '') + ' ' + (active ? 'active' : '') + '" style="left:' + hs.x + '%;top:' + hs.y + '%;" data-u12-hs="' + hs.id + '">' + hs.label + '</button>';
    });
    html += '  </div>';
    if (state.l1TalkCurrent) {
      html += '<div class="feedback-box info">';
      html += '  <div>🗣️ <strong>' + state.l1TalkCurrent.q + '</strong> — 💬 <strong>' + state.l1TalkCurrent.a + '</strong></div>';
      if (state.showVn) html += '<div style="font-weight:700;">' + state.l1TalkCurrent.vn + '</div>';
      html += '</div>';
    }
    html += '</section>';

    // Act 4: Listen and tick
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-l1-act4-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l1_act4_track', acts.act4.audioSrc, acts.act4.trackLabel);
    html += '  <div style="display:grid;gap:14px;">';
    acts.act4.items.forEach(function (it) {
      html += '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:12px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
      html += '    <strong>Câu ' + it.id + ': Chọn tranh đúng</strong>';
      html += '    <button class="speak-btn" data-u12-l1-a4-spk="' + it.id + '">🔊 Nghe câu ' + it.id + '</button>';
      html += '  </div>';
      html += '  <div class="option-grid">';
      it.options.forEach(function (opt) {
        const chosen = state.l1Act4Answers[it.id] === opt.key;
        let cls = 'option-btn';
        if (state.l1Act4Checked) {
          if (opt.key === it.answer) cls += ' correct';
          else if (chosen) cls += ' wrong';
        } else if (chosen) {
          cls += ' selected';
        }
        html += '<button class="' + cls + '" data-u12-l1-a4-pick="' + it.id + ':' + opt.key + '">';
        html += '  <img src="' + opt.img + '" alt="">';
        html += '  <span>' + opt.label + '</span>';
        html += '</button>';
      });
      html += '  </div>';
      if (state.l1Act4Checked) {
        const ok = state.l1Act4Answers[it.id] === it.answer;
        html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">' + (ok ? '✅ Chính xác! ' : '❌ Chưa đúng! ') + it.explain + '</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 5: Look, complete and read
    html += renderFillBlankCard(
      acts.act5.title,
      acts.act5.vnTitle,
      acts.act5.items,
      acts.act5.bank,
      state.l1Act5Answers,
      state.l1Act5Active,
      state.l1Act5Checked,
      'u12l1a5',
      ctx
    );

    // Act 6: Let's sing
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u12_l1_act6">✅ Đã hát xong (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l1_act6_track', acts.act6.audioSrc, acts.act6.trackLabel);
    html += '  <div class="scenes-grid">';
    acts.act6.stanzas.forEach(function (st, idx) {
      html += '<div class="scene-box" style="text-align:center;">';
      html += '  <img src="' + st.img + '" alt="" style="max-height:145px;object-fit:contain;margin:0 auto 10px;">';
      st.lines.forEach(function (line) {
        html += '<div style="font-size:16px;font-weight:800;line-height:1.7;color:#0f172a;">' + ctx.escapeHtml(line) + '</div>';
      });
      html += '  <button class="speak-btn" style="margin-top:8px;" data-u12-sing="' + idx + '">🎤 Đọc đoạn ' + (idx + 1) + '</button>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    // Events
    wireTrackBars(container, {
      u12_l1_act1_track: function () { App.Audio.speak("This is my mother. What's her job? She's a doctor. This is my father. What's his job? He's a teacher."); },
      u12_l1_act2_track: function () { App.Audio.speak("What's her job? She's a doctor. What's his job? He's a driver."); },
      u12_l1_act4_track: function () { App.Audio.speak(acts.act4.items[0].audioText + ' ' + acts.act4.items[1].audioText); },
      u12_l1_act6_track: function () { App.Audio.speak(acts.act6.stanzas.map(function (s) { return s.lines.join(' '); }).join(' ')); }
    });

    wireLearnButtons(container, ctx, 'Lesson 1', {
      u12_l1_act1: { name: 'SGK L1 Act 1: Look, listen and repeat', details: 'Nghe hội thoại hỏi nghề bố mẹ' },
      u12_l1_act2: { name: 'SGK L1 Act 2: Listen, point and say', details: 'Thực hành 4 nghề nghiệp doctor/driver/teacher/worker' },
      u12_l1_act3: { name: "SGK L1 Act 3: Let's talk", details: 'Hỏi nghề gia đình trong bức tranh' },
      u12_l1_act6: { name: "SGK L1 Act 6: Let's sing My mother and my father", details: 'Hát bài hát Lesson 1' }
    });

    wireDialogueEvents(container, acts.act1);

    container.querySelectorAll('[data-u12-l1-say]').forEach(function (card) {
      card.addEventListener('click', function () {
        const i = Number(card.getAttribute('data-u12-l1-say'));
        state.l1Act2Active = i;
        const c = acts.act2.cards[i];
        App.Audio.speakSequence([{ text: c.q, voiceVariant: 'B' }, { text: c.a, voiceVariant: 'A' }]);
        renderLesson1(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-hs]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const hs = acts.act3.hotspots.find(function (h) { return h.id === btn.getAttribute('data-u12-hs'); });
        if (!hs) return;
        state.l1TalkVisited[hs.id] = true;
        state.l1TalkCurrent = hs;
        App.Audio.speakSequence([{ text: hs.q, voiceVariant: 'B' }, { text: hs.a, voiceVariant: 'A' }]);
        renderLesson1(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-l1-a4-spk]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = acts.act4.items.find(function (x) { return String(x.id) === b.getAttribute('data-u12-l1-a4-spk'); });
        if (it) App.Audio.speak(it.audioText);
      });
    });

    container.querySelectorAll('[data-u12-l1-a4-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        const parts = b.getAttribute('data-u12-l1-a4-pick').split(':');
        state.l1Act4Answers[Number(parts[0])] = parts[1];
        state.l1Act4Checked = false;
        App.Audio.playClick();
        renderLesson1(container, ctx);
      });
    });

    container.querySelector('#u12-l1-act4-check').addEventListener('click', function () {
      state.l1Act4Checked = true;
      let sc = 0;
      acts.act4.items.forEach(function (it) { if (state.l1Act4Answers[it.id] === it.answer) sc++; });
      if (sc === acts.act4.items.length) {
        App.Audio.playFanfare();
        ctx.launchConfetti();
      } else {
        App.Audio.playTryAgain();
      }
      saveU12(ctx, 'Lesson 1', 'u12_l1_act4', 'SGK L1 Act 4: Listen and tick', 'Luyện tập', sc, acts.act4.items.length, 'Đúng ' + sc + '/' + acts.act4.items.length);
      renderLesson1(container, ctx);
    });

    wireFillBlankCard(
      container,
      acts.act5.items,
      state.l1Act5Answers,
      function () { return state.l1Act5Active; },
      function (v) { state.l1Act5Active = v; },
      function () { return state.l1Act5Checked; },
      function (v) { state.l1Act5Checked = v; },
      'u12l1a5',
      function (ok, total, perfect) {
        if (perfect) ctx.launchConfetti();
        saveU12(ctx, 'Lesson 1', 'u12_l1_act5', 'SGK L1 Act 5: Look, complete and read', 'Luyện tập', ok, total, 'Đúng ' + ok + '/' + total);
      },
      function () { renderLesson1(container, ctx); }
    );

    container.querySelectorAll('[data-u12-sing]').forEach(function (b) {
      b.addEventListener('click', function () {
        const idx = Number(b.getAttribute('data-u12-sing'));
        App.Audio.speak(acts.act6.stanzas[idx].lines.join(' '));
      });
    });
  }

  /* ================= LESSON 2 ================= */
  function renderLesson2(container, ctx) {
    const lesson = getUnit().lessons[1];
    const acts = lesson.activities;
    let html = '';

    html += renderGrammarTip(lesson);
    html += renderDialogueActivity(acts.act1, 'u12_l2_act1');

    // Act 2: Listen, point and say
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u12_l2_act2">✅ Đã luyện mẫu câu Yes/No (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l2_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    html += '  <div class="pattern-banner">';
    html += '    <span>❓ <strong>Is he / she a ...?</strong></span>';
    html += '    <span>✅ <strong>Yes, he / she is.</strong></span>';
    html += '    <span>❌ <strong>No, he / she isn\'t. He\'s / She\'s ...</strong></span>';
    html += '  </div>';
    html += '  <div class="say-grid">';
    acts.act2.cards.forEach(function (c, i) {
      const isAct = state.l2Act2Active === i;
      html += '<div class="say-card ' + (isAct ? 'active' : '') + '" data-u12-l2-say="' + i + '">';
      html += '  <img src="' + c.img + '" alt="">';
      html += '  <div class="word">' + c.label + '. ' + c.word + '</div>';
      html += '  <div style="font-size:13px;color:#64748b;font-weight:700;">' + c.ipa + (state.showVn ? ' • ' + c.vn : '') + '</div>';
      html += '</div>';
    });
    html += '  </div>';
    if (state.l2Act2Active !== null) {
      const ac = acts.act2.cards[state.l2Act2Active];
      html += '<div class="feedback-box ok"><div>🔊 <strong>' + ac.q + '</strong> → <strong>' + ac.a + '</strong></div></div>';
    }
    html += '</section>';

    // Act 3: Let's talk 4 job cards
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u12_l2_act3">✅ Hoàn thành Let\'s talk (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="say-grid">';
    acts.act3.cards.forEach(function (c) {
      const isAct = state.l2TalkActive === c.id;
      html += '<div class="say-card ' + (isAct ? 'active' : '') + '" style="cursor:default;">';
      html += '  <img src="' + c.img + '" alt="">';
      html += '  <div style="font-weight:900;font-size:15px;margin-bottom:8px;">' + c.label + '</div>';
      html += '  <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">';
      html += '    <button class="btn btn-green btn-sm" data-u12-t-yes="' + c.id + '">🔊 Hỏi Đúng (Yes)</button>';
      html += '    <button class="btn btn-orange btn-sm" data-u12-t-no="' + c.id + '">🔊 Hỏi Sai (No)</button>';
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    if (state.l2TalkActive) {
      const found = acts.act3.cards.find(function (x) { return x.id === state.l2TalkActive; });
      if (found) {
        const q = state.l2TalkMode === 'yes' ? found.yesQ : found.noQ;
        const a = state.l2TalkMode === 'yes' ? found.yesA : found.noA;
        html += '<div class="feedback-box info"><div>🗣️ <strong>' + q + '</strong> — 💬 <strong>' + a + '</strong></div></div>';
      }
    }
    html += '</section>';

    // Act 4: Listen and number
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-l2-a4-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l2_act4_track', acts.act4.audioSrc, acts.act4.trackLabel);
    html += '  <div class="say-grid">';
    acts.act4.pictures.forEach(function (pic) {
      const cur = state.l2Act4Answers[pic.key] || '';
      const ok = state.l2Act4Checked && cur === pic.answer;
      const err = state.l2Act4Checked && cur !== pic.answer;
      html += '<div style="background:#f8fafc;border:2px solid ' + (ok ? '#16a34a' : (err ? '#dc2626' : '#cbd5e1')) + ';border-radius:16px;padding:12px;text-align:center;">';
      html += '  <img src="' + pic.img + '" alt="" style="height:120px;margin:0 auto 8px;border-radius:10px;object-fit:cover;">';
      html += '  <div style="font-weight:800;font-size:14px;margin-bottom:8px;">Tranh ' + pic.label + '</div>';
      html += '  <div style="display:flex;gap:6px;justify-content:center;">';
      ['1', '2', '3', '4'].forEach(function (num) {
        const sel = cur === num;
        html += '<button class="btn btn-sm ' + (sel ? 'btn-primary' : 'btn-outline') + '" style="min-width:38px;padding:6px 10px;" data-u12-a4-num="' + pic.key + ':' + num + '">' + num + '</button>';
      });
      html += '  </div>';
      if (state.l2Act4Checked) {
        html += '<div style="margin-top:8px;font-size:12px;font-weight:800;color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✅ Đúng (' + pic.answer + ')' : '❌ Đáp án: ' + pic.answer) + '</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 5: Look, complete and read
    html += renderFillBlankCard(
      acts.act5.title,
      acts.act5.vnTitle,
      acts.act5.items,
      acts.act5.bank,
      state.l2Act5Answers,
      state.l2Act5Active,
      state.l2Act5Checked,
      'u12l2a5',
      ctx
    );

    // Act 6: Let's play: Clap for 'yes'
    const cg = state.clapGame;
    const rounds = acts.act6.rounds;
    html += '<section class="activity-card" style="background:linear-gradient(135deg,#fff7ed,#ffffff);border-color:#fdba74;">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <button class="btn btn-orange btn-sm" id="u12-clap-start">' + (cg.running ? '🔄 Chơi lại từ đầu' : '👏 Bắt đầu chơi (8 câu)') + '</button>';
    html += '  </div>';
    if (!cg.running && !cg.finished) {
      html += '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;">';
      html += '  <img src="' + acts.act6.img + '" alt="" style="max-height:175px;border-radius:14px;">';
      html += '  <div style="flex:1;min-width:220px;font-weight:700;color:#475569;">Luật chơi: Cô Hoa giơ tranh kèm 1 câu hỏi Tiếng Anh. Nếu đúng với tranh, bé bấm <strong>👏 Yes!</strong>; nếu không đúng, bấm <strong>🙅 No!</strong></div>';
      html += '</div>';
    } else if (cg.finished) {
      html += '<div style="text-align:center;padding:16px;">';
      html += '  <div style="font-size:40px;">🎉</div>';
      html += '  <div style="font-size:22px;font-weight:900;color:#ea580c;">Hoàn thành Clap for \'yes\'! Điểm: ' + cg.score + ' / ' + rounds.length + '</div>';
      html += '</div>';
    } else {
      const r = rounds[cg.idx];
      html += '<div style="text-align:center;background:#fff;padding:18px;border-radius:16px;border:2px solid #fed7aa;">';
      html += '  <div style="display:flex;justify-content:space-between;margin-bottom:10px;"><span class="badge badge-orange">Câu ' + (cg.idx + 1) + ' / ' + rounds.length + '</span><span class="badge badge-green">Điểm: ' + cg.score + '</span></div>';
      html += '  <img src="' + r.img + '" alt="" style="height:135px;margin:0 auto 10px;border-radius:12px;">';
      html += '  <div style="font-size:22px;font-weight:900;color:#0369a1;margin-bottom:12px;">“' + r.q + '” <button class="speak-btn" id="u12-clap-spk" style="margin-left:8px;">🔊</button></div>';
      html += '  <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;">';
      html += '    <button class="btn btn-green" style="min-width:150px;font-size:18px;" data-u12-clap-ans="yes">👏 Yes!</button>';
      html += '    <button class="btn btn-pink" style="min-width:150px;font-size:18px;background:#ef4444;color:#fff;" data-u12-clap-ans="no">🙅 No!</button>';
      html += '  </div>';
      if (cg.lastFeedback) {
        html += '<div class="feedback-box ' + (cg.lastFeedback.ok ? 'ok' : 'err') + '" style="margin-top:12px;">' + cg.lastFeedback.msg + '</div>';
      }
      html += '</div>';
    }
    html += '</section>';

    container.innerHTML = html;

    wireTrackBars(container, {
      u12_l2_act1_track: function () { App.Audio.speak("Is she a worker? Yes, she is. Is he a doctor? No, he isn't. He's a nurse."); },
      u12_l2_act2_track: function () { App.Audio.speak("Is he a cook? Yes, he is. Is she a farmer? No, she isn't. She's a nurse."); },
      u12_l2_act4_track: function () { App.Audio.speak(acts.act4.pictures.map(function (p) { return p.script; }).join(' ')); }
    });

    wireLearnButtons(container, ctx, 'Lesson 2', {
      u12_l2_act1: { name: 'SGK L2 Act 1: Look, listen and repeat', details: 'Học mẫu câu Is he / Is she ...?' },
      u12_l2_act2: { name: 'SGK L2 Act 2: Listen, point and say', details: 'Thực hành trả lời Yes/No về nghề nghiệp' },
      u12_l2_act3: { name: "SGK L2 Act 3: Let's talk", details: 'Hỏi đáp Yes/No với 4 nghề' }
    });

    wireDialogueEvents(container, acts.act1);

    container.querySelectorAll('[data-u12-l2-say]').forEach(function (card) {
      card.addEventListener('click', function () {
        const i = Number(card.getAttribute('data-u12-l2-say'));
        state.l2Act2Active = i;
        const c = acts.act2.cards[i];
        App.Audio.speakSequence([{ text: c.q, voiceVariant: 'B' }, { text: c.a, voiceVariant: 'A' }]);
        renderLesson2(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-t-yes]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-u12-t-yes');
        const c = acts.act3.cards.find(function (x) { return x.id === id; });
        state.l2TalkActive = id;
        state.l2TalkMode = 'yes';
        if (c) App.Audio.speakSequence([{ text: c.yesQ, voiceVariant: 'B' }, { text: c.yesA, voiceVariant: 'A' }]);
        renderLesson2(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-t-no]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-u12-t-no');
        const c = acts.act3.cards.find(function (x) { return x.id === id; });
        state.l2TalkActive = id;
        state.l2TalkMode = 'no';
        if (c) App.Audio.speakSequence([{ text: c.noQ, voiceVariant: 'B' }, { text: c.noA, voiceVariant: 'A' }]);
        renderLesson2(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-a4-num]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const parts = btn.getAttribute('data-u12-a4-num').split(':');
        state.l2Act4Answers[parts[0]] = parts[1];
        state.l2Act4Checked = false;
        App.Audio.playClick();
        renderLesson2(container, ctx);
      });
    });

    container.querySelector('#u12-l2-a4-check').addEventListener('click', function () {
      state.l2Act4Checked = true;
      let sc = 0;
      acts.act4.pictures.forEach(function (p) { if (state.l2Act4Answers[p.key] === p.answer) sc++; });
      if (sc === acts.act4.pictures.length) {
        App.Audio.playFanfare();
        ctx.launchConfetti();
      } else {
        App.Audio.playTryAgain();
      }
      saveU12(ctx, 'Lesson 2', 'u12_l2_act4', 'SGK L2 Act 4: Listen and number', 'Luyện tập', sc, acts.act4.pictures.length, 'Đúng ' + sc + '/4 tranh');
      renderLesson2(container, ctx);
    });

    wireFillBlankCard(
      container,
      acts.act5.items,
      state.l2Act5Answers,
      function () { return state.l2Act5Active; },
      function (v) { state.l2Act5Active = v; },
      function () { return state.l2Act5Checked; },
      function (v) { state.l2Act5Checked = v; },
      'u12l2a5',
      function (ok, total, perfect) {
        if (perfect) ctx.launchConfetti();
        saveU12(ctx, 'Lesson 2', 'u12_l2_act5', 'SGK L2 Act 5: Look, complete and read', 'Luyện tập', ok, total, 'Đúng ' + ok + '/' + total);
      },
      function () { renderLesson2(container, ctx); }
    );

    container.querySelector('#u12-clap-start').addEventListener('click', function () {
      App.Audio.playClick();
      state.clapGame = { running: true, idx: 0, score: 0, finished: false, lastFeedback: null, startTime: Date.now() };
      App.Audio.speak(rounds[0].q);
      renderLesson2(container, ctx);
    });

    const clapSpk = container.querySelector('#u12-clap-spk');
    if (clapSpk && cg.running && !cg.finished) {
      clapSpk.addEventListener('click', function () { App.Audio.speak(rounds[cg.idx].q); });
    }

    container.querySelectorAll('[data-u12-clap-ans]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pick = btn.getAttribute('data-u12-clap-ans');
        const cur = rounds[cg.idx];
        const ok = pick === cur.correct;
        if (ok) {
          cg.score++;
          App.Audio.playSuccess();
        } else {
          App.Audio.playTryAgain();
        }
        App.Audio.speak(cur.reply);
        cg.lastFeedback = { ok: ok, msg: (ok ? '✅ Chuẩn rồi! ' : '❌ Tiếc quá! ') + cur.reply };
        if (cg.idx + 1 >= rounds.length) {
          cg.finished = true;
          cg.running = false;
          App.Audio.playFanfare();
          ctx.launchConfetti();
          saveU12(ctx, 'Lesson 2', 'u12_l2_act6', "SGK L2 Act 6: Clap for 'yes'", 'Luyện tập', cg.score, rounds.length, 'Đúng ' + cg.score + '/' + rounds.length);
        } else {
          cg.idx++;
        }
        renderLesson2(container, ctx);
      });
    });
  }

  /* ================= LESSON 3 ================= */
  function renderLesson3(container, ctx) {
    const lesson = getUnit().lessons[2];
    const acts = lesson.activities;
    let html = '';

    html += renderGrammarTip(lesson);

    // Act 1: Phonics er / or
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act1.title + '</h3><div class="activity-sub">' + acts.act1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u12_l3_act1">✅ Đã luyện ngữ âm (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l3_act1_track', acts.act1.audioSrc, acts.act1.trackLabel);
    html += '  <div class="scenes-grid">';
    acts.act1.items.forEach(function (ph, i) {
      html += '<div class="scene-box" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">';
      html += '  <div>';
      html += '    <span class="badge badge-pink">Âm -' + ph.sound + '</span>';
      html += '    <div style="font-size:24px;font-weight:900;color:#0284c7;margin:6px 0 2px;">' + ph.word + ' <span style="font-size:14px;color:#64748b;">' + ph.ipa + '</span></div>';
      html += '    <div style="font-size:17px;font-weight:800;">' + ph.sentence + '</div>';
      if (state.showVn) html += '<div style="font-size:13px;color:#64748b;font-weight:700;">' + ph.vn + '</div>';
      html += '  </div>';
      html += '  <button class="speak-btn" data-u12-ph="' + i + '">🔊 Đọc</button>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 2: Listen and circle
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-l3-a2-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l3_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    acts.act2.items.forEach(function (it) {
      html += '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px;margin-bottom:10px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>Câu ' + it.id + '</strong><button class="speak-btn" data-u12-l3-a2-spk="' + it.id + '">🔊 Nghe câu ' + it.id + '</button></div>';
      html += '  <div class="option-grid">';
      ['a', 'b'].forEach(function (k) {
        const picked = state.l3Act2Answers[it.id] === k;
        let cls = 'option-btn';
        if (state.l3Act2Checked) {
          if (k === it.answer) cls += ' correct';
          else if (picked) cls += ' wrong';
        } else if (picked) {
          cls += ' selected';
        }
        html += '<button class="' + cls + '" data-u12-l3-a2-pick="' + it.id + ':' + k + '">' + it[k] + '</button>';
      });
      html += '  </div>';
      if (state.l3Act2Checked) {
        const ok = state.l3Act2Answers[it.id] === it.answer;
        html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">' + (ok ? '✅ Đúng rồi! ' : '❌ Chưa đúng! ') + it.explain + '</div>';
      }
      html += '</div>';
    });
    html += '</section>';

    // Act 3: Let's chant
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u12_l3_act3">✅ Đã đọc nhịp điệu (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u12_l3_act3_track', acts.act3.audioSrc, acts.act3.trackLabel);
    html += '  <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">';
    html += '    <img src="' + acts.act3.img + '" alt="" style="max-height:200px;border-radius:14px;">';
    html += '    <div style="flex:1;min-width:250px;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;">';
    acts.act3.columns.forEach(function (col, cIdx) {
      html += '<div style="background:#f8fafc;padding:12px;border-radius:14px;border:2px solid #bae6fd;">';
      col.forEach(function (ln) {
        html += '<div style="font-size:16px;font-weight:800;line-height:1.7;">' + ctx.escapeHtml(ln) + '</div>';
      });
      html += '<button class="speak-btn" style="margin-top:8px;" data-u12-chant="' + cIdx + '">🔊 Đọc đoạn ' + (cIdx + 1) + '</button>';
      html += '</div>';
    });
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    // Act 4: Read and complete table
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="btn btn-outline btn-sm" id="u12-l3-a4-reset">🔄 Làm lại</button>';
    html += '  </div>';
    html += '  <div class="scenes-grid" style="margin-bottom:14px;">';
    acts.act4.passages.forEach(function (p, i) {
      html += '<div class="scene-box">';
      html += '  <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">';
      html += '    <img src="' + p.img + '" alt="" style="width:52px;height:52px;border-radius:50%;object-fit:cover;">';
      html += '    <strong>Bài giới thiệu của ' + p.name + '</strong>';
      html += '    <button class="speak-btn" style="margin-left:auto;" data-u12-l3-p="' + i + '">🔊 Nghe</button>';
      html += '  </div>';
      html += '  <div style="font-size:15px;font-weight:700;line-height:1.6;">' + ctx.escapeHtml(p.text) + '</div>';
      if (state.showVn) html += '<div style="font-size:13px;color:#64748b;margin-top:6px;">' + ctx.escapeHtml(p.vn) + '</div>';
      html += '</div>';
    });
    html += '  </div>';

    html += '  <div class="word-bank" style="background:#f0f9ff;padding:10px;border-radius:14px;border:2px dashed #38bdf8;margin-bottom:14px;">';
    html += '    <span style="font-size:13px;font-weight:800;color:#0369a1;align-self:center;">Chọn từ điền vào bảng:</span>';
    acts.act4.bank.forEach(function (w) {
      html += '<button class="word-tile" data-u12-l3-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';

    function renderTblSlot(bid, num) {
      const val = state.l3Act4Answers[bid] || '';
      const def = acts.act4.blanks.find(function (b) { return b.id === bid; });
      let cls = 'blank-slot';
      if (state.l3Act4Active === bid) cls += ' active-blank';
      if (state.l3Act4Checked && val) cls += (val === def.answer ? ' correct' : ' wrong');
      return '(' + num + ') <button type="button" class="' + cls + '" data-u12-l3-slot="' + bid + '">' + (val || '_____') + '</button>';
    }

    html += '  <div class="table-wrap"><table class="family-table">';
    html += '    <thead><tr><th>Thành viên</th><th>mother</th><th>father</th><th>brother</th><th>sister</th></tr></thead>';
    html += '    <tbody>';
    html += '      <tr><td><strong>Minh</strong></td><td>doctor</td><td>' + renderTblSlot('r1', 1) + '</td><td>x</td><td>' + renderTblSlot('r2', 2) + '</td></tr>';
    html += '      <tr><td><strong>Mary</strong></td><td>' + renderTblSlot('r3', 3) + '</td><td>' + renderTblSlot('r4', 4) + '</td><td>pupil</td><td>x</td></tr>';
    html += '    </tbody>';
    html += '  </table></div>';
    html += '  <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">';
    html += '    <button class="btn btn-primary" id="u12-l3-a4-check">📝 Chấm điểm bảng thông tin</button>';
    if (state.l3Act4Checked) {
      let ok = 0;
      acts.act4.blanks.forEach(function (b) { if (state.l3Act4Answers[b.id] === b.answer) ok++; });
      html += '<span class="badge ' + (ok === 4 ? 'badge-green' : 'badge-orange') + '">Kết quả: ' + ok + '/4 ô đúng</span>';
    }
    html += '  </div>';
    html += '</section>';

    // Act 5: Let's write + Act 6: Project
    const jobsList = ['a doctor', 'a teacher', 'a driver', 'a worker', 'a cook', 'a farmer', 'a singer', 'a nurse'];
    const writtenPara = 'This is a photo of my family. My mother is ' + state.l3Write.motherJob + '. My father is ' + state.l3Write.fatherJob + '. I am ' + state.l3Write.selfJob + '.';
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act5.title + '</h3><div class="activity-sub">' + acts.act5.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="u12-l3-a5-save">💾 Lưu bài viết (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px;">';
    html += '    <div><label style="font-weight:800;font-size:13px;">Nghề của mẹ (My mother is ...):</label><select class="text-input" id="u12-w-mom">' + jobsList.map(function (j) { return '<option value="' + j + '"' + (state.l3Write.motherJob === j ? ' selected' : '') + '>' + j + '</option>'; }).join('') + '</select></div>';
    html += '    <div><label style="font-weight:800;font-size:13px;">Nghề của bố (My father is ...):</label><select class="text-input" id="u12-w-dad">' + jobsList.map(function (j) { return '<option value="' + j + '"' + (state.l3Write.fatherJob === j ? ' selected' : '') + '>' + j + '</option>'; }).join('') + '</select></div>';
    html += '    <div><label style="font-weight:800;font-size:13px;">Còn em là:</label><input class="text-input" id="u12-w-self" value="' + ctx.escapeHtml(state.l3Write.selfJob) + '"></div>';
    html += '  </div>';
    html += '  <div class="feedback-box ok" style="flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">';
    html += '    <span style="font-size:16px;">✍️ ' + ctx.escapeHtml(writtenPara) + '</span>';
    html += '    <button class="speak-btn" id="u12-w-spk">🔊 Nghe máy đọc bài viết</button>';
    html += '  </div>';
    html += '</section>';

    const projSpeech = "Here is my parents' jobs poster. My mother is " + state.l3Write.motherJob + ". My father is " + state.l3Write.fatherJob + ". I am " + state.l3Write.selfJob + ".";
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="u12-l3-a6-save">🎤 Hoàn thành dự án (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">';
    html += '    <img src="' + acts.act6.img + '" alt="Project My parents jobs" style="max-height:220px;border-radius:14px;">';
    html += '    <div style="flex:1;min-width:240px;background:#fff7ed;border:2px solid #fdba74;border-radius:16px;padding:14px;">';
    html += '      <div style="font-weight:900;color:#9a3412;margin-bottom:6px;">🎯 Bài thuyết trình sơ đồ của bé:</div>';
    html += '      <div style="font-size:15px;font-weight:700;line-height:1.6;">' + ctx.escapeHtml(projSpeech) + '</div>';
    html += '      <button class="speak-btn" style="margin-top:10px;" id="u12-proj-spk">🔊 Luyện nói thuyết trình</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    wireTrackBars(container, {
      u12_l3_act1_track: function () { App.Audio.speak('mother. My mother is a teacher. doctor. My father is a doctor.'); },
      u12_l3_act2_track: function () { App.Audio.speak(acts.act2.items.map(function (i) { return i.audioText; }).join(' ')); },
      u12_l3_act3_track: function () { App.Audio.speak(acts.act3.columns[0].join(' ') + ' ' + acts.act3.columns[1].join(' ')); }
    });

    wireLearnButtons(container, ctx, 'Lesson 3', {
      u12_l3_act1: { name: 'SGK L3 Act 1: Phonics er / or', details: 'Luyện phát âm mother, teacher, doctor' },
      u12_l3_act3: { name: "SGK L3 Act 3: Let's chant", details: 'Đọc nhịp điệu gia đình & nghề nghiệp' }
    });

    container.querySelectorAll('[data-u12-ph]').forEach(function (b) {
      b.addEventListener('click', function () {
        const ph = acts.act1.items[Number(b.getAttribute('data-u12-ph'))];
        App.Audio.speak(ph.word + '. ' + ph.sentence);
      });
    });

    container.querySelectorAll('[data-u12-l3-a2-spk]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = acts.act2.items.find(function (x) { return String(x.id) === b.getAttribute('data-u12-l3-a2-spk'); });
        if (it) App.Audio.speak(it.audioText);
      });
    });

    container.querySelectorAll('[data-u12-l3-a2-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        const parts = b.getAttribute('data-u12-l3-a2-pick').split(':');
        state.l3Act2Answers[Number(parts[0])] = parts[1];
        state.l3Act2Checked = false;
        App.Audio.playClick();
        renderLesson3(container, ctx);
      });
    });

    container.querySelector('#u12-l3-a2-check').addEventListener('click', function () {
      state.l3Act2Checked = true;
      let sc = 0;
      acts.act2.items.forEach(function (it) { if (state.l3Act2Answers[it.id] === it.answer) sc++; });
      if (sc === 2) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Lesson 3', 'u12_l3_act2', 'SGK L3 Act 2: Listen and circle', 'Luyện tập', sc, 2, 'Đúng ' + sc + '/2');
      renderLesson3(container, ctx);
    });

    container.querySelectorAll('[data-u12-chant]').forEach(function (b) {
      b.addEventListener('click', function () {
        App.Audio.speak(acts.act3.columns[Number(b.getAttribute('data-u12-chant'))].join(' '));
      });
    });

    container.querySelectorAll('[data-u12-l3-p]').forEach(function (b) {
      b.addEventListener('click', function () {
        App.Audio.speak(acts.act4.passages[Number(b.getAttribute('data-u12-l3-p'))].text);
      });
    });

    container.querySelectorAll('[data-u12-l3-slot]').forEach(function (b) {
      b.addEventListener('click', function () {
        const bid = b.getAttribute('data-u12-l3-slot');
        if (state.l3Act4Answers[bid]) state.l3Act4Answers[bid] = '';
        state.l3Act4Active = bid;
        state.l3Act4Checked = false;
        App.Audio.playClick();
        renderLesson3(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-l3-bank]').forEach(function (b) {
      b.addEventListener('click', function () {
        const w = b.getAttribute('data-u12-l3-bank');
        const cur = state.l3Act4Active || 'r1';
        state.l3Act4Answers[cur] = w;
        App.Audio.speak(w);
        const ids = ['r1', 'r2', 'r3', 'r4'];
        const nextEmpty = ids.find(function (id) { return !state.l3Act4Answers[id]; });
        if (nextEmpty) state.l3Act4Active = nextEmpty;
        state.l3Act4Checked = false;
        renderLesson3(container, ctx);
      });
    });

    container.querySelector('#u12-l3-a4-reset').addEventListener('click', function () {
      state.l3Act4Answers = {};
      state.l3Act4Active = 'r1';
      state.l3Act4Checked = false;
      renderLesson3(container, ctx);
    });

    container.querySelector('#u12-l3-a4-check').addEventListener('click', function () {
      state.l3Act4Checked = true;
      let sc = 0;
      acts.act4.blanks.forEach(function (b) { if (state.l3Act4Answers[b.id] === b.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Lesson 3', 'u12_l3_act4', 'SGK L3 Act 4: Read and complete', 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderLesson3(container, ctx);
    });

    container.querySelector('#u12-w-mom').addEventListener('change', function (e) { state.l3Write.motherJob = e.target.value; renderLesson3(container, ctx); });
    container.querySelector('#u12-w-dad').addEventListener('change', function (e) { state.l3Write.fatherJob = e.target.value; renderLesson3(container, ctx); });
    container.querySelector('#u12-w-self').addEventListener('input', function (e) { state.l3Write.selfJob = e.target.value; });
    container.querySelector('#u12-w-spk').addEventListener('click', function () { App.Audio.speak(writtenPara); });
    container.querySelector('#u12-l3-a5-save').addEventListener('click', function () {
      App.Audio.playSuccess();
      ctx.launchConfetti();
      saveU12(ctx, 'Lesson 3', 'u12_l3_act5', "SGK L3 Act 5: Let's write", 'Học', 1, 1, writtenPara);
    });
    container.querySelector('#u12-proj-spk').addEventListener('click', function () { App.Audio.speak(projSpeech); });
    container.querySelector('#u12-l3-a6-save').addEventListener('click', function () {
      App.Audio.playSuccess();
      ctx.launchConfetti();
      saveU12(ctx, 'Lesson 3', 'u12_l3_act6', 'SGK L3 Act 6: Project My parents\' jobs', 'Học', 1, 1, projSpeech);
    });
  }

  /* ================= WORKBOOK (SBT) ================= */
  function renderMatchPairsSbt(title, sub, leftItems, rightItems, ansObj, activeLeft, checked, prefix, hasImgs, ctx) {
    let html = '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + title + '</h3><div class="activity-sub">' + sub + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="' + prefix + '-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;">';

    html += '    <div style="display:grid;gap:8px;">';
    leftItems.forEach(function (l) {
      const chosen = ansObj[l.id] || '';
      const isAct = String(activeLeft) === String(l.id);
      let cls = 'option-btn';
      if (checked) {
        cls += chosen === l.answer ? ' correct' : ' wrong';
      } else if (isAct) {
        cls += ' selected';
      }
      html += '<button class="' + cls + '" style="justify-content:space-between;" data-' + prefix + '-l="' + l.id + '">';
      html += '  <span>' + ctx.escapeHtml(l.text) + '</span>';
      html += '  <span class="badge ' + (chosen ? 'badge-blue' : 'badge-gray') + '">' + (chosen ? '→ ' + chosen : 'Chọn...') + '</span>';
      html += '</button>';
    });
    html += '    </div>';

    html += '    <div style="display:grid;gap:8px;">';
    rightItems.forEach(function (r) {
      html += '<button class="option-btn" data-' + prefix + '-r="' + r.key + '">';
      if (hasImgs && r.img) html += '<img src="' + r.img + '" alt="">';
      html += '  <span>' + ctx.escapeHtml(r.label || r.text) + '</span>';
      html += '</button>';
    });
    html += '    </div>';

    html += '  </div>';
    if (checked) {
      let ok = 0;
      leftItems.forEach(function (l) { if (ansObj[l.id] === l.answer) ok++; });
      html += '<div class="feedback-box ' + (ok === leftItems.length ? 'ok' : 'err') + '" style="margin-top:12px;">Kết quả: ' + ok + '/' + leftItems.length + ' câu nối đúng!</div>';
    }
    html += '</section>';
    return html;
  }

  function wireMatchPairsSbt(root, leftItems, ansObj, getActive, setActive, setChecked, prefix, onCheck, rerender) {
    root.querySelectorAll('[data-' + prefix + '-l]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const raw = btn.getAttribute('data-' + prefix + '-l');
        setActive(typeof leftItems[0].id === 'number' ? Number(raw) : raw);
        setChecked(false);
        rerender();
      });
    });
    root.querySelectorAll('[data-' + prefix + '-r]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const k = btn.getAttribute('data-' + prefix + '-r');
        const cur = getActive();
        ansObj[cur] = k;
        setChecked(false);
        const nextUn = leftItems.find(function (l) { return !ansObj[l.id]; });
        if (nextUn) setActive(nextUn.id);
        rerender();
      });
    });
    root.querySelector('#' + prefix + '-check').addEventListener('click', function () {
      setChecked(true);
      let ok = 0;
      leftItems.forEach(function (l) { if (ansObj[l.id] === l.answer) ok++; });
      if (ok === leftItems.length) App.Audio.playFanfare(); else App.Audio.playTryAgain();
      onCheck(ok, leftItems.length);
      rerender();
    });
  }

  function renderWorkbook(container, ctx) {
    const wb = getUnit().workbook;
    let html = '';

    html += '<div class="feedback-box info" style="margin-top:0;margin-bottom:16px;"><strong>📓 ' + wb.pages + '</strong> — Tất cả bài tập được chấm tự động theo Đáp án chính thức của Sách Bài Tập.</div>';

    // A1
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.a1.title + '</h3><div class="activity-sub">' + wb.a1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-sbt-a1-check">📝 Chấm điểm A1</button>';
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    wb.a1.items.forEach(function (it) {
      const picked = state.sbtA1Answers[it.id] || '';
      const ok = state.sbtA1Checked && picked === it.answer;
      const err = state.sbtA1Checked && picked !== it.answer;
      html += '<div class="scene-box" style="text-align:center;">';
      html += '  <div style="font-size:28px;font-weight:900;color:#0284c7;margin-bottom:8px;">' + it.prefix + '<span style="color:' + (ok ? '#16a34a' : (err ? '#dc2626' : '#ea580c')) + ';text-decoration:underline;">' + (picked || '__') + '</span>' + it.suffix + '</div>';
      html += '  <div style="display:flex;justify-content:center;gap:10px;margin-bottom:8px;">';
      it.options.forEach(function (op) {
        html += '<button class="btn btn-sm ' + (picked === op ? 'btn-primary' : 'btn-outline') + '" data-u12-a1="' + it.id + ':' + op + '">' + op + '</button>';
      });
      html += '    <button class="speak-btn" data-u12-a1-spk="' + it.full + '">🔊</button>';
      html += '  </div>';
      if (state.showVn) html += '<div style="font-size:13px;color:#64748b;font-weight:700;">' + it.full + ' (' + it.vn + ')</div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // A2: Interactive 7x8 Word Search
    const foundCellSet = {};
    wb.a2.words.forEach(function (w) {
      if (state.sbtA2Found[w.word]) {
        w.cells.forEach(function (rc) { foundCellSet[rc[0] + ',' + rc[1]] = true; });
      }
    });
    const foundCount = Object.keys(state.sbtA2Found).length;

    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.a2.title + '</h3><div class="activity-sub">' + wb.a2.vnTitle + ' (Chạm chữ cái đầu rồi chạm chữ cái cuối của từ!)</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-outline btn-sm" id="u12-ws-hint">💡 Gợi ý 1 từ</button>';
    html += '      <button class="btn btn-green btn-sm" id="u12-ws-save">💾 Lưu (' + foundCount + '/5)</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="ws-board-wrap">';
    html += '    <div class="ws-grid">';
    wb.a2.grid.forEach(function (row, rIdx) {
      row.forEach(function (ch, cIdx) {
        const key = rIdx + ',' + cIdx;
        const isStart = state.sbtA2Start && state.sbtA2Start[0] === rIdx && state.sbtA2Start[1] === cIdx;
        const isFound = !!foundCellSet[key];
        html += '<button class="ws-cell ' + (isFound ? 'is-found' : '') + ' ' + (isStart ? 'is-start' : '') + '" data-ws-cell="' + key + '">' + ch + '</button>';
      });
    });
    html += '    </div>';
    html += '    <div>';
    html += '      <div style="font-weight:900;color:#0369a1;margin-bottom:8px;">Danh sách 5 nghề cần tìm (' + foundCount + '/5):</div>';
    html += '      <div style="display:grid;gap:8px;margin-bottom:12px;">';
    wb.a2.words.forEach(function (w) {
      const done = !!state.sbtA2Found[w.word];
      html += '<div style="padding:8px 12px;border-radius:12px;border:2px solid ' + (done ? '#16a34a' : '#e2e8f0') + ';background:' + (done ? '#dcfce7' : '#f8fafc') + ';display:flex;justify-content:space-between;font-weight:800;">';
      html += '  <span>' + w.emoji + ' ' + (done ? w.word : '????? (' + w.word.length + ' chữ cái)') + ' – ' + w.vn + '</span>';
      html += '  <span>' + (done ? '✅ Đã tìm thấy' : '⏳ Chưa tìm') + '</span>';
      html += '</div>';
    });
    html += '      </div>';
    html += '      <div style="font-size:13px;color:#64748b;font-weight:700;">💡 Mẹo: Có 3 từ nằm ngang (doctor, teacher, nurse) và 2 từ nằm dọc (worker, driver). Chạm chữ cái đầu (ví dụ <strong>d</strong>) rồi chạm chữ cái cuối (<strong>r</strong>)!</div>';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    // A3, B1, B2 matching
    html += renderMatchPairsSbt(wb.a3.title, wb.a3.vnTitle, wb.a3.left, wb.a3.right, state.sbtA3Answers, state.sbtA3Active, state.sbtA3Checked, 'u12a3', true, ctx);
    html += renderMatchPairsSbt(wb.b1.title, wb.b1.vnTitle, wb.b1.left, wb.b1.right, state.sbtB1Answers, state.sbtB1Active, state.sbtB1Checked, 'u12b1', false, ctx);
    html += renderMatchPairsSbt(wb.b2.title, wb.b2.vnTitle, wb.b2.left, wb.b2.right, state.sbtB2Answers, state.sbtB2Active, state.sbtB2Checked, 'u12b2', false, ctx);

    // B3: Make sentences
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.b3.title + '</h3><div class="activity-sub">' + wb.b3.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-b3-check">📝 Chấm điểm B3</button>';
    html += '  </div>';
    wb.b3.items.forEach(function (it, idx) {
      const built = state.sbtB3Built[it.id] || [];
      const builtText = built.join(' ');
      const noPunct = builtText + (it.answer.endsWith('?') ? '?' : '.');
      const ok = state.sbtB3Checked && (noPunct === it.answer || builtText === it.answer);
      const remaining = it.tokens.filter(function (t) { return built.indexOf(t) === -1; });
      html += '<div style="background:#f8fafc;border:2px solid ' + (state.sbtB3Checked ? (ok ? '#16a34a' : '#dc2626') : '#e2e8f0') + ';border-radius:14px;padding:12px;margin-bottom:10px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>Câu ' + (idx + 1) + ': ' + (state.showVn ? it.vn : '') + '</strong><button class="btn btn-outline btn-sm" data-u12-b3-clr="' + it.id + '">🧹 Xếp lại</button></div>';
      html += '  <div style="min-height:44px;padding:8px;border-radius:10px;border:2px dashed #93c5fd;background:#fff;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">';
      if (!built.length) html += '<span style="color:#94a3b8;font-size:13px;font-weight:700;">Chạm từng từ bên dưới...</span>';
      built.forEach(function (t, ti) {
        html += '<button class="word-tile active-tile" data-u12-b3-rem="' + it.id + ':' + ti + '">' + ctx.escapeHtml(t) + '</button>';
      });
      html += '  </div>';
      html += '  <div class="word-bank" style="min-height:0;margin-bottom:0;">';
      remaining.forEach(function (t) {
        html += '<button class="word-tile" data-u12-b3-add="' + it.id + '" data-tok="' + ctx.escapeHtml(t) + '">' + ctx.escapeHtml(t) + '</button>';
      });
      html += '  </div>';
      if (state.sbtB3Checked) {
        html += '<div style="margin-top:6px;font-size:13px;font-weight:800;color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✅ Chính xác: ' + it.answer : '❌ Đáp án: ' + it.answer) + ' <button class="speak-btn" data-u12-b3-spk="' + ctx.escapeHtml(it.answer) + '">🔊</button></div>';
      }
      html += '</div>';
    });
    html += '</section>';

    // C: Speaking
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.c1.title + '</h3><div class="activity-sub">' + wb.c1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-sbt-c-check">📝 Chấm điểm Speaking</button>';
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    wb.c1.items.forEach(function (it) {
      const picked = state.sbtCAnswers[it.id] || '';
      const ok = state.sbtCChecked && picked === it.answer;
      const err = state.sbtCChecked && picked !== it.answer;
      html += '<div class="scene-box">';
      html += '  <img src="' + it.img + '" alt="" style="max-height:175px;object-fit:contain;margin:0 auto 10px;">';
      html += '  <div style="font-weight:800;font-size:15px;">🗣️ ' + it.q + '</div>';
      html += '  <div style="font-weight:900;font-size:16px;color:#0284c7;margin:4px 0 8px;">💬 ' + it.prefix + '<span style="color:' + (ok ? '#16a34a' : (err ? '#dc2626' : '#ea580c')) + ';">' + (picked || '_____') + '</span>' + it.suffix + '</div>';
      html += '  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">';
      it.options.forEach(function (op) {
        html += '<button class="btn btn-sm ' + (picked === op ? 'btn-primary' : 'btn-outline') + '" data-u12-c-pick="' + it.id + '" data-val="' + ctx.escapeHtml(op) + '">' + ctx.escapeHtml(op) + '</button>';
      });
      html += '    <button class="speak-btn" data-u12-c-spk="' + ctx.escapeHtml(it.full) + '">🔊 Đọc</button>';
      html += '  </div>';
      if (state.showVn) html += '<div style="font-size:12px;color:#64748b;font-weight:700;">' + it.vn + '</div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // D1: Read and complete (5 blanks)
    function renderD1Slot(bid, num) {
      const val = state.sbtD1Answers[bid] || '';
      const def = wb.d1.blanks.find(function (b) { return b.id === bid; });
      let cls = 'blank-slot';
      if (state.sbtD1Active === bid) cls += ' active-blank';
      if (state.sbtD1Checked && val) cls += (val === def.answer ? ' correct' : ' wrong');
      return '(' + num + ') <button type="button" class="' + cls + '" data-u12-d1-slot="' + bid + '">' + (val || '_____') + '</button>';
    }
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.d1.title + '</h3><div class="activity-sub">' + wb.d1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-outline btn-sm" id="u12-d1-reset">🔄 Làm lại</button>';
    html += '  </div>';
    html += '  <div class="word-bank" style="background:#f0f9ff;padding:10px;border-radius:14px;border:2px dashed #38bdf8;margin-bottom:14px;">';
    wb.d1.bank.forEach(function (w) {
      html += '<button class="word-tile" data-u12-d1-bank="' + ctx.escapeHtml(w) + '">' + ctx.escapeHtml(w) + '</button>';
    });
    html += '  </div>';
    html += '  <div class="scenes-grid">';
    html += '    <div class="scene-box">';
    html += '      <img src="' + wb.d1.p1Img + '" alt="" style="max-height:130px;object-fit:contain;margin:0 auto 10px;">';
    html += '      <div style="font-size:16px;font-weight:800;line-height:2;">This is my family. My mother is a ' + renderD1Slot('d1_1', 1) + '. My father ' + renderD1Slot('d1_2', 2) + ' a teacher. I am a ' + renderD1Slot('d1_3', 3) + '.</div>';
    html += '      <button class="speak-btn" style="margin-top:8px;" data-u12-d1-spk="1">🔊 Nghe đoạn 1</button>';
    html += '    </div>';
    html += '    <div class="scene-box">';
    html += '      <img src="' + wb.d1.p2Img + '" alt="" style="max-height:130px;object-fit:contain;margin:0 auto 10px;">';
    html += '      <div style="font-size:16px;font-weight:800;line-height:2;">This is my family. My ' + renderD1Slot('d1_4', 4) + ' is a cook. My father is ' + renderD1Slot('d1_5', 5) + '. I am a pupil, too.</div>';
    html += '      <button class="speak-btn" style="margin-top:8px;" data-u12-d1-spk="2">🔊 Nghe đoạn 2</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div style="margin-top:12px;"><button class="btn btn-primary" id="u12-d1-check">📝 Chấm điểm D1</button></div>';
    html += '</section>';

    // D2: Read and circle True or False
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.d2.title + '</h3><div class="activity-sub">' + wb.d2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-d2-check">📝 Chấm điểm D2</button>';
    html += '  </div>';
    html += '  <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-bottom:14px;">';
    html += '    <img src="' + wb.d2.img + '" alt="" style="max-height:165px;border-radius:14px;">';
    html += '    <div style="flex:1;min-width:240px;background:#fff7ed;padding:14px;border-radius:14px;border:2px solid #fdba74;">';
    html += '      <div style="font-size:16px;font-weight:800;line-height:1.6;">' + ctx.escapeHtml(wb.d2.passage) + '</div>';
    html += '      <button class="speak-btn" style="margin-top:8px;" id="u12-d2-spk">🔊 Nghe bài đọc bạn Ben</button>';
    html += '    </div>';
    html += '  </div>';
    wb.d2.items.forEach(function (it) {
      const picked = state.sbtD2Answers[it.id] || '';
      html += '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;background:#f8fafc;border-radius:12px;border:2px solid #e2e8f0;margin-bottom:8px;">';
      html += '  <strong style="font-size:15px;">' + ctx.escapeHtml(it.statement) + '</strong>';
      html += '  <div style="display:flex;gap:8px;">';
      ['True', 'False'].forEach(function (tf) {
        let cls = 'btn btn-sm ';
        if (state.sbtD2Checked) {
          if (tf === it.answer) cls += 'btn-green';
          else if (picked === tf) cls += 'btn-pink';
          else cls += 'btn-outline';
        } else {
          cls += picked === tf ? 'btn-primary' : 'btn-outline';
        }
        html += '<button class="' + cls + '" data-u12-d2="' + it.id + ':' + tf + '">' + tf + '</button>';
      });
      html += '  </div>';
      if (state.sbtD2Checked) {
        const ok = picked === it.answer;
        html += '<div style="width:100%;font-size:13px;font-weight:700;color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✅ Đúng! ' : '❌ Chưa đúng! ') + it.explain + '</div>';
      }
      html += '</div>';
    });
    html += '</section>';

    // E1: Look and write
    function renderE1Slot(bid, num, letterPrefix) {
      const val = state.sbtE1Answers[bid] || '';
      const def = wb.e1.blanks.find(function (b) { return b.id === bid; });
      let cls = 'blank-slot';
      if (state.sbtE1Active === bid) cls += ' active-blank';
      if (state.sbtE1Checked && val) cls += (val === def.answer ? ' correct' : ' wrong');
      return '(' + num + ') <button type="button" class="' + cls + '" data-u12-e1-slot="' + bid + '">' + (val || letterPrefix + '_____') + '</button>';
    }
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.e1.title + '</h3><div class="activity-sub">' + wb.e1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u12-e1-check">📝 Chấm điểm E1</button>';
    html += '  </div>';
    html += '  <div class="word-bank" style="background:#f0f9ff;padding:10px;border-radius:14px;border:2px dashed #38bdf8;margin-bottom:14px;">';
    wb.e1.bank.forEach(function (w) {
      html += '<button class="word-tile" data-u12-e1-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div style="font-size:17px;font-weight:800;line-height:2.2;background:#f8fafc;padding:16px;border-radius:14px;border:2px solid #cbd5e1;">';
    html += '    My name is Linh. This is my ' + renderE1Slot('e1_1', 1, 'f') + ' <img src="' + wb.e1.imgs.family + '" alt="" style="display:inline;height:36px;vertical-align:middle;">. ';
    html += '    My ' + renderE1Slot('e1_2', 2, 'm') + ' <img src="' + wb.e1.imgs.mother + '" alt="" style="display:inline;height:36px;vertical-align:middle;"> is a worker. ';
    html += '    My father is a ' + renderE1Slot('e1_3', 3, 'n') + ' <img src="' + wb.e1.imgs.nurse + '" alt="" style="display:inline;height:36px;vertical-align:middle;">. ';
    html += '    This is my ' + renderE1Slot('e1_4', 4, 'b') + ' <img src="' + wb.e1.imgs.brother + '" alt="" style="display:inline;height:36px;vertical-align:middle;">. He is a student. I love my family.';
    html += '  </div>';
    html += '  <button class="speak-btn" style="margin-top:10px;" id="u12-e1-spk">🔊 Nghe toàn đoạn văn E1</button>';
    html += '</section>';

    // E2: Interview
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.e2.title + '</h3><div class="activity-sub">' + wb.e2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="u12-e2-save">💾 Lưu bài phỏng vấn (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div style="margin-bottom:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><strong style="font-size:14px;">Tên bạn được phỏng vấn:</strong><input class="text-input" style="max-width:220px;" id="u12-e2-name" value="' + ctx.escapeHtml(state.sbtE2.classmate) + '"></div>';
    html += '  <div style="display:grid;gap:10px;">';
    wb.e2.questions.forEach(function (q, idx) {
      const isMom = idx < 2;
      const yesOpt = isMom ? 'Yes, she is.' : 'Yes, he is.';
      const noOpt = isMom ? "No, she isn't." : "No, he isn't.";
      const cur = state.sbtE2['q' + idx];
      html += '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;background:#f8fafc;border-radius:12px;border:2px solid #e2e8f0;">';
      html += '  <strong>' + (idx + 1) + '. ' + q + '</strong>';
      html += '  <div style="display:flex;gap:8px;align-items:center;">';
      [yesOpt, noOpt].forEach(function (op) {
        html += '<button class="btn btn-sm ' + (cur === op ? 'btn-primary' : 'btn-outline') + '" data-u12-e2="' + idx + '" data-val="' + ctx.escapeHtml(op) + '">' + op + '</button>';
      });
      html += '    <button class="speak-btn" data-u12-e2-spk="' + ctx.escapeHtml(q + ' ' + cur) + '">🔊</button>';
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    // A1 events
    container.querySelectorAll('[data-u12-a1]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.getAttribute('data-u12-a1').split(':');
        state.sbtA1Answers[p[0]] = p[1];
        state.sbtA1Checked = false;
        App.Audio.playClick();
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-a1-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u12-a1-spk')); });
    });
    container.querySelector('#u12-sbt-a1-check').addEventListener('click', function () {
      state.sbtA1Checked = true;
      let sc = 0;
      wb.a1.items.forEach(function (it) { if (state.sbtA1Answers[it.id] === it.answer) sc++; });
      if (sc === 2) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_a1', 'SBT ' + wb.a1.title, 'Luyện tập', sc, 2, 'Đúng ' + sc + '/2');
      renderWorkbook(container, ctx);
    });

    // A2 Word Search events
    container.querySelectorAll('[data-ws-cell]').forEach(function (cellBtn) {
      cellBtn.addEventListener('click', function () {
        const parts = cellBtn.getAttribute('data-ws-cell').split(',').map(Number);
        const r = parts[0], c = parts[1];
        if (!state.sbtA2Start) {
          state.sbtA2Start = [r, c];
          App.Audio.playClick();
          renderWorkbook(container, ctx);
          return;
        }
        const sr = state.sbtA2Start[0], sc = state.sbtA2Start[1];
        if (sr === r && sc === c) {
          state.sbtA2Start = null;
          renderWorkbook(container, ctx);
          return;
        }
        const matchedWord = wb.a2.words.find(function (w) {
          const first = w.cells[0], last = w.cells[w.cells.length - 1];
          return (sr === first[0] && sc === first[1] && r === last[0] && c === last[1]) ||
                 (sr === last[0] && sc === last[1] && r === first[0] && c === first[1]);
        });
        state.sbtA2Start = null;
        if (matchedWord) {
          state.sbtA2Found[matchedWord.word] = true;
          App.Audio.playSuccess();
          App.Audio.speak(matchedWord.word);
          ctx.showToast('🎉 Tìm thấy từ: ' + matchedWord.word + ' (' + matchedWord.vn + ')!');
          if (Object.keys(state.sbtA2Found).length === wb.a2.words.length) {
            App.Audio.playFanfare();
            ctx.launchConfetti();
            saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_a2', 'SBT ' + wb.a2.title, 'Luyện tập', 5, 5, 'Tìm đủ 5/5 từ nghề nghiệp');
          }
        } else {
          App.Audio.playTryAgain();
          ctx.showToast('Chưa khớp từ nghề nghiệp, hãy chọn chữ đầu rồi chữ cuối nhé!');
        }
        renderWorkbook(container, ctx);
      });
    });

    container.querySelector('#u12-ws-hint').addEventListener('click', function () {
      const nextWord = wb.a2.words.find(function (w) { return !state.sbtA2Found[w.word]; });
      if (!nextWord) {
        ctx.showToast('Bé đã tìm hết cả 5 từ rồi!');
        return;
      }
      state.sbtA2Found[nextWord.word] = true;
      App.Audio.speak(nextWord.word);
      ctx.showToast('💡 Đã mở gợi ý: ' + nextWord.word + ' (' + nextWord.vn + ')');
      renderWorkbook(container, ctx);
    });

    container.querySelector('#u12-ws-save').addEventListener('click', function () {
      const cnt = Object.keys(state.sbtA2Found).length;
      if (cnt === 5) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playSuccess();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_a2', 'SBT ' + wb.a2.title, 'Luyện tập', cnt, 5, 'Tìm được ' + cnt + '/5 từ');
    });

    // A3, B1, B2 matching
    wireMatchPairsSbt(container, wb.a3.left, state.sbtA3Answers, function () { return state.sbtA3Active; }, function (v) { state.sbtA3Active = v; }, function (v) { state.sbtA3Checked = v; }, 'u12a3', function (ok, tot) {
      if (ok === tot) ctx.launchConfetti();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_a3', 'SBT ' + wb.a3.title, 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderWorkbook(container, ctx); });

    wireMatchPairsSbt(container, wb.b1.left, state.sbtB1Answers, function () { return state.sbtB1Active; }, function (v) { state.sbtB1Active = v; }, function (v) { state.sbtB1Checked = v; }, 'u12b1', function (ok, tot) {
      if (ok === tot) ctx.launchConfetti();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_b1', 'SBT ' + wb.b1.title, 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderWorkbook(container, ctx); });

    wireMatchPairsSbt(container, wb.b2.left, state.sbtB2Answers, function () { return state.sbtB2Active; }, function (v) { state.sbtB2Active = v; }, function (v) { state.sbtB2Checked = v; }, 'u12b2', function (ok, tot) {
      if (ok === tot) ctx.launchConfetti();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_b2', 'SBT ' + wb.b2.title, 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderWorkbook(container, ctx); });

    // B3 events
    container.querySelectorAll('[data-u12-b3-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-u12-b3-add');
        state.sbtB3Built[id].push(b.getAttribute('data-tok'));
        state.sbtB3Checked = false;
        App.Audio.playClick();
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-b3-rem]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.getAttribute('data-u12-b3-rem').split(':');
        state.sbtB3Built[p[0]].splice(Number(p[1]), 1);
        state.sbtB3Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-b3-clr]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.sbtB3Built[b.getAttribute('data-u12-b3-clr')] = [];
        state.sbtB3Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-b3-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u12-b3-spk')); });
    });
    container.querySelector('#u12-b3-check').addEventListener('click', function () {
      state.sbtB3Checked = true;
      let sc = 0;
      wb.b3.items.forEach(function (it) {
        const txt = state.sbtB3Built[it.id].join(' ') + (it.answer.endsWith('?') ? '?' : '.');
        if (txt === it.answer) sc++;
      });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_b3', 'SBT ' + wb.b3.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });

    // C Speaking events
    container.querySelectorAll('[data-u12-c-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-u12-c-pick');
        const val = b.getAttribute('data-val');
        state.sbtCAnswers[id] = val;
        state.sbtCChecked = false;
        App.Audio.speak(val);
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-c-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u12-c-spk')); });
    });
    container.querySelector('#u12-sbt-c-check').addEventListener('click', function () {
      state.sbtCChecked = true;
      let sc = 0;
      wb.c1.items.forEach(function (it) { if (state.sbtCAnswers[it.id] === it.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_c1', 'SBT ' + wb.c1.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });

    // D1 events
    const d1Ids = ['d1_1', 'd1_2', 'd1_3', 'd1_4', 'd1_5'];
    container.querySelectorAll('[data-u12-d1-slot]').forEach(function (b) {
      b.addEventListener('click', function () {
        const bid = b.getAttribute('data-u12-d1-slot');
        if (state.sbtD1Answers[bid]) state.sbtD1Answers[bid] = '';
        state.sbtD1Active = bid;
        state.sbtD1Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-d1-bank]').forEach(function (b) {
      b.addEventListener('click', function () {
        const w = b.getAttribute('data-u12-d1-bank');
        state.sbtD1Answers[state.sbtD1Active || 'd1_1'] = w;
        App.Audio.speak(w);
        const nxt = d1Ids.find(function (id) { return !state.sbtD1Answers[id]; });
        if (nxt) state.sbtD1Active = nxt;
        state.sbtD1Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-d1-spk]').forEach(function (b) {
      b.addEventListener('click', function () {
        App.Audio.speak(b.getAttribute('data-u12-d1-spk') === '1' ? wb.d1.p1Speak : wb.d1.p2Speak);
      });
    });
    container.querySelector('#u12-d1-reset').addEventListener('click', function () {
      state.sbtD1Answers = {};
      state.sbtD1Active = 'd1_1';
      state.sbtD1Checked = false;
      renderWorkbook(container, ctx);
    });
    container.querySelector('#u12-d1-check').addEventListener('click', function () {
      state.sbtD1Checked = true;
      let sc = 0;
      wb.d1.blanks.forEach(function (b) { if (state.sbtD1Answers[b.id] === b.answer) sc++; });
      if (sc === 5) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_d1', 'SBT ' + wb.d1.title, 'Luyện tập', sc, 5, 'Đúng ' + sc + '/5');
      renderWorkbook(container, ctx);
    });

    // D2 events
    container.querySelector('#u12-d2-spk').addEventListener('click', function () { App.Audio.speak(wb.d2.passage); });
    container.querySelectorAll('[data-u12-d2]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.getAttribute('data-u12-d2').split(':');
        state.sbtD2Answers[p[0]] = p[1];
        state.sbtD2Checked = false;
        App.Audio.playClick();
        renderWorkbook(container, ctx);
      });
    });
    container.querySelector('#u12-d2-check').addEventListener('click', function () {
      state.sbtD2Checked = true;
      let sc = 0;
      wb.d2.items.forEach(function (it) { if (state.sbtD2Answers[it.id] === it.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_d2', 'SBT ' + wb.d2.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });

    // E1 events
    const e1Ids = ['e1_1', 'e1_2', 'e1_3', 'e1_4'];
    container.querySelectorAll('[data-u12-e1-slot]').forEach(function (b) {
      b.addEventListener('click', function () {
        const bid = b.getAttribute('data-u12-e1-slot');
        if (state.sbtE1Answers[bid]) state.sbtE1Answers[bid] = '';
        state.sbtE1Active = bid;
        state.sbtE1Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-e1-bank]').forEach(function (b) {
      b.addEventListener('click', function () {
        const w = b.getAttribute('data-u12-e1-bank');
        state.sbtE1Answers[state.sbtE1Active || 'e1_1'] = w;
        App.Audio.speak(w);
        const nxt = e1Ids.find(function (id) { return !state.sbtE1Answers[id]; });
        if (nxt) state.sbtE1Active = nxt;
        state.sbtE1Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelector('#u12-e1-spk').addEventListener('click', function () { App.Audio.speak(wb.e1.fullSpeak); });
    container.querySelector('#u12-e1-check').addEventListener('click', function () {
      state.sbtE1Checked = true;
      let sc = 0;
      wb.e1.blanks.forEach(function (b) { if (state.sbtE1Answers[b.id] === b.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_e1', 'SBT ' + wb.e1.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });

    // E2 events
    container.querySelector('#u12-e2-name').addEventListener('input', function (e) { state.sbtE2.classmate = e.target.value; });
    container.querySelectorAll('[data-u12-e2]').forEach(function (b) {
      b.addEventListener('click', function () {
        const idx = b.getAttribute('data-u12-e2');
        const val = b.getAttribute('data-val');
        state.sbtE2['q' + idx] = val;
        App.Audio.speak(val);
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u12-e2-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u12-e2-spk')); });
    });
    container.querySelector('#u12-e2-save').addEventListener('click', function () {
      App.Audio.playSuccess();
      ctx.launchConfetti();
      saveU12(ctx, 'Sách Bài Tập Unit 12', 'u12_sbt_e2', 'SBT ' + wb.e2.title, 'Học', 1, 1, 'Phỏng vấn bạn ' + (state.sbtE2.classmate || 'cùng lớp'));
    });
  }

  /* ================= FLASHCARDS ================= */
  function renderFlashcards(container, ctx) {
    const vocab = getUnit().vocabulary;
    const allCards = [].concat(
      vocab.jobs.map(function (v) { return { cat: 'jobs', word: v.word, ipa: v.ipa, vn: v.meaning, emoji: v.emoji, img: v.img, ex: v.example }; }),
      vocab.extras.map(function (v) { return { cat: 'extras', word: v.word, ipa: v.ipa, vn: v.meaning, emoji: v.emoji, img: null, ex: v.example }; })
    );

    const shown = allCards.filter(function (c) {
      return state.flashFilter === 'all' || c.cat === state.flashFilter;
    });

    let html = '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">🗂️ Thẻ từ vựng Unit 12: Jobs</h3><div class="activity-sub">Chạm vào thẻ để lật xem nghĩa tiếng Việt &amp; nghe phát âm chuẩn!</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="u12-fc-done">✅ Đã ôn xong từ vựng (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">';
    html += '    <button class="btn btn-sm ' + (state.flashFilter === 'all' ? 'btn-primary' : 'btn-outline') + '" data-u12-ff="all">Tất cả (' + allCards.length + ' thẻ)</button>';
    html += '    <button class="btn btn-sm ' + (state.flashFilter === 'jobs' ? 'btn-primary' : 'btn-outline') + '" data-u12-ff="jobs">Nghề nghiệp (8 từ)</button>';
    html += '    <button class="btn btn-sm ' + (state.flashFilter === 'extras' ? 'btn-primary' : 'btn-outline') + '" data-u12-ff="extras">Từ khóa &amp; Ngữ âm (4 từ)</button>';
    html += '  </div>';

    html += '  <div class="flash-grid">';
    shown.forEach(function (c) {
      const flipped = !!state.flashFlipped[c.word];
      html += '<div class="flashcard ' + (flipped ? 'flipped' : '') + '" data-u12-fc="' + c.word + '">';
      if (!flipped) {
        if (c.img) html += '<img src="' + c.img + '" alt="' + c.word + '" style="height:68px;object-fit:contain;border-radius:8px;">';
        else html += '<div style="font-size:38px;">' + c.emoji + '</div>';
        html += '<div class="flash-word">' + c.word + '</div>';
        html += '<div class="flash-ipa">' + c.ipa + '</div>';
      } else {
        html += '<div class="flash-vn">' + c.vn + '</div>';
        html += '<div style="font-size:13px;font-weight:700;color:#475569;">' + ctx.escapeHtml(c.ex) + '</div>';
      }
      html += '    <button class="speak-btn" style="margin-top:auto;" data-u12-fc-spk="' + c.word + '">🔊</button>';
      html += '  </div>';
    });
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    container.querySelectorAll('[data-u12-ff]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.flashFilter = b.getAttribute('data-u12-ff');
        renderFlashcards(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-fc]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('[data-u12-fc-spk]')) return;
        const w = card.getAttribute('data-u12-fc');
        state.flashFlipped[w] = !state.flashFlipped[w];
        App.Audio.speak(w);
        renderFlashcards(container, ctx);
      });
    });

    container.querySelectorAll('[data-u12-fc-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u12-fc-spk')); });
    });

    container.querySelector('#u12-fc-done').addEventListener('click', function () {
      App.Audio.playSuccess();
      ctx.launchConfetti();
      saveU12(ctx, 'Lesson 1', 'u12_flashcards', 'Thẻ từ vựng Unit 12: Jobs', 'Học', 1, 1, 'Ôn 12 từ vựng nghề nghiệp');
    });
  }

  function render(container, ctx, switcherHtml) {
    const unit = getUnit();
    const lessons = unit.lessons;

    let html = switcherHtml || '';
    html += '<div class="card page-hero-banner" style="background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;border:none;">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">';
    html += '    <div>';
    html += '      <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">📖 Bám sát SGK &amp; SBT Global Success + Audio gốc</span>';
    html += '      <h2 style="margin:6px 0 2px;font-size:26px;font-weight:900;">' + unit.unitLabel + '</h2>';
    html += '      <div style="opacity:0.95;font-weight:700;">' + unit.vnSubtitle + '</div>';
    html += '    </div>';
    html += '    <div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += '      <button class="btn btn-white btn-sm" id="u12-toggle-vn-btn">' + (state.showVn ? '🇻🇳 Đang hiện tiếng Việt' : '🇬🇧 Đang ẩn tiếng Việt') + '</button>';
    html += '      <button class="btn btn-orange btn-sm" id="u12-go-practice-btn">🎮 Luyện tập Unit 12</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="subtabs">';
    lessons.forEach(function (ls, i) {
      const icons = ['📘', '📗', '📙'];
      html += '<button class="subtab ' + (state.subtab === ls.id ? 'active' : '') + '" data-u12-subtab="' + ls.id + '">' + icons[i] + ' ' + ls.title + ' (' + ls.pages + ')</button>';
    });
    html += '<button class="subtab ' + (state.subtab === 'workbook' ? 'active' : '') + '" data-u12-subtab="workbook">📓 Sách Bài Tập (SBT Tr. 56–59)</button>';
    html += '<button class="subtab ' + (state.subtab === 'flashcards' ? 'active' : '') + '" data-u12-subtab="flashcards">🗂️ Thẻ từ vựng Nghề nghiệp</button>';
    html += '</div>';

    html += '<div id="u12-lesson-body"></div>';
    container.innerHTML = html;

    container.querySelectorAll('[data-switch-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        if (ctx.setActiveUnitId) ctx.setActiveUnitId(btn.getAttribute('data-switch-unit'), true);
      });
    });

    container.querySelector('#u12-toggle-vn-btn').addEventListener('click', function () {
      App.Audio.playClick();
      state.showVn = !state.showVn;
      render(container, ctx, switcherHtml);
    });

    container.querySelector('#u12-go-practice-btn').addEventListener('click', function () {
      App.Audio.playClick();
      ctx.navigate('practice', 'unit12');
    });

    container.querySelectorAll('[data-u12-subtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        App.Audio.stopSpeaking();
        state.subtab = btn.getAttribute('data-u12-subtab');
        render(container, ctx, switcherHtml);
      });
    });

    const body = container.querySelector('#u12-lesson-body');
    if (state.subtab === 'lesson1') renderLesson1(body, ctx);
    else if (state.subtab === 'lesson2') renderLesson2(body, ctx);
    else if (state.subtab === 'lesson3') renderLesson3(body, ctx);
    else if (state.subtab === 'workbook') renderWorkbook(body, ctx);
    else renderFlashcards(body, ctx);
  }

  App.Unit12LessonView = { render: render };
})(window);
