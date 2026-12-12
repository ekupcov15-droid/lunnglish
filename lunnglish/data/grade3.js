window.LESSONS = window.LESSONS || {};
window.LESSONS.grade3 = {
  id: 'grade3', title: '3 класс', subtitle: 'Школьная неделя: сейчас или каждый день?', emoji: '🏫',
  lessons: [
    /* ================= УРОК 1 ================= */
    {
      id: 'g3_u1',
      title: 'Урок 1: Первое сентября',
      desc: 'Повторяем Present Simple и He/She likes. Учим школьные предметы и принадлежности.',
      topics: ['🔁 Повторение: Present Simple', '🎒 Школьные предметы', '❓ Вопросы Do/Does'],
      explain: ['present-simple', 'svo'],
      scenes: [
        { type: 'story', text: '1 сентября. Бобби снова в школе. Луни ждет его у входа.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я хожу в школу каждый день', words: ['I', 'go', 'to', 'school', 'every', 'day'], answer: ['I', 'go', 'to', 'school', 'every', 'day'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь футбол?', words: ['Do', 'you', 'like', 'football'], answer: ['Do', 'you', 'like', 'football'] },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ milk.', options: ['like', 'likes'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он играет каждый день', words: ['He', 'plays', 'every', 'day'], answer: ['He', 'plays', 'every', 'day'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Какой у тебя сегодня первый урок? <b>Maths</b> (математика)?' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'No! First I have <b>English</b> (английский), then <b>Art</b> (рисование) and <b>Music</b> (музыка)!' },
        { type: 'memo', memo: 'svo' },
        { type: 'task', kind: 'wp', word: 'Pencil', ipa: '[ˈpensl]', ruRead: 'пенсл', options: ['✏️', '📚', '🎒'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Book', ipa: '[bʊk]', ruRead: 'бук', options: ['✏️', '📚', '🎒'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Bag', ipa: '[bæɡ]', ruRead: 'бэг', options: ['✏️', '📚', '🎒'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Watch', ipa: '[wɒtʃ]', ruRead: 'вотч', options: ['⌚', '📚', '🎒'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть карандаш', words: ['I', 'have', 'a', 'pencil', 'book'], answer: ['I', 'have', 'a', 'pencil'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Она имеет книгу', words: ['She', 'has', 'a', 'book', 'have'], answer: ['She', 'has', 'a', 'book'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть рюкзак?', words: ['Do', 'you', 'have', 'a', 'bag', 'does'], answer: ['Do', 'you', 'have', 'a', 'bag'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я люблю английский', words: ['I', 'like', 'English'], answer: ['I', 'like', 'English'] }
      ]
    },

    /* ================= УРОК 2 ================= */
    {
      id: 'g3_u2',
      title: 'Урок 2: Что ты делаешь сейчас?',
      desc: 'Повторяем школьные слова. Учим Present Continuous (действия прямо сейчас).',
      topics: ['🔁 Повторение: Present Simple', '🆕 Present Continuous (сейчас)', '❓ Вопросы Am/Is/Are + ing'],
      explain: ['present-continuous'],
      scenes: [
        { type: 'story', text: 'Урок английского. Учитель спрашивает детей.' },
        { type: 'task', kind: 'wp', word: 'Pencil', ipa: '[ˈpensl]', ruRead: 'пенсл', options: ['✏️', '📚', '🎒'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть книга?', words: ['Do', 'you', 'have', 'a', 'book'], answer: ['Do', 'you', 'have', 'a', 'book'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он любит музыку', words: ['He', 'likes', 'music', 'like'], answer: ['He', 'likes', 'music'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! Дети <b>are reading</b> (читают) прямо сейчас! А Бобби <b>is writing</b> (пишет)!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I am writing in my notebook! (ай эм райтин — я пишу) Это происходит прямо сейчас!' },
        { type: 'memo', memo: 'present-continuous' },
        { type: 'task', kind: 'choose', question: 'Если действие происходит прямо сейчас, какое это время?', options: ['Present Simple', 'Present Continuous', 'Past Simple'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ reading.', options: ['am', 'is', 'are'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'We ___ playing.', options: ['am', 'is', 'are'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я пишу сейчас', words: ['I', 'am', 'writing', 'now', 'read'], answer: ['I', 'am', 'writing', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Они читают книгу', words: ['They', 'are', 'reading', 'a', 'book', 'write'], answer: ['They', 'are', 'reading', 'a', 'book'] },
        
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>Are you drawing?</b> (Ты рисуешь?) Отрицание: <b>I am not drawing</b> (Я не рисую).' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Он играет?', words: ['Is', 'he', 'playing', 'do'], answer: ['Is', 'he', 'playing'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Она не спит', words: ['She', 'is', 'not', 'sleeping', "isn't"], answer: ['She', 'is', 'not', 'sleeping'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мы играем в футбол сейчас', words: ['We', 'are', 'playing', 'football', 'now'], answer: ['We', 'are', 'playing', 'football', 'now'] }
      ]
    },

    /* ================= УРОК 3 ================= */
    {
      id: 'g3_u3',
      title: 'Урок 3: Урок рисования (Сейчас или обычно?)',
      desc: 'Повторяем Present Continuous. Сравниваем его с Present Simple.',
      topics: ['🔁 Повторение: Present Continuous', '🆕 Present Simple vs Continuous', '❓ Маркеры Now / Every day'],
      explain: ['present-simple', 'present-continuous'],
      scenes: [
        { type: 'story', text: 'Урок ИЗО. Дети рисуют.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'He ___ reading now.', options: ['is', 'are', 'am'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Она рисует сейчас', words: ['She', 'is', 'drawing', 'now'], answer: ['She', 'is', 'drawing', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты пишешь?', words: ['Are', 'you', 'writing'], answer: ['Are', 'you', 'writing'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I draw every day.</b> (Я рисую каждый день). But <b>today I am drawing a big house!</b> (но сегодня я рисую большой дом!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни: если есть слово <b>every day</b> (каждый день) — это Simple. Если <b>now</b> (сейчас) — это Continuous!' },
        { type: 'memo', memo: 'present-continuous' },
        { type: 'task', kind: 'wp', word: 'Flower', ipa: '[ˈflaʊə]', ruRead: 'флауэ', options: ['🌸', '🏠', '✏️'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I usually ___ TV.', options: ['watch', 'am watching'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'Look! He ___ TV.', options: ['watches', 'is watching'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ to school every day.', options: ['goes', 'is going'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играю в футбол каждый день', words: ['I', 'play', 'football', 'every', 'day', 'now'], answer: ['I', 'play', 'football', 'every', 'day'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играю в футбол сейчас', words: ['I', 'am', 'playing', 'football', 'now', 'every'], answer: ['I', 'am', 'playing', 'football', 'now'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он читает книгу сейчас', words: ['He', 'is', 'reading', 'a', 'book', 'now'], answer: ['He', 'is', 'reading', 'a', 'book', 'now'] }
      ]
    },

    /* ================= УРОК 4 ================= */
    {
      id: 'g3_u4',
      title: 'Урок 4: Специальные вопросы',
      desc: 'Повторяем разницу времен. Учимся задавать вопросы со словами What, Where, When.',
      topics: ['🔁 Повторение: Simple vs Continuous', '🆕 Специальные вопросы', '❓ What / Where / When'],
      explain: ['whQuestions', 'present-continuous'],
      scenes: [
        { type: 'story', text: 'Луни решил проверить, как Бобби понял тему.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ to school every day.', options: ['goes', 'is going'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Они играют сейчас', words: ['They', 'are', 'playing', 'now'], answer: ['They', 'are', 'playing', 'now'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я обычно читаю вечером', words: ['I', 'usually', 'read', 'in', 'the', 'evening'], answer: ['I', 'usually', 'read', 'in', 'the', 'evening'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Чтобы узнать что-то конкретное, мы ставим вопросительное слово в начало: <b>What</b> (что), <b>Where</b> (где), <b>When</b> (когда).' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>What are you doing?</b> (Что ты делаешь?) <b>Where is he going?</b> (Куда он идет?)' },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты делаешь?', words: ['What', 'are', 'you', 'doing', 'is'], answer: ['What', 'are', 'you', 'doing'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Где он играет?', words: ['Where', 'is', 'he', 'playing', 'do'], answer: ['Where', 'is', 'he', 'playing'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Когда она читает?', words: ['When', 'does', 'she', 'read', 'do'], answer: ['When', 'does', 'she', 'read'] },
        { type: 'task', kind: 'choose', question: 'Какое слово значит «Где?»', options: ['What', 'Where', 'When'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Что он делает сейчас?', words: ['What', 'is', 'he', 'doing', 'now'], answer: ['What', 'is', 'he', 'doing', 'now'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Где ты живешь?', words: ['Where', 'do', 'you', 'live'], answer: ['Where', 'do', 'you', 'live'] }
      ]
    },

    /* ================= УРОК 5 ================= */
    {
      id: 'g3_u5',
      title: 'Урок 5: Перемена и Some/Any',
      desc: 'Повторяем специальные вопросы. Учимся говорить «немного» (some) и «никакие/сколько-нибудь» (any).',
      topics: ['🔁 Повторение: Wh-вопросы', '🆕 Some / Any', '🍎 Еда в рюкзаке'],
      explain: ['someAny'],
      scenes: [
        { type: 'story', text: 'Перемена. Дети достают еду из рюкзаков.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты делаешь?', words: ['What', 'are', 'you', 'doing'], answer: ['What', 'are', 'you', 'doing'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Где он играет?', words: ['Where', 'is', 'he', 'playing'], answer: ['Where', 'is', 'he', 'playing'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I have <b>some</b> apples. Do you have <b>any</b> juice?' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'У меня нет сока. I don\'t have <b>any</b> juice. Но есть немного молока — I have <b>some</b> milk.' },
        { type: 'memo', memo: 'someAny' },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ apples (утверждение).', options: ['some', 'any'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I don\'t have ___ milk (отрицание).', options: ['some', 'any'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'Do you have ___ juice? (вопрос)', options: ['some', 'any'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть немного хлеба', words: ['I', 'have', 'some', 'bread', 'any'], answer: ['I', 'have', 'some', 'bread'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'У меня нет воды', words: ['I', "don't", 'have', 'any', 'water', 'some'], answer: ['I', "don't", 'have', 'any', 'water'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть яблоки?', words: ['Do', 'you', 'have', 'any', 'apples', 'some'], answer: ['Do', 'you', 'have', 'any', 'apples'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня есть немного сыра', words: ['I', 'have', 'some', 'cheese'], answer: ['I', 'have', 'some', 'cheese'] }
      ]
    },

    /* ================= УРОК 6 ================= */
    {
      id: 'g3_u6',
      title: 'Урок 6: Вчера в школе (Past Simple)',
      desc: 'Повторяем Some/Any. Учим Past Simple для правильных глаголов (добавляем -ed).',
      topics: ['🔁 Повторение: Some/Any', '🆕 Past Simple (-ed)', '❓ Вопросы с Did'],
      explain: ['past-simple'],
      scenes: [
        { type: 'story', text: 'Среда. Бобби рассказывает, что было вчера.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ apples.', options: ['some', 'any'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'У меня нет сока', words: ['I', "don't", 'have', 'any', 'juice'], answer: ['I', "don't", 'have', 'any', 'juice'] },
        
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Yesterday I <b>played</b> football and <b>watched</b> TV!' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Правильно! Если действие было вчера (yesterday), мы добавляем к глаголу <b>-ed</b>.' },
        { type: 'memo', memo: 'past-simple' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'Yesterday I ___ TV.', options: ['watch', 'watched', 'watching'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ to school yesterday.', options: ['walk', 'walked', 'walking'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играл в футбол вчера', words: ['I', 'played', 'football', 'yesterday'], answer: ['I', 'played', 'football', 'yesterday'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он гулял в парке', words: ['He', 'walked', 'in', 'the', 'park'], answer: ['He', 'walked', 'in', 'the', 'park'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Вопрос в прошлом: помощник <b>Did</b>. Отрицание: <b>didn\'t</b>. Глагол возвращается в обычную форму!' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты смотрел телевизор вчера?', words: ['Did', 'you', 'watch', 'TV', 'yesterday'], answer: ['Did', 'you', 'watch', 'TV', 'yesterday'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не гулял вчера', words: ['I', "didn't", 'walk', 'yesterday'], answer: ['I', "didn't", 'walk', 'yesterday'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она не играла вчера', words: ['She', "didn't", 'play', 'yesterday'], answer: ['She', "didn't", 'play', 'yesterday'] }
      ]
    },

    /* ================= УРОК 7 ================= */
    {
      id: 'g3_u7',
      title: 'Урок 7: Неправильные глаголы',
      desc: 'Повторяем Past Simple (-ed). Учим глаголы-исключения (go-went, see-saw, have-had).',
      topics: ['🔁 Повторение: Past Simple (-ed)', '🆕 Неправильные глаголы', '❓ Сборка предложений'],
      explain: ['irregulars', 'past-simple'],
      scenes: [
        { type: 'story', text: 'Бобби рассказывает Луни про свой прошлый год.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я играл вчера', words: ['I', 'played', 'yesterday'], answer: ['I', 'played', 'yesterday'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты смотрел телевизор?', words: ['Did', 'you', 'watch', 'TV'], answer: ['Did', 'you', 'watch', 'TV'] },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'Yesterday I ___ TV.', options: ['watch', 'watched'], answer: 1 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Некоторые глаголы не хотят добавлять -ed. Они полностью меняются! Go → Went. See → Saw. Have → Had.' },
        { type: 'memo', memo: 'irregulars' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'Yesterday I ___ to school.', options: ['goed', 'went', 'go'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ a big dog.', options: ['seed', 'saw', 'see'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ a cake.', options: ['maked', 'made', 'make'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я ходил в парк', words: ['Yesterday', 'I', 'went', 'to', 'the', 'park'], answer: ['Yesterday', 'I', 'went', 'to', 'the', 'park'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он нашел мяч', words: ['He', 'found', 'a', 'ball'], answer: ['He', 'found', 'a', 'ball'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она сказала привет', words: ['She', 'said', 'hello'], answer: ['She', 'said', 'hello'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мы пришли домой', words: ['We', 'came', 'home'], answer: ['We', 'came', 'home'] }
      ]
    },

    /* ================= УРОК 8 ================= */
    {
      id: 'g3_u8',
      title: 'Урок 8: Где ты был?',
      desc: 'Повторяем неправильные глаголы. Учим глагол to be в прошлом (was / were).',
      topics: ['🔁 Повторение: Неправильные глаголы', '🆕 Was / Were', '❓ Вопросы Were you...?'],
      explain: ['past-simple', 'irregulars'],
      scenes: [
        { type: 'story', text: 'Понедельник. Луни спрашивает Бобби про выходные.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'Yesterday I ___ to the zoo.', options: ['goed', 'went'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я увидел льва', words: ['I', 'saw', 'a', 'lion'], answer: ['I', 'saw', 'a', 'lion'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она сделала торт', words: ['She', 'made', 'a', 'cake'], answer: ['She', 'made', 'a', 'cake'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А глагол «быть» в прошлом — это <b>was</b> (для I, he, she, it) и <b>were</b> (для you, we, they).' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I <b>was</b> at home yesterday. But my friends <b>were</b> at the park!' },
        { type: 'memo', memo: 'past-simple' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ at school yesterday.', options: ['was', 'were'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'They ___ happy yesterday.', options: ['was', 'were'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я был дома вчера', words: ['I', 'was', 'at', 'home', 'yesterday', 'were'], answer: ['I', 'was', 'at', 'home', 'yesterday'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Они были в школе', words: ['They', 'were', 'at', 'school', 'was'], answer: ['They', 'were', 'at', 'school'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты был в парке?', words: ['Were', 'you', 'at', 'the', 'park', 'was'], answer: ['Were', 'you', 'at', 'the', 'park'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Она не была дома', words: ['She', 'was', 'not', 'at', 'home', "wasn't"], answer: ['She', 'was', 'not', 'at', 'home'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он не был в школе', words: ['He', "wasn't", 'at', 'school'], answer: ['He', "wasn't", 'at', 'school'] }
      ]
    },

    /* ================= УРОК 9 ================= */
    {
      id: 'g3_u9',
      title: 'Урок 9: Школьная экскурсия',
      desc: 'Повторяем Was/Were. Задаем вопросы о прошлом (Did) и отвечаем на них.',
      topics: ['🔁 Повторение: Was/Were', '🆕 Did в вопросах', '❓ Краткие ответы Yes, I did'],
      explain: ['past-simple'],
      scenes: [
        { type: 'story', text: 'Школьная экскурсия в музей. Бобби и Луни обсуждают её.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ at school yesterday.', options: ['was', 'were'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Они были в музее', words: ['They', 'were', 'at', 'the', 'museum'], answer: ['They', 'were', 'at', 'the', 'museum'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Ты был дома?', words: ['Were', 'you', 'at', 'home'], answer: ['Were', 'you', 'at', 'home'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спросим про прошлое: <b>Did you like the museum?</b> (Тебе понравился музей?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>Yes, I did!</b> I saw many old things! (Я видел много старых вещей)' },
        { type: 'memo', memo: 'past-simple' },
        { type: 'task', kind: 'choose', question: 'Выбери правильный краткий ответ:', sub: 'Did you go to school? (Да)', options: ['Yes, I did', 'Yes, I was', 'Yes, I do'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильный краткий ответ:', sub: 'Did she see the lion? (Нет)', options: ['No, she didn\'t', 'No, she wasn\'t', 'No, she don\'t'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты видел слона?', words: ['Did', 'you', 'see', 'an', 'elephant', 'do'], answer: ['Did', 'you', 'see', 'an', 'elephant'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Он пошел в кино?', words: ['Did', 'he', 'go', 'to', 'the', 'cinema', 'does'], answer: ['Did', 'he', 'go', 'to', 'the', 'cinema'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не видел короля', words: ['I', "didn't", 'see', 'the', 'king', "don't"], answer: ['I', "didn't", 'see', 'the', 'king'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Ты ходил в музей?', words: ['Did', 'you', 'go', 'to', 'the', 'museum'], answer: ['Did', 'you', 'go', 'to', 'the', 'museum'] }
      ]
    },

    /* ================= УРОК 10 ================= */
    {
      id: 'g3_u10',
      title: 'Урок 10: Числа до 100 и Предлоги',
      desc: 'Повторяем Past Simple. Учимся считать до 100 (teen/ty) и использовать предлоги in/on/at.',
      topics: ['🔁 Повторение: Did / Didn\'t', '🆕 Числа до 100, Предлоги', '❓ Специальные вопросы When?'],
      explain: ['prepositions', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Урок математики. Луни помогает Бобби считать.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты видел льва?', words: ['Did', 'you', 'see', 'a', 'lion'], answer: ['Did', 'you', 'see', 'a', 'lion'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Он не пошел в школу', words: ['He', "didn't", 'go', 'to', 'school'], answer: ['He', "didn't", 'go', 'to', 'school'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она не видела слона', words: ['She', "didn't", 'see', 'an', 'elephant'], answer: ['She', "didn't", 'see', 'an', 'elephant'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни: 13 — thirteen, 30 — thirty. 15 — fifteen, 50 — fifty. 18 — eighteen, 80 — eighty!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'И предлоги времени! <b>In</b> the morning, <b>on</b> Monday, <b>at</b> 7 o\'clock!' },
        { type: 'memo', memo: 'prepositions' },
        { type: 'task', kind: 'choose', question: 'Как будет 15?', options: ['fifty', 'fifteen', 'five'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как будет 80?', options: ['eighty', 'eighteen', 'eight'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как будет 40?', options: ['fourteen', 'forty', 'four'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильный предлог:', sub: 'I go to school ___ the morning.', options: ['in', 'at', 'on'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильный предлог:', sub: 'I sleep ___ night.', options: ['in', 'at', 'on'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильный предлог:', sub: 'My birthday is ___ Monday.', options: ['in', 'at', 'on'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Когда ты ходишь в школу?', words: ['When', 'do', 'you', 'go', 'to', 'school', 'did'], answer: ['When', 'do', 'you', 'go', 'to', 'school'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Я хожу в школу в 8 часов', words: ['I', 'go', 'to', 'school', 'at', '8', "o'clock", 'in'], answer: ['I', 'go', 'to', 'school', 'at', '8', "o'clock"] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мой день рождения в мае', words: ['My', 'birthday', 'is', 'in', 'May'], answer: ['My', 'birthday', 'is', 'in', 'May'] }
      ]
    },
    /* ================= УРОК 11 ================= */
    {
      id: 'g3_u11',
      title: 'Урок 11: Месяцы, времена года и дни рождения',
      desc: 'Повторяем предлоги времени. Учим месяцы и времена года, говорим о дне рождения.',
      topics: ['🔁 Повторение: Предлоги in/on/at', '📅 Месяцы и времена года', '❓ When is your birthday?'],
      explain: ['prepositions', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Учитель пишет на доске календарь и спрашивает детей о днях рождения.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильный предлог:', sub: 'I go to school ___ the morning.', options: ['in', 'at', 'on'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Когда ты ходишь в школу?', words: ['When', 'do', 'you', 'go', 'to', 'school'], answer: ['When', 'do', 'you', 'go', 'to', 'school'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она была дома вчера', words: ['She', 'was', 'at', 'home', 'yesterday'], answer: ['She', 'was', 'at', 'home', 'yesterday'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>When is your birthday?</b> (Когда твой день рождения?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>My birthday is in May!</b> (Мой день рождения в мае!)' },
        { type: 'task', kind: 'choose', question: 'Выбери правильный предлог:', sub: 'My birthday is ___ June.', options: ['in', 'on', 'at'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильный предлог:', sub: 'My birthday is ___ Monday.', options: ['in', 'on', 'at'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Когда твой день рождения?', words: ['When', 'is', 'your', 'birthday', 'do'], answer: ['When', 'is', 'your', 'birthday'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Мой день рождения в мае', words: ['My', 'birthday', 'is', 'in', 'May', 'on'], answer: ['My', 'birthday', 'is', 'in', 'May'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Мой день рождения в понедельник', words: ['My', 'birthday', 'is', 'on', 'Monday', 'in'], answer: ['My', 'birthday', 'is', 'on', 'Monday'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Летом я играю в футбол', words: ['In', 'summer', 'I', 'play', 'football'], answer: ['In', 'summer', 'I', 'play', 'football'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни времена года: <b>spring</b> (весна), <b>summer</b> (лето), <b>autumn</b> (осень), <b>winter</b> (зима)!' },
        { type: 'task', kind: 'choose', question: 'Как будет «лето»?', options: ['winter', 'summer', 'spring'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как будет «зима»?', options: ['winter', 'autumn', 'summer'], answer: 0 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мой день рождения в июле', words: ['My', 'birthday', 'is', 'in', 'July'], answer: ['My', 'birthday', 'is', 'in', 'July'] }
      ]
    },

    /* ================= УРОК 12 ================= */
    {
      id: 'g3_u12',
      title: 'Урок 12: Одежда и погода',
      desc: 'Повторяем месяцы и времена года. Описываем одежду и погоду в Present Continuous.',
      topics: ['🔁 Повторение: Месяцы, времена года', '👕 Одежда', '🆕 He is wearing...'],
      explain: ['present-continuous', 'weather'],
      scenes: [
        { type: 'story', text: 'Зима. На улице холодно. Бобби и Луни собираются на прогулку.' },
        { type: 'task', kind: 'choose', question: 'Как будет «зима»?', options: ['winter', 'autumn', 'summer'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Когда твой день рождения?', words: ['When', 'is', 'your', 'birthday'], answer: ['When', 'is', 'your', 'birthday'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мой день рождения в марте', words: ['My', 'birthday', 'is', 'in', 'March'], answer: ['My', 'birthday', 'is', 'in', 'March'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I am wearing a jacket and a hat!</b> (Я ношу куртку и шапку!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: '<b>Look! He is wearing a blue T-shirt!</b> (Смотри! Он носит синюю футболку!)' },
        { type: 'memo', memo: 'present-continuous' },
        { type: 'task', kind: 'wp', word: 'Jacket', ipa: '[ˈdʒækɪt]', ruRead: 'джэкит', options: ['🧥', '👟', '👕'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Hat', ipa: '[hæt]', ruRead: 'хэт', options: ['🧥', '🎩', '👕'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Shoes', ipa: '[ʃuːz]', ruRead: 'шуз', options: ['👟', '🧥', '👕'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я ношу куртку', words: ['I', 'am', 'wearing', 'a', 'jacket'], answer: ['I', 'am', 'wearing', 'a', 'jacket'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он носит футболку', words: ['He', 'is', 'wearing', 'a', 'T-shirt'], answer: ['He', 'is', 'wearing', 'a', 'T-shirt'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты носишь?', words: ['What', 'are', 'you', 'wearing'], answer: ['What', 'are', 'you', 'wearing'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Она не носит шапку', words: ['She', 'is', 'not', 'wearing', 'a', 'hat'], answer: ['She', 'is', 'not', 'wearing', 'a', 'hat'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'It is snowy today! (ит из сноуи — сегодня снежно) Одевайся тепло!' },
        { type: 'task', kind: 'choose', question: 'Если на улице снег, мы говорим:', options: ["It is sunny", "It is snowy", "It is rainy"], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Что она носит?', words: ['What', 'is', 'she', 'wearing'], answer: ['What', 'is', 'she', 'wearing'] }
      ]
    },

    /* ================= УРОК 13 ================= */
    {
      id: 'g3_u13',
      title: 'Урок 13: В кафе',
      desc: 'Повторяем Present Continuous. Учимся заказывать еду и спрашивать про предпочтения.',
      topics: ['🔁 Повторение: Одежда, Continuous', '🍔 Еда и напитки', '❓ Would you like...?'],
      explain: ['someAny', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Суббота. Бобби и Луни пришли в кафе.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я ношу куртку', words: ['I', 'am', 'wearing', 'a', 'jacket'], answer: ['I', 'am', 'wearing', 'a', 'jacket'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты носишь?', words: ['What', 'are', 'you', 'wearing'], answer: ['What', 'are', 'you', 'wearing'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Официант спрашивает: <b>Would you like some tea?</b> (Вуд ю лайк сам ти — Хочешь немного чая?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>Yes, please! And I would like a burger!</b> (бургер — гамбургер)' },
        { type: 'memo', memo: 'someAny' },
        { type: 'task', kind: 'wp', word: 'Tea', ipa: '[tiː]', ruRead: 'ти', options: ['🍵', '🍔', '🍰'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Burger', ipa: '[ˈbɜːɡə]', ruRead: 'бёге', options: ['🍵', '🍔', '🍰'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Cake', ipa: '[keɪk]', ruRead: 'кейк', options: ['🍵', '🍔', '🍰'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Хочешь немного воды?', words: ['Would', 'you', 'like', 'some', 'water', 'any'], answer: ['Would', 'you', 'like', 'some', 'water'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Хочешь торт?', words: ['Would', 'you', 'like', 'some', 'cake', 'any'], answer: ['Would', 'you', 'like', 'some', 'cake'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Да, пожалуйста', words: ['Yes', 'please', 'no'], answer: ['Yes', 'please'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Нет, спасибо', words: ['No', 'thank', 'you', 'please'], answer: ['No', 'thank', 'you'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни: <b>Would you like some...</b> — вежливая просьба. Даже в вопросе используем <b>some</b>!' },
        { type: 'task', kind: 'choose', question: 'Что мы используем в вопросе «Хочешь…?»', options: ['any', 'some'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Хочешь немного сока?', words: ['Would', 'you', 'like', 'some', 'juice'], answer: ['Would', 'you', 'like', 'some', 'juice'] }
      ]
    },

    /* ================= УРОК 14 ================= */
    {
      id: 'g3_u14',
      title: 'Урок 14: У доктора',
      desc: 'Повторяем Past Simple. Учим части тела и фразы про здоровье.',
      topics: ['🔁 Повторение: Past Simple', '🧑 Части тела', '❓ What is the matter?'],
      explain: ['past-simple', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Бобби плохо себя чувствует. Луни ведет его к врачу.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я играл в парке', words: ['Yesterday', 'I', 'played', 'in', 'the', 'park'], answer: ['Yesterday', 'I', 'played', 'in', 'the', 'park'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты видел врача?', words: ['Did', 'you', 'see', 'a', 'doctor'], answer: ['Did', 'you', 'see', 'a', 'doctor'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он не был дома', words: ['He', "wasn't", 'at', 'home'], answer: ['He', "wasn't", 'at', 'home'] },

        { type: 'story', speaker: 'Врач', emoji: '👨‍⚕️', text: '<b>What is the matter, Bobby?</b> (Что случилось, Бобби?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>My head hurts!</b> (Моя голова болит!) And my hand hurts too!' },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'wp', word: 'Head', ipa: '[hed]', ruRead: 'хэд', options: ['🤕', '💪', '👁️'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Hand', ipa: '[hænd]', ruRead: 'хэнд', options: ['🤕', '✋', '👁️'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Eye', ipa: '[aɪ]', ruRead: 'ай', options: ['🤕', '✋', '👁️'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Nose', ipa: '[nəʊz]', ruRead: 'ноуз', options: ['👃', '✋', '👁️'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что случилось?', words: ['What', 'is', 'the', 'matter', 'do'], answer: ['What', 'is', 'the', 'matter'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня болит голова', words: ['My', 'head', 'hurts', 'hand'], answer: ['My', 'head', 'hurts'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У него болит рука', words: ['His', 'hand', 'hurts', 'head'], answer: ['His', 'hand', 'hurts'] },

        { type: 'story', speaker: 'Врач', emoji: '👨‍⚕️', text: 'А вчера ты был в школе? <b>Were you at school yesterday?</b>' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>No, I wasn\'t. I stayed at home.</b> (Я остался дома)' },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У неё болит нога', words: ['Her', 'leg', 'hurts'], answer: ['Her', 'leg', 'hurts'] }
      ]
    },

    /* ================= УРОК 15 ================= */
    {
      id: 'g3_u15',
      title: 'Урок 15: В зоопарке и степени сравнения',
      desc: 'Повторяем части тела. Учимся сравнивать животных (bigger, smaller, taller).',
      topics: ['🔁 Повторение: Части тела', '🦁 Животные', '🆕 Степени сравнения'],
      explain: ['comparatives'],
      scenes: [
        { type: 'story', text: 'Класс Бобби едет на экскурсию в зоопарк.' },
        { type: 'task', kind: 'wp', word: 'Head', ipa: '[hed]', ruRead: 'хэд', options: ['🤕', '💪', '👁️'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня болит голова', words: ['My', 'head', 'hurts'], answer: ['My', 'head', 'hurts'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что случилось?', words: ['What', 'is', 'the', 'matter'], answer: ['What', 'is', 'the', 'matter'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри! <b>An elephant is bigger than a lion.</b> (Слон больше льва)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>A giraffe is taller than an elephant!</b> (Жираф выше слона!)' },
        { type: 'memo', memo: 'comparatives' },
        { type: 'task', kind: 'wp', word: 'Lion', ipa: '[ˈlaɪən]', ruRead: 'лайон', options: ['🦁', '🐘', '🦒'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Elephant', ipa: '[ˈelɪfənt]', ruRead: 'элефант', options: ['🦁', '🐘', '🦒'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Giraffe', ipa: '[dʒəˈrɑːf]', ruRead: 'джираф', options: ['🦁', '🐘', '🦒'], answer: 2 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'An elephant is ___ than a cat.', options: ['big', 'bigger', 'the biggest'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'A mouse is ___ than a dog.', options: ['small', 'smaller', 'the smallest'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Слон больше льва', words: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'lion'], answer: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'lion'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Жираф выше слона', words: ['A', 'giraffe', 'is', 'taller', 'than', 'an', 'elephant'], answer: ['A', 'giraffe', 'is', 'taller', 'than', 'an', 'elephant'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А если сказать, что кто-то <b>самый</b> большой — добавляем <b>the -est</b>: <b>the biggest</b> (самый большой)!' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Слон самый большой', words: ['The', 'elephant', 'is', 'the', 'biggest'], answer: ['The', 'elephant', 'is', 'the', 'biggest'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Лев сильнее кота', words: ['A', 'lion', 'is', 'stronger', 'than', 'a', 'cat'], answer: ['A', 'lion', 'is', 'stronger', 'than', 'a', 'cat'] }
      ]
    },

    /* ================= УРОК 16 ================= */
    {
      id: 'g3_u16',
      title: 'Урок 16: There was / There were',
      desc: 'Повторяем степени сравнения. Учимся говорить, что где-то что-то было (There was/were).',
      topics: ['🔁 Повторение: Степени сравнения', '🆕 There was / There were', '❓ Was there...?'],
      explain: ['thereIs', 'past-simple'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни вспоминают прошлое лето в деревне.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'An elephant is ___ than a cat.', options: ['big', 'bigger'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Слон больше льва', words: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'lion'], answer: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'lion'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Жираф самый высокий', words: ['The', 'giraffe', 'is', 'the', 'tallest'], answer: ['The', 'giraffe', 'is', 'the', 'tallest'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'В прошлом году здесь <b>was a big tree</b>. (было большое дерево) And <b>there were many birds!</b> (было много птиц)' },
        { type: 'memo', memo: 'thereIs' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: '___ a cat in the room yesterday (один кот).', options: ['There was', 'There were'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: '___ three apples on the table yesterday.', options: ['There was', 'There were'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера здесь был кот', words: ['There', 'was', 'a', 'cat', 'here', 'yesterday'], answer: ['There', 'was', 'a', 'cat', 'here', 'yesterday'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'В парке было много детей', words: ['There', 'were', 'many', 'children', 'in', 'the', 'park'], answer: ['There', 'were', 'many', 'children', 'in', 'the', 'park'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Спросим: <b>Was there a cat?</b> (Здесь был кот?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Здесь была собака?', words: ['Was', 'there', 'a', 'dog', 'were'], answer: ['Was', 'there', 'a', 'dog'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Здесь не было кота', words: ['There', "wasn't", 'a', 'cat', "weren't"], answer: ['There', "wasn't", 'a', 'cat'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Вчера здесь было много цветов', words: ['There', 'were', 'many', 'flowers', 'here', 'yesterday'], answer: ['There', 'were', 'many', 'flowers', 'here', 'yesterday'] }
      ]
    },

    /* ================= УРОК 17 ================= */
    {
      id: 'g3_u17',
      title: 'Урок 17: Что я делал в выходные',
      desc: 'Большое повторение трёх времён: Present Simple, Present Continuous, Past Simple.',
      topics: ['🔁 Повторение: Present Simple', '🆕 Present Continuous', '🆕 Past Simple'],
      explain: ['present-simple', 'present-continuous', 'past-simple'],
      scenes: [
        { type: 'story', text: 'Понедельник. Учитель просит детей рассказать про выходные.' },
        { type: 'task', kind: 'choose', question: 'Какое время для «каждый день»?', options: ['Present Simple', 'Present Continuous', 'Past Simple'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Какое время для «прямо сейчас»?', options: ['Present Simple', 'Present Continuous', 'Past Simple'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Какое время для «вчера»?', options: ['Present Simple', 'Present Continuous', 'Past Simple'], answer: 2 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>On Saturdays I usually play football</b> (usually — обычно). But <b>yesterday I played tennis!</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А я вчера <b>was reading</b> в парке, когда Бобби играл! (Был в процессе в прошлом)' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я обычно играю в футбол', words: ['I', 'usually', 'play', 'football', 'played'], answer: ['I', 'usually', 'play', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я играл в теннис', words: ['Yesterday', 'I', 'played', 'tennis', 'play'], answer: ['Yesterday', 'I', 'played', 'tennis'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Сейчас я читаю книгу', words: ['I', 'am', 'reading', 'a', 'book', 'now'], answer: ['I', 'am', 'reading', 'a', 'book', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты делал вчера?', words: ['What', 'did', 'you', 'do', 'yesterday'], answer: ['What', 'did', 'you', 'do', 'yesterday'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты обычно делаешь?', words: ['What', 'do', 'you', 'usually', 'do'], answer: ['What', 'do', 'you', 'usually', 'do'] },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ TV yesterday.', options: ['watch', 'watched', 'am watching'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'Look! He ___ football.', options: ['plays', 'is playing', 'played'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я ходил в кино вчера', words: ['I', 'went', 'to', 'the', 'cinema', 'yesterday'], answer: ['I', 'went', 'to', 'the', 'cinema', 'yesterday'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она играет каждый день', words: ['She', 'plays', 'every', 'day'], answer: ['She', 'plays', 'every', 'day'] }
      ]
    },

    /* ================= УРОК 18 ================= */
    {
      id: 'g3_u18',
      title: 'Урок 18: Мой школьный проект',
      desc: 'Повторяем все времена. Составляем рассказ о себе и своих увлечениях.',
      topics: ['🔁 Повторение: все три времени', '📚 Школьная жизнь', '❓ Вопросы о хобби'],
      explain: ['present-simple', 'past-simple'],
      scenes: [
        { type: 'story', text: 'Бобби готовит школьный проект «Обо мне». Луни помогает.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я учусь в школе', words: ['I', 'study', 'at', 'school'], answer: ['I', 'study', 'at', 'school'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я читал книгу', words: ['Yesterday', 'I', 'read', 'a', 'book'], answer: ['Yesterday', 'I', 'read', 'a', 'book'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты любишь делать?', words: ['What', 'do', 'you', 'like', 'to', 'do'], answer: ['What', 'do', 'you', 'like', 'to', 'do'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>My name is Bobby. I am nine. I like football and music!</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: '<b>And yesterday I played the guitar and sang a song!</b> (сэнг э сонг — спел песню)' },
        { type: 'task', kind: 'wp', word: 'Book', ipa: '[bʊk]', ruRead: 'бук', options: ['📚', '🎸', '⚽'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Guitar', ipa: '[ɡɪˈtɑː]', ruRead: 'гита', options: ['📚', '🎸', '⚽'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Ball', ipa: '[bɔːl]', ruRead: 'бол', options: ['📚', '🎸', '⚽'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Меня зовут Бобби', words: ['My', 'name', 'is', 'Bobby'], answer: ['My', 'name', 'is', 'Bobby'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мне девять лет', words: ['I', 'am', 'nine'], answer: ['I', 'am', 'nine'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю футбол и музыку', words: ['I', 'like', 'football', 'and', 'music'], answer: ['I', 'like', 'football', 'and', 'music'] },
        { type: 'task', kind: 'choose', question: 'Как сказать «Она играла вчера»?', options: ['She plays yesterday', 'She played yesterday', 'She is playing yesterday'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я играл на гитаре вчера', words: ['I', 'played', 'the', 'guitar', 'yesterday'], answer: ['I', 'played', 'the', 'guitar', 'yesterday'] }
      ]
    },

    /* ================= УРОК 19 ================= */
    {
      id: 'g3_u19',
      title: 'Урок 19: Каникулы мечты',
      desc: 'Повторяем все времена. Учимся рассказывать о планах на лето (I am going to…).',
      topics: ['🔁 Повторение: все три времени', '🌴 Каникулы', '🆕 I am going to...'],
      explain: ['present-continuous', 'present-simple'],
      scenes: [
        { type: 'story', text: 'Скоро лето! Бобби и Луни мечтают о каникулах.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я гулял в парке', words: ['Yesterday', 'I', 'walked', 'in', 'the', 'park'], answer: ['Yesterday', 'I', 'walked', 'in', 'the', 'park'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты делаешь сейчас?', words: ['What', 'are', 'you', 'doing', 'now'], answer: ['What', 'are', 'you', 'doing', 'now'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я обычно играю в футбол', words: ['I', 'usually', 'play', 'football'], answer: ['I', 'usually', 'play', 'football'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>In summer I am going to go to the sea!</b> (Летом я собираюсь поехать на море!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: '<b>I am going to swim and play with a ball!</b> (Я собираюсь плавать и играть с мячом!)' },
        { type: 'memo', memo: 'present-continuous' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Я собираюсь поехать»?', options: ['I go', 'I am going to go', 'I went'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я собираюсь поехать на море', words: ['I', 'am', 'going', 'to', 'go', 'to', 'the', 'sea'], answer: ['I', 'am', 'going', 'to', 'go', 'to', 'the', 'sea'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он собирается плавать', words: ['He', 'is', 'going', 'to', 'swim'], answer: ['He', 'is', 'going', 'to', 'swim'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты собираешься делать летом?', words: ['What', 'are', 'you', 'going', 'to', 'do', 'in', 'summer'], answer: ['What', 'are', 'you', 'going', 'to', 'do', 'in', 'summer'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'И помни: <b>in summer</b> — летом, <b>in winter</b> — зимой. Времена года всегда с предлогом <b>in</b>!' },
        { type: 'task', kind: 'choose', question: 'Какой предлог используем с временами года?', options: ['at', 'on', 'in'], answer: 2 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Летом я собираюсь читать книги', words: ['In', 'summer', 'I', 'am', 'going', 'to', 'read', 'books'], answer: ['In', 'summer', 'I', 'am', 'going', 'to', 'read', 'books'] }
      ]
    },

    /* ================= УРОК 20 ================= */
    {
      id: 'g3_u20',
      title: 'Урок 20: Последний звонок',
      desc: 'Большое повторение всего 3 класса: времена, вопросы, степени сравнения, Some/Any. Финал!',
      topics: ['🔁 Повторение: ВСЁ из 3 класса', '🎉 Финал года', '👋 Прощания'],
      explain: ['present-simple', 'present-continuous', 'past-simple', 'someAny', 'comparatives'],
      scenes: [
        { type: 'story', text: 'Последний звонок. Бобби и Луни прощаются со школой на лето.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я хожу в школу каждый день', words: ['I', 'go', 'to', 'school', 'every', 'day'], answer: ['I', 'go', 'to', 'school', 'every', 'day'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Сейчас я читаю книгу', words: ['I', 'am', 'reading', 'a', 'book', 'now'], answer: ['I', 'am', 'reading', 'a', 'book', 'now'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Вчера я играл в футбол', words: ['Yesterday', 'I', 'played', 'football'], answer: ['Yesterday', 'I', 'played', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты делаешь сейчас?', words: ['What', 'are', 'you', 'doing'], answer: ['What', 'are', 'you', 'doing'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты видел слона?', words: ['Did', 'you', 'see', 'an', 'elephant'], answer: ['Did', 'you', 'see', 'an', 'elephant'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Он не был в школе', words: ['He', "wasn't", 'at', 'school'], answer: ['He', "wasn't", 'at', 'school'] },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ to school yesterday.', options: ['go', 'went', 'am going'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ TV now.', options: ['watches', 'is watching', 'watched'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'I have ___ apples.', options: ['some', 'any'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'An elephant is ___ than a cat.', options: ['big', 'bigger', 'the biggest'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'School', ipa: '[skuːl]', ruRead: 'скул', options: ['🏫', '📚', '🎒'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Summer', ipa: '[ˈsʌmə]', ruRead: 'самэ', options: ['☀️', '❄️', '🌧️'], answer: 0 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Летом я собираюсь плавать', words: ['In', 'summer', 'I', 'am', 'going', 'to', 'swim'], answer: ['In', 'summer', 'I', 'am', 'going', 'to', 'swim'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Вчера я был в парке', words: ['Yesterday', 'I', 'was', 'in', 'the', 'park'], answer: ['Yesterday', 'I', 'was', 'in', 'the', 'park'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она обычно читает книги', words: ['She', 'usually', 'reads', 'books'], answer: ['She', 'usually', 'reads', 'books'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, ты выучил три времени, степени сравнения, неправильные глаголы — это огромный прогресс! Я горжусь тобой!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Спасибо, Луни! <b>Goodbye, school! Hello, summer!</b> (Хеллоу, самэ — Привет, лето!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: '<b>See you in 4 класс!</b> 🐱💙 До встречи в следующем году!' }
      ]
    }
  ]
};