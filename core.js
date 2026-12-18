const SAVE_V6 = 'magnolia_rpg_v6';
const MAX_LEVEL = 150;
const AFK_CYCLE_SEC = 300;
const AFK_MAX_EXP_SEC = 36 * 3600;
const AFK_CYCLE_ENERGY = 15;
const ENERGY_REGEN_MS = 30 * 60 * 1000;
const TAVERN_PAGE_SIZE = 10;

const heroCatalog = Array.isArray(window.HERO_CATALOG) && window.HERO_CATALOG.length > 0
  ? window.HERO_CATALOG
  : [{ key: 'zeref', name: 'Zeref', rank: 'S', cls: 'Тёмный маг', ico: '🔥', img: 'img/hero.png', color: '#a83c2b', matk: 420, spirit: 180, agi: 165, baseBr: 100, skills: ['🌑','🔥','💀'], inTavern: false, stoneType: null, cost: 0, inAuction: false, auctionPrice: 0, inEvent: false }];

const stoneInfo = {
  green:  { ico: '🟢', name: 'Зелёная эмблема' },
  blue:   { ico: '🔵', name: 'Синяя эмблема' },
  purple: { ico: '🟣', name: 'Фиолетовая эмблема' },
  gold:   { ico: '🟡', name: 'Золотая эмблема' },
  red:    { ico: '🔴', name: 'Красная эмблема' }
};

const slotUnlockLvls = [1, 3, 5, 10, 15, 20];

const levelMilestones = [
  { lvl: 1, title: 'Базовые системы', desc: 'Город, Рюкзак, Карта смены имени, Карты энергии, Шмот, Бой: Этап 1' },
  { lvl: 2, title: '🍺 Таверна (Мира)', desc: 'Найм за эмблемы (3+ страницы), Аукцион за золото, «Догадка» и Бар' },
  { lvl: 3, title: '✡️ Слот отряда №2', desc: 'Можно поставить 2-го героя в пентаграмму' },
  { lvl: 4, title: '🏪 Магазин + Этап 2', desc: 'Покупки за золото и босс Вулкан' },
  { lvl: 5, title: '✨ Прокачка Пентаграммы + Слот №3 + Ранг', desc: 'Усиление строя, открытие окна Ранга' },
  { lvl: 6, title: '🏰 Гильдия «Хвост Феи»', desc: 'Вклад серебра в гильдию для роста БР' },
  { lvl: 8, title: '💎 Ивенты за золото + Магия + Этап 3', desc: 'Клад Дракона, Призыв мага, Благословение, Гажил и окно Магии' },
  { lvl: 10, title: '✡️ Слот отряда №4', desc: 'Расширение строя до 4 бойцов' },
  { lvl: 15, title: '🗼 Слот №5 + Райская башня (Этап 4)', desc: 'Босс Джерар и 5-й боец' },
  { lvl: 20, title: '★ ЦЕНТР ПЕНТАГРАММЫ (6-й боец)', desc: 'Открыт центральный круг (+25% урона)' },
  { lvl: 25, title: '💀 Этап 5: Хэйдс', desc: 'Элитный босс Сердца Гримуара' },
  { lvl: 50, title: '🐉 Этап 6: Акнология', desc: 'Ранг Мага S-класса и Король Драконов' },
  { lvl: 90, title: '👑 Этап 7: Бог Анкселам', desc: 'Легендарный босс и титул Богоубийцы' },
  { lvl: 150, title: '🏆 МАКСИМУМ (150 Ур.)', desc: 'Титул «Бессмертный Владыка Фиора»' }
];

