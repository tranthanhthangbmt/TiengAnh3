(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  function render(container, ctx) {
    const curriculum = App.CURRICULUM;
    const records = ctx.records || [];
    const studentName = App.Sync.getStudentName();

    const unit11DoneKeys = {};
    let unit11Stars = 0;
    const bestByKey = {};
    records.forEach(function (r) {
      if ((r.unit || '').indexOf('Unit 11') !== -1) {
        const key = r.activityKey || r.activityName;
        if (key) {
          unit11DoneKeys[key] = true;
          bestByKey[key] = Math.max(bestByKey[key] || 0, Number(r.stars || 0));
        }
      }
    });
    Object.keys(bestByKey).forEach(function (k) {
      unit11Stars += bestByKey[k];
    });
    const completedCount = Object.keys(unit11DoneKeys).length;

    let html = '';
    html += '<section class="card hero-banner">';
    html += '  <div>';
    html += '    <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;margin-bottom:8px;">📚 ' + curriculum.series + '</span>';
    html += '    <h1>Chào ' + ctx.escapeHtml(studentName) + '! Cùng học Tiếng Anh 3 Tập 2 nhé!</h1>';
    html += '    <p>Bài học sinh động bám sát từng trang Sách Giáo Khoa, có phát âm chuẩn, trò chơi luyện tập chấm điểm ngay và lưu kết quả lên Google Sheets cho bố mẹ theo dõi.</p>';
    html += '    <div class="hero-actions">';
    html += '      <button class="btn btn-white" data-nav="unit11">📖 Học ngay Unit 11: My family</button>';
    html += '      <button class="btn btn-orange" data-nav="practice">🎮 Luyện tập & Chấm bài ngay</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="hero-art">';
    html += '    <img src="assets/unit11/l3_act6_family.png" alt="Unit 11 My family">';
    html += '  </div>';
    html += '</section>';

    html += '<section class="card" style="background:linear-gradient(135deg,#fffbeb,#fff);border-color:#fde68a;">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">';
    html += '    <div>';
    html += '      <div style="font-weight:900;font-size:18px;color:#92400e;">🌟 Tiến độ Unit 11: My family</div>';
    html += '      <div style="font-size:14px;color:#78350f;font-weight:700;">Đã hoàn thành <strong>' + completedCount + '</strong> hoạt động • Đạt <strong>' + unit11Stars + ' ⭐</strong></div>';
    html += '    </div>';
    html += '    <div style="display:flex;gap:10px;flex-wrap:wrap;">';
    html += '      <button class="btn btn-outline btn-sm" data-nav="results">📊 Xem bảng Kết quả học tập</button>';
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
          html += '      <span class="badge badge-green">✅ Đã mở bài học & bài tập</span>';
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
          html += '    <button class="btn btn-primary" style="flex:1;" data-nav="unit11">📖 Vào học ngay</button>';
          html += '    <button class="btn btn-orange" style="flex:1;" data-nav="practice">🎮 Luyện tập</button>';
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

    container.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.Audio.playClick();
        ctx.navigate(btn.getAttribute('data-nav'));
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
