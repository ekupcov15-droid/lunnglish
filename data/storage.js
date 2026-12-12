// data/storage.js — словарь слов, которых нет в алфавите, но которые встречаются в уроках
window.STORAGE_DATA = {
  categories: {
    family:      { name: 'Семья',         emoji: '👨‍👩‍👧', from: '#ec407a', to: '#ad1457' },
    numbers:     { name: 'Числа',          emoji: '🔢',    from: '#ffa726', to: '#ef6c00' },
    colors:      { name: 'Цвета',          emoji: '🌈',    from: '#ab47bc', to: '#6a1b9a' },
    clothes:     { name: 'Одежда',         emoji: '👕',    from: '#26c6da', to: '#00838f' },
    body:        { name: 'Тело',           emoji: '👀',    from: '#ff8a65', to: '#d84315' },
    actions:     { name: 'Действия',       emoji: '🏃',    from: '#66bb6a', to: '#2e7d32' },
    food:        { name: 'Еда',            emoji: '🍔',    from: '#ffb74d', to: '#e65100' },
    weather:     { name: 'Погода',         emoji: '☀️',    from: '#4fc3f7', to: '#0277bd' },
    days:        { name: 'Дни недели',     emoji: '📅',    from: '#5c6bc0', to: '#283593' },
    months:      { name: 'Месяцы',         emoji: '🗓️',    from: '#7986cb', to: '#3949ab' },
    seasons:     { name: 'Времена года',   emoji: '🍂',    from: '#ffa726', to: '#e65100' },
    school:      { name: 'Школа',          emoji: '🏫',    from: '#ffca28', to: '#f57c00' },
    time:        { name: 'Время',          emoji: '⏰',    from: '#9575cd', to: '#512da8' },
    adjectives:  { name: 'Прилагательные', emoji: '📏',    from: '#26a69a', to: '#00695c' },
    professions: { name: 'Профессии',      emoji: '👷',    from: '#7986cb', to: '#3949ab' },
    feelings:    { name: 'Чувства',        emoji: '😊',    from: '#f06292', to: '#c2185b' },
    places:      { name: 'Страны и места', emoji: '🌍',    from: '#4db6ac', to: '#00695c' },
    travel:      { name: 'Путешествия',    emoji: '✈️',    from: '#29b6f6', to: '#0277bd' },
    animals:     { name: 'Животные',       emoji: '🐾',    from: '#aed581', to: '#558b2f' }
  },
  words: [
    /* ================= FAMILY (Семья) ================= */
    { id: 'mom',     word: 'Mom',     ipa: '[mʌm]',      ruRead: 'мам',        ru: 'мама',        emoji: '👩', category: 'family', grade: 1 },
    { id: 'dad',     word: 'Dad',     ipa: '[dæd]',      ruRead: 'дэд',        ru: 'папа',        emoji: '👨', category: 'family', grade: 1 },
    { id: 'sister',  word: 'Sister',  ipa: '[ˈsɪstə]',   ruRead: 'систэ',      ru: 'сестра',      emoji: '👧', category: 'family', grade: 1 },
    { id: 'brother', word: 'Brother', ipa: '[ˈbrʌðə]',   ruRead: 'братэ',      ru: 'брат',        emoji: '👦', category: 'family', grade: 1 },
    { id: 'grandma', word: 'Grandma', ipa: '[ˈɡrænmɑː]', ruRead: 'грэнма',     ru: 'бабушка',     emoji: '👵', category: 'family', grade: 1 },
    { id: 'grandpa', word: 'Grandpa', ipa: '[ˈɡrænpɑː]', ruRead: 'грэнпа',     ru: 'дедушка',     emoji: '👴', category: 'family', grade: 1 },

    /* ================= NUMBERS (Числа) ================= */
    { id: 'one',       word: 'One',       ipa: '[wʌn]',         ruRead: 'уан',       ru: 'один',       emoji: '1️⃣', category: 'numbers', grade: 1 },
    { id: 'two',       word: 'Two',       ipa: '[tuː]',         ruRead: 'ту',        ru: 'два',        emoji: '2️⃣', category: 'numbers', grade: 1 },
    { id: 'three',     word: 'Three',     ipa: '[θriː]',        ruRead: 'сри',       ru: 'три',        emoji: '3️⃣', category: 'numbers', grade: 1 },
    { id: 'four',      word: 'Four',      ipa: '[fɔː]',         ruRead: 'фо',        ru: 'четыре',     emoji: '4️⃣', category: 'numbers', grade: 1 },
    { id: 'five',      word: 'Five',      ipa: '[faɪv]',        ruRead: 'файв',      ru: 'пять',       emoji: '5️⃣', category: 'numbers', grade: 1 },
    { id: 'six',       word: 'Six',       ipa: '[sɪks]',        ruRead: 'сикс',      ru: 'шесть',      emoji: '6️⃣', category: 'numbers', grade: 1 },
    { id: 'seven',     word: 'Seven',     ipa: '[ˈsevn]',       ruRead: 'сэвэн',     ru: 'семь',       emoji: '7️⃣', category: 'numbers', grade: 1 },
    { id: 'eight',     word: 'Eight',     ipa: '[eɪt]',         ruRead: 'эйт',       ru: 'восемь',     emoji: '8️⃣', category: 'numbers', grade: 1 },
    { id: 'nine',      word: 'Nine',      ipa: '[naɪn]',        ruRead: 'найн',      ru: 'девять',     emoji: '9️⃣', category: 'numbers', grade: 1 },
    { id: 'ten',       word: 'Ten',       ipa: '[ten]',         ruRead: 'тэн',       ru: 'десять',     emoji: '🔟', category: 'numbers', grade: 1 },
    { id: 'thirteen',  word: 'Thirteen',  ipa: '[ˌθɜːˈtiːn]',   ruRead: 'сётин',     ru: 'тринадцать', emoji: '🔢', category: 'numbers', grade: 3 },
    { id: 'fifteen',   word: 'Fifteen',   ipa: '[ˌfɪfˈtiːn]',   ruRead: 'фифтин',    ru: 'пятнадцать', emoji: '🔢', category: 'numbers', grade: 3 },
    { id: 'eighteen',  word: 'Eighteen',  ipa: '[ˌeɪˈtiːn]',    ruRead: 'эйтин',     ru: 'восемнадцать', emoji: '🔢', category: 'numbers', grade: 3 },
    { id: 'thirty',    word: 'Thirty',    ipa: '[ˈθɜːti]',      ruRead: 'сёти',      ru: 'тридцать',   emoji: '🔢', category: 'numbers', grade: 3 },
    { id: 'forty',     word: 'Forty',     ipa: '[ˈfɔːti]',      ruRead: 'фоти',      ru: 'сорок',      emoji: '🔢', category: 'numbers', grade: 3 },
    { id: 'fifty',     word: 'Fifty',     ipa: '[ˈfɪfti]',      ruRead: 'фифти',     ru: 'пятьдесят',  emoji: '🔢', category: 'numbers', grade: 3 },
    { id: 'eighty',    word: 'Eighty',    ipa: '[ˈeɪti]',       ruRead: 'эйти',      ru: 'восемьдесят', emoji: '🔢', category: 'numbers', grade: 3 },

    /* ================= COLORS (Цвета) ================= */
    { id: 'red',    word: 'Red',    ipa: '[red]',    ruRead: 'рэд',  ru: 'красный', emoji: '🔴', category: 'colors', grade: 1 },
    { id: 'blue',   word: 'Blue',   ipa: '[bluː]',   ruRead: 'блу',  ru: 'синий',   emoji: '🔵', category: 'colors', grade: 1 },
    { id: 'green',  word: 'Green',  ipa: '[ɡriːn]',  ruRead: 'грин', ru: 'зелёный', emoji: '🟢', category: 'colors', grade: 1 },
    { id: 'orange', word: 'Orange', ipa: '[ˈɒrɪndʒ]',ruRead: 'ориндж',ru: 'оранжевый',emoji: '🟠', category: 'colors', grade: 1 },

    /* ================= CLOTHES (Одежда) ================= */
    { id: 'tshirt', word: 'T-shirt', ipa: '[ˈtiː ʃɜːt]', ruRead: 'ти-шёт', ru: 'футболка', emoji: '👕', category: 'clothes', grade: 2 },
    { id: 'shoes',  word: 'Shoes',   ipa: '[ʃuːz]',      ruRead: 'шуз',    ru: 'обувь',    emoji: '👟', category: 'clothes', grade: 2 },
    { id: 'jacket', word: 'Jacket',  ipa: '[ˈdʒækɪt]',   ruRead: 'джэкит', ru: 'куртка',   emoji: '🧥', category: 'clothes', grade: 2 },
    { id: 'socks',  word: 'Socks',   ipa: '[sɒks]',      ruRead: 'сокс',   ru: 'носки',    emoji: '🧦', category: 'clothes', grade: 2 },
    { id: 'hat',    word: 'Hat',     ipa: '[hæt]',       ruRead: 'хэт',    ru: 'шляпа',    emoji: '🎩', category: 'clothes', grade: 1 },

    /* ================= BODY (Тело) ================= */
    { id: 'hand', word: 'Hand', ipa: '[hænd]', ruRead: 'хэнд', ru: 'рука',   emoji: '✋', category: 'body', grade: 2 },
    { id: 'ear',  word: 'Ear',  ipa: '[ɪə]',   ruRead: 'иэ',   ru: 'ухо',    emoji: '👂', category: 'body', grade: 2 },
    { id: 'hair', word: 'Hair', ipa: '[heə]',  ruRead: 'хэа',  ru: 'волосы', emoji: '💇', category: 'body', grade: 2 },
    { id: 'eye',  word: 'Eye',  ipa: '[aɪ]',   ruRead: 'ай',   ru: 'глаз',   emoji: '👁️', category: 'body', grade: 2 },
    { id: 'nose', word: 'Nose', ipa: '[nəʊz]', ruRead: 'ноуз', ru: 'нос',    emoji: '👃', category: 'body', grade: 2 },
    { id: 'head', word: 'Head', ipa: '[hed]',  ruRead: 'хэд',  ru: 'голова', emoji: '🤕', category: 'body', grade: 3 },
    { id: 'leg',  word: 'Leg',  ipa: '[leɡ]',  ruRead: 'лэг',  ru: 'нога',   emoji: '🦵', category: 'body', grade: 3 },

    /* ================= ACTIONS (Действия) ================= */
    { id: 'run',   word: 'Run',   ipa: '[rʌn]',   ruRead: 'ран',   ru: 'бегать',    emoji: '🏃', category: 'actions', grade: 2 },
    { id: 'jump',  word: 'Jump',  ipa: '[dʒʌmp]', ruRead: 'джамп', ru: 'прыгать',   emoji: '🤸', category: 'actions', grade: 2 },
    { id: 'swim',  word: 'Swim',  ipa: '[swɪm]',  ruRead: 'свим',  ru: 'плавать',   emoji: '🏊', category: 'actions', grade: 2 },
    { id: 'fly',   word: 'Fly',   ipa: '[flaɪ]',  ruRead: 'флай',  ru: 'летать',    emoji: '🕊️', category: 'actions', grade: 3 },
    { id: 'sing',  word: 'Sing',  ipa: '[sɪŋ]',   ruRead: 'синг',  ru: 'петь',      emoji: '🎤', category: 'actions', grade: 3 },
    { id: 'dance', word: 'Dance', ipa: '[dɑːns]', ruRead: 'данс',  ru: 'танцевать', emoji: '💃', category: 'actions', grade: 3 },
    { id: 'read',  word: 'Read',  ipa: '[riːd]',  ruRead: 'рид',   ru: 'читать',    emoji: '📖', category: 'actions', grade: 2 },
    { id: 'write', word: 'Write', ipa: '[raɪt]',  ruRead: 'райт',  ru: 'писать',    emoji: '✍️', category: 'actions', grade: 2 },
    { id: 'draw',  word: 'Draw',  ipa: '[drɔː]',  ruRead: 'дро',   ru: 'рисовать',  emoji: '🎨', category: 'actions', grade: 2 },
    { id: 'walk',  word: 'Walk',  ipa: '[wɔːk]',  ruRead: 'вок',   ru: 'гулять',    emoji: '🚶', category: 'actions', grade: 3 },
    { id: 'sleep', word: 'Sleep', ipa: '[sliːp]', ruRead: 'слип',  ru: 'спать',     emoji: '😴', category: 'actions', grade: 2 },
    { id: 'eat',   word: 'Eat',   ipa: '[iːt]',   ruRead: 'ит',    ru: 'есть',      emoji: '🍽️', category: 'actions', grade: 2 },
    { id: 'drink', word: 'Drink', ipa: '[drɪŋk]', ruRead: 'дринк', ru: 'пить',      emoji: '🥤', category: 'actions', grade: 2 },

    /* ================= FOOD (Еда) ================= */
    { id: 'soup',    word: 'Soup',      ipa: '[suːp]',      ruRead: 'суп',      ru: 'суп',      emoji: '🍲', category: 'food', grade: 2 },
    { id: 'tea',     word: 'Tea',       ipa: '[tiː]',       ruRead: 'ти',       ru: 'чай',      emoji: '🍵', category: 'food', grade: 3 },
    { id: 'burger',  word: 'Burger',    ipa: '[ˈbɜːɡə]',    ruRead: 'бёге',     ru: 'бургер',   emoji: '🍔', category: 'food', grade: 3 },
    { id: 'cheese',  word: 'Cheese',    ipa: '[tʃiːz]',     ruRead: 'чиз',      ru: 'сыр',      emoji: '🧀', category: 'food', grade: 3 },
    { id: 'bread',   word: 'Bread',     ipa: '[bred]',      ruRead: 'брэд',     ru: 'хлеб',     emoji: '🍞', category: 'food', grade: 3 },
    { id: 'croissant',word: 'Croissant',ipa: '[ˈkrwæsɒ̃]',   ruRead: 'круассан', ru: 'круассан', emoji: '🥐', category: 'food', grade: 4 },

    /* ================= WEATHER (Погода) ================= */
    { id: 'sunny',  word: 'Sunny',  ipa: '[ˈsʌni]',   ruRead: 'сани',   ru: 'солнечно', emoji: '☀️', category: 'weather', grade: 2 },
    { id: 'rainy',  word: 'Rainy',  ipa: '[ˈreɪni]',  ruRead: 'рейни',  ru: 'дождливо', emoji: '🌧️', category: 'weather', grade: 2 },
    { id: 'cloudy', word: 'Cloudy', ipa: '[ˈklaʊdi]', ruRead: 'клауди', ru: 'облачно',  emoji: '☁️', category: 'weather', grade: 2 },
    { id: 'windy',  word: 'Windy',  ipa: '[ˈwɪndi]',  ruRead: 'винди',  ru: 'ветрено',  emoji: '💨', category: 'weather', grade: 2 },
    { id: 'snowy',  word: 'Snowy',  ipa: '[ˈsnəʊi]',  ruRead: 'сноуи',  ru: 'снежно',   emoji: '❄️', category: 'weather', grade: 2 },
    { id: 'cold',   word: 'Cold',   ipa: '[kəʊld]',   ruRead: 'коулд',  ru: 'холодно',  emoji: '🥶', category: 'weather', grade: 1 },
    { id: 'warm',   word: 'Warm',   ipa: '[wɔːm]',    ruRead: 'вом',    ru: 'тепло',    emoji: '🌤️', category: 'weather', grade: 1 },
    { id: 'hot',    word: 'Hot',    ipa: '[hɒt]',     ruRead: 'хот',    ru: 'жарко',    emoji: '🔥', category: 'weather', grade: 1 },

    /* ================= DAYS (Дни недели) ================= */
    { id: 'monday',    word: 'Monday',    ipa: '[ˈmʌndeɪ]',   ruRead: 'мандей',  ru: 'понедельник', emoji: '1️⃣', category: 'days', grade: 2 },
    { id: 'tuesday',   word: 'Tuesday',   ipa: '[ˈtjuːzdeɪ]', ruRead: 'тьюздей', ru: 'вторник',     emoji: '2️⃣', category: 'days', grade: 2 },
    { id: 'wednesday', word: 'Wednesday', ipa: '[ˈwenzdeɪ]',  ruRead: 'венздей', ru: 'среда',       emoji: '3️⃣', category: 'days', grade: 2 },
    { id: 'thursday',  word: 'Thursday',  ipa: '[ˈθɜːzdeɪ]',  ruRead: 'сёздей',  ru: 'четверг',     emoji: '4️⃣', category: 'days', grade: 2 },
    { id: 'friday',    word: 'Friday',    ipa: '[ˈfraɪdeɪ]',  ruRead: 'фрайдей', ru: 'пятница',     emoji: '5️⃣', category: 'days', grade: 2 },
    { id: 'saturday',  word: 'Saturday',  ipa: '[ˈsætədeɪ]',  ruRead: 'сэтэдей', ru: 'суббота',     emoji: '6️⃣', category: 'days', grade: 2 },
    { id: 'sunday',    word: 'Sunday',    ipa: '[ˈsʌndeɪ]',   ruRead: 'сандей',  ru: 'воскресенье', emoji: '7️⃣', category: 'days', grade: 2 },

    /* ================= MONTHS (Месяцы) ================= */
    { id: 'january',   word: 'January',   ipa: '[ˈdʒænjuəri]', ruRead: 'джэньюэри', ru: 'январь',    emoji: '❄️', category: 'months', grade: 3 },
    { id: 'february',  word: 'February',  ipa: '[ˈfebruəri]', ruRead: 'фэбруэри',  ru: 'февраль',   emoji: '❄️', category: 'months', grade: 3 },
    { id: 'march',     word: 'March',     ipa: '[mɑːtʃ]',      ruRead: 'мач',       ru: 'март',      emoji: '🌱', category: 'months', grade: 3 },
    { id: 'april',     word: 'April',     ipa: '[ˈeɪprəl]',    ruRead: 'эйприл',    ru: 'апрель',    emoji: '🌷', category: 'months', grade: 3 },
    { id: 'may_month', word: 'May',       ipa: '[meɪ]',        ruRead: 'мэй',       ru: 'май',       emoji: '🌼', category: 'months', grade: 3 },
    { id: 'june',      word: 'June',      ipa: '[dʒuːn]',      ruRead: 'джун',      ru: 'июнь',      emoji: '☀️', category: 'months', grade: 3 },
    { id: 'july',      word: 'July',      ipa: '[dʒuˈlaɪ]',    ruRead: 'джулай',    ru: 'июль',      emoji: '🏖️', category: 'months', grade: 3 },
    { id: 'august',    word: 'August',    ipa: '[ˈɔːɡəst]',    ruRead: 'огэст',     ru: 'август',    emoji: '☀️', category: 'months', grade: 3 },
    { id: 'september', word: 'September', ipa: '[sepˈtembə]',  ruRead: 'сэптэмбэ',  ru: 'сентябрь',  emoji: '🍁', category: 'months', grade: 3 },
    { id: 'october',   word: 'October',   ipa: '[ɒkˈtəʊbə]',   ruRead: 'октоубэ',   ru: 'октябрь',   emoji: '🎃', category: 'months', grade: 3 },
    { id: 'november',  word: 'November',  ipa: '[nəʊˈvembə]',  ruRead: 'ноувэмбэ',  ru: 'ноябрь',    emoji: '🌧️', category: 'months', grade: 3 },
    { id: 'december',  word: 'December',  ipa: '[dɪˈsembə]',   ruRead: 'дисэмбэ',   ru: 'декабрь',   emoji: '🎄', category: 'months', grade: 3 },

    /* ================= SEASONS (Времена года) ================= */
    { id: 'spring', word: 'Spring', ipa: '[sprɪŋ]', ruRead: 'спринг', ru: 'весна', emoji: '🌸', category: 'seasons', grade: 3 },
    { id: 'summer', word: 'Summer', ipa: '[ˈsʌmə]', ruRead: 'самэ',   ru: 'лето',  emoji: '☀️', category: 'seasons', grade: 3 },
    { id: 'autumn', word: 'Autumn', ipa: '[ˈɔːtəm]',ruRead: 'отэм',   ru: 'осень', emoji: '🍂', category: 'seasons', grade: 3 },
    { id: 'winter', word: 'Winter', ipa: '[ˈwɪntə]',ruRead: 'винтэ',  ru: 'зима',  emoji: '❄️', category: 'seasons', grade: 3 },

    /* ================= SCHOOL (Школа) ================= */
    { id: 'school',     word: 'School',     ipa: '[skuːl]',     ruRead: 'скул',     ru: 'школа',           emoji: '🏫', category: 'school', grade: 3 },
    { id: 'homework',   word: 'Homework',   ipa: '[ˈhəʊmwɜːk]', ruRead: 'хоумвёк',  ru: 'домашняя работа', emoji: '📝', category: 'school', grade: 3 },
    { id: 'english',    word: 'English',    ipa: '[ˈɪŋɡlɪʃ]',   ruRead: 'инглиш',   ru: 'английский',      emoji: '🇬🇧', category: 'school', grade: 3 },
    { id: 'maths',      word: 'Maths',      ipa: '[mæθs]',      ruRead: 'мафс',     ru: 'математика',      emoji: '🔢', category: 'school', grade: 3 },
    { id: 'art',        word: 'Art',        ipa: '[ɑːt]',       ruRead: 'ат',       ru: 'рисование',       emoji: '🎨', category: 'school', grade: 3 },
    { id: 'music',      word: 'Music',      ipa: '[ˈmjuːzɪk]',  ruRead: 'мьюзик',   ru: 'музыка',          emoji: '🎵', category: 'school', grade: 3 },
    { id: 'notebook',   word: 'Notebook',   ipa: '[ˈnəʊtbʊk]',  ruRead: 'ноутбук',  ru: 'тетрадь',         emoji: '📓', category: 'school', grade: 3 },

    /* ================= TIME (Время) ================= */
    { id: 'o_clock',   word: "O'clock",  ipa: '[əˈklɒk]',    ruRead: 'о-клок',  ru: 'ровно (час)', emoji: '🕐', category: 'time', grade: 3 },
    { id: 'morning',   word: 'Morning',  ipa: '[ˈmɔːnɪŋ]',   ruRead: 'монинг',  ru: 'утро',        emoji: '🌅', category: 'time', grade: 3 },
    { id: 'evening',   word: 'Evening',  ipa: '[ˈiːvnɪŋ]',   ruRead: 'ивнинг',  ru: 'вечер',       emoji: '🌆', category: 'time', grade: 3 },
    { id: 'night',     word: 'Night',    ipa: '[naɪt]',      ruRead: 'найт',    ru: 'ночь',        emoji: '🌃', category: 'time', grade: 1 },
    { id: 'yesterday', word: 'Yesterday',ipa: '[ˈjestədeɪ]', ruRead: 'естэдей', ru: 'вчера',       emoji: '📅', category: 'time', grade: 3 },
    { id: 'today',     word: 'Today',    ipa: '[təˈdeɪ]',    ruRead: 'тэдей',   ru: 'сегодня',     emoji: '📆', category: 'time', grade: 3 },
    { id: 'tomorrow',  word: 'Tomorrow', ipa: '[təˈmɒrəʊ]',  ruRead: 'тэмороу', ru: 'завтра',      emoji: '🗓️', category: 'time', grade: 3 },
    { id: 'now',       word: 'Now',      ipa: '[naʊ]',       ruRead: 'нау',     ru: 'сейчас',      emoji: '⏱️', category: 'time', grade: 3 },
    { id: 'usually',   word: 'Usually',  ipa: '[ˈjuːʒuəli]', ruRead: 'южуэли',  ru: 'обычно',      emoji: '🔁', category: 'time', grade: 3 },
    { id: 'often',     word: 'Often',    ipa: '[ˈɒfn]',      ruRead: 'офн',     ru: 'часто',       emoji: '📊', category: 'time', grade: 4 },
    { id: 'sometimes', word: 'Sometimes',ipa: '[ˈsʌmtaɪmz]', ruRead: 'самтаймз',ru: 'иногда',      emoji: '🤷', category: 'time', grade: 4 },
    { id: 'never',     word: 'Never',    ipa: '[ˈnevə]',     ruRead: 'невэ',    ru: 'никогда',     emoji: '🚫', category: 'time', grade: 4 },
    { id: 'ever',      word: 'Ever',     ipa: '[ˈevə]',      ruRead: 'эвэ',     ru: 'когда-нибудь',emoji: '❓', category: 'time', grade: 4 },

    /* ================= ADJECTIVES (Прилагательные) ================= */
    { id: 'big',    word: 'Big',    ipa: '[bɪɡ]',    ruRead: 'биг',    ru: 'большой',  emoji: '🐘', category: 'adjectives', grade: 3 },
    { id: 'small',  word: 'Small',  ipa: '[smɔːl]',  ruRead: 'смол',   ru: 'маленький',emoji: '🐜', category: 'adjectives', grade: 3 },
    { id: 'tall',   word: 'Tall',   ipa: '[tɔːl]',   ruRead: 'тол',    ru: 'высокий',  emoji: '🦒', category: 'adjectives', grade: 3 },
    { id: 'short',  word: 'Short',  ipa: '[ʃɔːt]',   ruRead: 'шот',    ru: 'короткий', emoji: '🐿️', category: 'adjectives', grade: 3 },
    { id: 'strong', word: 'Strong', ipa: '[strɒŋ]',  ruRead: 'стронг', ru: 'сильный',  emoji: '💪', category: 'adjectives', grade: 3 },
    { id: 'fast',   word: 'Fast',   ipa: '[fɑːst]',  ruRead: 'фаст',   ru: 'быстрый',  emoji: '🏎️', category: 'adjectives', grade: 3 },
    { id: 'slow',   word: 'Slow',   ipa: '[sləʊ]',   ruRead: 'слоу',   ru: 'медленный',emoji: '🐢', category: 'adjectives', grade: 3 },

    /* ================= PROFESSIONS (Профессии) ================= */
    { id: 'doctor',  word: 'Doctor',  ipa: '[ˈdɒktə]',  ruRead: 'доктэ',  ru: 'врач',     emoji: '👨‍⚕️', category: 'professions', grade: 4 },
    { id: 'teacher', word: 'Teacher', ipa: '[ˈtiːtʃə]', ruRead: 'тичэ',   ru: 'учитель',  emoji: '👩‍🏫', category: 'professions', grade: 4 },
    { id: 'pilot',   word: 'Pilot',   ipa: '[ˈpaɪlət]', ruRead: 'пайлот', ru: 'пилот',    emoji: '👨‍✈️', category: 'professions', grade: 4 },
    { id: 'driver',  word: 'Driver',  ipa: '[ˈdraɪvə]', ruRead: 'драйвэ', ru: 'водитель', emoji: '🚗', category: 'professions', grade: 4 },
    { id: 'cook',    word: 'Cook',    ipa: '[kʊk]',     ruRead: 'кук',    ru: 'повар',    emoji: '👨‍🍳', category: 'professions', grade: 4 },

    /* ================= FEELINGS (Чувства) ================= */
    { id: 'happy',   word: 'Happy',   ipa: '[ˈhæpi]',  ruRead: 'хэппи', ru: 'счастливый', emoji: '😊', category: 'feelings', grade: 4 },
    { id: 'sad',     word: 'Sad',     ipa: '[sæd]',    ruRead: 'сэд',   ru: 'грустный',   emoji: '😢', category: 'feelings', grade: 4 },
    { id: 'angry',   word: 'Angry',   ipa: '[ˈæŋɡri]', ruRead: 'энгри', ru: 'злой',       emoji: '😠', category: 'feelings', grade: 4 },
    { id: 'tired',   word: 'Tired',   ipa: '[ˈtaɪəd]', ruRead: 'тайед', ru: 'уставший',   emoji: '😴', category: 'feelings', grade: 4 },
    { id: 'scared',  word: 'Scared',  ipa: '[skeəd]',  ruRead: 'скэад', ru: 'испуганный', emoji: '😨', category: 'feelings', grade: 4 },
    { id: 'hungry',  word: 'Hungry',  ipa: '[ˈhʌŋɡri]',ruRead: 'хангри',ru: 'голодный',   emoji: '🍽️', category: 'feelings', grade: 4 },

    /* ================= PLACES (Места) ================= */
    { id: 'london',    word: 'London',    ipa: '[ˈlʌndən]',    ruRead: 'ландэн',   ru: 'Лондон',    emoji: '🇬🇧', category: 'places', grade: 4 },
    { id: 'paris',     word: 'Paris',     ipa: '[ˈpærɪs]',     ruRead: 'пэрис',    ru: 'Париж',     emoji: '🇫🇷', category: 'places', grade: 4 },
    { id: 'egypt',     word: 'Egypt',     ipa: '[ˈiːdʒɪpt]',   ruRead: 'иджипт',   ru: 'Египет',    emoji: '🇪🇬', category: 'places', grade: 4 },
    { id: 'africa',    word: 'Africa',    ipa: '[ˈæfrɪkə]',    ruRead: 'эфрика',   ru: 'Африка',    emoji: '🌍', category: 'places', grade: 4 },
    { id: 'australia', word: 'Australia', ipa: '[ɒˈstreɪliə]', ruRead: 'острэлия', ru: 'Австралия', emoji: '🇦🇺', category: 'places', grade: 4 },
    { id: 'america',   word: 'America',   ipa: '[əˈmerɪkə]',   ruRead: 'эмэрика',  ru: 'Америка',   emoji: '🇺🇸', category: 'places', grade: 4 },
    { id: 'museum',    word: 'Museum',    ipa: '[mjuˈziːəm]',  ruRead: 'мьюзиэм',  ru: 'музей',     emoji: '🏛️', category: 'places', grade: 4 },
    { id: 'hospital',  word: 'Hospital',  ipa: '[ˈhɒspɪtl]',   ruRead: 'хоспитл',  ru: 'больница',  emoji: '🏥', category: 'places', grade: 4 },
    { id: 'desert',    word: 'Desert',    ipa: '[ˈdezət]',     ruRead: 'дэзэт',    ru: 'пустыня',   emoji: '🏜️', category: 'places', grade: 4 },

    /* ================= TRAVEL (Путешествия) ================= */
    { id: 'travel', word: 'Travel', ipa: '[ˈtrævl]',    ruRead: 'трэвл',  ru: 'путешествие', emoji: '🧳', category: 'travel', grade: 4 },
    { id: 'trip',   word: 'Trip',   ipa: '[trɪp]',      ruRead: 'трип',   ru: 'поездка',     emoji: '🗺️', category: 'travel', grade: 4 },
    { id: 'plane',  word: 'Plane',  ipa: '[pleɪn]',     ruRead: 'плейн',  ru: 'самолет',     emoji: '✈️', category: 'travel', grade: 4 },
    { id: 'country',word: 'Country',ipa: '[ˈkʌntri]',   ruRead: 'кантри', ru: 'страна',      emoji: '🌐', category: 'travel', grade: 4 },
    { id: 'ticket', word: 'Ticket', ipa: '[ˈtɪkɪt]',    ruRead: 'тикит',  ru: 'билет',       emoji: '🎫', category: 'travel', grade: 4 },

    /* ================= ANIMALS (Животные) ================= */
    { id: 'lion',       word: 'Lion',       ipa: '[ˈlaɪən]',    ruRead: 'лайон',     ru: 'лев',       emoji: '🦁', category: 'animals', grade: 1 },
    { id: 'tiger',      word: 'Tiger',      ipa: '[ˈtaɪɡə]',    ruRead: 'тайге',     ru: 'тигр',      emoji: '🐯', category: 'animals', grade: 1 },
    { id: 'elephant',   word: 'Elephant',   ipa: '[ˈelɪfənt]',  ruRead: 'элефант',   ru: 'слон',      emoji: '🐘', category: 'animals', grade: 2 },
    { id: 'monkey',     word: 'Monkey',     ipa: '[ˈmʌŋki]',    ruRead: 'манки',     ru: 'обезьяна',  emoji: '🐒', category: 'animals', grade: 2 },
    { id: 'zebra',      word: 'Zebra',      ipa: '[ˈzebrə]',    ruRead: 'зебра',     ru: 'зебра',     emoji: '🦓', category: 'animals', grade: 1 },
    { id: 'giraffe',    word: 'Giraffe',    ipa: '[dʒəˈrɑːf]',  ruRead: 'джираф',    ru: 'жираф',     emoji: '🦒', category: 'animals', grade: 1 },
    { id: 'snake',      word: 'Snake',      ipa: '[sneɪk]',     ruRead: 'снейк',     ru: 'змея',      emoji: '🐍', category: 'animals', grade: 1 },
    { id: 'frog',       word: 'Frog',       ipa: '[frɒɡ]',      ruRead: 'фрог',      ru: 'лягушка',   emoji: '🐸', category: 'animals', grade: 1 },
    { id: 'ant',        word: 'Ant',        ipa: '[ænt]',       ruRead: 'энт',       ru: 'муравей',   emoji: '🐜', category: 'animals', grade: 1 },
    { id: 'insect',     word: 'Insect',     ipa: '[ˈɪnsekt]',   ruRead: 'инсект',    ru: 'насекомое', emoji: '🐛', category: 'animals', grade: 1 },
    { id: 'camel',      word: 'Camel',      ipa: '[ˈkæml]',     ruRead: 'кэмел',     ru: 'верблюд',   emoji: '🐪', category: 'animals', grade: 4 },
    { id: 'kangaroo',   word: 'Kangaroo',   ipa: '[ˌkæŋɡəˈruː]',ruRead: 'кэнгэру',   ru: 'кенгуру',   emoji: '🦘', category: 'animals', grade: 4 }
  ]
};