const battleStages = [
  { name: '1. Разбойник', minLvl: 1, hp: 250, dmgMin: 15, dmgMax: 24, silver: 120, exp: 45, br: 15, enemies: [{ name: 'Разбойник', ico: '🗡️', slot: 5 }, { name: 'Громила', ico: '🪓', slot: 2 }] },
  { name: '2. Вулкан', minLvl: 4, hp: 900, dmgMin: 45, dmgMax: 70, silver: 280, exp: 120, br: 35, enemies: [{ name: 'Маг Вулкан', ico: '🔥', slot: 5 }, { name: 'Тень', ico: '👤', slot: 0 }, { name: 'Тень 2', ico: '👤', slot: 4 }] },
  { name: '3. Гажил', minLvl: 8, hp: 3200, dmgMin: 130, dmgMax: 200, silver: 650, exp: 320, br: 80, enemies: [{ name: 'Гажил', ico: '⛓️', slot: 5 }, { name: 'Джувия', ico: '💧', slot: 1 }, { name: 'Фантом', ico: '👻', slot: 3 }] },
  { name: '4. Джерар', minLvl: 15, hp: 12000, dmgMin: 420, dmgMax: 650, silver: 1500, exp: 850, br: 180, enemies: [{ name: 'Джерар', ico: '🌠', slot: 5 }, { name: 'Видальдус', ico: '🎸', slot: 0 }, { name: 'Сё', ico: '🃏', slot: 4 }] },
  { name: '5. Хэйдс', minLvl: 25, hp: 55000, dmgMin: 1600, dmgMax: 2400, silver: 3500, exp: 2200, br: 400, enemies: [{ name: 'Хэйдс', ico: '🧙‍♂️', slot: 5 }, { name: 'Страж 1', ico: '🛡️', slot: 0 }, { name: 'Страж 2', ico: '⚔️', slot: 4 }, { name: 'Капитан', ico: '🗡️', slot: 3 }] },
  { name: '6. Акнология', minLvl: 50, hp: 350000, dmgMin: 8500, dmgMax: 13000, silver: 10000, exp: 8000, br: 1200, enemies: [{ name: 'Акнология', ico: '🐉', slot: 5 }, { name: 'Дракон тьмы', ico: '🦇', slot: 1 }, { name: 'Дракон хаоса', ico: '🔥', slot: 2 }] },
  { name: '7. Анкселам', minLvl: 90, hp: 2500000, dmgMin: 45000, dmgMax: 70000, silver: 35000, exp: 35000, br: 4500, enemies: [{ name: 'Анкселам', ico: '👁️', slot: 5 }, { name: 'Архангел', ico: '⚡', slot: 0 }, { name: 'Судья', ico: '⚖️', slot: 4 }, { name: 'Страж пустоты', ico: '🌑', slot: 3 }] }
];

function calcNextExp(lvl) {
  if (lvl >= MAX_LEVEL) return 0;
  return Math.floor(100 * Math.pow(1.055, lvl - 1) + (lvl - 1) * 35);
}

function makeHeroCardItem(heroKey, qty = 1) {
  const h = heroCatalog.find(x => x.key === heroKey) || heroCatalog[0];
  return {
    id: 'hero_' + heroKey, type: 'hero_card', heroKey: heroKey,
    name: `Карта: ${h.name} [${h.rank}]`, qty: qty, cls: `${h.cls} (Ранг ${h.rank})`,
    skill: `Активируйте в Рюкзаке, чтобы перенести мага «${h.name}» во вкладку Персонажи и Строй! Повторная карта усиливает ★ (+БР).`,
    usable: 'Призвать в отряд'
  };
}

function getAuctionPool() {
  const list = heroCatalog.filter(h => h.inAuction);
  return list.length > 0 ? list : [heroCatalog[0]];
}

function createAuctionState(heroObj) {
  const start = heroObj.auctionPrice || 25;
  return { heroKey: heroObj.key, startPrice: start, currentPrice: start, myBid: 0, secondsLeft: 1800, rivalTarget: start + 15 + Math.floor(Math.random() * 25) };
}

