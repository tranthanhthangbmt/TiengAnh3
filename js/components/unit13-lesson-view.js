(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const state = {
    subtab: 'lesson1',
    showVn: true,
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
    l2TalkVisited: {},
    l2TalkCurrent: null,
    l2Act4Answers: { a: '', b: '', c: '', d: '' },
    l2Act4Checked: false,
    l2Act5Answers: {},
    l2Act5Checked: false,
    bingo: { running: false, calledQueue: [], callIdx: 0, marked: {}, won: false, lastMsg: '' },
    // Lesson 3
    l3Act2Answers: {},
    l3Act2Checked: false,
    l3Act4Answers: {},
    l3Act4Active: 'r1',
    l3Act4Checked: false,
    l3Act5Answers: {},
    l3Act5Active: 'w1',
    l3Act5Checked: false,
    l3Project: { houseColor: 'brown', favRoom: 'my bedroom', itemsLine: 'a bed, a table and two lamps' },
    // Workbook (SBT)
    sbtA1Answers: { u13_a1_a: '', u13_a1_b: '' },
    sbtA1Checked: false,
    sbtA2Inputs: { 1: '', 2: '', 3: '', 4: '', 5: '', 6: '' },
    sbtA2Checked: false,
    sbtA3Answers: { '1': '', '2': '', '3': '', '4': '', '5': '', '6': '' },
    sbtA3Active: '1',
    sbtA3Checked: false,
    sbtB1Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtB1Active: 1,
    sbtB1Checked: false,
    sbtB2Answers: { 1: '', 2: '', 3: '', 4: '' },
    sbtB2Active: 1,
    sbtB2Checked: false,
    sbtB3Built: { u13_b3_1: [], u13_b3_2: [], u13_b3_3: [], u13_b3_4: [] },
    sbtB3Checked: false,
    sbtCAnswers: {},
    sbtCChecked: false,
    sbtD1Answers: { '1': '', '2': '', '3': '', '4': '', '5': '', '6': '' },
    sbtD1Active: '1',
    sbtD1Checked: false,
    sbtD2Answers: {},
    sbtD2Active: 'd2_1',
    sbtD2Checked: false,
    sbtE1Answers: {},
    sbtE1Checked: false,
    sbtE2Answers: {},
    sbtE2Active: 'e2_1',
    sbtE2Checked: false
  };

  function getUnit() {
    return App.UNIT13;
  }

  /** Save any Unit 13 learning/exercise attempt cleanly under Unit 13. */
  function saveU13(ctx, lesson, activityKey, activityName, mode, score, maxScore, details) {
    return ctx.recordResult({
      unit: 'Unit 13: My house',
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
        saveU13(ctx, lessonLabel, key, info.name, 'Học', 1, 1, info.details);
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
      if (it.img) html += '    <img src="' + it.img + '" alt="" style="width:98px;height:68px;object-fit:cover;border-radius:10px;border:1px solid #cbd5e1;">';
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

  function wireFillBlankCard(root, items, ansObj, getActive, setActive, setChecked, prefix, onComplete, rerender) {
    const orderedIds = getOrderedBlankIds(items);

    root.querySelectorAll('[data-' + prefix + '-slot]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const sid = btn.getAttribute('data-' + prefix + '-slot');
        if (ansObj[sid]) ansObj[sid] = '';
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
    html += renderDialogueActivity(acts.act1, 'u13_l1_act1');

    // Act 2: Listen, point and say
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u13_l1_act2">✅ Đã luyện nói xong (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l1_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    html += '  <div class="pattern-banner">';
    html += '    <span>🗣️ Mẫu câu: <strong>' + acts.act2.patternQ + '</strong></span>';
    html += '    <span>💬 Trả lời: <strong>' + acts.act2.patternA + '</strong></span>';
    html += '  </div>';
    html += '  <div class="say-grid">';
    acts.act2.cards.forEach(function (c, i) {
      const isAct = state.l1Act2Active === i;
      html += '<div class="say-card ' + (isAct ? 'active' : '') + '" data-u13-l1-say="' + i + '">';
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

    // Act 3: Let's talk (House Hotspots)
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u13_l1_act3">✅ Hoàn thành Let\'s talk (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="talk-stage">';
    html += '    <img src="' + acts.act3.img + '" alt="Dollhouse cutaway">';
    acts.act3.hotspots.forEach(function (hs) {
      const visited = state.l1TalkVisited[hs.id];
      const active = state.l1TalkCurrent && state.l1TalkCurrent.id === hs.id;
      html += '<button class="talk-hotspot ' + (visited ? 'visited' : '') + ' ' + (active ? 'active' : '') + '" style="left:' + hs.x + '%;top:' + hs.y + '%;" data-u13-hs="' + hs.id + '">' + hs.label + '</button>';
    });
    html += '  </div>';
    if (state.l1TalkCurrent) {
      html += '<div class="feedback-box info">';
      html += '  <div>🗣️ <strong>' + state.l1TalkCurrent.q + '</strong> — 💬 <strong>' + state.l1TalkCurrent.a + '</strong></div>';
      if (state.showVn) html += '<div style="font-weight:700;">' + state.l1TalkCurrent.vn + '</div>';
      html += '</div>';
    }
    html += '</section>';

    // Act 4: Listen and circle
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-l1-act4-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l1_act4_track', acts.act4.audioSrc, acts.act4.trackLabel);
    html += '  <div style="display:grid;gap:14px;">';
    acts.act4.items.forEach(function (it) {
      html += '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:12px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
      html += '    <strong>Câu ' + it.id + ': Chọn tranh a hoặc b</strong>';
      html += '    <button class="speak-btn" data-u13-l1-a4-spk="' + it.id + '">🔊 Nghe câu ' + it.id + '</button>';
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
        html += '<button class="' + cls + '" data-u13-l1-a4-pick="' + it.id + ':' + opt.key + '">';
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
    html += renderFillBlankCard(acts.act5.title, acts.act5.vnTitle, acts.act5.items, acts.act5.bank, state.l1Act5Answers, state.l1Act5Active, state.l1Act5Checked, 'u13l1a5', ctx);

    // Act 6: Let's sing
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u13_l1_act6">✅ Đã hát xong (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l1_act6_track', acts.act6.audioSrc, acts.act6.trackLabel);
    html += '  <div class="scenes-grid">';
    acts.act6.stanzas.forEach(function (st, idx) {
      html += '<div class="scene-box" style="text-align:center;">';
      html += '  <img src="' + st.img + '" alt="" style="max-height:140px;object-fit:contain;margin:0 auto 10px;border-radius:10px;">';
      st.lines.forEach(function (line) {
        html += '<div style="font-size:16px;font-weight:800;line-height:1.7;color:#0f172a;">' + ctx.escapeHtml(line) + '</div>';
      });
      html += '  <button class="speak-btn" style="margin-top:8px;" data-u13-sing="' + idx + '">🎤 Đọc đoạn ' + (idx + 1) + '</button>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    wireTrackBars(container, {
      u13_l1_act1_track: function () { App.Audio.speak("Come in, please! Wow, I like your house! Where's your bedroom? It's here."); },
      u13_l1_act2_track: function () { App.Audio.speak("Where's the living room? It's here. Where's the kitchen? It's there."); },
      u13_l1_act4_track: function () { App.Audio.speak(acts.act4.items[0].audioText + ' ' + acts.act4.items[1].audioText); },
      u13_l1_act6_track: function () { App.Audio.speak(acts.act6.stanzas.map(function (s) { return s.lines.join(' '); }).join(' ')); }
    });

    wireLearnButtons(container, ctx, 'Lesson 1', {
      u13_l1_act1: { name: 'SGK L1 Act 1: Look, listen and repeat', details: 'Nghe hội thoại Come in & Where is your bedroom?' },
      u13_l1_act2: { name: 'SGK L1 Act 2: Listen, point and say', details: 'Thực hành 4 phòng living room, bedroom, kitchen, bathroom' },
      u13_l1_act3: { name: "SGK L1 Act 3: Let's talk", details: 'Hỏi đáp vị trí phòng trong mô hình nhà' },
      u13_l1_act6: { name: "SGK L1 Act 6: Let's sing Where is it?", details: 'Hát bài hát Lesson 1' }
    });

    wireDialogueEvents(container, acts.act1);

    container.querySelectorAll('[data-u13-l1-say]').forEach(function (card) {
      card.addEventListener('click', function () {
        const i = Number(card.getAttribute('data-u13-l1-say'));
        state.l1Act2Active = i;
        const c = acts.act2.cards[i];
        App.Audio.speakSequence([{ text: c.q, voiceVariant: 'B' }, { text: c.a, voiceVariant: 'A' }]);
        renderLesson1(container, ctx);
      });
    });

    container.querySelectorAll('[data-u13-hs]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const hs = acts.act3.hotspots.find(function (h) { return h.id === btn.getAttribute('data-u13-hs'); });
        if (!hs) return;
        state.l1TalkVisited[hs.id] = true;
        state.l1TalkCurrent = hs;
        App.Audio.speakSequence([{ text: hs.q, voiceVariant: 'B' }, { text: hs.a, voiceVariant: 'A' }]);
        renderLesson1(container, ctx);
      });
    });

    container.querySelectorAll('[data-u13-l1-a4-spk]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = acts.act4.items.find(function (x) { return String(x.id) === b.getAttribute('data-u13-l1-a4-spk'); });
        if (it) App.Audio.speak(it.audioText);
      });
    });

    container.querySelectorAll('[data-u13-l1-a4-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.getAttribute('data-u13-l1-a4-pick').split(':');
        state.l1Act4Answers[Number(p[0])] = p[1];
        state.l1Act4Checked = false;
        App.Audio.playClick();
        renderLesson1(container, ctx);
      });
    });

    container.querySelector('#u13-l1-act4-check').addEventListener('click', function () {
      state.l1Act4Checked = true;
      let sc = 0;
      acts.act4.items.forEach(function (it) { if (state.l1Act4Answers[it.id] === it.answer) sc++; });
      if (sc === 2) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Lesson 1', 'u13_l1_act4', 'SGK L1 Act 4: Listen and circle', 'Luyện tập', sc, 2, 'Đúng ' + sc + '/2');
      renderLesson1(container, ctx);
    });

    wireFillBlankCard(container, acts.act5.items, state.l1Act5Answers, function () { return state.l1Act5Active; }, function (v) { state.l1Act5Active = v; }, function (v) { state.l1Act5Checked = v; }, 'u13l1a5', function (ok, tot, perfect) {
      if (perfect) ctx.launchConfetti();
      saveU13(ctx, 'Lesson 1', 'u13_l1_act5', 'SGK L1 Act 5: Look, complete and read', 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderLesson1(container, ctx); });

    container.querySelectorAll('[data-u13-sing]').forEach(function (b) {
      b.addEventListener('click', function () {
        App.Audio.speak(acts.act6.stanzas[Number(b.getAttribute('data-u13-sing'))].lines.join(' '));
      });
    });
  }

  /* ================= LESSON 2 ================= */
  function hasBingoWin(marked, words) {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    return lines.some(function (line) {
      return line.every(function (idx) { return !!marked[words[idx]]; });
    });
  }

  function renderLesson2(container, ctx) {
    const lesson = getUnit().lessons[1];
    const acts = lesson.activities;
    let html = '';

    html += renderGrammarTip(lesson);
    html += renderDialogueActivity(acts.act1, 'u13_l2_act1');

    // Act 2: Listen, point and say
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u13_l2_act2">✅ Đã luyện nói xong (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l2_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    html += '  <div class="pattern-banner">';
    html += '    <span>🗣️ Hỏi: <strong>Where are the ___?</strong></span>';
    html += '    <span>💬 Đáp: <strong>They\'re in / on ___.</strong></span>';
    html += '  </div>';
    html += '  <div class="say-grid">';
    acts.act2.cards.forEach(function (c, i) {
      const isAct = state.l2Act2Active === i;
      html += '<div class="say-card ' + (isAct ? 'active' : '') + '" data-u13-l2-say="' + i + '">';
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

    // Act 3: Let's talk hotspots
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act3.title + '</h3><div class="activity-sub">' + acts.act3.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u13_l2_act3">✅ Hoàn thành Let\'s talk (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div class="talk-stage">';
    html += '    <img src="' + acts.act3.img + '" alt="Furniture room">';
    acts.act3.hotspots.forEach(function (hs) {
      const visited = state.l2TalkVisited[hs.id];
      const active = state.l2TalkCurrent && state.l2TalkCurrent.id === hs.id;
      html += '<button class="talk-hotspot ' + (visited ? 'visited' : '') + ' ' + (active ? 'active' : '') + '" style="left:' + hs.x + '%;top:' + hs.y + '%;" data-u13-l2-hs="' + hs.id + '">' + hs.label + '</button>';
    });
    html += '  </div>';
    if (state.l2TalkCurrent) {
      html += '<div class="feedback-box info"><div>🗣️ <strong>' + state.l2TalkCurrent.q + '</strong> — 💬 <strong>' + state.l2TalkCurrent.a + '</strong></div>';
      if (state.showVn) html += '<div style="font-weight:700;">' + state.l2TalkCurrent.vn + '</div>';
      html += '</div>';
    }
    html += '</section>';

    // Act 4: Listen and number
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act4.title + '</h3><div class="activity-sub">' + acts.act4.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-l2-a4-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l2_act4_track', acts.act4.audioSrc, acts.act4.trackLabel);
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
        html += '<button class="btn btn-sm ' + (sel ? 'btn-primary' : 'btn-outline') + '" style="min-width:38px;padding:6px 10px;" data-u13-a4-num="' + pic.key + ':' + num + '">' + num + '</button>';
      });
      html += '  </div>';
      if (state.l2Act4Checked) {
        html += '<div style="margin-top:8px;font-size:12px;font-weight:800;color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✅ Đúng (' + pic.answer + ')' : '❌ Đáp án: ' + pic.answer) + '</div>';
      }
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 5: Look, circle and read
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act5.title + '</h3><div class="activity-sub">' + acts.act5.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-l2-a5-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += '  <div style="display:grid;gap:12px;">';
    acts.act5.items.forEach(function (it) {
      const picked = state.l2Act5Answers[it.id] || '';
      html += '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px;">';
      html += '  <img src="' + it.img + '" alt="" style="width:125px;height:82px;object-fit:cover;border-radius:10px;border:1px solid #cbd5e1;">';
      html += '  <div style="flex:1;min-width:220px;">';
      html += '    <div style="font-weight:900;font-size:15px;margin-bottom:8px;">' + ctx.escapeHtml(it.prompt) + '</div>';
      html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
      ['a', 'b'].forEach(function (k) {
        let cls = 'btn btn-sm ';
        if (state.l2Act5Checked) {
          if (k === it.answer) cls += 'btn-green';
          else if (picked === k) cls += 'btn-pink';
          else cls += 'btn-outline';
        } else {
          cls += picked === k ? 'btn-primary' : 'btn-outline';
        }
        html += '<button class="' + cls + '" data-u13-l2-a5="' + it.id + ':' + k + '">' + ctx.escapeHtml(it[k]) + '</button>';
      });
      html += '    </div>';
      if (state.l2Act5Checked) {
        const ok = picked === it.answer;
        html += '<div style="margin-top:6px;font-size:12px;font-weight:800;color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✅ Chính xác! ' : '❌ Chưa đúng! ') + it.explain + '</div>';
      }
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 6: Bingo Game
    const bg = state.bingo;
    const words = acts.act6.words;
    const curTarget = bg.running && !bg.won ? bg.calledQueue[bg.callIdx] : '';
    html += '<section class="activity-card" style="background:linear-gradient(135deg,#f0f9ff,#ffffff);border-color:#7dd3fc;">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-bingo-start">' + (bg.running ? '🔄 Chơi ván Bingo mới' : '🎲 Bắt đầu chơi Bingo!') + '</button>';
    html += '  </div>';
    if (bg.running || bg.won) {
      html += '<div style="text-align:center;margin-bottom:12px;">';
      if (bg.won) {
        html += '<div style="font-size:26px;font-weight:900;color:#16a34a;">🎉 BINGO! Bé đã nối thẳng hàng 3 từ chuẩn xác!</div>';
      } else {
        html += '<span class="badge badge-orange" style="font-size:15px;">🎧 Hãy chạm vào ô chứa từ vừa nghe!</span> ';
        html += '<button class="btn btn-soft btn-sm" id="u13-bingo-hear" style="margin-left:8px;">🔊 Nghe lại từ cần tìm</button>';
      }
      if (bg.lastMsg) {
        html += '<div style="font-size:13px;font-weight:800;color:#0369a1;margin-top:6px;">' + ctx.escapeHtml(bg.lastMsg) + '</div>';
      }
      html += '</div>';
    }
    html += '  <div class="bingo-grid">';
    words.forEach(function (w) {
      const marked = !!bg.marked[w];
      html += '<button class="bingo-cell ' + (marked ? 'is-marked' : '') + '" data-u13-bingo="' + w + '">' + (marked ? '✅ ' : '') + w + '</button>';
    });
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    wireTrackBars(container, {
      u13_l2_act1_track: function () { App.Audio.speak("This is the living room. Where are the chairs? They're in the kitchen."); },
      u13_l2_act2_track: function () { App.Audio.speak("Where are the tables? They're in the living room. Where are the lamps? They're on the table."); },
      u13_l2_act4_track: function () { App.Audio.speak(acts.act4.pictures.map(function (p) { return p.script; }).join(' ')); }
    });

    wireLearnButtons(container, ctx, 'Lesson 2', {
      u13_l2_act1: { name: 'SGK L2 Act 1: Look, listen and repeat', details: 'Học mẫu câu Where are the ...?' },
      u13_l2_act2: { name: 'SGK L2 Act 2: Listen, point and say', details: 'Thực hành They\'re in / on ...' },
      u13_l2_act3: { name: "SGK L2 Act 3: Let's talk", details: 'Hỏi vị trí tables, chairs, lamps, books' }
    });

    wireDialogueEvents(container, acts.act1);

    container.querySelectorAll('[data-u13-l2-say]').forEach(function (card) {
      card.addEventListener('click', function () {
        const i = Number(card.getAttribute('data-u13-l2-say'));
        state.l2Act2Active = i;
        const c = acts.act2.cards[i];
        App.Audio.speakSequence([{ text: c.q, voiceVariant: 'B' }, { text: c.a, voiceVariant: 'A' }]);
        renderLesson2(container, ctx);
      });
    });

    container.querySelectorAll('[data-u13-l2-hs]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const hs = acts.act3.hotspots.find(function (h) { return h.id === btn.getAttribute('data-u13-l2-hs'); });
        if (!hs) return;
        state.l2TalkVisited[hs.id] = true;
        state.l2TalkCurrent = hs;
        App.Audio.speakSequence([{ text: hs.q, voiceVariant: 'B' }, { text: hs.a, voiceVariant: 'A' }]);
        renderLesson2(container, ctx);
      });
    });

    container.querySelectorAll('[data-u13-a4-num]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const p = btn.getAttribute('data-u13-a4-num').split(':');
        state.l2Act4Answers[p[0]] = p[1];
        state.l2Act4Checked = false;
        App.Audio.playClick();
        renderLesson2(container, ctx);
      });
    });

    container.querySelector('#u13-l2-a4-check').addEventListener('click', function () {
      state.l2Act4Checked = true;
      let sc = 0;
      acts.act4.pictures.forEach(function (p) { if (state.l2Act4Answers[p.key] === p.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Lesson 2', 'u13_l2_act4', 'SGK L2 Act 4: Listen and number', 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4 tranh');
      renderLesson2(container, ctx);
    });

    container.querySelectorAll('[data-u13-l2-a5]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const p = btn.getAttribute('data-u13-l2-a5').split(':');
        state.l2Act5Answers[p[0]] = p[1];
        state.l2Act5Checked = false;
        App.Audio.playClick();
        renderLesson2(container, ctx);
      });
    });

    container.querySelector('#u13-l2-a5-check').addEventListener('click', function () {
      state.l2Act5Checked = true;
      let sc = 0;
      acts.act5.items.forEach(function (it) { if (state.l2Act5Answers[it.id] === it.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Lesson 2', 'u13_l2_act5', 'SGK L2 Act 5: Look, circle and read', 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4 câu');
      renderLesson2(container, ctx);
    });

    container.querySelector('#u13-bingo-start').addEventListener('click', function () {
      const shuffled = words.slice().sort(function () { return Math.random() - 0.5; });
      state.bingo = { running: true, calledQueue: shuffled, callIdx: 0, marked: {}, won: false, lastMsg: 'Lắng nghe từ đầu tiên và chạm ô tương ứng!' };
      App.Audio.speak(shuffled[0]);
      renderLesson2(container, ctx);
    });

    const hearBtn = container.querySelector('#u13-bingo-hear');
    if (hearBtn && curTarget) {
      hearBtn.addEventListener('click', function () { App.Audio.speak(curTarget); });
    }

    container.querySelectorAll('[data-u13-bingo]').forEach(function (cellBtn) {
      cellBtn.addEventListener('click', function () {
        const w = cellBtn.getAttribute('data-u13-bingo');
        if (!bg.running) {
          App.Audio.speak(w);
          return;
        }
        if (bg.won) return;
        if (w === curTarget) {
          bg.marked[w] = true;
          App.Audio.playSuccess();
          if (hasBingoWin(bg.marked, words)) {
            bg.won = true;
            bg.lastMsg = 'BINGO! Hoàn thành hàng 3 ô thắng cuộc!';
            App.Audio.playFanfare();
            ctx.launchConfetti();
            saveU13(ctx, 'Lesson 2', 'u13_l2_act6', "SGK L2 Act 6: Bingo!", 'Luyện tập', 3, 3, 'Thắng ván Bingo từ vựng Unit 13');
          } else {
            bg.callIdx = (bg.callIdx + 1) % bg.calledQueue.length;
            bg.lastMsg = 'Chính xác "' + w + '"! Nghe từ tiếp theo nhé!';
            App.Audio.speak(bg.calledQueue[bg.callIdx]);
          }
        } else {
          App.Audio.playTryAgain();
          bg.lastMsg = 'Chưa phải ô đó! Nghe lại và tìm từ vừa đọc nhé!';
          App.Audio.speak(curTarget);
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

    // Act 1: Phonics ou / ow
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act1.title + '</h3><div class="activity-sub">' + acts.act1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u13_l3_act1">✅ Đã luyện ngữ âm (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l3_act1_track', acts.act1.audioSrc, acts.act1.trackLabel);
    html += '  <div class="scenes-grid">';
    acts.act1.items.forEach(function (ph, i) {
      html += '<div class="scene-box" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">';
      html += '  <div>';
      html += '    <span class="badge badge-pink">Âm ' + ph.sound + '</span>';
      html += '    <div style="font-size:24px;font-weight:900;color:#0284c7;margin:6px 0 2px;">' + ph.word + ' <span style="font-size:14px;color:#64748b;">' + ph.ipa + '</span></div>';
      html += '    <div style="font-size:17px;font-weight:800;">' + ph.sentence + '</div>';
      if (state.showVn) html += '<div style="font-size:13px;color:#64748b;font-weight:700;">' + ph.vn + '</div>';
      html += '  </div>';
      html += '  <button class="speak-btn" data-u13-ph="' + i + '">🔊 Đọc</button>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // Act 2: Listen and circle
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act2.title + '</h3><div class="activity-sub">' + acts.act2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-l3-a2-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l3_act2_track', acts.act2.audioSrc, acts.act2.trackLabel);
    acts.act2.items.forEach(function (it) {
      html += '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px;margin-bottom:10px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>Câu ' + it.id + '</strong><button class="speak-btn" data-u13-l3-a2-spk="' + it.id + '">🔊 Nghe câu ' + it.id + '</button></div>';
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
        html += '<button class="' + cls + '" data-u13-l3-a2-pick="' + it.id + ':' + k + '">' + it[k] + '</button>';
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
    html += '    <button class="btn btn-green btn-sm" data-mark-learn="u13_l3_act3">✅ Đã đọc nhịp điệu (+3 ⭐)</button>';
    html += '  </div>';
    html += renderTrackBar('u13_l3_act3_track', acts.act3.audioSrc, acts.act3.trackLabel);
    html += '  <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">';
    html += '    <img src="' + acts.act3.img + '" alt="" style="max-height:220px;border-radius:14px;">';
    html += '    <div style="flex:1;min-width:250px;display:grid;gap:10px;">';
    acts.act3.stanzas.forEach(function (col, cIdx) {
      html += '<div style="background:#f8fafc;padding:12px;border-radius:14px;border:2px solid #bae6fd;">';
      col.forEach(function (ln) {
        html += '<div style="font-size:16px;font-weight:800;line-height:1.65;">' + ctx.escapeHtml(ln) + '</div>';
      });
      html += '<button class="speak-btn" style="margin-top:6px;" data-u13-chant="' + cIdx + '">🔊 Đọc đoạn ' + (cIdx + 1) + '</button>';
      html += '</div>';
    });
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    // Act 4: Read and complete (Mary's house)
    html += '<section class="activity-card">';
    html += '  <div style="background:#fdf2f8;padding:12px 14px;border-radius:14px;border:2px solid #fbcfe8;margin-bottom:14px;">';
    html += '    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;"><strong>📖 Bài đọc của bạn Mary:</strong><button class="speak-btn" id="u13-l3-mary-spk">🔊 Nghe bài đọc</button></div>';
    html += '    <div style="font-size:15px;font-weight:700;line-height:1.65;">' + ctx.escapeHtml(acts.act4.passage) + '</div>';
    if (state.showVn) html += '<div style="font-size:13px;color:#64748b;margin-top:6px;">' + ctx.escapeHtml(acts.act4.passageVn) + '</div>';
    html += '  </div>';
    html += '</section>';
    html += renderFillBlankCard(acts.act4.title, acts.act4.vnTitle, acts.act4.items, acts.act4.bank, state.l3Act4Answers, state.l3Act4Active, state.l3Act4Checked, 'u13l3a4', ctx);

    // Act 5: Let's write (prepositions in / on)
    html += renderFillBlankCard(acts.act5.title, acts.act5.vnTitle, acts.act5.items, acts.act5.bank, state.l3Act5Answers, state.l3Act5Active, state.l3Act5Checked, 'u13l3a5', ctx);

    // Act 6: Project My doll's house
    const projSpeech = "Look at my doll's " + state.l3Project.houseColor + " house! This is " + state.l3Project.favRoom + ". Look! There is " + state.l3Project.itemsLine + " inside.";
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + acts.act6.title + '</h3><div class="activity-sub">' + acts.act6.vnTitle + '</div></div>';
    html += '    <button class="btn btn-green btn-sm" id="u13-l3-a6-save">🎤 Hoàn thành dự án (+3 ⭐)</button>';
    html += '  </div>';
    html += '  <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">';
    html += '    <img src="' + acts.act6.img + '" alt="Doll house project" style="max-height:195px;border-radius:14px;">';
    html += '    <div style="flex:1;min-width:240px;display:grid;gap:8px;">';
    html += '      <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '        <select class="text-input" style="flex:1;min-width:120px;" id="u13-proj-color"><option value="brown">brown (nâu)</option><option value="big">big (to)</option><option value="pretty">pretty (xinh)</option></select>';
    html += '        <select class="text-input" style="flex:1;min-width:140px;" id="u13-proj-room"><option value="my bedroom">my bedroom</option><option value="the living room">the living room</option><option value="the kitchen">the kitchen</option></select>';
    html += '      </div>';
    html += '      <div class="feedback-box ok" style="margin-top:4px;">';
    html += '        <div>🏠 ' + ctx.escapeHtml(projSpeech) + '</div>';
    html += '        <button class="speak-btn" style="margin-top:6px;align-self:flex-start;" id="u13-proj-spk">🔊 Thuyết trình ngôi nhà búp bê</button>';
    html += '      </div>';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    wireTrackBars(container, {
      u13_l3_act1_track: function () { App.Audio.speak("house. Wow, it's a big house! brown. Wow, it's a brown house!"); },
      u13_l3_act2_track: function () { App.Audio.speak(acts.act2.items[0].audioText + ' ' + acts.act2.items[1].audioText); },
      u13_l3_act3_track: function () { App.Audio.speak(acts.act3.stanzas[0].join(' ') + ' ' + acts.act3.stanzas[1].join(' ')); }
    });

    wireLearnButtons(container, ctx, 'Lesson 3', {
      u13_l3_act1: { name: 'SGK L3 Act 1: Phonics ou / ow', details: 'Luyện phát âm house và brown' },
      u13_l3_act3: { name: "SGK L3 Act 3: Let's chant", details: 'Đọc nhịp điệu mời bạn thăm nhà' }
    });

    container.querySelectorAll('[data-u13-ph]').forEach(function (b) {
      b.addEventListener('click', function () {
        const ph = acts.act1.items[Number(b.getAttribute('data-u13-ph'))];
        App.Audio.speak(ph.word + '. ' + ph.sentence);
      });
    });

    container.querySelectorAll('[data-u13-l3-a2-spk]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = acts.act2.items.find(function (x) { return String(x.id) === b.getAttribute('data-u13-l3-a2-spk'); });
        if (it) App.Audio.speak(it.audioText);
      });
    });

    container.querySelectorAll('[data-u13-l3-a2-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.getAttribute('data-u13-l3-a2-pick').split(':');
        state.l3Act2Answers[Number(p[0])] = p[1];
        state.l3Act2Checked = false;
        App.Audio.playClick();
        renderLesson3(container, ctx);
      });
    });

    container.querySelector('#u13-l3-a2-check').addEventListener('click', function () {
      state.l3Act2Checked = true;
      let sc = 0;
      acts.act2.items.forEach(function (it) { if (state.l3Act2Answers[it.id] === it.answer) sc++; });
      if (sc === 2) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Lesson 3', 'u13_l3_act2', 'SGK L3 Act 2: Listen and circle', 'Luyện tập', sc, 2, 'Đúng ' + sc + '/2');
      renderLesson3(container, ctx);
    });

    container.querySelectorAll('[data-u13-chant]').forEach(function (b) {
      b.addEventListener('click', function () {
        App.Audio.speak(acts.act3.stanzas[Number(b.getAttribute('data-u13-chant'))].join(' '));
      });
    });

    container.querySelector('#u13-l3-mary-spk').addEventListener('click', function () {
      App.Audio.speak(acts.act4.passage);
    });

    wireFillBlankCard(container, acts.act4.items, state.l3Act4Answers, function () { return state.l3Act4Active; }, function (v) { state.l3Act4Active = v; }, function (v) { state.l3Act4Checked = v; }, 'u13l3a4', function (ok, tot, perfect) {
      if (perfect) ctx.launchConfetti();
      saveU13(ctx, 'Lesson 3', 'u13_l3_act4', 'SGK L3 Act 4: Read and complete', 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderLesson3(container, ctx); });

    wireFillBlankCard(container, acts.act5.items, state.l3Act5Answers, function () { return state.l3Act5Active; }, function (v) { state.l3Act5Active = v; }, function (v) { state.l3Act5Checked = v; }, 'u13l3a5', function (ok, tot, perfect) {
      if (perfect) ctx.launchConfetti();
      saveU13(ctx, 'Lesson 3', 'u13_l3_act5', "SGK L3 Act 5: Let's write", 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderLesson3(container, ctx); });

    const colorSel = container.querySelector('#u13-proj-color');
    const roomSel = container.querySelector('#u13-proj-room');
    if (colorSel) {
      colorSel.value = state.l3Project.houseColor;
      colorSel.addEventListener('change', function (e) { state.l3Project.houseColor = e.target.value; renderLesson3(container, ctx); });
    }
    if (roomSel) {
      roomSel.value = state.l3Project.favRoom;
      roomSel.addEventListener('change', function (e) { state.l3Project.favRoom = e.target.value; renderLesson3(container, ctx); });
    }
    container.querySelector('#u13-proj-spk').addEventListener('click', function () { App.Audio.speak(projSpeech); });
    container.querySelector('#u13-l3-a6-save').addEventListener('click', function () {
      App.Audio.playSuccess();
      ctx.launchConfetti();
      saveU13(ctx, 'Lesson 3', 'u13_l3_act6', "SGK L3 Act 6: Project My doll's house", 'Học', 1, 1, projSpeech);
    });
  }

  /* ================= WORKBOOK (SBT) ================= */
  function renderMatchPairsSbt(title, sub, leftItems, rightItems, ansObj, activeLeft, checked, prefix, hasImgs, ctx) {
    let html = '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + title + '</h3><div class="activity-sub">' + sub + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="' + prefix + '-check">📝 Chấm điểm</button>';
    html += '  </div>';
    html += '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">';

    html += '    <div style="display:grid;gap:8px;">';
    leftItems.forEach(function (l) {
      const chosen = ansObj[l.id] || '';
      const isAct = String(activeLeft) === String(l.id);
      let cls = 'option-btn';
      if (checked) cls += chosen === l.answer ? ' correct' : ' wrong';
      else if (isAct) cls += ' selected';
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
        ansObj[getActive()] = btn.getAttribute('data-' + prefix + '-r');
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

  function buildCrosswordCells(clues, inputs) {
    const gridMap = {};
    clues.forEach(function (cl) {
      const typed = (inputs[cl.num] || '').toLowerCase().trim();
      cl.coords.forEach(function (rc, idx) {
        const k = rc[0] + ',' + rc[1];
        const givenChar = cl.given[idx] || '';
        const userChar = typed[idx] || '';
        const prev = gridMap[k] || { target: cl.word[idx], given: '', user: '', nums: [] };
        if (givenChar) prev.given = givenChar;
        if (userChar) prev.user = userChar;
        if (idx === 0) prev.nums.push(cl.num);
        gridMap[k] = prev;
      });
    });
    return gridMap;
  }

  function renderWorkbook(container, ctx) {
    const wb = getUnit().workbook;
    let html = '';

    html += '<div class="feedback-box info" style="margin-top:0;margin-bottom:16px;"><strong>📓 ' + wb.pages + '</strong> — Tất cả bài tập được chấm tự động theo Đáp án chính thức SBT Tr. 114.</div>';

    // A1
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.a1.title + '</h3><div class="activity-sub">' + wb.a1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-sbt-a1-check">📝 Chấm điểm A1</button>';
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
        html += '<button class="btn btn-sm ' + (picked === op ? 'btn-primary' : 'btn-outline') + '" data-u13-a1="' + it.id + ':' + op + '">' + op + '</button>';
      });
      html += '    <button class="speak-btn" data-u13-a1-spk="' + it.full + '">🔊</button>';
      html += '  </div>';
      if (state.showVn) html += '<div style="font-size:13px;color:#64748b;font-weight:700;">' + it.full + ' (' + it.vn + ')</div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // A2: Interactive Crossword Puzzle
    const cwMap = buildCrosswordCells(wb.a2.clues, state.sbtA2Inputs);
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.a2.title + '</h3><div class="activity-sub">' + wb.a2.vnTitle + '</div></div>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-outline btn-sm" id="u13-cw-reset">🧹 Xóa ô chữ</button>';
    html += '      <button class="btn btn-primary btn-sm" id="u13-cw-check">📝 Chấm điểm A2</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="cw-board-wrap">';
    html += '    <div class="cw-grid">';
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = cwMap[r + ',' + c];
        if (!cell) {
          html += '<div class="cw-cell"></div>';
        } else {
          const ch = cell.given || cell.user || '';
          let cls = 'cw-cell cw-box';
          if (cell.given) cls += ' cw-given';
          else if (state.sbtA2Checked) cls += (ch === cell.target ? ' cw-ok' : ' cw-err');
          html += '<div class="' + cls + '">';
          if (cell.nums.length) html += '<span class="cw-badge-num">' + cell.nums.join('/') + '</span>';
          html += ctx.escapeHtml(ch);
          html += '</div>';
        }
      }
    }
    html += '    </div>';
    html += '    <div style="display:grid;gap:8px;">';
    wb.a2.clues.forEach(function (cl) {
      const val = (state.sbtA2Inputs[cl.num] || '').trim().toLowerCase();
      const ok = state.sbtA2Checked && val === cl.word;
      html += '<div style="display:flex;align-items:center;gap:10px;background:#f8fafc;padding:8px 10px;border-radius:12px;border:2px solid ' + (state.sbtA2Checked ? (ok ? '#16a34a' : '#dc2626') : '#e2e8f0') + ';">';
      html += '  <span class="badge badge-orange">' + cl.num + ' (' + cl.dir + ')</span>';
      html += '  <img src="' + cl.img + '" alt="" style="width:52px;height:40px;object-fit:contain;border-radius:6px;background:#fff;">';
      html += '  <input class="text-input" style="max-width:165px;min-height:38px;padding:4px 10px;font-weight:800;" data-u13-cw-in="' + cl.num + '" placeholder="' + cl.word.length + ' chữ cái..." value="' + ctx.escapeHtml(state.sbtA2Inputs[cl.num] || '') + '">';
      if (state.sbtA2Checked && !ok) html += '<span style="font-size:12px;color:#dc2626;font-weight:800;">Đáp án: ' + cl.word + '</span>';
      if (state.sbtA2Checked && ok) html += '<span>✅</span>';
      html += '</div>';
    });
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    // A3, B1
    html += renderMatchPairsSbt(wb.a3.title, wb.a3.vnTitle, wb.a3.left, wb.a3.right, state.sbtA3Answers, state.sbtA3Active, state.sbtA3Checked, 'u13a3', true, ctx);
    html += renderMatchPairsSbt(wb.b1.title, wb.b1.vnTitle, wb.b1.left, wb.b1.right, state.sbtB1Answers, state.sbtB1Active, state.sbtB1Checked, 'u13b1', false, ctx);

    // B2 with room illustration
    html += '<div style="background:#fff;border-radius:16px;padding:12px;border:2px solid #dbeafe;margin-bottom:-6px;text-align:center;">';
    html += '  <img src="' + wb.b2.img + '" alt="Bedroom items" style="max-height:175px;margin:0 auto;border-radius:10px;">';
    html += '</div>';
    html += renderMatchPairsSbt(wb.b2.title, wb.b2.vnTitle, wb.b2.left, wb.b2.right, state.sbtB2Answers, state.sbtB2Active, state.sbtB2Checked, 'u13b2', false, ctx);

    // B3: Make sentences
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.b3.title + '</h3><div class="activity-sub">' + wb.b3.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-b3-check">📝 Chấm điểm B3</button>';
    html += '  </div>';
    wb.b3.items.forEach(function (it, idx) {
      const built = state.sbtB3Built[it.id] || [];
      const builtText = built.join(' ') + (it.answer.endsWith('?') ? '?' : '.');
      const ok = state.sbtB3Checked && builtText === it.answer;
      const remaining = it.tokens.filter(function (t) { return built.indexOf(t) === -1; });
      html += '<div style="background:#f8fafc;border:2px solid ' + (state.sbtB3Checked ? (ok ? '#16a34a' : '#dc2626') : '#e2e8f0') + ';border-radius:14px;padding:12px;margin-bottom:10px;">';
      html += '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>Câu ' + (idx + 1) + ': ' + (state.showVn ? it.vn : '') + '</strong><button class="btn btn-outline btn-sm" data-u13-b3-clr="' + it.id + '">🧹 Xếp lại</button></div>';
      html += '  <div style="min-height:44px;padding:8px;border-radius:10px;border:2px dashed #93c5fd;background:#fff;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">';
      if (!built.length) html += '<span style="color:#94a3b8;font-size:13px;font-weight:700;">Chạm từng thẻ từ bên dưới...</span>';
      built.forEach(function (t, ti) {
        html += '<button class="word-tile active-tile" data-u13-b3-rem="' + it.id + ':' + ti + '">' + ctx.escapeHtml(t) + '</button>';
      });
      html += '  </div>';
      html += '  <div class="word-bank" style="min-height:0;margin-bottom:0;">';
      remaining.forEach(function (t) {
        html += '<button class="word-tile" data-u13-b3-add="' + it.id + '" data-tok="' + ctx.escapeHtml(t) + '">' + ctx.escapeHtml(t) + '</button>';
      });
      html += '  </div>';
      if (state.sbtB3Checked) {
        html += '<div style="margin-top:6px;font-size:13px;font-weight:800;color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✅ Chính xác: ' + it.answer : '❌ Đáp án: ' + it.answer) + ' <button class="speak-btn" data-u13-b3-spk="' + ctx.escapeHtml(it.answer) + '">🔊</button></div>';
      }
      html += '</div>';
    });
    html += '</section>';

    // C: Speaking
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.c1.title + '</h3><div class="activity-sub">' + wb.c1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-sbt-c-check">📝 Chấm điểm Speaking</button>';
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
        html += '<button class="btn btn-sm ' + (picked === op ? 'btn-primary' : 'btn-outline') + '" data-u13-c-pick="' + it.id + '" data-val="' + ctx.escapeHtml(op) + '">' + ctx.escapeHtml(op) + '</button>';
      });
      html += '    <button class="speak-btn" data-u13-c-spk="' + ctx.escapeHtml(it.full) + '">🔊 Đọc</button>';
      html += '  </div>';
      if (state.showVn) html += '<div style="font-size:12px;color:#64748b;font-weight:700;">' + it.vn + '</div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // D1 Read and match
    html += renderMatchPairsSbt(wb.d1.title, wb.d1.vnTitle, wb.d1.left, wb.d1.right, state.sbtD1Answers, state.sbtD1Active, state.sbtD1Checked, 'u13d1', true, ctx);

    // D2 Read and complete
    function renderSlotBox(ansMap, activeKey, checkedFlag, blanksDef, bid, num, prefix) {
      const val = ansMap[bid] || '';
      const def = blanksDef.find(function (b) { return b.id === bid; });
      let cls = 'blank-slot';
      if (activeKey === bid) cls += ' active-blank';
      if (checkedFlag && val) cls += (val === def.answer ? ' correct' : ' wrong');
      return '(' + num + ') <button type="button" class="' + cls + '" data-' + prefix + '-slot="' + bid + '">' + (val || '_____') + '</button>';
    }

    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.d2.title + '</h3><div class="activity-sub">' + wb.d2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-d2-check">📝 Chấm điểm D2</button>';
    html += '  </div>';
    html += '  <div class="word-bank" style="background:#f0f9ff;padding:10px;border-radius:14px;border:2px dashed #38bdf8;margin-bottom:14px;">';
    wb.d2.bank.forEach(function (w) {
      html += '<button class="word-tile" data-u13d2-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div style="font-size:17px;font-weight:800;line-height:2.1;background:#f8fafc;padding:16px;border-radius:14px;border:2px solid #cbd5e1;">';
    html += '    This is my ' + renderSlotBox(state.sbtD2Answers, state.sbtD2Active, state.sbtD2Checked, wb.d2.blanks, 'd2_1', 1, 'u13d2') + '. ';
    html += '    Come ' + renderSlotBox(state.sbtD2Answers, state.sbtD2Active, state.sbtD2Checked, wb.d2.blanks, 'd2_2', 2, 'u13d2') + ', please! ';
    html += '    The desk and the chairs are ' + renderSlotBox(state.sbtD2Answers, state.sbtD2Active, state.sbtD2Checked, wb.d2.blanks, 'd2_3', 3, 'u13d2') + '. ';
    html += '    My school things and the ' + renderSlotBox(state.sbtD2Answers, state.sbtD2Active, state.sbtD2Checked, wb.d2.blanks, 'd2_4', 4, 'u13d2') + ' ';
    html += '    are ' + renderSlotBox(state.sbtD2Answers, state.sbtD2Active, state.sbtD2Checked, wb.d2.blanks, 'd2_5', 5, 'u13d2') + ' the table.';
    html += '  </div>';
    html += '  <button class="speak-btn" style="margin-top:10px;" id="u13-d2-spk">🔊 Nghe đoạn văn D2</button>';
    html += '</section>';

    // E1 Write the answers
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.e1.title + '</h3><div class="activity-sub">' + wb.e1.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-e1-check">📝 Chấm điểm E1</button>';
    html += '  </div>';
    html += '  <div style="display:grid;gap:12px;">';
    wb.e1.items.forEach(function (it) {
      const val = state.sbtE1Answers[it.id] || '';
      const ok = state.sbtE1Checked && val.trim().toLowerCase() === it.answer.toLowerCase();
      html += '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;background:#f8fafc;padding:12px;border-radius:14px;border:2px solid #e2e8f0;">';
      html += '  <img src="' + it.img + '" alt="" style="width:110px;height:74px;object-fit:cover;border-radius:10px;">';
      html += '  <div style="flex:1;min-width:220px;">';
      html += '    <div style="font-weight:900;margin-bottom:6px;">' + ctx.escapeHtml(it.q) + '</div>';
      html += '    <input class="text-input" style="max-width:300px;margin-bottom:6px;" data-u13-e1-in="' + it.id + '" placeholder="Gõ câu trả lời hoặc chạm gợi ý..." value="' + ctx.escapeHtml(val) + '">';
      html += '    <div style="display:flex;gap:6px;flex-wrap:wrap;">';
      it.bank.forEach(function (opt) {
        html += '<button class="btn btn-sm ' + (val === opt ? 'btn-primary' : 'btn-outline') + '" data-u13-e1-pick="' + it.id + '" data-val="' + ctx.escapeHtml(opt) + '">' + ctx.escapeHtml(opt) + '</button>';
      });
      html += '      <button class="speak-btn" data-u13-e1-spk="' + ctx.escapeHtml(it.answer) + '">🔊</button>';
      html += '    </div>';
      if (state.sbtE1Checked) {
        html += '<div style="margin-top:6px;font-size:12px;font-weight:800;color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✅ Đúng! ' : '❌ Chưa đúng! ') + it.explain + '</div>';
      }
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</section>';

    // E2 Look and write
    html += '<section class="activity-card">';
    html += '  <div class="activity-header">';
    html += '    <div><h3 class="activity-title">' + wb.e2.title + '</h3><div class="activity-sub">' + wb.e2.vnTitle + '</div></div>';
    html += '    <button class="btn btn-primary btn-sm" id="u13-e2-check">📝 Chấm điểm E2</button>';
    html += '  </div>';
    html += '  <div style="text-align:center;margin-bottom:12px;"><img src="' + wb.e2.img + '" alt="" style="max-height:190px;margin:0 auto;border-radius:12px;"></div>';
    html += '  <div class="word-bank" style="background:#f0f9ff;padding:10px;border-radius:14px;border:2px dashed #38bdf8;margin-bottom:14px;">';
    wb.e2.bank.forEach(function (w) {
      html += '<button class="word-tile" data-u13e2-bank="' + w + '">' + w + '</button>';
    });
    html += '  </div>';
    html += '  <div style="font-size:17px;font-weight:800;line-height:2.1;background:#f8fafc;padding:16px;border-radius:14px;border:2px solid #cbd5e1;">';
    html += '    This is my ' + renderSlotBox(state.sbtE2Answers, state.sbtE2Active, state.sbtE2Checked, wb.e2.blanks, 'e2_1', 1, 'u13e2') + '. Look! The table is here. ';
    html += '    The bed is ' + renderSlotBox(state.sbtE2Answers, state.sbtE2Active, state.sbtE2Checked, wb.e2.blanks, 'e2_2', 2, 'u13e2') + '. ';
    html += '    The doll is ' + renderSlotBox(state.sbtE2Answers, state.sbtE2Active, state.sbtE2Checked, wb.e2.blanks, 'e2_3', 3, 'u13e2') + ' the bed. ';
    html += '    My school bag and the lamps are on the ' + renderSlotBox(state.sbtE2Answers, state.sbtE2Active, state.sbtE2Checked, wb.e2.blanks, 'e2_4', 4, 'u13e2') + '.';
    html += '  </div>';
    html += '  <button class="speak-btn" style="margin-top:10px;" id="u13-e2-spk">🔊 Nghe đoạn văn E2</button>';
    html += '</section>';

    container.innerHTML = html;

    // A1 events
    container.querySelectorAll('[data-u13-a1]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.getAttribute('data-u13-a1').split(':');
        state.sbtA1Answers[p[0]] = p[1];
        state.sbtA1Checked = false;
        App.Audio.playClick();
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13-a1-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u13-a1-spk')); });
    });
    container.querySelector('#u13-sbt-a1-check').addEventListener('click', function () {
      state.sbtA1Checked = true;
      let sc = 0;
      wb.a1.items.forEach(function (it) { if (state.sbtA1Answers[it.id] === it.answer) sc++; });
      if (sc === 2) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_a1', 'SBT ' + wb.a1.title, 'Luyện tập', sc, 2, 'Đúng ' + sc + '/2');
      renderWorkbook(container, ctx);
    });

    // A2 Crossword events
    container.querySelectorAll('[data-u13-cw-in]').forEach(function (inp) {
      inp.addEventListener('input', function (e) {
        const num = inp.getAttribute('data-u13-cw-in');
        state.sbtA2Inputs[num] = e.target.value;
        state.sbtA2Checked = false;
        const pos = e.target.selectionStart;
        renderWorkbook(container, ctx);
        const restored = container.querySelector('[data-u13-cw-in="' + num + '"]');
        if (restored) {
          restored.focus();
          restored.setSelectionRange(pos, pos);
        }
      });
    });
    container.querySelector('#u13-cw-reset').addEventListener('click', function () {
      state.sbtA2Inputs = { 1: '', 2: '', 3: '', 4: '', 5: '', 6: '' };
      state.sbtA2Checked = false;
      renderWorkbook(container, ctx);
    });
    container.querySelector('#u13-cw-check').addEventListener('click', function () {
      state.sbtA2Checked = true;
      let sc = 0;
      wb.a2.clues.forEach(function (cl) {
        if ((state.sbtA2Inputs[cl.num] || '').trim().toLowerCase() === cl.word) sc++;
      });
      if (sc === wb.a2.clues.length) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_a2', 'SBT ' + wb.a2.title, 'Luyện tập', sc, wb.a2.clues.length, 'Đúng ' + sc + '/' + wb.a2.clues.length + ' từ');
      renderWorkbook(container, ctx);
    });

    // Matching A3, B1, B2, D1
    wireMatchPairsSbt(container, wb.a3.left, state.sbtA3Answers, function () { return state.sbtA3Active; }, function (v) { state.sbtA3Active = v; }, function (v) { state.sbtA3Checked = v; }, 'u13a3', function (ok, tot) {
      if (ok === tot) ctx.launchConfetti();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_a3', 'SBT ' + wb.a3.title, 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderWorkbook(container, ctx); });

    wireMatchPairsSbt(container, wb.b1.left, state.sbtB1Answers, function () { return state.sbtB1Active; }, function (v) { state.sbtB1Active = v; }, function (v) { state.sbtB1Checked = v; }, 'u13b1', function (ok, tot) {
      if (ok === tot) ctx.launchConfetti();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_b1', 'SBT ' + wb.b1.title, 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderWorkbook(container, ctx); });

    wireMatchPairsSbt(container, wb.b2.left, state.sbtB2Answers, function () { return state.sbtB2Active; }, function (v) { state.sbtB2Active = v; }, function (v) { state.sbtB2Checked = v; }, 'u13b2', function (ok, tot) {
      if (ok === tot) ctx.launchConfetti();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_b2', 'SBT ' + wb.b2.title, 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderWorkbook(container, ctx); });

    wireMatchPairsSbt(container, wb.d1.left, state.sbtD1Answers, function () { return state.sbtD1Active; }, function (v) { state.sbtD1Active = v; }, function (v) { state.sbtD1Checked = v; }, 'u13d1', function (ok, tot) {
      if (ok === tot) ctx.launchConfetti();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_d1', 'SBT ' + wb.d1.title, 'Luyện tập', ok, tot, 'Đúng ' + ok + '/' + tot);
    }, function () { renderWorkbook(container, ctx); });

    // B3 events
    container.querySelectorAll('[data-u13-b3-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.sbtB3Built[b.getAttribute('data-u13-b3-add')].push(b.getAttribute('data-tok'));
        state.sbtB3Checked = false;
        App.Audio.playClick();
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13-b3-rem]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.getAttribute('data-u13-b3-rem').split(':');
        state.sbtB3Built[p[0]].splice(Number(p[1]), 1);
        state.sbtB3Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13-b3-clr]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.sbtB3Built[b.getAttribute('data-u13-b3-clr')] = [];
        state.sbtB3Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13-b3-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u13-b3-spk')); });
    });
    container.querySelector('#u13-b3-check').addEventListener('click', function () {
      state.sbtB3Checked = true;
      let sc = 0;
      wb.b3.items.forEach(function (it) {
        const txt = state.sbtB3Built[it.id].join(' ') + (it.answer.endsWith('?') ? '?' : '.');
        if (txt === it.answer) sc++;
      });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_b3', 'SBT ' + wb.b3.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });

    // C Speaking
    container.querySelectorAll('[data-u13-c-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        const val = b.getAttribute('data-val');
        state.sbtCAnswers[b.getAttribute('data-u13-c-pick')] = val;
        state.sbtCChecked = false;
        App.Audio.speak(val);
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13-c-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u13-c-spk')); });
    });
    container.querySelector('#u13-sbt-c-check').addEventListener('click', function () {
      state.sbtCChecked = true;
      let sc = 0;
      wb.c1.items.forEach(function (it) { if (state.sbtCAnswers[it.id] === it.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_c1', 'SBT ' + wb.c1.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });

    // D2 blank fill
    const d2Ids = ['d2_1', 'd2_2', 'd2_3', 'd2_4', 'd2_5'];
    container.querySelectorAll('[data-u13d2-slot]').forEach(function (b) {
      b.addEventListener('click', function () {
        const bid = b.getAttribute('data-u13d2-slot');
        if (state.sbtD2Answers[bid]) state.sbtD2Answers[bid] = '';
        state.sbtD2Active = bid;
        state.sbtD2Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13d2-bank]').forEach(function (b) {
      b.addEventListener('click', function () {
        const w = b.getAttribute('data-u13d2-bank');
        state.sbtD2Answers[state.sbtD2Active || 'd2_1'] = w;
        App.Audio.speak(w);
        const nxt = d2Ids.find(function (id) { return !state.sbtD2Answers[id]; });
        if (nxt) state.sbtD2Active = nxt;
        state.sbtD2Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelector('#u13-d2-spk').addEventListener('click', function () { App.Audio.speak(wb.d2.fullSpeak); });
    container.querySelector('#u13-d2-check').addEventListener('click', function () {
      state.sbtD2Checked = true;
      let sc = 0;
      wb.d2.blanks.forEach(function (b) { if (state.sbtD2Answers[b.id] === b.answer) sc++; });
      if (sc === 5) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_d2', 'SBT ' + wb.d2.title, 'Luyện tập', sc, 5, 'Đúng ' + sc + '/5');
      renderWorkbook(container, ctx);
    });

    // E1
    container.querySelectorAll('[data-u13-e1-in]').forEach(function (inp) {
      inp.addEventListener('input', function (e) {
        state.sbtE1Answers[inp.getAttribute('data-u13-e1-in')] = e.target.value;
      });
    });
    container.querySelectorAll('[data-u13-e1-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        const val = b.getAttribute('data-val');
        state.sbtE1Answers[b.getAttribute('data-u13-e1-pick')] = val;
        state.sbtE1Checked = false;
        App.Audio.speak(val);
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13-e1-spk]').forEach(function (b) {
      b.addEventListener('click', function () { App.Audio.speak(b.getAttribute('data-u13-e1-spk')); });
    });
    container.querySelector('#u13-e1-check').addEventListener('click', function () {
      state.sbtE1Checked = true;
      let sc = 0;
      wb.e1.items.forEach(function (it) {
        if ((state.sbtE1Answers[it.id] || '').trim().toLowerCase() === it.answer.toLowerCase()) sc++;
      });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_e1', 'SBT ' + wb.e1.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });

    // E2
    const e2Ids = ['e2_1', 'e2_2', 'e2_3', 'e2_4'];
    container.querySelectorAll('[data-u13e2-slot]').forEach(function (b) {
      b.addEventListener('click', function () {
        const bid = b.getAttribute('data-u13e2-slot');
        if (state.sbtE2Answers[bid]) state.sbtE2Answers[bid] = '';
        state.sbtE2Active = bid;
        state.sbtE2Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelectorAll('[data-u13e2-bank]').forEach(function (b) {
      b.addEventListener('click', function () {
        const w = b.getAttribute('data-u13e2-bank');
        state.sbtE2Answers[state.sbtE2Active || 'e2_1'] = w;
        App.Audio.speak(w);
        const nxt = e2Ids.find(function (id) { return !state.sbtE2Answers[id]; });
        if (nxt) state.sbtE2Active = nxt;
        state.sbtE2Checked = false;
        renderWorkbook(container, ctx);
      });
    });
    container.querySelector('#u13-e2-spk').addEventListener('click', function () { App.Audio.speak(wb.e2.fullSpeak); });
    container.querySelector('#u13-e2-check').addEventListener('click', function () {
      state.sbtE2Checked = true;
      let sc = 0;
      wb.e2.blanks.forEach(function (b) { if (state.sbtE2Answers[b.id] === b.answer) sc++; });
      if (sc === 4) { App.Audio.playFanfare(); ctx.launchConfetti(); } else App.Audio.playTryAgain();
      saveU13(ctx, 'Sách Bài Tập Unit 13', 'u13_sbt_e2', 'SBT ' + wb.e2.title, 'Luyện tập', sc, 4, 'Đúng ' + sc + '/4');
      renderWorkbook(container, ctx);
    });
  }

  function renderFlashcards(container, ctx) {
    if (App.QuizletVocabView) {
      App.QuizletVocabView.render(container, ctx, 'unit13');
    }
  }

  function render(container, ctx, switcherHtml) {
    const reqSub = ctx && ctx.consumePendingSubtab && ctx.consumePendingSubtab();
    if (reqSub) {
      state.subtab = reqSub;
    }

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
    html += '      <button class="btn btn-white btn-sm" id="u13-toggle-vn-btn">' + (state.showVn ? '🇻🇳 Đang hiện tiếng Việt' : '🇬🇧 Đang ẩn tiếng Việt') + '</button>';
    html += '      <button class="btn btn-soft btn-sm" id="u13-go-quizlet-btn">📚 Quizlet Từ vựng</button>';
    html += '      <button class="btn btn-orange btn-sm" id="u13-go-practice-btn">🎮 Luyện tập Unit 13</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="subtabs">';
    lessons.forEach(function (ls, i) {
      const icons = ['📘', '📗', '📙'];
      html += '<button class="subtab ' + (state.subtab === ls.id ? 'active' : '') + '" data-u13-subtab="' + ls.id + '">' + icons[i] + ' ' + ls.title + ' (' + ls.pages + ')</button>';
    });
    html += '<button class="subtab ' + (state.subtab === 'workbook' ? 'active' : '') + '" data-u13-subtab="workbook">📓 Sách Bài Tập (SBT Tr. 60–63)</button>';
    html += '<button class="subtab ' + (state.subtab === 'flashcards' ? 'active' : '') + '" data-u13-subtab="flashcards">📚 Quizlet Từ vựng (14 từ)</button>';
    html += '</div>';

    html += '<div id="u13-lesson-body"></div>';
    container.innerHTML = html;

    container.querySelectorAll('[data-switch-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
          App.QuizletVocabView.stopTimers();
        }
        if (ctx.setActiveUnitId) ctx.setActiveUnitId(btn.getAttribute('data-switch-unit'), true);
      });
    });

    container.querySelector('#u13-toggle-vn-btn').addEventListener('click', function () {
      App.Audio.playClick();
      state.showVn = !state.showVn;
      render(container, ctx, switcherHtml);
    });

    container.querySelector('#u13-go-quizlet-btn').addEventListener('click', function () {
      App.Audio.playClick();
      App.Audio.stopSpeaking();
      state.subtab = 'flashcards';
      render(container, ctx, switcherHtml);
    });

    container.querySelector('#u13-go-practice-btn').addEventListener('click', function () {
      App.Audio.playClick();
      ctx.navigate('practice', 'unit13');
    });

    container.querySelectorAll('[data-u13-subtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        App.Audio.stopSpeaking();
        if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
          App.QuizletVocabView.stopTimers();
        }
        state.subtab = btn.getAttribute('data-u13-subtab');
        render(container, ctx, switcherHtml);
      });
    });

    const body = container.querySelector('#u13-lesson-body');
    if (state.subtab === 'lesson1') renderLesson1(body, ctx);
    else if (state.subtab === 'lesson2') renderLesson2(body, ctx);
    else if (state.subtab === 'lesson3') renderLesson3(body, ctx);
    else if (state.subtab === 'workbook') renderWorkbook(body, ctx);
    else renderFlashcards(body, ctx);
  }

  App.Unit13LessonView = { render: render };
})(window);
