(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  function calcUnitProgress(records, unitMatch) {
    const doneKeys = {};
    const bestByKey = {};
    let stars = 0;
    (records || []).forEach(function (r) {
      const unitStr = r.unit || 'Unit 11: My family';
      if (unitStr.indexOf(unitMatch) !== -1) {
        const key = r.activityKey || r.activityName;
        if (key) {
          doneKeys[key] = true;
          bestByKey[key] = Math.max(bestByKey[key] || 0, Number(r.stars || 0));
        }
      }
    });
    Object.keys(bestByKey).forEach(function (k) {
      stars += bestByKey[k];
    });
    return {
      completedCount: Object.keys(doneKeys).length,
      stars: stars
    };
  }

  function render(container, ctx) {
    const curriculum = App.CURRICULUM;
    const records = ctx.records || [];
    const studentName = App.Sync.getStudentName();

    const u11Prog = calcUnitProgress(records, 'Unit 11');
    const u12Prog = calcUnitProgress(records, 'Unit 12');
    const u13Prog = calcUnitProgress(records, 'Unit 13');
    const u14Prog = calcUnitProgress(records, 'Unit 14');
    const u15Prog = calcUnitProgress(records, 'Unit 15');

    let html = '';
    html += '<section class="card hero-banner">';
    html += '  <div>';
    html += '    <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;margin-bottom:8px;">📚 ' + curriculum.series + ' • Đã có Unit 11–15</span>';
    html += '    <h1>Chào ' + ctx.escapeHtml(studentName) + '! Cùng học Tiếng Anh 3 Tập 2 nhé!</h1>';
    html += '    <p>Bài học sinh động bám sát từng trang Sách Giáo Khoa &amp; Sách Bài Tập, có Audio chuẩn, Quizlet từ vựng, trò chơi chấm điểm ngay và tự động lưu lên Google Sheets.</p>';
    html += '    <div class="hero-actions">';
    html += '      <button class="btn btn-white" data-nav-tab="lesson" data-nav-unit="unit15">🆕 Học ngay Unit 15: At the dining table</button>';
    html += '      <button class="btn btn-soft" data-nav-tab="lesson" data-nav-unit="unit15" data-nav-subtab="flashcards">📚 Quizlet Unit 15</button>';
    html += '      <button class="btn btn-orange" data-nav-tab="practice" data-nav-unit="unit15">🎮 Luyện tập Unit 15</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="hero-art">';
    html += '    <img src="assets/unit15/l1_act3_dining.png" alt="Unit 15 At the dining table">';
    html += '  </div>';
    html += '</section>';

    html += '<section class="card" style="background:linear-gradient(135deg,#fffbeb,#fff);border-color:#fde68a;">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">';
    html += '    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">';
    html += '      <div>';
    html += '        <div style="font-weight:900;font-size:15px;color:#92400e;">🌟 Unit 11: My family</div>';
    html += '        <div style="font-size:13px;color:#78350f;font-weight:700;"><strong>' + u11Prog.completedCount + '</strong> hoạt động • <strong>' + u11Prog.stars + ' ⭐</strong></div>';
    html += '      </div>';
    html += '      <div style="width:2px;height:34px;background:#fde68a;" class="hide-sm"></div>';
    html += '      <div>';
    html += '        <div style="font-weight:900;font-size:15px;color:#0369a1;">💼 Unit 12: Jobs</div>';
    html += '        <div style="font-size:13px;color:#0c4a6e;font-weight:700;"><strong>' + u12Prog.completedCount + '</strong> hoạt động • <strong>' + u12Prog.stars + ' ⭐</strong></div>';
    html += '      </div>';
    html += '      <div style="width:2px;height:34px;background:#fde68a;" class="hide-sm"></div>';
    html += '      <div>';
    html += '        <div style="font-weight:900;font-size:15px;color:#059669;">🏠 Unit 13: My house</div>';
    html += '        <div style="font-size:13px;color:#065f46;font-weight:700;"><strong>' + u13Prog.completedCount + '</strong> hoạt động • <strong>' + u13Prog.stars + ' ⭐</strong></div>';
    html += '      </div>';
    html += '      <div style="width:2px;height:34px;background:#fde68a;" class="hide-sm"></div>';
    html += '      <div>';
    html += '        <div style="font-weight:900;font-size:15px;color:#7c3aed;">🛏️ Unit 14: My bedroom</div>';
    html += '        <div style="font-size:13px;color:#5b21b6;font-weight:700;"><strong>' + u14Prog.completedCount + '</strong> hoạt động • <strong>' + u14Prog.stars + ' ⭐</strong></div>';
    html += '      </div>';
    html += '      <div style="width:2px;height:34px;background:#fde68a;" class="hide-sm"></div>';
    html += '      <div>';
    html += '        <div style="font-weight:900;font-size:15px;color:#ea580c;">🍽️ Unit 15: At the dining table <span class="badge badge-green" style="font-size:11px;">Mới</span></div>';
    html += '        <div style="font-size:13px;color:#9a3412;font-weight:700;"><strong>' + u15Prog.completedCount + '</strong> hoạt động • <strong>' + u15Prog.stars + ' ⭐</strong></div>';
    html += '      </div>';
    html += '    </div>';
    html += '    <div style="display:flex;gap:10px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-outline btn-sm" data-nav-tab="results">📊 Xem bảng Kết quả học tập</button>';
    html += '      <button class="btn btn-soft btn-sm" id="home-open-ipad-btn">📱 Mở trên iPad</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    curriculum.themes.forEach(function (theme) {
      html += '<section class="theme-block">';
      html += '  <div class="theme-header" style="background:' + theme.bgSoft + ';border:2px solid ' + theme.color + '33;color:' + theme.color + ';">';
      html += '    <span>' + theme.title + '</span>';
      html += '    <span style="font-size:14px;opacity:0.88;">' + theme.vnTitle + '</span>';
      html += '  </div>';
      html += '  <div class="units-grid">';

      theme.units.forEach(function (u) {
        const cls = u.available ? 'unit-card available' : 'unit-card locked';
        html += '<div class="' + cls + '">';
        html += '  <div>';
        html += '    <div class="unit-card-top">';
        html += '      <span class="unit-num-pill">' + (u.isReview ? u.title : 'Unit ' + u.number) + '</span>';
        if (u.available) {
          html += '      <span class="badge badge-green">✅ Đã mở bài học &amp; bài tập</span>';
        } else {
          html += '      <span class="badge badge-gray">⏳ Sẽ bổ sung sau</span>';
        }
        html += '    </div>';
        html += '    <div class="unit-title">' + u.title + '</div>';
        html += '    <div class="unit-vn">' + u.vnTitle + ' • Trang ' + u.page + ' SGK</div>';
        if (u.structures && u.structures.length) {
          html += '  <div style="margin-top:10px;font-size:13px;color:#334155;"><strong>Mẫu câu:</strong> ' + ctx.escapeHtml(u.structures.join(' | ')) + '</div>';
        }
        if (u.vocabPreview && u.vocabPreview.length) {
          html += '  <div class="vocab-chips" style="margin-top:8px;">';
          u.vocabPreview.forEach(function (w) {
            html += '<span class="vocab-chip">' + ctx.escapeHtml(w) + '</span>';
          });
          html += '  </div>';
        }
        html += '  </div>';
        html += '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">';
        if (u.available) {
          html += '    <button class="btn btn-primary" style="flex:1;" data-nav-tab="lesson" data-nav-unit="' + u.id + '">📖 Vào học ngay</button>';
          html += '    <button class="btn btn-soft" style="flex:1;" data-nav-tab="lesson" data-nav-unit="' + u.id + '" data-nav-subtab="flashcards">📚 Từ vựng Quizlet</button>';
          html += '    <button class="btn btn-orange" style="flex:1;" data-nav-tab="practice" data-nav-unit="' + u.id + '">🎮 Luyện tập</button>';
        } else {
          html += '    <button class="btn btn-outline btn-sm" style="width:100%;" disabled>Nội dung đang chờ bổ sung</button>';
        }
        html += '  </div>';
        html += '</div>';
      });

      html += '  </div>';
      html += '</section>';
    });

    container.innerHTML = html;

    container.querySelectorAll('[data-nav-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        const tab = btn.getAttribute('data-nav-tab');
        const unit = btn.getAttribute('data-nav-unit');
        const subtab = btn.getAttribute('data-nav-subtab');
        ctx.navigate(tab, unit, subtab);
      });
    });

    const ipadBtn = container.querySelector('#home-open-ipad-btn');
    if (ipadBtn) {
      ipadBtn.addEventListener('click', function () {
        App.Audio.playClick();
        ctx.openIpadGuideModal();
      });
    }
  }

  App.HomeView = { render: render };
})(window);
