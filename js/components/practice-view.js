(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const state = {
    lastUnitId: null,
    activeGame: null,
    // Shared sequential quiz state
    qIdx: 0,
    score: 0,
    answered: false,
    pickedKey: null,
    history: [],
    startTime: 0,
    finished: false,
    // Sentence builder & word scramble
    sbAvailable: [],
    sbChosen: [],
    // Memory match
    memPairCount: 8,
    memCards: [],
    memFlipped: [],
    memMatched: {},
    memMoves: 0,
    memCombo: 0,
    memMaxCombo: 0,
    memLock: false,
    memPeekUsed: false,
    memTimerId: null,
    // Mini test
    mtAnswers: {}
  };

  function getActiveUnitId(ctx) {
    return (ctx && ctx.getActiveUnitId && ctx.getActiveUnitId()) || state.lastUnitId || 'unit11';
  }

  function getUnitCfg(ctx) {
    const uid = getActiveUnitId(ctx);
    if (uid === 'unit15') {
      return {
        uid: 'unit15',
        unitName: 'Unit 15: At the dining table',
        lessonLabel: 'Luyện tập Unit 15',
        sbtLessonLabel: 'Sách Bài Tập Unit 15',
        testLessonLabel: 'Kiểm tra Unit 15',
        prefix: 'u15_',
        data: App.UNIT15,
        slot4Id: 'dining',
        slot4Icon: '🍽️',
        slot4Title: '4. Khám phá bàn ăn & Đồ ăn / Đồ uống',
        slot4Desc: 'Nhìn ảnh phân biệt Food (rice, beans, fish, meat, bread, chicken, eggs) và Drinks (juice, milk, water).',
        slot4Badge: '10 câu • Bàn ăn',
        slot4QuizTitle: '🍽️ Khám phá bàn ăn & Món ăn',
        slot4ActivityName: 'Luyện tập: Đồ ăn & Đồ uống Unit 15',
        slot4Key: 'u15_prac_dining',
        listeningDesc: '8 câu nghe giọng đọc tiếng Anh về mời và gọi món ăn/đồ uống Unit 15.',
        grammarDesc: "Phân biệt Would you like some ...?, What would you like to eat/drink? và ngữ âm ea (bread / meat).",
        sbtDesc: '10 câu chọn lọc từ Sách Bài Tập Unit 15 (Tr. 68–71) kèm đáp án & giải thích.',
        scrambleDesc: 'Chạm từng chữ cái bị xáo trộn để đánh vần chuẩn 8 từ vựng bàn ăn Unit 15!',
        heroDesc: '8 trò chơi & bài kiểm tra Unit 15 (At the dining table) chấm điểm ngay, giữ nguyên toàn bộ kết quả cũ!'
      };
    }
    if (uid === 'unit14') {
      return {
        uid: 'unit14',
        unitName: 'Unit 14: My bedroom',
        lessonLabel: 'Luyện tập Unit 14',
        sbtLessonLabel: 'Sách Bài Tập Unit 14',
        testLessonLabel: 'Kiểm tra Unit 14',
        prefix: 'u14_',
        data: App.UNIT14,
        slot4Id: 'bedrooms',
        slot4Icon: '🛏️',
        slot4Title: '4. Khám phá phòng ngủ & Miêu tả big / small',
        slot4Desc: 'Nhìn ảnh phân biệt đồ vật (bed, desk, door, window, lamp) và tính từ big/small, new/old.',
        slot4Badge: '10 câu • Phòng ngủ',
        slot4QuizTitle: '🛏️ Khám phá phòng ngủ & Miêu tả',
        slot4ActivityName: 'Luyện tập: Phòng ngủ & Tính từ Unit 14',
        slot4Key: 'u14_prac_bedrooms',
        listeningDesc: '8 câu nghe giọng đọc tiếng Anh về đồ vật và miêu tả phòng ngủ Unit 14.',
        grammarDesc: "Phân biệt There's / There are, It's / They're, The ... is/are và ngữ âm oo (room / door).",
        sbtDesc: '10 câu chọn lọc từ Sách Bài Tập Unit 14 (Tr. 64–67) kèm đáp án & giải thích.',
        scrambleDesc: 'Chạm từng chữ cái bị xáo trộn để đánh vần chuẩn 8 từ vựng phòng ngủ Unit 14!',
        heroDesc: '8 trò chơi & bài kiểm tra Unit 14 (My bedroom) chấm điểm ngay, giữ nguyên toàn bộ kết quả cũ!'
      };
    }
    if (uid === 'unit13') {
      return {
        uid: 'unit13',
        unitName: 'Unit 13: My house',
        lessonLabel: 'Luyện tập Unit 13',
        sbtLessonLabel: 'Sách Bài Tập Unit 13',
        testLessonLabel: 'Kiểm tra Unit 13',
        prefix: 'u13_',
        data: App.UNIT13,
        slot4Id: 'houses',
        slot4Icon: '🏠',
        slot4Title: '4. Khám phá ngôi nhà & Vị trí in / on',
        slot4Desc: 'Nhìn ảnh phân biệt các phòng trong nhà, vị trí gần/xa (here/there) và giới từ in/on.',
        slot4Badge: '10 câu • Nhà & Phòng',
        slot4QuizTitle: '🏠 Khám phá ngôi nhà & Vị trí',
        slot4ActivityName: 'Luyện tập: Phòng & Vị trí Unit 13',
        slot4Key: 'u13_prac_houses',
        listeningDesc: '8 câu nghe giọng đọc tiếng Anh về các phòng & vị trí đồ vật Unit 13.',
        grammarDesc: "Phân biệt Where's / Where are, It's / They're, here/there, in/on và ngữ âm ou / ow.",
        sbtDesc: '10 câu chọn lọc từ Sách Bài Tập Unit 13 (Tr. 60–63) kèm tranh minh họa & giải thích.',
        scrambleDesc: 'Chạm từng chữ cái bị xáo trộn để đánh vần chuẩn 8 từ vựng ngôi nhà Unit 13!',
        heroDesc: '8 trò chơi & bài kiểm tra Unit 13 (My house) chấm điểm ngay, giữ nguyên toàn bộ kết quả cũ!'
      };
    }
    if (uid === 'unit12') {
      return {
        uid: 'unit12',
        unitName: 'Unit 12: Jobs',
        lessonLabel: 'Luyện tập Unit 12',
        sbtLessonLabel: 'Sách Bài Tập Unit 12',
        testLessonLabel: 'Kiểm tra Unit 12',
        prefix: 'u12_',
        data: App.UNIT12,
        slot4Id: 'jobs',
        slot4Icon: '💼',
        slot4Title: '4. Đoán nghề nhanh & Clap for "yes"',
        slot4Desc: 'Nhìn tranh phân biệt nhanh 8 nghề nghiệp và mẫu câu Is he/she ...? (Yes/No).',
        slot4Badge: '10 câu • Nghề nghiệp',
        slot4QuizTitle: '💼 Đoán nghề nhanh & Yes/No',
        slot4ActivityName: 'Luyện tập: Đoán nghề nhanh Unit 12',
        slot4Key: 'u12_prac_jobs',
        listeningDesc: '8 câu nghe giọng đọc tiếng Anh về nghề nghiệp gia đình Unit 12. Chấm điểm ngay!',
        grammarDesc: "Phân biệt his/her, He's/She's, Is he/she...? và ngữ âm -er / -or có giải thích.",
        sbtDesc: '10 câu chọn lọc từ Sách Bài Tập Unit 12 (Tr. 56–59) kèm ảnh minh họa & đáp án.',
        scrambleDesc: 'Chạm từng chữ cái bị xáo trộn để đánh vần chuẩn 8 nghề nghiệp Unit 12!',
        heroDesc: '8 trò chơi & bài kiểm tra Unit 12 (Jobs) chấm điểm ngay, giữ nguyên toàn bộ điểm Unit 11!'
      };
    }
    return {
      uid: 'unit11',
      unitName: 'Unit 11: My family',
      lessonLabel: 'Luyện tập Unit 11',
      sbtLessonLabel: 'Sách Bài Tập Unit 11',
      testLessonLabel: 'Kiểm tra Unit 11',
      prefix: 'u11_',
      data: App.UNIT11,
      slot4Id: 'numbers',
      slot4Icon: '🎂',
      slot4Title: '4. Thổi nến đoán số 11–20',
      slot4Desc: 'Nhận diện và tránh bẫy chính tả các số eleven đến twenty (fifteen, twelve, eighteen...).',
      slot4Badge: '10 câu • Số đếm',
      slot4QuizTitle: '🎂 Thổi nến đoán số 11–20',
      slot4ActivityName: 'Luyện tập: Số đếm 11–20',
      slot4Key: 'u11_prac_numbers',
      listeningDesc: '8 câu nghe giọng đọc tiếng Anh về gia đình và tuổi 11–20. Chấm điểm ngay!',
      grammarDesc: "Phân biệt this/that, He's/She's, am/is và ngữ âm o / ure có giải thích chi tiết.",
      sbtDesc: '10 câu hay nhất từ Sách Bài Tập Unit 11 (Tr. 52–55) kèm ảnh minh họa & đáp án.',
      scrambleDesc: 'Chạm từng chữ cái bị xáo trộn để đánh vần chuẩn từ vựng gia đình & số đếm 11–20!',
      heroDesc: '8 trò chơi & bài kiểm tra chấm điểm ngay, có giải thích và tự động lưu kết quả lên Google Sheets (giữ nguyên toàn bộ điểm cũ)!'
    };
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

  function render(container, ctx) {
    const curUnit = getActiveUnitId(ctx);
    if (state.lastUnitId && state.lastUnitId !== curUnit) {
      state.activeGame = null;
      clearMemoryTimer();
    }
    state.lastUnitId = curUnit;

    if (!state.activeGame) {
      renderHub(container, ctx);
    } else if (state.activeGame === 'memory') {
      renderMemoryGame(container, ctx);
    } else if (state.activeGame === 'sentence') {
      renderSentenceGame(container, ctx);
    } else if (state.activeGame === 'scramble') {
      renderScrambleGame(container, ctx);
    } else if (state.activeGame === 'minitest') {
      renderMiniTest(container, ctx);
    } else {
      renderStepQuiz(container, ctx);
    }
  }

  function getBestScoreFor(records, key) {
    let best = null;
    (records || []).forEach(function (r) {
      if (r.activityKey === key) {
        if (!best || r.percentage > best.percentage) best = r;
      }
    });
    return best;
  }

  function renderHub(container, ctx) {
    const uc = getUnitCfg(ctx);
    const records = ctx.records || [];
    const games = [
      {
        id: 'listening',
        key: uc.prefix + 'prac_listening',
        icon: '🎧',
        bg: '#e0f2fe',
        title: '1. Thử thách Nghe & Chọn',
        desc: uc.listeningDesc,
        badge: '8 câu • Chấm ngay'
      },
      {
        id: 'memory',
        key: uc.prefix + 'prac_memory',
        icon: '🃏',
        bg: '#fce7f3',
        title: '2. Lật thẻ ghép cặp 3D',
        desc: 'Chọn 8, 12, 16 hoặc 24 ô! Lật thẻ 3D kèm hình minh họa & phát âm chuẩn.',
        badge: '8–24 ô • Trí nhớ 3D'
      },
      {
        id: 'sentence',
        key: uc.prefix + 'prac_sentence',
        icon: '🧩',
        bg: '#ffedd5',
        title: '3. Ghép câu chuẩn SGK',
        desc: 'Chạm các thẻ từ để xếp thành 8 câu hỏi & trả lời đúng ngữ pháp (siêu dễ trên iPad).',
        badge: '8 câu • Xếp từ'
      },
      {
        id: uc.slot4Id,
        key: uc.slot4Key,
        icon: uc.slot4Icon,
        bg: '#fef9c3',
        title: uc.slot4Title,
        desc: uc.slot4Desc,
        badge: uc.slot4Badge
      },
      {
        id: 'grammar',
        key: uc.prefix + 'prac_grammar',
        icon: '✨',
        bg: '#ede9fe',
        title: '5. Cao thủ Ngữ pháp & Ngữ âm',
        desc: uc.grammarDesc,
        badge: '8 câu • Trắc nghiệm'
      },
      {
        id: 'sbtmix',
        key: uc.prefix + 'prac_sbt_mix',
        icon: '📓',
        bg: '#fae8ff',
        title: '6. Thử thách Sách Bài Tập',
        desc: uc.sbtDesc,
        badge: '10 câu • Mới từ SBT'
      },
      {
        id: 'scramble',
        key: uc.prefix + 'prac_scramble',
        icon: '🔤',
        bg: '#ccfbf1',
        title: '7. Xếp chữ cái (SBT)',
        desc: uc.scrambleDesc,
        badge: '8 từ • Đánh vần'
      },
      {
        id: 'minitest',
        key: uc.prefix + 'prac_minitest',
        icon: '🏆',
        bg: '#dcfce7',
        title: '8. Kiểm tra tổng kết ' + uc.unitName.split(':')[0],
        desc: 'Bài kiểm tra tổng hợp 12 câu (Nghe – Từ vựng – Mẫu câu – Ngữ âm – Đọc hiểu) lưu bảng vàng.',
        badge: '12 câu • Kiểm tra'
      }
    ];

    let html = '<div class="unit-switcher-bar">';
    html += '  <span style="font-weight:800;color:#c2410c;font-size:14px;">🎮 Đang luyện tập:</span>';
    html += '  <div class="unit-switcher-pills">';
    html += '    <button class="unit-switch-btn ' + (uc.uid === 'unit11' ? 'active' : '') + '" data-prac-unit="unit11">📖 Unit 11: My family</button>';
    html += '    <button class="unit-switch-btn ' + (uc.uid === 'unit12' ? 'active' : '') + '" data-prac-unit="unit12">💼 Unit 12: Jobs</button>';
    html += '    <button class="unit-switch-btn ' + (uc.uid === 'unit13' ? 'active' : '') + '" data-prac-unit="unit13">🏠 Unit 13: My house</button>';
    html += '    <button class="unit-switch-btn ' + (uc.uid === 'unit14' ? 'active' : '') + '" data-prac-unit="unit14">🛏️ Unit 14: My bedroom</button>';
    html += '    <button class="unit-switch-btn ' + (uc.uid === 'unit15' ? 'active' : '') + '" data-prac-unit="unit15">🍽️ Unit 15: At the dining table <span class="badge badge-green" style="font-size:11px;padding:1px 6px;">Mới</span></button>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="card page-hero-banner" style="background:linear-gradient(135deg,#f97316,#fb923c);color:#fff;border:none;">';
    html += '  <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">🎮 Chấm bài tức thì • Kết hợp SGK &amp; SBT</span>';
    html += '  <h2 style="margin:6px 0 4px;font-size:26px;font-weight:900;">Khu Luyện Tập ' + uc.unitName + '</h2>';
    html += '  <div style="opacity:0.95;font-weight:700;">' + uc.heroDesc + '</div>';
    html += '</div>';

    html += '<div class="practice-grid">';
    games.forEach(function (g) {
      const best = getBestScoreFor(records, g.key);
      html += '<div class="game-card" data-start-game="' + g.id + '">';
      html += '  <div>';
      html += '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
      html += '      <div class="game-icon" style="background:' + g.bg + ';">' + g.icon + '</div>';
      html += '      <span class="badge badge-blue">' + g.badge + '</span>';
      html += '    </div>';
      html += '    <h3 style="margin:0 0 6px;font-size:19px;font-weight:900;">' + g.title + '</h3>';
      html += '    <div style="font-size:14px;color:#475569;font-weight:600;">' + g.desc + '</div>';
      html += '  </div>';
      html += '  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;">';
      if (best) {
        html += '<span class="badge badge-green">Cao nhất: ' + best.percentage + '% (' + '⭐'.repeat(best.stars || 1) + ')</span>';
      } else {
        html += '<span class="badge badge-gray">Chưa làm lần nào</span>';
      }
      html += '    <button class="btn btn-primary btn-sm">Chơi ngay →</button>';
      html += '  </div>';
      html += '</div>';
    });
    html += '</div>';

    container.innerHTML = html;

    container.querySelectorAll('[data-prac-unit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const uid = btn.getAttribute('data-prac-unit');
        state.activeGame = null;
        if (ctx.setActiveUnitId) ctx.setActiveUnitId(uid, true);
      });
    });

    container.querySelectorAll('[data-start-game]').forEach(function (card) {
      card.addEventListener('click', function () {
        App.Audio.playClick();
        startGame(card.getAttribute('data-start-game'), container, ctx);
      });
    });
  }

  function startGame(gameId, container, ctx) {
    const uc = getUnitCfg(ctx);
    state.lastUnitId = uc.uid;
    state.activeGame = gameId;
    state.qIdx = 0;
    state.score = 0;
    state.answered = false;
    state.pickedKey = null;
    state.history = [];
    state.startTime = Date.now();
    state.finished = false;
    state.mtAnswers = {};

    clearMemoryTimer();
    if (gameId === 'memory') {
      initMemoryDeck(state.memPairCount || 8, ctx);
    } else if (gameId === 'sentence') {
      loadSentenceQuestion(0, ctx);
    } else if (gameId === 'scramble') {
      loadScrambleQuestion(0, ctx);
    } else if (gameId === 'listening') {
      App.Audio.speak(uc.data.practiceGames.listeningQuiz[0].audioText);
    } else if (gameId === 'minitest') {
      const firstMt = uc.data.practiceGames.miniTest[0];
      if (firstMt.audioText) App.Audio.speak(firstMt.audioText);
    }

    render(container, ctx);
  }

  function loadSentenceQuestion(idx, ctx) {
    const uc = getUnitCfg(ctx);
    const q = uc.data.practiceGames.sentenceBuilder[idx];
    state.sbAvailable = shuffle(q.tokens.map(function (t, i) { return { id: i, text: t }; }));
    state.sbChosen = [];
    state.answered = false;
  }

  function loadScrambleQuestion(idx, ctx) {
    const uc = getUnitCfg(ctx);
    const item = uc.data.practiceGames.wordScramble[idx];
    const letters = item.word.split('');
    state.sbAvailable = shuffle(letters.map(function (ch, i) { return { id: i, text: ch }; }));
    state.sbChosen = [];
    state.answered = false;
  }

  function renderTopBar(title, cur, total) {
    const pct = Math.round(((cur) / Math.max(1, total)) * 100);
    let html = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">';
    html += '  <button class="btn btn-outline btn-sm" id="prac-back-btn">← Chọn trò chơi khác</button>';
    html += '  <div style="font-weight:900;font-size:18px;color:#0369a1;">' + title + '</div>';
    html += '  <span class="badge badge-orange">Điểm: ' + state.score + ' / ' + total + '</span>';
    html += '</div>';
    html += '<div class="progress-bar-bg" style="margin-bottom:18px;"><div class="progress-bar-fill" style="width:' + pct + '%;"></div></div>';
    return html;
  }

  function renderFinishScreen(container, ctx, meta) {
    const pct = Math.round((meta.score / Math.max(1, meta.maxScore)) * 100);
    const stars = pct >= 85 ? 3 : (pct >= 60 ? 2 : (pct > 0 ? 1 : 0));
    const praise = pct >= 90 ? 'Xuất sắc tuyệt vời!' : (pct >= 70 ? 'Rất giỏi! Cố thêm chút nữa đạt 100% nhé!' : 'Cố lên nhé! Bé xem lại giải thích rồi thử lại nha!');

    let html = '<div class="card" style="text-align:center;padding:28px 20px;">';
    html += '  <div style="font-size:52px;margin-bottom:6px;">' + (stars >= 3 ? '🏆' : (stars === 2 ? '🌟' : '💪')) + '</div>';
    html += '  <h2 style="margin:0 0 6px;font-size:28px;font-weight:900;color:#0369a1;">' + meta.title + '</h2>';
    html += '  <div style="font-size:34px;margin:8px 0;">' + '⭐'.repeat(stars) + (stars < 3 ? '☆'.repeat(3 - stars) : '') + '</div>';
    html += '  <div style="font-size:24px;font-weight:900;color:#16a34a;">' + meta.score + ' / ' + meta.maxScore + ' (' + pct + '%)</div>';
    html += '  <p style="font-weight:700;color:#475569;margin:8px 0 18px;">' + praise + '</p>';
    html += '  <div class="feedback-box ok" style="max-width:560px;margin:0 auto 18px;">✅ Đã chấm bài và lưu kết quả lên bảng Kết quả học tập &amp; Google Sheets!</div>';
    html += '  <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">';
    html += '    <button class="btn btn-orange" id="prac-replay-btn">🔄 Chơi lại</button>';
    html += '    <button class="btn btn-primary" id="prac-hub-btn">🎮 Trò chơi khác</button>';
    html += '    <button class="btn btn-green" id="prac-results-btn">📊 Xem kết quả học tập</button>';
    html += '  </div>';

    if (state.history && state.history.length) {
      html += '<div style="text-align:left;margin-top:22px;border-top:2px dashed #e2e8f0;padding-top:16px;">';
      html += '  <h3 style="margin:0 0 10px;color:#0f172a;">📋 Chi tiết từng câu:</h3>';
      state.history.forEach(function (h, i) {
        html += '<div class="feedback-box ' + (h.ok ? 'ok' : 'err') + '" style="margin-top:8px;">';
        html += '  <div><strong>Câu ' + (i + 1) + ':</strong> ' + (h.ok ? '✅ Đúng' : '❌ Sai') + ' — ' + ctx.escapeHtml(h.label) + '</div>';
        if (h.explain) html += '<div style="font-weight:600;font-size:13px;">' + ctx.escapeHtml(h.explain) + '</div>';
        html += '</div>';
      });
      html += '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    container.querySelector('#prac-replay-btn').addEventListener('click', function () {
      App.Audio.playClick();
      startGame(state.activeGame, container, ctx);
    });
    container.querySelector('#prac-hub-btn').addEventListener('click', function () {
      App.Audio.playClick();
      state.activeGame = null;
      render(container, ctx);
    });
    container.querySelector('#prac-results-btn').addEventListener('click', function () {
      App.Audio.playClick();
      state.activeGame = null;
      ctx.navigate('results');
    });
  }

  /* 1, 4, 5, 6: Step-by-step Quiz (Listening, Numbers/Jobs, Grammar, SBT Mix) */
  function renderStepQuiz(container, ctx) {
    const uc = getUnitCfg(ctx);
    const pg = uc.data.practiceGames;
    const gMap = {
      listening: {
        title: '🎧 Thử thách Nghe & Chọn',
        key: uc.prefix + 'prac_listening',
        activityName: 'Luyện tập: Thử thách Nghe & Chọn (' + uc.unitName.split(':')[0] + ')',
        items: pg.listeningQuiz
      },
      numbers: {
        title: '🎂 Thổi nến đoán số 11–20',
        key: 'u11_prac_numbers',
        activityName: 'Luyện tập: Số đếm 11–20',
        items: pg.numbersChallenge || []
      },
      jobs: {
        title: uc.slot4QuizTitle,
        key: uc.slot4Key,
        activityName: uc.slot4ActivityName,
        items: pg.jobsChallenge || []
      },
      houses: {
        title: uc.slot4QuizTitle,
        key: uc.slot4Key,
        activityName: uc.slot4ActivityName,
        items: pg.houseChallenge || []
      },
      bedrooms: {
        title: uc.slot4QuizTitle,
        key: uc.slot4Key,
        activityName: uc.slot4ActivityName,
        items: pg.bedroomChallenge || []
      },
      dining: {
        title: uc.slot4QuizTitle,
        key: uc.slot4Key,
        activityName: uc.slot4ActivityName,
        items: pg.diningChallenge || []
      },
      grammar: {
        title: '✨ Cao thủ Ngữ pháp & Ngữ âm',
        key: uc.prefix + 'prac_grammar',
        activityName: 'Luyện tập: Ngữ pháp & Ngữ âm ' + uc.unitName.split(':')[0],
        items: pg.grammarQuiz
      },
      sbtmix: {
        title: '📓 Thử thách Sách Bài Tập',
        key: uc.prefix + 'prac_sbt_mix',
        activityName: 'Luyện tập: Thử thách Sách Bài Tập ' + uc.unitName.split(':')[0],
        items: pg.sbtMix
      }
    };
    const cfg = gMap[state.activeGame];

    if (state.finished) {
      renderFinishScreen(container, ctx, {
        title: cfg.title,
        score: state.score,
        maxScore: cfg.items.length
      });
      return;
    }

    const item = cfg.items[state.qIdx];
    let html = '<div class="card">';
    html += renderTopBar(cfg.title, state.qIdx + (state.answered ? 1 : 0), cfg.items.length);

    html += '<div style="text-align:center;margin-bottom:14px;">';
    html += '  <span class="badge badge-blue">Câu ' + (state.qIdx + 1) + ' / ' + cfg.items.length + '</span>';

    if (state.activeGame === 'listening') {
      html += '  <h3 style="font-size:21px;margin:10px 0;">' + item.prompt + '</h3>';
      html += '  <button class="btn btn-primary" id="quiz-play-audio">🔊 Nghe câu đọc</button>';
    } else if (state.activeGame === 'numbers') {
      html += '  <div style="margin:12px auto;max-width:220px;background:linear-gradient(135deg,#fff7ed,#fef3c7);border:3px solid #fbbf24;border-radius:22px;padding:18px;">';
      html += '    <div style="font-size:32px;">🎂🕯️</div>';
      html += '    <div style="font-size:56px;font-weight:900;color:#ea580c;line-height:1;">' + item.num + '</div>';
      html += '    <div style="font-size:14px;font-weight:700;color:#92400e;margin-top:6px;">Số ' + item.num + ' tiếng Anh là gì?</div>';
      html += '  </div>';
    } else {
      html += '  <h3 style="font-size:22px;margin:14px 0;color:#0f172a;">' + ctx.escapeHtml(item.question || item.prompt || '') + '</h3>';
      if (item.img) {
        html += '  <img src="' + item.img + '" alt="Question picture" style="max-height:130px;margin:0 auto 10px;border-radius:12px;">';
      }
    }
    html += '</div>';

    html += '<div class="option-grid">';
    const opts = (state.activeGame === 'numbers' || state.activeGame === 'jobs' || state.activeGame === 'houses' || state.activeGame === 'bedrooms' || state.activeGame === 'dining' || state.activeGame === 'grammar' || state.activeGame === 'sbtmix')
      ? item.options.map(function (o) { return { key: o, label: o }; })
      : item.options;

    opts.forEach(function (opt) {
      let cls = 'option-btn';
      if (state.answered) {
        if (opt.key === item.answer) cls += ' correct';
        else if (state.pickedKey === opt.key) cls += ' wrong';
      }
      html += '<button class="' + cls + '" data-quiz-pick="' + ctx.escapeHtml(opt.key) + '">';
      if (opt.img) html += '<img src="' + opt.img + '" alt="">';
      html += '<span>' + ctx.escapeHtml(opt.label || opt.text) + '</span>';
      html += '</button>';
    });
    html += '</div>';

    if (state.answered) {
      const ok = state.pickedKey === item.answer;
      const explain = item.explain || item.hint || ('Đáp án đúng là: ' + item.answer);
      html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">';
      html += '  <div>' + (ok ? '🎉 Chính xác!' : '💡 Chưa đúng rồi — Đáp án đúng là: ' + item.answer) + '</div>';
      html += '  <div style="font-weight:600;">' + ctx.escapeHtml(explain) + '</div>';
      html += '</div>';
      html += '<div style="display:flex;justify-content:flex-end;margin-top:14px;">';
      html += '  <button class="btn btn-primary" id="quiz-next-btn">' + (state.qIdx + 1 >= cfg.items.length ? '🏁 Xem kết quả &amp; Lưu điểm' : 'Câu tiếp theo →') + '</button>';
      html += '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    container.querySelector('#prac-back-btn').addEventListener('click', function () {
      App.Audio.stopSpeaking();
      state.activeGame = null;
      render(container, ctx);
    });

    const playBtn = container.querySelector('#quiz-play-audio');
    if (playBtn) {
      playBtn.addEventListener('click', function () { App.Audio.speak(item.audioText); });
    }

    container.querySelectorAll('[data-quiz-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.answered) return;
        const pick = btn.getAttribute('data-quiz-pick');
        state.pickedKey = pick;
        state.answered = true;
        const ok = pick === item.answer;
        if (ok) {
          state.score++;
          App.Audio.playSuccess();
        } else {
          App.Audio.playTryAgain();
        }
        if (state.activeGame === 'numbers' || state.activeGame === 'jobs' || state.activeGame === 'houses' || state.activeGame === 'bedrooms' || state.activeGame === 'dining') {
          App.Audio.speak(item.answer);
        }
        state.history.push({
          label: item.prompt || item.question || ('Số ' + item.num),
          ok: ok,
          explain: ok ? ('Chọn đúng: ' + item.answer) : ('Chọn "' + pick + '", đúng là "' + item.answer + '"')
        });
        renderStepQuiz(container, ctx);
      });
    });

    const nextBtn = container.querySelector('#quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        App.Audio.playClick();
        if (state.qIdx + 1 >= cfg.items.length) {
          state.finished = true;
          App.Audio.playFanfare();
          ctx.launchConfetti();
          ctx.recordResult({
            unit: uc.unitName,
            lesson: state.activeGame === 'sbtmix' ? uc.sbtLessonLabel : uc.lessonLabel,
            activityKey: cfg.key,
            activityName: cfg.activityName,
            mode: 'Luyện tập',
            score: state.score,
            maxScore: cfg.items.length,
            durationSeconds: Math.max(5, Math.round((Date.now() - state.startTime) / 1000)),
            details: state.history.map(function (h, i) { return 'C' + (i + 1) + ':' + (h.ok ? 'Đ' : 'S'); }).join(' ')
          });
          renderStepQuiz(container, ctx);
        } else {
          state.qIdx++;
          state.answered = false;
          state.pickedKey = null;
          if (state.activeGame === 'listening') {
            App.Audio.speak(cfg.items[state.qIdx].audioText);
          }
          renderStepQuiz(container, ctx);
        }
      });
    }
  }

  function clearMemoryTimer() {
    if (state.memTimerId) {
      clearInterval(state.memTimerId);
      state.memTimerId = null;
    }
  }

  function initMemoryDeck(pairCount, ctx) {
    const uc = getUnitCfg(ctx);
    const allPairs = uc.data.practiceGames.matchingPairs;
    const count = Math.min(allPairs.length, Math.max(4, pairCount || 8));
    state.memPairCount = count;
    const chosen = allPairs.slice(0, count);
    const deck = [];
    chosen.forEach(function (p) {
      deck.push({
        uid: p.id + '_en',
        pairId: p.id,
        kind: 'en',
        en: p.en,
        ipa: p.ipa || ''
      });
      deck.push({
        uid: p.id + '_vn',
        pairId: p.id,
        kind: 'vn',
        vn: p.vn,
        img: p.img || '',
        badgeNum: p.badgeNum || '',
        emoji: p.emoji || ''
      });
    });
    state.memCards = shuffle(deck);
    state.memFlipped = [];
    state.memMatched = {};
    state.memMoves = 0;
    state.memCombo = 0;
    state.memMaxCombo = 0;
    state.memLock = false;
    state.memPeekUsed = false;
    state.startTime = Date.now();
    state.finished = false;
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  /* 2: 3D Memory Match */
  function renderMemoryGame(container, ctx) {
    const totalPairs = state.memPairCount || 8;
    const matchedCount = Object.keys(state.memMatched).length;
    clearMemoryTimer();

    if (state.finished) {
      renderFinishScreen(container, ctx, {
        title: '🃏 Lật thẻ ghép cặp 3D (' + (totalPairs * 2) + ' ô)',
        score: state.score,
        maxScore: 10
      });
      return;
    }

    const gridCls = totalPairs === 12 ? 'cols-6' : 'cols-4';
    const elapsedSec = Math.floor((Date.now() - state.startTime) / 1000);
    const collapsed = ctx.isHeaderCollapsed && ctx.isHeaderCollapsed();

    let html = '<div class="mem-shell">';
    html += '<div class="mem-topbar">';
    html += '  <button class="btn btn-outline btn-sm" id="prac-back-btn">← Trò chơi khác</button>';
    html += '  <div class="mem-size-group">';
    html += '    <span style="font-size:13px;font-weight:800;color:#475569;">Số ô:</span>';
    [4, 6, 8, 12].forEach(function (pairs) {
      const cardsCount = pairs * 2;
      html += '<button class="mem-size-btn ' + (totalPairs === pairs ? 'active' : '') + '" data-mem-size="' + pairs + '">' + cardsCount + ' ô</button>';
    });
    html += '  </div>';
    html += '  <div style="display:flex;gap:6px;flex-wrap:wrap;">';
    html += '    <button class="btn btn-soft btn-sm" id="mem-peek-btn"' + (state.memPeekUsed ? ' disabled' : '') + '>👀 Xem nhanh 2s</button>';
    html += '    <button class="btn btn-orange btn-sm" id="mem-reset-btn">🔀 Chơi lại</button>';
    if (ctx.toggleHeaderCollapsed) {
      html += '  <button class="btn btn-outline btn-sm" id="mem-toggle-hdr-btn">' + (collapsed ? '▼ Hiện tiêu đề' : '▲ Thu gọn khung') + '</button>';
    }
    html += '  </div>';
    html += '</div>';

    html += '<div class="mem-hud">';
    html += '  <div style="font-weight:900;font-size:17px;color:#0369a1;">🃏 Ghép ' + totalPairs + ' cặp Tiếng Anh – Tiếng Việt</div>';
    html += '  <div class="mem-stats">';
    html += '    <span class="mem-stat-pill">🎯 Cặp: <strong id="mem-matched-val">' + matchedCount + '</strong>/' + totalPairs + '</span>';
    html += '    <span class="mem-stat-pill">🔄 Lượt: <strong id="mem-moves-val">' + state.memMoves + '</strong></span>';
    html += '    <span class="mem-stat-pill ' + (state.memCombo >= 2 ? 'combo-hot' : '') + '" id="mem-combo-pill">🔥 Combo: <strong id="mem-combo-val">' + state.memCombo + '</strong></span>';
    html += '    <span class="mem-stat-pill">⏱ <strong id="mem-timer-val">' + formatMmSs(elapsedSec) + '</strong></span>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="mem-grid ' + gridCls + '">';
    state.memCards.forEach(function (c, idx) {
      const isMatched = !!state.memMatched[c.pairId];
      const isFlipped = state.memFlipped.indexOf(idx) !== -1;
      let cls = 'mem3d-card';
      if (isMatched) cls += ' is-matched';
      else if (isFlipped) cls += ' is-flipped';

      html += '<button class="' + cls + '" data-mem-idx="' + idx + '" aria-label="Thẻ số ' + (idx + 1) + '">';
      html += '  <div class="mem3d-inner">';
      html += '    <div class="mem3d-face mem3d-back">';
      html += '      <span class="mem3d-back-num">' + (idx + 1) + '</span>';
      html += '      <span class="mem3d-back-icon">✨</span>';
      html += '    </div>';
      html += '    <div class="mem3d-face mem3d-front kind-' + c.kind + '">';
      if (c.kind === 'en') {
        html += '    <span class="mem-tag en">🇬🇧 English 🔊</span>';
        html += '    <div class="mem-en-word">' + ctx.escapeHtml(c.en) + '</div>';
        if (c.ipa) html += '<div class="mem-ipa">' + ctx.escapeHtml(c.ipa) + '</div>';
      } else {
        html += '    <span class="mem-tag vn">🇻🇳 Nghĩa</span>';
        if (c.img) {
          html += '  <img class="mem-pic" src="' + c.img + '" alt="">';
        } else if (c.badgeNum) {
          html += '  <div class="mem-num-badge">' + ctx.escapeHtml(c.badgeNum) + '</div>';
        } else if (c.emoji) {
          html += '  <div style="font-size:28px;line-height:1.1;">' + c.emoji + '</div>';
        }
        html += '    <div class="mem-vn-text">' + ctx.escapeHtml(c.vn) + '</div>';
      }
      html += '    </div>';
      html += '  </div>';
      html += '</button>';
    });
    html += '</div></div>';
    container.innerHTML = html;

    state.memTimerId = setInterval(function () {
      const el = container.querySelector('#mem-timer-val');
      if (!el) {
        clearMemoryTimer();
        return;
      }
      el.textContent = formatMmSs((Date.now() - state.startTime) / 1000);
    }, 1000);

    function syncHudDom() {
      const mEl = container.querySelector('#mem-matched-val');
      const mvEl = container.querySelector('#mem-moves-val');
      const cbEl = container.querySelector('#mem-combo-val');
      const cbPill = container.querySelector('#mem-combo-pill');
      if (mEl) mEl.textContent = String(Object.keys(state.memMatched).length);
      if (mvEl) mvEl.textContent = String(state.memMoves);
      if (cbEl) cbEl.textContent = String(state.memCombo);
      if (cbPill) cbPill.classList.toggle('combo-hot', state.memCombo >= 2);
    }

    container.querySelector('#prac-back-btn').addEventListener('click', function () {
      clearMemoryTimer();
      state.activeGame = null;
      render(container, ctx);
    });

    container.querySelectorAll('[data-mem-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        initMemoryDeck(Number(btn.getAttribute('data-mem-size')), ctx);
        renderMemoryGame(container, ctx);
      });
    });

    container.querySelector('#mem-reset-btn').addEventListener('click', function () {
      App.Audio.playClick();
      initMemoryDeck(totalPairs, ctx);
      renderMemoryGame(container, ctx);
    });

    const toggleHdrBtn = container.querySelector('#mem-toggle-hdr-btn');
    if (toggleHdrBtn) {
      toggleHdrBtn.addEventListener('click', function () {
        App.Audio.playClick();
        ctx.toggleHeaderCollapsed();
        toggleHdrBtn.textContent = ctx.isHeaderCollapsed() ? '▼ Hiện tiêu đề' : '▲ Thu gọn khung';
      });
    }

    const peekBtn = container.querySelector('#mem-peek-btn');
    if (peekBtn) {
      peekBtn.addEventListener('click', function () {
        if (state.memPeekUsed || state.memLock) return;
        state.memPeekUsed = true;
        state.memLock = true;
        peekBtn.disabled = true;
        App.Audio.playClick();
        const cardBtns = container.querySelectorAll('[data-mem-idx]');
        cardBtns.forEach(function (el) { el.classList.add('is-flipped'); });
        setTimeout(function () {
          cardBtns.forEach(function (el) {
            const i = Number(el.getAttribute('data-mem-idx'));
            const c = state.memCards[i];
            if (c && !state.memMatched[c.pairId] && state.memFlipped.indexOf(i) === -1) {
              el.classList.remove('is-flipped');
            }
          });
          state.memLock = false;
        }, 2000);
      });
    }

    container.querySelectorAll('[data-mem-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.memLock) return;
        const idx = Number(btn.getAttribute('data-mem-idx'));
        const card = state.memCards[idx];
        if (!card || state.memMatched[card.pairId] || state.memFlipped.indexOf(idx) !== -1) return;

        if (card.kind === 'en') App.Audio.speak(card.en);
        else App.Audio.playClick();

        state.memFlipped.push(idx);
        btn.classList.add('is-flipped');

        if (state.memFlipped.length === 2) {
          state.memMoves++;
          const idx1 = state.memFlipped[0];
          const idx2 = state.memFlipped[1];
          const c1 = state.memCards[idx1];
          const c2 = state.memCards[idx2];
          const el1 = container.querySelector('[data-mem-idx="' + idx1 + '"]');
          const el2 = container.querySelector('[data-mem-idx="' + idx2 + '"]');

          if (c1.pairId === c2.pairId) {
            state.memMatched[c1.pairId] = true;
            state.memFlipped = [];
            state.memCombo++;
            state.memMaxCombo = Math.max(state.memMaxCombo, state.memCombo);
            if (el1) { el1.classList.remove('is-flipped'); el1.classList.add('is-matched'); }
            if (el2) { el2.classList.remove('is-flipped'); el2.classList.add('is-matched'); }
            syncHudDom();
            App.Audio.playSuccess();

            if (Object.keys(state.memMatched).length === totalPairs) {
              clearMemoryTimer();
              const uc = getUnitCfg(ctx);
              const sec = Math.max(4, Math.round((Date.now() - state.startTime) / 1000));
              const ratio = state.memMoves / Math.max(1, totalPairs);
              const pts = ratio <= 1.5 ? 10 : (ratio <= 2.1 ? 9 : (ratio <= 2.9 ? 8 : 7));
              state.score = pts;
              state.finished = true;
              App.Audio.playFanfare();
              ctx.launchConfetti();
              ctx.recordResult({
                unit: uc.unitName,
                lesson: uc.lessonLabel,
                activityKey: uc.prefix + 'prac_memory',
                activityName: 'Luyện tập: Lật thẻ ghép cặp',
                mode: 'Luyện tập',
                score: pts,
                maxScore: 10,
                durationSeconds: sec,
                details: 'Chế độ ' + (totalPairs * 2) + ' ô (' + totalPairs + ' cặp) • ' + state.memMoves + ' lượt • Combo x' + state.memMaxCombo + ' (' + sec + 's)'
              });
              setTimeout(function () {
                renderMemoryGame(container, ctx);
              }, 550);
            }
          } else {
            state.memLock = true;
            state.memCombo = 0;
            syncHudDom();
            if (el1) el1.classList.add('is-mismatch');
            if (el2) el2.classList.add('is-mismatch');
            setTimeout(function () {
              if (el1) el1.classList.remove('is-flipped', 'is-mismatch');
              if (el2) el2.classList.remove('is-flipped', 'is-mismatch');
              state.memFlipped = [];
              state.memLock = false;
            }, 850);
          }
        }
      });
    });
  }

  /* 3: Sentence Builder */
  function renderSentenceGame(container, ctx) {
    const uc = getUnitCfg(ctx);
    const items = uc.data.practiceGames.sentenceBuilder;
    if (state.finished) {
      renderFinishScreen(container, ctx, {
        title: '🧩 Ghép câu chuẩn SGK',
        score: state.score,
        maxScore: items.length
      });
      return;
    }

    const q = items[state.qIdx];
    const targetSentence = q.tokens.join(' ');
    const userSentence = state.sbChosen.map(function (t) { return t.text; }).join(' ');

    let html = '<div class="card">';
    html += renderTopBar('🧩 Ghép câu chuẩn SGK', state.qIdx + (state.answered ? 1 : 0), items.length);
    html += '<div style="text-align:center;margin-bottom:14px;">';
    html += '  <span class="badge badge-blue">Câu ' + (state.qIdx + 1) + ' / ' + items.length + '</span>';
    html += '  <h3 style="font-size:22px;margin:10px 0 4px;">Hãy xếp câu tiếng Anh có nghĩa:</h3>';
    html += '  <div style="font-size:21px;font-weight:900;color:#ea580c;">“' + ctx.escapeHtml(q.vn) + '”</div>';
    html += '</div>';

    html += '<div style="min-height:72px;padding:14px;border-radius:18px;border:3px dashed #38bdf8;background:#f0f9ff;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin-bottom:16px;">';
    if (!state.sbChosen.length) {
      html += '<span style="color:#64748b;font-weight:700;">Chạm vào các thẻ từ bên dưới theo đúng thứ tự...</span>';
    } else {
      state.sbChosen.forEach(function (tok, idx) {
        html += '<button class="word-tile active-tile" data-sb-remove="' + idx + '">' + ctx.escapeHtml(tok.text) + '</button>';
      });
    }
    html += '</div>';

    html += '<div class="word-bank" style="justify-content:center;">';
    state.sbAvailable.forEach(function (tok, idx) {
      html += '<button class="word-tile" data-sb-add="' + idx + '">' + ctx.escapeHtml(tok.text) + '</button>';
    });
    html += '</div>';

    if (!state.answered) {
      html += '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">';
      html += '  <button class="btn btn-outline" id="sb-clear-btn">🧹 Xếp lại</button>';
      html += '  <button class="btn btn-primary" id="sb-check-btn" ' + (state.sbAvailable.length ? 'disabled' : '') + '>✔️ Kiểm tra câu</button>';
      html += '</div>';
    } else {
      const ok = userSentence === targetSentence;
      const ansText = q.spoken || q.answer || targetSentence;
      html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">';
      html += '  <div>' + (ok ? '🎉 Chính xác tuyệt đối!' : '❌ Chưa đúng thứ tự. Câu chuẩn là:') + '</div>';
      html += '  <div style="font-size:19px;">' + ctx.escapeHtml(ansText) + ' <button class="speak-btn" id="sb-speak-ans" style="margin-left:8px;">🔊 Nghe</button></div>';
      html += '</div>';
      html += '<div style="display:flex;justify-content:flex-end;margin-top:14px;">';
      html += '  <button class="btn btn-primary" id="sb-next-btn">' + (state.qIdx + 1 >= items.length ? '🏁 Hoàn thành &amp; Lưu điểm' : 'Câu tiếp theo →') + '</button>';
      html += '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    container.querySelector('#prac-back-btn').addEventListener('click', function () {
      state.activeGame = null;
      render(container, ctx);
    });

    container.querySelectorAll('[data-sb-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.answered) return;
        const idx = Number(btn.getAttribute('data-sb-add'));
        const tok = state.sbAvailable.splice(idx, 1)[0];
        state.sbChosen.push(tok);
        App.Audio.speak(tok.text);
        renderSentenceGame(container, ctx);
      });
    });

    container.querySelectorAll('[data-sb-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.answered) return;
        App.Audio.playClick();
        const idx = Number(btn.getAttribute('data-sb-remove'));
        const tok = state.sbChosen.splice(idx, 1)[0];
        state.sbAvailable.push(tok);
        renderSentenceGame(container, ctx);
      });
    });

    const clearBtn = container.querySelector('#sb-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        App.Audio.playClick();
        loadSentenceQuestion(state.qIdx, ctx);
        renderSentenceGame(container, ctx);
      });
    }

    const checkBtn = container.querySelector('#sb-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        state.answered = true;
        const ok = userSentence === targetSentence;
        const ansText = q.spoken || q.answer || targetSentence;
        if (ok) { state.score++; App.Audio.playSuccess(); }
        else App.Audio.playTryAgain();
        App.Audio.speak(ansText);
        state.history.push({ label: q.vn, ok: ok, explain: ok ? ansText : ('Xếp "' + userSentence + '" → Đúng: "' + ansText + '"') });
        renderSentenceGame(container, ctx);
      });
    }

    const speakAns = container.querySelector('#sb-speak-ans');
    if (speakAns) speakAns.addEventListener('click', function () { App.Audio.speak(q.spoken || q.answer || targetSentence); });

    const nextBtn = container.querySelector('#sb-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        App.Audio.playClick();
        if (state.qIdx + 1 >= items.length) {
          state.finished = true;
          App.Audio.playFanfare();
          ctx.launchConfetti();
          ctx.recordResult({
            unit: uc.unitName,
            lesson: uc.lessonLabel,
            activityKey: uc.prefix + 'prac_sentence',
            activityName: 'Luyện tập: Ghép câu chuẩn SGK',
            mode: 'Luyện tập',
            score: state.score,
            maxScore: items.length,
            durationSeconds: Math.max(5, Math.round((Date.now() - state.startTime) / 1000)),
            details: state.history.map(function (h, i) { return 'C' + (i + 1) + ':' + (h.ok ? 'Đ' : 'S'); }).join(' ')
          });
          renderSentenceGame(container, ctx);
        } else {
          state.qIdx++;
          loadSentenceQuestion(state.qIdx, ctx);
          renderSentenceGame(container, ctx);
        }
      });
    }
  }

  /* 7: Word Scramble (from SBT) */
  function renderScrambleGame(container, ctx) {
    const uc = getUnitCfg(ctx);
    const items = uc.data.practiceGames.wordScramble;
    if (state.finished) {
      renderFinishScreen(container, ctx, {
        title: '🔤 Xếp chữ cái (SBT)',
        score: state.score,
        maxScore: items.length
      });
      return;
    }

    const item = items[state.qIdx];
    const userWord = state.sbChosen.map(function (t) { return t.text; }).join('');

    let html = '<div class="card">';
    html += renderTopBar('🔤 Xếp chữ cái (SBT)', state.qIdx + (state.answered ? 1 : 0), items.length);
    html += '<div style="text-align:center;margin-bottom:14px;">';
    html += '  <span class="badge badge-blue">Từ ' + (state.qIdx + 1) + ' / ' + items.length + '</span>';
    if (item.img) {
      html += '  <img src="' + item.img + '" alt="" style="height:105px;margin:10px auto;">';
    } else {
      html += '  <div style="font-size:48px;font-weight:900;color:#ea580c;margin:6px 0;">' + item.emoji + '</div>';
    }
    html += '  <div style="font-size:20px;font-weight:900;color:#0369a1;">Nghĩa tiếng Việt: “' + item.vn + '”</div>';
    html += '  <button class="speak-btn" style="margin-top:8px;" id="ws-hint-speak">🔊 Nghe gợi ý phát âm</button>';
    html += '</div>';

    html += '<div style="min-height:68px;padding:12px;border-radius:18px;border:3px dashed #14b8a6;background:#f0fdfa;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin-bottom:16px;">';
    if (!state.sbChosen.length) {
      html += '<span style="color:#64748b;font-weight:700;">Chạm từng chữ cái bên dưới để ghép thành từ...</span>';
    } else {
      state.sbChosen.forEach(function (tok, idx) {
        html += '<button class="word-tile active-tile" style="min-width:48px;font-size:22px;" data-ws-rem="' + idx + '">' + tok.text + '</button>';
      });
    }
    html += '</div>';

    html += '<div class="word-bank" style="justify-content:center;">';
    state.sbAvailable.forEach(function (tok, idx) {
      html += '<button class="word-tile" style="min-width:48px;font-size:22px;" data-ws-add="' + idx + '">' + tok.text + '</button>';
    });
    html += '</div>';

    if (!state.answered) {
      html += '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">';
      html += '  <button class="btn btn-outline" id="ws-clear-btn">🧹 Xếp lại</button>';
      html += '  <button class="btn btn-primary" id="ws-check-btn" ' + (state.sbAvailable.length ? 'disabled' : '') + '>✔️ Kiểm tra từ</button>';
      html += '</div>';
    } else {
      const ok = userWord === item.word;
      html += '<div class="feedback-box ' + (ok ? 'ok' : 'err') + '">';
      html += '  <div>' + (ok ? '🎉 Chuẩn xác! ' : '💡 Chưa đúng — Đáp án đúng là: ') + '<strong>' + item.word + '</strong> (' + item.vn + ')</div>';
      html += '</div>';
      html += '<div style="display:flex;justify-content:flex-end;margin-top:14px;">';
      html += '  <button class="btn btn-primary" id="ws-next-btn">' + (state.qIdx + 1 >= items.length ? '🏁 Hoàn thành &amp; Lưu điểm' : 'Từ tiếp theo →') + '</button>';
      html += '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    container.querySelector('#prac-back-btn').addEventListener('click', function () {
      state.activeGame = null;
      render(container, ctx);
    });
    container.querySelector('#ws-hint-speak').addEventListener('click', function () { App.Audio.speak(item.word); });

    container.querySelectorAll('[data-ws-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.answered) return;
        App.Audio.playClick();
        const tok = state.sbAvailable.splice(Number(btn.getAttribute('data-ws-add')), 1)[0];
        state.sbChosen.push(tok);
        renderScrambleGame(container, ctx);
      });
    });

    container.querySelectorAll('[data-ws-rem]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.answered) return;
        App.Audio.playClick();
        const tok = state.sbChosen.splice(Number(btn.getAttribute('data-ws-rem')), 1)[0];
        state.sbAvailable.push(tok);
        renderScrambleGame(container, ctx);
      });
    });

    const clearBtn = container.querySelector('#ws-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        loadScrambleQuestion(state.qIdx, ctx);
        renderScrambleGame(container, ctx);
      });
    }

    const checkBtn = container.querySelector('#ws-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        state.answered = true;
        const ok = userWord === item.word;
        if (ok) { state.score++; App.Audio.playSuccess(); }
        else App.Audio.playTryAgain();
        App.Audio.speak(item.word);
        state.history.push({ label: item.vn, ok: ok, explain: ok ? item.word : ('Ghép "' + userWord + '" → "' + item.word + '"') });
        renderScrambleGame(container, ctx);
      });
    }

    const nextBtn = container.querySelector('#ws-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        App.Audio.playClick();
        if (state.qIdx + 1 >= items.length) {
          state.finished = true;
          App.Audio.playFanfare();
          ctx.launchConfetti();
          ctx.recordResult({
            unit: uc.unitName,
            lesson: uc.sbtLessonLabel,
            activityKey: uc.prefix + 'prac_scramble',
            activityName: 'Luyện tập: Xếp chữ cái SBT',
            mode: 'Luyện tập',
            score: state.score,
            maxScore: items.length,
            durationSeconds: Math.max(5, Math.round((Date.now() - state.startTime) / 1000)),
            details: state.history.map(function (h, i) { return 'T' + (i + 1) + ':' + (h.ok ? 'Đ' : 'S'); }).join(' ')
          });
          renderScrambleGame(container, ctx);
        } else {
          state.qIdx++;
          loadScrambleQuestion(state.qIdx, ctx);
          renderScrambleGame(container, ctx);
        }
      });
    }
  }

  /* 8: Mini Test (12 questions) */
  function renderMiniTest(container, ctx) {
    const uc = getUnitCfg(ctx);
    const items = uc.data.practiceGames.miniTest;
    if (state.finished) {
      renderFinishScreen(container, ctx, {
        title: '🏆 Kiểm tra tổng kết ' + uc.unitName.split(':')[0],
        score: state.score,
        maxScore: items.length
      });
      return;
    }

    const item = items[state.qIdx];
    const picked = state.mtAnswers[item.id];
    const answeredCount = Object.keys(state.mtAnswers).length;

    let html = '<div class="card">';
    html += '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">';
    html += '  <button class="btn btn-outline btn-sm" id="prac-back-btn">← Thoát bài kiểm tra</button>';
    html += '  <div style="font-weight:900;font-size:18px;color:#059669;">🏆 Kiểm tra tổng kết ' + uc.unitName.split(':')[0] + '</div>';
    html += '  <span class="badge badge-green">Đã làm: ' + answeredCount + ' / ' + items.length + '</span>';
    html += '</div>';
    html += '<div class="progress-bar-bg" style="margin-bottom:16px;"><div class="progress-bar-fill" style="width:' + Math.round(((state.qIdx + 1) / items.length) * 100) + '%;"></div></div>';

    html += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">';
    items.forEach(function (it, idx) {
      const done = !!state.mtAnswers[it.id];
      const isCur = idx === state.qIdx;
      const bg = isCur ? '#0284c7' : (done ? '#dcfce7' : '#f1f5f9');
      const col = isCur ? '#fff' : (done ? '#166534' : '#475569');
      html += '<button class="btn btn-sm" style="min-width:40px;padding:6px 10px;background:' + bg + ';color:' + col + ';" data-mt-jump="' + idx + '">' + (idx + 1) + '</button>';
    });
    html += '</div>';

    html += '<div style="text-align:center;">';
    html += '  <h3 style="font-size:20px;margin:8px 0 12px;">' + ctx.escapeHtml(item.prompt) + '</h3>';
    if (item.audioText) {
      html += '  <div style="margin-bottom:14px;"><button class="btn btn-primary" id="mt-play-audio">🔊 Nghe âm thanh câu hỏi</button></div>';
    }
    if (item.img) {
      html += '  <img src="' + item.img + '" alt="Question visual" style="max-height:175px;margin:0 auto 14px;border-radius:14px;">';
    }
    html += '</div>';

    html += '<div class="option-grid">';
    item.options.forEach(function (opt) {
      const cls = 'option-btn' + (picked === opt.key ? ' selected' : '');
      html += '<button class="' + cls + '" data-mt-pick="' + opt.key + '">';
      if (opt.img) html += '<img src="' + opt.img + '" alt="">';
      html += '<span>' + ctx.escapeHtml(opt.label) + '</span>';
      html += '</button>';
    });
    html += '</div>';

    html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:18px;">';
    html += '  <button class="btn btn-outline" id="mt-prev-btn" ' + (state.qIdx === 0 ? 'disabled' : '') + '>← Câu trước</button>';
    if (state.qIdx + 1 < items.length) {
      html += '  <button class="btn btn-primary" id="mt-next-btn">Câu tiếp theo →</button>';
    } else {
      html += '  <button class="btn btn-green" id="mt-submit-btn">🏁 Nộp bài &amp; Chấm điểm ngay</button>';
    }
    html += '</div>';
    if (answeredCount === items.length && state.qIdx + 1 < items.length) {
      html += '<div style="text-align:center;margin-top:12px;"><button class="btn btn-green" id="mt-submit-btn-top">🏁 Đã chọn đủ 12 câu — Nộp bài ngay!</button></div>';
    }

    html += '</div>';
    container.innerHTML = html;

    container.querySelector('#prac-back-btn').addEventListener('click', function () {
      App.Audio.stopSpeaking();
      state.activeGame = null;
      render(container, ctx);
    });

    const audioBtn = container.querySelector('#mt-play-audio');
    if (audioBtn) audioBtn.addEventListener('click', function () { App.Audio.speak(item.audioText); });

    container.querySelectorAll('[data-mt-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        state.qIdx = Number(btn.getAttribute('data-mt-jump'));
        const nextItem = items[state.qIdx];
        if (nextItem.audioText) App.Audio.speak(nextItem.audioText);
        renderMiniTest(container, ctx);
      });
    });

    container.querySelectorAll('[data-mt-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        state.mtAnswers[item.id] = btn.getAttribute('data-mt-pick');
        renderMiniTest(container, ctx);
      });
    });

    const prevBtn = container.querySelector('#mt-prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { if (state.qIdx > 0) { state.qIdx--; renderMiniTest(container, ctx); } });

    const nextBtn = container.querySelector('#mt-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.qIdx++;
        const nextItem = items[state.qIdx];
        if (nextItem.audioText) App.Audio.speak(nextItem.audioText);
        renderMiniTest(container, ctx);
      });
    }

    function submitMiniTest() {
      let score = 0;
      const hist = [];
      items.forEach(function (it) {
        const p = state.mtAnswers[it.id] || '(chưa chọn)';
        const ok = p === it.answer;
        if (ok) score++;
        hist.push({ label: it.prompt, ok: ok, explain: (ok ? 'Chọn đúng (' + it.answer + '). ' : 'Chọn "' + p + '", đúng "' + it.answer + '". ') + it.explain });
      });
      state.score = score;
      state.history = hist;
      state.finished = true;
      App.Audio.playFanfare();
      ctx.launchConfetti();
      ctx.recordResult({
        unit: uc.unitName,
        lesson: uc.testLessonLabel,
        activityKey: uc.prefix + 'prac_minitest',
        activityName: 'Kiểm tra tổng kết ' + uc.unitName.split(':')[0] + ' (12 câu)',
        mode: 'Kiểm tra',
        score: score,
        maxScore: items.length,
        durationSeconds: Math.max(10, Math.round((Date.now() - state.startTime) / 1000)),
        details: hist.map(function (h, i) { return 'C' + (i + 1) + ':' + (h.ok ? 'Đ' : 'S'); }).join(' ')
      });
      renderMiniTest(container, ctx);
    }

    const subBtn = container.querySelector('#mt-submit-btn');
    if (subBtn) subBtn.addEventListener('click', submitMiniTest);
    const subBtnTop = container.querySelector('#mt-submit-btn-top');
    if (subBtnTop) subBtnTop.addEventListener('click', submitMiniTest);
  }

  App.PracticeView = { render: render };
})(window);
