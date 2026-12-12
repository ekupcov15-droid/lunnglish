window.LESSONS = window.LESSONS || {};
window.LESSONS.grade4 = {
  id: 'grade4', title: '4 класс', subtitle: 'Бобби вокруг света: четыре времени', emoji: '🌍',
  lessons: [
    /* ================= УРОК 1 ================= */
    {
      id: 'g4_u1',
      title: 'Урок 1: Собираем чемодан',
      desc: 'Повторяем времена. Учимся считать предметы (much / many / a lot of) и задавать вопросы о количестве.',
      topics: ['🔁 Повторение: 3 времени', '🆕 Исчисляемые/Неисчисляемые', '❓ How much / How many'],
      explain: ['countable', 'tenses'],
      scenes: [
        { type: 'story', text: 'Бобби собирает вещи в кругосветное путешествие. На кровати сидит Луни.' },
        { type: 'task', kind: 'choose', question: 'Какое время для «прямо сейчас»?', options: ['Present Simple', 'Present Continuous', 'Past Simple'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я играл в футбол', words: ['Yesterday', 'I', 'played', 'football'], answer: ['Yesterday', 'I', 'played', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты умеешь плавать?', words: ['Can', 'you', 'swim'], answer: ['Can', 'you', 'swim'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Стоп! Яблоки можно посчитать (many apples), а воду нельзя (much water).' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'То есть, если я могу сказать one apple, two apples — это many. А если нет, то much?' },
        { type: 'memo', memo: 'countable' },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ apples.', options: ['much', 'many', 'a lot of'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I drink ___ water.', options: ['much', 'many', 'a lot of'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ of toys (много, с любыми).', options: ['much', 'many', 'a lot'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много книг', words: ['I', 'have', 'many', 'books'], answer: ['I', 'have', 'many', 'books'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много воды', words: ['I', 'have', 'much', 'water'], answer: ['I', 'have', 'much', 'water'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Вопрос про количество: <b>How many?</b> для исчисляемых, <b>How much?</b> для неисчисляемых!' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Сколько у тебя яблок?', words: ['How', 'many', 'apples', 'do', 'you', 'have'], answer: ['How', 'many', 'apples', 'do', 'you', 'have'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Сколько у тебя воды?', words: ['How', 'much', 'water', 'do', 'you', 'have'], answer: ['How', 'much', 'water', 'do', 'you', 'have'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Сколько у тебя игрушек?', words: ['How', 'many', 'toys', 'do', 'you', 'have'], answer: ['How', 'many', 'toys', 'do', 'you', 'have'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня есть немного молока', words: ['I', 'have', 'some', 'milk'], answer: ['I', 'have', 'some', 'milk'] }
      ]
    },

    /* ================= УРОК 2 ================= */
    {
      id: 'g4_u2',
      title: 'Урок 2: Аэропорт. Как часто?',
      desc: 'Повторяем much/many. Учимся говорить, как часто мы что-то делаем (once a week, every day).',
      topics: ['🔁 Повторение: much/many', '🆕 Частота действий (once a week)', '❓ How often...?'],
      explain: ['present-simple', 'countable'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни в аэропорту. Они ждут свой рейс.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ water.', options: ['much', 'many'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Сколько у тебя книг?', words: ['How', 'many', 'books', 'do', 'you', 'have'], answer: ['How', 'many', 'books', 'do', 'you', 'have'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня много игрушек', words: ['I', 'have', 'many', 'toys'], answer: ['I', 'have', 'many', 'toys'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, ты часто летаешь на самолете? <b>How often do you fly?</b>' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I fly once a year!</b> (Я летаю один раз в год) Но я играю в футбол <b>three times a week</b> (три раза в неделю)!' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'choose', question: 'Как сказать «один раз в неделю»?', options: ['once a week', 'twice a week', 'three times a week'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как сказать «два раза в год»?', options: ['once a year', 'twice a year', 'three times a year'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играю в футбол два раза в неделю', words: ['I', 'play', 'football', 'twice', 'a', 'week'], answer: ['I', 'play', 'football', 'twice', 'a', 'week'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Она читает каждый день', words: ['She', 'reads', 'every', 'day'], answer: ['She', 'reads', 'every', 'day'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Как часто ты играешь в футбол?', words: ['How', 'often', 'do', 'you', 'play', 'football'], answer: ['How', 'often', 'do', 'you', 'play', 'football'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А теперь давай полетим! <b>I am flying to London now!</b>' },
        { type: 'task', kind: 'choose', question: 'Какое время используется со словом "now"?', options: ['Present Simple', 'Present Continuous'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мы летим в Лондон сейчас', words: ['We', 'are', 'flying', 'to', 'London', 'now'], answer: ['We', 'are', 'flying', 'to', 'London', 'now'] }
      ]
    },

    /* ================= УРОК 3 ================= */
    {
      id: 'g4_u3',
      title: 'Урок 3: Лондон: вчера и сегодня',
      desc: 'Повторяем частоту. Знакомимся с Present Perfect (когда действие уже случилось, и есть результат).',
      topics: ['🔁 Повторение: Частота', '🆕 Present Perfect (have/has + V3)', '❓ Вопросы Have you...?'],
      explain: ['present-perfect', 'irregulars'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни приземлились в Лондоне.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Как часто ты читаешь?', words: ['How', 'often', 'do', 'you', 'read'], answer: ['How', 'often', 'do', 'you', 'read'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играю два раза в неделю', words: ['I', 'play', 'twice', 'a', 'week'], answer: ['I', 'play', 'twice', 'a', 'week'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он летит сейчас', words: ['He', 'is', 'flying', 'now'], answer: ['He', 'is', 'flying', 'now'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Wow! <b>I have seen the Queen!</b> (Я только что увидел королеву!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Это Present Perfect. Мы используем его, когда действие закончилось, но результат важен сейчас. <b>Have/Has + 3-я форма глагола</b>.' },
        { type: 'memo', memo: 'present-perfect' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ finished my homework.', options: ['have', 'has', 'am'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ visited London.', options: ['have', 'has', 'is'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я был в Лондоне', words: ['I', 'have', 'been', 'to', 'London'], answer: ['I', 'have', 'been', 'to', 'London'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он увидел королеву', words: ['He', 'has', 'seen', 'the', 'Queen'], answer: ['He', 'has', 'seen', 'the', 'Queen'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Вопрос: <b>Have you seen?</b> Отрицание: <b>I haven\'t seen</b>.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты видел льва?', words: ['Have', 'you', 'seen', 'a', 'lion', 'Did'], answer: ['Have', 'you', 'seen', 'a', 'lion'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не был в Париже', words: ['I', "haven't", 'been', 'to', 'Paris', "didn't"], answer: ['I', "haven't", 'been', 'to', 'Paris'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она не закончила работу', words: ['She', "hasn't", 'finished', 'her', 'work'], answer: ['She', "hasn't", 'finished', 'her', 'work'] }
      ]
    },

    /* ================= УРОК 4 ================= */
    {
      id: 'g4_u4',
      title: 'Урок 4: Лондон: музей',
      desc: 'Повторяем Present Perfect. Учим неправильные глаголы в 3-й форме (V3) и собираем вопросы.',
      topics: ['🔁 Повторение: Present Perfect', '🆕 Неправильные глаголы (V3)', '❓ Сборка вопросов'],
      explain: ['present-perfect', 'irregulars'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни в королевском музее.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ finished my work.', options: ['have', 'has'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я был в Лондоне', words: ['I', 'have', 'been', 'to', 'London'], answer: ['I', 'have', 'been', 'to', 'London'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты видел короля?', words: ['Have', 'you', 'seen', 'the', 'king'], answer: ['Have', 'you', 'seen', 'the', 'king'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри, go → <b>went</b> (вчера) → <b>gone</b> (уже). See → <b>saw</b> → <b>seen</b>. Eat → <b>ate</b> → <b>eaten</b>.' },
        { type: 'memo', memo: 'irregulars' },
        { type: 'task', kind: 'choose', question: 'Какая 3-я форма у глагола eat?', options: ['ate', 'eaten', 'eating'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Какая 3-я форма у глагола go?', options: ['went', 'gone', 'going'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже поел', words: ['I', 'have', 'eaten'], answer: ['I', 'have', 'eaten'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он уже ушел', words: ['He', 'has', 'gone'], answer: ['He', 'has', 'gone'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты уже поел?', words: ['Have', 'you', 'eaten'], answer: ['Have', 'you', 'eaten'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она видела королеву', words: ['She', 'has', 'seen', 'the', 'Queen'], answer: ['She', 'has', 'seen', 'the', 'Queen'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я не был в музее', words: ['I', "haven't", 'been', 'to', 'the', 'museum'], answer: ['I', "haven't", 'been', 'to', 'the', 'museum'] }
      ]
    },

    /* ================= УРОК 5 ================= */
    {
      id: 'g4_u5',
      title: 'Урок 5: Париж: сейчас',
      desc: 'Повторяем Present Perfect. Учимся отличать его от Past Simple (результат сейчас vs вчера).',
      topics: ['🔁 Повторение: Present Perfect', '🆕 Present Perfect vs Past Simple', '❓ Маркеры Ever / Yesterday'],
      explain: ['present-perfect', 'past-simple'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни гуляют по Парижу прямо сейчас.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже поел', words: ['I', 'have', 'eaten'], answer: ['I', 'have', 'eaten'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты видел короля?', words: ['Have', 'you', 'seen', 'the', 'king'], answer: ['Have', 'you', 'seen', 'the', 'king'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она не ушла', words: ['She', "hasn't", 'gone'], answer: ['She', "hasn't", 'gone'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри! <b>I am looking at the Eiffel Tower now.</b> (Я смотрю на Эйфелеву башню сейчас)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'And <b>I have eaten a French croissant!</b> (А я уже съел французский круассан!)' },
        { type: 'memo', memo: 'present-perfect' },
        { type: 'task', kind: 'choose', question: 'Какое время используем со словом "now"?', options: ['Present Perfect', 'Present Continuous'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Какое время используем, если есть результат «уже»?', options: ['Present Perfect', 'Past Simple'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ a croissant yesterday.', options: ['have eaten', 'ate'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ a croissant. I am not hungry.', options: ['have eaten', 'ate'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мы гуляем сейчас', words: ['We', 'are', 'walking', 'now'], answer: ['We', 'are', 'walking', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже видел башню', words: ['I', 'have', 'seen', 'the', 'tower'], answer: ['I', 'have', 'seen', 'the', 'tower'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я был в музее', words: ['Yesterday', 'I', 'was', 'at', 'the', 'museum'], answer: ['Yesterday', 'I', 'was', 'at', 'the', 'museum'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я уже видел Эйфелеву башню', words: ['I', 'have', 'seen', 'the', 'Eiffel', 'Tower'], answer: ['I', 'have', 'seen', 'the', 'Eiffel', 'Tower'] }
      ]
    },

    /* ================= УРОК 6 ================= */
    {
      id: 'g4_u6',
      title: 'Урок 6: Париж: вчера',
      desc: 'Повторяем Past Simple. Учим слова-маркеры прошлого (yesterday, last week, ago).',
      topics: ['🔁 Повторение: Past Simple', '🆕 Маркеры (ago, last)', '❓ Сборка вопросов'],
      explain: ['past-simple'],
      scenes: [
        { type: 'story', text: 'Вечером Бобби и Луни вспоминают вчерашний день.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ to the museum yesterday.', options: ['go', 'went', 'have gone'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже видел башню', words: ['I', 'have', 'seen', 'the', 'tower'], answer: ['I', 'have', 'seen', 'the', 'tower'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он сейчас гуляет', words: ['He', 'is', 'walking', 'now'], answer: ['He', 'is', 'walking', 'now'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>Yesterday I went to the museum. I saw a lot of paintings.</b> (Вчера я ходил в музей. Я видел много картин.)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'В Past Simple есть четкие слова-маркеры: <b>yesterday</b> (вчера), <b>last week</b> (на прошлой неделе), <b>two days ago</b> (два дня назад).' },
        { type: 'memo', memo: 'past-simple' },
        { type: 'task', kind: 'choose', question: 'Какое слово означает «вчера»?', options: ['tomorrow', 'yesterday', 'now'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ to the park two days ago.', options: ['go', 'went', 'have gone'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я видел льва', words: ['Yesterday', 'I', 'saw', 'a', 'lion'], answer: ['Yesterday', 'I', 'saw', 'a', 'lion'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Она ходила в кино на прошлой неделе', words: ['She', 'went', 'to', 'the', 'cinema', 'last', 'week'], answer: ['She', 'went', 'to', 'the', 'cinema', 'last', 'week'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты был в музее вчера?', words: ['Were', 'you', 'at', 'the', 'museum', 'yesterday'], answer: ['Were', 'you', 'at', 'the', 'museum', 'yesterday'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он не пошел в школу вчера', words: ['He', "didn't", 'go', 'to', 'school', 'yesterday'], answer: ['He', "didn't", 'go', 'to', 'school', 'yesterday'] }
      ]
    },

    /* ================= УРОК 7 ================= */
    {
      id: 'g4_u7',
      title: 'Урок 7: Египет: пирамиды',
      desc: 'Повторяем Past Simple. Учим степени сравнения для коротких слов (bigger, the biggest).',
      topics: ['🔁 Повторение: Past Simple', '🆕 Степени сравнения (-er, -est)', '❓ Сборка предложений'],
      explain: ['comparatives', 'past-simple'],
      scenes: [
        { type: 'story', text: 'Следующая остановка — Египет! Древние пирамиды.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ in Egypt yesterday.', options: ['am', 'was', 'were'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я видел пирамиды', words: ['Yesterday', 'I', 'saw', 'the', 'pyramids'], answer: ['Yesterday', 'I', 'saw', 'the', 'pyramids'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Ты был в Египте?', words: ['Were', 'you', 'in', 'Egypt'], answer: ['Were', 'you', 'in', 'Egypt'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Пирамиды очень большие. Но давай сравним! <b>Big — bigger — the biggest.</b>' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'An elephant is big. A house is <b>bigger</b>. A pyramid is <b>the biggest!</b>' },
        { type: 'memo', memo: 'comparatives' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'An elephant is ___ than a cat.', options: ['big', 'bigger', 'the biggest'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'This is the ___ mountain.', options: ['big', 'bigger', 'biggest'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Слон больше кота', words: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'cat'], answer: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'cat'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это самый большой дом', words: ['This', 'is', 'the', 'biggest', 'house'], answer: ['This', 'is', 'the', 'biggest', 'house'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Кто самый высокий?', words: ['Who', 'is', 'the', 'tallest'], answer: ['Who', 'is', 'the', 'tallest'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Лев сильнее кота', words: ['A', 'lion', 'is', 'stronger', 'than', 'a', 'cat'], answer: ['A', 'lion', 'is', 'stronger', 'than', 'a', 'cat'] }
      ]
    },

    /* ================= УРОК 8 ================= */
    {
      id: 'g4_u8',
      title: 'Урок 8: Египет: пустыня',
      desc: 'Повторяем степени сравнения для коротких слов. Учим более / самый для длинных слов (more/most).',
      topics: ['🔁 Повторение: Степени (-er, -est)', '🆕 More / Most', '❓ Сборка предложений'],
      explain: ['comparatives'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни едут на верблюдах через пустыню.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'A giraffe is ___ than a horse.', options: ['tall', 'taller', 'tallest'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это самый большой пирамида', words: ['This', 'is', 'the', 'biggest', 'pyramid'], answer: ['This', 'is', 'the', 'biggest', 'pyramid'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Верблюд больше собаки', words: ['A', 'camel', 'is', 'bigger', 'than', 'a', 'dog'], answer: ['A', 'camel', 'is', 'bigger', 'than', 'a', 'dog'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри, пустыня очень красивая. Но если слово длинное (beautiful), мы не добавляем -er. Говорим <b>more beautiful</b> (более красивая) и <b>the most beautiful</b> (самая красивая).' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Oh! This is the <b>most interesting</b> trip! (Самое интересное путешествие!)' },
        { type: 'memo', memo: 'comparatives' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'This book is ___ interesting.', options: ['more', 'most', 'much'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'This is the ___ beautiful flower.', options: ['more', 'most', 'much'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это более интересная книга', words: ['This', 'is', 'a', 'more', 'interesting', 'book'], answer: ['This', 'is', 'a', 'more', 'interesting', 'book'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это самый красивый цветок', words: ['This', 'is', 'the', 'most', 'beautiful', 'flower'], answer: ['This', 'is', 'the', 'most', 'beautiful', 'flower'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что самое интересное?', words: ['What', 'is', 'the', 'most', 'interesting'], answer: ['What', 'is', 'the', 'most', 'interesting'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Это самое красивое место', words: ['This', 'is', 'the', 'most', 'beautiful', 'place'], answer: ['This', 'is', 'the', 'most', 'beautiful', 'place'] }
      ]
    },

    /* ================= УРОК 9 ================= */
    {
      id: 'g4_u9',
      title: 'Урок 9: Африка: сафари',
      desc: 'Повторяем Present Perfect. Учимся спрашивать «Ты когда-нибудь видел...?» (Have you ever...?)',
      topics: ['🔁 Повторение: Present Perfect', '🆕 Ever / Never', '❓ Have you ever...?'],
      explain: ['present-perfect'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни на сафари в Африке!' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это самый красивый лев', words: ['This', 'is', 'the', 'most', 'beautiful', 'lion'], answer: ['This', 'is', 'the', 'most', 'beautiful', 'lion'] },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'This book is ___ interesting.', options: ['more', 'most'], answer: 0 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он больше кота', words: ['He', 'is', 'bigger', 'than', 'a', 'cat'], answer: ['He', 'is', 'bigger', 'than', 'a', 'cat'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, <b>Have you ever seen a lion?</b> (Ты когда-нибудь видел льва?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>Yes, I have.</b> I have seen a lion! But I <b>have never seen</b> a kangaroo. (Я никогда не видел кенгуру)' },
        { type: 'memo', memo: 'present-perfect' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Я никогда не видел кита»?', options: ['I never saw a whale', "I have never seen a whale", "I haven't never seen a whale"], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь видел слона?', words: ['Have', 'you', 'ever', 'seen', 'an', 'elephant'], answer: ['Have', 'you', 'ever', 'seen', 'an', 'elephant'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь был в Африке?', words: ['Have', 'you', 'ever', 'been', 'to', 'Africa'], answer: ['Have', 'you', 'ever', 'been', 'to', 'Africa'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я никогда не видел зебру', words: ['I', 'have', 'never', 'seen', 'a', 'zebra'], answer: ['I', 'have', 'never', 'seen', 'a', 'zebra'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не видел жирафа', words: ['I', "haven't", 'seen', 'a', 'giraffe'], answer: ['I', "haven't", 'seen', 'a', 'giraffe'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Ты когда-нибудь видел тигра?', words: ['Have', 'you', 'ever', 'seen', 'a', 'tiger'], answer: ['Have', 'you', 'ever', 'seen', 'a', 'tiger'] }
      ]
    },

    /* ================= УРОК 10 ================= */
    {
      id: 'g4_u10',
      title: 'Урок 10: Африка: профессии',
      desc: 'Повторяем все времена. Учим профессии и говорим, кем мы хотим стать.',
      topics: ['🔁 Повторение: 4 времени', '🆕 Профессии', '❓ What do you want to be?'],
      explain: ['tenses', 'present-simple'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни встретили местных жителей и узнали об их работе.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь видел льва?', words: ['Have', 'you', 'ever', 'seen', 'a', 'lion'], answer: ['Have', 'you', 'ever', 'seen', 'a', 'lion'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я никогда не видел кита', words: ['I', 'have', 'never', 'seen', 'a', 'whale'], answer: ['I', 'have', 'never', 'seen', 'a', 'whale'] },
        { type: 'task', kind: 'choose', question: 'Какое время для «каждый день»?', options: ['Present Simple', 'Present Continuous', 'Past Simple'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Кем ты хочешь стать, Бобби? <b>What do you want to be?</b>' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I want to be a doctor!</b> (Я хочу быть врачом). А ты, Луни?' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'I want to be a <b>teacher</b>! (учитель) Или a <b>pilot</b>! (пилот) Or a <b>driver</b>! (водитель)' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'wp', word: 'Doctor', ipa: '[ˈdɒktə]', ruRead: 'доктэ', options: ['👨‍⚕️', '👩‍🏫', '👨‍✈️'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Teacher', ipa: '[ˈtiːtʃə]', ruRead: 'тичэ', options: ['👨‍⚕️', '👩‍🏫', '👨‍✈️'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Pilot', ipa: '[ˈpaɪlət]', ruRead: 'пайлот', options: ['👨‍⚕️', '👩‍🏫', '👨‍✈️'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Кем ты хочешь стать?', words: ['What', 'do', 'you', 'want', 'to', 'be'], answer: ['What', 'do', 'you', 'want', 'to', 'be'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Я хочу быть врачом', words: ['I', 'want', 'to', 'be', 'a', 'doctor'], answer: ['I', 'want', 'to', 'be', 'a', 'doctor'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Она работает в школе', words: ['She', 'works', 'at', 'school'], answer: ['She', 'works', 'at', 'school'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он хочет быть пилотом', words: ['He', 'wants', 'to', 'be', 'a', 'pilot'], answer: ['He', 'wants', 'to', 'be', 'a', 'pilot'] }
      ]
    },
    /* ================= УРОК 11 ================= */
    {
      id: 'g4_u11',
      title: 'Урок 11: Америка. Космический музей',
      desc: 'Повторяем Present Perfect. Учимся рассказывать о том, что мы уже видели (результат сейчас).',
      topics: ['🔁 Повторение: Present Perfect', '🚀 Космос', '❓ Сборка вопросов Have you...?'],
      explain: ['present-perfect', 'irregulars'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни прилетели в Нью-Йорк. Они сразу отправились в Космический музей.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ finished my work.', options: ['have', 'has', 'am'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже поел', words: ['I', 'have', 'eaten'], answer: ['I', 'have', 'eaten'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она уже ушла', words: ['She', 'has', 'gone'], answer: ['She', 'has', 'gone'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Wow! <b>I have seen a real rocket!</b> (Я увидел настоящую ракету!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And I <b>have never seen a UFO!</b> (Я никогда не видел НЛО!)' },
        { type: 'memo', memo: 'present-perfect' },
        { type: 'task', kind: 'wp', word: 'Rocket', ipa: '[ˈrɒkɪt]', ruRead: 'рокет', options: ['🚀', '🛸', '🌙'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'UFO', ipa: '[ˌjuːefˈəʊ]', ruRead: 'ю-эф-оу', options: ['🚀', '🛸', '🌙'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Moon', ipa: '[muːn]', ruRead: 'мун', options: ['🚀', '🛸', '🌙'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Star', ipa: '[stɑː]', ruRead: 'ста', options: ['⭐', '🛸', '🌙'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже видел ракету', words: ['I', 'have', 'seen', 'a', 'rocket'], answer: ['I', 'have', 'seen', 'a', 'rocket'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я никогда не видел НЛО', words: ['I', 'have', 'never', 'seen', 'a', 'UFO'], answer: ['I', 'have', 'never', 'seen', 'a', 'UFO'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь видел звезду?', words: ['Have', 'you', 'ever', 'seen', 'a', 'star'], answer: ['Have', 'you', 'ever', 'seen', 'a', 'star'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он уже был на Луне', words: ['He', 'has', 'been', 'to', 'the', 'Moon'], answer: ['He', 'has', 'been', 'to', 'the', 'Moon'] }
      ]
    },

    /* ================= УРОК 12 ================= */
    {
      id: 'g4_u12',
      title: 'Урок 12: Америка. Профессии',
      desc: 'Повторяем Present Simple. Учимся рассказывать, кем работают люди (he/she works).',
      topics: ['🔁 Повторение: Present Simple', '👩‍🏫 Профессии', '❓ Вопросы What does he do?'],
      explain: ['present-simple', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни гуляют по Нью-Йорку и видят разных людей.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже видел ракету', words: ['I', 'have', 'seen', 'a', 'rocket'], answer: ['I', 'have', 'seen', 'a', 'rocket'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь был в Нью-Йорке?', words: ['Have', 'you', 'ever', 'been', 'to', 'New', 'York'], answer: ['Have', 'you', 'ever', 'been', 'to', 'New', 'York'] },
        { type: 'task', kind: 'wp', word: 'UFO', ipa: '[ˌjuːefˈəʊ]', ruRead: 'ю-эф-оу', options: ['🚀', '🛸', '🌙'], answer: 1 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри, это <b>a doctor</b> (врач). <b>She works at the hospital.</b> (Она работает в больнице)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'And that is <b>a teacher</b> (учитель). <b>He works at school!</b>' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'wp', word: 'Doctor', ipa: '[ˈdɒktə]', ruRead: 'доктэ', options: ['👨‍⚕️', '👩‍🏫', '👨‍✈️'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Teacher', ipa: '[ˈtiːtʃə]', ruRead: 'тичэ', options: ['👨‍⚕️', '👩‍🏫', '👨‍✈️'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Pilot', ipa: '[ˈpaɪlət]', ruRead: 'пайлот', options: ['👨‍⚕️', '👩‍🏫', '👨‍✈️'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он работает в школе', words: ['He', 'works', 'at', 'school'], answer: ['He', 'works', 'at', 'school'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Она работает в больнице', words: ['She', 'works', 'at', 'the', 'hospital'], answer: ['She', 'works', 'at', 'the', 'hospital'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Кем он работает?', words: ['What', 'does', 'he', 'do'], answer: ['What', 'does', 'he', 'do'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Где она работает?', words: ['Where', 'does', 'she', 'work'], answer: ['Where', 'does', 'she', 'work'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мой папа — пилот', words: ['My', 'dad', 'is', 'a', 'pilot'], answer: ['My', 'dad', 'is', 'a', 'pilot'] }
      ]
    },

    /* ================= УРОК 13 ================= */
    {
      id: 'g4_u13',
      title: 'Урок 13: Домой. Чувства',
      desc: 'Повторяем все времена. Учимся говорить о своих эмоциях в настоящем, прошлом и с результатом.',
      topics: ['🔁 Повторение: все времена', '😊 Чувства', '❓ How do you feel?'],
      explain: ['tenses', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни летят домой. Они делятся впечатлениями от поездки.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ at school every day.', options: ['works', 'is working', 'worked'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже видел Нью-Йорк', words: ['I', 'have', 'seen', 'New', 'York'], answer: ['I', 'have', 'seen', 'New', 'York'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он работает пилотом', words: ['He', 'works', 'as', 'a', 'pilot'], answer: ['He', 'works', 'as', 'a', 'pilot'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I am happy now!</b> (Я счастлив сейчас!) <b>I was sad</b> (я был грустным), когда уезжал. <b>It has been a great trip!</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'You are <b>tired</b> (уставший), Bobby! And I am <b>hungry</b> (голодный)!' },
        { type: 'memo', memo: 'tenses' },
        { type: 'task', kind: 'wp', word: 'Happy', ipa: '[ˈhæpi]', ruRead: 'хэппи', options: ['😊', '😢', '😠'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Sad', ipa: '[sæd]', ruRead: 'сэд', options: ['😊', '😢', '😠'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Angry', ipa: '[ˈæŋɡri]', ruRead: 'энгри', options: ['😊', '😢', '😠'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Tired', ipa: '[ˈtaɪəd]', ruRead: 'тайед', options: ['😴', '😢', '😠'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Сейчас я счастлив', words: ['I', 'am', 'happy', 'now'], answer: ['I', 'am', 'happy', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я был грустным', words: ['Yesterday', 'I', 'was', 'sad'], answer: ['Yesterday', 'I', 'was', 'sad'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Как ты себя чувствуешь?', words: ['How', 'do', 'you', 'feel'], answer: ['How', 'do', 'you', 'feel'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты устал?', words: ['Are', 'you', 'tired'], answer: ['Are', 'you', 'tired'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он голоден', words: ['He', 'is', 'hungry'], answer: ['He', 'is', 'hungry'] }
      ]
    },

    /* ================= УРОК 14 ================= */
    {
      id: 'g4_u14',
      title: 'Урок 14: Домой. Рассказ о путешествии',
      desc: 'Повторяем Past Simple и Present Perfect. Собираем рассказ о поездке.',
      topics: ['🔁 Повторение: Past Simple', '✈️ Путешествие', '❓ Сборка вопросов'],
      explain: ['past-simple', 'present-perfect', 'irregulars'],
      scenes: [
        { type: 'story', text: 'Они уже дома. Бобби рассказывает маме про поездку.' },
        { type: 'task', kind: 'wp', word: 'Happy', ipa: '[ˈhæpi]', ruRead: 'хэппи', options: ['😊', '😢', '😠'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я был грустным', words: ['I', 'was', 'sad'], answer: ['I', 'was', 'sad'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Сейчас я счастлив', words: ['I', 'am', 'happy', 'now'], answer: ['I', 'am', 'happy', 'now'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I travelled by plane.</b> (Я путешествовал на самолете) <b>I saw many animals.</b> (Я видел много животных)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And <b>we have travelled a lot!</b> (И мы много путешествовали!) <b>We have visited 5 countries!</b>' },
        { type: 'memo', memo: 'present-perfect' },
        { type: 'task', kind: 'wp', word: 'Airplane', ipa: '[ˈeəpleɪn]', ruRead: 'эрплейн', options: ['✈️', '🚂', '🚗'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Train', ipa: '[treɪn]', ruRead: 'трейн', options: ['✈️', '🚂', '🚗'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Car', ipa: '[kɑː]', ruRead: 'ка', options: ['✈️', '🚂', '🚗'], answer: 2 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'We ___ many animals yesterday.', options: ['see', 'saw', 'have seen'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'We ___ 5 countries. We are home now.', options: ['visited', 'have visited'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мы путешествовали на самолете', words: ['We', 'travelled', 'by', 'plane'], answer: ['We', 'travelled', 'by', 'plane'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мы уже посетили много стран', words: ['We', 'have', 'visited', 'many', 'countries'], answer: ['We', 'have', 'visited', 'many', 'countries'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь летал на самолете?', words: ['Have', 'you', 'ever', 'flown', 'a', 'plane'], answer: ['Have', 'you', 'ever', 'flown', 'a', 'plane'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я видел льва вчера', words: ['I', 'saw', 'a', 'lion', 'yesterday'], answer: ['I', 'saw', 'a', 'lion', 'yesterday'] }
      ]
    },

    /* ================= УРОК 15 ================= */
    {
      id: 'g4_u15',
      title: 'Урок 15: Планы на будущее',
      desc: 'Повторяем времена. Учимся говорить о планах на будущее (I am going to visit).',
      topics: ['🔁 Повторение: 4 времени', '🔮 Планы', '🆕 I am going to...'],
      explain: ['present-continuous', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни отдыхают дома и строят планы на следующее лето.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я видел льва вчера', words: ['I', 'saw', 'a', 'lion', 'yesterday'], answer: ['I', 'saw', 'a', 'lion', 'yesterday'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мы уже посетили 5 стран', words: ['We', 'have', 'visited', '5', 'countries'], answer: ['We', 'have', 'visited', '5', 'countries'] },
        { type: 'task', kind: 'wp', word: 'Car', ipa: '[kɑː]', ruRead: 'ка', options: ['✈️', '🚂', '🚗'], answer: 2 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Next summer <b>I am going to visit my grandma!</b> (Следующим летом я собираюсь навестить бабушку)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And I <b>am going to sleep a lot!</b> (И я собираюсь много спать!)' },
        { type: 'memo', memo: 'present-continuous' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Я собираюсь поехать»?', options: ['I go', 'I am going to go', 'I went'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я собираюсь навестить бабушку', words: ['I', 'am', 'going', 'to', 'visit', 'my', 'grandma'], answer: ['I', 'am', 'going', 'to', 'visit', 'my', 'grandma'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он собирается играть в футбол', words: ['He', 'is', 'going', 'to', 'play', 'football'], answer: ['He', 'is', 'going', 'to', 'play', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты собираешься делать?', words: ['What', 'are', 'you', 'going', 'to', 'do'], answer: ['What', 'are', 'you', 'going', 'to', 'do'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты собираешься спать?', words: ['Are', 'you', 'going', 'to', 'sleep'], answer: ['Are', 'you', 'going', 'to', 'sleep'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мы собираемся посетить Лондон', words: ['We', 'are', 'going', 'to', 'visit', 'London'], answer: ['We', 'are', 'going', 'to', 'visit', 'London'] }
      ]
    },

    /* ================= УРОК 16 ================= */
    {
      id: 'g4_u16',
      title: 'Урок 16: В школе. Рассказ друзьям',
      desc: 'Повторяем все четыре времени. Учимся рассказывать о прошлом и настоящем.',
      topics: ['🔁 Повторение: все времена', '🏫 Школа', '❓ Сборка вопросов'],
      explain: ['tenses', 'present-perfect', 'past-simple'],
      scenes: [
        { type: 'story', text: 'Первое сентября. Бобби вернулся в школу и рассказывает друзьям о поездке.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я собираюсь навестить бабушку', words: ['I', 'am', 'going', 'to', 'visit', 'my', 'grandma'], answer: ['I', 'am', 'going', 'to', 'visit', 'my', 'grandma'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты собираешься делать?', words: ['What', 'are', 'you', 'going', 'to', 'do'], answer: ['What', 'are', 'you', 'going', 'to', 'do'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он собирается спать', words: ['He', 'is', 'going', 'to', 'sleep'], answer: ['He', 'is', 'going', 'to', 'sleep'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I have a lot of stories!</b> (У меня много историй!) <b>I have seen the Queen!</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And <b>we travelled by plane</b> (мы путешествовали самолетом). <b>It was great!</b> (Это было здорово!)' },
        { type: 'memo', memo: 'tenses' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ to London last year.', options: ['go', 'went', 'have gone'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ the Queen. I remember it.', options: ['saw', 'have seen'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'Look! He ___ football now.', options: ['plays', 'is playing'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много историй', words: ['I', 'have', 'a', 'lot', 'of', 'stories'], answer: ['I', 'have', 'a', 'lot', 'of', 'stories'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это было здорово', words: ['It', 'was', 'great'], answer: ['It', 'was', 'great'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Где ты был прошлым летом?', words: ['Where', 'were', 'you', 'last', 'summer'], answer: ['Where', 'were', 'you', 'last', 'summer'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я уже сделал домашнюю работу', words: ['I', 'have', 'done', 'my', 'homework'], answer: ['I', 'have', 'done', 'my', 'homework'] }
      ]
    },

    /* ================= УРОК 17 ================= */
    {
      id: 'g4_u17',
      title: 'Урок 17: Проект «Мои путешествия»',
      desc: 'Повторяем все времена. Учимся делать проект и задавать вопросы о хобби.',
      topics: ['🔁 Повторение: все времена', '📚 Проект', '❓ Вопросы What do you do?'],
      explain: ['tenses', 'present-continuous', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Учитель дал задание: сделать проект о своих путешествиях.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже сделал домашнюю работу', words: ['I', 'have', 'done', 'my', 'homework'], answer: ['I', 'have', 'done', 'my', 'homework'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Где ты был прошлым летом?', words: ['Where', 'were', 'you', 'last', 'summer'], answer: ['Where', 'were', 'you', 'last', 'summer'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он уже видел королеву', words: ['He', 'has', 'seen', 'the', 'Queen'], answer: ['He', 'has', 'seen', 'the', 'Queen'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Now <b>I am making a project</b> (сейчас я делаю проект). I have many photos!' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, <b>What do you usually do</b> for a project? (Что ты обычно делаешь для проекта?)' },
        { type: 'memo', memo: 'present-continuous' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Сейчас я делаю проект', words: ['I', 'am', 'making', 'a', 'project', 'now'], answer: ['I', 'am', 'making', 'a', 'project', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много фотографий', words: ['I', 'have', 'many', 'photos'], answer: ['I', 'have', 'many', 'photos'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты обычно делаешь?', words: ['What', 'do', 'you', 'usually', 'do'], answer: ['What', 'do', 'you', 'usually', 'do'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь делал проект?', words: ['Have', 'you', 'ever', 'made', 'a', 'project'], answer: ['Have', 'you', 'ever', 'made', 'a', 'project'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я обычно читаю книги', words: ['I', 'usually', 'read', 'books'], answer: ['I', 'usually', 'read', 'books'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он сейчас играет в футбол', words: ['He', 'is', 'playing', 'football', 'now'], answer: ['He', 'is', 'playing', 'football', 'now'] }
      ]
    },

    /* ================= УРОК 18 ================= */
    {
      id: 'g4_u18',
      title: 'Урок 18: Степени сравнения. Проверка',
      desc: 'Повторяем Much/Many и степени сравнения (bigger, the biggest, more interesting).',
      topics: ['🔁 Повторение: Степени сравнения', '🆕 Much / Many', '❓ Сборка предложений'],
      explain: ['comparatives', 'countable'],
      scenes: [
        { type: 'story', text: 'Учитель проверяет знания Бобби о сравнении предметов.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты обычно делаешь?', words: ['What', 'do', 'you', 'usually', 'do'], answer: ['What', 'do', 'you', 'usually', 'do'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Сейчас я делаю проект', words: ['I', 'am', 'making', 'a', 'project'], answer: ['I', 'am', 'making', 'a', 'project'] },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'This book is ___ interesting.', options: ['more', 'most'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, сравни. This book is interesting. But this book is <b>more interesting</b>. And this one is <b>the most interesting</b>!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I have <b>many books</b>, but I have <b>much water</b> in my bag!' },
        { type: 'memo', memo: 'comparatives' },
        { type: 'memo', memo: 'countable' },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ books.', options: ['much', 'many'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ water.', options: ['much', 'many'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'This is the ___ interesting book.', options: ['more', 'most'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это самая интересная книга', words: ['This', 'is', 'the', 'most', 'interesting', 'book'], answer: ['This', 'is', 'the', 'most', 'interesting', 'book'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много книг', words: ['I', 'have', 'many', 'books'], answer: ['I', 'have', 'many', 'books'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много воды', words: ['I', 'have', 'much', 'water'], answer: ['I', 'have', 'much', 'water'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Слон больше кота', words: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'cat'], answer: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'cat'] }
      ]
    },

    /* ================= УРОК 19 ================= */
    {
      id: 'g4_u19',
      title: 'Урок 19: Слова-маркеры',
      desc: 'Повторяем все времена и их слова-маркеры (yesterday, now, usually, ever).',
      topics: ['🔁 Повторение: Маркеры времен', '🆕 Слова-подсказки', '❓ Сборка предложений'],
      explain: ['tenses', 'present-perfect'],
      scenes: [
        { type: 'story', text: 'Луни устроил Бобби экзамен на знание слов-подсказок.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ books.', options: ['much', 'many'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это самая интересная книга', words: ['This', 'is', 'the', 'most', 'interesting', 'book'], answer: ['This', 'is', 'the', 'most', 'interesting', 'book'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня много воды', words: ['I', 'have', 'much', 'water'], answer: ['I', 'have', 'much', 'water'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри: <b>usually</b> (обычно) — Present Simple. <b>now</b> (сейчас) — Present Continuous. <b>yesterday</b> (вчера) — Past Simple. <b>ever</b> (когда-нибудь) — Present Perfect.' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I usually play. I am playing now. I played yesterday. I have played today! Wow!' },
        { type: 'memo', memo: 'tenses' },
        { type: 'task', kind: 'choose', question: 'Какое время у слова "yesterday"?', options: ['Present Simple', 'Present Continuous', 'Past Simple', 'Present Perfect'], answer: 2 },
        { type: 'task', kind: 'choose', question: 'Какое время у слова "now"?', options: ['Present Simple', 'Present Continuous', 'Past Simple', 'Present Perfect'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Какое время у слова "usually"?', options: ['Present Simple', 'Present Continuous', 'Past Simple', 'Present Perfect'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Какое время у слова "ever"?', options: ['Present Simple', 'Present Continuous', 'Past Simple', 'Present Perfect'], answer: 3 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я обычно играю', words: ['I', 'usually', 'play'], answer: ['I', 'usually', 'play'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играю сейчас', words: ['I', 'am', 'playing', 'now'], answer: ['I', 'am', 'playing', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играл вчера', words: ['I', 'played', 'yesterday'], answer: ['I', 'played', 'yesterday'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Ты когда-нибудь играл?', words: ['Have', 'you', 'ever', 'played'], answer: ['Have', 'you', 'ever', 'played'] }
      ]
    },

    /* ================= УРОК 20 ================= */
    {
      id: 'g4_u20',
      title: 'Урок 20: Финал. Луни прощается',
      desc: 'Большое повторение всего курса 4 класса. Финал кругосветного путешествия!',
      topics: ['🔁 Повторение: ВСЁ из 4 класса', '🎉 Выпускной', '👋 Прощания'],
      explain: ['tenses', 'present-perfect', 'comparatives'],
      scenes: [
        { type: 'story', text: 'Последний урок в году. Бобби и Луни завершают путешествие.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я уже видел королеву', words: ['I', 'have', 'seen', 'the', 'Queen'], answer: ['I', 'have', 'seen', 'the', 'Queen'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты когда-нибудь был в Лондоне?', words: ['Have', 'you', 'ever', 'been', 'to', 'London'], answer: ['Have', 'you', 'ever', 'been', 'to', 'London'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это самый большой музей', words: ['This', 'is', 'the', 'biggest', 'museum'], answer: ['This', 'is', 'the', 'biggest', 'museum'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера мы ходили в парк', words: ['Yesterday', 'we', 'went', 'to', 'the', 'park'], answer: ['Yesterday', 'we', 'went', 'to', 'the', 'park'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Сейчас я делаю проект', words: ['I', 'am', 'making', 'a', 'project', 'now'], answer: ['I', 'am', 'making', 'a', 'project', 'now'] },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ to Egypt last year.', options: ['go', 'went', 'have gone'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ her homework already.', options: ['did', 'has done'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ apples.', options: ['much', 'many'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ water.', options: ['much', 'many'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Airplane', ipa: '[ˈeəpleɪn]', ruRead: 'эрплейн', options: ['✈️', '🚂', '🚗'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Happy', ipa: '[ˈhæpi]', ruRead: 'хэппи', options: ['😊', '😢', '😠'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Rocket', ipa: '[ˈrɒkɪt]', ruRead: 'рокет', options: ['🚀', '🛸', '🌙'], answer: 0 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я собираюсь навестить бабушку', words: ['I', 'am', 'going', 'to', 'visit', 'my', 'grandma'], answer: ['I', 'am', 'going', 'to', 'visit', 'my', 'grandma'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она уже сделала проект', words: ['She', 'has', 'done', 'the', 'project'], answer: ['She', 'has', 'done', 'the', 'project'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Вчера я был счастлив', words: ['Yesterday', 'I', 'was', 'happy'], answer: ['Yesterday', 'I', 'was', 'happy'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, ты прошел огромный путь! Ты знаешь 4 времени, умеешь сравнивать и задавать вопросы. Я очень горжусь тобой!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Спасибо, Луни! <b>It has been a great journey!</b> (Это было отличное путешествие!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: '<b>Goodbye, Bobby! See you soon!</b> (Гудбай, Бобби! Скоро увидимся!) 🐱💙 Ты готов к новым вершинам!' }
      ]
    }
  ]
};