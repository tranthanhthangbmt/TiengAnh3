(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const state = {
    filterUnit: 'ALL',
    filterMode: 'ALL',
    filterLesson: 'ALL',
    searchText: '',
    loadingRemote: false,
    remoteSource: 'local',
    lastSyncMsg: ''
  };

  const CODE_GS_TEMPLATE = [
    "const SPREADSHEET_ID = '1hnRsjhBJdCL36OE3ALRZ2kjkQCvW2TK2j4vLFRs724c';",
    "const DETAIL_SHEET_NAME = 'KetQuaHocTap';",
    "const SUMMARY_SHEET_NAME = 'TongHopTienDo';",
    "const DETAIL_HEADERS = ['Mã bài làm (ID)','Thời gian (VN)','ISO Timestamp','Học sinh','Bài học (Unit)','Phần (Lesson)','Hoạt động / Bài tập','Hình thức','Điểm số','Điểm tối đa','Tỷ lệ (%)','Số sao','Thời gian làm (giây)','Chi tiết kết quả','Thiết bị'];",
    "const SUMMARY_HEADERS = ['Học sinh','Bài học (Unit)','Phần (Lesson)','Hoạt động / Bài tập','Hình thức','Số lần làm','Điểm cao nhất (%)','Lần gần nhất (%)','Số sao cao nhất','Cập nhật gần nhất'];",
    "function getSpreadsheet_() { try { const a = SpreadsheetApp.getActiveSpreadsheet(); if (a) return a; } catch(e) {} return SpreadsheetApp.openById(SPREADSHEET_ID); }",
    "function ensureSheets_() {",
    "  const ss = getSpreadsheet_();",
    "  let d = ss.getSheetByName(DETAIL_SHEET_NAME);",
    "  if (!d) { const s1 = ss.getSheetByName('Trang tính1') || ss.getSheetByName('Sheet1'); if (s1 && s1.getLastRow() === 0) { s1.setName(DETAIL_SHEET_NAME); d = s1; } else { d = ss.insertSheet(DETAIL_SHEET_NAME, 0); } }",
    "  if (d.getLastRow() === 0) { d.appendRow(DETAIL_HEADERS); const r = d.getRange(1,1,1,DETAIL_HEADERS.length); r.setBackground('#0284c7').setFontColor('#fff').setFontWeight('bold'); d.setFrozenRows(1); }",
    "  let sm = ss.getSheetByName(SUMMARY_SHEET_NAME) || ss.insertSheet(SUMMARY_SHEET_NAME);",
    "  if (sm.getLastRow() === 0) { sm.appendRow(SUMMARY_HEADERS); const r2 = sm.getRange(1,1,1,SUMMARY_HEADERS.length); r2.setBackground('#0d9488').setFontColor('#fff').setFontWeight('bold'); sm.setFrozenRows(1); }",
    "  return { ss: ss, detailSheet: d, summarySheet: sm };",
    "}",
    "function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }",
    "function doGet(e) {",
    "  try {",
    "    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'list';",
    "    const setup = ensureSheets_(); const d = setup.detailSheet;",
    "    if (action === 'ping') return json_({ ok: true, message: 'Kết nối Google Sheets thành công!', spreadsheetName: setup.ss.getName(), rowCount: Math.max(0, d.getLastRow()-1) });",
    "    const lastRow = d.getLastRow(); const records = [];",
    "    if (lastRow > 1) {",
    "      const vals = d.getRange(2, 1, lastRow - 1, DETAIL_HEADERS.length).getValues();",
    "      for (let i = 0; i < vals.length; i++) {",
    "        const r = vals[i]; if (!r[0] && !r[6]) continue;",
    "        records.push({ id:String(r[0]||''), vnTime:String(r[1]||''), timestamp:String(r[2]||''), studentName:String(r[3]||''), unit:String(r[4]||''), lesson:String(r[5]||''), activityName:String(r[6]||''), mode:String(r[7]||''), score:Number(r[8]||0), maxScore:Number(r[9]||0), percentage:Number(r[10]||0), stars:Number(r[11]||0), durationSeconds:Number(r[12]||0), details:String(r[13]||''), device:String(r[14]||''), synced:true });",
    "      }",
    "    }",
    "    return json_({ ok: true, spreadsheetName: setup.ss.getName(), records: records });",
    "  } catch(err) { return json_({ ok: false, error: err.message || String(err) }); }",
    "}",
    "function doPost(e) {",
    "  const lock = LockService.getScriptLock(); lock.waitLock(10000);",
    "  try {",
    "    const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');",
    "    const action = payload.action || 'saveResult';",
    "    const setup = ensureSheets_();",
    "    if (action === 'ping') return json_({ ok: true, spreadsheetName: setup.ss.getName() });",
    "    let incoming = [];",
    "    if (action === 'syncBatch' && Array.isArray(payload.records)) incoming = payload.records;",
    "    else if (payload.record) incoming = [payload.record];",
    "    else if (payload.id || payload.activityName) incoming = [payload];",
    "    const d = setup.detailSheet; const lastRow = d.getLastRow(); const existing = {};",
    "    if (lastRow > 1) { const ids = d.getRange(2,1,lastRow-1,1).getValues(); for (let i=0;i<ids.length;i++){ const v=String(ids[i][0]||'').trim(); if(v) existing[v]=true; } }",
    "    const rows = []; let skipped = 0;",
    "    for (let i=0;i<incoming.length;i++) {",
    "      const rec = incoming[i] || {}; const id = String(rec.id || ('res_'+Date.now()+'_'+i));",
    "      if (existing[id]) { skipped++; continue; }",
    "      existing[id] = true;",
    "      const iso = String(rec.timestamp || new Date().toISOString());",
    "      const vnTime = String(rec.vnTime || Utilities.formatDate(new Date(iso), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss'));",
    "      rows.push([id, vnTime, iso, String(rec.studentName||'Cherry'), String(rec.unit||'Unit 11: My family'), String(rec.lesson||''), String(rec.activityName||''), String(rec.mode||'Luyện tập'), Number(rec.score||0), Number(rec.maxScore||0), Number(rec.percentage||0), Number(rec.stars||0), Number(rec.durationSeconds||0), String(rec.details||''), String(rec.device||'Web')]);",
    "    }",
    "    if (rows.length > 0) { d.getRange(d.getLastRow()+1, 1, rows.length, DETAIL_HEADERS.length).setValues(rows); rebuildSummary_(d, setup.summarySheet); }",
    "    return json_({ ok: true, saved: rows.length, skippedDuplicates: skipped, totalRows: Math.max(0, d.getLastRow()-1) });",
    "  } catch(err) { return json_({ ok: false, error: err.message || String(err) }); } finally { lock.releaseLock(); }",
    "}",
    "function rebuildSummary_(d, sm) {",
    "  const lr = d.getLastRow(); if (lr <= 1) return;",
    "  const data = d.getRange(2,1,lr-1,DETAIL_HEADERS.length).getValues(); const map = {}; const keys = [];",
    "  for (let i=0;i<data.length;i++) {",
    "    const r=data[i]; const key=[r[3],r[4],r[5],r[6]].join('||');",
    "    if(!map[key]){ map[key]={st:r[3],u:r[4],l:r[5],a:r[6],m:r[7],n:0,best:0,last:0,stars:0,t:''}; keys.push(key); }",
    "    const o=map[key]; o.n++; o.best=Math.max(o.best,Number(r[10]||0)); o.last=Number(r[10]||0); o.stars=Math.max(o.stars,Number(r[11]||0)); o.t=r[1];",
    "  }",
    "  const out = keys.map(function(k){ const o=map[k]; return [o.st,o.u,o.l,o.a,o.m,o.n,o.best,o.last,o.stars,o.t]; });",
    "  if (sm.getLastRow()>1) sm.getRange(2,1,sm.getLastRow()-1,SUMMARY_HEADERS.length).clearContent();",
    "  if (out.length>0) sm.getRange(2,1,out.length,SUMMARY_HEADERS.length).setValues(out);",
    "}"
  ].join('\n');

  function formatDuration(totalSec) {
    const s = Math.round(totalSec || 0);
    if (s < 60) return s + ' giây';
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return m + ' phút ' + (rem ? rem + ' giây' : '');
  }

  function render(container, ctx) {
    const records = ctx.records || [];
    const gasUrl = App.Sync.getAppsScriptUrl();
    const pendingCount = records.filter(function (r) { return !r.synced; }).length;

    const totalAttempts = records.length;
    const practiceRecs = records.filter(function (r) { return r.mode !== 'Học'; });
    const avgPct = practiceRecs.length
      ? Math.round(practiceRecs.reduce(function (acc, r) { return acc + Number(r.percentage || 0); }, 0) / practiceRecs.length)
      : (totalAttempts ? 100 : 0);
    const totalStars = records.reduce(function (acc, r) { return acc + Number(r.stars || 0); }, 0);
    const totalSeconds = records.reduce(function (acc, r) { return acc + Number(r.durationSeconds || 0); }, 0);

    const uniqueKeys = {};
    records.forEach(function (r) {
      const k = r.activityKey || r.activityName;
      if (k) uniqueKeys[k] = true;
    });
    const completedUnique = Object.keys(uniqueKeys).length;

    function computeUnitStats(unitMatch, defs) {
      return defs.map(function (st) {
        const matched = records.filter(function (r) {
          const uStr = r.unit || 'Unit 11: My family';
          if (uStr.indexOf(unitMatch) === -1) return false;
          return Array.isArray(st.match) ? st.match.indexOf(r.lesson) !== -1 : r.lesson === st.match;
        });
        const avg = matched.length
          ? Math.round(matched.reduce(function (a, b) { return a + Number(b.percentage || 0); }, 0) / matched.length)
          : 0;
        return { label: st.label, count: matched.length, avg: avg, color: st.color };
      });
    }

    const u11Stats = computeUnitStats('Unit 11', [
      { label: "Lesson 1 (Who's this / that?)", match: 'Lesson 1', color: '#0ea5e9' },
      { label: 'Lesson 2 (Tuổi & Số 11–20)', match: 'Lesson 2', color: '#f97316' },
      { label: 'Lesson 3 (Ngữ âm, Đọc & Viết)', match: 'Lesson 3', color: '#8b5cf6' },
      { label: 'Sách Bài Tập (SBT Unit 11)', match: 'Sách Bài Tập Unit 11', color: '#ec4899' },
      { label: 'Quizlet Từ vựng Unit 11', match: 'Từ vựng Quizlet Unit 11', color: '#6366f1' },
      { label: 'Luyện tập & Kiểm tra Unit 11', match: ['Luyện tập Unit 11', 'Kiểm tra Unit 11'], color: '#10b981' }
    ]);

    const u12Stats = computeUnitStats('Unit 12', [
      { label: "Lesson 1 (What's his / her job?)", match: 'Lesson 1', color: '#0ea5e9' },
      { label: 'Lesson 2 (Is he / she ...?)', match: 'Lesson 2', color: '#f97316' },
      { label: 'Lesson 3 (er/or, Đọc & Dự án)', match: 'Lesson 3', color: '#8b5cf6' },
      { label: 'Sách Bài Tập (SBT Unit 12)', match: 'Sách Bài Tập Unit 12', color: '#ec4899' },
      { label: 'Quizlet Từ vựng Unit 12', match: 'Từ vựng Quizlet Unit 12', color: '#6366f1' },
      { label: 'Luyện tập & Kiểm tra Unit 12', match: ['Luyện tập Unit 12', 'Kiểm tra Unit 12'], color: '#10b981' }
    ]);

    const u13Stats = computeUnitStats('Unit 13', [
      { label: "Lesson 1 (Where's the ...?)", match: 'Lesson 1', color: '#0ea5e9' },
      { label: 'Lesson 2 (Where are the ...?)', match: 'Lesson 2', color: '#f97316' },
      { label: 'Lesson 3 (ou/ow, Đọc viết & Dự án)', match: 'Lesson 3', color: '#8b5cf6' },
      { label: 'Sách Bài Tập (SBT Unit 13)', match: 'Sách Bài Tập Unit 13', color: '#ec4899' },
      { label: 'Quizlet Từ vựng Unit 13', match: 'Từ vựng Quizlet Unit 13', color: '#6366f1' },
      { label: 'Luyện tập & Kiểm tra Unit 13', match: ['Luyện tập Unit 13', 'Kiểm tra Unit 13'], color: '#10b981' }
    ]);

    const u14Stats = computeUnitStats('Unit 14', [
      { label: "Lesson 1 (There's / There are ...)", match: 'Lesson 1', color: '#0ea5e9' },
      { label: 'Lesson 2 (The ... is / are ...)', match: 'Lesson 2', color: '#f97316' },
      { label: 'Lesson 3 (oo: room/door, Đọc viết & Dự án)', match: 'Lesson 3', color: '#8b5cf6' },
      { label: 'Sách Bài Tập (SBT Unit 14)', match: 'Sách Bài Tập Unit 14', color: '#ec4899' },
      { label: 'Quizlet Từ vựng Unit 14', match: 'Từ vựng Quizlet Unit 14', color: '#6366f1' },
      { label: 'Luyện tập & Kiểm tra Unit 14', match: ['Luyện tập Unit 14', 'Kiểm tra Unit 14'], color: '#10b981' }
    ]);

    const u15Stats = computeUnitStats('Unit 15', [
      { label: 'Lesson 1 (Would you like some ...?)', match: 'Lesson 1', color: '#0ea5e9' },
      { label: 'Lesson 2 (What would you like to eat/drink?)', match: 'Lesson 2', color: '#f97316' },
      { label: 'Lesson 3 (ea: bread/meat, Đọc viết & Khảo sát)', match: 'Lesson 3', color: '#8b5cf6' },
      { label: 'Sách Bài Tập (SBT Unit 15)', match: 'Sách Bài Tập Unit 15', color: '#ec4899' },
      { label: 'Quizlet Từ vựng Unit 15', match: 'Từ vựng Quizlet Unit 15', color: '#6366f1' },
      { label: 'Luyện tập & Kiểm tra Unit 15', match: ['Luyện tập Unit 15', 'Kiểm tra Unit 15'], color: '#10b981' }
    ]);

    const filtered = records.filter(function (r) {
      const unitStr = r.unit || 'Unit 11: My family';
      if (state.filterUnit !== 'ALL' && unitStr.indexOf(state.filterUnit) === -1) return false;
      if (state.filterMode !== 'ALL' && r.mode !== state.filterMode) return false;
      if (state.filterLesson !== 'ALL' && r.lesson !== state.filterLesson) return false;
      if (state.searchText) {
        const q = state.searchText.toLowerCase();
        const hay = [r.studentName, unitStr, r.lesson, r.activityName, r.details, r.device].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    const lessonsList = Array.from(new Set(records.map(function (r) { return r.lesson; }).filter(Boolean)));

    let html = '';

    // Google Sheets Integration Banner
    html += '<section class="card" style="background:linear-gradient(135deg,#ecfdf5,#f0fdf4);border-color:#86efac;">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">';
    html += '    <div>';
    html += '      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">';
    html += '        <h2 style="margin:0;font-size:22px;font-weight:900;color:#14532d;">📊 Kết quả học tập & Đồng bộ Google Sheets</h2>';
    if (gasUrl) {
      html += '      <span class="badge badge-green">🟢 Đã kết nối Google Sheets</span>';
    } else {
      html += '      <span class="badge badge-orange">🟡 Chưa dán URL Apps Script (đang lưu trên máy)</span>';
    }
    if (pendingCount > 0) {
      html += '      <span class="badge badge-pink">⏳ ' + pendingCount + ' bài chờ đẩy lên Sheet</span>';
    }
    html += '      </div>';
    html += '      <div style="margin-top:6px;font-size:14px;color:#166534;font-weight:700;">';
    html += '        Bảng tính phụ huynh: <a href="' + App.CONFIG.SPREADSHEET_URL + '" target="_blank" rel="noopener" style="color:#0284c7;text-decoration:underline;">Bài làm Cherry English 3 (Mở Google Sheets ↗)</a>';
    if (state.lastSyncMsg) {
      html += ' • <span>' + ctx.escapeHtml(state.lastSyncMsg) + '</span>';
    }
    html += '      </div>';
    html += '    </div>';
    html += '    <div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += '      <button class="btn btn-green btn-sm" id="res-sync-now-btn">🔄 Đồng bộ & Tải từ Sheet</button>';
    html += '      <button class="btn btn-primary btn-sm" id="res-setup-sheets-btn">⚙️ Cài đặt kết nối Sheets (1 phút)</button>';
    html += '      <button class="btn btn-outline btn-sm" id="res-export-csv-btn">📥 Xuất CSV</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    // KPI Cards
    html += '<section class="kpi-grid">';
    html += '  <div class="kpi-card"><div class="kpi-val">' + totalAttempts + '</div><div class="kpi-label">Tổng lượt học & làm bài</div></div>';
    html += '  <div class="kpi-card"><div class="kpi-val" style="color:#16a34a;">' + avgPct + '%</div><div class="kpi-label">Điểm trung bình bài tập</div></div>';
    html += '  <div class="kpi-card"><div class="kpi-val" style="color:#eab308;">' + totalStars + ' ⭐</div><div class="kpi-label">Tổng số sao đạt được</div></div>';
    html += '  <div class="kpi-card"><div class="kpi-val" style="color:#8b5cf6;">' + completedUnique + '</div><div class="kpi-label">Hoạt động đã hoàn thành</div></div>';
    html += '  <div class="kpi-card"><div class="kpi-val" style="color:#f97316;font-size:24px;">' + formatDuration(totalSeconds) + '</div><div class="kpi-label">Tổng thời gian học</div></div>';
    html += '</section>';

    function renderMasterySection(title, stats) {
      let sHtml = '<section class="card">';
      sHtml += '  <h3 style="margin:0 0 12px;font-size:18px;font-weight:900;color:#0369a1;">' + title + '</h3>';
      sHtml += '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;">';
      stats.forEach(function (st) {
        sHtml += '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px;">';
        sHtml += '  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:14px;margin-bottom:6px;gap:6px;">';
        sHtml += '    <span>' + st.label + '</span>';
        sHtml += '    <span style="color:' + st.color + ';white-space:nowrap;">' + (st.count ? st.avg + '% (' + st.count + ' lượt)' : 'Chưa có') + '</span>';
        sHtml += '  </div>';
        sHtml += '  <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:' + st.avg + '%;background:' + st.color + ';"></div></div>';
        sHtml += '</div>';
      });
      sHtml += '  </div>';
      sHtml += '</section>';
      return sHtml;
    }

    html += renderMasterySection('🍽️ Mức độ nắm vững Unit 15: At the dining table', u15Stats);
    html += renderMasterySection('🛏️ Mức độ nắm vững Unit 14: My bedroom', u14Stats);
    html += renderMasterySection('🏠 Mức độ nắm vững Unit 13: My house', u13Stats);
    html += renderMasterySection('💼 Mức độ nắm vững Unit 12: Jobs', u12Stats);
    html += renderMasterySection('📈 Mức độ nắm vững Unit 11: My family', u11Stats);

    // Filter + Detailed Results Table
    html += '<section class="card">';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">';
    html += '    <h3 style="margin:0;font-size:18px;font-weight:900;color:#0f172a;">📝 Bảng chi tiết bài đã học &amp; luyện tập (' + filtered.length + ')</h3>';
    html += '    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">';
    html += '      <select class="text-input" style="width:auto;min-height:40px;padding:6px 10px;font-size:14px;" id="res-filter-unit">';
    html += '        <option value="ALL"' + (state.filterUnit === 'ALL' ? ' selected' : '') + '>Tất cả Unit</option>';
    html += '        <option value="Unit 15"' + (state.filterUnit === 'Unit 15' ? ' selected' : '') + '>Unit 15: At the dining table</option>';
    html += '        <option value="Unit 14"' + (state.filterUnit === 'Unit 14' ? ' selected' : '') + '>Unit 14: My bedroom</option>';
    html += '        <option value="Unit 13"' + (state.filterUnit === 'Unit 13' ? ' selected' : '') + '>Unit 13: My house</option>';
    html += '        <option value="Unit 12"' + (state.filterUnit === 'Unit 12' ? ' selected' : '') + '>Unit 12: Jobs</option>';
    html += '        <option value="Unit 11"' + (state.filterUnit === 'Unit 11' ? ' selected' : '') + '>Unit 11: My family</option>';
    html += '      </select>';
    html += '      <select class="text-input" style="width:auto;min-height:40px;padding:6px 10px;font-size:14px;" id="res-filter-mode">';
    html += '        <option value="ALL"' + (state.filterMode === 'ALL' ? ' selected' : '') + '>Tất cả hình thức</option>';
    html += '        <option value="Học"' + (state.filterMode === 'Học' ? ' selected' : '') + '>Học</option>';
    html += '        <option value="Luyện tập"' + (state.filterMode === 'Luyện tập' ? ' selected' : '') + '>Luyện tập</option>';
    html += '        <option value="Kiểm tra"' + (state.filterMode === 'Kiểm tra' ? ' selected' : '') + '>Kiểm tra</option>';
    html += '      </select>';
    html += '      <select class="text-input" style="width:auto;min-height:40px;padding:6px 10px;font-size:14px;" id="res-filter-lesson">';
    html += '        <option value="ALL">Tất cả phần</option>';
    lessonsList.forEach(function (ls) {
      html += '<option value="' + ctx.escapeHtml(ls) + '"' + (state.filterLesson === ls ? ' selected' : '') + '>' + ctx.escapeHtml(ls) + '</option>';
    });
    html += '      </select>';
    html += '      <input class="text-input" style="width:180px;min-height:40px;padding:6px 12px;font-size:14px;" id="res-search" placeholder="Tìm bài / chi tiết..." value="' + ctx.escapeHtml(state.searchText) + '">';
    html += '    </div>';
    html += '  </div>';

    if (!filtered.length) {
      html += '<div class="feedback-box info" style="text-align:center;">Chưa có dữ liệu học tập nào khớp bộ lọc. Bé hãy vào <strong>Unit 11 / Unit 12</strong> học hoặc chơi ở mục <strong>Luyện tập</strong> để ghi nhận kết quả đầu tiên nhé!</div>';
    } else {
      html += '<div class="table-wrap"><table class="results-table">';
      html += '<thead><tr>';
      html += '  <th>Thời gian</th><th>Học sinh</th><th>Unit / Phần / Hoạt động</th><th>Hình thức</th><th>Điểm / Sao</th><th>Chi tiết bài làm</th><th>Thiết bị &amp; Sheet</th>';
      html += '</tr></thead><tbody>';
      filtered.forEach(function (r) {
        const unitLabel = r.unit || 'Unit 11: My family';
        const modeBadge = r.mode === 'Kiểm tra' ? 'badge-pink' : (r.mode === 'Luyện tập' ? 'badge-orange' : 'badge-blue');
        const scoreColor = r.percentage >= 85 ? '#16a34a' : (r.percentage >= 60 ? '#d97706' : '#dc2626');
        html += '<tr>';
        html += '  <td style="white-space:nowrap;"><div><strong>' + ctx.escapeHtml(r.vnTime || '') + '</strong></div><div style="font-size:12px;color:#64748b;">⏱ ' + formatDuration(r.durationSeconds) + '</div></td>';
        html += '  <td><strong>' + ctx.escapeHtml(r.studentName || 'Cherry') + '</strong></td>';
        html += '  <td><div style="font-size:12px;color:#0284c7;font-weight:800;">' + ctx.escapeHtml(unitLabel) + ' • ' + ctx.escapeHtml(r.lesson) + '</div><div style="font-weight:800;">' + ctx.escapeHtml(r.activityName) + '</div></td>';
        html += '  <td><span class="badge ' + modeBadge + '">' + ctx.escapeHtml(r.mode) + '</span></td>';
        html += '  <td style="white-space:nowrap;"><div style="font-weight:900;color:' + scoreColor + ';">' + r.score + '/' + r.maxScore + ' (' + r.percentage + '%)</div><div>' + '⭐'.repeat(r.stars || 0) + '</div></td>';
        html += '  <td style="max-width:300px;font-size:13px;color:#334155;">' + ctx.escapeHtml(r.details || '—') + '</td>';
        html += '  <td style="white-space:nowrap;"><div>' + ctx.escapeHtml(r.device || 'Web') + '</div><div>' + (r.synced ? '<span class="badge badge-green">✅ Đã lên Sheet</span>' : '<span class="badge badge-orange">⏳ Chờ đồng bộ</span>') + '</div></td>';
        html += '</tr>';
      });
      html += '</tbody></table></div>';
    }

    html += '  <div style="display:flex;justify-content:flex-end;margin-top:14px;">';
    html += '    <button class="btn btn-outline btn-sm" id="res-clear-local-btn">🗑️ Xóa bộ nhớ tạm trên thiết bị này</button>';
    html += '  </div>';
    html += '</section>';

    container.innerHTML = html;

    // Events
    container.querySelector('#res-sync-now-btn').addEventListener('click', function () {
      App.Audio.playClick();
      state.lastSyncMsg = 'Đang đồng bộ...';
      render(container, ctx);
      App.Sync.syncPendingResults().then(function (pushRes) {
        return ctx.refreshRecords(true).then(function (res) {
          const pushed = pushRes && pushRes.saved ? ('Đã đẩy ' + pushRes.saved + ' bài mới. ') : '';
          state.lastSyncMsg = pushed + 'Đã cập nhật lúc ' + new Date().toLocaleTimeString('vi-VN');
          ctx.showToast('✅ Đã đồng bộ dữ liệu!');
          render(container, ctx);
        });
      });
    });

    container.querySelector('#res-setup-sheets-btn').addEventListener('click', function () {
      App.Audio.playClick();
      openSheetsSetupModal(container, ctx);
    });

    container.querySelector('#res-export-csv-btn').addEventListener('click', function () {
      App.Audio.playClick();
      App.Sync.exportCsv(filtered);
    });

    container.querySelector('#res-filter-unit').addEventListener('change', function (e) {
      state.filterUnit = e.target.value;
      render(container, ctx);
    });

    container.querySelector('#res-filter-mode').addEventListener('change', function (e) {
      state.filterMode = e.target.value;
      render(container, ctx);
    });

    container.querySelector('#res-filter-lesson').addEventListener('change', function (e) {
      state.filterLesson = e.target.value;
      render(container, ctx);
    });

    container.querySelector('#res-search').addEventListener('input', function (e) {
      state.searchText = e.target.value;
      render(container, ctx);
      const inp = container.querySelector('#res-search');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    container.querySelector('#res-clear-local-btn').addEventListener('click', function () {
      if (global.confirm('Chỉ xóa dữ liệu lưu tạm trên trình duyệt này (dữ liệu đã lên Google Sheets không bị mất). Bạn chắc chắn muốn xóa?')) {
        App.Sync.clearLocalCache();
        ctx.refreshRecords(true).then(function () {
          render(container, ctx);
          ctx.showToast('Đã xóa bộ nhớ tạm trên máy.');
        });
      }
    });
  }

  function openSheetsSetupModal(parentContainer, ctx) {
    const existingUrl = App.Sync.getAppsScriptUrl();
    const modalRoot = document.querySelector('#modal-root');

    let html = '<div class="modal-backdrop" id="gs-modal-backdrop">';
    html += '  <div class="modal-box">';
    html += '    <div class="modal-header">';
    html += '      <h3 style="margin:0;font-size:20px;font-weight:900;color:#0369a1;">⚙️ Kết nối Google Sheets tự động (1 phút)</h3>';
    html += '      <button class="btn btn-outline btn-sm" id="gs-close-btn">✕ Đóng</button>';
    html += '    </div>';
    html += '    <p style="margin-top:0;font-size:14px;color:#334155;">Vì trình duyệt trên iPad không thể tự sửa Google Sheet khi chưa cấp quyền, phụ huynh chỉ cần làm <strong>1 lần duy nhất</strong> 4 bước sau để iPad và máy tính tự động ghi điểm vào bảng tính <strong>Bài làm Cherry English 3</strong>:</p>';
    html += '    <ol style="font-size:14px;padding-left:20px;line-height:1.7;">';
    html += '      <li>Mở Google Sheet: <a href="' + App.CONFIG.SPREADSHEET_URL + '" target="_blank" rel="noopener" style="color:#0284c7;font-weight:800;">Bài làm Cherry English 3 ↗</a></li>';
    html += '      <li>Trên thanh menu Google Sheets, chọn <strong>Tiện ích mở rộng (Extensions) → Apps Script</strong>.</li>';
    html += '      <li>Xóa mã cũ, dán đoạn mã bên dưới vào rồi bấm <strong>Lưu</strong> (hoặc copy từ file <code>google-apps-script/Code.gs</code>):<br>';
    html += '        <button class="btn btn-soft btn-sm" id="gs-copy-code-btn" style="margin:6px 0;">📋 Copy toàn bộ mã Apps Script</button>';
    html += '        <pre class="code-pre">' + ctx.escapeHtml(CODE_GS_TEMPLATE) + '</pre>';
    html += '      </li>';
    html += '      <li>Bấm <strong>Triển khai (Deploy) → Tạo bản triển khai mới (New deployment)</strong> → Chọn loại <strong>Ứng dụng web (Web app)</strong> → Thực thi với tư cách: <strong>Tôi (Me)</strong> → Người có quyền truy cập: <strong>Bất kỳ ai (Anyone)</strong> → Triển khai và copy <strong>URL ứng dụng web</strong> dán vào ô dưới đây:</li>';
    html += '    </ol>';

    html += '    <div style="margin-top:12px;display:grid;gap:10px;">';
    html += '      <label style="font-weight:800;font-size:14px;">URL Google Apps Script Web App:<input class="text-input" id="gs-url-input" placeholder="https://script.google.com/macros/s/.../exec" value="' + ctx.escapeHtml(existingUrl) + '"></label>';
    html += '      <div id="gs-status-msg" style="font-size:14px;font-weight:700;"></div>';
    html += '      <div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += '        <button class="btn btn-green" id="gs-save-test-btn">🧪 Kiểm tra kết nối & Lưu</button>';
    html += '        <button class="btn btn-soft" id="gs-copy-ipad-link-btn">📱 Copy link cài sẵn cho iPad</button>';
    html += '      </div>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    modalRoot.innerHTML = html;

    function closeModal() {
      modalRoot.innerHTML = '';
    }
    modalRoot.querySelector('#gs-close-btn').addEventListener('click', closeModal);
    modalRoot.querySelector('#gs-modal-backdrop').addEventListener('click', function (e) {
      if (e.target.id === 'gs-modal-backdrop') closeModal();
    });

    modalRoot.querySelector('#gs-copy-code-btn').addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CODE_GS_TEMPLATE).then(function () {
          ctx.showToast('✅ Đã copy mã Apps Script! Hãy dán vào Apps Script và Triển khai.');
        });
      } else {
        ctx.showToast('Hãy mở file google-apps-script/Code.gs để copy mã.');
      }
    });

    modalRoot.querySelector('#gs-save-test-btn').addEventListener('click', function () {
      const val = modalRoot.querySelector('#gs-url-input').value.trim();
      const msgEl = modalRoot.querySelector('#gs-status-msg');
      if (!val || val.indexOf('https://script.google.com/') !== 0) {
        msgEl.style.color = '#dc2626';
        msgEl.textContent = '❌ Vui lòng nhập URL hợp lệ bắt đầu bằng https://script.google.com/...';
        return;
      }
      msgEl.style.color = '#0369a1';
      msgEl.textContent = '⏳ Đang kiểm tra kết nối tới Google Sheets...';

      App.Sync.testAppsScriptConnection(val)
        .then(function (res) {
          if (res && res.ok) {
            App.Sync.setAppsScriptUrl(val);
            msgEl.style.color = '#15803d';
            msgEl.textContent = '✅ Kết nối thành công tới bảng tính "' + (res.spreadsheetName || 'Google Sheets') + '"! Đang đẩy các bài cũ lên Sheet...';
            return App.Sync.syncPendingResults().then(function () {
              return ctx.refreshRecords(true).then(function () {
                ctx.updateHeaderStatus();
                render(parentContainer, ctx);
                ctx.showToast('✅ Đã kết nối & đồng bộ Google Sheets!');
              });
            });
          } else {
            msgEl.style.color = '#dc2626';
            msgEl.textContent = '❌ Lỗi: ' + ((res && res.error) || 'Không phản hồi hợp lệ');
          }
        })
        .catch(function (err) {
          msgEl.style.color = '#dc2626';
          msgEl.textContent = '❌ Không kết nối được (' + (err && err.message ? err.message : 'Kiểm tra lại quyền Anyone khi Deploy') + ')';
        });
    });

    modalRoot.querySelector('#gs-copy-ipad-link-btn').addEventListener('click', function () {
      const val = modalRoot.querySelector('#gs-url-input').value.trim();
      const base = global.location.href.split('?')[0].split('#')[0];
      const link = val
        ? base + '?gas=' + encodeURIComponent(val) + '&student=' + encodeURIComponent(App.Sync.getStudentName())
        : base;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(function () {
          ctx.showToast('📱 Đã copy link! Gửi link này qua Zalo/tin nhắn để mở trên iPad là tự kết nối luôn.');
        });
      }
    });
  }

  App.ResultsView = {
    render: render,
    openSheetsSetupModal: openSheetsSetupModal
  };
})(window);