const defaultState = {
  nickname: 'Zeref', lvl: 1, exp: 0, nextExp: calcNextExp(1),
  gold: 50, silver: 500, br: 100, stamina: 100, lastEnergyAt: Date.now(),
  afkSeconds: 0, afkExp: 0, questWins: 0, dailyDone: false,
  gear: { weapon: 1, armor: 1, gem: 1 }, guild: { lvl: 1, xp: 0, nextXp: 200 },
  pentagramLvl: 1, tavernBuffTurns: 0, bossStage: 0,
  stones: { green: 60, blue: 10, purple: 0, gold: 0, red: 0 },
  ownedHeroes: ['zeref'], heroStars: { zeref: 1 }, heroBonusLvls: { zeref: 0 },
  squad: ['zeref', '', '', '', '', ''],
  auction: createAuctionState(getAuctionPool()[0]),
  // ===== НОВЫЕ ПОЛЯ: РАНГ / МАГИЯ / ТРЕНИРОВКИ / ПОТЕНЦИАЛ =====
  elementEnergy: 0, reputation: 0, rankIdx: 0, rankOrders: 0, rankDailyDate: '',
  crystals: 0, fruits: 1,
  mats: { storm: 0, tear: 0, heart: 0, core: 0 },
  heroTrain: {}, heroSkills: {}, heroPot: {}, heroPromoted: {},
  charSel: 'zeref', magicSel: 'zeref', rankSel: 'zeref', potSel: 'zeref',
  promoSel: null, trainMode: 'normal', magicCatTab: 'magic',
  items: [
    makeHeroCardItem('sherry', 1),
    { id: 6, name: "Карта энергии", qty: 3, cls: "Особый ресурс", skill: "Прибавляет +50 энергии без лимита (хоть до 100 000+).", usable: "Пополнить (+50 ⚡)" },
    { id: 5, name: "Карта смены имени", qty: 2, cls: "Особый предмет", skill: "Позволяет сменить игровой никнейм.", usable: "Сменить никнейм" },
    { id: 2, name: "Камень магии", qty: 2, cls: "Материал", skill: "Даёт +60 БР при использовании.", usable: "Усилить (+60 БР)" },
    { id: 3, name: "Свиток опыта", qty: 2, cls: "Расходник", skill: "Даёт +150 опыта герою.", usable: "Использовать (+150 опыта)" }
  ]
};

let state = JSON.parse(JSON.stringify(defaultState));

try {
  const saved = localStorage.getItem(SAVE_V6);
  if (saved) {
    const parsed = JSON.parse(saved);
    state = Object.assign(JSON.parse(JSON.stringify(defaultState)), parsed);
    state.gear = Object.assign({}, defaultState.gear, parsed.gear || {});
    state.guild = Object.assign({}, defaultState.guild, parsed.guild || {});
    state.stones = Object.assign({}, defaultState.stones, parsed.stones || {});
    state.mats = Object.assign({}, defaultState.mats, parsed.mats || {});
    state.heroStars = Object.assign({ zeref: 1 }, parsed.heroStars || {});
    state.heroBonusLvls = Object.assign({ zeref: 0 }, parsed.heroBonusLvls || {});
    state.heroTrain = Object.assign({}, parsed.heroTrain || {});
    state.heroSkills = Object.assign({}, parsed.heroSkills || {});
    state.heroPot = Object.assign({}, parsed.heroPot || {});
    state.heroPromoted = Object.assign({}, parsed.heroPromoted || {});
    state.auction = Object.assign({}, defaultState.auction, parsed.auction || {});
    if (!Array.isArray(state.ownedHeroes) || state.ownedHeroes.length === 0) state.ownedHeroes = ['zeref'];
    if (!Array.isArray(state.squad) || state.squad.length !== 6) state.squad = [...defaultState.squad];
    if (!state.lastEnergyAt) state.lastEnergyAt = Date.now();
    if (state.elementEnergy === undefined) state.elementEnergy = 0;
    if (state.reputation === undefined) state.reputation = 0;
    if (state.rankIdx === undefined) state.rankIdx = 0;
    if (state.rankOrders === undefined) state.rankOrders = 0;
    if (state.rankDailyDate === undefined) state.rankDailyDate = '';
    if (state.crystals === undefined) state.crystals = 0;
    if (state.fruits === undefined) state.fruits = 1;
    state.nextExp = calcNextExp(state.lvl);
  }
} catch (e) {}

function saveGame() { try { localStorage.setItem(SAVE_V6, JSON.stringify(state)); } catch (e) {} }

function resetSave() {
  if (confirm('Сбросить прогресс на 1 уровень и 100 БР?')) {
    ['magnolia_rpg_v6', 'magnolia_rpg_v5', 'magnolia_rpg_v4', 'magnolia_rpg_v3', 'magnolia_rpg_v2'].forEach(k => localStorage.removeItem(k));
    location.reload();
  }
}

