window.TESTS_DATA = {
  grade1: {
    title: '1 класс', emoji: '🐣', subtitle: 'Фразы и первые слова',
    finalTest: { count: 12, title: 'Итоговый тест за 1 класс', desc: 'Случайные вопросы из всех тем · каждый раз новый вариант' },
    tests: [
      { id: 'articles', title: 'Артикли a / an', desc: 'Когда ставить «a», а когда «an»',
        questions: [
          { q: 'Выбери артикль: ___ cat', options: ['a', 'an'], answer: 0 },
          { q: 'Выбери артикль: ___ apple', options: ['a', 'an'], answer: 1 },
          { q: 'Выбери артикль: ___ dog', options: ['a', 'an'], answer: 0 },
          { q: 'Выбери артикль: ___ elephant', options: ['a', 'an'], answer: 1 },
          { q: 'Выбери артикль: ___ owl', options: ['a', 'an'], answer: 1 },
          { q: 'Выбери артикль: ___ ball', options: ['a', 'an'], answer: 0 },
          { q: 'Выбери артикль: ___ ice cream', options: ['a', 'an'], answer: 1 },
          { q: 'Выбери артикль: ___ fox', options: ['a', 'an'], answer: 0 }
        ]},
      { id: 'greetings', title: 'Приветствия и знакомство', desc: 'Как здороваться и знакомиться',
        questions: [
          { q: 'Как сказать «Приятно познакомиться»?', options: ['Nice to meet you', 'How old are you', 'Good night'], answer: 0 },
          { q: 'Как спросить «Как тебя зовут?»', options: ['How are you?', 'What is your name?', 'Where are you from?'], answer: 1 },
          { q: 'Как ответить «My name is Bobby»?', options: ['Мне 7 лет', 'Меня зовут Бобби', 'Откуда ты?'], answer: 1 },
          { q: 'Как сказать «До свидания»?', options: ['Goodbye', 'Hello', 'Nice to meet you'], answer: 0 },
          { q: 'Как спросить «Сколько тебе лет?»', options: ['How old are you?', 'How are you?', 'What is this?'], answer: 0 },
          { q: 'Как сказать «Спокойной ночи»?', options: ['Good morning', 'Good night', 'Goodbye'], answer: 1 },
          { q: 'Как ответить на «Where are you from?»', options: ['I am fine', 'I am from Russia', 'I am seven'], answer: 1 },
          { q: 'Как спросить «Как дела?»', options: ['How old are you?', 'How are you?', 'What is your name?'], answer: 1 }
        ]},
      { id: 'numbers_colors', title: 'Числа и цвета', desc: 'Счёт 1–10 и основные цвета',
        questions: [
          { q: 'Как сказать «три»?', options: ['one', 'three', 'five'], answer: 1 },
          { q: 'Как сказать «семь»?', options: ['six', 'seven', 'eight'], answer: 1 },
          { q: 'Как сказать «десять»?', options: ['ten', 'nine', 'two'], answer: 0 },
          { q: 'Какого цвета солнце?', options: ['Red', 'Yellow', 'Blue'], answer: 1 },
          { q: 'Какого цвета трава?', options: ['Green', 'Red', 'Blue'], answer: 0 },
          { q: 'Какого цвета небо?', options: ['Yellow', 'Green', 'Blue'], answer: 2 },
          { q: 'Как сказать «красный»?', options: ['Red', 'Blue', 'Green'], answer: 0 },
          { q: 'Как сказать «пять»?', options: ['four', 'five', 'six'], answer: 1 }
        ]},
      { id: 'animals', title: 'Животные', desc: 'Лесные, морские и другие животные',
        questions: [
          { q: 'Что означает Cat?', options: ['🐶', '🐱', '🦊'], answer: 1 },
          { q: 'Что означает Dog?', options: ['🐱', '🐶', '🦉'], answer: 1 },
          { q: 'Что означает Lion?', options: ['🦁', '🐯', '🐘'], answer: 0 },
          { q: 'Что означает Fish?', options: ['🐟', '🐋', '🐙'], answer: 0 },
          { q: 'Что означает Owl?', options: ['🦉', '🐱', '🐻'], answer: 0 },
          { q: 'Что означает Fox?', options: ['🦊', '🐰', '🦉'], answer: 0 },
          { q: 'Что означает Elephant?', options: ['🐘', '🦁', '🐯'], answer: 0 }
        ]}
    ]
  },
  grade2: {
    title: '2 класс', emoji: '🐰', subtitle: 'Present Simple и крутые глаголы',
    finalTest: { count: 12, title: 'Итоговый тест за 2 класс', desc: 'Случайные вопросы из всех тем · каждый раз новый вариант' },
    tests: [
      { id: 'present_simple', title: 'Present Simple', desc: 'Простое настоящее время',
        questions: [
          { q: 'I ___ apples.', options: ['like', 'likes', 'liking'], answer: 0 },
          { q: 'She ___ milk.', options: ['like', 'likes', 'liking'], answer: 1 },
          { q: 'He ___ to school every day.', options: ['go', 'goes', 'going'], answer: 1 },
          { q: 'I ___ play football.', options: ["don't", "doesn't", 'not'], answer: 0 },
          { q: 'She ___ like pizza.', options: ["don't", "doesn't", 'not'], answer: 1 },
          { q: '___ you like juice?', options: ['Do', 'Does', 'Is'], answer: 0 },
          { q: '___ she like tea?', options: ['Do', 'Does', 'Is'], answer: 1 },
          { q: 'They ___ football every day.', options: ['play', 'plays', 'playing'], answer: 0 }
        ]},
      { id: 'coolverbs', title: 'Крутые глаголы', desc: 'am / is / are, can, have got',
        questions: [
          { q: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0 },
          { q: 'She ___ my friend.', options: ['am', 'is', 'are'], answer: 1 },
          { q: 'They ___ happy.', options: ['am', 'is', 'are'], answer: 2 },
          { q: 'I ___ swim.', options: ['can', 'cans', "can't"], answer: 0 },
          { q: 'I ___ fly (Я не умею).', options: ['can', "can't", 'not'], answer: 1 },
          { q: 'She ___ got a cat.', options: ['have', 'has', 'is'], answer: 1 },
          { q: 'I ___ got a kite.', options: ['have', 'has', 'am'], answer: 0 },
          { q: '___ you swim?', options: ['Can', 'Do', 'Are'], answer: 0 }
        ]},
      { id: 'there_is', title: 'There is / There are', desc: 'Что где находится',
        questions: [
          { q: '___ a cat in the room.', options: ['There is', 'There are'], answer: 0 },
          { q: '___ three apples on the table.', options: ['There is', 'There are'], answer: 1 },
          { q: '___ a big tree.', options: ['There is', 'There are'], answer: 0 },
          { q: '___ two dogs in the park.', options: ['There is', 'There are'], answer: 1 },
          { q: 'Как сказать «Здесь есть мяч»?', options: ['There is a ball', 'There are a ball', 'It is ball'], answer: 0 },
          { q: 'Как сказать «Здесь есть коты»?', options: ['There is cats', 'There are cats', 'It is cats'], answer: 1 },
          { q: '___ a lamp in my room.', options: ['There is', 'There are'], answer: 0 }
        ]},
      { id: 'weather', title: 'Погода', desc: 'Sunny, rainy, windy и другие',
        questions: [
          { q: 'Если светит солнце, говорим:', options: ["It's sunny", "It's rainy", "It's windy"], answer: 0 },
          { q: 'Если идёт дождь, говорим:', options: ["It's sunny", "It's rainy", "It's snowy"], answer: 1 },
          { q: 'Если дует ветер, говорим:', options: ["It's sunny", "It's rainy", "It's windy"], answer: 2 },
          { q: 'Как спросить «Какая сегодня погода?»', options: ['How are you?', "What's the weather like today?", 'Where are you from?'], answer: 1 },
          { q: 'Как сказать «Холодно»?', options: ["It's hot", "It's cold", "It's sunny"], answer: 1 },
          { q: 'Что означает Sun?', options: ['☀️', '🌧️', '❄️'], answer: 0 },
          { q: 'Что означает Umbrella?', options: ['☂️', '☀️', '🌈'], answer: 0 }
        ]}
    ]
  },
  grade3: {
    title: '3 класс', emoji: '🦊', subtitle: 'Школьная неделя и времена',
    finalTest: { count: 12, title: 'Итоговый тест за 3 класс', desc: 'Случайные вопросы из всех тем · каждый раз новый вариант' },
    tests: [
      { id: 'simple_vs_continuous', title: 'Present Simple vs Continuous', desc: 'Каждый день или прямо сейчас?',
        questions: [
          { q: 'I usually ___ TV in the evening.', options: ['watch', 'am watching'], answer: 0 },
          { q: 'Look! He ___ TV now.', options: ['watches', 'is watching'], answer: 1 },
          { q: 'She ___ to school every day.', options: ['goes', 'is going'], answer: 0 },
          { q: 'They ___ football now.', options: ['play', 'are playing'], answer: 1 },
          { q: 'Look! The children ___ running.', options: ['is', 'are', 'am'], answer: 1 },
          { q: 'I ___ reading a book now.', options: ['is', 'are', 'am'], answer: 2 },
          { q: 'He ___ football every Sunday.', options: ['plays', 'is playing'], answer: 0 },
          { q: 'She ___ dinner right now.', options: ['cooks', 'is cooking'], answer: 1 }
        ]},
      { id: 'past_simple', title: 'Past Simple', desc: 'Прошедшее время: правильные и неправильные глаголы',
        questions: [
          { q: 'Yesterday I ___ TV.', options: ['watch', 'watched', 'watching'], answer: 1 },
          { q: 'Yesterday I ___ to school.', options: ['goed', 'went', 'go'], answer: 1 },
          { q: 'I ___ a big dog yesterday.', options: ['seed', 'saw', 'see'], answer: 1 },
          { q: 'She ___ a cake yesterday.', options: ['maked', 'made', 'make'], answer: 1 },
          { q: 'I ___ at school yesterday.', options: ['was', 'were', 'am'], answer: 0 },
          { q: 'They ___ happy yesterday.', options: ['was', 'were', 'are'], answer: 1 },
          { q: '___ you watch TV yesterday?', options: ['Do', 'Did', 'Are'], answer: 1 },
          { q: 'I ___ go to school yesterday.', options: ["don't", "didn't", "wasn't"], answer: 1 }
        ]},
      { id: 'some_any', title: 'Some / Any', desc: 'Немного или сколько-нибудь',
        questions: [
          { q: 'I have ___ apples.', options: ['some', 'any'], answer: 0 },
          { q: "I don't have ___ milk.", options: ['some', 'any'], answer: 1 },
          { q: 'Do you have ___ juice?', options: ['some', 'any'], answer: 1 },
          { q: 'She has ___ books.', options: ['some', 'any'], answer: 0 },
          { q: "They don't have ___ money.", options: ['some', 'any'], answer: 1 },
          { q: 'I have ___ bread.', options: ['some', 'any'], answer: 0 },
          { q: 'Have you got ___ water?', options: ['some', 'any'], answer: 1 }
        ]},
      { id: 'comparatives', title: 'Степени сравнения', desc: 'bigger / the biggest',
        questions: [
          { q: 'An elephant is ___ than a cat.', options: ['big', 'bigger', 'the biggest'], answer: 1 },
          { q: 'This is the ___ mountain.', options: ['big', 'bigger', 'biggest'], answer: 2 },
          { q: 'A mouse is ___ than a dog.', options: ['small', 'smaller', 'the smallest'], answer: 1 },
          { q: 'A giraffe is ___ than an elephant.', options: ['tall', 'taller', 'the tallest'], answer: 1 },
          { q: 'The lion is the ___ animal.', options: ['strong', 'stronger', 'strongest'], answer: 2 },
          { q: 'This book is ___ interesting.', options: ['more', 'most', 'much'], answer: 0 },
          { q: 'This is the ___ interesting book.', options: ['more', 'most', 'much'], answer: 1 }
        ]}
    ]
  },
  grade4: {
    title: '4 класс', emoji: '🦉', subtitle: 'Четыре времени и путешествия',
    finalTest: { count: 14, title: 'Итоговый тест за 4 класс', desc: 'Случайные вопросы из всех тем · каждый раз новый вариант' },
    tests: [
      { id: 'present_perfect', title: 'Present Perfect', desc: 'have / has + V3',
        questions: [
          { q: 'I ___ finished my homework.', options: ['have', 'has', 'am'], answer: 0 },
          { q: 'She ___ visited London.', options: ['have', 'has', 'is'], answer: 1 },
          { q: 'I have ___ to London.', options: ['be', 'was', 'been'], answer: 2 },
          { q: 'He has ___ the Queen.', options: ['see', 'saw', 'seen'], answer: 2 },
          { q: 'I have ___ my homework.', options: ['do', 'did', 'done'], answer: 2 },
          { q: '___ you seen a lion?', options: ['Have', 'Has', 'Did'], answer: 0 },
          { q: 'I ___ been to Paris.', options: ["haven't", "hasn't", "wasn't"], answer: 0 },
          { q: 'She ___ finished her work.', options: ["haven't", "hasn't", "wasn't"], answer: 1 }
        ]},
      { id: 'much_many', title: 'Much / Many / A lot of', desc: 'Исчисляемые и неисчисляемые',
        questions: [
          { q: 'I have ___ apples.', options: ['much', 'many', 'a lot of'], answer: 1 },
          { q: 'I drink ___ water.', options: ['much', 'many', 'a lot of'], answer: 0 },
          { q: 'I have ___ of toys.', options: ['much', 'many', 'a lot'], answer: 2 },
          { q: 'How ___ books do you have?', options: ['much', 'many'], answer: 1 },
          { q: 'How ___ water do you drink?', options: ['much', 'many'], answer: 0 },
          { q: 'I have ___ milk in the fridge.', options: ['much', 'many'], answer: 0 },
          { q: 'There are ___ books on the shelf.', options: ['much', 'many'], answer: 1 }
        ]},
      { id: 'tenses_mix', title: 'Все 4 времени', desc: 'Simple, Continuous, Past, Perfect',
        questions: [
          { q: 'I usually ___ football.', options: ['play', 'am playing', 'played', 'have played'], answer: 0 },
          { q: 'Look! He ___ football.', options: ['plays', 'is playing', 'played', 'has played'], answer: 1 },
          { q: 'Yesterday I ___ football.', options: ['play', 'am playing', 'played', 'have played'], answer: 2 },
          { q: 'I have already ___ football.', options: ['play', 'playing', 'played', 'plays'], answer: 2 },
          { q: 'She ___ to school every day.', options: ['goes', 'is going', 'went', 'has gone'], answer: 0 },
          { q: 'They ___ to the park yesterday.', options: ['go', 'are going', 'went', 'have gone'], answer: 2 },
          { q: 'I ___ never seen a whale.', options: ['have', 'has', 'am'], answer: 0 },
          { q: 'He ___ reading now.', options: ['is', 'are', 'am'], answer: 0 }
        ]},
      { id: 'comparatives', title: 'Степени сравнения', desc: '-er / the -est / more / most',
        questions: [
          { q: 'An elephant is ___ than a cat.', options: ['big', 'bigger', 'the biggest'], answer: 1 },
          { q: 'This is the ___ mountain.', options: ['big', 'bigger', 'biggest'], answer: 2 },
          { q: 'This book is ___ interesting.', options: ['more', 'most', 'much'], answer: 0 },
          { q: 'This is the ___ beautiful flower.', options: ['more', 'most', 'much'], answer: 1 },
          { q: 'A giraffe is ___ than an elephant.', options: ['tall', 'taller', 'the tallest'], answer: 1 },
          { q: 'This is the ___ interesting book.', options: ['more', 'most', 'much'], answer: 1 }
        ]}
    ]
  }
};