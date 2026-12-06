/**
 * Google Apps Script cho bảng tính "Bài làm Cherry English 3"
 * Spreadsheet ID: 1hnRsjhBJdCL36OE3ALRZ2kjkQCvW2TK2j4vLFRs724c
 *
 * HƯỚNG DẪN CÀI ĐẶT NHANH (1 PHÚT):
 * 1. Mở Google Sheet: https://docs.google.com/spreadsheets/d/1hnRsjhBJdCL36OE3ALRZ2kjkQCvW2TK2j4vLFRs724c/edit
 * 2. Chọn menu: Tiện ích mở rộng (Extensions) -> Apps Script
 * 3. Xóa toàn bộ mã mẫu và dán toàn bộ nội dung file này vào, bấm Lưu (Ctrl+S).
 * 4. Bấm nút "Triển khai" (Deploy) -> "Tạo bản triển khai mới" (New deployment):
 *    - Loại (Select type): Ứng dụng web (Web app)
 *    - Thực thi với tư cách (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Bấm Triển khai, cấp quyền cho Google Account của bạn, rồi sao chép URL Web App
 *    dán vào mục "Cài đặt Google Sheets" trong tab "Kết quả học tập" của ứng dụng (hoặc vào js/config.js).
 */

const SPREADSHEET_ID = '1hnRsjhBJdCL36OE3ALRZ2kjkQCvW2TK2j4vLFRs724c';
const DETAIL_SHEET_NAME = 'KetQuaHocTap';
const SUMMARY_SHEET_NAME = 'TongHopTienDo';

const DETAIL_HEADERS = [
  'Mã bài làm (ID)',
  'Thời gian (VN)',
  'ISO Timestamp',
  'Học sinh',
  'Bài học (Unit)',
  'Phần (Lesson)',
  'Hoạt động / Bài tập',
  'Hình thức',
  'Điểm số',
  'Điểm tối đa',
  'Tỷ lệ (%)',
  'Số sao',
  'Thời gian làm (giây)',
  'Chi tiết kết quả',
  'Thiết bị'
];

const SUMMARY_HEADERS = [
  'Học sinh',
  'Bài học (Unit)',
  'Phần (Lesson)',
  'Hoạt động / Bài tập',
  'Hình thức',
  'Số lần làm',
  'Điểm cao nhất (%)',
  'Lần gần nhất (%)',
  'Số sao cao nhất',
  'Cập nhật gần nhất'
];

function getSpreadsheet_() {
  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
  } catch (err) {}
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function ensureSheets_() {
  const ss = getSpreadsheet_();
  let detailSheet = ss.getSheetByName(DETAIL_SHEET_NAME);

  if (!detailSheet) {
    const defaultSheet = ss.getSheetByName('Trang tính1') || ss.getSheetByName('Sheet1');
    if (defaultSheet && defaultSheet.getLastRow() === 0) {
      defaultSheet.setName(DETAIL_SHEET_NAME);
      detailSheet = defaultSheet;
    } else {
      detailSheet = ss.insertSheet(DETAIL_SHEET_NAME, 0);
    }
  }

  if (detailSheet.getLastRow() === 0) {
    detailSheet.appendRow(DETAIL_HEADERS);
    styleHeaderRow_(detailSheet, DETAIL_HEADERS.length, '#0284c7');
    detailSheet.setFrozenRows(1);
    detailSheet.setColumnWidth(1, 170);
    detailSheet.setColumnWidth(2, 160);
    detailSheet.setColumnWidth(3, 190);
    detailSheet.setColumnWidth(4, 110);
    detailSheet.setColumnWidth(5, 170);
    detailSheet.setColumnWidth(6, 150);
    detailSheet.setColumnWidth(7, 230);
    detailSheet.setColumnWidth(8, 110);
    detailSheet.setColumnWidth(14, 340);
  }

  let summarySheet = ss.getSheetByName(SUMMARY_SHEET_NAME);
  if (!summarySheet) {
    summarySheet = ss.insertSheet(SUMMARY_SHEET_NAME);
  }
  if (summarySheet.getLastRow() === 0) {
    summarySheet.appendRow(SUMMARY_HEADERS);
    styleHeaderRow_(summarySheet, SUMMARY_HEADERS.length, '#0d9488');
    summarySheet.setFrozenRows(1);
    summarySheet.setColumnWidth(1, 110);
    summarySheet.setColumnWidth(2, 170);
    summarySheet.setColumnWidth(3, 150);
    summarySheet.setColumnWidth(4, 230);
    summarySheet.setColumnWidth(10, 170);
  }

  return { ss: ss, detailSheet: detailSheet, summarySheet: summarySheet };
}

function styleHeaderRow_(sheet, colCount, bgColor) {
  const range = sheet.getRange(1, 1, 1, colCount);
  range.setBackground(bgColor);
  range.setFontColor('#ffffff');
  range.setFontWeight('bold');
  range.setVerticalAlignment('middle');
  sheet.setRowHeight(1, 34);
}