function getTitleByLevel(lvl) {
  if (lvl >= 150) return 'Бессмертный Владыка';
  if (lvl >= 90) return 'Богоубийца';
  if (lvl >= 50) return 'Маг S-класса';
  if (lvl >= 20) return 'Мастер Пентаграммы';
  if (lvl >= 10) return 'Рыцарь Хвоста Феи';
  return 'Маг Фиора';
}

function processEnergyRegen(isStartup) {
  const now = Date.now();
  if (!state.lastEnergyAt) state.lastEnergyAt = now;
  if (state.stamina >= 100) { state.lastEnergyAt = now; return; }
  const elapsed = now - state.lastEnergyAt;
  if (elapsed >= ENERGY_REGEN_MS) {
    const ticks = Math.floor(elapsed / ENERGY_REGEN_MS);
    const gained = Math.min(100 - state.stamina, ticks);
    if (gained > 0) {
      state.stamina += gained;
      addChat('Энергия', isStartup ? `⚡ За время отсутствия восстановлено +${gained} энергии (до 100)!` : `⚡ Восстановлено +${gained} энергии по таймеру (30 мин).`);
    }
    if (state.stamina >= 100) state.lastEnergyAt = now;
    else state.lastEnergyAt += ticks * ENERGY_REGEN_MS;
    saveGame();
  }
}

function updateEnergyRegenText() {
  const el = document.getElementById('ui-regen-text');
  if (state.stamina >= 100) {
    el.textContent = state.stamina > 100 ? '⚡ Запас >100 (пауза)' : '⚡ Полная (100)';
    el.style.color = '#80f3ff';
  } else {
    const remainSec = Math.ceil(Math.max(0, ENERGY_REGEN_MS - (Date.now() - state.lastEnergyAt)) / 1000);
    el.textContent = `⏳ +1⚡: ${formatMinSec(remainSec)}`;
    el.style.color = '#8ef542';
  }
}

function gainExp(amount) {
  if (state.lvl >= MAX_LEVEL || amount <= 0) return;
  state.exp += amount;
  let leveledUp = false;
  while (state.lvl < MAX_LEVEL && state.exp >= state.nextExp) {
    state.exp -= state.nextExp;
    state.lvl++;
    state.nextExp = calcNextExp(state.lvl);
    const brBonus = 15 + state.lvl * 5;
    state.br += brBonus;
    if (state.stamina < 100) state.stamina = 100;
    leveledUp = true;
    const m = levelMilestones.find(x => x.lvl === state.lvl);
    addChat(m ? 'Открытие!' : 'Система', m ? `🔓 Ур. ${state.lvl}: ${m.title} (${m.desc})! БР +${brBonus}` : `🎉 Уровень ${state.lvl}! БР +${brBonus}!`);
  }
  if (state.lvl >= MAX_LEVEL) { state.exp = 0; state.nextExp = 0; if (leveledUp) addChat('Легенда', '🏆 Достигнут 150 уровень!'); }
  updateHUD(); saveGame();
}

function updateHUD() {
  document.getElementById('ui-lvl').textContent = state.lvl;
  document.getElementById('ui-lvl-text').textContent = state.lvl >= MAX_LEVEL ? 'MAX' : `${state.lvl}/150`;
  document.getElementById('ui-nick').textContent = state.nickname;
  document.getElementById('ui-avatar').childNodes[0].nodeValue = state.nickname.slice(0, 2).toUpperCase();
  document.getElementById('player-name-label').textContent = state.nickname;
  document.getElementById('player-title').textContent = getTitleByLevel(state.lvl);
  document.getElementById('modal-char-title').textContent = `Персонаж (${state.nickname})`;
  document.getElementById('ui-gold').textContent = state.gold;
  document.getElementById('ui-silver').textContent = state.silver;
  document.getElementById('ui-br').textContent = state.br;
  const stamBar = document.getElementById('ui-stam-bar');
  stamBar.classList.toggle('overcharged', state.stamina > 100);
  document.getElementById('ui-stam-fill').style.width = Math.min(100, state.stamina) + '%';
  document.getElementById('ui-stam-text').textContent = `${state.stamina} / 100`;
  updateEnergyRegenText();
  const expPct = state.lvl >= MAX_LEVEL ? 100 : Math.min(100, (state.exp / state.nextExp) * 100);
  document.getElementById('ui-exp-fill').style.width = expPct + '%';
  document.getElementById('ui-exp-text').textContent = state.lvl >= MAX_LEVEL ? 'MAX LVL' : `${state.exp} / ${state.nextExp} EXP`;
  const nextM = levelMilestones.find(m => m.lvl > state.lvl);
  document.getElementById('next-unlock-text').textContent = nextM ? `Ур. ${nextM.lvl}: ${nextM.title}` : 'Все функции открыты!';
  document.getElementById('quest-text').textContent = `Побед в бою: ${state.questWins}`;
  const buffEl = document.getElementById('tavern-buff-hud');
  buffEl.style.display = state.tavernBuffTurns > 0 ? 'block' : 'none';
  if (state.tavernBuffTurns > 0) buffEl.textContent = `🔥 Эль таверны: ${state.tavernBuffTurns} боя`;
  toggleLockBtn('btn-nav-rank', 'lock-rank', state.lvl >= 5);
  toggleLockBtn('btn-nav-magic', 'lock-magic', state.lvl >= 8);
  toggleLockBtn('btn-nav-shop', 'lock-shop', state.lvl >= 4);
  toggleLockBtn('btn-nav-guild', 'lock-guild', state.lvl >= 6);
}

