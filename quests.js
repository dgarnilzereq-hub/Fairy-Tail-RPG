// =========================================================================
// КАРТА МИРА + СЮЖЕТНЫЕ ЗАДАНИЯ + ГЛАВЫ
// =========================================================================

// ===== ЛОКАЦИИ КАРТЫ =====
const WORLD_LOCATIONS = [
  { id: 'magnolia', name: 'Магнолия', x: 45, y: 48, ico: '🏰', reqLvl: 1, desc: 'Родной город гильдии Хвост Феи' },
  { id: 'hargeon', name: 'Харгеон', x: 62, y: 35, ico: '⚓', reqLvl: 5, desc: 'Портовый город. Босс: Бора' },
  { id: 'galuna', name: 'Остров Галуна', x: 78, y: 65, ico: '🌙', reqLvl: 10, desc: 'Проклятый остров. Босс: Делиора' },
  { id: 'tower', name: 'Райская башня', x: 85, y: 45, ico: '🗼', reqLvl: 15, desc: 'Башня Джерара' },
  { id: 'karen', name: 'Гробница Карен', x: 38, y: 62, ico: '⚰️', reqLvl: 20, desc: 'Древняя гробница. Босс: Ангел' },
  { id: 'onyx', name: 'Онибас', x: 28, y: 35, ico: '🎭', reqLvl: 25, desc: 'Город магов-трансформеров' },
  { id: 'phantom', name: 'Фантом Лорд', x: 72, y: 42, ico: '👻', reqLvl: 30, desc: 'Враждебная гильдия. Босс: Жозе' },
  { id: 'cat', name: 'Кошкин дом', x: 65, y: 22, ico: '🐱', reqLvl: 40, desc: 'Дом экзидов' },
  { id: 'forest', name: 'Восточный лес', x: 55, y: 58, ico: '🌲', reqLvl: 50, desc: 'Логово Акнологии' },
  { id: 'edolas', name: 'Эдолас', x: 20, y: 70, ico: '🌀', reqLvl: 60, desc: 'Параллельный мир' },
  { id: 'extalia', name: 'Эксталия', x: 12, y: 55, ico: '🪽', reqLvl: 70, desc: 'Остров летающих котов' },
  { id: 'tenrou', name: 'Остров Тенрю', x: 8, y: 38, ico: '🌊', reqLvl: 80, desc: 'Священный остров' },
  { id: 'station', name: 'Вокзал', x: 48, y: 58, ico: '🚂', reqLvl: 90, desc: 'Финальная битва. Анкселам' }
];

// ===== СЮЖЕТНЫЕ ЗАДАНИЯ =====
// type: 'boss' (бой с боссом) | 'chapter' (глава с несколькими боями) | 'talk' (диалог)
const QUEST_DB = [
  {
    id: 'q1', npc: 'Макаров', npcKey: 'makarov', reqLvl: 1,
    title: 'Первые шаги', story: 'Добро пожаловать в Хвост Феи! Чтобы стать настоящим магом, нужно победить разбойников за городом.',
    type: 'boss', target: '1. Разбойник',
    rewards: { exp: 100, silver: 200, elementEnergy: 20, mats: { storm: 1 } },
    nextQuest: 'q2'
  },
  {
    id: 'q2', npc: 'Макаров', npcKey: 'makarov', reqLvl: 3,
    title: 'Угроза Хареона', story: 'В портовом городе Харгеон появился тёмный маг Бора. Разберись с ним!',
    type: 'boss', target: '2. Вулкан',
    rewards: { exp: 300, silver: 500, elementEnergy: 40, mats: { storm: 2, tear: 1 } },
    nextQuest: 'q3'
  },
  {
    id: 'q3', npc: 'Люси', npcKey: 'lucy', reqLvl: 8,
    title: 'Тень Фантома', story: 'Гажил из гильдии Фантом Лорд похитил Люси! Освободи её и победи Гажила.',
    type: 'boss', target: '3. Гажил',
    rewards: { exp: 800, silver: 1200, elementEnergy: 80, mats: { tear: 3, heart: 1 } },
    nextQuest: 'q4'
  },
  {
    id: 'q4', npc: 'Эльза', npcKey: 'erza', reqLvl: 15,
    title: 'Райская башня', story: 'Джерар построил башню, чтобы воскресить Зерефа. Останови его!',
    type: 'boss', target: '4. Джерар',
    rewards: { exp: 2000, silver: 3000, elementEnergy: 150, mats: { heart: 2, core: 1 } },
    nextQuest: 'q5'
  },
  {
    id: 'q5', npc: 'Мира', npcKey: 'mirajane', reqLvl: 25,
    title: 'Сердце Гримуара', story: 'Хэйдс, второй мастер, сошёл с ума. Пройди в гробницу и останови его.',
    type: 'boss', target: '5. Хэйдс',
    rewards: { exp: 5000, silver: 8000, elementEnergy: 300, mats: { core: 3 } },
    nextQuest: 'q6'
  },
  {
    id: 'q6', npc: 'Лаксус', npcKey: 'laxus', reqLvl: 50,
    title: 'Король Драконов', story: 'Акнология пробудился. Только сильнейшие маги могут ему противостоять.',
    type: 'boss', target: '6. Акнология',
    rewards: { exp: 20000, silver: 25000, elementEnergy: 800, mats: { core: 5 } },
    nextQuest: 'q7'
  },
  {
    id: 'q7', npc: 'Мавис', npcKey: 'mavis', reqLvl: 90,
    title: 'Бог Анкселам', story: 'Финальная битва за судьбу Фиора. Анкселам ждёт тебя на Вокзале.',
    type: 'boss', target: '7. Анкселам',
    rewards: { exp: 100000, silver: 100000, elementEnergy: 5000, mats: { core: 10 }, title: 'Бессмертный Владыка Фиора' },
    nextQuest: null
  }
];

