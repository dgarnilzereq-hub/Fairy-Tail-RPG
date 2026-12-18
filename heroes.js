// =========================================================================
// КАТАЛОГ ПЕРСОНАЖЕЙ (редактируйте и добавляйте новых героев здесь!)
// =========================================================================
// Поля каждого героя:
//   key          - уникальный ID латиницей без пробелов (например: 'wendy')
//   name         - имя героя в игре
//   rank         - ранг: 'E', 'D', 'C', 'B', 'A', 'S', 'SS'
//   cls          - класс персонажа
//   ico          - смайлик-заглушка, если картинка (img) пока не загружена
//   img          - путь к 2D картинке, например 'img/juvia.png' (или '' если нет)
//   color        - цвет карточки в бою (если нет картинки)
//   matk         - Маг.Ат (магическая атака)
//   spirit       - Дух
//   agi          - Ловкость
//   baseBr       - сколько БР прибавит при призыве из Рюкзака
//   skills       - 3 иконки навыков ['🔥', '💥', '🛡️']
//   inTavern     - true = показывать в сетке Таверны за эмблемы, false = скрыть
//   stoneType    - тип эмблем: 'green', 'blue', 'purple', 'gold', 'red' (или null)
//   cost         - цена в эмблемах
//   inAuction    - true = участвует в Аукционе «Особый маг» за золото 🪙
//   auctionPrice - начальная цена на аукционе в золоте 🪙
//   inEvent      - true = может выпадать в Ивентах (Клад Дракона / Ивент-призыв)
// =========================================================================