function formatVnTime_(isoStr) {
  try {
    const d = isoStr ? new Date(isoStr) : new Date();
    return Utilities.formatDate(d, 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
  } catch (err) {
    return String(isoStr || '');
  }
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'list';
    const setup = ensureSheets_();
    const detailSheet = setup.detailSheet;

    if (action === 'ping') {
      return jsonResponse_({
        ok: true,
        message: 'Kết nối Google Sheets thành công!',
        spreadsheetName: setup.ss.getName(),
        rowCount: Math.max(0, detailSheet.getLastRow() - 1)
      });
    }

    const lastRow = detailSheet.getLastRow();
    const records = [];
    if (lastRow > 1) {
      const values = detailSheet.getRange(2, 1, lastRow - 1, DETAIL_HEADERS.length).getValues();
      for (let i = 0; i < values.length; i++) {
        const r = values[i];
        if (!r[0] && !r[6]) continue;
        records.push({
          id: String(r[0] || ''),
          vnTime: String(r[1] || ''),
          timestamp: String(r[2] || ''),
          studentName: String(r[3] || ''),
          unit: String(r[4] || ''),
          lesson: String(r[5] || ''),
          activityName: String(r[6] || ''),
          mode: String(r[7] || ''),
          score: Number(r[8] || 0),
          maxScore: Number(r[9] || 0),
          percentage: Number(r[10] || 0),
          stars: Number(r[11] || 0),
          durationSeconds: Number(r[12] || 0),
          details: String(r[13] || ''),
          device: String(r[14] || ''),
          synced: true
        });
      }
    }

    return jsonResponse_({
      ok: true,
      spreadsheetName: setup.ss.getName(),
      records: records
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const payload = JSON.parse(raw);
    const action = payload.action || 'saveResult';

    const setup = ensureSheets_();
    if (action === 'ping') {
      return jsonResponse_({
        ok: true,
        message: 'POST ping OK',
        spreadsheetName: setup.ss.getName()
      });
    }

    let incoming = [];
    if (action === 'syncBatch' && Array.isArray(payload.records)) {
      incoming = payload.records;
    } else if (payload.record) {
      incoming = [payload.record];
    } else if (payload.id || payload.activityName) {
      incoming = [payload];
    }

    const detailSheet = setup.detailSheet;
    const lastRow = detailSheet.getLastRow();
    const existingIds = {};
    if (lastRow > 1) {
      const idVals = detailSheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < idVals.length; i++) {
        const val = String(idVals[i][0] || '').trim();
        if (val) existingIds[val] = true;
      }
    }

    const rowsToAppend = [];
    let skipped = 0;
    for (let i = 0; i < incoming.length; i++) {
      const rec = incoming[i] || {};
      const id = String(rec.id || ('res_' + Date.now() + '_' + i));
      if (existingIds[id]) {
        skipped++;
        continue;
      }
      existingIds[id] = true;
      const iso = String(rec.timestamp || new Date().toISOString());
      const vnTime = String(rec.vnTime || formatVnTime_(iso));
      rowsToAppend.push([
        id,
        vnTime,
        iso,
        String(rec.studentName || 'Cherry'),
        String(rec.unit || 'Unit 11: My family'),
        String(rec.lesson || ''),
        String(rec.activityName || ''),
        String(rec.mode || 'Luyện tập'),
        Number(rec.score || 0),
        Number(rec.maxScore || 0),
        Number(rec.percentage || 0),
        Number(rec.stars || 0),
        Number(rec.durationSeconds || 0),
        String(rec.details || ''),
        String(rec.device || 'Web')
      ]);
    }

    if (rowsToAppend.length > 0) {
      const startRow = detailSheet.getLastRow() + 1;
      detailSheet.getRange(startRow, 1, rowsToAppend.length, DETAIL_HEADERS.length).setValues(rowsToAppend);
      rebuildSummary_(detailSheet, setup.summarySheet);
    }

    return jsonResponse_({
      ok: true,
      saved: rowsToAppend.length,
      skippedDuplicates: skipped,
      totalRows: Math.max(0, detailSheet.getLastRow() - 1)
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  } finally {
    lock.releaseLock();
  }
}

function rebuildSummary_(detailSheet, summarySheet) {
  const lastRow = detailSheet.getLastRow();
  if (lastRow <= 1) return;

  const data = detailSheet.getRange(2, 1, lastRow - 1, DETAIL_HEADERS.length).getValues();
  const map = {};
  const keys = [];

  for (let i = 0; i < data.length; i++) {
    const r = data[i];
    const student = String(r[3] || 'Cherry');
    const unit = String(r[4] || '');
    const lesson = String(r[5] || '');
    const activity = String(r[6] || '');
    const mode = String(r[7] || '');
    const pct = Number(r[10] || 0);
    const stars = Number(r[11] || 0);
    const vnTime = String(r[1] || '');
    const key = [student, unit, lesson, activity].join('||');

    if (!map[key]) {
      map[key] = {
        student: student,
        unit: unit,
        lesson: lesson,
        activity: activity,
        mode: mode,
        attempts: 0,
        bestPct: 0,
        lastPct: 0,
        bestStars: 0,
        lastTime: ''
      };
      keys.push(key);
    }
    const item = map[key];
    item.attempts += 1;
    item.bestPct = Math.max(item.bestPct, pct);
    item.lastPct = pct;
    item.bestStars = Math.max(item.bestStars, stars);
    item.lastTime = vnTime;
  }

  const outRows = keys.map(function(k) {
    const m = map[k];
    return [
      m.student,
      m.unit,
      m.lesson,
      m.activity,
      m.mode,
      m.attempts,
      m.bestPct,
      m.lastPct,
      m.bestStars,
      m.lastTime
    ];
  });

  if (summarySheet.getLastRow() > 1) {
    summarySheet.getRange(2, 1, summarySheet.getLastRow() - 1, SUMMARY_HEADERS.length).clearContent();
  }
  if (outRows.length > 0) {
    summarySheet.getRange(2, 1, outRows.length, SUMMARY_HEADERS.length).setValues(outRows);
  }
}