// ===== СОСТОЯНИЕ КВЕСТОВ =====
function initQuests() {
  if (!state.quests) state.quests = [];
  if (!state.completedQuests) state.completedQuests = [];
  if (!state.activeQuest) state.activeQuest = null;
  if (!state.currentLocation) state.currentLocation = 'magnolia';
  if (!state.settings) state.settings = { showPlayers: true, musicOn: false };
}

// Проверка и добавление новых заданий при достижении уровня
function checkNewQuests() {
  initQuests();
  let added = [];
  QUEST_DB.forEach(q => {
    const alreadyHas = state.quests.find(x => x.id === q.id);
    const alreadyDone = state.completedQuests.includes(q.id);
    if (!alreadyHas && !alreadyDone && state.lvl >= q.reqLvl) {
      state.quests.push({ ...q, status: 'available' });
      added.push(q.title);
    }
  });
  if (added.length > 0) {
    addChat('Задания', `📜 Новые задания: ${added.join(', ')}`);
  }
}

// Открыть карту мира
function openWorldMap() {
  initQuests();
  const box = document.getElementById('map-content');
  if (!box) return;
  box.innerHTML = WORLD_LOCATIONS.map(loc => {
    const locked = state.lvl < loc.reqLvl;
    const current = state.currentLocation === loc.id;
    return `<div class="map-location ${locked ? 'locked' : ''} ${current ? 'current' : ''}" 
      style="left:${loc.x}%; top:${loc.y}%;" 
      onclick="${locked ? '' : `travelTo('${loc.id}')`}">
      <div class="map-ico">${loc.ico}</div>
      <div class="map-name">${loc.name}</div>
      ${locked ? `<div class="map-lock">🔒 Ур.${loc.reqLvl}</div>` : ''}
      ${current ? '<div class="map-here">📍 Вы здесь</div>' : ''}
    </div>`;
  }).join('');
  
  // Кнопки настроек
  document.getElementById('map-settings').innerHTML = `
    <label class="map-setting"><input type="checkbox" ${state.settings.showPlayers ? 'checked' : ''} onchange="toggleSetting('showPlayers', this.checked)"> 👥 Игроки</label>
    <label class="map-setting"><input type="checkbox" ${state.settings.musicOn ? 'checked' : ''} onchange="toggleSetting('musicOn', this.checked)"> 🎵 Музыка</label>
  `;
  
  openModal('modal-map');
}

function toggleSetting(key, val) {
  state.settings[key] = val;
  saveGame();
}

function travelTo(locId) {
  const loc = WORLD_LOCATIONS.find(x => x.id === locId);
  if (!loc) return;
  state.currentLocation = locId;
  saveGame();
  addChat('Карта', `🗺️ Вы прибыли в «${loc.name}»`);
  openWorldMap(); // обновить
  // Показать задания этой локации
  showLocationQuests(locId);
}