window.HERO_CATALOG = [
  {
    key: 'zeref', name: 'Zeref', rank: 'S', cls: 'Тёмный маг',
    ico: '🔥', img: 'img/hero.png', color: '#a83c2b',
    matk: 420, spirit: 180, agi: 165, baseBr: 100, skills: ['🌑', '🔥', '💀'],
    inTavern: false, stoneType: null, cost: 0,
    inAuction: false, auctionPrice: 0, inEvent: false
  },

  // ===== СТРАНИЦА 1: РАНГИ E - C (ЗА ЗЕЛЁНЫЕ ЭМБЛЕМЫ 🟢) =====
  {
    key: 'bora', name: 'Бора', rank: 'E', cls: 'Элементалист',
    ico: '🔥', img: '', color: '#7c2d12',
    matk: 185, spirit: 95, agi: 110, baseBr: 45, skills: ['🔥', '💥', '🛡️'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'vulcan', name: 'Демонический вулкан', rank: 'E', cls: 'Элементалист',
    ico: '🦍', img: '', color: '#57534e',
    matk: 210, spirit: 110, agi: 90, baseBr: 50, skills: ['👊', '🪨', '💢'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'toby', name: 'Тоби', rank: 'E', cls: 'Боец',
    ico: '🐶', img: '', color: '#78350f',
    matk: 195, spirit: 90, agi: 130, baseBr: 48, skills: ['🐾', '💥', '⚡'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'everlue', name: 'Эверлю', rank: 'D', cls: 'Призыватель',
    ico: '🧔', img: '', color: '#854d0e',
    matk: 260, spirit: 140, agi: 120, baseBr: 65, skills: ['🔑', '👧', '💰'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'kageyama', name: 'Кагэяма', rank: 'D', cls: 'Элементалист',
    ico: '🌑', img: '', color: '#334155',
    matk: 290, spirit: 135, agi: 155, baseBr: 75, skills: ['👤', '🗡️', '🌫️'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'yuka', name: 'Юка', rank: 'D', cls: 'Защитник',
    ico: '🌀', img: '', color: '#475569',
    matk: 275, spirit: 160, agi: 135, baseBr: 70, skills: ['🌀', '🛡️', '💫'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'erigor', name: 'Эригор', rank: 'C', cls: 'Элементалист',
    ico: '🌪️', img: '', color: '#15803d',
    matk: 410, spirit: 170, agi: 210, baseBr: 105, skills: ['🌪️', '⚔️', '💨'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'sherry', name: 'Шерри', rank: 'C', cls: 'Призыватель',
    ico: '🧸', img: '', color: '#b45309',
    matk: 430, spirit: 185, agi: 175, baseBr: 110, skills: ['🧸', '🪢', '❄️'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'alzack', name: 'Альзак', rank: 'C', cls: 'Стрелок',
    ico: '🔫', img: '', color: '#3f6212',
    matk: 395, spirit: 155, agi: 225, baseBr: 102, skills: ['🔫', '💨', '🎯'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'biscam', name: 'Биска', rank: 'C', cls: 'Стрелок',
    ico: '🎯', img: '', color: '#166534',
    matk: 420, spirit: 165, agi: 230, baseBr: 108, skills: ['🎯', '🔫', '🌟'],
    inTavern: true, stoneType: 'green', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },

  // ===== СТРАНИЦА 2: РАНГИ B - A (СИНИЕ 🔵 И ФИОЛЕТОВЫЕ 🟣 ЭМБЛЕМЫ) =====
  {
    key: 'kana', name: 'Кана', rank: 'B', cls: 'Карточный маг',
    ico: '🃏', img: '', color: '#6d28d9',
    matk: 590, spirit: 210, agi: 220, baseBr: 165, skills: ['🃏', '⚡', '✨'],
    inTavern: true, stoneType: 'blue', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'lyon', name: 'Леон', rank: 'B', cls: 'Элементалист',
    ico: '❄️', img: '', color: '#1d4ed8',
    matk: 620, spirit: 230, agi: 215, baseBr: 175, skills: ['🦅', '❄️', '🧊'],
    inTavern: true, stoneType: 'blue', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'elfman', name: 'Эльфман', rank: 'B', cls: 'Перевоплощение',
    ico: '🦁', img: '', color: '#4338ca',
    matk: 610, spirit: 260, agi: 185, baseBr: 170, skills: ['🦁', '💪', '🛡️'],
    inTavern: true, stoneType: 'blue', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'fried', name: 'Фрид', rank: 'B', cls: 'Маг рун',
    ico: '✒️', img: '', color: '#0f766e',
    matk: 645, spirit: 245, agi: 240, baseBr: 185, skills: ['✒️', '⚔️', '📜'],
    inTavern: true, stoneType: 'blue', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'gray', name: 'Грей', rank: 'A', cls: 'Созидатель льда',
    ico: '🧊', img: '', color: '#0284c7',
    matk: 810, spirit: 250, agi: 270, baseBr: 250, skills: ['🧊', '⚔️', '❄️'],
    inTavern: true, stoneType: 'purple', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'lucy', name: 'Люси', rank: 'A', cls: 'Заклинатель',
    ico: '🗝️', img: '', color: '#ca8a04',
    matk: 785, spirit: 295, agi: 255, baseBr: 245, skills: ['🗝️', '🌟', '🐂'],
    inTavern: true, stoneType: 'purple', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'wendy', name: 'Венди', rank: 'A', cls: 'Небесный дракон',
    ico: '🌬️', img: '', color: '#0d9488',
    matk: 770, spirit: 330, agi: 275, baseBr: 255, skills: ['🌬️', '💚', '✨'],
    inTavern: true, stoneType: 'purple', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'gajeel', name: 'Гажил', rank: 'A', cls: 'Железный дракон',
    ico: '⛓️', img: '', color: '#475569',
    matk: 830, spirit: 275, agi: 240, baseBr: 260, skills: ['⛓️', '🗡️', '🐲'],
    inTavern: true, stoneType: 'purple', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'natsu', name: 'Молодой Нацу', rank: 'A', cls: 'Огненный дракон',
    ico: '🐉', img: '', color: '#b91c1c',
    matk: 850, spirit: 255, agi: 280, baseBr: 265, skills: ['🔥', '👊', '🐲'],
    inTavern: true, stoneType: 'purple', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: true
  },
  {
    key: 'midnight', name: 'Миднайт', rank: 'A', cls: 'Маг иллюзий',
    ico: '🌙', img: '', color: '#581c87',
    matk: 865, spirit: 285, agi: 295, baseBr: 275, skills: ['🌙', '🌀', '💀'],
    inTavern: true, stoneType: 'purple', cost: 50,
    inAuction: false, auctionPrice: 0, inEvent: false
  },

  // ===== СТРАНИЦА 3: РАНГИ S - SS (ЗОЛОТЫЕ 🟡 И КРАСНЫЕ 🔴 ЭМБЛЕМЫ + АУКЦИОН ЗА ЗОЛОТО 🪙) =====
  {
    key: 'juvia', name: 'Джувия', rank: 'S', cls: 'Элементалист',
    ico: '💧', img: '', color: '#0369a1',
    matk: 989, spirit: 267, agi: 292, baseBr: 360, skills: ['🌊', '💧', '🛡️'],
    inTavern: true, stoneType: 'gold', cost: 50,
    inAuction: true, auctionPrice: 25, inEvent: true
  },
  {
    key: 'mirajane', name: 'Дьяволица Мира', rank: 'S', cls: 'Тёмный маг',
    ico: '😈', img: '', color: '#701a75',
    matk: 1050, spirit: 290, agi: 310, baseBr: 400, skills: ['😈', '💥', '🌑'],
    inTavern: true, stoneType: 'gold', cost: 50,
    inAuction: true, auctionPrice: 30, inEvent: true
  },
  {
    key: 'erza', name: 'Эльза', rank: 'S', cls: 'Рыцарь',
    ico: '⚔️', img: '', color: '#991b1b',
    matk: 1120, spirit: 305, agi: 330, baseBr: 430, skills: ['⚔️', '🛡️', '🌟'],
    inTavern: true, stoneType: 'gold', cost: 50,
    inAuction: true, auctionPrice: 35, inEvent: true
  },
  {
    key: 'laxus', name: 'Лаксус', rank: 'S', cls: 'Громовой дракон',
    ico: '⚡', img: '', color: '#a16207',
    matk: 1190, spirit: 315, agi: 350, baseBr: 460, skills: ['⚡', '🌩️', '🐉'],
    inTavern: true, stoneType: 'gold', cost: 60,
    inAuction: true, auctionPrice: 40, inEvent: true
  },
  {
    key: 'jellal', name: 'Джерар', rank: 'S', cls: 'Небесное тело',
    ico: '🌠', img: '', color: '#1e40af',
    matk: 1210, spirit: 340, agi: 360, baseBr: 480, skills: ['🌠', '☄️', '✨'],
    inTavern: true, stoneType: 'gold', cost: 60,
    inAuction: true, auctionPrice: 45, inEvent: false
  },
  {
    key: 'makarov', name: 'Макаров', rank: 'S', cls: 'Мастер гильдии',
    ico: '👑', img: '', color: '#b45309',
    matk: 1280, spirit: 390, agi: 300, baseBr: 520, skills: ['✨', '👑', '💥'],
    inTavern: true, stoneType: 'gold', cost: 75,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'gildarts', name: 'Гилдартс', rank: 'SS', cls: 'Магия распада',
    ico: '💥', img: '', color: '#7f1d1d',
    matk: 1550, spirit: 420, agi: 380, baseBr: 700, skills: ['💥', '👊', '⚡'],
    inTavern: true, stoneType: 'red', cost: 50,
    inAuction: true, auctionPrice: 70, inEvent: true
  },
  {
    key: 'natsuend', name: 'Нацу E.N.D.', rank: 'SS', cls: 'Демон-дракон',
    ico: '🔥', img: '', color: '#991b1b',
    matk: 1680, spirit: 410, agi: 420, baseBr: 780, skills: ['🔥', '😈', '🌋'],
    inTavern: true, stoneType: 'red', cost: 60,
    inAuction: false, auctionPrice: 0, inEvent: false
  },
  {
    key: 'mavis', name: 'Мавис', rank: 'SS', cls: 'Первый Мастер',
    ico: '🧚', img: '', color: '#86198f',
    matk: 1620, spirit: 520, agi: 400, baseBr: 800, skills: ['🧚', '✨', '🌟'],
    inTavern: true, stoneType: 'red', cost: 70,
    inAuction: true, auctionPrice: 80, inEvent: false
  },
  {
    key: 'acnologia', name: 'Акнология', rank: 'SS', cls: 'Король драконов',
    ico: '🐉', img: '', color: '#1e1b4b',
    matk: 1900, spirit: 500, agi: 460, baseBr: 950, skills: ['🐉', '🌑', '💀'],
    inTavern: false, stoneType: null, cost: 0,
    inAuction: true, auctionPrice: 120, inEvent: false
  }
];
