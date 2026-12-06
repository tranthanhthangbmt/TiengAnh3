(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  App.CONFIG = {
    APP_TITLE: 'Tiếng Anh 3 – Global Success (Tập 2)',
    DEFAULT_STUDENT_NAME: 'Cherry',
    SPREADSHEET_ID: '1hnRsjhBJdCL36OE3ALRZ2kjkQCvW2TK2j4vLFRs724c',
    SPREADSHEET_URL: 'https://docs.google.com/spreadsheets/d/1hnRsjhBJdCL36OE3ALRZ2kjkQCvW2TK2j4vLFRs724c/edit?usp=sharing',
    /**
     * Dán URL Google Apps Script Web App (sau khi Triển khai Code.gs) vào đây
     * để mọi thiết bị (iPad, điện thoại, máy tính) tự động đồng bộ ngay mà không cần cài lại.
     * Ví dụ: 'https://script.google.com/macros/s/AKfycb.../exec'
     */
    APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxEjLIPEv9hmdnr70rMSCvXN-URHlODMqqda-fMh1JiPz3Bm_pKoM1bew9jRBQbQ0Sj/exec',
    STORAGE_KEYS: {
      RESULTS: 'tienganh3_results_v1',
      STUDENT_NAME: 'tienganh3_student_name_v1',
      APPS_SCRIPT_URL: 'tienganh3_gas_url_v1',
      SPEECH_RATE: 'tienganh3_speech_rate_v1',
      SOUND_MUTED: 'tienganh3_sound_muted_v1'
    }
  };
})(window);