function showLocationQuests(locId) {
  const loc = WORLD_LOCATIONS.find(x => x.id === locId);
  const questsHere = state.quests.filter(q => {
    const npcLoc = getNpcLocation(q.npcKey);
    return npcLoc === locId;
  });
  if (questsHere.length === 0) {
    addChat('Задания', `В «${loc.name}» нет доступных заданий.`);
    return;
  }
  // Открыть список заданий
  openQuestList();
}

function getNpcLocation(npcKey) {
  // Привязка NPC к локациям
  const map = { makarov: 'magnolia', lucy: 'magnolia', mirajane: 'magnolia', erza: 'tower', laxus: 'forest', mavis: 'station' };
  return map[npcKey] || 'magnolia';
}

// Список всех заданий
function openQuestList() {
  initQuests();
  const box = document.getElementById('quest-list-content');
  if (!box) return;
  
  const available = state.quests.filter(q => q.status === 'available');
  const ready = state.quests.filter(q => q.status === 'ready');
  const done = state.completedQuests;
  
  let html = '<div class="quest-section"><h4>📋 Активные задания</h4>';
  if (available.length === 0) html += '<div class="quest-empty">Нет активных заданий. Достигните нужного уровня!</div>';
  available.forEach(q => {
    html += `<div class="quest-card" onclick="startQuest('${q.id}')">
      <div class="quest-title">${q.title}</div>
      <div class="quest-npc">От: ${q.npc}</div>
      <div class="quest-story">${q.story}</div>
      <div class="quest-reward">Награда: ${q.rewards.exp} EXP, ${q.rewards.silver} ⚪, ${q.rewards.elementEnergy} ⚡</div>
      <button class="btn-gold" style="margin-top:4px;">Выполнить →</button>
    </div>`;
  });
  html += '</div>';
  
  if (ready.length > 0) {
    html += '<div class="quest-section"><h4>✅ Готовы к сдаче</h4>';
    ready.forEach(q => {
      html += `<div class="quest-card quest-ready" onclick="completeQuest('${q.id}')">
        <div class="quest-title">${q.title}</div>
        <div class="quest-npc">Сдать: ${q.npc}</div>
        <button class="btn-gold" style="margin-top:4px;">Сдать задание →</button>
      </div>`;
    });
    html += '</div>';
  }
  
  if (done.length > 0) {
    html += `<div class="quest-section"><h4>🏆 Выполнено (${done.length})</h4></div>`;
  }
  
  box.innerHTML = html;
  openModal('modal-quests');
}

// Начать выполнение задания (переход к бою/главе)
function startQuest(questId) {
  const q = state.quests.find(x => x.id === questId);
  if (!q) return;
  q.status = 'active';
  state.activeQuest = questId;
  saveGame();
  
  if (q.type === 'boss') {
    // Найти этап боя по названию
    const stageIdx = battleStages.findIndex(s => s.name === q.target);
    if (stageIdx >= 0) {
      state.bossStage = stageIdx;
      saveGame();
      openChapter(questId);
    } else {
      alert('Босс ещё не добавлен в игру!');
    }
  }
}

// Открыть главу (бой с сюжетом)
function openChapter(questId) {
  const q = state.quests.find(x => x.id === questId);
  if (!q) return;
  
  document.getElementById('chapter-quest-title').textContent = q.title;
  document.getElementById('chapter-story').textContent = q.story;
  document.getElementById('chapter-target').textContent = `Цель: победить «${q.target}»`;
  document.getElementById('chapter-rewards').innerHTML = `
    Награда: <b style="color:#5aff89;">${q.rewards.exp} EXP</b>, 
    <b style="color:#facc15;">${q.rewards.silver} ⚪</b>, 
    <b style="color:#80f3ff;">${q.rewards.elementEnergy} ⚡</b>
    ${q.rewards.mats ? ', материалы: ' + Object.entries(q.rewards.mats).map(([k,v]) => `${v}× ${PROMO_MATS[k]?.name || k}`).join(', ') : ''}
  `;
  
  // Показать врагов
  const stage = battleStages[state.bossStage];
  document.getElementById('chapter-enemies').innerHTML = stage.enemies.map(e => 
    `<div class="chapter-enemy"><span style="font-size:24px;">${e.ico}</span><div>${e.name}</div></div>`
  ).join('');
  
  openModal('modal-chapter');
}

// Начать бой из главы
function startChapterBattle() {
  closeModal('modal-chapter');
  openBattle();
}

