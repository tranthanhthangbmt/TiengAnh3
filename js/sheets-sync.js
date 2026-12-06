(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  function detectDevice() {
    const ua = navigator.userAgent || '';
    const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    if (/iPad/i.test(ua) || isIPadOS) return 'iPad';
    if (/iPhone|Android.*Mobile/i.test(ua)) return 'Điện thoại';
    if (/Android/i.test(ua)) return 'Máy tính bảng';
    return 'Máy tính';
  }

  function formatVnTime(dateObj) {
    const d = dateObj || new Date();
    const pad = function (n) { return String(n).padStart(2, '0'); };
    return (
      pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' +
      pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
    );
  }

  function getStudentName() {
    try {
      const saved = localStorage.getItem(App.CONFIG.STORAGE_KEYS.STUDENT_NAME);
      if (saved && saved.trim()) return saved.trim();
    } catch (e) {}
    return App.CONFIG.DEFAULT_STUDENT_NAME;
  }

  function setStudentName(name) {
    const clean = (name || '').trim() || App.CONFIG.DEFAULT_STUDENT_NAME;
    try {
      localStorage.setItem(App.CONFIG.STORAGE_KEYS.STUDENT_NAME, clean);
    } catch (e) {}
    return clean;
  }

  function getAppsScriptUrl() {
    try {
      const stored = localStorage.getItem(App.CONFIG.STORAGE_KEYS.APPS_SCRIPT_URL);
      if (stored && stored.trim()) return stored.trim();
    } catch (e) {}
    return (App.CONFIG.APPS_SCRIPT_URL || '').trim();
  }

  function setAppsScriptUrl(url) {
    const clean = (url || '').trim();
    try {
      if (clean) {
        localStorage.setItem(App.CONFIG.STORAGE_KEYS.APPS_SCRIPT_URL, clean);
      } else {
        localStorage.removeItem(App.CONFIG.STORAGE_KEYS.APPS_SCRIPT_URL);
      }
    } catch (e) {}
    return clean;
  }

  function initUrlParamConfig() {
    try {
      const params = new URLSearchParams(global.location.search);
      const gas = params.get('gas');
      if (gas && gas.indexOf('https://script.google.com/') === 0) {
        setAppsScriptUrl(gas);
      }
      const student = params.get('student');
      if (student && student.trim()) {
        setStudentName(student.trim());
      }
    } catch (e) {}
  }

  function getLocalResults() {
    try {
      const raw = localStorage.getItem(App.CONFIG.STORAGE_KEYS.RESULTS);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalResults(list) {
    try {
      localStorage.setItem(App.CONFIG.STORAGE_KEYS.RESULTS, JSON.stringify(list));
    } catch (e) {}
  }

  function computeStars(percentage, mode) {
    if (mode === 'Học' && percentage >= 100) return 3;
    if (percentage >= 85) return 3;
    if (percentage >= 60) return 2;
    if (percentage > 0) return 1;
    return 0;
  }

  function saveToLocalServer(record) {
    if (global.location.protocol === 'file:') return Promise.resolve(false);
    return fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record)
    })
      .then(function (r) { return r.ok; })
      .catch(function () { return false; });
  }

  function postToAppsScript(payload) {
    const url = getAppsScriptUrl();
    if (!url) return Promise.resolve({ ok: false, reason: 'NO_URL' });

    return fetch(url, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(function (resp) { return resp.text(); })
      .then(function (txt) {
        try {
          return JSON.parse(txt);
        } catch (e) {
          return { ok: true, raw: txt };
        }
      });
  }

  function saveAttempt(input) {
    const now = new Date();
    const score = Number(input.score || 0);
    const maxScore = Math.max(1, Number(input.maxScore || 1));
    const percentage = Math.round((score / maxScore) * 100);
    const mode = input.mode || 'Luyện tập';
    const stars = typeof input.stars === 'number' ? input.stars : computeStars(percentage, mode);

    const record = {
      id: 'ta3_' + now.getTime() + '_' + Math.random().toString(36).slice(2, 7),
      vnTime: formatVnTime(now),
      timestamp: now.toISOString(),
      studentName: input.studentName || getStudentName(),
      unit: input.unit || 'Unit 11: My family',
      lesson: input.lesson || 'Lesson 1',
      activityKey: input.activityKey || '',
      activityName: input.activityName || 'Bài luyện tập',
      mode: mode,
      score: score,
      maxScore: maxScore,
      percentage: percentage,
      stars: stars,
      durationSeconds: Math.max(1, Math.round(Number(input.durationSeconds || 0))),
      details: input.details || '',
      device: detectDevice(),
      synced: false
    };

    const list = getLocalResults();
    list.unshift(record);
    saveLocalResults(list);

    saveToLocalServer(record);

    const url = getAppsScriptUrl();
    if (!url) {
      return Promise.resolve({ record: record, synced: false, reason: 'NO_URL' });
    }

    return postToAppsScript({ action: 'saveResult', record: record })
      .then(function (res) {
        if (res && res.ok) {
          markIdsSynced([record.id]);
          record.synced = true;
          return { record: record, synced: true };
        }
        return { record: record, synced: false, error: res && res.error };
      })
      .catch(function (err) {
        return { record: record, synced: false, error: err && err.message };
      });
  }

  function markIdsSynced(ids) {
    const idSet = {};
    ids.forEach(function (id) { idSet[id] = true; });
    const list = getLocalResults();
    let changed = false;
    list.forEach(function (item) {
      if (idSet[item.id] && !item.synced) {
        item.synced = true;
        changed = true;
      }
    });
    if (changed) saveLocalResults(list);
  }

  function syncPendingResults() {
    const url = getAppsScriptUrl();
    const list = getLocalResults();
    const pending = list.filter(function (r) { return !r.synced; });
    if (!url) return Promise.resolve({ ok: false, pendingCount: pending.length, reason: 'NO_URL' });
    if (!pending.length) return Promise.resolve({ ok: true, saved: 0, pendingCount: 0 });

    return postToAppsScript({ action: 'syncBatch', records: pending.slice().reverse() })
      .then(function (res) {
        if (res && res.ok) {
          markIdsSynced(pending.map(function (p) { return p.id; }));
          return { ok: true, saved: res.saved || pending.length, pendingCount: 0 };
        }
        return { ok: false, pendingCount: pending.length, error: res && res.error };
      })
      .catch(function (err) {
        return { ok: false, pendingCount: pending.length, error: err && err.message };
      });
  }

  function testAppsScriptConnection(testUrl) {
    const url = (testUrl || getAppsScriptUrl() || '').trim();
    if (!url) return Promise.resolve({ ok: false, error: 'Chưa có URL Web App.' });
    const sep = url.indexOf('?') >= 0 ? '&' : '?';
    return fetch(url + sep + 'action=ping', { method: 'GET', mode: 'cors', redirect: 'follow' })
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        const parsed = JSON.parse(txt);
        return parsed;
      });
  }

  function fetchPublicGvizFallback() {
    const id = App.CONFIG.SPREADSHEET_ID;
    const gvizUrl = 'https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?tqx=out:json&sheet=KetQuaHocTap';
    return fetch(gvizUrl)
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        const start = txt.indexOf('{');
        const end = txt.lastIndexOf('}');
        if (start < 0 || end < 0) return [];
        const json = JSON.parse(txt.slice(start, end + 1));
        const rows = (json.table && json.table.rows) || [];
        const out = [];
        rows.forEach(function (row) {
          const c = row.c || [];
          const val = function (idx) { return c[idx] && c[idx].v != null ? c[idx].v : ''; };
          const idVal = String(val(0) || '');
          if (!idVal || idVal.indexOf('Mã bài làm') !== -1) return;
          out.push({
            id: idVal,
            vnTime: String(val(1) || ''),
            timestamp: String(val(2) || ''),
            studentName: String(val(3) || ''),
            unit: String(val(4) || ''),
            lesson: String(val(5) || ''),
            activityName: String(val(6) || ''),
            mode: String(val(7) || ''),
            score: Number(val(8) || 0),
            maxScore: Number(val(9) || 0),
            percentage: Number(val(10) || 0),
            stars: Number(val(11) || 0),
            durationSeconds: Number(val(12) || 0),
            details: String(val(13) || ''),
            device: String(val(14) || ''),
            synced: true
          });
        });
        return out;
      })
      .catch(function () { return []; });
  }

  function fetchFromGoogleSheets() {
    const url = getAppsScriptUrl();
    if (url) {
      const sep = url.indexOf('?') >= 0 ? '&' : '?';
      return fetch(url + sep + 'action=list', { method: 'GET', mode: 'cors', redirect: 'follow' })
        .then(function (r) { return r.text(); })
        .then(function (txt) {
          const data = JSON.parse(txt);
          if (data && data.ok && Array.isArray(data.records)) {
            return { source: 'apps-script', records: data.records };
          }
          return { source: 'local', records: [] };
        })
        .catch(function () {
          return fetchPublicGvizFallback().then(function (recs) {
            return { source: recs.length ? 'gviz' : 'local', records: recs };
          });
        });
    }

    return fetchPublicGvizFallback().then(function (recs) {
      return { source: recs.length ? 'gviz' : 'local', records: recs };
    });
  }

  function fetchFromLocalServer() {
    if (global.location.protocol === 'file:') return Promise.resolve([]);
    return fetch('/api/results')
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (data) { return Array.isArray(data) ? data : (data.records || []); })
      .catch(function () { return []; });
  }

  function mergeAllRecords(remoteRecords, serverRecords, localRecords) {
    const map = {};
    const addList = function (list, markSynced) {
      (list || []).forEach(function (item) {
        if (!item || !item.id) return;
        const prev = map[item.id];
        if (!prev) {
          map[item.id] = Object.assign({}, item, markSynced ? { synced: true } : {});
        } else {
          map[item.id] = Object.assign({}, prev, item, {
            synced: Boolean(prev.synced || item.synced || markSynced)
          });
        }
      });
    };

    addList(localRecords, false);
    addList(serverRecords, false);
    addList(remoteRecords, true);

    return Object.keys(map)
      .map(function (k) { return map[k]; })
      .sort(function (a, b) {
        return String(b.timestamp || '').localeCompare(String(a.timestamp || ''));
      });
  }

  function exportCsv(records) {
    const headers = [
      'ID', 'Thời gian', 'Học sinh', 'Bài học', 'Phần', 'Hoạt động',
      'Hình thức', 'Điểm', 'Tối đa', 'Tỷ lệ (%)', 'Số sao', 'Thời gian (giây)',
      'Chi tiết', 'Thiết bị', 'Đã đồng bộ Google Sheets'
    ];
    const esc = function (v) {
      const s = String(v == null ? '' : v).replace(/"/g, '""');
      return '"' + s + '"';
    };
    const lines = [headers.map(esc).join(',')];
    records.forEach(function (r) {
      lines.push([
        r.id, r.vnTime, r.studentName, r.unit, r.lesson, r.activityName,
        r.mode, r.score, r.maxScore, r.percentage, r.stars, r.durationSeconds,
        r.details, r.device, r.synced ? 'Có' : 'Chưa'
      ].map(esc).join(','));
    });

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ket-qua-tieng-anh-3.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function clearLocalCache() {
    try {
      localStorage.removeItem(App.CONFIG.STORAGE_KEYS.RESULTS);
    } catch (e) {}
  }

  initUrlParamConfig();
  global.addEventListener('online', function () {
    syncPendingResults();
  });

  App.Sync = {
    detectDevice: detectDevice,
    getStudentName: getStudentName,
    setStudentName: setStudentName,
    getAppsScriptUrl: getAppsScriptUrl,
    setAppsScriptUrl: setAppsScriptUrl,
    getLocalResults: getLocalResults,
    saveAttempt: saveAttempt,
    syncPendingResults: syncPendingResults,
    testAppsScriptConnection: testAppsScriptConnection,
    fetchFromGoogleSheets: fetchFromGoogleSheets,
    fetchFromLocalServer: fetchFromLocalServer,
    mergeAllRecords: mergeAllRecords,
    exportCsv: exportCsv,
    clearLocalCache: clearLocalCache
  };
})(window);
