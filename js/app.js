// js/app.js — дашборд, вкладки, алфавит, словарь, окна классов
(function () {

  /* ========== ПАРАЛЛАКС + ПУЗЫРЬКИ ========== */
  const fogLayers = Array.from(document.querySelectorAll('.fog'));
  window.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    fogLayers.forEach(layer => {
      const depth = parseFloat(layer.dataset.depth) || 0.03;
      layer.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
    });
  }, { passive: true });

  const particlesBox = document.getElementById('particles');
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = 8 + Math.random() * 26;
    b.style.width = b.style.height = size + 'px';
    b.style.left = Math.random() * 100 + 'vw';
    b.style.bottom = '-10vh';
    b.style.animationDuration = (10 + Math.random() * 14) + 's';
    b.style.animationDelay = (-Math.random() * 20) + 's';
    particlesBox.appendChild(b);
  }

  /* ========== ПРОГРЕСС: XP / СЕРИЯ / МОНЕТЫ ========== */
  const LS = {
    xp: 'lunnglish.xp',
    streak: 'lunnglish.streak',
    coins: 'lunnglish.coins',
    lastVisit: 'lunnglish.lastVisit',
    collected: 'lunnglish.collected'
  };

  const state = {
    xp:     Number(localStorage.getItem(LS.xp)     || 0),
    streak: Number(localStorage.getItem(LS.streak) || 0),
    coins:  Number(localStorage.getItem(LS.coins)  || 0)
  };

  const xpEl     = document.getElementById('xp');
  const streakEl = document.getElementById('streak');
  const coinsEl  = document.getElementById('coins');

  function bumpStat(el) {
    const stat = el && el.closest ? el.closest('.stat') : null;
    if (!stat) return;
    stat.classList.remove('is-bump');
    void stat.offsetWidth;
    stat.classList.add('is-bump');
  }

  function renderStats(bumped = []) {
    if (xpEl)     xpEl.textContent     = state.xp;
    if (streakEl) streakEl.textContent = state.streak;
    if (coinsEl)  coinsEl.textContent  = state.coins;
    bumped.forEach(bumpStat);
  }

  function addXP(n = 1) {
    if (n <= 0) return;
    state.xp += n;
    localStorage.setItem(LS.xp, state.xp);
    renderStats([xpEl]);
  }

  function addCoins(n = 1) {
    if (n <= 0) return;
    state.coins += n;
    localStorage.setItem(LS.coins, state.coins);
    renderStats([coinsEl]);
  }

  function updateStreak() {
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const last = localStorage.getItem(LS.lastVisit);
    if (last === todayKey) return;
    const dayNum = (key) => {
      const [y, m, d] = key.split('-').map(Number);
      return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
    };
    if (last) state.streak = (dayNum(todayKey) - dayNum(last) === 1) ? state.streak + 1 : 1;
    else      state.streak = 1;
    localStorage.setItem(LS.streak, state.streak);
    localStorage.setItem(LS.lastVisit, todayKey);
  }

  const prevStreak = state.streak;
  updateStreak();
  renderStats(state.streak > prevStreak ? [streakEl] : []);

  /* ========== СЛОВАРЬ: КОЛЛЕКЦИЯ ДОП. СЛОВ ========== */
  const collected = new Set(JSON.parse(localStorage.getItem(LS.collected) || '[]'));
  function saveCollected() {
    localStorage.setItem(LS.collected, JSON.stringify(Array.from(collected)));
  }

  let toastTimer = null;
  function showToast(text, duration = 3200) {
    let toast = document.getElementById('lunnglishToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'lunnglishToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), duration);
  }

  function speakWord(text, rate = 0.85) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    window.speechSynthesis.speak(u);
  }

  function collectWord(id) {
    if (!id || collected.has(id)) return null;
    collected.add(id);
    saveCollected();
    addXP(1);
    return (window.STORAGE_DATA?.words || []).find(w => w.id === id) || null;
  }

  function autoCollectFromText(text) {
    if (!text || !window.STORAGE_DATA) return [];
    const lower = String(text).toLowerCase();
    const newEntries = [];
    const all = window.STORAGE_DATA.words || [];
    for (const entry of all) {
      if (collected.has(entry.id)) continue;
      const form = entry.word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(?<![a-z])${form}(?![a-z])`, 'i');
      if (re.test(lower)) {
        collected.add(entry.id);
        newEntries.push(entry);
      }
    }
    if (newEntries.length) {
      saveCollected();
      addXP(newEntries.length);
      const names = newEntries.slice(0, 3).map(w => `${w.word} (${w.ru})`).join(', ');
      const extra = newEntries.length > 3 ? ` и ещё ${newEntries.length - 3}` : '';
      showToast(`🎒 В словарь: ${names}${extra}`);
    }
    return newEntries;
  }

  window.Lunnglish = { addXP, addCoins, goHome: () => goHome(),
    collectWord, autoCollectFromText, speakWord, showToast };

  /* ========== ДАННЫЕ ДАШБОРДА ========== */
  const WORDS_OF_DAY = [
    { word: 'Sunshine',  ipa: '[ˈsʌnʃaɪn]',  ruRead: 'саншайн',  ru: 'солнечный свет', emoji: '☀️' },
    { word: 'Rainbow',   ipa: '[ˈreɪnbəʊ]',  ruRead: 'рейнбоу',  ru: 'радуга',         emoji: '🌈' },
    { word: 'Butterfly', ipa: '[ˈbʌtəflaɪ]', ruRead: 'батэфлай', ru: 'бабочка',        emoji: '🦋' },
    { word: 'Adventure', ipa: '[ədˈventʃə]', ruRead: 'эдвенчэ',  ru: 'приключение',    emoji: '🗺️' },
    { word: 'Friend',    ipa: '[frend]',     ruRead: 'френд',    ru: 'друг',           emoji: '🤝' },
    { word: 'Dream',     ipa: '[driːm]',     ruRead: 'дрим',     ru: 'мечта',          emoji: '💭' },
    { word: 'Smile',     ipa: '[smaɪl]',     ruRead: 'смайл',    ru: 'улыбка',         emoji: '😊' }
  ];
  const TIPS = [
    'Читай английские слова вслух — так они запоминаются быстрее!',
    'Учи по 5 новых слов каждый день — за месяц выучишь 150!',
    'Слушай английские песенки — это весело и полезно.',
    'Повторяй слова перед сном — мозг запоминает их, пока ты спишь!',
    'Рисуй картинки к словам — так они запоминаются лучше.',
    'Повторяй пройденное каждые 2–3 дня, и слова останутся в памяти надолго.',
    'Не бойся ошибаться! Ошибки — это шаги к успеху.',
    'Смотри знакомые мультики на английском — даже без перевода всё понятно.'
  ];
  const FACTS = [
    'В английском 26 букв, но 44 звука!',
    'Самая частая буква в английском — E.',
    'Слово «set» имеет больше 400 значений!',
    'В английском нет слова, точно означающего русское «сутки».',
    'Английский — третий по популярности язык в мире.',
    'В английском есть слова длиной в 45 букв!',
    'Буква Z в Британии называется «зед», а в США — «зи».',
    'Кошка по-английски говорит «мяу» — meow, а собака — woof.'
  ];

  /* ========== ВКЛАДКИ ========== */
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const stage = document.getElementById('stage');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;

      if (id === 'alphabet') {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        renderAlphabet();
      } else if (id === 'storage') {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        renderStorage();
      } else if (id === 'tests') {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        window.Tests.openGradeList();
      } else if (id === 'memos') {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        renderMemos();
      } else if (id === 'feedback') {
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        renderFeedback();
      } else {
        openClassModal(id);
      }
    });
  });

  /* ========== ДОСТУПНОСТЬ МОДАЛОК ========== */
  function activateModal(overlay) {
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    overlay.tabIndex = -1;
    const prevFocus = document.activeElement;
    let alive = true;
    const focusables = () => Array.from(
      overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(el => !el.disabled && el.getClientRects().length > 0);
    const onTrap = (e) => {
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0], last = list[list.length - 1], active = document.activeElement;
      if (e.shiftKey && (active === first || active === overlay)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (active === last || active === overlay)) { e.preventDefault(); first.focus(); }
    };
    overlay.addEventListener('keydown', onTrap);
    requestAnimationFrame(() => {
      if (!alive) return;
      overlay.classList.add('is-open');
      const list = focusables();
      (list[0] || overlay).focus?.();
    });
    return function release() {
      alive = false;
      overlay.removeEventListener('keydown', onTrap);
      if (prevFocus && typeof prevFocus.focus === 'function' && document.contains(prevFocus)) prevFocus.focus();
    };
  }

  function attachActivation(el, fn) {
    if (!el) return;
    el.addEventListener('click', fn);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.code === 'Space') { e.preventDefault(); fn(); }
    });
  }

  /* ========== ГЛАВНЫЙ ЭКРАН ========== */
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function renderDashboard() {
    const word = pick(WORDS_OF_DAY);
    const tip  = pick(TIPS);
    const fact = pick(FACTS);

    stage.innerHTML = `
      <section class="dashboard">
        <div class="dashboard__hero">
          <h1>Привет! Я кот <span>Луни</span> 👋</h1>
          <p>Выбирай класс сверху или начни с алфавита!</p>
        </div>
        <div class="dashboard__widgets">
          <article class="widget">
            <div class="widget__emoji">${word.emoji}</div>
            <h3 class="widget__title">🌟 Слово дня</h3>
            <div class="widget__word">${word.word}</div>
            <div class="widget__ipa">${word.ipa}</div>
            <div class="widget__ruread">${word.ruRead}</div>
            <div class="widget__translation">${word.ru}</div>
          </article>
          <article class="widget">
            <div class="widget__emoji">💡</div>
            <h3 class="widget__title">Совет дня</h3>
            <p class="widget__text">${tip}</p>
          </article>
          <article class="widget">
            <div class="widget__emoji">🎉</div>
            <h3 class="widget__title">Интересный факт</h3>
            <p class="widget__text">${fact}</p>
          </article>
        </div>
        <div class="dashboard__banner">
          <div class="dashboard__banner-text">
            <h2>Готов начать путешествие в мир английского? 🚀</h2>
            <p>Начни с алфавита или сразу переходи к урокам.</p>
          </div>
          <div class="dashboard__banner-actions">
            <button class="btn-primary" data-go="alphabet" type="button">🔤 Алфавит</button>
            <button class="btn-primary" data-go="grade1" type="button">🐣 1 класс</button>
          </div>
        </div>
      </section>`;

    stage.querySelectorAll('[data-go]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.go;
        if (target === 'alphabet') {
          const tab = document.querySelector('.tab[data-tab="alphabet"]');
          tabs.forEach(t => t.classList.remove('is-active'));
          tab.classList.add('is-active');
          renderAlphabet();
        } else {
          openClassModal(target);
        }
      });
    });
  }

  function goHome() {
    tabs.forEach(t => t.classList.remove('is-active'));
    renderDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========== ОКНО КЛАССА ========== */
  const CLASS_INFO = {
    grade1: { emoji: '🐣', title: '1 класс', sub: 'Фразы и первые слова' },
    grade2: { emoji: '🐰', title: '2 класс', sub: 'Present Simple и крутые глаголы' },
    grade3: { emoji: '🦊', title: '3 класс', sub: 'Present Simple vs Present Continuous' },
    grade4: { emoji: '🦉', title: '4 класс', sub: 'Четыре времени' }
  };

  function openClassModal(id) {
    if (window.Lesson && window.LESSONS && window.LESSONS[id]) {
      tabs.forEach(t => t.classList.remove('is-active'));
      const tab = document.querySelector(`.tab[data-tab="${id}"]`);
      if (tab) tab.classList.add('is-active');
      
      // Вызываем СПИСОК, а не урок
      window.Lesson.openList(id); 
      return;
    }
    const info = CLASS_INFO[id];
    if (!info) return;
    tabs.forEach(t => t.classList.remove('is-active'));
    const tab = document.querySelector(`.tab[data-tab="${id}"]`);
    if (tab) tab.classList.add('is-active');

    const overlay = document.createElement('div');
    overlay.className = 'lesson-overlay';
    overlay.innerHTML = `
      <div class="lesson-modal" role="dialog" aria-modal="true">
        <header class="lesson-modal__header">
          <div class="lesson-modal__title">
            <span class="lesson-modal__emoji">${info.emoji}</span>
            <div><h2>${info.title}</h2><p>${info.sub}</p></div>
          </div>
          <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
        </header>
        <div class="lesson-modal__body">
          <p class="lesson-modal__placeholder">🚧 Скоро здесь появится интерактивный урок!</p>
        </div>
        <footer class="lesson-modal__footer">
          <button class="btn-menu" type="button">🏠 На главную</button>
        </footer>
      </div>`;
    const release = activateModal(overlay);
    let closed = false;
    const close = () => {
      if (closed) return; closed = true;
      overlay.classList.remove('is-open');
      release();
      document.removeEventListener('keydown', onKey);
      setTimeout(() => {
        overlay.remove(); document.body.style.overflow = '';
        if (tab) tab.classList.remove('is-active');
        goHome();
      }, 400);
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    overlay.querySelector('.lesson-modal__close').addEventListener('click', close);
    overlay.querySelector('.btn-menu').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', onKey);
  }

  /* ========== АЛФАВИТ ========== */
  const awardedLetters = new Set();
  const awardedWords   = new Set();

  function renderAlphabet() {
    const data = window.ALPHABET_DATA || [];
    stage.innerHTML = `
      <section class="alphabet">
        <button class="alphabet__back" type="button">← На главную</button>
        <h2 class="alphabet__title">🔤 Алфавит</h2>
        <p class="alphabet__sub">Нажми на любую букву — узнаешь, как она звучит и что с ней связано</p>
        <div class="alphabet__grid" id="alphabetGrid"></div>
      </section>`;
    stage.querySelector('.alphabet__back').addEventListener('click', goHome);
    const grid = document.getElementById('alphabetGrid');
    data.forEach((item, i) => {
      const card = document.createElement('button');
      card.className = `letter-card letter-card--theme-${i % 6}`;
      card.style.animationDelay = (i * 0.02) + 's';
      card.setAttribute('aria-label', `Буква ${item.letter}`);
      card.innerHTML = `
        <span class="letter-card__big">${item.letter}</span>
        <span class="letter-card__small">${item.letter.toLowerCase()}</span>`;
      card.addEventListener('click', () => openLetterModal(item, card));
      grid.appendChild(card);
    });
  }

  function openLetterModal(data, cardEl) {
    const rect = cardEl.getBoundingClientRect();
    const vpCx = window.innerWidth / 2, vpCy = window.innerHeight / 2;
    const fromX = rect.left + rect.width / 2 - vpCx;
    const fromY = rect.top + rect.height / 2 - vpCy;
    const modalWidth = Math.min(window.innerWidth * 0.92, 900);
    const fromScale = Math.min(rect.width / modalWidth, 0.35);

    const overlay = document.createElement('div');
    overlay.className = 'letter-overlay';
    overlay.innerHTML = `
      <div class="letter-modal" role="dialog" aria-modal="true" aria-labelledby="letterModalTitle"
           style="--from-x:${fromX}px; --from-y:${fromY}px; --from-scale:${fromScale};">
        <button class="letter-modal__close" type="button" aria-label="Закрыть">×</button>
        <div class="letter-modal__hero">
          <div class="letter-modal__big-letter" role="button" tabindex="0"
               aria-label="Произнести букву ${data.letter}">${data.letter}</div>
          <div class="letter-modal__letter-info">
            <div class="letter-modal__ru" id="letterModalTitle">${data.ruName}</div>
            <div class="letter-modal__ipa">${data.ipa}</div>
          </div>
        </div>
        <div class="letter-modal__examples">
          ${data.examples.map((ex) => `
            <div class="word-card" role="button" tabindex="0" aria-label="Произнести слово ${ex.word}">
              <div class="word-card__emoji" aria-hidden="true">${ex.emoji}</div>
              <div class="word-card__word">${ex.word}</div>
              <div class="word-card__ipa">${ex.ipa}</div>
              <div class="word-card__ruread">${ex.ruRead}</div>
              <div class="word-card__ru">${ex.ru}</div>
            </div>`).join('')}
        </div>
        <div class="letter-modal__actions">
          <button class="btn-listen" type="button">🔊 Послушать</button>
          <button class="btn-menu" type="button">🏠 На главную</button>
        </div>
      </div>`;
    const release = activateModal(overlay);
    let closed = false;

    if (!awardedLetters.has(data.letter)) {
      awardedLetters.add(data.letter);
      addXP(2); addCoins(1);
    }

    const close = (goMain = false) => {
      if (closed) return; closed = true;
      overlay.classList.remove('is-open');
      release();
      document.removeEventListener('keydown', onKey);
      setTimeout(() => {
        overlay.remove(); document.body.style.overflow = '';
        if (goMain) goHome();
      }, 500);
    };
    const onKey = (e) => { if (e.key === 'Escape') close(false); };

    overlay.querySelector('.letter-modal__close').addEventListener('click', () => close(false));
    overlay.querySelector('.btn-menu').addEventListener('click', () => close(true));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
    document.addEventListener('keydown', onKey);

    overlay.querySelector('.btn-listen').addEventListener('click', () => speakWord(data.letter));
    attachActivation(overlay.querySelector('.letter-modal__big-letter'), () => speakWord(data.letter));

    overlay.querySelectorAll('.word-card').forEach((el, idx) => {
      attachActivation(el, () => {
        speakWord(data.examples[idx].word);
        const key = `${data.letter}:${idx}`;
        if (!awardedWords.has(key)) { awardedWords.add(key); addXP(1); }
      });
    });
  }

  /* ========== СЛОВАРЬ (ХРАНИЛИЩЕ) ========== */
  function renderStorage() {
    const data = window.STORAGE_DATA || { categories: {}, words: [] };
    const words = data.words || [];
    const cats  = data.categories || {};
    const total = words.length;
    const owned = words.filter(w => collected.has(w.id)).length;

    stage.innerHTML = `
      <section class="storage">
        <button class="alphabet__back" type="button" id="storageBack">← На главную</button>
        <div class="storage__hero">
          <div class="storage__hero-emoji">🎒</div>
          <h2 class="storage__title">Мой словарь</h2>
          <p class="storage__sub">Сокровищница слов, которые Луни помог тебе выучить</p>
          <div class="storage__progress">
            <div class="storage__progress-track">
              <div class="storage__progress-fill" style="width:${total ? (owned/total*100) : 0}%"></div>
            </div>
            <div class="storage__progress-text">Открыто <b>${owned}</b> из <b>${total}</b></div>
          </div>
        </div>
        <div class="storage__filter" id="storageFilter"></div>
        <div class="storage__sections" id="storageSections"></div>
      </section>`;

    document.getElementById('storageBack').addEventListener('click', goHome);

    const filterBox = document.getElementById('storageFilter');
    filterBox.innerHTML = [0, 1, 2, 3, 4].map(g => {
      const label = g === 0 ? 'Все' : `${g} класс`;
      return `<button class="storage-chip ${g === 0 ? 'is-active' : ''}" data-grade="${g}" type="button">${label}</button>`;
    }).join('');

    let currentGrade = 0;
    const sections = document.getElementById('storageSections');

    function renderSections() {
      sections.innerHTML = '';
      const byCat = {};
      words.forEach(w => {
        if (currentGrade > 0 && w.grade !== currentGrade) return;
        (byCat[w.category] = byCat[w.category] || []).push(w);
      });
      const catKeys = Object.keys(byCat);
      if (!catKeys.length) {
        sections.innerHTML = '<div class="storage__empty">Здесь пока пусто. Загляни в уроки!</div>';
        return;
      }

      catKeys.forEach(catKey => {
        const cat = cats[catKey] || { name: catKey, emoji: '📚', from: '#4fc3f7', to: '#0277bd' };
        const list = byCat[catKey];
        const ownedInCat = list.filter(w => collected.has(w.id)).length;

        const catEl = document.createElement('div');
        catEl.className = 'storage__section';
        catEl.innerHTML = `
          <div class="storage__section-head">
            <span class="storage__section-emoji" style="background:linear-gradient(160deg,${cat.from},${cat.to})">${cat.emoji}</span>
            <span class="storage__section-title">${cat.name}</span>
            <span class="storage__section-count">${ownedInCat}/${list.length}</span>
          </div>
          <div class="storage__grid"></div>`;
        const grid = catEl.querySelector('.storage__grid');

        list.forEach(w => {
          const isOwned = collected.has(w.id);
          const tile = document.createElement('div');
          tile.className = `word-tile ${isOwned ? 'is-owned' : 'is-locked'}`;
          tile.style.setProperty('--tile-from', cat.from);
          tile.style.setProperty('--tile-to', cat.to);
          tile.innerHTML = isOwned
            ? `<div class="word-tile__emoji" aria-hidden="true">${w.emoji}</div>
               <div class="word-tile__word">${w.word}</div>
               <div class="word-tile__ipa">${w.ipa}</div>
               <div class="word-tile__ruread">${w.ruRead}</div>
               <div class="word-tile__ru">${w.ru}</div>
               <button class="word-tile__sound" type="button" aria-label="Произнести ${w.word}">🔊</button>`
            : `<div class="word-tile__emoji" aria-hidden="true">❓</div>
               <div class="word-tile__word">???</div>
               <div class="word-tile__hint">Скоро в уроке</div>`;

          if (isOwned) {
            tile.setAttribute('role', 'button');
            tile.setAttribute('tabindex', '0');
            tile.setAttribute('aria-label', `Произнести ${w.word} (${w.ru})`);
            const go = () => speakWord(w.word);
            tile.addEventListener('click', go);
            tile.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
            });
            const snd = tile.querySelector('.word-tile__sound');
            if (snd) snd.addEventListener('click', (e) => { e.stopPropagation(); speakWord(w.word); });
          }
          grid.appendChild(tile);
        });
        sections.appendChild(catEl);
      });
    }

    filterBox.querySelectorAll('.storage-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        filterBox.querySelectorAll('.storage-chip').forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        currentGrade = Number(chip.dataset.grade);
        renderSections();
      });
    });

    renderSections();
  }
/* ========== ПАМЯТКИ ========== */
function collectMemosByGrade() {
  const grades = ['grade1', 'grade2', 'grade3', 'grade4'];
  const LESSONS = window.LESSONS || {};
  const EXPLAINS = window.EXPLAINS || {};
  const byGrade = {};

  grades.forEach(gid => {
    const grade = LESSONS[gid];
    if (!grade || !grade.lessons) return;

    const keys = [];
    const seen = new Set();
    const addKey = (k) => {
      if (k && EXPLAINS[k] && !seen.has(k)) {
        seen.add(k);
        keys.push(k);
      }
    };

    grade.lessons.forEach(lesson => {
      if (Array.isArray(lesson.explain)) lesson.explain.forEach(addKey);
      if (Array.isArray(lesson.scenes)) {
        lesson.scenes.forEach(scene => { if (scene.memo) addKey(scene.memo); });
      }
    });

    byGrade[gid] = {
      title: grade.title,
      emoji: grade.emoji,
      memos: keys.map(k => ({ key: k, ...EXPLAINS[k] }))
    };
  });

  // Памятки, которые есть в EXPLAINS, но не привязаны ни к одному классу
  const used = new Set();
  grades.forEach(g => (byGrade[g]?.memos || []).forEach(m => used.add(m.key)));
  const orphaned = Object.keys(EXPLAINS).filter(k => !used.has(k));
  if (orphaned.length) {
    byGrade.other = {
      title: 'Общие',
      emoji: '📖',
      memos: orphaned.map(k => ({ key: k, ...EXPLAINS[k] }))
    };
  }

  return byGrade;
}

function renderMemos() {
  const byGrade = collectMemosByGrade();
  const grades = ['grade1', 'grade2', 'grade3', 'grade4'];
  const hasOther = !!byGrade.other;

  stage.innerHTML = `
    <section class="memos">
      <button class="alphabet__back" type="button">← На главную</button>
      <div class="memos__hero">
        <div class="memos__hero-emoji">📚</div>
        <h2 class="memos__title">Памятки</h2>
        <p class="memos__sub">Все правила и подсказки — разделённо по классам</p>
      </div>
      <div class="memos__filter" id="memosFilter"></div>
      <div class="memos__sections" id="memosSections"></div>
    </section>`;

  stage.querySelector('.alphabet__back').addEventListener('click', goHome);

  const filterBox = document.getElementById('memosFilter');
  const chips = [
    { id: 'all', label: 'Все' },
    ...grades.map(g => ({ id: g, label: (byGrade[g]?.title || g).replace(' класс', '') + ' класс' })),
    ...(hasOther ? [{ id: 'other', label: 'Общие' }] : [])
  ];
  filterBox.innerHTML = chips.map(c =>
    `<button class="storage-chip ${c.id === 'all' ? 'is-active' : ''}" data-grade="${c.id}" type="button">${c.label}</button>`
  ).join('');

  const sections = document.getElementById('memosSections');
  let currentGrade = 'all';

  function renderSections() {
    sections.innerHTML = '';
    const showGrades = currentGrade === 'all'
      ? [...grades, ...(hasOther ? ['other'] : [])]
      : [currentGrade];

    let total = 0;

    showGrades.forEach(gid => {
      const grade = byGrade[gid];
      if (!grade || !grade.memos.length) return;
      total += grade.memos.length;

      const sec = document.createElement('div');
      sec.className = 'memos__section';
      sec.innerHTML = `
        <div class="memos__section-head">
          <span class="memos__section-emoji">${grade.emoji}</span>
          <span class="memos__section-title">${grade.title}</span>
          <span class="memos__section-count">${grade.memos.length}</span>
        </div>
        <div class="memos__grid"></div>`;
      const grid = sec.querySelector('.memos__grid');

      grade.memos.forEach(m => {
        const card = document.createElement('article');
        card.className = 'explain-card memos__card';
        card.innerHTML = `<h3>${m.title}</h3>${m.body}`;
        grid.appendChild(card);
      });

      sections.appendChild(sec);
    });

    if (!total) {
      sections.innerHTML = '<div class="memos__empty">Для выбранного класса памяток пока нет.</div>';
    }
  }

  filterBox.querySelectorAll('.storage-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      filterBox.querySelectorAll('.storage-chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      currentGrade = chip.dataset.grade;
      renderSections();
    });
  });

  renderSections();
}
/* ========== ОТЗЫВ / ОБРАТНАЯ СВЯЗЬ ========== */
const FEEDBACK_EMAIL = 'ekupcov15@gmail.com';

function renderFeedback() {
  const subject = encodeURIComponent('Отзыв о Lunnglish');
  const body    = encodeURIComponent(
    'Привет!\n\n' +
    'Хочу оставить отзыв о Lunnglish:\n\n' +
    '— Что понравилось: \n' +
    '— Что можно улучшить: \n' +
    '— Пожелания: \n\n' +
    'Спасибо! 🐱'
  );
  const mailto = `mailto:${FEEDBACK_EMAIL}?subject=${subject}&body=${body}`;

  stage.innerHTML = `
    <section class="feedback">
      <button class="alphabet__back" type="button">← На главную</button>
      <div class="feedback__card">
        <div class="feedback__emoji">✉️</div>
        <h2 class="feedback__title">Отзыв и обратная связь</h2>
        <p class="feedback__sub">
          Нашёл баг, есть идея или просто хочешь сказать спасибо?
          Напиши мне на почту — я читаю каждое письмо 💙
        </p>

        <div class="feedback__email-box">
          <span class="feedback__email-label">Моя почта</span>
          <a class="feedback__email" href="${mailto}" id="feedbackEmail">${FEEDBACK_EMAIL}</a>
        </div>

        <div class="feedback__actions">
          <a class="btn-listen feedback__btn" href="${mailto}">📨 Написать письмо</a>
          <button class="btn-menu feedback__btn" type="button" id="feedbackCopy">📋 Скопировать адрес</button>
        </div>

        <p class="feedback__hint">
          Кнопка «Написать письмо» откроет твой почтовый клиент
          (Gmail, Яндекс.Почта, Outlook и т.д.) с уже заполненной темой.
        </p>
      </div>
    </section>`;

  stage.querySelector('.alphabet__back').addEventListener('click', goHome);

  const copyBtn = document.getElementById('feedbackCopy');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(FEEDBACK_EMAIL);
      copyBtn.textContent = '✅ Скопировано!';
      showToast(`📋 Адрес ${FEEDBACK_EMAIL} скопирован`);
      setTimeout(() => { copyBtn.textContent = '📋 Скопировать адрес'; }, 1800);
    } catch (_) {
      // Fallback для старых браузеров / file://
      const ta = document.createElement('textarea');
      ta.value = FEEDBACK_EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('📋 Адрес скопирован'); }
      catch (e) { window.prompt('Скопируй адрес вручную:', FEEDBACK_EMAIL); }
      ta.remove();
    }
  });
}
  /* ========== СТАРТ ========== */
  renderDashboard();
})();