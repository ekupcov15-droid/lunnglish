// data/alphabet.js — данные всех 26 букв (с кириллическим чтением слов)
window.ALPHABET_DATA = [
  { letter: 'A', ruName: 'эй', ipa: '[eɪ]', examples: [
    { word: 'Apple',    ipa: '[ˈæpl]',     ruRead: 'эпл',      ru: 'яблоко',   emoji: '🍎' },
    { word: 'Ant',      ipa: '[ænt]',      ruRead: 'энт',      ru: 'муравей',  emoji: '🐜' },
    { word: 'Airplane', ipa: '[ˈeəpleɪn]', ruRead: 'эрплейн',  ru: 'самолёт',  emoji: '✈️' }
  ]},
  { letter: 'B', ruName: 'би', ipa: '[biː]', examples: [
    { word: 'Ball',   ipa: '[bɔːl]',      ruRead: 'бол',     ru: 'мяч',      emoji: '⚽' },
    { word: 'Bear',   ipa: '[beə]',       ruRead: 'бэа',     ru: 'медведь',  emoji: '🐻' },
    { word: 'Banana', ipa: '[bəˈnɑːnə]',  ruRead: 'банэна',  ru: 'банан',    emoji: '🍌' }
  ]},
  { letter: 'C', ruName: 'си', ipa: '[siː]', examples: [
    { word: 'Cat',   ipa: '[kæt]',   ruRead: 'кэт',   ru: 'кот',      emoji: '🐱' },
    { word: 'Cake',  ipa: '[keɪk]',  ruRead: 'кейк',  ru: 'торт',     emoji: '🎂' },
    { word: 'Car',   ipa: '[kɑː]',   ruRead: 'ка',    ru: 'машина',   emoji: '🚗' }
  ]},
  { letter: 'D', ruName: 'ди', ipa: '[diː]', examples: [
    { word: 'Dog',   ipa: '[dɒɡ]',   ruRead: 'дог',   ru: 'собака',   emoji: '🐶' },
    { word: 'Duck',  ipa: '[dʌk]',   ruRead: 'дак',   ru: 'утка',     emoji: '🦆' },
    { word: 'Door',  ipa: '[dɔː]',   ruRead: 'до',    ru: 'дверь',    emoji: '🚪' }
  ]},
  { letter: 'E', ruName: 'и', ipa: '[iː]', examples: [
    { word: 'Elephant', ipa: '[ˈelɪfənt]', ruRead: 'элефант', ru: 'слон',  emoji: '🐘' },
    { word: 'Egg',      ipa: '[eɡ]',       ruRead: 'эг',      ru: 'яйцо',  emoji: '🥚' },
    { word: 'Eye',      ipa: '[aɪ]',       ruRead: 'ай',      ru: 'глаз',  emoji: '👁️' }
  ]},
  { letter: 'F', ruName: 'эф', ipa: '[ef]', examples: [
    { word: 'Fish',   ipa: '[fɪʃ]',      ruRead: 'фиш',     ru: 'рыба',    emoji: '🐟' },
    { word: 'Frog',   ipa: '[frɒɡ]',     ruRead: 'фрог',    ru: 'жаба',    emoji: '🐸' },
    { word: 'Flower', ipa: '[ˈflaʊə]',   ruRead: 'флауэ',   ru: 'цветок',  emoji: '🌸' }
  ]},
  { letter: 'G', ruName: 'джи', ipa: '[dʒiː]', examples: [
    { word: 'Giraffe', ipa: '[dʒəˈrɑːf]', ruRead: 'джираф',  ru: 'жираф',    emoji: '🦒' },
    { word: 'Grapes',  ipa: '[ɡreɪps]',   ruRead: 'грейпс',  ru: 'виноград', emoji: '🍇' },
    { word: 'Guitar',  ipa: '[ɡɪˈtɑː]',   ruRead: 'гита',    ru: 'гитара',   emoji: '🎸' }
  ]},
  { letter: 'H', ruName: 'эйч', ipa: '[eɪtʃ]', examples: [
    { word: 'Horse', ipa: '[hɔːs]',  ruRead: 'хос',    ru: 'лошадь', emoji: '🐴' },
    { word: 'House', ipa: '[haʊs]',  ruRead: 'хаус',   ru: 'дом',    emoji: '🏠' },
    { word: 'Hat',   ipa: '[hæt]',   ruRead: 'хэт',    ru: 'шляпа',  emoji: '🎩' }
  ]},
  { letter: 'I', ruName: 'ай', ipa: '[aɪ]', examples: [
    { word: 'Ice cream', ipa: '[ˈaɪs kriːm]', ruRead: 'айс крим', ru: 'мороженое', emoji: '🍦' },
    { word: 'Igloo',     ipa: '[ˈɪɡluː]',     ruRead: 'иглу',     ru: 'иглу',      emoji: '🏔️' },
    { word: 'Insect',    ipa: '[ˈɪnsekt]',    ruRead: 'инсект',   ru: 'насекомое', emoji: '🐛' }
  ]},
  { letter: 'J', ruName: 'джей', ipa: '[dʒeɪ]', examples: [
    { word: 'Juice',     ipa: '[dʒuːs]',      ruRead: 'джус',       ru: 'сок',     emoji: '🧃' },
    { word: 'Jam',       ipa: '[dʒæm]',       ruRead: 'джэм',       ru: 'варенье', emoji: '🍯' },
    { word: 'Jellyfish', ipa: '[ˈdʒelifɪʃ]',  ruRead: 'джелифиш',   ru: 'медуза',  emoji: '🪼' }
  ]},
  { letter: 'K', ruName: 'кей', ipa: '[keɪ]', examples: [
    { word: 'Kite', ipa: '[kaɪt]', ruRead: 'кайт',  ru: 'воздушный змей', emoji: '🪁' },
    { word: 'Key',  ipa: '[kiː]',  ruRead: 'ки',    ru: 'ключ',           emoji: '🔑' },
    { word: 'King', ipa: '[kɪŋ]',  ruRead: 'кинг',  ru: 'король',         emoji: '👑' }
  ]},
  { letter: 'L', ruName: 'эл', ipa: '[el]', examples: [
    { word: 'Lion',  ipa: '[ˈlaɪən]',  ruRead: 'лайон', ru: 'лев',    emoji: '🦁' },
    { word: 'Lemon', ipa: '[ˈlemən]',  ruRead: 'лемон', ru: 'лимон',  emoji: '🍋' },
    { word: 'Lamp',  ipa: '[læmp]',    ruRead: 'лэмп',  ru: 'лампа',  emoji: '💡' }
  ]},
  { letter: 'M', ruName: 'эм', ipa: '[em]', examples: [
    { word: 'Monkey', ipa: '[ˈmʌŋki]', ruRead: 'манки', ru: 'обезьяна', emoji: '🐵' },
    { word: 'Moon',   ipa: '[muːn]',   ruRead: 'мун',   ru: 'луна',     emoji: '🌙' },
    { word: 'Milk',   ipa: '[mɪlk]',   ruRead: 'милк',  ru: 'молоко',   emoji: '🥛' }
  ]},
  { letter: 'N', ruName: 'эн', ipa: '[en]', examples: [
    { word: 'Nose',  ipa: '[nəʊz]', ruRead: 'ноуз',  ru: 'нос',    emoji: '👃' },
    { word: 'Nest',  ipa: '[nest]', ruRead: 'нест',  ru: 'гнездо', emoji: '🪺' },
    { word: 'Night', ipa: '[naɪt]', ruRead: 'найт',  ru: 'ночь',   emoji: '🌃' }
  ]},
  { letter: 'O', ruName: 'оу', ipa: '[oʊ]', examples: [
    { word: 'Orange',  ipa: '[ˈɒrɪndʒ]',  ruRead: 'ориндж',  ru: 'апельсин', emoji: '🍊' },
    { word: 'Owl',     ipa: '[aʊl]',      ruRead: 'аул',     ru: 'сова',     emoji: '🦉' },
    { word: 'Octopus', ipa: '[ˈɒktəpəs]', ruRead: 'октопус', ru: 'осьминог', emoji: '🐙' }
  ]},
  { letter: 'P', ruName: 'пи', ipa: '[piː]', examples: [
    { word: 'Pig',    ipa: '[pɪɡ]',     ruRead: 'пиг',    ru: 'свинья',   emoji: '🐷' },
    { word: 'Pizza',  ipa: '[ˈpiːtsə]', ruRead: 'пицца',  ru: 'пицца',    emoji: '🍕' },
    { word: 'Pencil', ipa: '[ˈpensl]',  ruRead: 'пенсл',  ru: 'карандаш', emoji: '✏️' }
  ]},
  { letter: 'Q', ruName: 'кью', ipa: '[kjuː]', examples: [
    { word: 'Queen',    ipa: '[kwiːn]',     ruRead: 'квин',     ru: 'королева', emoji: '👑' },
    { word: 'Question', ipa: '[ˈkwestʃən]', ruRead: 'квесчен',  ru: 'вопрос',   emoji: '❓' },
    { word: 'Quilt',    ipa: '[kwɪlt]',     ruRead: 'квилт',    ru: 'одеяло',   emoji: '🛏️' }
  ]},
  { letter: 'R', ruName: 'ар', ipa: '[ɑːr]', examples: [
    { word: 'Rabbit',  ipa: '[ˈræbɪt]',   ruRead: 'рэбит',   ru: 'кролик', emoji: '🐰' },
    { word: 'Rainbow', ipa: '[ˈreɪnbəʊ]', ruRead: 'рейнбоу', ru: 'радуга', emoji: '🌈' },
    { word: 'Rocket',  ipa: '[ˈrɒkɪt]',   ruRead: 'рокет',   ru: 'ракета', emoji: '🚀' }
  ]},
  { letter: 'S', ruName: 'эс', ipa: '[es]', examples: [
    { word: 'Sun',   ipa: '[sʌn]',   ruRead: 'сан',   ru: 'солнце', emoji: '☀️' },
    { word: 'Star',  ipa: '[stɑː]',  ruRead: 'ста',   ru: 'звезда', emoji: '⭐' },
    { word: 'Snake', ipa: '[sneɪk]', ruRead: 'снейк', ru: 'змея',   emoji: '🐍' }
  ]},
  { letter: 'T', ruName: 'ти', ipa: '[tiː]', examples: [
    { word: 'Tiger', ipa: '[ˈtaɪɡə]', ruRead: 'тайге', ru: 'тигр',   emoji: '🐯' },
    { word: 'Tree',  ipa: '[triː]',   ruRead: 'три',   ru: 'дерево', emoji: '🌳' },
    { word: 'Train', ipa: '[treɪn]',  ruRead: 'трейн', ru: 'поезд',  emoji: '🚂' }
  ]},
  { letter: 'U', ruName: 'ю', ipa: '[juː]', examples: [
    { word: 'Umbrella', ipa: '[ʌmˈbrelə]',  ruRead: 'амбрела', ru: 'зонт',     emoji: '☂️' },
    { word: 'Unicorn',  ipa: '[ˈjuːnɪkɔːn]',ruRead: 'юникон',  ru: 'единорог', emoji: '🦄' },
    { word: 'UFO',      ipa: '[ˌjuːefˈəʊ]', ruRead: 'ю-эф-оу', ru: 'НЛО',      emoji: '🛸' }
  ]},
  { letter: 'V', ruName: 'ви', ipa: '[viː]', examples: [
    { word: 'Violin',  ipa: '[ˌvaɪəˈlɪn]', ruRead: 'вайолин',  ru: 'скрипка', emoji: '🎻' },
    { word: 'Volcano', ipa: '[vɒlˈkeɪnəʊ]',ruRead: 'волкейноу',ru: 'вулкан',  emoji: '🌋' },
    { word: 'Vase',    ipa: '[vɑːz]',      ruRead: 'ваз',      ru: 'ваза',    emoji: '🏺' }
  ]},
  { letter: 'W', ruName: 'дабл-ю', ipa: '[ˈdʌbljuː]', examples: [
    { word: 'Whale',      ipa: '[weɪl]',        ruRead: 'вейл',       ru: 'кит',   emoji: '🐋' },
    { word: 'Watermelon', ipa: '[ˈwɔːtəmelən]', ruRead: 'вотэмелон',  ru: 'арбуз', emoji: '🍉' },
    { word: 'Watch',      ipa: '[wɒtʃ]',        ruRead: 'вотч',       ru: 'часы',  emoji: '⌚' }
  ]},
  { letter: 'X', ruName: 'экс', ipa: '[eks]', examples: [
    { word: 'Xylophone', ipa: '[ˈzaɪləfəʊn]', ruRead: 'зайлофон', ru: 'ксилофон', emoji: '🎶' },
    { word: 'Fox',       ipa: '[fɒks]',       ruRead: 'фокс',     ru: 'лиса',     emoji: '🦊' },
    { word: 'Box',       ipa: '[bɒks]',       ruRead: 'бокс',     ru: 'коробка',  emoji: '📦' }
  ]},
  { letter: 'Y', ruName: 'уай', ipa: '[waɪ]', examples: [
    { word: 'Yo-yo',  ipa: '[ˈjəʊjəʊ]', ruRead: 'йоу-йоу', ru: 'йо-йо',  emoji: '🪀' },
    { word: 'Yak',    ipa: '[jæk]',     ruRead: 'як',      ru: 'як',     emoji: '🐃' },
    { word: 'Yellow', ipa: '[ˈjeləʊ]',  ruRead: 'еллоу',   ru: 'жёлтый', emoji: '💛' }
  ]},
  { letter: 'Z', ruName: 'зед', ipa: '[zed]', examples: [
    { word: 'Zebra', ipa: '[ˈzebrə]', ruRead: 'зебра', ru: 'зебра',   emoji: '🦓' },
    { word: 'Zoo',   ipa: '[zuː]',    ruRead: 'зу',    ru: 'зоопарк', emoji: '🦁' },
    { word: 'Zip',   ipa: '[zɪp]',    ruRead: 'зип',   ru: 'молния',  emoji: '🤐' }
  ]}
];