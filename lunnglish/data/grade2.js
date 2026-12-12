window.LESSONS = window.LESSONS || {};
window.LESSONS.grade2 = {
  id: 'grade2', title: '2 класс', subtitle: 'Неделя Бобби и крутые глаголы', emoji: '🏠',
  lessons: [
    /* ================= УРОК 1 ================= */
    {
      id: 'g2_u1',
      title: 'Урок 1: Понедельник. Доброе утро!',
      desc: 'Повторяем приветствия. Учимся рассказывать о том, что делаем каждый день (Present Simple).',
      topics: ['🔁 Повторение: I am, I like', '🆕 Present Simple', '❓ Вопросы с Do'],
      explain: ['present-simple', 'svo'],
      scenes: [
        { type: 'story', text: 'Утро понедельника. Луни будит Бобби.' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Я из России»?', options: ['I like Russia', 'I am from Russia', 'I go to Russia'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю яблоки', words: ['I', 'like', 'apples', 'am'], answer: ['I', 'like', 'apples'] },
        { type: 'task', kind: 'wp', word: 'Cat', ipa: '[kæt]', ruRead: 'кэт', options: ['🐱', '🐶', '🦊'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Good morning! Что ты делаешь каждое утро?' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I go to school. I play football. Every day!' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'choose', question: 'Если действие повторяется каждый день, какое это время?', options: ['Present Simple', 'Present Continuous', 'Past Simple'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я хожу в школу', words: ['I', 'go', 'to', 'school', 'play'], answer: ['I', 'go', 'to', 'school'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мы играем в футбол', words: ['We', 'play', 'football', 'go'], answer: ['We', 'play', 'football'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я люблю молоко', words: ['I', 'like', 'milk', 'apples'], answer: ['I', 'like', 'milk'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А если мы что-то НЕ делаем, нам нужен помощник <b>do not (don\'t)</b>!' },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не играю в футбол', words: ['I', "don't", 'play', 'football', 'not'], answer: ['I', "don't", 'play', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь яблоки?', words: ['Do', 'you', 'like', 'apples', 'milk'], answer: ['Do', 'you', 'like', 'apples'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Ты ходишь в школу?', words: ['Do', 'you', 'go', 'to', 'school', 'play'], answer: ['Do', 'you', 'go', 'to', 'school'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Now I am ready! Теперь я готов к школе!' }
      ]
    },

    /* ================= УРОК 2 ================= */
    {
      id: 'g2_u2',
      title: 'Урок 2: Понедельник. Завтрак.',
      desc: 'Повторяем Present Simple. Учимся говорить про него и неё (He/She + s).',
      topics: ['🔁 Повторение: Present Simple', '🆕 Окончание -s (He/She)', '❓ Вопросы с Does'],
      explain: ['present-simple'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни завтракают на кухне.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю пиццу', words: ['I', 'like', 'pizza'], answer: ['I', 'like', 'pizza'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не люблю суп', words: ['I', "don't", 'like', 'soup'], answer: ['I', "don't", 'like', 'soup'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь чай?', words: ['Do', 'you', 'like', 'tea'], answer: ['Do', 'you', 'like', 'tea'] },
        { type: 'task', kind: 'wp', word: 'Banana', ipa: '[bəˈnɑːnə]', ruRead: 'банэна', options: ['🍎', '🍌', '🍇'], answer: 1 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри, Бобби любит пиццу (He likes pizza). А как сказать про меня?' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'I am Lunni. I like milk. Он любит = He like<b>s</b>. Она любит = She like<b>s</b>.' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'He ___ apples.', options: ['like', 'likes', 'liking'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ milk.', options: ['like', 'likes', 'liking'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Он играет в футбол', words: ['He', 'plays', 'football', 'play'], answer: ['He', 'plays', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Она пьёт молоко', words: ['She', 'drinks', 'milk', 'drink'], answer: ['She', 'drinks', 'milk'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Для него и неё помощник <b>do</b> превращается в <b>does</b>! А глагол теряет -s.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Он любит пиццу?', words: ['Does', 'he', 'like', 'pizza', 'Do'], answer: ['Does', 'he', 'like', 'pizza'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Она не любит молоко', words: ['She', "doesn't", 'like', 'milk', "don't"], answer: ['She', "doesn't", 'like', 'milk'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он не играет в футбол', words: ['He', "doesn't", 'play', 'football'], answer: ['He', "doesn't", 'play', 'football'] }
      ]
    },

    /* ================= УРОК 3 ================= */
    {
      id: 'g2_u3',
      title: 'Урок 3: Понедельник. Умываемся.',
      desc: 'Повторяем He/She. Учим части тела и крутой глагол Have got.',
      topics: ['🔁 Повторение: He/She likes', '🦸 Крутые глаголы (Have got)', '🧑 Части тела'],
      explain: ['coolverbs', 'svo'],
      scenes: [
        { type: 'story', text: 'Бобби умывается перед школой.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'He ___ apples.', options: ['like', 'likes'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Он любит чай?', words: ['Does', 'he', 'like', 'tea'], answer: ['Does', 'he', 'like', 'tea'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она пьёт молоко', words: ['She', 'drinks', 'milk'], answer: ['She', 'drinks', 'milk'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look in the mirror! <b>I have got a nose.</b> (ай хэв гот э ноуз — у меня есть нос)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I have got two eyes! And two ears! (айз — глаза, иэз — уши)' },
        { type: 'memo', memo: 'coolverbs' },
        { type: 'task', kind: 'wp', word: 'Eye', ipa: '[aɪ]', ruRead: 'ай', options: ['👁️', '👃', '👂'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Nose', ipa: '[nəʊz]', ruRead: 'ноуз', options: ['👁️', '👃', '👂'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Ear', ipa: '[ɪə]', ruRead: 'иэ', options: ['👁️', '👃', '👂'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Hand', ipa: '[hænd]', ruRead: 'хэнд', options: ['✋', '👃', '👂'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть нос', words: ['I', 'have', 'got', 'a', 'nose', 'has'], answer: ['I', 'have', 'got', 'a', 'nose'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У неё есть глаз', words: ['She', 'has', 'got', 'an', 'eye', 'have'], answer: ['She', 'has', 'got', 'an', 'eye'] },
        
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни: I/You/We/They — <b>have got</b>. He/She/It — <b>has got</b>.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'She ___ got a cat.', options: ['have', 'has'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть рука?', words: ['Have', 'you', 'got', 'a', 'hand', 'has'], answer: ['Have', 'you', 'got', 'a', 'hand'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У него есть уши', words: ['He', 'has', 'got', 'ears'], answer: ['He', 'has', 'got', 'ears'] }
      ]
    },

    /* ================= УРОК 4 ================= */
    {
      id: 'g2_u4',
      title: 'Урок 4: Вторник. Одеваемся.',
      desc: 'Повторяем Have got. Учим одежду и задаём вопросы.',
      topics: ['🔁 Повторение: Have/Has got', '👕 Одежда', '❓ Вопросы с Have got'],
      explain: ['coolverbs'],
      scenes: [
        { type: 'story', text: 'Вторник. Пора собираться в школу, но что надеть?' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ got a nose.', options: ['have', 'has'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У него есть глаз', words: ['He', 'has', 'got', 'an', 'eye'], answer: ['He', 'has', 'got', 'an', 'eye'] },
        { type: 'task', kind: 'wp', word: 'Hand', ipa: '[hænd]', ruRead: 'хэнд', options: ['✋', '👃', '👂'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I have got a blue <b>T-shirt</b> and black <b>shoes</b>!' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And a warm <b>jacket</b>! (джэкит — куртка)' },
        { type: 'task', kind: 'wp', word: 'T-shirt', ipa: '[ˈtiː ʃɜːt]', ruRead: 'ти-шёт', options: ['👕', '👟', '🧥'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Shoes', ipa: '[ʃuːz]', ruRead: 'шуз', options: ['👕', '👟', '🧥'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Jacket', ipa: '[ˈdʒækɪt]', ruRead: 'джэкит', options: ['👕', '👟', '🧥'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Hat', ipa: '[hæt]', ruRead: 'хэт', options: ['🎩', '👕', '👟'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть куртка', words: ['I', 'have', 'got', 'a', 'jacket', 'has'], answer: ['I', 'have', 'got', 'a', 'jacket'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У неё есть шляпа', words: ['She', 'has', 'got', 'a', 'hat', 'have'], answer: ['She', 'has', 'got', 'a', 'hat'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>Have you got a hat?</b> (У тебя есть шляпа?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть футболка?', words: ['Have', 'you', 'got', 'a', 'T-shirt', 'has'], answer: ['Have', 'you', 'got', 'a', 'T-shirt'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У него есть куртка?', words: ['Has', 'he', 'got', 'a', 'jacket', 'have'], answer: ['Has', 'he', 'got', 'a', 'jacket'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У неё есть кроссовки', words: ['She', 'has', 'got', 'shoes'], answer: ['She', 'has', 'got', 'shoes'] }
      ]
    },

    /* ================= УРОК 5 ================= */
    {
      id: 'g2_u5',
      title: 'Урок 5: Вторник. Идём в школу.',
      desc: 'Повторяем одежду. Учимся говорить, что где находится (There is/are).',
      topics: ['🔁 Повторение: Одежда, Have got', '📦 There is / There are', '❓ Вопросы Is there..?'],
      explain: ['thereIs'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни идут по улице.' },
        { type: 'task', kind: 'wp', word: 'T-shirt', ipa: '[ˈtiː ʃɜːt]', ruRead: 'ти-шёт', options: ['👕', '👟', '🧥'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть шляпа', words: ['I', 'have', 'got', 'a', 'hat'], answer: ['I', 'have', 'got', 'a', 'hat'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть куртка?', words: ['Have', 'you', 'got', 'a', 'jacket'], answer: ['Have', 'you', 'got', 'a', 'jacket'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! <b>There is a big tree.</b> (Здесь есть большое дерево) <b>There are two dogs.</b>' },
        { type: 'memo', memo: 'thereIs' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: '___ a cat in the tree (один кот).', options: ['There is', 'There are'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: '___ three apples on the table (три яблока).', options: ['There is', 'There are'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'На столе есть яблоко', words: ['There', 'is', 'an', 'apple', 'on', 'the', 'table', 'are'], answer: ['There', 'is', 'an', 'apple', 'on', 'the', 'table'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'В доме есть две кошки', words: ['There', 'are', 'two', 'cats', 'in', 'the', 'house'], answer: ['There', 'are', 'two', 'cats', 'in', 'the', 'house'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Вопрос: <b>Is there a cat?</b> (Здесь есть кот?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Здесь есть собака?', words: ['Is', 'there', 'a', 'dog', 'in', 'the', 'house'], answer: ['Is', 'there', 'a', 'dog'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'В школе есть коты', words: ['There', 'are', 'cats', 'in', 'the', 'school'], answer: ['There', 'are', 'cats', 'in', 'the', 'school'] },
        { type: 'task', kind: 'choose', question: 'Как сказать «Здесь есть мяч»?', options: ['There is a ball', 'There are a ball', 'It is ball'], answer: 0 }
      ]
    },

    /* ================= УРОК 6 ================= */
    {
      id: 'g2_u6',
      title: 'Урок 6: Вторник. Погода.',
      desc: 'Повторяем There is/are. Учимся описывать погоду за окном.',
      topics: ['🔁 Повторение: There is/are', '☀️ Погода', '❓ What is the weather like?'],
      explain: ['weather', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Урок начался. Бобби смотрит в окно.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: '___ a cat in the room.', options: ['There is', 'There are'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Здесь есть собака?', words: ['Is', 'there', 'a', 'dog'], answer: ['Is', 'there', 'a', 'dog'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'На столе есть две книги', words: ['There', 'are', 'two', 'books', 'on', 'the', 'table'], answer: ['There', 'are', 'two', 'books', 'on', 'the', 'table'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Look outside! <b>It is rainy!</b> (ит из рейни — идёт дождь)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Oh no! And I have got no umbrella! (амбрела — зонт)' },
        { type: 'memo', memo: 'weather' },
        { type: 'task', kind: 'wp', word: 'Sun', ipa: '[sʌn]', ruRead: 'сан', options: ['🌧️', '☀️', '❄️'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Umbrella', ipa: '[ʌmˈbrelə]', ruRead: 'амбрела', options: ['☂️', '☀️', '🌈'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Rainbow', ipa: '[ˈreɪnbəʊ]', ruRead: 'рейнбоу', options: ['🌈', '☀️', '⭐'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Если светит солнце, мы говорим:', options: ["It is sunny", "It is rainy", "It is windy"], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Если дует ветер, мы говорим:', options: ["It is sunny", "It is rainy", "It is windy"], answer: 2 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спросим: <b>What is the weather like today?</b> (Какая сегодня погода?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Какая сегодня погода?', words: ['What', 'is', 'the', 'weather', 'like', 'today'], answer: ['What', 'is', 'the', 'weather', 'like', 'today'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Сегодня солнечно', words: ['It', 'is', 'sunny', 'today'], answer: ['It', 'is', 'sunny', 'today'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Сегодня холодно', words: ['It', 'is', 'cold', 'today'], answer: ['It', 'is', 'cold', 'today'] }
      ]
    },

    /* ================= УРОК 7 ================= */
    {
      id: 'g2_u7',
      title: 'Урок 7: Среда. После школы.',
      desc: 'Повторяем погоду. Учим крутой глагол Can (уметь что-то делать).',
      topics: ['🔁 Повторение: Погода', '🦸 Крутые глаголы (Can)', '❓ Вопросы с Can'],
      explain: ['coolverbs'],
      scenes: [
        { type: 'story', text: 'Среда. Уроки закончились. Бобби и Луни играют во дворе.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Какая сегодня погода?', words: ['What', 'is', 'the', 'weather', 'like'], answer: ['What', 'is', 'the', 'weather', 'like'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Сегодня ветрено', words: ['It', 'is', 'windy', 'today'], answer: ['It', 'is', 'windy', 'today'] },
        { type: 'task', kind: 'wp', word: 'Umbrella', ipa: '[ʌmˈbrelə]', ruRead: 'амбрела', options: ['☂️', '☀️', '🌈'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I can play football! And I can jump very high!' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'I can run fast! But I <b>can\'t fly</b>. (кэнт флай — не умею летать)' },
        { type: 'memo', memo: 'coolverbs' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ swim.', options: ['can', "can't", 'cans'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ fly (Я не умею).', options: ['can', "can't", 'not'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Ball', ipa: '[bɔːl]', ruRead: 'бол', options: ['🪁', '⚽', '🪀'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Kite', ipa: '[kaɪt]', ruRead: 'кайт', options: ['🪁', '⚽', '🪀'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я умею бегать', words: ['I', 'can', 'run', 'jump', "can't"], answer: ['I', 'can', 'run'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Он не умеет плавать', words: ['He', "can't", 'swim', 'can'], answer: ['He', "can't", 'swim'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>Can you jump?</b> (Ты умеешь прыгать?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты умеешь прыгать?', words: ['Can', 'you', 'jump', 'run'], answer: ['Can', 'you', 'jump'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Она умеет плавать?', words: ['Can', 'she', 'swim', 'fly'], answer: ['Can', 'she', 'swim'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я умею играть в футбол', words: ['I', 'can', 'play', 'football'], answer: ['I', 'can', 'play', 'football'] }
      ]
    },

    /* ================= УРОК 8 ================= */
    {
      id: 'g2_u8',
      title: 'Урок 8: Среда. Ужин.',
      desc: 'Повторяем Can. Учимся спрашивать разрешение (Can I have...?) и говорить о еде.',
      topics: ['🔁 Повторение: Can', '🍕 Еда', '❓ Вопрос Can I have...?'],
      explain: ['coolverbs', 'someAny'],
      scenes: [
        { type: 'story', text: 'Вечер. Бобби и Луни ужинают.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я умею прыгать', words: ['I', 'can', 'jump'], answer: ['I', 'can', 'jump'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты умеешь плавать?', words: ['Can', 'you', 'swim'], answer: ['Can', 'you', 'swim'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он не умеет летать', words: ['He', "can't", 'fly'], answer: ['He', "can't", 'fly'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I am hungry! <b>Can I have some pizza?</b> (Можно мне немного пиццы?)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Yes, you can! And I like cake and ice cream!' },
        { type: 'memo', memo: 'someAny' },
        { type: 'task', kind: 'wp', word: 'Pizza', ipa: '[ˈpiːtsə]', ruRead: 'пицца', options: ['🍕', '🍰', '🍦'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Cake', ipa: '[keɪk]', ruRead: 'кейк', options: ['🍕', '🍰', '🍦'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Ice cream', ipa: '[ˈaɪs kriːm]', ruRead: 'айс крим', options: ['🍕', '🍰', '🍦'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Jam', ipa: '[dʒæm]', ruRead: 'джэм', options: ['🍯', '🍰', '🍦'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'Can I have ___ water?', options: ['some', 'any'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть немного пиццы', words: ['I', 'have', 'some', 'pizza', 'any'], answer: ['I', 'have', 'some', 'pizza'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Можно мне немного воды?', words: ['Can', 'I', 'have', 'some', 'water', 'any'], answer: ['Can', 'I', 'have', 'some', 'water'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Можно мне немного торта?', words: ['Can', 'I', 'have', 'some', 'cake'], answer: ['Can', 'I', 'have', 'some', 'cake'] }
      ]
    },

    /* ================= УРОК 9 ================= */
    {
      id: 'g2_u9',
      title: 'Урок 9: Четверг. Домашний питомец.',
      desc: 'Повторяем Can и еду. Говорим о питомцах (Have got/Has got).',
      topics: ['🔁 Повторение: Can, Some', '🐶 Питомцы', '❓ Has he/she got...?'],
      explain: ['coolverbs'],
      scenes: [
        { type: 'story', text: 'Четверг. Бобби рассказывает про своего кота.' },
        { type: 'task', kind: 'choose', question: 'Выбери правильное слово:', sub: 'Can I have ___ juice?', options: ['some', 'any'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Можно мне немного пиццы?', words: ['Can', 'I', 'have', 'some', 'pizza'], answer: ['Can', 'I', 'have', 'some', 'pizza'] },
        { type: 'task', kind: 'wp', word: 'Cake', ipa: '[keɪk]', ruRead: 'кейк', options: ['🍕', '🍰', '🍦'], answer: 1 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I have got a cat. <b>She has got a small nose.</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And I have got a friend! He has got a dog. (дог — собака)' },
        { type: 'task', kind: 'wp', word: 'Cat', ipa: '[kæt]', ruRead: 'кэт', options: ['🐱', '🐶', '🐟'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Dog', ipa: '[dɒɡ]', ruRead: 'дог', options: ['🐱', '🐶', '🐟'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Fish', ipa: '[fɪʃ]', ruRead: 'фиш', options: ['🐱', '🐶', '🐟'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Rabbit', ipa: '[ˈræbɪt]', ruRead: 'рэбит', options: ['🐰', '🐶', '🐟'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У неё есть кошка', words: ['She', 'has', 'got', 'a', 'cat', 'have'], answer: ['She', 'has', 'got', 'a', 'cat'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У него есть собака', words: ['He', 'has', 'got', 'a', 'dog', 'have'], answer: ['He', 'has', 'got', 'a', 'dog'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У неё есть рыбка?', words: ['Has', 'she', 'got', 'a', 'fish', 'have'], answer: ['Has', 'she', 'got', 'a', 'fish'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня есть кролик', words: ['I', 'have', 'got', 'a', 'rabbit'], answer: ['I', 'have', 'got', 'a', 'rabbit'] }
      ]
    },

    /* ================= УРОК 10 ================= */
    {
      id: 'g2_u10',
      title: 'Урок 10: Четверг. Уборка.',
      desc: 'Повторяем питомцев. Учимся говорить о предметах в комнате (This is a...).',
      topics: ['🔁 Повторение: Have got, Питомцы', '📦 Предметы в доме', '❓ What is this?'],
      explain: ['articles', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Пора убираться в комнате. Луни помогает Бобби.' },
        { type: 'task', kind: 'wp', word: 'Dog', ipa: '[dɒɡ]', ruRead: 'дог', options: ['🐱', '🐶', '🐟'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У неё есть кошка', words: ['She', 'has', 'got', 'a', 'cat'], answer: ['She', 'has', 'got', 'a', 'cat'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У него есть собака?', words: ['Has', 'he', 'got', 'a', 'dog'], answer: ['Has', 'he', 'got', 'a', 'dog'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'What is this? <b>This is a lamp.</b> (лэмп — лампа). А это? <b>This is a box.</b> (бокс — коробка)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'And this is a quilt! (квилт — одеяло) Oh, and this is a vase! (ваз — ваза)' },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'wp', word: 'Lamp', ipa: '[læmp]', ruRead: 'лэмп', options: ['💡', '📦', '🛏️'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Box', ipa: '[bɒks]', ruRead: 'бокс', options: ['💡', '📦', '🛏️'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Quilt', ipa: '[kwɪlt]', ruRead: 'квилт', options: ['💡', '📦', '🛏️'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Vase', ipa: '[vɑːz]', ruRead: 'ваз', options: ['🏺', '📦', '🛏️'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это лампа', words: ['This', 'is', 'a', 'lamp', 'box'], answer: ['This', 'is', 'a', 'lamp'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это коробка', words: ['This', 'is', 'a', 'box', 'lamp'], answer: ['This', 'is', 'a', 'box'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this', 'that'], answer: ['What', 'is', 'this'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Это ваза', words: ['This', 'is', 'a', 'vase'], answer: ['This', 'is', 'a', 'vase'] }
      ]
    },
    /* ================= УРОК 11 ================= */
    {
      id: 'g2_u11',
      title: 'Урок 11: Пятница. Спорт.',
      desc: 'Повторяем глагол Can. Учимся говорить, что мы НЕ умеем, и задавать вопросы.',
      topics: ['🔁 Повторение: Can', '🏃 Спорт и действия', '❌ Отрицание Can\'t'],
      explain: ['coolverbs'],
      scenes: [
        { type: 'story', text: 'Пятница. Урок физкультуры. Бобби и Луни готовы бегать и прыгать.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я умею бегать', words: ['I', 'can', 'run', 'jump'], answer: ['I', 'can', 'run'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты умеешь прыгать?', words: ['Can', 'you', 'jump', 'run'], answer: ['Can', 'you', 'jump'] },
        { type: 'task', kind: 'wp', word: 'Ball', ipa: '[bɔːl]', ruRead: 'бол', options: ['⚽', '🪁', '🪀'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I can run very fast! But I <b>can\'t swim</b>. (кэнт свим — не умею плавать)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And I can jump! But I <b>can\'t play football</b>.' },
        { type: 'memo', memo: 'coolverbs' },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ swim (Я не умею).', options: ['can', "can't"], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери правильную форму:', sub: 'I ___ play football (Я умею).', options: ['can', "can't"], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не умею летать', words: ['I', "can't", 'fly', 'can'], answer: ['I', "can't", 'fly'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Он не умеет плавать', words: ['He', "can't", 'swim', 'can'], answer: ['He', "can't", 'swim'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>Can you swim?</b> (Ты умеешь плавать?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Он умеет играть в футбол?', words: ['Can', 'he', 'play', 'football'], answer: ['Can', 'he', 'play', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Она умеет бегать?', words: ['Can', 'she', 'run', 'jump'], answer: ['Can', 'she', 'run'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я не умею прыгать', words: ['I', "can't", 'jump'], answer: ['I', "can't", 'jump'] }
      ]
    },

    /* ================= УРОК 12 ================= */
    {
      id: 'g2_u12',
      title: 'Урок 12: Пятница. Вечер с семьёй.',
      desc: 'Повторяем Can. Рассказываем, что любят делать наши родные (He/She likes).',
      topics: ['🔁 Повторение: Can', '👨‍👩‍👧 Семья', '🆕 He/She likes + глагол'],
      explain: ['present-simple'],
      scenes: [
        { type: 'story', text: 'Вечер. Вся семья Бобби дома.' },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не умею плавать', words: ['I', "can't", 'swim'], answer: ['I', "can't", 'swim'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты умеешь бегать?', words: ['Can', 'you', 'run'], answer: ['Can', 'you', 'run'] },
        { type: 'task', kind: 'wp', word: 'Mom', ipa: '[mʌm]', ruRead: 'мам', options: ['👩', '👨', '👧'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'My mom likes apples. My dad likes pizza!' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни: когда говорим про него или неё, глагол получает <b>-s</b>. <b>She likes. He plays.</b>' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'wp', word: 'Dad', ipa: '[dæd]', ruRead: 'дэд', options: ['👩', '👨', '👦'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Sister', ipa: '[ˈsɪstə]', ruRead: 'систэ', options: ['👩', '👨', '👧'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мама любит яблоки', words: ['My', 'mom', 'likes', 'apples', 'like'], answer: ['My', 'mom', 'likes', 'apples'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Папа играет в футбол', words: ['My', 'dad', 'plays', 'football', 'play'], answer: ['My', 'dad', 'plays', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Она не любит пиццу', words: ['She', "doesn't", 'like', 'pizza', "don't"], answer: ['She', "doesn't", 'like', 'pizza'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Он любит молоко?', words: ['Does', 'he', 'like', 'milk', 'Do'], answer: ['Does', 'he', 'like', 'milk'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Сестра любит торт', words: ['My', 'sister', 'likes', 'cake'], answer: ['My', 'sister', 'likes', 'cake'] }
      ]
    },

    /* ================= УРОК 13 ================= */
    {
      id: 'g2_u13',
      title: 'Урок 13: Суббота. Зоопарк.',
      desc: 'Повторяем He/She likes. Учимся описывать животных и то, что они умеют.',
      topics: ['🔁 Повторение: He/She likes', '🦁 Животные', '🆕 The lion can run'],
      explain: ['svo', 'coolverbs'],
      scenes: [
        { type: 'story', text: 'Суббота. Семья Бобби и Луни едет в зоопарк.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Мама любит яблоки', words: ['My', 'mom', 'likes', 'apples'], answer: ['My', 'mom', 'likes', 'apples'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Он любит пиццу?', words: ['Does', 'he', 'like', 'pizza'], answer: ['Does', 'he', 'like', 'pizza'] },
        { type: 'task', kind: 'wp', word: 'Lion', ipa: '[ˈlaɪən]', ruRead: 'лайон', options: ['🦁', '🐯', '🐘'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Look! The lion is big. <b>The lion can run fast!</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And the elephant can walk! (элефант — слон) The monkey can jump! (манки — обезьяна)' },
        { type: 'memo', memo: 'svo' },
        { type: 'task', kind: 'wp', word: 'Tiger', ipa: '[ˈtaɪɡə]', ruRead: 'тайге', options: ['🦁', '🐯', '🐘'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Elephant', ipa: '[ˈelɪfənt]', ruRead: 'элефант', options: ['🦁', '🐯', '🐘'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Monkey', ipa: '[ˈmʌŋki]', ruRead: 'манки', options: ['🐒', '🐘', '🦁'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Тигр умеет бегать', words: ['The', 'tiger', 'can', 'run', 'jump'], answer: ['The', 'tiger', 'can', 'run'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Обезьяна умеет прыгать', words: ['The', 'monkey', 'can', 'jump', 'run'], answer: ['The', 'monkey', 'can', 'jump'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Слон не умеет прыгать', words: ['The', 'elephant', "can't", 'jump', 'can'], answer: ['The', 'elephant', "can't", 'jump'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Лев умеет бегать', words: ['The', 'lion', 'can', 'run'], answer: ['The', 'lion', 'can', 'run'] }
      ]
    },

    /* ================= УРОК 14 ================= */
    {
      id: 'g2_u14',
      title: 'Урок 14: Суббота. Кафе.',
      desc: 'Повторяем животных. Учимся заказывать еду и отвечать на вопрос «Ты любишь?».',
      topics: ['🔁 Повторение: Животные, Can', '🍉 Еда', '❓ Краткие ответы Yes, I do / No, I don\'t'],
      explain: ['someAny', 'present-simple'],
      scenes: [
        { type: 'story', text: 'После зоопарка вся семья зашла в кафе.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Слон умеет ходить', words: ['The', 'elephant', 'can', 'walk'], answer: ['The', 'elephant', 'can', 'walk'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Тигр не умеет прыгать', words: ['The', 'tiger', "can't", 'jump'], answer: ['The', 'tiger', "can't", 'jump'] },
        { type: 'task', kind: 'wp', word: 'Lion', ipa: '[ˈlaɪən]', ruRead: 'лайон', options: ['🦁', '🐯', '🐘'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: '<b>Do you like watermelon?</b> (Ты любишь арбуз?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>Yes, I do!</b> And I like grapes and lemons!' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни краткие ответы: <b>Yes, I do</b> или <b>No, I don\'t</b>.' },
        { type: 'task', kind: 'wp', word: 'Watermelon', ipa: '[ˈwɔːtəmelən]', ruRead: 'вотэмелон', options: ['🍉', '🍇', '🍋'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Grapes', ipa: '[ɡreɪps]', ruRead: 'грейпс', options: ['🍉', '🍇', '🍋'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Lemon', ipa: '[ˈlemən]', ruRead: 'лемон', options: ['🍉', '🍇', '🍋'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Orange', ipa: '[ˈɒrɪndʒ]', ruRead: 'ориндж', options: ['🍊', '🍇', '🍋'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильный ответ на «Do you like milk?»', sub: 'Если ты любишь:', options: ["Yes, I do", "No, I don't"], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери правильный ответ на «Do you like pizza?»', sub: 'Если ты НЕ любишь:', options: ["Yes, I do", "No, I don't"], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь арбуз?', words: ['Do', 'you', 'like', 'watermelon', 'grapes'], answer: ['Do', 'you', 'like', 'watermelon'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Она любит виноград?', words: ['Does', 'she', 'like', 'grapes', 'Do'], answer: ['Does', 'she', 'like', 'grapes'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он любит лимоны?', words: ['Does', 'he', 'like', 'lemons'], answer: ['Does', 'he', 'like', 'lemons'] }
      ]
    },

    /* ================= УРОК 15 ================= */
    {
      id: 'g2_u15',
      title: 'Урок 15: Суббота. Музыка.',
      desc: 'Повторяем краткие ответы. Учим музыкальные инструменты и глагол Can play.',
      topics: ['🔁 Повторение: Do you like?', '🎸 Музыка', '🆕 Can play the...'],
      explain: ['coolverbs', 'articles'],
      scenes: [
        { type: 'story', text: 'Дома Бобби показывает Луни свои музыкальные инструменты.' },
        { type: 'task', kind: 'choose', question: 'Ответь на «Do you like cake?» (если любишь)', options: ["Yes, I do", "No, I don't"], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь виноград?', words: ['Do', 'you', 'like', 'grapes'], answer: ['Do', 'you', 'like', 'grapes'] },
        { type: 'task', kind: 'wp', word: 'Orange', ipa: '[ˈɒrɪndʒ]', ruRead: 'ориндж', options: ['🍊', '🍇', '🍋'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I can play the guitar! (ай кэн плей зэ гита — я умею играть на гитаре)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Wow! And I can play the violin! (вайолин — скрипка) Can you play the xylophone?' },
        { type: 'memo', memo: 'articles' },
        { type: 'task', kind: 'wp', word: 'Guitar', ipa: '[ɡɪˈtɑː]', ruRead: 'гита', options: ['🎸', '🎻', '🎶'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Violin', ipa: '[ˌvaɪəˈlɪn]', ruRead: 'вайолин', options: ['🎸', '🎻', '🎶'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Xylophone', ipa: '[ˈzaɪləfəʊn]', ruRead: 'зайлофон', options: ['🎸', '🎻', '🎶'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Drum', ipa: '[drʌm]', ruRead: 'драм', options: ['🥁', '🎻', '🎶'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я умею играть на гитаре', words: ['I', 'can', 'play', 'the', 'guitar', 'violin'], answer: ['I', 'can', 'play', 'the', 'guitar'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты умеешь играть на скрипке?', words: ['Can', 'you', 'play', 'the', 'violin', 'guitar'], answer: ['Can', 'you', 'play', 'the', 'violin'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Он не умеет играть на барабанах', words: ['He', "can't", 'play', 'the', 'drum', 'can'], answer: ['He', "can't", 'play', 'the', 'drum'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Она умеет играть на пианино', words: ['She', 'can', 'play', 'the', 'piano'], answer: ['She', 'can', 'play', 'the', 'piano'] }
      ]
    },

    /* ================= УРОК 16 ================= */
    {
      id: 'g2_u16',
      title: 'Урок 16: Воскресенье. Парк.',
      desc: 'Повторяем инструменты. Учимся описывать природу и использовать множественное число.',
      topics: ['🔁 Повторение: Музыка, Can', '🌳 Природа', '🆕 I see a / I see many'],
      explain: ['plural', 'svo'],
      scenes: [
        { type: 'story', text: 'Воскресенье. Семья гуляет в парке.' },
        { type: 'task', kind: 'wp', word: 'Guitar', ipa: '[ɡɪˈtɑː]', ruRead: 'гита', options: ['🎸', '🎻', '🎶'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я умею играть на гитаре', words: ['I', 'can', 'play', 'the', 'guitar'], answer: ['I', 'can', 'play', 'the', 'guitar'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты умеешь играть на скрипке?', words: ['Can', 'you', 'play', 'the', 'violin'], answer: ['Can', 'you', 'play', 'the', 'violin'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! <b>I see a tree.</b> (три — дерево) And <b>I see many flowers!</b> (флауэз — цветы)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Wow! And I see a butterfly! (батэфлай — бабочка) And a nest! (нест — гнездо)' },
        { type: 'memo', memo: 'plural' },
        { type: 'task', kind: 'wp', word: 'Tree', ipa: '[triː]', ruRead: 'три', options: ['🌳', '🌸', '🪺'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Flower', ipa: '[ˈflaʊə]', ruRead: 'флауэ', options: ['🌳', '🌸', '🪺'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Nest', ipa: '[nest]', ruRead: 'нест', options: ['🌳', '🌸', '🪺'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Butterfly', ipa: '[ˈbʌtəflaɪ]', ruRead: 'батэфлай', options: ['🦋', '🌸', '🌳'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу дерево', words: ['I', 'see', 'a', 'tree', 'flowers'], answer: ['I', 'see', 'a', 'tree'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу много цветов', words: ['I', 'see', 'many', 'flowers', 'tree'], answer: ['I', 'see', 'many', 'flowers'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу бабочку', words: ['I', 'see', 'a', 'butterfly', 'nest'], answer: ['I', 'see', 'a', 'butterfly'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я вижу гнездо', words: ['I', 'see', 'a', 'nest', 'butterfly'], answer: ['I', 'see', 'a', 'nest'] }
      ]
    },

    /* ================= УРОК 17 ================= */
    {
      id: 'g2_u17',
      title: 'Урок 17: Воскресенье. Пикник.',
      desc: 'Повторяем природу. Тренируем вопросы о погоде и собираем предложения.',
      topics: ['🔁 Повторение: Природа, I see', '☀️ Погода', '❓ What is the weather like?'],
      explain: ['weather', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Семья устроила пикник на поляне.' },
        { type: 'task', kind: 'wp', word: 'Tree', ipa: '[triː]', ruRead: 'три', options: ['🌳', '🌸', '🪺'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу много цветов', words: ['I', 'see', 'many', 'flowers'], answer: ['I', 'see', 'many', 'flowers'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу бабочку', words: ['I', 'see', 'a', 'butterfly'], answer: ['I', 'see', 'a', 'butterfly'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'What is the weather like today? <b>It is sunny and warm!</b> (ит из сани энд вом)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Perfect weather for a picnic! Идеальная погода!' },
        { type: 'memo', memo: 'weather' },
        { type: 'task', kind: 'wp', word: 'Sun', ipa: '[sʌn]', ruRead: 'сан', options: ['🌧️', '☀️', '❄️'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Rainbow', ipa: '[ˈreɪnbəʊ]', ruRead: 'рейнбоу', options: ['🌈', '☀️', '⭐'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Umbrella', ipa: '[ʌmˈbrelə]', ruRead: 'амбрела', options: ['☂️', '☀️', '🌈'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Какая сегодня погода?', words: ['What', 'is', 'the', 'weather', 'like', 'today'], answer: ['What', 'is', 'the', 'weather', 'like', 'today'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Сегодня солнечно и тепло', words: ['It', 'is', 'sunny', 'and', 'warm'], answer: ['It', 'is', 'sunny', 'and', 'warm'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Сегодня дождливо', words: ['It', 'is', 'rainy', 'today'], answer: ['It', 'is', 'rainy', 'today'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Какая погода?', words: ['What', 'is', 'the', 'weather', 'like'], answer: ['What', 'is', 'the', 'weather', 'like'] }
      ]
    },

    /* ================= УРОК 18 ================= */
    {
      id: 'g2_u18',
      title: 'Урок 18: Воскресенье. Уборка игрушек.',
      desc: 'Повторяем погоду. Учимся говорить о количестве игрушек (I have many toys).',
      topics: ['🔁 Повторение: Погода', '🪀 Игрушки', '🆕 I have many'],
      explain: ['toys', 'countable'],
      scenes: [
        { type: 'story', text: 'Воскресный вечер. Пора убирать игрушки.' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Какая сегодня погода?', words: ['What', 'is', 'the', 'weather', 'like'], answer: ['What', 'is', 'the', 'weather', 'like'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Сегодня холодно', words: ['It', 'is', 'cold', 'today'], answer: ['It', 'is', 'cold', 'today'] },
        { type: 'task', kind: 'wp', word: 'Rainbow', ipa: '[ˈreɪnbəʊ]', ruRead: 'рейнбоу', options: ['🌈', '☀️', '⭐'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Oh no! <b>I have many toys!</b> (ай хэв мэни тойз — у меня много игрушек)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Rockets, trains, and unicorns! (юникон — единорог) Let\'s clean up!' },
        { type: 'memo', memo: 'toys' },
        { type: 'task', kind: 'wp', word: 'Rocket', ipa: '[ˈrɒkɪt]', ruRead: 'рокет', options: ['🚀', '🚂', '🦄'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Train', ipa: '[treɪn]', ruRead: 'трейн', options: ['🚀', '🚂', '🦄'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Unicorn', ipa: '[ˈjuːnɪkɔːn]', ruRead: 'юникон', options: ['🚀', '🚂', '🦄'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Star', ipa: '[stɑː]', ruRead: 'ста', options: ['⭐', '🚂', '🦄'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много игрушек', words: ['I', 'have', 'many', 'toys', 'a'], answer: ['I', 'have', 'many', 'toys'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть ракета и поезд', words: ['I', 'have', 'a', 'rocket', 'and', 'a', 'train'], answer: ['I', 'have', 'a', 'rocket', 'and', 'a', 'train'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя много игрушек?', words: ['Do', 'you', 'have', 'many', 'toys'], answer: ['Do', 'you', 'have', 'many', 'toys'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня много машин', words: ['I', 'have', 'many', 'cars'], answer: ['I', 'have', 'many', 'cars'] }
      ]
    },

    /* ================= УРОК 19 ================= */
    {
      id: 'g2_u19',
      title: 'Урок 19: Воскресенье. Готовимся к неделе.',
      desc: 'Повторяем игрушки. Учим дни недели и рассказываем о планах.',
      topics: ['🔁 Повторение: Игрушки', '📅 Дни недели', '🆕 On Monday I...'],
      explain: ['prepositions', 'present-simple'],
      scenes: [
        { type: 'story', text: 'Луни достал календарь. Скоро понедельник!' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня много игрушек', words: ['I', 'have', 'many', 'toys'], answer: ['I', 'have', 'many', 'toys'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя много игрушек?', words: ['Do', 'you', 'have', 'many', 'toys'], answer: ['Do', 'you', 'have', 'many', 'toys'] },
        { type: 'task', kind: 'wp', word: 'Rocket', ipa: '[ˈrɒkɪt]', ruRead: 'рокет', options: ['🚀', '🚂', '🦄'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! <b>Monday</b> (понедельник), <b>Tuesday</b> (вторник), <b>Wednesday</b> (среда)!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>Thursday</b> (четверг), <b>Friday</b> (пятница), <b>Saturday</b> (суббота), <b>Sunday</b> (воскресенье)!' },
        { type: 'memo', memo: 'prepositions' },
        { type: 'task', kind: 'wp', word: 'Monday', ipa: '[ˈmʌndeɪ]', ruRead: 'мандей', options: ['1️⃣', '2️⃣', '3️⃣'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Friday', ipa: '[ˈfraɪdeɪ]', ruRead: 'фрайдей', options: ['4️⃣', '5️⃣', '6️⃣'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Sunday', ipa: '[ˈsʌndeɪ]', ruRead: 'сандей', options: ['5️⃣', '6️⃣', '7️⃣'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'В понедельник я хожу в школу', words: ['On', 'Monday', 'I', 'go', 'to', 'school'], answer: ['On', 'Monday', 'I', 'go', 'to', 'school'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'В субботу я играю в футбол', words: ['On', 'Saturday', 'I', 'play', 'football'], answer: ['On', 'Saturday', 'I', 'play', 'football'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты играешь в футбол в пятницу?', words: ['Do', 'you', 'play', 'football', 'on', 'Friday'], answer: ['Do', 'you', 'play', 'football', 'on', 'Friday'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'В воскресенье я отдыхаю', words: ['On', 'Sunday', 'I', 'rest'], answer: ['On', 'Sunday', 'I', 'rest'] }
      ]
    },

    /* ================= УРОК 20 ================= */
    {
      id: 'g2_u20',
      title: 'Урок 20: Воскресенье. Сладких снов.',
      desc: 'Большое повторение всего 2 класса. Финал недели и прощание до следующего года.',
      topics: ['🔁 Повторение: ВСЁ (Present Simple, Can, Have got)', '👋 Прощания', '🎉 Финал'],
      explain: ['coolverbs', 'present-simple'],
      scenes: [
        { type: 'story', text: 'Воскресный вечер. Неделя пролетела незаметно.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю яблоки', words: ['I', 'like', 'apples'], answer: ['I', 'like', 'apples'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь пиццу?', words: ['Do', 'you', 'like', 'pizza'], answer: ['Do', 'you', 'like', 'pizza'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Он не умеет плавать', words: ['He', "can't", 'swim'], answer: ['He', "can't", 'swim'] },
        { type: 'task', kind: 'wp', word: 'Cat', ipa: '[kæt]', ruRead: 'кэт', options: ['🐱', '🐶', '🦊'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Apple', ipa: '[ˈæpl]', ruRead: 'эпл', options: ['🍎', '🍌', '🍇'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Guitar', ipa: '[ɡɪˈtɑː]', ruRead: 'гита', options: ['🎸', '🎻', '🎶'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Monday', ipa: '[ˈmʌndeɪ]', ruRead: 'мандей', options: ['1️⃣', '2️⃣', '3️⃣'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У неё есть кошка', words: ['She', 'has', 'got', 'a', 'cat'], answer: ['She', 'has', 'got', 'a', 'cat'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Какая сегодня погода?', words: ['What', 'is', 'the', 'weather', 'like'], answer: ['What', 'is', 'the', 'weather', 'like'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Она не любит молоко', words: ['She', "doesn't", 'like', 'milk'], answer: ['She', "doesn't", 'like', 'milk'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я умею играть на гитаре', words: ['I', 'can', 'play', 'the', 'guitar'], answer: ['I', 'can', 'play', 'the', 'guitar'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня много игрушек', words: ['I', 'have', 'many', 'toys'], answer: ['I', 'have', 'many', 'toys'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Он ходит в школу каждый день', words: ['He', 'goes', 'to', 'school', 'every', 'day'], answer: ['He', 'goes', 'to', 'school', 'every', 'day'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, ты выучил крутые глаголы, Present Simple и много новых слов! Я горжусь тобой.' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Спасибо, Луни! <b>Good night! See you tomorrow!</b> (си ю туморроу — увидимся завтра)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Good night, Bobby! 🐱💙 До встречи в 3 классе!' }
      ]
    }
  ]
};