function toggleLockBtn(btnId, lockId, unlocked) {
  const btn = document.getElementById(btnId);
  const lock = document.getElementById(lockId);
  if (btn) btn.classList.toggle('locked', !unlocked);
  if (lock) lock.style.display = unlocked ? 'none' : 'inline';
}

// ХОДЬБА ПО ГОРОДУ
const worldTrack = document.getElementById('world-track');
const street = document.getElementById('street');
const player = document.getElementById('player');
const playerSprite = document.getElementById('player-sprite');
const WORLD_W = 2200;
let pos = { x: 450, y: 120 }, target = { x: 450, y: 120 }, camX = 0;

street.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.npc')) return;
  const rect = street.getBoundingClientRect();
  target.x = Math.max(40, Math.min(WORLD_W - 40, e.clientX - rect.left));
  target.y = Math.max(38, Math.min(rect.height - 10, e.clientY - rect.top));
  if (afkActive) stopAfk('Персонаж двинулся — режим АФК сброшен!');
  const mark = document.createElement('div');
  mark.className = 'tap-marker';
  mark.style.left = target.x + 'px'; mark.style.top = target.y + 'px';
  street.appendChild(mark);
  setTimeout(() => mark.remove(), 450);
});

function gameLoop() {
  const dx = target.x - pos.x, dy = target.y - pos.y, dist = Math.hypot(dx, dy);
  if (dist > 3) {
    pos.x += (dx / dist) * 3.8; pos.y += (dy / dist) * 3.8;
    player.classList.add('walking');
    playerSprite.style.transform = dx < 0 ? 'scaleX(-1)' : 'scaleX(1)';
  } else player.classList.remove('walking');
  player.style.left = pos.x + 'px'; player.style.top = pos.y + 'px';
  const viewW = window.innerWidth;
  camX += (Math.max(0, Math.min(WORLD_W - viewW, pos.x - viewW / 2)) - camX) * 0.12;
  worldTrack.style.transform = `translate3d(${-camX}px, 0, 0)`;
  document.getElementById('ui-coords').textContent = `X: ${Math.round(pos.x)}`;
  requestAnimationFrame(gameLoop);
}
gameLoop();

// АФК И ТАЙМЕР
let afkActive = false, afkCycleSec = 0, afkCycleExpEligibleSec = 0;

