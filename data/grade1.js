// data/grade1.js — 1 класс: Бобби и Луни в Волшебном лесу
window.LESSONS = window.LESSONS || {};
window.LESSONS.grade1 = {
  id: 'grade1', title: '1 класс', subtitle: 'Бобби и Луни в Волшебном лесу', emoji: '🌳',
  lessons: [

    /* ================= УРОК 1 ================= */
    {
      id: 'g1_u1',
      title: 'Урок 1: Знакомство с Луни',
      desc: 'Бобби встречает кота Луни в лесу. Учимся приветствовать, использовать артикли a/an и спрашивать имя.',
      topics: ['👋 Приветствия', '🅰️ Артикли a/an', '❓ Вопрос "What is your name?"'],
      explain: ['greetings', 'articles', 'whQuestions'],
      scenes: [
        { type: 'story', emoji: '🌳', bg: '🌳', text: 'Бобби гуляет по волшебному лесу. Вдруг из-за дерева слышится: «Мяу!»' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Привет! Я кот Луни! <b>Nice to meet you!</b> (найс ту мит ю — приятно познакомиться)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Wow! Ты умеешь говорить? <b>Nice to meet you too!</b> (мне тоже приятно!)' },
        { type: 'memo', memo: 'greetings' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Приятно познакомиться»?',
          options: ['Nice to meet you', 'Good night', 'How old are you'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери фразу', ru: 'Приятно познакомиться',
          words: ['Nice', 'to', 'meet', 'you', 'I', 'am'], answer: ['Nice', 'to', 'meet', 'you'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Смотри, кто это? <b>This is a cat.</b> — Это кот. Запомни: <b>a</b> — когда предмет один.' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'А если слово начинается с гласной? Например, apple?' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Тогда говорим <b>an</b>: <b>an</b> apple. <b>an</b> elephant!' },
        { type: 'memo', memo: 'articles' },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ cat',
          options: ['a', 'an'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ apple',
          options: ['a', 'an'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ dog',
          options: ['a', 'an'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ elephant',
          options: ['a', 'an'], answer: 1 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А как тебя зовут? Спрашиваем: <b>What is your name?</b> (вот из ё нэйм?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>My name is Bobby!</b> (май нэйм из Бобби)' },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'choose', question: 'Как спросить «Как тебя зовут?»',
          options: ['How are you?', 'What is your name?', 'How old are you?'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как ответить на «What is your name?»',
          options: ['I am seven', 'My name is Bobby', 'Nice to meet you'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Как тебя зовут?',
          words: ['What', 'is', 'your', 'name', 'Bobby', 'my'], answer: ['What', 'is', 'your', 'name'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Меня зовут Бобби',
          words: ['My', 'name', 'is', 'Bobby', 'What', 'you'], answer: ['My', 'name', 'is', 'Bobby'] },
        { type: 'task', kind: 'wp', word: 'Cat', ipa: '[kæt]', ruRead: 'кэт',
          options: ['🐶', '🐱', '🦊'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Меня зовут Бобби',
          words: ['My', 'name', 'is', 'Bobby', 'you', 'am'], answer: ['My', 'name', 'is', 'Bobby'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Отлично, Бобби! <b>Now we are friends!</b> Теперь мы друзья! Пойдём дальше!' }
      ]
    },

    /* ================= УРОК 2 ================= */
    {
      id: 'g1_u2',
      title: 'Урок 2: Сколько тебе лет?',
      desc: 'Повторяем приветствия и артикли. Учим числа 1–5 и вопрос «How old are you?».',
      topics: ['🔁 Повторение: приветствия, артикли', '🔢 Числа 1–5', '❓ Вопрос "How old are you?"'],
      explain: ['greetings', 'numbers', 'whQuestions'],
      scenes: [
        // ===== ПОВТОРЕНИЕ =====
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Привет, Бобби! Давай сначала вспомним, что мы уже знаем!' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Приятно познакомиться»?',
          options: ['How old are you?', 'Nice to meet you', 'What is your name?'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Как тебя зовут?',
          words: ['What', 'is', 'your', 'name', 'my', 'am'], answer: ['What', 'is', 'your', 'name'] },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ elephant',
          options: ['a', 'an'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ ball',
          options: ['a', 'an'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Dog', ipa: '[dɒɡ]', ruRead: 'дог',
          options: ['🐱', '🐶', '🦊'], answer: 1 },

        // ===== НОВОЕ =====
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, а сколько тебе лет? Спрашиваем: <b>How old are you?</b> (хау оулд а ю?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I am seven!</b> (ай эм сэвэн — мне семь лет)' },
        { type: 'memo', memo: 'numbers' },
        { type: 'task', kind: 'wp', word: 'One', ipa: '[wʌn]', ruRead: 'уан',
          options: ['1️⃣', '2️⃣', '3️⃣'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Three', ipa: '[θriː]', ruRead: 'сри',
          options: ['1️⃣', '3️⃣', '5️⃣'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Five', ipa: '[faɪv]', ruRead: 'файв',
          options: ['4️⃣', '5️⃣', '2️⃣'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как сказать «мне семь лет»?',
          options: ['I am seven', 'My name is seven', 'I am fine'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как спросить «Сколько тебе лет?»',
          options: ['What is your name?', 'How old are you?', 'Where are you from?'], answer: 1 },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Сколько тебе лет?',
          words: ['How', 'old', 'are', 'you', 'I', 'am'], answer: ['How', 'old', 'are', 'you'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Мне пять лет',
          words: ['I', 'am', 'five', 'years', 'old', 'is'], answer: ['I', 'am', 'five'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Мне три года',
          words: ['I', 'am', 'three', 'years', 'old', 'five'], answer: ['I', 'am', 'three'] },
        { type: 'task', kind: 'choose', question: 'Как сказать «один»?',
          options: ['two', 'one', 'three'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как сказать «четыре»?',
          options: ['four', 'five', 'two'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Отлично! Теперь ты можешь рассказать о себе! Ты большой молодец!' }
      ]
    },

    /* ================= УРОК 3 ================= */
    {
      id: 'g1_u3',
      title: 'Урок 3: Откуда ты?',
      desc: 'Повторяем числа и приветствия. Учимся спрашивать, откуда человек родом.',
      topics: ['🔁 Повторение: числа, приветствия', '🌍 Страны и города', '❓ Вопрос "Where are you from?"'],
      explain: ['selfIntro', 'whQuestions', 'numbers'],
      scenes: [
        // ===== ПОВТОРЕНИЕ =====
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Луни, а сколько тебе лет? Я знаю, как спросить!' },
        { type: 'task', kind: 'choose', question: 'Как спросить «Сколько тебе лет?»',
          options: ['What is your name?', 'How old are you?', 'Where are you from?'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как сказать «два»?',
          options: ['two', 'ten', 'three'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Мне три года',
          words: ['I', 'am', 'three', 'years', 'old', 'seven'], answer: ['I', 'am', 'three'] },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ apple',
          options: ['a', 'an'], answer: 1 },

        // ===== НОВОЕ =====
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А теперь важный вопрос: <b>Where are you from?</b> (веэ а ю фром — откуда ты?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>I am from Russia! I am from Moscow!</b> (ай эм фром раша — я из России)' },
        { type: 'memo', memo: 'selfIntro' },
        { type: 'task', kind: 'choose', question: 'Как спросить «Откуда ты?»',
          options: ['Where are you from?', 'How are you?', 'How old are you?'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как ответить на «Where are you from?»',
          options: ['I am from Russia', 'My name is Russia', 'I am fine'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как спросить «Как дела?»',
          options: ['Where are you from?', 'How are you?', 'What is your name?'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как ответить на «How are you?»',
          options: ['I am fine, thank you', 'I am from Moscow', 'My name is Bobby'], answer: 0 },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Откуда ты?',
          words: ['Where', 'are', 'you', 'from', 'is', 'I'], answer: ['Where', 'are', 'you', 'from'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Я из России',
          words: ['I', 'am', 'from', 'Russia', 'you', 'is'], answer: ['I', 'am', 'from', 'Russia'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я из Москвы',
          words: ['I', 'am', 'from', 'Moscow', 'is', 'Russia'], answer: ['I', 'am', 'from', 'Moscow'] },
        { type: 'task', kind: 'choose', question: 'Как сказать «Как дела?»',
          options: ['Where are you from?', 'How are you?', 'What is this?'], answer: 1 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Отлично! Now I know everything about you! Теперь я знаю о тебе всё!' }
      ]
    },

    /* ================= УРОК 4 ================= */
    {
      id: 'g1_u4',
      title: 'Урок 4: Лесные друзья',
      desc: 'Повторяем рассказ о себе и числа. Учим множественное число и знакомимся с животными.',
      topics: ['🔁 Повторение: числа, откуда ты', '🐈 Множественное число -s/-es', '❓ Вопрос "What is this?"'],
      explain: ['plural', 'whQuestions'],
      scenes: [
        // ===== ПОВТОРЕНИЕ =====
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Пойдём знакомиться с моими друзьями! Но сначала — проверим, что ты помнишь.' },
        { type: 'task', kind: 'choose', question: 'Как спросить «Откуда ты?»',
          options: ['Where are you from?', 'How old are you?', 'What is this?'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Я из России',
          words: ['I', 'am', 'from', 'Russia', 'Moscow', 'is'], answer: ['I', 'am', 'from', 'Russia'] },
        { type: 'task', kind: 'choose', question: 'Как сказать «мне пять лет»?',
          options: ['I am fine', 'I am five', 'My name is five'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Cat', ipa: '[kæt]', ruRead: 'кэт',
          options: ['🐶', '🐱', '🦊'], answer: 1 },

        // ===== НОВОЕ =====
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! One cat. Two cats! Три кота!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Ого! Если их много, мы добавляем <b>-s</b> в конце? One dog → two dogs!' },
        { type: 'memo', memo: 'plural' },
        { type: 'task', kind: 'choose', question: 'Как сказать «собаки» (много)?',
          options: ['a dog', 'dogs', 'doges'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как сказать «мячи» (много)?',
          options: ['ball', 'balls', 'balles'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как сказать «коробки» (много)?',
          options: ['boxs', 'box', 'boxes'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Fox', ipa: '[fɒks]', ruRead: 'фокс',
          options: ['🦊', '🐰', '🦉'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Bear', ipa: '[beə]', ruRead: 'бэа',
          options: ['🐻', '🦊', '🐶'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Owl', ipa: '[aʊl]', ruRead: 'аул',
          options: ['🦉', '🐱', '🐰'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Rabbit', ipa: '[ˈræbɪt]', ruRead: 'рэбит',
          options: ['🐻', '🐰', '🦊'], answer: 1 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А теперь вопрос: <b>What is this?</b> (вот из зис — Что это?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>This is a fox!</b> А если много — <b>These are foxes!</b>' },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?',
          words: ['What', 'is', 'this', 'that', 'name', 'you'], answer: ['What', 'is', 'this'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Это кот',
          words: ['This', 'is', 'a', 'cat', 'are', 'an'], answer: ['This', 'is', 'a', 'cat'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Это лиса',
          words: ['This', 'is', 'a', 'fox', 'are', 'an'], answer: ['This', 'is', 'a', 'fox'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Вот это да! Ты знаешь всех моих друзей! Молодец, Бобби!' }
      ]
    },

    /* ================= УРОК 5 ================= */
    {
      id: 'g1_u5',
      title: 'Урок 5: Погода в лесу',
      desc: 'Повторяем животных и множественное число. Учимся говорить о погоде.',
      topics: ['🔁 Повторение: животные, множественное число', '☀️ Погода', '❓ Вопрос "What is the weather like?"'],
      explain: ['weather', 'whQuestions'],
      scenes: [
        // ===== ПОВТОРЕНИЕ =====
        { type: 'story', text: 'Друзья вышли на полянку. Над лесом собираются тучи.' },
        { type: 'task', kind: 'choose', question: 'Как сказать «лисы» (много)?',
          options: ['fox', 'foxes', 'foxs'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Owl', ipa: '[aʊl]', ruRead: 'аул',
          options: ['🦉', '🐱', '🐶'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как спросить «Что это?»',
          options: ['What is this?', 'Who are you?', 'Where are you from?'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Это сова',
          words: ['This', 'is', 'an', 'owl', 'are', 'a'], answer: ['This', 'is', 'an', 'owl'] },

        // ===== НОВОЕ =====
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Луни, а какая сегодня погода? Как спросить?' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>What\'s the weather like today?</b> (вотс зэ везэ лайк тудэй)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Look! <b>It\'s sunny!</b> (итс сани — солнечно!)' },
        { type: 'memo', memo: 'weather' },
        { type: 'task', kind: 'wp', word: 'Sun', ipa: '[sʌn]', ruRead: 'сан',
          options: ['🌧️', '☀️', '❄️'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Rainbow', ipa: '[ˈreɪnbəʊ]', ruRead: 'рейнбоу',
          options: ['🌈', '☀️', '⭐'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Если на улице холодно, мы говорим:',
          options: ["It's sunny", "It's cold", "It's windy"], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Если идёт дождь, мы говорим:',
          options: ["It's sunny", "It's rainy", "It's windy"], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как спросить «Какая сегодня погода?»',
          options: ['How are you?', 'What is the weather like today?', 'Where are you from?'], answer: 1 },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Какая сегодня погода?',
          words: ['What', 'is', 'the', 'weather', 'like', 'today', 'am'], answer: ['What', 'is', 'the', 'weather', 'like', 'today'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Сегодня солнечно',
          words: ['It', 'is', 'sunny', 'today', 'is', 'cold'], answer: ['It', 'is', 'sunny', 'today'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Сегодня дождливо',
          words: ['It', 'is', 'rainy', 'today', 'sunny', 'am'], answer: ['It', 'is', 'rainy', 'today'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Молодец! Теперь ты всегда сможешь рассказать о погоде!' }
      ]
    },

    /* ================= УРОК 6 ================= */
    {
      id: 'g1_u6',
      title: 'Урок 6: Разноцветный лес',
      desc: 'Повторяем погоду. Учим цвета и вопрос «What color is it?».',
      topics: ['🔁 Повторение: погода, вопросы', '🌈 Цвета', '❓ Вопрос "What color is it?"'],
      explain: ['colors', 'weather', 'whQuestions'],
      scenes: [
        // ===== ПОВТОРЕНИЕ =====
        { type: 'story', text: 'После дождя выглянуло солнце, и появилась радуга.' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Сегодня солнечно»?',
          options: ['It is sunny today', 'It is rainy', 'It is cold'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как спросить «Какая погода?»',
          options: ['What is this?', 'What is the weather like?', 'Where are you from?'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Сегодня дождливо',
          words: ['It', 'is', 'rainy', 'today', 'sunny', 'is'], answer: ['It', 'is', 'rainy', 'today'] },
        { type: 'task', kind: 'choose', question: 'Как сказать «совы» (много)?',
          options: ['owl', 'owls', 'owles'], answer: 1 },

        // ===== НОВОЕ =====
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look at the rainbow! Какие красивые цвета!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Red, orange, yellow, green, blue! Так много цветов!' },
        { type: 'memo', memo: 'colors' },
        { type: 'task', kind: 'wp', word: 'Red', ipa: '[red]', ruRead: 'рэд',
          options: ['🔴', '🔵', '🟢'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Blue', ipa: '[bluː]', ruRead: 'блу',
          options: ['🔴', '🔵', '🟢'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Yellow', ipa: '[ˈjeləʊ]', ruRead: 'еллоу',
          options: ['❤️', '💛', '💙'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Какого цвета солнце?',
          options: ['Red', 'Green', 'Yellow'], answer: 2 },
        { type: 'task', kind: 'choose', question: 'Какого цвета трава?',
          options: ['Red', 'Green', 'Blue'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Какого цвета небо (sky)?',
          options: ['Red', 'Green', 'Blue'], answer: 2 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>What color is it?</b> (вот кало из ит — Какого это цвета?)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>It is red!</b> (ит из рэд — Оно красное!)' },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Какого это цвета?',
          words: ['What', 'color', 'is', 'it', 'are', 'name'], answer: ['What', 'color', 'is', 'it'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Оно синее',
          words: ['It', 'is', 'blue', 'red', 'am', 'are'], answer: ['It', 'is', 'blue'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Какого цвета мяч? — Он красный',
          words: ['What', 'color', 'is', 'the', 'ball', 'It', 'is', 'red'], answer: ['What', 'color', 'is', 'the', 'ball'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Ура! Теперь ты знаешь все цвета! Ты настоящий художник, Бобби! 🎨' }
      ]
    },
    /* ================= УРОК 7 ================= */
    {
      id: 'g1_u7',
      title: 'Урок 7: Вкусный пикник',
      desc: 'Повторяем цвета и артикли. Учим фразу «I like…» и новые слова про еду.',
      topics: ['🔁 Повторение: цвета, артикли', '🍎 Еда и I like', '❓ Вопрос "Do you like?"'],
      explain: ['svo', 'articles', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Друзья проголодались и нашли большую яблоню на поляне.' },
        { type: 'task', kind: 'choose', question: 'Выбери артикль:', sub: '___ apple', options: ['a', 'an'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Yellow', ipa: '[ˈjeləʊ]', ruRead: 'еллоу', options: ['❤️', '💛', '💙'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Какого цвета трава?', options: ['Red', 'Blue', 'Green'], answer: 2 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Wow! Apples! <b>I like apples!</b> (ай лайк эплз — я люблю яблоки)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни: <b>I like …</b> значит «Я люблю …». I like apples too!' },
        { type: 'memo', memo: 'svo' },
        { type: 'task', kind: 'wp', word: 'Apple', ipa: '[ˈæpl]', ruRead: 'эпл', options: ['🍎', '🍌', '🍇'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Banana', ipa: '[bəˈnɑːnə]', ruRead: 'банэна', options: ['🍎', '🍌', '🍇'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Cake', ipa: '[keɪk]', ruRead: 'кейк', options: ['🎂', '🍎', '🧃'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Juice', ipa: '[dʒuːs]', ruRead: 'джус', options: ['🥛', '🧃', '💧'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю яблоки', words: ['I', 'like', 'apples', 'am', 'banana'], answer: ['I', 'like', 'apples'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю бананы', words: ['I', 'like', 'bananas', 'apple'], answer: ['I', 'like', 'bananas'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А теперь спросим: <b>Do you like cake?</b> (ду ю лайк кейк — Ты любишь торт?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь торт?', words: ['Do', 'you', 'like', 'cake', 'apples'], answer: ['Do', 'you', 'like', 'cake'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь сок?', words: ['Do', 'you', 'like', 'juice', 'am'], answer: ['Do', 'you', 'like', 'juice'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я люблю торт', words: ['I', 'like', 'cake', 'am', 'you'], answer: ['I', 'like', 'cake'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Какой вкусный пикник! Спасибо, Луни!' }
      ]
    },

    /* ================= УРОК 8 ================= */
    {
      id: 'g1_u8',
      title: 'Урок 8: Мороженое и джем',
      desc: 'Повторяем I like. Учимся говорить, что мы НЕ любим (I don\'t like).',
      topics: ['🔁 Повторение: I like, еда', '🍦 Еда', '❌ Отрицание I don\'t like'],
      explain: ['svo', 'present-simple'],
      scenes: [
        { type: 'story', text: 'Друзья нашли мороженое и банку джема.' },
        { type: 'task', kind: 'choose', question: 'Как сказать «Я люблю яблоки»?', options: ['I like apples', 'I am apples', 'My name is apples'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь бананы?', words: ['Do', 'you', 'like', 'bananas', 'apples'], answer: ['Do', 'you', 'like', 'bananas'] },
        { type: 'task', kind: 'wp', word: 'Apple', ipa: '[ˈæpl]', ruRead: 'эпл', options: ['🍎', '🍌', '🍇'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'А еще у нас есть мороженое! <b>Ice cream!</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А я не люблю джем. <b>I don\'t like jam.</b> (ай донт лайк джэм)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Значит, чтобы сказать «не люблю», добавляем <b>don\'t</b>?' },
        { type: 'memo', memo: 'present-simple' },
        { type: 'task', kind: 'wp', word: 'Ice cream', ipa: '[ˈaɪs kriːm]', ruRead: 'айс крим', options: ['🍦', '🍯', '🍕'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Jam', ipa: '[dʒæm]', ruRead: 'джэм', options: ['🍦', '🍯', '🍕'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Grapes', ipa: '[ɡreɪps]', ruRead: 'грейпс', options: ['🍇', '🍋', '🍎'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Lemon', ipa: '[ˈlemən]', ruRead: 'лемон', options: ['🍇', '🍋', '🍎'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как сказать «Я не люблю джем»?', options: ['I like jam', "I don't like jam", 'I am jam'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не люблю мороженое', words: ['I', "don't", 'like', 'ice', 'cream'], answer: ['I', "don't", 'like', 'ice', 'cream'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не люблю виноград', words: ['I', "don't", 'like', 'grapes'], answer: ['I', "don't", 'like', 'grapes'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я не люблю лимон', words: ['I', "don't", 'like', 'lemon'], answer: ['I', "don't", 'like', 'lemon'] },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Отлично! Теперь ты можешь сказать, что ты любишь, а что нет!' }
      ]
    },

    /* ================= УРОК 9 ================= */
    {
      id: 'g1_u9',
      title: 'Урок 9: Молочная река',
      desc: 'Повторяем I like / I don\'t like. Учимся спрашивать «What do you like?».',
      topics: ['🔁 Повторение: I like / I don\'t like', '🥛 Молочные продукты', '❓ Вопрос "What do you like?"'],
      explain: ['svo', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Друзья вышли к молочной реке, где паслась корова.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю мороженое', words: ['I', 'like', 'ice', 'cream', 'am'], answer: ['I', 'like', 'ice', 'cream'] },
        { type: 'task', kind: 'build', label: 'Собери отрицание', ru: 'Я не люблю джем', words: ['I', "don't", 'like', 'jam'], answer: ['I', "don't", 'like', 'jam'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь виноград?', words: ['Do', 'you', 'like', 'grapes'], answer: ['Do', 'you', 'like', 'grapes'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Корова дает молоко: <b>Milk</b>. А что еще ты любишь, Бобби?' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I like pizza! I like watermelon! And I like eggs!' },
        { type: 'task', kind: 'wp', word: 'Milk', ipa: '[mɪlk]', ruRead: 'милк', options: ['🥛', '🧃', '💧'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Pizza', ipa: '[ˈpiːtsə]', ruRead: 'пицца', options: ['🍕', '🥛', '🍉'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Watermelon', ipa: '[ˈwɔːtəmelən]', ruRead: 'вотэмелон', options: ['🍎', '🍉', '🍋'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Egg', ipa: '[eɡ]', ruRead: 'эг', options: ['🥚', '🍕', '🍉'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Спрашиваем: <b>What do you like?</b> (вот ду ю лайк — Что ты любишь?)' },
        { type: 'memo', memo: 'whQuestions' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты любишь?', words: ['What', 'do', 'you', 'like', 'am'], answer: ['What', 'do', 'you', 'like'] },
        { type: 'task', kind: 'build', label: 'Собери ответ', ru: 'Я люблю пиццу', words: ['I', 'like', 'pizza', 'am'], answer: ['I', 'like', 'pizza'] },
        { type: 'task', kind: 'choose', question: 'Как спросить «Что ты любишь?»', options: ['What is your name?', 'What do you like?', 'How old are you?'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я люблю молоко', words: ['I', 'like', 'milk', 'am'], answer: ['I', 'like', 'milk'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Молодец! Ты знаешь много слов про еду!' }
      ]
    },

    /* ================= УРОК 10 ================= */
    {
      id: 'g1_u10',
      title: 'Урок 10: В гостях у семьи Бобби',
      desc: 'Повторяем еду. Учим членов семьи и фразу «This is my…».',
      topics: ['🔁 Повторение: I like, еда', '👨‍👩‍👧 Семья', '❓ Вопрос "Who is this?"'],
      explain: ['family', 'whQuestions', 'svo'],
      scenes: [
        { type: 'story', text: 'Наконец Бобби и Луни добрались до дома Бобби.' },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю пиццу', words: ['I', 'like', 'pizza', 'am'], answer: ['I', 'like', 'pizza'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты любишь?', words: ['What', 'do', 'you', 'like'], answer: ['What', 'do', 'you', 'like'] },
        { type: 'task', kind: 'wp', word: 'Milk', ipa: '[mɪlk]', ruRead: 'милк', options: ['🥛', '🧃', '💧'], answer: 0 },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'This is my house! А это моя мама. <b>This is my mom!</b>' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Nice to meet you! Запомни: <b>This is my …</b> — Это мой/моя …' },
        { type: 'memo', memo: 'family' },
        { type: 'task', kind: 'wp', word: 'Mom', ipa: '[mʌm]', ruRead: 'мам', options: ['👩', '👨', '👧'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Dad', ipa: '[dæd]', ruRead: 'дэд', options: ['👩', '👨', '👦'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Sister', ipa: '[ˈsɪstə]', ruRead: 'систэ', options: ['👩', '👨', '👧'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Brother', ipa: '[ˈbrʌðə]', ruRead: 'братэ', options: ['👩', '👨', '👦'], answer: 2 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это моя мама', words: ['This', 'is', 'my', 'mom', 'dad'], answer: ['This', 'is', 'my', 'mom'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это мой брат', words: ['This', 'is', 'my', 'brother', 'sister'], answer: ['This', 'is', 'my', 'brother'] },
        { type: 'task', kind: 'choose', question: 'Как сказать «Это мой папа»?', options: ['This is my dad', 'This is my mom', 'I am dad'], answer: 0 },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'А теперь спросим: <b>Who is this?</b> (ху из зис — Кто это?)' },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Кто это?', words: ['Who', 'is', 'this', 'that', 'my'], answer: ['Who', 'is', 'this'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Это моя сестра', words: ['This', 'is', 'my', 'sister', 'brother'], answer: ['This', 'is', 'my', 'sister'] }
      ]
    },

    /* ================= УРОК 11 ================= */
    {
      id: 'g1_u11',
      title: 'Урок 11: Бабушка и дедушка',
      desc: 'Повторяем семью. Учим бабушку и дедушку, тренируем Who is this?',
      topics: ['🔁 Повторение: mom, dad, brother, sister', '👵 Бабушка и дедушка', '❓ Who is this?'],
      explain: ['family', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Бобби приглашает Луни в гости к бабушке и дедушке.' },
        { type: 'task', kind: 'wp', word: 'Mom', ipa: '[mʌm]', ruRead: 'мам', options: ['👩', '👨', '👧'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это мой брат', words: ['This', 'is', 'my', 'brother', 'sister'], answer: ['This', 'is', 'my', 'brother'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Кто это?', words: ['Who', 'is', 'this', 'that'], answer: ['Who', 'is', 'this'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'This is my grandma! (бабушка) And this is my grandpa! (дедушка)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Nice to meet you, grandma and grandpa!' },
        { type: 'task', kind: 'wp', word: 'Grandma', ipa: '[ˈɡrænmɑː]', ruRead: 'грэнма', options: ['👵', '👴', '👩'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Grandpa', ipa: '[ˈɡrænpɑː]', ruRead: 'грэнпа', options: ['👵', '👴', '👨'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это моя бабушка', words: ['This', 'is', 'my', 'grandma', 'grandpa'], answer: ['This', 'is', 'my', 'grandma'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это мой дедушка', words: ['This', 'is', 'my', 'grandpa', 'grandma'], answer: ['This', 'is', 'my', 'grandpa'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Кто это? Это моя бабушка', words: ['Who', 'is', 'this', 'This', 'is', 'my', 'grandma'], answer: ['Who', 'is', 'this'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Кто это?', words: ['Who', 'is', 'this', 'grandma'], answer: ['Who', 'is', 'this'] },
        { type: 'task', kind: 'choose', question: 'Как ответить «Кто это?» про бабушку?', options: ['This is my grandma', 'I like grandma', 'How old are you'], answer: 0 }
      ]
    },

    /* ================= УРОК 12 ================= */
    {
      id: 'g1_u12',
      title: 'Урок 12: Дом, милый дом',
      desc: 'Повторяем семью. Учим слова про дом и вопрос «What is this?».',
      topics: ['🔁 Повторение: семья', '🏠 Дом, мебель', '❓ What is this?'],
      explain: ['whQuestions', 'articles'],
      scenes: [
        { type: 'story', text: 'Луни исследует дом Бобби. Ему всё интересно!' },
        { type: 'task', kind: 'wp', word: 'Grandma', ipa: '[ˈɡrænmɑː]', ruRead: 'грэнма', options: ['👵', '👴', '👩'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это мой дедушка', words: ['This', 'is', 'my', 'grandpa', 'grandma'], answer: ['This', 'is', 'my', 'grandpa'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Кто это?', words: ['Who', 'is', 'this', 'what'], answer: ['Who', 'is', 'this'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'What is this? <b>This is a house!</b> (хаус — дом)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'And this is a door! (до — дверь) And this is a lamp! (лэмп — лампа)' },
        { type: 'memo', memo: 'articles' },
        { type: 'task', kind: 'wp', word: 'House', ipa: '[haʊs]', ruRead: 'хаус', options: ['🏠', '🚪', '💡'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Door', ipa: '[dɔː]', ruRead: 'до', options: ['🏠', '🚪', '💡'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Lamp', ipa: '[læmp]', ruRead: 'лэмп', options: ['🏠', '🚪', '💡'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Key', ipa: '[kiː]', ruRead: 'ки', options: ['🔑', '🏠', '🚪'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это дом', words: ['This', 'is', 'a', 'house', 'door'], answer: ['This', 'is', 'a', 'house'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это дверь', words: ['This', 'is', 'a', 'door', 'house'], answer: ['This', 'is', 'a', 'door'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this', 'who'], answer: ['What', 'is', 'this'] },
        { type: 'task', kind: 'choose', question: 'Как спросить «Что это?»', options: ['Who is this?', 'What is this?', 'Where are you from?'], answer: 1 },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Это лампа', words: ['This', 'is', 'a', 'lamp', 'door'], answer: ['This', 'is', 'a', 'lamp'] }
      ]
    },

    /* ================= УРОК 13 ================= */
    {
      id: 'g1_u13',
      title: 'Урок 13: Игрушки Бобби',
      desc: 'Повторяем дом. Учимся говорить «У меня есть…» (I have a…).',
      topics: ['🔁 Повторение: дом', '🪀 Игрушки', '❓ Вопрос "Do you have?"'],
      explain: ['toys', 'whQuestions', 'svo'],
      scenes: [
        { type: 'story', text: 'Бобби приглашает Луни в свою комнату.' },
        { type: 'task', kind: 'wp', word: 'House', ipa: '[haʊs]', ruRead: 'хаус', options: ['🏠', '🚪', '💡'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this', 'who'], answer: ['What', 'is', 'this'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это лампа', words: ['This', 'is', 'a', 'lamp'], answer: ['This', 'is', 'a', 'lamp'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Look! <b>I have a ball!</b> (ай хэв э бол — у меня есть мяч)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Запомни: <b>I have a …</b> — У меня есть …' },
        { type: 'memo', memo: 'toys' },
        { type: 'task', kind: 'wp', word: 'Ball', ipa: '[bɔːl]', ruRead: 'бол', options: ['🪁', '⚽', '🪀'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Kite', ipa: '[kaɪt]', ruRead: 'кайт', options: ['🪁', '⚽', '🪀'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Yo-yo', ipa: '[ˈjəʊjəʊ]', ruRead: 'йоу-йоу', options: ['🪁', '⚽', '🪀'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Train', ipa: '[treɪn]', ruRead: 'трейн', options: ['🚂', '⚽', '🪁'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть мяч', words: ['I', 'have', 'a', 'ball', 'kite'], answer: ['I', 'have', 'a', 'ball'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть воздушный змей', words: ['I', 'have', 'a', 'kite', 'ball'], answer: ['I', 'have', 'a', 'kite'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть мяч?', words: ['Do', 'you', 'have', 'a', 'ball'], answer: ['Do', 'you', 'have', 'a', 'ball'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'У меня есть поезд', words: ['I', 'have', 'a', 'train', 'ball'], answer: ['I', 'have', 'a', 'train'] }
      ]
    },

    /* ================= УРОК 14 ================= */
    {
      id: 'g1_u14',
      title: 'Урок 14: Космическое приключение',
      desc: 'Повторяем I have. Учимся говорить про космос и мечтать.',
      topics: ['🔁 Повторение: I have, игрушки', '🚀 Космос', '❓ Сборка предложений'],
      explain: ['toys', 'svo'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни играют в космонавтов.' },
        { type: 'task', kind: 'wp', word: 'Ball', ipa: '[bɔːl]', ruRead: 'бол', options: ['🪁', '⚽', '🪀'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть мяч', words: ['I', 'have', 'a', 'ball'], answer: ['I', 'have', 'a', 'ball'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'У тебя есть воздушный змей?', words: ['Do', 'you', 'have', 'a', 'kite'], answer: ['Do', 'you', 'have', 'a', 'kite'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'I have a rocket! (рокет — ракета) Полетели!' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! A UFO! (ю-эф-оу — НЛО) And a star! (ста — звезда)' },
        { type: 'task', kind: 'wp', word: 'Rocket', ipa: '[ˈrɒkɪt]', ruRead: 'рокет', options: ['🚀', '🛸', '⭐'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'UFO', ipa: '[ˌjuːefˈəʊ]', ruRead: 'ю-эф-оу', options: ['🚀', '🛸', '⭐'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Star', ipa: '[stɑː]', ruRead: 'ста', options: ['🚀', '🛸', '⭐'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Moon', ipa: '[muːn]', ruRead: 'мун', options: ['🌙', '⭐', '🚀'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть ракета', words: ['I', 'have', 'a', 'rocket', 'star'], answer: ['I', 'have', 'a', 'rocket'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу звезду', words: ['I', 'see', 'a', 'star', 'moon'], answer: ['I', 'see', 'a', 'star'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this', 'that'], answer: ['What', 'is', 'this'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Это луна', words: ['This', 'is', 'the', 'moon', 'star'], answer: ['This', 'is', 'the', 'moon'] }
      ]
    },

    /* ================= УРОК 15 ================= */
    {
      id: 'g1_u15',
      title: 'Урок 15: Ночные друзья',
      desc: 'Повторяем космос. Учимся прощаться и желать спокойной ночи.',
      topics: ['🔁 Повторение: космос, звёзды', '🌙 Ночь и прощания', '❓ Сборка фраз'],
      explain: ['greetings', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Уже поздно. Звёзды светят над лесом.' },
        { type: 'task', kind: 'wp', word: 'Rocket', ipa: '[ˈrɒkɪt]', ruRead: 'рокет', options: ['🚀', '🛸', '⭐'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'У меня есть ракета', words: ['I', 'have', 'a', 'rocket'], answer: ['I', 'have', 'a', 'rocket'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу луну', words: ['I', 'see', 'the', 'moon'], answer: ['I', 'see', 'the', 'moon'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, уже ночь. <b>Good night!</b> (гуд найт — Спокойной ночи!)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: '<b>Good night, Lunni!</b> Спасибо за день!' },
        { type: 'memo', memo: 'greetings' },
        { type: 'task', kind: 'wp', word: 'Night', ipa: '[naɪt]', ruRead: 'найт', options: ['🌙', '☀️', '⭐'], answer: 0 },
        { type: 'task', kind: 'choose', question: 'Как сказать «Спокойной ночи»?', options: ['Good morning', 'Good night', 'Nice to meet you'], answer: 1 },
        { type: 'task', kind: 'choose', question: 'Как поздороваться днём?', options: ['Good night', 'Good morning', 'Goodbye'], answer: 1 },
        { type: 'task', kind: 'build', label: 'Собери фразу', ru: 'Спокойной ночи', words: ['Good', 'night', 'morning'], answer: ['Good', 'night'] },
        { type: 'task', kind: 'build', label: 'Собери фразу', ru: 'Доброе утро', words: ['Good', 'morning', 'night'], answer: ['Good', 'morning'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Спокойной ночи, Луни', words: ['Good', 'night', 'Lunni', 'morning'], answer: ['Good', 'night', 'Lunni'] },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Мяу! Сладких снов, Бобби!' }
      ]
    },

    /* ================= УРОК 16 ================= */
    {
      id: 'g1_u16',
      title: 'Урок 16: Животные зоопарка',
      desc: 'Повторяем животных из леса. Учим диких животных и I see a…',
      topics: ['🔁 Повторение: cat, dog, fox, owl', '🦁 Дикие животные', '❓ What do you see?'],
      explain: ['whQuestions', 'svo'],
      scenes: [
        { type: 'story', text: 'Новый день. Бобби и Луни идут в зоопарк!' },
        { type: 'task', kind: 'wp', word: 'Fox', ipa: '[fɒks]', ruRead: 'фокс', options: ['🦊', '🐰', '🦉'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Owl', ipa: '[aʊl]', ruRead: 'аул', options: ['🦉', '🐻', '🐰'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это лиса', words: ['This', 'is', 'a', 'fox', 'owl'], answer: ['This', 'is', 'a', 'fox'] },

        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Wow! <b>I see a lion!</b> (ай си э лайон — Я вижу льва)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'And I see a tiger! (тайге — тигр) И зебру! Zebra!' },
        { type: 'task', kind: 'wp', word: 'Lion', ipa: '[ˈlaɪən]', ruRead: 'лайон', options: ['🦁', '🐯', '🦓'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Tiger', ipa: '[ˈtaɪɡə]', ruRead: 'тайге', options: ['🦁', '🐯', '🦓'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Zebra', ipa: '[ˈzebrə]', ruRead: 'зебра', options: ['🦁', '🐯', '🦓'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Giraffe', ipa: '[dʒəˈrɑːf]', ruRead: 'джираф', options: ['🦒', '🦓', '🦁'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу льва', words: ['I', 'see', 'a', 'lion', 'tiger'], answer: ['I', 'see', 'a', 'lion'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу тигра', words: ['I', 'see', 'a', 'tiger', 'lion'], answer: ['I', 'see', 'a', 'tiger'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты видишь?', words: ['What', 'do', 'you', 'see', 'is'], answer: ['What', 'do', 'you', 'see'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я вижу зебру', words: ['I', 'see', 'a', 'zebra', 'lion'], answer: ['I', 'see', 'a', 'zebra'] }
      ]
    },

    /* ================= УРОК 17 ================= */
    {
      id: 'g1_u17',
      title: 'Урок 17: Подводный мир',
      desc: 'Повторяем зоопарк. Учимся называть морских животных.',
      topics: ['🔁 Повторение: зоопарк, I see', '🐟 Морские обитатели', '❓ What do you see?'],
      explain: ['whQuestions', 'svo'],
      scenes: [
        { type: 'story', text: 'Бобби и Луни отправились в океанариум.' },
        { type: 'task', kind: 'wp', word: 'Lion', ipa: '[ˈlaɪən]', ruRead: 'лайон', options: ['🦁', '🐯', '🦓'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу льва', words: ['I', 'see', 'a', 'lion'], answer: ['I', 'see', 'a', 'lion'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты видишь?', words: ['What', 'do', 'you', 'see'], answer: ['What', 'do', 'you', 'see'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! <b>I see a fish!</b> (фиш — рыба) А вон там — кит! Whale!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Wow! An octopus! (октопус — осьминог) And a jellyfish! (джелифиш — медуза)' },
        { type: 'task', kind: 'wp', word: 'Fish', ipa: '[fɪʃ]', ruRead: 'фиш', options: ['🐟', '🐋', '🐙'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Whale', ipa: '[weɪl]', ruRead: 'вейл', options: ['🐟', '🐋', '🐙'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Octopus', ipa: '[ˈɒktəpəs]', ruRead: 'октопус', options: ['🐟', '🐋', '🐙'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Jellyfish', ipa: '[ˈdʒelifɪʃ]', ruRead: 'джелифиш', options: ['🪼', '🐟', '🐙'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу рыбу', words: ['I', 'see', 'a', 'fish', 'whale'], answer: ['I', 'see', 'a', 'fish'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу кита', words: ['I', 'see', 'a', 'whale', 'fish'], answer: ['I', 'see', 'a', 'whale'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты видишь?', words: ['What', 'do', 'you', 'see'], answer: ['What', 'do', 'you', 'see'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я вижу осьминога', words: ['I', 'see', 'an', 'octopus', 'fish'], answer: ['I', 'see', 'an', 'octopus'] }
      ]
    },

    /* ================= УРОК 18 ================= */
    {
      id: 'g1_u18',
      title: 'Урок 18: Насекомые и лягушки',
      desc: 'Повторяем морских животных. Учим насекомых и других обитателей пруда.',
      topics: ['🔁 Повторение: морские животные', '🐛 Насекомые', '❓ Сборка фраз'],
      explain: ['articles', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Друзья нашли пруд в лесу. Кто тут живёт?' },
        { type: 'task', kind: 'wp', word: 'Fish', ipa: '[fɪʃ]', ruRead: 'фиш', options: ['🐟', '🐋', '🐙'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу рыбу', words: ['I', 'see', 'a', 'fish'], answer: ['I', 'see', 'a', 'fish'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this'], answer: ['What', 'is', 'this'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Look! <b>I see an ant!</b> (энт — муравей) А вот насекомое! Insect!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Ой, это лягушка! Frog! А вон змея! Snake!' },
        { type: 'task', kind: 'wp', word: 'Ant', ipa: '[ænt]', ruRead: 'энт', options: ['🐜', '🐛', '🐸'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Insect', ipa: '[ˈɪnsekt]', ruRead: 'инсект', options: ['🐜', '🐛', '🐸'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Frog', ipa: '[frɒɡ]', ruRead: 'фрог', options: ['🐜', '🐛', '🐸'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Snake', ipa: '[sneɪk]', ruRead: 'снейк', options: ['🐍', '🐸', '🐛'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу муравья', words: ['I', 'see', 'an', 'ant', 'a'], answer: ['I', 'see', 'an', 'ant'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу лягушку', words: ['I', 'see', 'a', 'frog', 'snake'], answer: ['I', 'see', 'a', 'frog'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что ты видишь?', words: ['What', 'do', 'you', 'see'], answer: ['What', 'do', 'you', 'see'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я вижу змею', words: ['I', 'see', 'a', 'snake', 'frog'], answer: ['I', 'see', 'a', 'snake'] }
      ]
    },

    /* ================= УРОК 19 ================= */
    {
      id: 'g1_u19',
      title: 'Урок 19: Волшебный сад',
      desc: 'Повторяем насекомых. Учимся рассказывать про растения, деревья и цветы.',
      topics: ['🔁 Повторение: животные, I see', '🌳 Природа', '❓ What is this?'],
      explain: ['whQuestions', 'articles'],
      scenes: [
        { type: 'story', text: 'Луни показывает Бобби свой волшебный сад.' },
        { type: 'task', kind: 'wp', word: 'Ant', ipa: '[ænt]', ruRead: 'энт', options: ['🐜', '🐛', '🐸'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я вижу лягушку', words: ['I', 'see', 'a', 'frog', 'ant'], answer: ['I', 'see', 'a', 'frog'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this'], answer: ['What', 'is', 'this'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Welcome to my magic garden! <b>This is a tree!</b> (три — дерево)' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'And this is a flower! (флауэ — цветок) Wow, beautiful!' },
        { type: 'task', kind: 'wp', word: 'Tree', ipa: '[triː]', ruRead: 'три', options: ['🌳', '🌸', '🪺'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Flower', ipa: '[ˈflaʊə]', ruRead: 'флауэ', options: ['🌳', '🌸', '🪺'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Nest', ipa: '[nest]', ruRead: 'нест', options: ['🌳', '🌸', '🪺'], answer: 2 },
        { type: 'task', kind: 'wp', word: 'Butterfly', ipa: '[ˈbʌtəflaɪ]', ruRead: 'батэфлай', options: ['🦋', '🌸', '🌳'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это дерево', words: ['This', 'is', 'a', 'tree', 'flower'], answer: ['This', 'is', 'a', 'tree'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это цветок', words: ['This', 'is', 'a', 'flower', 'tree'], answer: ['This', 'is', 'a', 'flower'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this'], answer: ['What', 'is', 'this'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Это бабочка', words: ['This', 'is', 'a', 'butterfly', 'flower'], answer: ['This', 'is', 'a', 'butterfly'] }
      ]
    },

    /* ================= УРОК 20 ================= */
    {
      id: 'g1_u20',
      title: 'Урок 20: До свидания, Луни!',
      desc: 'Большое повторение всего курса 1 класса: приветствия, семья, животные, игрушки, природа.',
      topics: ['🔁 Повторение: ВСЁ из 1 класса', '👋 Прощания', '🎉 Финал'],
      explain: ['greetings', 'whQuestions'],
      scenes: [
        { type: 'story', text: 'Лето заканчивается. Бобби пора возвращаться домой.' },
        { type: 'task', kind: 'build', label: 'Собери фразу', ru: 'Как тебя зовут?', words: ['What', 'is', 'your', 'name'], answer: ['What', 'is', 'your', 'name'] },
        { type: 'task', kind: 'build', label: 'Собери фразу', ru: 'Откуда ты?', words: ['Where', 'are', 'you', 'from'], answer: ['Where', 'are', 'you', 'from'] },
        { type: 'task', kind: 'build', label: 'Собери фразу', ru: 'Сколько тебе лет?', words: ['How', 'old', 'are', 'you'], answer: ['How', 'old', 'are', 'you'] },
        { type: 'task', kind: 'wp', word: 'Cat', ipa: '[kæt]', ruRead: 'кэт', options: ['🐱', '🐶', '🦊'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Dog', ipa: '[dɒɡ]', ruRead: 'дог', options: ['🐱', '🐶', '🦊'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Apple', ipa: '[ˈæpl]', ruRead: 'эпл', options: ['🍎', '🍌', '🍇'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Ball', ipa: '[bɔːl]', ruRead: 'бол', options: ['🪁', '⚽', '🪀'], answer: 1 },
        { type: 'task', kind: 'wp', word: 'Tree', ipa: '[triː]', ruRead: 'три', options: ['🌳', '🌸', '🪺'], answer: 0 },
        { type: 'task', kind: 'wp', word: 'Mom', ipa: '[mʌm]', ruRead: 'мам', options: ['👩', '👨', '👧'], answer: 0 },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Я люблю яблоки', words: ['I', 'like', 'apples'], answer: ['I', 'like', 'apples'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Ты любишь пиццу?', words: ['Do', 'you', 'like', 'pizza'], answer: ['Do', 'you', 'like', 'pizza'] },
        { type: 'task', kind: 'build', label: 'Собери предложение', ru: 'Это моя мама', words: ['This', 'is', 'my', 'mom'], answer: ['This', 'is', 'my', 'mom'] },
        { type: 'task', kind: 'build', label: 'Собери вопрос', ru: 'Что это?', words: ['What', 'is', 'this'], answer: ['What', 'is', 'this'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Я вижу льва', words: ['I', 'see', 'a', 'lion'], answer: ['I', 'see', 'a', 'lion'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Как дела?', words: ['How', 'are', 'you'], answer: ['How', 'are', 'you'] },
        { type: 'task', kind: 'translate', from: 'ru', text: 'Спокойной ночи', words: ['Good', 'night'], answer: ['Good', 'night'] },

        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'Бобби, ты молодец! Ты выучил столько слов и научился задавать вопросы!' },
        { type: 'story', speaker: 'Бобби', emoji: '🧒', text: 'Спасибо, Луни! <b>Goodbye!</b> (гудбай — До свидания!) <b>See you soon!</b> (си ю сун — Скоро увидимся!)' },
        { type: 'story', speaker: 'Луни', emoji: '🐱', text: 'See you soon, Bobby! 🐱💙 До встречи во 2 классе!' }
      ]
    }

  ]
};