(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  const appState = {
    tab: 'home',
    activeUnitId: (function () {
      try {
        const saved = localStorage.getItem('tienganh3_active_unit_v1');
        return saved === 'unit11' || saved === 'unit12' || saved === 'unit13' || saved === 'unit14' || saved === 'unit15' ? saved : 'unit15';
      } catch (e) {
        return 'unit15';
      }
    })(),
    records: App.Sync.getLocalResults(),
    headerCollapsed: (function () {
      try {
        return localStorage.getItem('tienganh3_header_collapsed_v1') === '1';
      } catch (e) {
        return false;
      }
    })()
  };

  function setActiveUnitId(unitId, shouldRerender) {
    if (unitId !== 'unit11' && unitId !== 'unit12' && unitId !== 'unit13' && unitId !== 'unit14' && unitId !== 'unit15') return;
    appState.activeUnitId = unitId;
    try {
      localStorage.setItem('tienganh3_active_unit_v1', unitId);
    } catch (e) {}
    updateUnitNavLabel();
    if (shouldRerender) {
      App.Audio.stopSpeaking();
      App.Audio.stopTrack();
      renderCurrentTab();
    }
  }

  function updateUnitNavLabel() {
    const labelMap = {
      unit11: { full: '📖 Học Unit 11: My family', short: 'Unit 11' },
      unit12: { full: '📖 Học Unit 12: Jobs', short: 'Unit 12' },
      unit13: { full: '📖 Học Unit 13: My house', short: 'Unit 13' },
      unit14: { full: '📖 Học Unit 14: My bedroom', short: 'Unit 14' },
      unit15: { full: '📖 Học Unit 15: At the dining table', short: 'Unit 15' }
    };
    const info = labelMap[appState.activeUnitId] || labelMap.unit15;
    const mainBtn = document.querySelector('#nav-tab-lesson');
    if (mainBtn) mainBtn.textContent = info.full;
    const compactBtn = document.querySelector('#compact-nav-lesson');
    if (compactBtn) {
      const span = compactBtn.querySelector('.compact-label');
      if (span) span.textContent = info.short;
      compactBtn.title = info.full;
    }
  }

  let lastCollapseToggleAt = 0;

  function applyHeaderCollapse() {
    const collapsed = Boolean(appState.headerCollapsed);
    document.documentElement.classList.toggle('header-collapsed', collapsed);
    document.body.classList.toggle('header-collapsed', collapsed);
    const hdrEl = document.querySelector('#app-header');
    const compactEl = document.querySelector('#compact-topbar');
    const collapseBtn = document.querySelector('#header-collapse-btn');
    const expandBtn = document.querySelector('#header-expand-btn');
    if (hdrEl) hdrEl.style.display = collapsed ? 'none' : '';
    if (compactEl) compactEl.style.display = collapsed ? 'block' : 'none';
    if (collapseBtn) collapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    if (expandBtn) expandBtn.setAttribute('aria-expanded', collapsed ? 'true' : 'false');
    const memToggle = document.querySelector('#mem-toggle-hdr-btn');
    if (memToggle) {
      memToggle.textContent = collapsed ? '▼ Hiện tiêu đề' : '▲ Thu gọn khung';
    }
  }

  function toggleHeaderCollapsed(forceVal, fromTap) {
    const now = Date.now();
    if (fromTap && now - lastCollapseToggleAt < 450) {
      return;
    }
    lastCollapseToggleAt = now;
    appState.headerCollapsed = typeof forceVal === 'boolean' ? forceVal : !appState.headerCollapsed;
    try {
      localStorage.setItem('tienganh3_header_collapsed_v1', appState.headerCollapsed ? '1' : '0');
    } catch (e) {}
    applyHeaderCollapse();
    try {
      App.Audio.playClick();
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const root = document.querySelector('#toast-root');
    if (!root) return;
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = message;
    root.innerHTML = '';
    root.appendChild(div);
    setTimeout(function () {
      if (div.parentNode === root) root.removeChild(div);
    }, 3200);
  }

  function launchConfetti() {
    const layer = document.querySelector('#confetti-root');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#0ea5e9', '#f97316', '#22c55e', '#eab308', '#ec4899', '#8b5cf6'];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.45) + 's';
      piece.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
      layer.appendChild(piece);
    }
    setTimeout(function () {
      layer.innerHTML = '';
    }, 2800);
  }

  function refreshRecords(fetchRemote) {
    const local = App.Sync.getLocalResults();
    if (!fetchRemote) {
      appState.records = App.Sync.mergeAllRecords([], [], local);
      updateHeaderStatus();
      return Promise.resolve(appState.records);
    }

    return Promise.all([
      App.Sync.fetchFromGoogleSheets(),
      App.Sync.fetchFromLocalServer()
    ]).then(function (results) {
      const remoteRes = results[0] || { records: [] };
      const serverRecords = results[1] || [];
      appState.records = App.Sync.mergeAllRecords(remoteRes.records, serverRecords, App.Sync.getLocalResults());
      updateHeaderStatus();
      return appState.records;
    });
  }

  function recordResult(payload) {
    return App.Sync.saveAttempt(payload).then(function (res) {
      refreshRecords(false);
      if (res && res.synced) {
        showToast('✅ Đã lưu điểm và đồng bộ lên Google Sheets!');
      } else if (App.Sync.getAppsScriptUrl()) {
        showToast('💾 Đã lưu điểm trên máy (sẽ tự đẩy lên Google Sheets khi có mạng).');
      } else {
        showToast('💾 Đã lưu kết quả! Vào tab Kết quả học tập để nối Google Sheets.');
      }
      return res;
    });
  }

  function updateHeaderStatus() {
    const starsEl = document.querySelector('#header-stars-count');
    const totalStars = appState.records.reduce(function (a, r) { return a + Number(r.stars || 0); }, 0);
    if (starsEl) {
      starsEl.textContent = totalStars + ' ⭐';
    }
    const compactStarsEl = document.querySelector('#compact-stars-count');
    if (compactStarsEl) {
      compactStarsEl.textContent = totalStars + ' ⭐';
    }

    const nameEl = document.querySelector('#header-student-name');
    if (nameEl) {
      nameEl.textContent = App.Sync.getStudentName();
    }

    const syncEl = document.querySelector('#header-sync-pill');
    if (syncEl) {
      const hasGas = !!App.Sync.getAppsScriptUrl();
      syncEl.className = 'pill-btn ' + (hasGas ? 'sync-ok' : 'sync-warn');
      syncEl.textContent = hasGas ? '🟢 Google Sheets' : '🟡 Chưa nối Sheet';
    }

    const soundEl = document.querySelector('#header-sound-btn');
    const muted = App.Audio.isMuted();
    if (soundEl) {
      soundEl.textContent = muted ? '🔇 Đang tắt tiếng' : '🔊 Âm thanh';
    }
    const compactSoundEl = document.querySelector('#compact-sound-btn');
    if (compactSoundEl) {
      compactSoundEl.textContent = muted ? '🔇' : '🔊';
    }

    const rateEl = document.querySelector('#header-rate-btn');
    if (rateEl) {
      const r = App.Audio.getSpeechRate();
      rateEl.textContent = r < 0.85 ? '🐢 Đọc chậm' : '🐇 Đọc chuẩn';
    }
  }

  function openStudentProfileModal() {
    const modalRoot = document.querySelector('#modal-root');
    const cur = App.Sync.getStudentName();
    modalRoot.innerHTML =
      '<div class="modal-backdrop" id="prof-backdrop">' +
      '  <div class="modal-box" style="max-width:440px;">' +
      '    <div class="modal-header">' +
      '      <h3 style="margin:0;font-weight:900;color:#0369a1;">👧 Tên học sinh</h3>' +
      '      <button class="btn btn-outline btn-sm" id="prof-close">✕</button>' +
      '    </div>' +
      '    <p style="margin-top:0;font-size:14px;color:#475569;">Tên này sẽ được lưu kèm trong mọi kết quả học tập trên Google Sheets:</p>' +
      '    <input class="text-input" id="prof-name-input" value="' + escapeHtml(cur) + '" placeholder="Ví dụ: Cherry">' +
      '    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">' +
      '      <button class="btn btn-primary" id="prof-save">Lưu tên</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    modalRoot.querySelector('#prof-close').addEventListener('click', function () { modalRoot.innerHTML = ''; });
    modalRoot.querySelector('#prof-backdrop').addEventListener('click', function (e) {
      if (e.target.id === 'prof-backdrop') modalRoot.innerHTML = '';
    });
    modalRoot.querySelector('#prof-save').addEventListener('click', function () {
      const nm = modalRoot.querySelector('#prof-name-input').value;
      App.Sync.setStudentName(nm);
      modalRoot.innerHTML = '';
      updateHeaderStatus();
      renderCurrentTab();
      showToast('Đã đổi tên học sinh thành ' + App.Sync.getStudentName());
    });
  }

  function openIpadGuideModal() {
    const modalRoot = document.querySelector('#modal-root');
    const isFile = global.location.protocol === 'file:';

    function showContent(lanUrl) {
      const displayUrl = lanUrl || global.location.href;
      modalRoot.innerHTML =
        '<div class="modal-backdrop" id="ipad-backdrop">' +
        '  <div class="modal-box" style="max-width:560px;">' +
        '    <div class="modal-header">' +
        '      <h3 style="margin:0;font-weight:900;color:#0369a1;">📱 Cách mở cho bé học dễ dàng trên iPad</h3>' +
        '      <button class="btn btn-outline btn-sm" id="ipad-close">✕ Đóng</button>' +
        '    </div>' +
        '    <div style="display:grid;gap:12px;font-size:14px;">' +
        '      <div class="feedback-box info" style="margin-top:0;">' +
        '        <div><strong>Bước 1:</strong> Đảm bảo iPad và máy tính Windows đang dùng <strong>cùng một mạng Wi-Fi</strong>.</div>' +
        '        <div><strong>Bước 2:</strong> Chạy file <code>Start_Hoc_Tieng_Anh.bat</code> trong thư mục <code>I:\\CherryCourses\\TiengAnh3</code>.</div>' +
        '        <div><strong>Bước 3:</strong> Mở <strong>Safari</strong> trên iPad và truy cập địa chỉ:</div>' +
        '        <div style="background:#fff;padding:10px 14px;border-radius:10px;font-size:18px;font-weight:900;color:#0284c7;text-align:center;border:2px solid #7dd3fc;">' + escapeHtml(displayUrl) + '</div>' +
        '      </div>' +
        '      <div><strong>💡 Mẹo hay trên iPad:</strong> Trong Safari của iPad, bấm nút <strong>Chia sẻ (Share ↑)</strong> → chọn <strong>Thêm vào Màn hình chính (Add to Home Screen)</strong>. Từ đó bé chỉ cần chạm biểu tượng trên màn hình iPad là học toàn màn hình như ứng dụng thật!</div>' +
        (isFile ? '<div class="feedback-box err">Lưu ý: Bạn đang mở trực tiếp bằng file:// trên máy tính. Hãy chạy <code>Start_Hoc_Tieng_Anh.bat</code> để iPad truy cập được qua Wi-Fi nhé!</div>' : '') +
        '    </div>' +
        '  </div>' +
        '</div>';

      modalRoot.querySelector('#ipad-close').addEventListener('click', function () { modalRoot.innerHTML = ''; });
      modalRoot.querySelector('#ipad-backdrop').addEventListener('click', function (e) {
        if (e.target.id === 'ipad-backdrop') modalRoot.innerHTML = '';
      });
    }

    if (!isFile) {
      fetch('/api/info')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (info) {
          const gas = App.Sync.getAppsScriptUrl();
          let url = info && info.lanUrl ? info.lanUrl : global.location.href;
          if (gas && url.indexOf('?') === -1) {
            url += '?gas=' + encodeURIComponent(gas) + '&student=' + encodeURIComponent(App.Sync.getStudentName());
          }
          showContent(url);
        })
        .catch(function () { showContent(''); });
    } else {
      showContent('http://<IP-may-tinh>:8080');
    }
  }

  function navigate(tabId, unitId, subtabId) {
    App.Audio.stopSpeaking();
    App.Audio.stopTrack();
    if (App.QuizletVocabView && App.QuizletVocabView.stopTimers) {
      App.QuizletVocabView.stopTimers();
    }
    appState.pendingSubtab = subtabId || null;
    let targetTab = tabId;
    if (tabId === 'unit11' || tabId === 'unit12' || tabId === 'unit13') {
      setActiveUnitId(tabId, false);
      targetTab = 'lesson';
    } else if (unitId === 'unit11' || unitId === 'unit12' || unitId === 'unit13') {
      setActiveUnitId(unitId, false);
    }
    appState.tab = targetTab;
    document.querySelectorAll('.nav-tab, .compact-nav-btn').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-tab') === targetTab);
    });
    renderCurrentTab();
    global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCurrentTab() {
    const main = document.querySelector('#app-main');
    if (!main) return;
    updateUnitNavLabel();
    const ctx = {
      records: appState.records,
      escapeHtml: escapeHtml,
      showToast: showToast,
      launchConfetti: launchConfetti,
      recordResult: recordResult,
      refreshRecords: refreshRecords,
      updateHeaderStatus: updateHeaderStatus,
      openIpadGuideModal: openIpadGuideModal,
      isHeaderCollapsed: function () { return appState.headerCollapsed; },
      toggleHeaderCollapsed: toggleHeaderCollapsed,
      getActiveUnitId: function () { return appState.activeUnitId; },
      setActiveUnitId: setActiveUnitId,
      consumePendingSubtab: function () {
        const s = appState.pendingSubtab;
        appState.pendingSubtab = null;
        return s;
      },
      navigate: navigate
    };

    if (appState.tab === 'home') {
      App.HomeView.render(main, ctx);
    } else if (appState.tab === 'lesson' || appState.tab === 'unit11' || appState.tab === 'unit12' || appState.tab === 'unit13' || appState.tab === 'unit14' || appState.tab === 'unit15') {
      App.LessonView.render(main, ctx);
    } else if (appState.tab === 'practice') {
      App.PracticeView.render(main, ctx);
    } else if (appState.tab === 'results') {
      App.ResultsView.render(main, ctx);
      refreshRecords(true).then(function () {
        if (appState.tab === 'results') {
          ctx.records = appState.records;
          App.ResultsView.render(main, ctx);
        }
      });
    }
  }

  function init() {
    applyHeaderCollapse();
    updateUnitNavLabel();
    updateHeaderStatus();

    document.querySelector('#brand-home-btn').addEventListener('click', function () {
      App.Audio.playClick();
      navigate('home');
    });

    document.querySelectorAll('.nav-tab, .compact-nav-btn').forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        App.Audio.playClick();
        navigate(tabBtn.getAttribute('data-tab'));
      });
    });

    // Delegated touch + click for header collapse/expand so iPadOS Safari responds reliably on first tap
    let touchTrack = null;
    document.addEventListener('touchstart', function (e) {
      const target = e.target && e.target.closest ? e.target.closest('#header-collapse-btn, #header-expand-btn') : null;
      if (!target || !e.touches || !e.touches.length) {
        touchTrack = null;
        return;
      }
      touchTrack = {
        id: target.id,
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
      if (!touchTrack) return;
      const t = e.changedTouches && e.changedTouches[0];
      const dx = t ? Math.abs(t.clientX - touchTrack.x) : 0;
      const dy = t ? Math.abs(t.clientY - touchTrack.y) : 0;
      const id = touchTrack.id;
      touchTrack = null;
      if (dx < 16 && dy < 16) {
        if (e.cancelable) e.preventDefault();
        toggleHeaderCollapsed(id === 'header-collapse-btn', true);
      }
    }, { passive: false });

    document.addEventListener('click', function (e) {
      const btn = e.target && e.target.closest ? e.target.closest('#header-collapse-btn, #header-expand-btn') : null;
      if (!btn) return;
      toggleHeaderCollapsed(btn.id === 'header-collapse-btn', true);
    });

    document.querySelector('#compact-sound-btn').addEventListener('click', function () {
      App.Audio.setMuted(!App.Audio.isMuted());
      updateHeaderStatus();
    });

    document.querySelector('#header-student-btn').addEventListener('click', function () {
      App.Audio.playClick();
      openStudentProfileModal();
    });

    document.querySelector('#header-sound-btn').addEventListener('click', function () {
      App.Audio.setMuted(!App.Audio.isMuted());
      updateHeaderStatus();
    });

    document.querySelector('#header-rate-btn').addEventListener('click', function () {
      const cur = App.Audio.getSpeechRate();
      App.Audio.setSpeechRate(cur < 0.85 ? 0.92 : 0.74);
      updateHeaderStatus();
      App.Audio.speak('Hello!');
    });

    document.querySelector('#header-sync-pill').addEventListener('click', function () {
      App.Audio.playClick();
      navigate('results');
    });

    // Unlock audio on first touch on iPad
    document.body.addEventListener('touchstart', function unlockOnce() {
      App.Audio.ensureAudioContext();
      document.body.removeEventListener('touchstart', unlockOnce);
    }, { passive: true });

    renderCurrentTab();

    // Background sync & fetch
    App.Sync.syncPendingResults().then(function () {
      refreshRecords(true).then(function () {
        if (appState.tab === 'home' || appState.tab === 'results') {
          renderCurrentTab();
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
