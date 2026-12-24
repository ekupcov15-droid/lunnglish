// js/lesson.js — сюжетный движок уроков Lunnglish (с экраном списка)
(function () {
  'use strict';

  const state = {
    gradeId: null, lessonIdx: null, sceneIdx: 0, correct: 0, total: 0,
    answered: false, taskFirstTry: true, overlay: null, modal: null,
    renderedTaskIdx: -1, currentBody: null, currentFoot: null
  };

  /* ================= ПАМЯТКИ ================= */
  const EXPLAINS = {
    greetings: {
      title: '👋 Приветствия',
      body: `
        <p>Как знакомиться по-английски. Читаем кириллицей!</p>
        <div class="phrase-list">
          <div class="phrase"><span class="phrase__en">Nice to meet you</span><span class="phrase__ru">найс ту мит ю — приятно познакомиться</span></div>
          <div class="phrase"><span class="phrase__en">What is your name?</span><span class="phrase__ru">вот из ё нэйм — как тебя зовут?</span></div>
          <div class="phrase"><span class="phrase__en">My name is Bobby</span><span class="phrase__ru">май нэйм из Бобби — меня зовут Бобби</span></div>
          <div class="phrase"><span class="phrase__en">How old are you?</span><span class="phrase__ru">хау оулд а ю — сколько тебе лет?</span></div>
          <div class="phrase"><span class="phrase__en">I am seven</span><span class="phrase__ru">ай эм сэвэн — мне семь лет</span></div>
        </div>
      `
    },
    numbers: {
      title: '🔢 Числа 1–10',
      body: `
        <div class="num-grid">
          ${[['1','one','уан'],['2','two','ту'],['3','three','сри'],['4','four','фо'],['5','five','файв'],['6','six','сикс'],['7','seven','сэвэн'],['8','eight','эйт'],['9','nine','найн'],['10','ten','тэн']]
            .map(([n,en,ru]) => `<div class="num"><b>${n}</b>${en}<small>${ru}</small></div>`).join('')}
        </div>
      `
    },
    colors: {
      title: '🌈 Цвета',
      body: `
        <div class="color-grid">
          <div class="color color--red"><span>Red</span><small>рэд — красный</small></div>
          <div class="color color--yellow"><span>Yellow</span><small>еллоу — жёлтый</small></div>
          <div class="color color--blue"><span>Blue</span><small>блу — синий</small></div>
          <div class="color color--green"><span>Green</span><small>грин — зелёный</small></div>
        </div>
      `
    },
    articles: {
      title: '🅰️ Артикли a / an / the',
      body: `
        <p><b>a</b> — когда предмет один и мы говорим о нём впервые. <br>Согласная буква → <b>a</b> cat (кот), <b>a</b> ball (мяч).</p>
        <p><b>an</b> — тоже один, но слово начинается с гласной (a, e, i, o, u). <br><b>an</b> apple (яблоко), <b>an</b> elephant (слон).</p>
        <p><b>the</b> — когда мы говорим о конкретном предмете (тот самый). <br><b>The</b> cat is black. (Этот кот — чёрный).</p>
      `
    },
    plural: {
      title: '🐈🐈‍⬛ Множественное число',
      body: `
        <p>Если предметов много, мы добавляем <b>-s</b> в конце.</p>
        <p class="explain-example">a cat → cat<b>s</b> (коты)<br>a dog → dog<b>s</b> (собаки)<br>a ball → ball<b>s</b> (мячи)</p>
        <p>Если слово заканчивается на <b>-s, -sh, -ch, -x</b>, добавляем <b>-es</b>.</p>
        <p class="explain-example">a box → box<b>es</b> (коробки)</p>
        <p>Запомни: <b>This is a cat</b> (Это кот) → <b>These are cats</b> (Это коты).</p>
      `
    },
    weather: {
      title: '☀️ Погода (Weather)',
      body: `
        <p>Спрашиваем: <b>What's the weather like today?</b> (Какая сегодня погода?)</p>
        <div class="phrase-list">
          <div class="phrase"><span class="phrase__en">It's sunny.</span><span class="phrase__ru">итс сани — солнечно</span></div>
          <div class="phrase"><span class="phrase__en">It's rainy.</span><span class="phrase__ru">итс рейни — дождливо</span></div>
          <div class="phrase"><span class="phrase__en">It's windy.</span><span class="phrase__ru">итс винди — ветрено</span></div>
          <div class="phrase"><span class="phrase__en">It's cold / warm.</span><span class="phrase__ru">итс коулд / вом — холодно / тепло</span></div>
        </div>
      `
    },
    selfIntro: {
      title: '👋 О себе (About me)',
      body: `
        <p>Как рассказать о себе:</p>
        <div class="phrase-list">
          <div class="phrase"><span class="phrase__en">How are you?</span><span class="phrase__ru">хау а ю — как дела?</span></div>
          <div class="phrase"><span class="phrase__en">I'm fine, thank you.</span><span class="phrase__ru">айм файн, сэнк ю — я в порядке, спасибо</span></div>
          <div class="phrase"><span class="phrase__en">Where are you from?</span><span class="phrase__ru">веэ а ю фром — откуда ты?</span></div>
          <div class="phrase"><span class="phrase__en">I'm from Russia.</span><span class="phrase__ru">айм фром раша — я из России</span></div>
          <div class="phrase"><span class="phrase__en">I'm from Moscow.</span><span class="phrase__ru">айм фром москоу — я из Москвы</span></div>
        </div>
      `
    },
    thereIs: {
      title: '📦 There is / There are',
      body: `
        <p>Когда мы говорим, что где-то что-то есть (находится):</p>
        <p><b>There is</b> — для одного предмета. <br><b>There is a cat</b> in the room. (В комнате есть кот).</p>
        <p><b>There are</b> — для нескольких. <br><b>There are cats</b> in the room. (В комнате есть коты).</p>
      `
    },
    someAny: {
      title: '🍎 Some / Any',
      body: `
        <p><b>Some</b> — используем в утвердительных предложениях (немного, несколько).<br>I have <b>some</b> apples. (У меня есть несколько яблок).</p>
        <p><b>Any</b> — в отрицательных и вопросах.<br>I don't have <b>any</b> apples. (У меня нет яблок).<br>Do you have <b>any</b> apples? (У тебя есть яблоки?)</p>
        <p><i>Исключение:</i> в вопросе-просьбе используем <b>some</b>: Can I have <b>some</b> water?</p>
      `
    },
    irregulars: {
      title: '🦸‍♂️ Неправильные глаголы',
      body: `
        <p>Некоторые глаголы в прошлом времени (Past Simple) не добавляют <b>-ed</b>, а полностью меняются. Их нужно запомнить:</p>
        <table class="tenses-table">
          <tr><th>Сейчас</th><th>Вчера</th><th>Перевод</th></tr>
          <tr><td>go</td><td>went</td><td>ходить</td></tr>
          <tr><td>make</td><td>made</td><td>делать</td></tr>
          <tr><td>find</td><td>found</td><td>находить</td></tr>
          <tr><td>get</td><td>got</td><td>получать</td></tr>
          <tr><td>come</td><td>came</td><td>приходить</td></tr>
          <tr><td>tell</td><td>told</td><td>рассказывать</td></tr>
          <tr><td>say</td><td>said</td><td>говорить</td></tr>
          <tr><td>can</td><td>could</td><td>мочь</td></tr>
        </table>
      `
    },
    countable: {
      title: '🔢 Исчисляемые и неисчисляемые',
      body: `
        <p><b>Исчисляемые</b> можно посчитать: one apple, two apples. С ними используем <b>many</b> (много).<br>I have <b>many apples</b>.</p>
        <p><b>Неисчисляемые</b> (вода, молоко, хлеб) посчитать нельзя. С ними используем <b>much</b> (много).<br>I have <b>much milk</b>.</p>
        <p>Но если налить воду в стакан (a glass of water), она станет исчисляемой!</p>
        <p><b>A lot of</b> можно использовать с любыми словами.</p>
      `
    },
    comparatives: {
      title: '📈 Степени сравнения',
      body: `
        <p>Чтобы сказать, что предмет <b>больше</b>, добавляем <b>-er</b> (для коротких слов):<br>big → big<b>ger</b> (больше), small → small<b>er</b> (меньше).</p>
        <p>Чтобы сказать, что он <b>самый</b>, добавляем <b>-est</b>:<br>big → the big<b>gest</b> (самый большой).</p>
        <p>Для длинных слов используем <b>more</b> (более) и <b>the most</b> (самый):<br>beautiful → <b>more</b> beautiful → <b>the most</b> beautiful.</p>
      `
    },
    prepositions: {
      title: '⏰ Предлоги времени (in / on / at)',
      body: `
        <p><b>In</b> — используем с месяцами, годами и частями дня.<br><b>in</b> the morning (утром), <b>in</b> July (в июле).</p>
        <p><b>On</b> — используем с днями недели и датами.<br><b>on</b> Monday (в понедельник).</p>
        <p><b>At</b> — используем с точным временем и словом night.<br><b>at</b> 7 o'clock (в 7 часов), <b>at</b> night (ночью).</p>
      `
    },
    svo: {
      title: '🚂 Поезд SVO',
      body: `
        <p>Английское предложение — как поезд. Вагончики едут строго по порядку:</p>
        <div class="svo-train">
          <div class="svo-car svo-car--subj">Кто?<small>Subject</small></div>
          <div class="svo-link"></div>
          <div class="svo-car svo-car--verb">Что делает?<small>Verb</small></div>
          <div class="svo-link"></div>
          <div class="svo-car svo-car--obj">Что/кого?<small>Object</small></div>
        </div>
        <p class="explain-example">I <b>like</b> apples. — Я люблю яблоки.</p>
      `
    },
    'present-simple': {
      title: '☀️ Present Simple',
      body: `
        <p>Про то, что происходит <b>обычно, каждый день, всегда</b>.</p>
        <div class="explain-row"><span>🌅 every day</span><span>🔁 usually</span><span>♾️ always</span></div>
        <p class="explain-example">I <b>like</b> apples. — Я люблю яблоки.</p>
        <p>Он / она / оно → глагол + <b>-s</b>:</p>
        <p class="explain-example">He <b>likes</b> apples. — Он любит яблоки.</p>
        <p><b>❓ Вопрос:</b> нужен помощник <b>do</b> или <b>does</b> (для he/she/it):</p>
        <p class="explain-example"><b>Do</b> you like apples? — Ты любишь яблоки?<br><b>Does</b> she like apples? — Она любит яблоки?</p>
        <p><b>❌ Отрицание:</b> <b>do not / don't</b> или <b>does not / doesn't</b>:</p>
        <p class="explain-example">I <b>don't like</b> milk. — Я не люблю молоко.<br>She <b>doesn't like</b> milk. — Она не любит молоко.</p>
      `
    },
    'present-continuous': {
      title: '🏃 Present Continuous',
      body: `
        <p>Про то, что происходит <b>прямо сейчас</b>.</p>
        <div class="explain-row"><span>⏰ now</span><span>👀 Look!</span><span>👉 at the moment</span></div>
        <p>Формула: <b>am / is / are</b> + глагол <b>-ing</b></p>
        <p class="explain-example">I <b>am reading</b> now. — Я читаю сейчас.<br>She <b>is running</b>. — Она бежит.</p>
        <p><b>❓ Вопрос:</b> ставим <b>am/is/are</b> в начало:</p>
        <p class="explain-example"><b>Are</b> you reading? — Ты читаешь?<br><b>Is</b> she running? — Она бежит?</p>
        <p><b>❌ Отрицание:</b> добавляем <b>not</b>:</p>
        <p class="explain-example">I <b>am not reading</b>. — Я не читаю.<br>She <b>is not / isn't running</b>. — Она не бежит.</p>
      `
    },
    'past-simple': {
      title: '🕰 Past Simple',
      body: `
        <p>Про то, что было <b>вчера, в прошлом году, давно</b>.</p>
        <div class="explain-row"><span>📅 yesterday</span><span>⏪ last year</span><span>🕰 ago</span></div>
        <p>Обычный глагол + <b>-ed</b>, у неправильных — своя форма:</p>
        <p class="explain-example">I <b>played</b>. I <b>went</b>. I <b>was</b>.</p>
        <p><b>❓ Вопрос:</b> нужен помощник <b>did</b>:</p>
        <p class="explain-example"><b>Did</b> you go to school? — Ты ходил в школу?</p>
        <p>С глаголом <b>be</b> (was/were) — просто переставляем:</p>
        <p class="explain-example"><b>Were</b> you at home? — Ты был дома?</p>
        <p><b>❌ Отрицание:</b> <b>did not / didn't</b> или <b>was not / wasn't</b>:</p>
        <p class="explain-example">I <b>didn't go</b> to school. — Я не ходил в школу.<br>I <b>wasn't</b> at home. — Я не был дома.</p>
      `
    },
    'present-perfect': {
      title: '✅ Present Perfect',
      body: `
        <p>Про то, что <b>уже сделал</b>, и результат виден сейчас.</p>
        <p>Формула: <b>have / has</b> + V3 (третья форма глагола)</p>
        <p class="explain-example">I <b>have finished</b>. — Я уже закончил.<br>I <b>have been</b> to London. — Я был в Лондоне.</p>
        <p><b>❓ Вопрос:</b> ставим <b>have/has</b> в начало:</p>
        <p class="explain-example"><b>Have</b> you finished? — Ты закончил?</p>
        <p><b>❌ Отрицание:</b> <b>have not / haven't</b>:</p>
        <p class="explain-example">I <b>haven't finished</b>. — Я не закончил.</p>
      `
    },
    thereIs: {
      title: '📦 There is / There are',
      body: `
        <p>Когда мы говорим, что где-то что-то есть (находится):</p>
        <p><b>There is</b> — для одного предмета.<br><b>There is a cat</b> in the room. (В комнате есть кот).</p>
        <p><b>There are</b> — для нескольких.<br><b>There are cats</b> in the room. (В комнате есть коты).</p>
        <p><b>❓ Вопрос:</b> ставим <b>is/are</b> в начало:</p>
        <p class="explain-example"><b>Is there</b> a cat? — Есть кот?<br><b>Are there</b> cats? — Есть коты?</p>
        <p><b>❌ Отрицание:</b> добавляем <b>not</b>:</p>
        <p class="explain-example"><b>There isn't</b> a cat. — Кота нет.</p>
      `
    },
    coolverbs: {
      title: '🦸 Крутые глаголы',
      body: `
        <p>Крутые глаголы — супергерои. Им не нужен помощник do/does!</p>
        <div class="garage">
          ${['AM','IS','ARE','CAN','HAVE','HAS'].map(v => `<div class="car car--hero"><span>${v}</span></div>`).join('')}
        </div>
        <p><b>❓ Вопрос с крутым глаголом:</b> он сам прыгает в начало!</p>
        <p class="explain-example"><b>Can</b> you swim? — Ты умеешь плавать?<br><b>Is</b> he a doctor? — Он врач?</p>
        <p><b>❌ Отрицание:</b> добавляем <b>not</b> прямо к глаголу:</p>
        <p class="explain-example">I <b>can't</b> swim. — Я не умею плавать.<br>I <b>do not / don't</b> play. — Я не играю.</p>
      `
    },
    family: {
      title: '👨‍👩‍👧 Семья (Family)',
      body: `
        <p>Как рассказать о семье:</p>
        <div class="phrase-list">
          <div class="phrase"><span class="phrase__en">This is my mom.</span><span class="phrase__ru">зис из май мам — это моя мама</span></div>
          <div class="phrase"><span class="phrase__en">This is my dad.</span><span class="phrase__ru">зис из май дэд — это мой папа</span></div>
          <div class="phrase"><span class="phrase__en">This is my sister.</span><span class="phrase__ru">зис из май систэ — это моя сестра</span></div>
          <div class="phrase"><span class="phrase__en">This is my brother.</span><span class="phrase__ru">зис из май братэ — это мой брат</span></div>
        </div>
        <p><b>❓ Вопрос:</b> <b>Who is this?</b> (ху из зис — Кто это?)<br><b>❌ Отрицание:</b> <b>This is not my mom</b> (Это не моя мама).</p>
      `
    },
    toys: {
      title: '🪀 Игрушки (Toys)',
      body: `
        <p>Мои игрушки:</p>
        <div class="phrase-list">
          <div class="phrase"><span class="phrase__en">I have a ball.</span><span class="phrase__ru">ай хэв э бол — у меня есть мяч</span></div>
          <div class="phrase"><span class="phrase__en">I have a kite.</span><span class="phrase__ru">ай хэв э кайт — у меня есть воздушный змей</span></div>
          <div class="phrase"><span class="phrase__en">I have a yo-yo.</span><span class="phrase__ru">ай хэв э йоу-йоу — у меня есть йо-йо</span></div>
        </div>
        <p><b>❓ Вопрос:</b> <b>Do you have a ball?</b> (Ду ю хэв э бол? — У тебя есть мяч?)<br><b>Ответ:</b> Yes, I do / No, I don't.</p>
      `
    },
    whQuestions: {
      title: '❓ Вопросительные слова',
      body: `
        <p>Чтобы задать вопрос по-английски, в начале ставим вопросительное слово:</p>
        <div class="phrase-list">
          <div class="phrase"><span class="phrase__en">What?</span><span class="phrase__ru">вот — Что?</span></div>
          <div class="phrase"><span class="phrase__en">Where?</span><span class="phrase__ru">веэ — Где? Откуда?</span></div>
          <div class="phrase"><span class="phrase__en">Who?</span><span class="phrase__ru">ху — Кто?</span></div>
          <div class="phrase"><span class="phrase__en">How?</span><span class="phrase__ru">хау — Как?</span></div>
          <div class="phrase"><span class="phrase__en">What color?</span><span class="phrase__ru">вот кало — Какого цвета?</span></div>
        </div>
        <p>После вопросительного слова ставим <b>is / are / am</b> и потом остальное:</p>
        <p class="explain-example"><b>What is</b> your name? — Как тебя зовут?<br><b>Where are</b> you from? — Откуда ты?<br><b>What is</b> this? — Что это?</p>
      `
    },
    tenses: {
      title: '🕰 Четыре времени',
      body: `
        <table class="tenses-table">
          <tr><th>Время</th><th>Когда?</th><th>Пример</th></tr>
          <tr><td>Present Simple</td><td>обычно</td><td>I play.</td></tr>
          <tr><td>Present Continuous</td><td>сейчас</td><td>I am playing.</td></tr>
          <tr><td>Past Simple</td><td>вчера</td><td>I played.</td></tr>
          <tr><td>Present Perfect</td><td>уже сделал</td><td>I have played.</td></tr>
        </table>
      `
    }
  };
window.EXPLAINS = EXPLAINS;
  /* ================= 1. ОТКРЫТИЕ СПИСКА УРОКОВ ================= */
  function openList(gradeId) {
    const data = window.LESSONS && window.LESSONS[gradeId];
    if (!data || !data.lessons) return;

    state.gradeId = gradeId;

    const ov = document.createElement('div');
    ov.className = 'lesson-overlay';
    ov.innerHTML = `
      <div class="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="lessonListTitle">
        <header class="lesson-modal__header">
          <div class="lesson-modal__title">
            <span class="lesson-modal__emoji">${data.emoji}</span>
            <div>
              <h2 id="lessonListTitle">${data.title}</h2>
              <p>${data.subtitle}</p>
            </div>
          </div>
          <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
        </header>
        <div class="lesson-modal__body lesson-list-body">
          <div class="lesson-list">
            ${data.lessons.map((lesson, i) => `
              <button class="lesson-list__item" data-idx="${i}">
                <div class="lesson-list__num">${i + 1}</div>
                <div class="lesson-list__info">
                  <div class="lesson-list__title">${lesson.title}</div>
                  <div class="lesson-list__desc">${lesson.desc}</div>
                </div>
                <div class="lesson-list__arrow">→</div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => ov.classList.add('is-open'));

    const closeList = () => {
      ov.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => {
        ov.remove();
        document.body.style.overflow = '';
        document.querySelectorAll('.tab.is-active').forEach(t => t.classList.remove('is-active'));
      }, 300);
    };
    const onKey = (e) => { if (e.key === 'Escape') closeList(); };
    ov.querySelector('.lesson-modal__close').addEventListener('click', closeList);
    ov.addEventListener('click', (e) => { if (e.target === ov) closeList(); });
    document.addEventListener('keydown', onKey);

    ov.querySelectorAll('.lesson-list__item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        ov.remove();
        openLesson(gradeId, idx);
      });
    });
  }

  /* ================= 2. ЗАПУСК УРОКА ================= */
  function openLesson(gradeId, lessonIdx) {
    const data = window.LESSONS[gradeId];
    const lesson = data.lessons[lessonIdx];
    
    state.gradeId = gradeId;
    state.lessonIdx = lessonIdx;
    state.sceneIdx = 0;
    state.correct = 0;
    state.answered = false;
    state.taskFirstTry = true;
    state.renderedTaskIdx = -1;
    state.total = lesson.scenes.filter(s => s.type === 'task').length;

    const ov = document.createElement('div');
    ov.className = 'lesson-overlay';
    ov.innerHTML = `
      <div class="lesson-modal lesson-modal--story" role="dialog" aria-modal="true" aria-labelledby="lessonTitle">
        <header class="lesson-modal__header">
          <div class="lesson-modal__title">
            <button class="lesson-back-btn" type="button" title="К списку уроков">←</button>
            <div>
              <h2 id="lessonTitle">${lesson.title}</h2>
              <p>${lesson.desc}</p>
            </div>
          </div>
          <div class="lesson-modal__top-actions">
            ${lesson.explain && lesson.explain.length ? '<button class="lesson-explain-btn" type="button" title="Шпаргалка">📖</button>' : ''}
            <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
          </div>
        </header>
        <div class="lesson-progress"><div class="lesson-progress__bar" id="lprog"></div></div>
        <div class="lesson-modal__body" id="lbody"></div>
        <footer class="lesson-modal__footer" id="lfoot"></footer>
      </div>
    `;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => ov.classList.add('is-open'));

    state.overlay = ov;
    state.modal = ov.querySelector('.lesson-modal');

    const closeAll = () => {
      ov.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => {
        ov.remove();
        document.body.style.overflow = '';
        document.querySelectorAll('.tab.is-active').forEach(t => t.classList.remove('is-active'));
        if (window.Lunnglish && window.Lunnglish.goHome) window.Lunnglish.goHome();
      }, 300);
    };
    const backToList = () => {
      ov.remove();
      openList(gradeId);
    };
    const onKey = (e) => { if (e.key === 'Escape') closeAll(); };

    ov.querySelector('.lesson-modal__close').addEventListener('click', closeAll);
    ov.querySelector('.lesson-back-btn').addEventListener('click', backToList);
    ov.addEventListener('click', (e) => { if (e.target === ov) closeAll(); });
    document.addEventListener('keydown', onKey);

    const ex = ov.querySelector('.lesson-explain-btn');
    if (ex) ex.addEventListener('click', () => openExplain(gradeId, lessonIdx));

    renderScene();
  }

  /* ================= 3. РЕНДЕР СЦЕН ================= */
  function renderScene() {
    const lesson = window.LESSONS[state.gradeId].lessons[state.lessonIdx];
    const scene = lesson.scenes[state.sceneIdx];
    if (!scene) return showResults(lesson);

    const body = state.overlay.querySelector('#lbody');
    const foot = state.overlay.querySelector('#lfoot');
    body.innerHTML = '';
    foot.innerHTML = '';
    state.currentBody = body;
    state.currentFoot = foot;

    if (scene.type === 'task') {
      state.answered = false;
      if (state.renderedTaskIdx !== state.sceneIdx) {
        state.taskFirstTry = true;
        state.renderedTaskIdx = state.sceneIdx;
      }
    }
    updateProgress(lesson);

    if (scene.type === 'story') renderStory(scene, lesson);
    else if (scene.type === 'memo') renderMemo(scene);
    else if (scene.type === 'task') renderTask(scene);
    else if (scene.type === 'reward') renderReward(scene);

    if (window.Lunnglish && window.Lunnglish.autoCollectFromText && state.currentBody) {
      window.Lunnglish.autoCollectFromText(state.currentBody.textContent);
    }
  }

  function renderStory(scene, lesson) {
    const isNarrator = !scene.speaker;
    const isLast = state.sceneIdx === lesson.scenes.length - 1;
    state.currentBody.innerHTML = `
      <div class="story ${isNarrator ? 'story--narrator' : ''}">
        ${scene.bg ? `<div class="story__scene" aria-hidden="true">${scene.bg}</div>` : ''}
        <div class="story__row">
          <div class="story__avatar" aria-hidden="true">${scene.emoji || '💭'}</div>
          ${!isNarrator ? `<div class="story__name">${scene.speaker}</div>` : ''}
        </div>
        <div class="story__bubble">${scene.text}</div>
        ${scene.hint ? `
          <div class="story__hint">
            <div class="story__hint-en">${scene.hint.en}</div>
            ${scene.hint.ru ? `<div class="story__hint-ru">${scene.hint.ru}</div>` : ''}
          </div>
        ` : ''}
      </div>
    `;
    addNextButton(isLast ? 'Смотреть результаты →' : 'Дальше →', () => {
      state.sceneIdx++;
      renderScene();
    });
  }

  function renderMemo(scene) {
    const info = EXPLAINS[scene.memo];
    if (!info) { state.sceneIdx++; return renderScene(); }
    state.currentBody.innerHTML = `
      <div class="memo">
        <div class="memo__banner">📖 Памятка от Луни</div>
        <h3 class="memo__title">${info.title}</h3>
        <div class="memo__body">${info.body}</div>
      </div>
    `;
    addNextButton('Понятно! →', () => { state.sceneIdx++; renderScene(); });
  }

  function renderReward(scene) {
    state.currentBody.innerHTML = `
      <div class="results">
        <div class="results__emoji">${scene.emoji || '🏆'}</div>
        <h3 class="results__title">${scene.title || 'Глава пройдена!'}</h3>
        <p class="results__score">${scene.sub || ''}</p>
        <div class="confetti" id="confetti"></div>
      </div>
    `;
    if (window.Lunnglish) window.Lunnglish.addXP(5);
    spawnConfetti(state.currentBody.querySelector('#confetti'));
    addNextButton('Продолжить →', () => { state.sceneIdx++; renderScene(); });
  }

  /* ================= 4. ЗАДАНИЯ ================= */
  function renderTask(t) {
    state.answered = false;
    state.currentFoot.innerHTML = '';
    const doneBefore = window.LESSONS[state.gradeId].lessons[state.lessonIdx].scenes.slice(0, state.sceneIdx).filter(s => s.type === 'task').length;
    const num = doneBefore + 1;
    const head = `<div class="task-no">Задание ${num} из ${state.total}</div>`;
    
    let html = '';
    switch (t.kind) {
      case 'wp':        html = taskWP(t); break;
      case 'choose':    html = taskChoose(t); break;
      case 'match':     html = taskMatch(t); break;
      case 'build':     html = taskBuild(t, 'Собери предложение'); break;
      case 'gap':       html = taskGap(t); break;
      case 'translate': html = taskBuild(t, t.from === 'ru' ? 'Переведи на английский' : 'Переведи на русский', t.text); break;
    }
    state.currentBody.innerHTML = head + html;
    bindTask(t);
  }

  function taskWP(t) {
    return `
      <div class="task">
        <div class="task__question">Выбери картинку для слова</div>
        <div class="task__word">${t.word}</div>
        ${t.ipa ? `<div class="task__ipa">${t.ipa}</div>` : ''}
        ${t.ruRead ? `<div class="task__ruread">${t.ruRead}</div>` : ''}
        <div class="options options--pics">
          ${t.options.map((emo, i) => `<button class="opt opt--pic" data-idx="${i}" type="button">${emo}</button>`).join('')}
        </div>
      </div>`;
  }

  function taskChoose(t) {
    return `
      <div class="task">
        <div class="task__question">${t.question}</div>
        ${t.sub ? `<div class="task__sub">${t.sub}</div>` : ''}
        <div class="options options--text">
          ${t.options.map((o, i) => `<button class="opt opt--text" data-idx="${i}" type="button">${o}</button>`).join('')}
        </div>
      </div>`;
  }

  function taskMatch(t) {
    const lefts = t.pairs.map(p => p.l);
    const rights = shuffle(t.pairs.map(p => p.r));
    return `
      <div class="task">
        <div class="task__question">Соедини пары: нажми на слово, потом на картинку</div>
        <div class="match">
          <div class="match__col">${lefts.map(l => `<button class="match__item" data-side="l" data-key="${l}" type="button">${l}</button>`).join('')}</div>
          <div class="match__col">${rights.map(r => `<button class="match__item" data-side="r" data-key="${r}" type="button">${r}</button>`).join('')}</div>
        </div>
      </div>`;
  }

  function taskBuild(t, label, bigText) {
    return `
      <div class="task">
        <div class="task__question">${label}</div>
        ${bigText ? `<div class="task__sub task__sub--big">${bigText}</div>` : (t.ru ? `<div class="task__sub">${t.ru}</div>` : '')}
        <div class="build">
          <div class="build__answer" id="buildAnswer" aria-label="Твой ответ"></div>
          <div class="build__pool" id="buildPool">
            ${shuffle(t.words.slice()).map(w => `<button class="chip" type="button">${w}</button>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function taskGap(t) {
    const [a, b = ''] = t.sentence.split('___');
    return `
      <div class="task">
        <div class="task__question">Вставь пропущенное слово</div>
        <div class="gap-sent">${a}<span class="gap-blank" id="gapBlank">?</span>${b}</div>
        ${t.ru ? `<div class="task__sub">${t.ru}</div>` : ''}
        <div class="options options--text">
          ${t.options.map((o, i) => `<button class="opt opt--text" data-idx="${i}" type="button">${o}</button>`).join('')}
        </div>
      </div>`;
  }

  function bindTask(t) {
    const body = state.currentBody;

    if (t.kind === 'wp' || t.kind === 'choose' || t.kind === 'gap') {
      body.querySelectorAll('.opt').forEach(btn => {
        btn.addEventListener('click', () => {
          if (state.answered) return;
          const idx = +btn.dataset.idx;
          const ok = idx === t.answer;
          markOptions(body, idx, t.answer);
          if (t.kind === 'gap') {
            const blank = body.querySelector('#gapBlank');
            if (blank) {
              blank.textContent = t.options[t.answer];
              blank.classList.add('is-filled');
            }
          }
          finishTask(t, ok);
        });
      });
    }
    if (t.kind === 'match') setupMatch(t);
    if (t.kind === 'build' || t.kind === 'translate') setupBuild(t);
  }

  function markOptions(body, chosen, answer) {
    body.querySelectorAll('.opt').forEach((b, i) => {
      if (i === answer) b.classList.add('is-right');
      if (i === chosen && chosen !== answer) b.classList.add('is-wrong');
      b.disabled = true;
    });
  }

  function setupMatch(t) {
    const body = state.currentBody;
    const map = {};
    t.pairs.forEach(p => { map[p.l] = p.r; });
    let selectedL = null, solved = 0;

    body.querySelectorAll('.match__item').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        const side = btn.dataset.side;
        if (side === 'l') {
          body.querySelectorAll('.match__item[data-side="l"]').forEach(b => b.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          selectedL = btn;
        } else if (side === 'r' && selectedL) {
          const ok = map[selectedL.dataset.key] === btn.dataset.key;
          if (ok) {
            selectedL.classList.remove('is-selected');
            selectedL.classList.add('is-matched');
            selectedL.disabled = true;
            btn.classList.add('is-matched');
            btn.disabled = true;
            selectedL = null;
            solved++;
            if (solved === t.pairs.length) finishTask(t, true);
          } else {
            state.taskFirstTry = false;
            btn.classList.add('is-wrong');
            setTimeout(() => btn.classList.remove('is-wrong'), 500);
          }
        }
      });
    });
  }

  function setupBuild(t) {
    const body = state.currentBody;
    const foot = state.currentFoot;
    const ans = body.querySelector('#buildAnswer');
    const pool = body.querySelector('#buildPool');
    const chosen = [];

    pool.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if (state.answered) return;
        chosen.push(chip.textContent);
        chip.classList.add('is-used');
        chip.disabled = true;
        const c = document.createElement('button');
        c.className = 'chip chip--in';
        c.type = 'button';
        c.textContent = chip.textContent;
        c.addEventListener('click', () => {
          if (state.answered) return;
          const i = chosen.lastIndexOf(c.textContent);
          if (i >= 0) chosen.splice(i, 1);
          c.remove();
          chip.classList.remove('is-used');
          chip.disabled = false;
        });
        ans.appendChild(c);
      });
    });

    const checkBtn = document.createElement('button');
    checkBtn.className = 'btn-listen';
    checkBtn.type = 'button';
    checkBtn.textContent = 'Проверить';
    checkBtn.addEventListener('click', () => {
      if (state.answered) return;
      if (!chosen.length) return;
      const ok = arraysEqual(chosen, t.answer);
      if (!ok) {
        ans.querySelectorAll('.chip').forEach(c => c.classList.add('is-wrong'));
      }
      finishTask(t, ok);
    });
    foot.appendChild(checkBtn);
    checkBtn.focus();
  }

  function arraysEqual(a, b) {
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  function finishTask(t, ok) {
    if (state.answered) return;
    state.answered = true;

    if (ok) {
      state.correct++;
      if (state.taskFirstTry && window.Lunnglish) {
        window.Lunnglish.addXP(3);
        if (state.correct % 3 === 0) window.Lunnglish.addCoins(1);
      }
    }

    const foot = state.currentFoot;
    foot.innerHTML = '';
    const fb = document.createElement('div');
    fb.className = 'lesson-feedback ' + (ok ? 'is-ok' : 'is-bad');
    fb.innerHTML = ok
      ? '🎉 <b>Верно!</b> Луни мурлычет от радости 🐱'
      : '💡 <b>Почти!</b> Попробуй ещё или посмотри ответ';
    foot.appendChild(fb);

    const lesson = window.LESSONS[state.gradeId].lessons[state.lessonIdx];
    const isLastTask = lesson.scenes.slice(state.sceneIdx + 1).every(s => s.type !== 'task');

    if (ok) {
      addNextButton(isLastTask ? 'К результатам →' : 'Дальше →', () => {
        state.sceneIdx++;
        renderScene();
      });
    } else {
      const retry = document.createElement('button');
      retry.className = 'btn-listen';
      retry.type = 'button';
      retry.textContent = '🔄 Ещё раз';
      retry.addEventListener('click', () => {
        state.taskFirstTry = false;
        renderTask(t);
      });
      foot.appendChild(retry);

      const show = document.createElement('button');
      show.className = 'btn-menu';
      show.type = 'button';
      show.textContent = 'Показать ответ →';
      show.addEventListener('click', () => showCorrectAnswer(t));
      foot.appendChild(show);
    }
  }

  function showCorrectAnswer(t) {
    const body = state.currentBody;
    const foot = state.currentFoot;

    if (t.kind === 'build' || t.kind === 'translate') {
      const ans = body.querySelector('#buildAnswer');
      if (ans) {
        ans.innerHTML = t.answer.map(w =>
          `<span class="chip chip--in" style="border-color:#66bb6a;background:#e6f7e9">${w}</span>`
        ).join('');
      }
      body.querySelectorAll('.chip').forEach(c => {
        if (!c.closest('#buildAnswer')) c.classList.add('is-used');
      });
    }

    foot.innerHTML = '';
    const fb = document.createElement('div');
    fb.className = 'lesson-correct';
    fb.innerHTML = getCorrectAnswerHtml(t);
    foot.appendChild(fb);

    const lesson = window.LESSONS[state.gradeId].lessons[state.lessonIdx];
    const isLastTask = lesson.scenes.slice(state.sceneIdx + 1).every(s => s.type !== 'task');
    addNextButton(isLastTask ? 'К результатам →' : 'Дальше →', () => {
      state.sceneIdx++;
      renderScene();
    });
  }

  function getCorrectAnswerHtml(t) {
    if (t.kind === 'wp' || t.kind === 'choose' || t.kind === 'gap') {
      return `Правильный ответ: <b>${t.options[t.answer]}</b>`;
    }
    if (t.kind === 'build' || t.kind === 'translate') {
      return `Правильно: <b>${t.answer.join(' ')}</b>`;
    }
    if (t.kind === 'match') {
      return `Пары: ${t.pairs.map(p => `${p.l} → ${p.r}`).join(', ')}`;
    }
    return '';
  }

  function updateProgress(lesson) {
    const bar = state.overlay && state.overlay.querySelector('#lprog');
    if (!bar) return;
    const doneBefore = lesson.scenes.slice(0, state.sceneIdx).filter(s => s.type === 'task').length;
    bar.style.width = (state.total ? (doneBefore / state.total) * 100 : 0) + '%';
  }

  function showResults(lesson) {
    const body = state.overlay.querySelector('#lbody');
    const foot = state.overlay.querySelector('#lfoot');
    const ratio = state.total ? state.correct / state.total : 0;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.3 ? 1 : 0;

    foot.innerHTML = '';
    body.innerHTML = `
      <div class="results">
        <div class="results__emoji">${stars === 3 ? '🏆' : stars === 2 ? '🌟' : stars === 1 ? '👍' : '💪'}</div>
        <h3 class="results__title">${stars === 3 ? 'Отлично!' : stars === 2 ? 'Хорошо!' : stars === 1 ? 'Неплохо!' : 'Ещё потренируемся!'}</h3>
        <div class="results__stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <div class="results__score">${state.correct} из ${state.total} верно</div>
        <div class="confetti" id="confetti"></div>
      </div>
    `;
    if (stars >= 2) spawnConfetti(body.querySelector('#confetti'));

    const retry = document.createElement('button');
    retry.className = 'btn-listen';
    retry.type = 'button';
    retry.textContent = '🔁 Ещё раз';
    retry.addEventListener('click', () => {
      state.sceneIdx = 0; state.correct = 0; state.answered = false;
      state.taskFirstTry = true; state.renderedTaskIdx = -1; renderScene();
    });

    const back = document.createElement('button');
    back.className = 'btn-menu';
    back.type = 'button';
    back.textContent = '📋 К списку уроков';
    back.addEventListener('click', () => {
      const ov = state.overlay;
      ov.remove();
      openList(state.gradeId);
    });

    foot.appendChild(retry);
    foot.appendChild(back);
    retry.focus();
  }

  function spawnConfetti(box) {
    if (!box) return;
    const colors = ['#ffd54f','#4fc3f7','#66bb6a','#ff8fb1','#7c4dff'];
    for (let i = 0; i < 40; i++) {
      const c = document.createElement('div');
      c.className = 'confetti__piece';
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = (Math.random() * 0.6) + 's';
      c.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      box.appendChild(c);
    }
  }

  function openExplain(gradeId, lessonIdx) {
    const lesson = window.LESSONS[gradeId].lessons[lessonIdx];
    if (!lesson || !lesson.explain || !lesson.explain.length) return;
    const ov = document.createElement('div');
    ov.className = 'explain-overlay';
    ov.innerHTML = `
      <div class="explain-modal" role="dialog" aria-modal="true" aria-label="Шпаргалка">
        <button class="lesson-modal__close" type="button" aria-label="Закрыть">×</button>
        <h2 class="explain-title">📖 Шпаргалка</h2>
        <div class="explain-list">
          ${lesson.explain.map(id => EXPLAINS[id] ? `
            <article class="explain-card">
              <h3>${EXPLAINS[id].title}</h3>
              ${EXPLAINS[id].body}
            </article>
          ` : '').join('')}
        </div>
      </div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('is-open'));
    const closeEx = () => {
      ov.classList.remove('is-open');
      setTimeout(() => ov.remove(), 300);
    };
    ov.querySelector('.lesson-modal__close').addEventListener('click', closeEx);
    ov.addEventListener('click', (e) => { if (e.target === ov) closeEx(); });
  }

  function addNextButton(label, onClick) {
    const btn = document.createElement('button');
    btn.className = 'btn-listen';
    btn.type = 'button';
    btn.textContent = label;
    btn.addEventListener('click', onClick);
    state.currentFoot.appendChild(btn);
    btn.focus();
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  window.Lesson = { openList, openLesson };
})();