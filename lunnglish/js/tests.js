// js/tests.js — тесты в формате «экзамен для учителя» + генерация итоговых
(function () {
  'use strict';

  const LS_HISTORY = 'lunnglish.testHistory';
  const LS_NAME = 'lunnglish.studentName';

  const state = {
    gradeId: null, testId: null, current: 0,
    answers: [], overlay: null, startedAt: 0,
    studentName: ''
  };

  /* ================= УТИЛИТЫ: ПЕРЕМЕШИВАНИЕ И ГЕНЕРАЦИЯ ================= */
  function shuffleArray(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function shuffleQuestion(q) {
    const indices = q.options.map((_, i) => i);
    shuffleArray(indices);
    const newOptions = indices.map(i => q.options[i]);
    const newAnswer = indices.indexOf(q.answer);
    return { ...q, options: newOptions, answer: newAnswer };
  }

  function generateFinalTest(gradeId) {
    const grade = window.TESTS_DATA[gradeId];
    if (!grade || !grade.finalTest) return null;
    const cfg = grade.finalTest;

    const pool = [];
    grade.tests.forEach(test => {
      test.questions.forEach(q => {
        pool.push({ ...q, topic: test.title, topicIcon: pickTopicIcon(test.id) });
      });
    });

    shuffleArray(pool);

    const count = Math.min(cfg.count, pool.length);
    const picked = pool.slice(0, count);
    const questions = picked.map(shuffleQuestion);

    return {
      id: '__final__',
      title: '🎓 ' + cfg.title,
      desc: cfg.desc,
      questions,
      isGenerated: true,
      poolSize: pool.length
    };
  }

  function pickTopicIcon(id) {
    const map = {
      articles: '🅰️', greetings: '👋', numbers_colors: '🌈',
      animals: '🐾', present_simple: '☀️', coolverbs: '🦸',
      there_is: '📦', weather: '🌦️', simple_vs_continuous: '🔄',
      past_simple: '🕰️', some_any: '🍎', comparatives: '📈',
      present_perfect: '✅', much_many: '🔢', tenses_mix: '⏳'
    };
    return map[id] || '📖';
  }

  /* ================= ОТКРЫТИЕ: ВЫБОР КЛАССА ================= */
  function openGradeList() {
    const data = window.TESTS_DATA;
    if (!data) return;

    const ov = document.createElement('div');
    ov.className = 'lesson-overlay';
    ov.innerHTML = `
      <div class="lesson-modal test-hub" role="dialog" aria-modal="true">
        <header class="lesson-modal__header">
          <div class="lesson-modal__title">
            <span class="lesson-modal__emoji">📝</span>
            <div>
              <h2>Тесты и проверка знаний</h2>
              <p>Выбери класс, тему и проверь ученика</p>
            </div>
          </div>
          <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
        </header>
        <div class="lesson-modal__body">
          <div class="test-teacher-bar">
            <div class="test-teacher-bar__info">
              <span>👩‍🏫 Для учителя: результаты сохраняются в истории этого браузера</span>
            </div>
            <button class="test-teacher-bar__btn" id="showHistory" type="button">📊 История</button>
          </div>
          <div class="test-grades">
            ${Object.keys(data).map(id => {
              const g = data[id];
              const total = g.tests.reduce((s, t) => s + t.questions.length, 0);
              return `
                <button class="test-grade-card" data-grade="${id}">
                  <div class="test-grade-card__emoji">${g.emoji}</div>
                  <div class="test-grade-card__body">
                    <div class="test-grade-card__title">${g.title}</div>
                    <div class="test-grade-card__sub">${g.subtitle}</div>
                    <div class="test-grade-card__meta">${g.tests.length} тем · ${total} вопросов · итоговый тест</div>
                  </div>
                  <div class="test-grade-card__arrow">→</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => ov.classList.add('is-open'));

    const close = () => {
      ov.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => {
        ov.remove();
        document.body.style.overflow = '';
        document.querySelectorAll('.tab.is-active').forEach(t => t.classList.remove('is-active'));
      }, 300);
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };

    ov.querySelector('.lesson-modal__close').addEventListener('click', close);
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);

    ov.querySelectorAll('.test-grade-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const gradeId = btn.dataset.grade;
        ov.remove();
        openTestList(gradeId);
      });
    });

    ov.querySelector('#showHistory').addEventListener('click', () => {
      ov.remove();
      openHistory();
    });
  }

  /* ================= СПИСОК ТЕСТОВ КЛАССА ================= */
  function openTestList(gradeId) {
    const grade = window.TESTS_DATA[gradeId];
    if (!grade) return;

    const finalCfg = grade.finalTest;
    const poolSize = grade.tests.reduce((s, t) => s + t.questions.length, 0);

    const ov = document.createElement('div');
    ov.className = 'lesson-overlay';
    ov.innerHTML = `
      <div class="lesson-modal test-hub" role="dialog" aria-modal="true">
        <header class="lesson-modal__header">
          <div class="lesson-modal__title">
            <button class="lesson-back-btn" type="button" aria-label="Назад">←</button>
            <span class="lesson-modal__emoji">${grade.emoji}</span>
            <div>
              <h2>${grade.title}</h2>
              <p>${grade.subtitle}</p>
            </div>
          </div>
          <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
        </header>
        <div class="lesson-modal__body">
          <div class="test-list">
            ${grade.tests.map(t => `
              <button class="test-topic-card" data-test="${t.id}">
                <div class="test-topic-card__icon">${pickTopicIcon(t.id)}</div>
                <div class="test-topic-card__body">
                  <div class="test-topic-card__title">${t.title}</div>
                  <div class="test-topic-card__desc">${t.desc}</div>
                </div>
                <div class="test-topic-card__badge">${t.questions.length} вопросов</div>
              </button>
            `).join('')}

            ${finalCfg ? `
              <button class="test-topic-card is-final" data-test="__final__">
                <div class="test-topic-card__icon">🎓</div>
                <div class="test-topic-card__body">
                  <div class="test-topic-card__title">${finalCfg.title}</div>
                  <div class="test-topic-card__desc">${finalCfg.desc}</div>
                </div>
                <div class="test-topic-card__badge test-topic-card__badge--random">
                  🔀 ${Math.min(finalCfg.count, poolSize)} из ${poolSize}
                </div>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => ov.classList.add('is-open'));

    const close = () => {
      ov.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => {
        ov.remove();
        document.body.style.overflow = '';
        document.querySelectorAll('.tab.is-active').forEach(t => t.classList.remove('is-active'));
      }, 300);
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };

    ov.querySelector('.lesson-modal__close').addEventListener('click', close);
    ov.querySelector('.lesson-back-btn').addEventListener('click', () => { ov.remove(); openGradeList(); });
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);

    ov.querySelectorAll('.test-topic-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const testId = btn.dataset.test;
        ov.remove();
        askStudentName().then(name => {
          startTest(gradeId, testId, name);
        });
      });
    });
  }

  /* ================= ВВОД ИМЕНИ УЧЕНИКА ================= */
  function askStudentName() {
    return new Promise((resolve) => {
      const saved = localStorage.getItem(LS_NAME) || '';
      const ov = document.createElement('div');
      ov.className = 'lesson-overlay';
      ov.innerHTML = `
        <div class="lesson-modal name-modal" role="dialog" aria-modal="true">
          <div class="name-modal__hero">
            <div class="name-modal__emoji">🎓</div>
            <h2>Кто проходит тест?</h2>
            <p>Введи имя ученика — оно попадёт в отчёт для учителя</p>
          </div>
          <input class="name-modal__input" id="studentNameInput" type="text"
                 placeholder="Имя ученика" value="${saved}" maxlength="40" autocomplete="off">
          <div class="name-modal__actions">
            <button class="btn-menu name-modal__skip" type="button">Пропустить</button>
            <button class="btn-listen name-modal__go" type="button">Начать тест →</button>
          </div>
        </div>
      `;
      document.body.appendChild(ov);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        ov.classList.add('is-open');
        setTimeout(() => ov.querySelector('#studentNameInput').focus(), 300);
      });

      const input = ov.querySelector('#studentNameInput');
      const finish = (name) => {
        if (name) localStorage.setItem(LS_NAME, name);
        ov.classList.remove('is-open');
        setTimeout(() => {
          ov.remove();
          document.body.style.overflow = '';
          resolve(name);
        }, 250);
      };
      ov.querySelector('.name-modal__skip').addEventListener('click', () => finish(''));
      ov.querySelector('.name-modal__go').addEventListener('click', () => finish(input.value.trim()));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') finish(input.value.trim());
      });
    });
  }

  /* ================= ЗАПУСК ТЕСТА ================= */
  function startTest(gradeId, testId, studentName) {
    const grade = window.TESTS_DATA[gradeId];
    let test;

    if (testId === '__final__') {
      test = generateFinalTest(gradeId);
    } else {
      test = grade.tests.find(t => t.id === testId);
    }
    if (!test) return;

    state.gradeId = gradeId;
    state.testId = testId;
    state.current = 0;
    state.answers = new Array(test.questions.length).fill(null);
    state.studentName = studentName || '';
    state.startedAt = Date.now();

    const ov = document.createElement('div');
    ov.className = 'lesson-overlay';
    ov.innerHTML = `
      <div class="lesson-modal test-modal" role="dialog" aria-modal="true">
        <header class="lesson-modal__header test-header">
          <div class="lesson-modal__title">
            <button class="lesson-back-btn" type="button" aria-label="Назад">←</button>
            <div>
              <h2>${test.title.replace('🎓 ', '')}${test.isGenerated ? ' 🔀' : ''}</h2>
              <p>${grade.title} · ${test.isGenerated ? `Случайные ${test.questions.length} из ${test.poolSize} · каждый раз новый тест` : test.desc}</p>
            </div>
          </div>
          <div class="test-header__right">
            ${state.studentName ? `<div class="test-student-chip">👤 ${state.studentName}</div>` : ''}
            <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
          </div>
        </header>
        <div class="test-progress" id="testProgress"></div>
        <div class="lesson-modal__body" id="testBody"></div>
        <footer class="lesson-modal__footer test-footer" id="testFoot"></footer>
      </div>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => ov.classList.add('is-open'));
    state.overlay = ov;

    const close = () => {
      ov.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => {
        ov.remove();
        document.body.style.overflow = '';
        document.querySelectorAll('.tab.is-active').forEach(t => t.classList.remove('is-active'));
      }, 300);
    };
    const back = () => { ov.remove(); openTestList(gradeId); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };

    ov.querySelector('.lesson-modal__close').addEventListener('click', close);
    ov.querySelector('.lesson-back-btn').addEventListener('click', back);
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);

    renderQuestion();
  }

  /* ================= РЕНДЕР ВОПРОСА ================= */
  function renderQuestion() {
    const grade = window.TESTS_DATA[state.gradeId];
    let test;
    if (state.testId === '__final__') {
      // Восстановим уже сгенерированный тест — хранить его в state, чтобы не перегенерировать
      if (!state.finalTestCache || state.finalTestCache.id !== '__final__') {
        state.finalTestCache = generateFinalTest(state.gradeId);
      }
      test = state.finalTestCache;
    } else {
      test = grade.tests.find(t => t.id === state.testId);
    }

    const q = test.questions[state.current];
    const total = test.questions.length;
    const isLast = state.current === total - 1;
    const selected = state.answers[state.current];

    const body = state.overlay.querySelector('#testBody');
    const foot = state.overlay.querySelector('#testFoot');
    const prog = state.overlay.querySelector('#testProgress');

    prog.innerHTML = test.questions.map((_, i) => {
      let cls = 'test-dot';
      if (i === state.current) cls += ' is-current';
      else if (state.answers[i] !== null) cls += ' is-done';
      return `<button class="test-dot ${cls}" data-jump="${i}" type="button" aria-label="Вопрос ${i + 1}">${i + 1}</button>`;
    }).join('');

    prog.querySelectorAll('.test-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.jump, 10);
        if (idx === state.current) return;
        state.current = idx;
        renderQuestion();
      });
    });

    const letters = ['A', 'B', 'C', 'D', 'E'];
    body.innerHTML = `
      <div class="test-q">
        <div class="test-q__head">
          <div class="test-q__num">Вопрос ${state.current + 1} из ${total}</div>
          <div class="test-q__skip-hint">Можно вернуться и изменить ответ</div>
        </div>
        <div class="test-q__text">${q.q}</div>
        <div class="test-options">
          ${q.options.map((o, i) => `
            <button class="test-answer ${selected === i ? 'is-selected' : ''}" data-idx="${i}" type="button">
              <span class="test-answer__letter">${letters[i]}</span>
              <span class="test-answer__text">${o}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    body.querySelectorAll('.test-answer').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        state.answers[state.current] = idx;
        body.querySelectorAll('.test-answer').forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        updateNav();
      });
    });

    foot.innerHTML = '';
    if (state.current > 0) {
      const prev = document.createElement('button');
      prev.className = 'test-nav-btn test-nav-btn--prev';
      prev.type = 'button';
      prev.innerHTML = '← Назад';
      prev.addEventListener('click', () => { state.current--; renderQuestion(); });
      foot.appendChild(prev);
    } else {
      const spacer = document.createElement('div');
      spacer.className = 'test-nav-spacer';
      foot.appendChild(spacer);
    }
    const next = document.createElement('button');
    next.className = 'test-nav-btn test-nav-btn--next';
    next.type = 'button';
    next.innerHTML = isLast ? 'Завершить тест 🏁' : 'Дальше →';
    next.disabled = state.answers[state.current] === null;
    next.addEventListener('click', () => {
      if (state.answers[state.current] === null) return;
      if (isLast) {
        if (state.answers.some(a => a === null)) {
          alert('Ответь на все вопросы, чтобы завершить тест.');
          return;
        }
        showResult(test);
      } else {
        state.current++;
        renderQuestion();
      }
    });
    foot.appendChild(next);

    function updateNav() {
      next.disabled = state.answers[state.current] === null;
    }
  }

  /* ================= РЕЗУЛЬТАТ ================= */
  function showResult(test) {
    if (!test) {
      test = state.testId === '__final__' ? state.finalTestCache :
             window.TESTS_DATA[state.gradeId].tests.find(t => t.id === state.testId);
    }
    const grade = window.TESTS_DATA[state.gradeId];
    const total = test.questions.length;
    let correct = 0;
    const mistakes = [];

    test.questions.forEach((q, i) => {
      if (state.answers[i] === q.answer) correct++;
      else mistakes.push({ q, chosen: state.answers[i], idx: i });
    });

    const ratio = correct / total;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0;
    const percent = Math.round(ratio * 100);
    const seconds = Math.round((Date.now() - state.startedAt) / 1000);
    const timeStr = seconds < 60 ? `${seconds} сек` : `${Math.floor(seconds / 60)} мин ${seconds % 60} сек`;
    const dateStr = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const gradeLabel = (stars === 3 ? '5' : stars === 2 ? '4' : stars === 1 ? '3' : '2');

    if (window.Lunnglish) {
      window.Lunnglish.addXP(correct);
      if (stars === 3) window.Lunnglish.addCoins(3);
      else if (stars === 2) window.Lunnglish.addCoins(1);
    }

    const record = {
      student: state.studentName || 'Без имени',
      grade: grade.title,
      gradeId: state.gradeId,
      testTitle: test.title.replace('🎓 ', ''),
      testId: state.testId,
      isGenerated: !!test.isGenerated,
      date: dateStr,
      time: timeStr,
      correct, total, percent, stars, gradeLabel,
      mistakes: mistakes.map(m => ({
        n: m.idx + 1,
        q: m.q.q,
        topic: m.q.topic || '',
        topicIcon: m.q.topicIcon || '',
        chosen: m.chosen !== null ? m.q.options[m.chosen] : '—',
        right: m.q.options[m.q.answer]
      }))
    };
    saveResult(record);

    const body = state.overlay.querySelector('#testBody');
    const foot = state.overlay.querySelector('#testFoot');
    state.overlay.querySelector('#testProgress').innerHTML = '';

    body.innerHTML = `
      <div class="test-report">
        <div class="test-report__stamp test-report__stamp--${stars}">
          <div class="test-report__stamp-grade">${gradeLabel}</div>
          <div class="test-report__stamp-label">оценка</div>
        </div>
        <div class="test-report__head">
          <div class="test-report__title">${stars === 3 ? 'Отлично!' : stars === 2 ? 'Хорошо!' : stars === 1 ? 'Удовлетворительно' : 'Нужно повторить'}</div>
          <div class="test-report__stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        </div>

        <div class="test-report__grid">
          <div class="test-report__cell">
            <div class="test-report__cell-label">Ученик</div>
            <div class="test-report__cell-value">${state.studentName || '—'}</div>
          </div>
          <div class="test-report__cell">
            <div class="test-report__cell-label">Класс</div>
            <div class="test-report__cell-value">${grade.title}</div>
          </div>
          <div class="test-report__cell">
            <div class="test-report__cell-label">Тема</div>
            <div class="test-report__cell-value">${test.title.replace('🎓 ', '')}${test.isGenerated ? ' 🔀' : ''}</div>
          </div>
          <div class="test-report__cell">
            <div class="test-report__cell-label">Результат</div>
            <div class="test-report__cell-value"><b>${correct} из ${total}</b> (${percent}%)</div>
          </div>
          <div class="test-report__cell">
            <div class="test-report__cell-label">Время</div>
            <div class="test-report__cell-value">${timeStr}</div>
          </div>
          <div class="test-report__cell">
            <div class="test-report__cell-label">Дата</div>
            <div class="test-report__cell-value">${dateStr}</div>
          </div>
        </div>

        ${mistakes.length ? `
          <div class="test-report__mistakes">
            <div class="test-report__mistakes-title">🔍 Разбор ошибок</div>
            ${mistakes.map(m => `
              <div class="test-mistake">
                ${m.q.topic ? `<div class="test-mistake__topic">${m.q.topicIcon || '📖'} ${m.q.topic}</div>` : ''}
                <div class="test-mistake__q">${m.idx + 1}. ${m.q.q}</div>
                <div class="test-mistake__wrong">❌ Ответ ученика: <b>${record.mistakes.find(x => x.n === m.idx + 1).chosen}</b></div>
                <div class="test-mistake__right">✅ Правильный ответ: <b>${m.q.options[m.q.answer]}</b></div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="test-report__perfect">🎉 Ошибок нет! Ученик отлично знает тему.</div>
        `}
      </div>
    `;
    if (stars >= 2) {
      const conf = document.createElement('div');
      conf.className = 'confetti';
      body.appendChild(conf);
      spawnConfetti(conf);
    }

    foot.innerHTML = '';
    const copyBtn = document.createElement('button');
    copyBtn.className = 'test-nav-btn test-nav-btn--copy';
    copyBtn.type = 'button';
    copyBtn.innerHTML = '📋 Скопировать отчёт';
    copyBtn.addEventListener('click', () => {
      const text = buildReportText(record);
      navigator.clipboard.writeText(text).then(() => {
        copyBtn.innerHTML = '✅ Скопировано!';
        setTimeout(() => { copyBtn.innerHTML = '📋 Скопировать отчёт'; }, 1800);
      }).catch(() => {
        window.prompt('Скопируй отчёт вручную:', text);
      });
    });

    const printBtn = document.createElement('button');
    printBtn.className = 'test-nav-btn test-nav-btn--print';
    printBtn.type = 'button';
    printBtn.innerHTML = '🖨️ Распечатать';
    printBtn.addEventListener('click', () => {
      printReport(record);
    });

    const retry = document.createElement('button');
    retry.className = 'test-nav-btn test-nav-btn--retry';
    retry.type = 'button';
    retry.innerHTML = '🔁 Ещё раз';
    retry.addEventListener('click', () => {
      // Для итогового — генерируем заново
      if (state.testId === '__final__') state.finalTestCache = null;
      startTest(state.gradeId, state.testId, state.studentName);
    });

    const backBtn = document.createElement('button');
    backBtn.className = 'test-nav-btn test-nav-btn--prev';
    backBtn.type = 'button';
    backBtn.innerHTML = '← К темам';
    backBtn.addEventListener('click', () => { state.overlay.remove(); openTestList(state.gradeId); });

    foot.appendChild(backBtn);
    foot.appendChild(retry);
    foot.appendChild(copyBtn);
    foot.appendChild(printBtn);
  }

  function spawnConfetti(box) {
    if (!box) return;
    const colors = ['#ffd54f','#4fc3f7','#66bb6a','#ff8fb1','#7c4dff'];
    for (let i = 0; i < 30; i++) {
      const c = document.createElement('div');
      c.className = 'confetti__piece';
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = (Math.random() * 0.6) + 's';
      c.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      box.appendChild(c);
    }
  }

  /* ================= ОТЧЁТ ДЛЯ УЧИТЕЛЯ ================= */
  function buildReportText(r) {
    return [
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '📋 ОТЧЁТ О ТЕСТИРОВАНИИ · Lunnglish',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      `Ученик:    ${r.student}`,
      `Класс:     ${r.grade}`,
      `Тема:      ${r.testTitle}${r.isGenerated ? ' (случайные вопросы)' : ''}`,
      `Дата:      ${r.date}`,
      `Время:     ${r.time}`,
      `Результат: ${r.correct} из ${r.total} (${r.percent}%)`,
      `Оценка:    ${r.gradeLabel} (${r.stars} из 3 звёзд)`,
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      r.mistakes.length ? '❌ Ошибки:' : '✅ Ошибок нет!',
      ...r.mistakes.map(m => `${m.n}. ${m.topic ? `[${m.topic}] ` : ''}${m.q}\n   Ответ: «${m.chosen}» · Верно: «${m.right}»`)
    ].join('\n');
  }

  function printReport(r) {
    const win = window.open('', '_blank', 'width=800,height=900');
    if (!win) { alert('Разреши всплывающие окна для печати'); return; }
    win.document.write(`
      <html><head><title>Отчёт Lunnglish</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 30px; color: #0d2a4d; }
        h1 { color: #0277bd; }
        .grade { font-size: 40px; font-weight: bold; color: #0277bd; margin: 10px 0; }
        .mistake { background: #fff7e0; padding: 10px; margin: 8px 0; border-left: 4px solid #ffb74d; border-radius: 6px; }
        .wrong { color: #c62828; }
        .right { color: #2e7d32; }
        .topic { font-size: 11px; color: #0277bd; font-weight: bold; }
        hr { border: none; border-top: 1px dashed #ccc; margin: 16px 0; }
      </style></head><body>
        <h1>📋 Отчёт о тестировании · Lunnglish</h1>
        <div class="grade">Оценка: ${r.gradeLabel}</div>
        <p><b>Ученик:</b> ${r.student}</p>
        <p><b>Класс:</b> ${r.grade} · <b>Тема:</b> ${r.testTitle}${r.isGenerated ? ' (случайные вопросы)' : ''}</p>
        <p><b>Дата:</b> ${r.date} · <b>Время:</b> ${r.time}</p>
        <p><b>Результат:</b> ${r.correct} из ${r.total} (${r.percent}%)</p>
        <hr>
        <h3>${r.mistakes.length ? 'Ошибки:' : '✅ Ошибок нет'}</h3>
        ${r.mistakes.map(m => `<div class="mistake">
          ${m.topic ? `<div class="topic">${m.topicIcon || ''} ${m.topic}</div>` : ''}
          <b>${m.n}. ${m.q}</b><br>
          <span class="wrong">❌ Ответ: ${m.chosen}</span><br>
          <span class="right">✅ Верно: ${m.right}</span>
        </div>`).join('')}
        <hr><p style="color:#999;font-size:12px">Сформировано в Lunnglish</p>
      </body></html>
    `);
    win.document.close();
    setTimeout(() => win.print(), 400);
  }

  /* ================= ИСТОРИЯ ================= */
  function saveResult(record) {
    const list = JSON.parse(localStorage.getItem(LS_HISTORY) || '[]');
    list.unshift(record);
    if (list.length > 50) list.length = 50;
    localStorage.setItem(LS_HISTORY, JSON.stringify(list));
  }

  function openHistory() {
    const list = JSON.parse(localStorage.getItem(LS_HISTORY) || '[]');
    const ov = document.createElement('div');
    ov.className = 'lesson-overlay';
    ov.innerHTML = `
      <div class="lesson-modal test-hub" role="dialog" aria-modal="true">
        <header class="lesson-modal__header">
          <div class="lesson-modal__title">
            <button class="lesson-back-btn" type="button" aria-label="Назад">←</button>
            <span class="lesson-modal__emoji">📊</span>
            <div>
              <h2>История результатов</h2>
              <p>Последние ${list.length} тестов</p>
            </div>
          </div>
          <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
        </header>
        <div class="lesson-modal__body">
          ${list.length ? `
            <div class="history-list">
              ${list.map((r, i) => `
                <div class="history-item" data-i="${i}">
                  <div class="history-item__grade">${r.gradeLabel}</div>
                  <div class="history-item__body">
                    <div class="history-item__student">${r.student}${r.isGenerated ? ' <span class="history-item__badge">🔀</span>' : ''}</div>
                    <div class="history-item__test">${r.grade} · ${r.testTitle}</div>
                    <div class="history-item__meta">${r.date} · ${r.time} · ${r.percent}%</div>
                  </div>
                  <div class="history-item__stars">${'⭐'.repeat(r.stars)}</div>
                </div>
              `).join('')}
            </div>
            <button class="btn-menu history-clear" id="clearHistory" type="button" style="margin-top:16px">🗑️ Очистить историю</button>
          ` : `<div class="history-empty">Пока нет пройденных тестов.<br>Пройди первый тест — результат появится здесь.</div>`}
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => ov.classList.add('is-open'));

    const close = () => {
      ov.classList.remove('is-open');
      setTimeout(() => { ov.remove(); document.body.style.overflow = ''; }, 300);
    };
    ov.querySelector('.lesson-modal__close').addEventListener('click', close);
    ov.querySelector('.lesson-back-btn').addEventListener('click', () => { ov.remove(); openGradeList(); });
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });

    const clear = ov.querySelector('#clearHistory');
    if (clear) clear.addEventListener('click', () => {
      if (confirm('Очистить всю историю результатов?')) {
        localStorage.removeItem(LS_HISTORY);
        ov.remove();
        openHistory();
      }
    });

    ov.querySelectorAll('.history-item').forEach(item => {
      item.addEventListener('click', () => {
        const r = list[parseInt(item.dataset.i, 10)];
        const text = buildReportText(r);
        navigator.clipboard.writeText(text).then(() => {
          alert('✅ Отчёт скопирован в буфер обмена');
        }).catch(() => window.prompt('Отчёт:', text));
      });
    });
  }

  window.Tests = { openGradeList };
})();