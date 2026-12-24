/* ============================================================
   click-sound.js — короткий звук при клике по кнопкам
   ============================================================ */
(function () {
  'use strict';

  const SOUND_URL = 'audio/click.mp3'; // положи файл сюда (или замени на .wav/.ogg)
  const VOLUME    = 0.35;
  const POOL_SIZE = 4;   // пул, чтобы клики не обрывали друг друга

  let pool = [];
  let idx = 0;
  let useSynthFallback = false;

  function initPool() {
    if (pool.length) return;
    for (let i = 0; i < POOL_SIZE; i++) {
      const a = new Audio();
      a.src = SOUND_URL;
      a.preload = 'auto';
      a.volume = VOLUME;
      a.addEventListener('error', () => {
        // Файла нет — переключаемся на синтез Web Audio
        useSynthFallback = true;
        console.warn('[CLICK] ' + SOUND_URL + ' не загрузился — использую встроенный синтез');
      }, { once: true });
      pool.push(a);
    }
  }

  /* ---- Fallback: короткий «тик» через Web Audio API ---- */
  let audioCtx = null;
  function synthClick() {
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.045);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.09);
    } catch (_) {}
  }

  function play() {
    if (useSynthFallback) { synthClick(); return; }
    initPool();
    const a = pool[idx];
    idx = (idx + 1) % pool.length;
    try {
      a.currentTime = 0;
      const p = a.play();
      if (p && p.catch) p.catch(() => { useSynthFallback = true; synthClick(); });
    } catch (_) { synthClick(); }

    // Мягко приглушим музыку на 120 мс, чтобы клик был слышен
    if (window.BgmManager && window.BgmManager.duckFor) {
      window.BgmManager.duckFor(120);
    }
  }

  /* ---- Глобальный перехват кликов по интерактивным элементам ---- */
  document.addEventListener('click', function (e) {
    const el = e.target.closest(
      'button, .tab, .opt, .letter-card, .chip, .match__item, ' +
      '.word-tile, .test-answer, .test-topic-card, .test-grade-card, ' +
      '.lesson-list__item, .storage-chip, [role="button"]'
    );
    if (el && !el.disabled) play();
  }, true); // capture — сработает раньше остальных обработчиков

  window.ClickSound = { play };
})();