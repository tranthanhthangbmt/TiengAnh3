(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  let audioCtx = null;
  let voices = [];
  let sequenceToken = 0;
  let activeAudio = null;
  let activeTrackSrc = '';
  let activeTrackCallbacks = null;

  function isMuted() {
    try {
      return localStorage.getItem(App.CONFIG.STORAGE_KEYS.SOUND_MUTED) === '1';
    } catch (e) {
      return false;
    }
  }

  function setMuted(muted) {
    try {
      localStorage.setItem(App.CONFIG.STORAGE_KEYS.SOUND_MUTED, muted ? '1' : '0');
    } catch (e) {}
    if (muted) stopSpeaking();
  }

  function getSpeechRate() {
    try {
      const v = parseFloat(localStorage.getItem(App.CONFIG.STORAGE_KEYS.SPEECH_RATE));
      if (!isNaN(v) && v >= 0.5 && v <= 1.3) return v;
    } catch (e) {}
    return 0.88;
  }

  function setSpeechRate(rate) {
    try {
      localStorage.setItem(App.CONFIG.STORAGE_KEYS.SPEECH_RATE, String(rate));
    } catch (e) {}
    if (activeAudio) {
      activeAudio.playbackRate = rate < 0.85 ? 0.84 : 1.0;
    }
  }

  function ensureAudioContext() {
    const AudioContextClass = global.AudioContext || global.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, delay, gainVal) {
    if (isMuted()) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const peak = gainVal || 0.14;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    playTone(620, 0.06, 'sine', 0, 0.08);
  }

  function playSuccess() {
    playTone(523.25, 0.14, 'triangle', 0, 0.15);
    playTone(659.25, 0.14, 'triangle', 0.09, 0.15);
    playTone(783.99, 0.24, 'triangle', 0.18, 0.16);
  }

  function playTryAgain() {
    playTone(330, 0.14, 'sine', 0, 0.11);
    playTone(261.63, 0.22, 'sine', 0.12, 0.11);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (n, idx) {
      playTone(n, idx === notes.length - 1 ? 0.42 : 0.15, 'triangle', idx * 0.1, 0.16);
    });
  }

  function playBeatTick(accent) {
    playTone(accent ? 440 : 310, 0.07, 'triangle', 0, accent ? 0.12 : 0.07);
  }

  function loadVoices() {
    if (!global.speechSynthesis) return [];
    voices = global.speechSynthesis.getVoices() || [];
    return voices;
  }

  if (global.speechSynthesis) {
    loadVoices();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function pickEnglishVoice(voiceVariant) {
    const list = voices.length ? voices : loadVoices();
    const enVoices = list.filter(function (v) {
      return v.lang && v.lang.toLowerCase().startsWith('en');
    });
    if (!enVoices.length) return null;

    const gbVoices = enVoices.filter(function (v) {
      return v.lang.toLowerCase().indexOf('gb') !== -1 || v.lang.toLowerCase().indexOf('uk') !== -1;
    });
    const pool = gbVoices.length ? gbVoices : enVoices;

    if (voiceVariant === 'B' && pool.length > 1) {
      return pool[1];
    }
    return pool[0];
  }

  function stopTrack() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
    const prevCb = activeTrackCallbacks;
    activeTrackSrc = '';
    activeTrackCallbacks = null;
    if (prevCb && prevCb.onStateChange) prevCb.onStateChange(false);
  }

  function stopSpeaking() {
    sequenceToken++;
    stopTrack();
    if (global.speechSynthesis) {
      try {
        global.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function isTrackPlaying(src) {
    return Boolean(activeAudio && activeTrackSrc === src && !activeAudio.paused);
  }

  function playTrack(src, opts) {
    opts = opts || {};
    ensureAudioContext();
    if (isMuted() && !opts.force) {
      if (opts.onEnd) opts.onEnd();
      return;
    }

    if (isTrackPlaying(src)) {
      stopTrack();
      return;
    }

    stopSpeaking();

    const audio = new global.Audio(encodeURI(src));
    audio.playbackRate = getSpeechRate() < 0.85 ? 0.84 : 1.0;
    activeAudio = audio;
    activeTrackSrc = src;
    activeTrackCallbacks = opts;

    if (opts.onStateChange) opts.onStateChange(true);

    audio.addEventListener('timeupdate', function () {
      if (activeAudio !== audio) return;
      if (opts.onProgress) opts.onProgress(audio.currentTime || 0, audio.duration || 0);
    });

    audio.addEventListener('ended', function () {
      if (activeAudio !== audio) return;
      stopTrack();
      if (opts.onEnd) opts.onEnd();
    });

    audio.addEventListener('error', function () {
      if (activeAudio !== audio) return;
      stopTrack();
      if (opts.fallbackSpeak) {
        opts.fallbackSpeak();
      } else if (opts.onEnd) {
        opts.onEnd();
      }
    });

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () {
        if (activeAudio !== audio) return;
        stopTrack();
        if (opts.fallbackSpeak) opts.fallbackSpeak();
      });
    }
  }

  function speak(text, opts) {
    opts = opts || {};
    ensureAudioContext();
    if (isMuted() && !opts.force) {
      if (opts.onEnd) opts.onEnd();
      return;
    }
    if (!global.speechSynthesis) {
      if (opts.onEnd) setTimeout(opts.onEnd, 500);
      return;
    }

    if (!opts.keepSequence) {
      sequenceToken++;
      stopTrack();
    }

    try {
      global.speechSynthesis.cancel();
    } catch (e) {}

    const utter = new SpeechSynthesisUtterance(text);
    const chosenVoice = pickEnglishVoice(opts.voiceVariant);
    if (chosenVoice) {
      utter.voice = chosenVoice;
      utter.lang = chosenVoice.lang;
    } else {
      utter.lang = 'en-GB';
    }

    utter.rate = opts.rate || getSpeechRate();
    utter.pitch = opts.pitch || (opts.voiceVariant === 'B' ? 0.96 : 1.06);

    if (opts.onStart) utter.onstart = opts.onStart;
    if (opts.onEnd) utter.onend = opts.onEnd;
    utter.onerror = function () {
      if (opts.onEnd) opts.onEnd();
    };

    try {
      global.speechSynthesis.speak(utter);
    } catch (e) {
      if (opts.onEnd) opts.onEnd();
    }
  }

  function speakSequence(items, onStep, onDone) {
    stopSpeaking();
    const myToken = sequenceToken;
    let idx = 0;

    function next() {
      if (myToken !== sequenceToken) return;
      if (idx >= items.length) {
        if (onStep) onStep(-1);
        if (onDone) onDone();
        return;
      }
      const item = items[idx];
      const currentIdx = idx;
      idx++;
      if (onStep) onStep(currentIdx);

      const text = typeof item === 'string' ? item : item.text;
      const variant = typeof item === 'string' ? 'A' : (item.voiceVariant || 'A');
      const delayMs = (typeof item === 'object' && item.pauseMs) ? item.pauseMs : 350;

      speak(text, {
        keepSequence: true,
        voiceVariant: variant,
        rate: item.rate,
        pitch: item.pitch,
        onEnd: function () {
          if (myToken !== sequenceToken) return;
          setTimeout(next, delayMs);
        }
      });
    }

    next();
  }

  App.Audio = {
    ensureAudioContext: ensureAudioContext,
    isMuted: isMuted,
    setMuted: setMuted,
    getSpeechRate: getSpeechRate,
    setSpeechRate: setSpeechRate,
    playClick: playClick,
    playSuccess: playSuccess,
    playTryAgain: playTryAgain,
    playFanfare: playFanfare,
    playBeatTick: playBeatTick,
    playTrack: playTrack,
    stopTrack: stopTrack,
    isTrackPlaying: isTrackPlaying,
    speak: speak,
    speakSequence: speakSequence,
    stopSpeaking: stopSpeaking
  };
})(window);