function formatMinSec(sec) { return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; }
function formatHMS(sec) { return `${String(Math.floor(sec / 3600)).padStart(2, '0')}:${String(Math.floor((sec % 3600) / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; }
function getAfkCycleExp() { return Math.floor(40 + state.lvl * 15); }

function updateAfkUI() {
  const statusEl = document.getElementById('afk-status'), btn = document.getElementById('btn-nav-afk');
  statusEl.textContent = afkActive ? 'Активен 💤' : 'Выкл';
  statusEl.style.color = afkActive ? '#80f3ff' : '#aaa';
  btn.classList.toggle('afk-active', afkActive);
  btn.innerHTML = afkActive ? `<span class="ico">💤</span>${formatMinSec(afkCycleSec)}` : `<span class="ico">💤</span>АФК`;
  document.getElementById('afk-cycle').textContent = formatMinSec(afkCycleSec);
  document.getElementById('afk-time').textContent = formatHMS(state.afkSeconds);
  document.getElementById('afk-exp').textContent = state.afkExp;
  document.getElementById('afk-limit-msg').style.display = state.afkSeconds >= AFK_MAX_EXP_SEC ? 'block' : 'none';
}

function toggleAfk() {
  if (afkActive) stopAfk('АФК остановлен.');
  else {
    target.x = pos.x; target.y = pos.y; player.classList.remove('walking');
    afkActive = true; afkCycleSec = 0; afkCycleExpEligibleSec = 0; player.classList.add('is-afk');
    addChat('АФК', '💤 Режим АФК включён! Каждые 5 мин: опыт + энергия.');
    updateAfkUI();
  }
}

function stopAfk(reason) {
  if (!afkActive) return;
  const stayedSec = afkCycleSec, eligibleSec = afkCycleExpEligibleSec;
  afkActive = false; afkCycleSec = 0; afkCycleExpEligibleSec = 0; player.classList.remove('is-afk');
  if (stayedSec > 0 && eligibleSec > 0 && state.lvl < MAX_LEVEL) {
    const partialExp = Math.floor(getAfkCycleExp() * (eligibleSec / AFK_CYCLE_SEC));
    if (partialExp > 0) { state.afkExp += partialExp; gainExp(partialExp); addChat('АФК', `💤 ${reason} За ${formatMinSec(stayedSec)} получено ${partialExp} опыта (без энергии).`); }
    else addChat('АФК', `💤 ${reason} Слишком мало времени для опыта.`);
  } else addChat('АФК', `💤 ${reason}`);
  saveGame(); updateAfkUI();
}

setInterval(() => {
  const prevStam = state.stamina;
  processEnergyRegen(false);
  if (state.stamina !== prevStam) updateHUD(); else updateEnergyRegenText();
  if (state.auction.secondsLeft > 0) {
    state.auction.secondsLeft--;
    if (state.auction.secondsLeft === 0) finishAuctionRound();
    const timerEl = document.getElementById('tv-auc-timer');
    if (timerEl) timerEl.textContent = formatHMS(state.auction.secondsLeft);
  }
  if (!afkActive) return;
  afkCycleSec++;
  if (state.afkSeconds < AFK_MAX_EXP_SEC) afkCycleExpEligibleSec++;
  state.afkSeconds++;
  if (afkCycleSec >= AFK_CYCLE_SEC) {
    afkCycleSec = 0;
    const expGain = (afkCycleExpEligibleSec > 0 && state.lvl < MAX_LEVEL) ? Math.floor(getAfkCycleExp() * (afkCycleExpEligibleSec / AFK_CYCLE_SEC)) : 0;
    afkCycleExpEligibleSec = 0;
    state.stamina += AFK_CYCLE_ENERGY;
    if (typeof ensureCharState === 'function') ensureCharState();
    state.elementEnergy = (state.elementEnergy || 0) + 5;
    if (expGain > 0) { state.afkExp += expGain; gainExp(expGain); addChat('АФК', `💤 5 мин: +${expGain} опыта, +${AFK_CYCLE_ENERGY}⚡ и +5 стихий (всего ⚡: ${state.stamina}, ⚡стихий: ${state.elementEnergy}).`); }
    else { updateHUD(); addChat('АФК', `💤 5 мин: +${AFK_CYCLE_ENERGY}⚡ и +5 стихий (лимит 36ч на опыт исчерпан).`); }
  }
  if (afkCycleSec % 5 === 0) saveGame();
  updateAfkUI();
}, 1000);

function addChat(author, text) {
  const log = document.getElementById('chat-log');
  log.innerHTML += `<div><b style="color:#55ff88;">[${author}]</b> ${text}</div>`;
  log.scrollTop = log.scrollHeight;
}

function sendChat() {
  const inp = document.getElementById('chat-input');
  if (inp.value.trim()) { addChat(state.nickname, inp.value.trim()); inp.value = ''; }
}

// РЮКЗАК И СМЕНА НИКА
let selectedItemId = null;

function addItemToBag(template) {
  const existing = state.items.find(x => x.id === template.id);
  if (existing) existing.qty += (template.qty || 1);
  else state.items.push(Object.assign({}, template));
}

function renderInventory() {
  const grid = document.getElementById('inv-grid');
  grid.innerHTML = '';
  const owned = state.items.filter(x => x.qty > 0);
  for (let i = 0; i < 20; i++) {
    const item = owned[i];
    const slot = document.createElement('div');
    const isHero = item && item.type === 'hero_card';
    slot.className = 'inv-slot' + (isHero ? ' hero-item' : '') + (item && item.id === selectedItemId ? ' selected' : '');
    if (item) {
      slot.innerHTML = `<b>${isHero ? '🃏 ' + item.name.replace('Карта: ', '') : item.name.split(' ')[0]}</b><span class="qty">${item.qty}</span>`;
      slot.onclick = () => selectItem(item);
    }
    grid.appendChild(slot);
  }
}

function selectItem(item) {
  selectedItemId = item.id; renderInventory();
  document.getElementById('item-details').innerHTML = `<div><h4>${item.name}</h4><div>Класс: ${item.cls} | Кол-во: ${item.qty}</div> <div style="color:#ccc; margin-top:6px;"><b>Эффект:</b> ${item.skill}</div></div> <button class="btn-gold" style="margin-top:8px;" onclick="useItem('${item.id}')">${item.usable}</button>`;
}

function useItem(id) {
  const item = state.items.find(x => String(x.id) === String(id));
  if (!item || item.qty <= 0) return;
  if (item.type === 'hero_card') {
    const h = heroCatalog.find(x => x.key === item.heroKey);
    if (!h) return;
    item.qty--;
    if (!state.ownedHeroes.includes(h.key)) {
      state.ownedHeroes.push(h.key); state.heroStars[h.key] = 1; state.heroBonusLvls[h.key] = 0; state.br += h.baseBr;
      addChat('Призыв!', `🎉 Маг «${h.name} [${h.rank}]» призван (+${h.baseBr} БР) и перенесён в «Персонажи» и «Строй»!`);
    } else {
      state.heroStars[h.key] = (state.heroStars[h.key] || 1) + 1;
      const brPlus = Math.round(h.baseBr * 0.5); state.br += brPlus;
      addChat('Усиление!', `⭐ Дубликат! «${h.name}» усилен до ★${state.heroStars[h.key]} (+${brPlus} БР)!`);
    }
    updateHUD(); renderInventory();
    if (item.qty <= 0) document.getElementById('item-details').innerHTML = '<h4>Герой перенесён в Персонажи и Строй!</h4>';
    else selectItem(item);
    saveGame(); return;
  }
  if (item.id === 5) { document.getElementById('rename-input').value = state.nickname; openModal('modal-rename'); return; }
  item.qty--;
  if (item.id === 6) { state.stamina += 50; addChat('Рюкзак', `🔋 Карта энергии: +50⚡! Всего: ${state.stamina}`); }
  if (item.id === 2) { state.br += 60; addChat('Рюкзак', '💎 Камень магии: +60 БР!'); }
  if (item.id === 3) { gainExp(150); addChat('Рюкзак', '📜 Свиток опыта: +150 опыта!'); }
  updateHUD(); renderInventory();
  if (item.qty <= 0) document.getElementById('item-details').innerHTML = '<h4>Предмет закончился</h4>';
  else selectItem(item);
  saveGame();
}

function confirmRename() {
  const card = state.items.find(x => x.id === 5);
  if (!card || card.qty <= 0) return alert('Нет карты смены имени!');
  const newNick = document.getElementById('rename-input').value.trim();
  if (newNick.length < 2 || newNick.length > 14) return alert('Ник от 2 до 14 символов!');
  card.qty--;
  const oldNick = state.nickname; state.nickname = newNick;
  closeModal('modal-rename');
  addChat('Система', `🪪 Игрок ${oldNick} сменил никнейм на ${newNick}!`);
  updateHUD(); renderInventory();
  if (card.qty <= 0) document.getElementById('item-details').innerHTML = '<h4>Карта использована</h4>';
  else selectItem(card);
  saveGame();
}
