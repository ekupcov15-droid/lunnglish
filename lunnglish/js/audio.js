/* ============================================================
   audio.js — фоновая музыка (не конфликтует с речью и кликами)
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'lunnglish_bgm';
  const DEFAULT_VOL = 0.28;   // обычная громкость
  const DUCK_VOL    = 0.06;   // приглушённая (во время речи)
  const FADE_MS     = 260;    // плавность

  let audio = null;
  let src = '';
  let enabled  = localStorage.getItem(STORAGE_KEY) !== 'off';
  let unlocked = false;
  let ducked   = false;
  let fadeTimer = null;
  let duckTimer = null;
  const listeners = [];

  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audio.addEventListener('error', () => console.warn('[BGM] не загрузился:', src));
    return audio;
  }

  function applyVolume(v) {
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(1, v));
  }

  function fadeTo(target, ms) {
    if (!audio) return;
    ms = ms || FADE_MS;
    clearInterval(fadeTimer);
    const start = audio.volume;
    const t0 = performance.now();
    const delta = target - start;
    if (Math.abs(delta) < 0.001) { applyVolume(target); return; }
    fadeTimer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      applyVolume(start + delta * k);
      if (k >= 1) clearInterval(fadeTimer);
    }, 16);
  }

  function startPlayback() {
    if (!audio) return;
    const p = audio.play();
    if (p && p.catch) p.catch(() => {}); // autoplay может быть заблокирован до жеста
  }

  function notify() {
    listeners.forEach(fn => { try { fn({ enabled, unlocked }); } catch (_) {} });
  }

  const Bgm = {
    /** Путь к треку. Вызвать один раз при старте. */
    init(url) {
      src = url;
      ensureAudio();
      return Bgm;
    },

    /** Вкл/выкл (сохраняется в localStorage) */
    setEnabled(on) {
      enabled = !!on;
      localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
      notify();
      if (enabled) {
        if (unlocked) {
          ensureAudio();
          startPlayback();
          fadeTo(ducked ? DUCK_VOL : DEFAULT_VOL);
        }
      } else {
        fadeTo(0, 150);
        setTimeout(() => { if (audio) audio.pause(); }, 170);
      }
    },

    toggle() { Bgm.setEnabled(!enabled); },

    /** Приглушить (на время речи) */
    duck() {
      ducked = true;
      clearTimeout(duckTimer);
      if (enabled && unlocked) fadeTo(DUCK_VOL);
    },

    /** Вернуть громкость */
    unduck() {
      ducked = false;
      clearTimeout(duckTimer);
      if (enabled && unlocked) fadeTo(DEFAULT_VOL);
    },

    /** Приглушить на ms миллисекунд (для коротких звуков, если надо) */
    duckFor(ms) {
      ducked = true;
      if (enabled && unlocked) fadeTo(DUCK_VOL);
      clearTimeout(duckTimer);
      duckTimer = setTimeout(() => {
        ducked = false;
        if (enabled && unlocked) fadeTo(DEFAULT_VOL);
      }, ms || 200);
    },

    /** Снять autoplay-блок по первому жесту */
    unlock() {
      if (unlocked) return;
      unlocked = true;
      notify();
      if (enabled) {
        ensureAudio();
        startPlayback();
        fadeTo(ducked ? DUCK_VOL : DEFAULT_VOL);
      }
    },

    isEnabled:  () => enabled,
    isUnlocked: () => unlocked,
    onStateChange(fn) { listeners.push(fn); }
  };

  window.BgmManager = Bgm;

  // Автоматическая разблокировка по первому жесту пользователя
  ['click', 'touchstart', 'keydown', 'pointerdown'].forEach(ev => {
    document.addEventListener(ev, () => Bgm.unlock(), {
      once: true, passive: true, capture: true
    });
  });

  // === Автоматический duck при речи (SpeechSynthesis) ===
  if (window.speechSynthesis) {
    const _speak  = speechSynthesis.speak.bind(speechSynthesis);
    const _cancel = speechSynthesis.cancel.bind(speechSynthesis);

    speechSynthesis.speak = function (utterance) {
      Bgm.duck();

      const finish = () => {
        // Ждём чуть-чуть, чтобы очередь успела обновиться
        setTimeout(() => {
          if (!speechSynthesis.speaking && !speechSynthesis.pending) Bgm.unduck();
        }, 80);
      };

      const prevEnd = utterance.onend;
      const prevErr = utterance.onerror;
      utterance.onend   = function (e) { try { prevEnd && prevEnd.call(utterance, e); } finally { finish(); } };
      utterance.onerror = function (e) { try { prevErr && prevErr.call(utterance, e); } finally { finish(); } };

      return _speak(utterance);
    };

    speechSynthesis.cancel = function () {
      _cancel();
      setTimeout(() => {
        if (!speechSynthesis.speaking && !speechSynthesis.pending) Bgm.unduck();
      }, 80);
    };
  }

  // Пауза, когда вкладка скрыта (экономия батареи, музыка не «жуёт» фон)
  document.addEventListener('visibilitychange', () => {
    if (!audio) return;
    if (document.hidden) {
      audio.pause();
    } else if (enabled && unlocked) {
      startPlayback();
      fadeTo(ducked ? DUCK_VOL : DEFAULT_VOL);
    }
  });
})();