// Завершить задание после победы (вызывается из finishBattle)
function onQuestBossDefeated() {
  if (!state.activeQuest) return;
  const q = state.quests.find(x => x.id === state.activeQuest);
  if (!q) return;

  // Проверяем, что победили именно целевого босса задания
  const stage = battleStages[state.bossStage];
  if (stage && q.target && stage.name !== q.target) return;

  q.status = 'ready';
  state.activeQuest = null;
  saveGame();
  addChat('Задание', `✅ «${q.title}» выполнено! Откройте «Задания» и сдайте у ${q.npc}.`);
  // Показать бейдж
  const badge = document.getElementById('quest-badge');
  if (badge) badge.style.display = 'inline';
}

// Сдать задание
function completeQuest(questId) {
  const q = state.quests.find(x => x.id === questId);
  if (!q || q.status !== 'ready') return;
  
  // Выдать награды
  gainExp(q.rewards.exp);
  state.silver += q.rewards.silver;
  state.elementEnergy = (state.elementEnergy || 0) + q.rewards.elementEnergy;
  if (q.rewards.mats) {
    state.mats = state.mats || {};
    Object.entries(q.rewards.mats).forEach(([k, v]) => { state.mats[k] = (state.mats[k] || 0) + v; });
  }
  if (q.rewards.title) {
    addChat('Титул', `🏆 Получен титул: ${q.rewards.title}!`);
  }
  
  // Переместить в выполненные
  state.quests = state.quests.filter(x => x.id !== questId);
  state.completedQuests.push(questId);
  
  // Добавить следующее задание если есть
  if (q.nextQuest) {
    const next = QUEST_DB.find(x => x.id === q.nextQuest);
    if (next && state.lvl >= next.reqLvl) {
      state.quests.push({ ...next, status: 'available' });
      addChat('Задание', `📜 Новое задание: «${next.title}» от ${next.npc}!`);
    }
  }
  
  addChat('Задание', `🎉 Задание «${q.title}» сдано! Получено: ${q.rewards.exp} EXP, ${q.rewards.silver} ⚪, ${q.rewards.elementEnergy} ⚡`);
  updateHUD();
  saveGame();
  openQuestList();
}

// ===== БЛИЦ (5 боёв подряд) =====
let blitzMode = { active: false, count: 0, maxCount: 5, questId: null };

function startBlitz(questId) {
  blitzMode = { active: true, count: 0, maxCount: 5, questId: questId };
  closeModal('modal-chapter');
  runBlitzBattle();
}

function runBlitzBattle() {
  if (blitzMode.count >= blitzMode.maxCount) {
    finishBlitz();
    return;
  }
  if (state.stamina < 5) {
    addChat('Блиц', '⚡ Не хватает энергии! Блиц остановлен.');
    finishBlitz();
    return;
  }
  blitzMode.count++;
  openBattle();
  // После боя автоматически запустится следующий через finishBattle
}

function onBlitzBattleWon() {
  if (!blitzMode.active) return;
  if (blitzMode.count < blitzMode.maxCount) {
    addChat('Блиц', `⚡ Бой ${blitzMode.count}/${blitzMode.maxCount} пройден. Следующий...`);
    setTimeout(() => {
      closeModal('modal-battle');
      runBlitzBattle();
    }, 900);
  } else {
    finishBlitz();
  }
}

function finishBlitz() {
  const done = blitzMode.count;
  blitzMode.active = false;
  closeModal('modal-battle');
  addChat('Блиц', `⚡ Блиц завершён! Пройдено боёв: ${done}`);
  blitzMode = { active: false, count: 0, maxCount: 5, questId: null };
}

function blitzSpendAllEnergy() {
  const battlesPossible = Math.floor(state.stamina / 5);
  if (battlesPossible <= 0) return alert('Нет энергии!');
  blitzMode.maxCount = battlesPossible;
  addChat('Блиц', `⚡ Потрачена вся энергия! Будет ${battlesPossible} боёв.`);
  runBlitzBattle();
}

function blitzAutoSell() {
  // Автопродажа "добычи" — конвертируем часть серебра в золото (упрощённо)
  const sellAmount = Math.floor(state.silver * 0.1);
  if (sellAmount < 100) return alert('Нечего продавать (нужно минимум 1000 ⚪)!');
  state.silver -= sellAmount;
  const goldGain = Math.floor(sellAmount / 1000);
  state.gold += goldGain;
  addChat('Блиц', `💰 Продано ${sellAmount} ⚪ → +${goldGain} 🪙`);
  updateHUD();
  saveGame();
}

// Инициализация при загрузке
initQuests();
