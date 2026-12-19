// =========================================================================
// РАНГ МАГА / ПОВЫШЕНИЕ / ПОТЕНЦИАЛ / МАГИЯ / ТРЕНИРОВКИ
// =========================================================================
const TRAIN_CAP = 452;
const RANK_LADDER = [
{ rank: 'E', rep: 0, wins: 0, orders: 0, atk: 0, hp: 0, squad: 2, dailySilver: 5000, dailyCrystals: 3 },
{ rank: 'D', rep: 500, wins: 5, orders: 2, atk: 100, hp: 200, squad: 3, dailySilver: 10000, dailyCrystals: 5 },
{ rank: 'C', rep: 1500, wins: 15, orders: 5, atk: 300, hp: 600, squad: 3, dailySilver: 15000, dailyCrystals: 8 },
{ rank: 'B', rep: 3000, wins: 30, orders: 10, atk: 800, hp: 1500, squad: 4, dailySilver: 20000, dailyCrystals: 12 },
{ rank: 'A', rep: 6000, wins: 60, orders: 20, atk: 1500, hp: 3000, squad: 5, dailySilver: 30000, dailyCrystals: 20 },
{ rank: 'S', rep: 12000, wins: 120, orders: 40, atk: 3000, hp: 6000, squad: 6, dailySilver: 45000, dailyCrystals: 30 },
{ rank: 'SS', rep: 25000, wins: 200, orders: 70, atk: 6000, hp: 12000, squad: 6, dailySilver: 60000, dailyCrystals: 45 },
{ rank: 'SSS', rep: 50000, wins: 350, orders: 120, atk: 12000, hp: 25000, squad: 6, dailySilver: 80000, dailyCrystals: 60 }
];
const SPELL_CATALOG = [
{ id: 'fireball', name: 'Огненный шар', ico: '🔥', type: 'magic', round: 1, base: 120, desc: 'Пламя бьёт первого врага.' },
{ id: 'icelance', name: 'Ледяное копьё', ico: '🧊', type: 'magic', round: 1, base: 130, desc: 'Морозный снаряд 1-го раунда.' },
{ id: 'windblade', name: 'Клинки ветра', ico: '🌪️', type: 'magic', round: 1, base: 125, desc: 'Режущие вихри.' },
{ id: 'bolt', name: 'Грозовой разряд', ico: '⚡', type: 'magic', round: 2, base: 260, desc: 'Молния 2-го раунда.' },
{ id: 'rockfist', name: 'Кулак земли', ico: '🪨', type: 'magic', round: 2, base: 250, desc: 'Каменный удар.' },
{ id: 'whip', name: 'Водный хлыст', ico: '💧', type: 'magic', round: 2, base: 240, desc: 'Бьёт всех врагов.' },
{ id: 'cannon', name: 'Пушка пламени', ico: '🌋', type: 'magic', round: 3, base: 520, desc: 'Тяжёлый удар 3-го раунда.' },
{ id: 'icestorm', name: 'Ледяная буря', ico: '❄️', type: 'magic', round: 3, base: 540, desc: 'Заморозка всей линии.' },
{ id: 'holylight', name: 'Святой свет', ico: '✨', type: 'magic', round: 3, base: 500, desc: 'Столп света.' },
{ id: 'ultroar', name: 'Рёв дракона', ico: '🐉', type: 'ult', round: 0, base: 1200, desc: 'Ульта: урон всем врагам.' },
{ id: 'ultdevil', name: 'Аура дьявола', ico: '😈', type: 'ult', round: 0, base: 1300, desc: 'Ульта: тёмное пламя.' },
{ id: 'ultsky', name: 'Небесное тело', ico: '🌠', type: 'ult', round: 0, base: 1400, desc: 'Ульта: метеоры.' },
{ id: 'ultlaw', name: 'Закон феи', ico: '🧚', type: 'ult', round: 0, base: 1500, desc: 'Ульта: магия первого мастера.' }
];
const PROMO_MATS = {
storm: { name: 'Кристалл бури', ico: '🌀', cost: 5000 },
tear: { name: 'Слеза дракона', ico: '💧', cost: 8000 },
heart: { name: 'Сердце титана', ico: '❤️‍🔥', cost: 12000 },
core: { name: 'Ядро хаоса', ico: '🌑', cost: 20000 }
};

function ensureCharState() {
state.elementEnergy = state.elementEnergy || 0;
state.reputation = state.reputation || 0;
state.rankIdx = state.rankIdx || 0;
state.rankOrders = state.rankOrders || 0;
state.rankDailyDate = state.rankDailyDate || '';
state.crystals = state.crystals || 0;
state.fruits = state.fruits || 0;
state.mats = state.mats || { storm: 0, tear: 0, heart: 0, core: 0 };
state.heroTrain = state.heroTrain || {};
state.heroSkills = state.heroSkills || {};
state.heroPot = state.heroPot || {};
state.heroPromoted = state.heroPromoted || {};
state.charSel = state.charSel || 'zeref';
state.magicSel = state.magicSel || 'zeref';
state.rankSel = state.rankSel || 'zeref';
state.potSel = state.potSel || 'zeref';
state.trainMode = state.trainMode || 'normal';
state.magicCatTab = state.magicCatTab || 'magic';
if (!state.ownedHeroes.includes(state.charSel)) state.charSel = state.ownedHeroes[0] || 'zeref';
if (!state.ownedHeroes.includes(state.magicSel)) state.magicSel = state.ownedHeroes[0] || 'zeref';
if (!state.ownedHeroes.includes(state.potSel)) state.potSel = state.ownedHeroes[0] || 'zeref';
}
function getHeroByKey(k) { return heroCatalog.find(x => x.key === k); }
function heroDisplayName(k) { const h = getHeroByKey(k); return k === 'zeref' ? state.nickname : (h ? h.name : k); }
function heroMult(k) {
const stars = state.heroStars[k] || 1, b = state.heroBonusLvls[k] || 0;
let m = 1 + (stars - 1) * 0.25 + b * 0.1;
if (state.heroPromoted[k]) m *= 1.5;
const pot = (state.heroPot[k] || {}).pct || 0;
m *= (1 + pot / 100);
return m;
}
function heroStats(k) {
const h = getHeroByKey(k); if (!h) return null;
const m = heroMult(k);
const tr = state.heroTrain[k] || {};
const mag = tr.mag || 0, spr = tr.spr || 0, agi = tr.agi || 0;
return {
atk: Math.floor(h.matk * m) + mag * 6,
def: Math.floor(h.spirit * m / 2) + spr * 6,
spd: Math.floor(h.agi * m) + agi * 4,
acc: 100 + Math.floor(h.agi / 3) + agi * 2,
eva: 50 + Math.floor(h.agi / 4) + agi * 2,
mag, spr, agi
};
}
function partnerListHtml(selKey, filterFn, onclickFn) {
return state.ownedHeroes.map(k => {
const h = getHeroByKey(k); if (!h) return '';
if (filterFn && !filterFn(k, h)) return '';
const inSquad = state.squad.includes(k);
return `<div class="pt-card ${state[selKey] === k ? 'pt-active' : ''}" onclick="${onclickFn}('${k}')">
<div class="pt-thumb">${h.img ? `<img src="${h.img}">` : h.ico}<span class="rank-badge rank-${h.rank}" style="position:absolute; top:1px; right:3px; font-size:10px;">${h.rank}</span></div>
<div class="pt-name">${heroDisplayName(k)}</div>
${inSquad ? '<span class="pt-battle">В бою</span>' : ''}
</div>`;
}).join('');
}

// ===== ВКЛАДКА 1: ПЕРСОНАЖ (тренировка характеристик) =====
function selectCharHero(k) { state.charSel = k; saveGame(); renderChar(); }
function setTrainMode(mode) { state.trainMode = mode; renderChar(); }
function enhanceSelected() {
const k = state.charSel, b = state.heroBonusLvls[k] || 0;
upgradeOwnedHero(k, 100 + b * 75);
}
function startTraining() {
ensureCharState();
const k = state.charSel;
const tr = state.heroTrain[k] = state.heroTrain[k] || { mag: 0, spr: 0, agi: 0 };
const special = state.trainMode === 'special';
if (special) { if (state.crystals < 15) return alert('Нужно 15 💠 кристаллов стихий!'); state.crystals -= 15; }
else { if (state.silver < 20000) return alert('Нужно 20 000 ⚪ серебра!'); state.silver -= 20000; }
const pick = ['mag', 'spr', 'agi'][Math.floor(Math.random() * 3)];
const names = { mag: 'Сила магии', spr: 'Дух', agi: 'Ловкость' };
const gain = special ? 20 + Math.floor(Math.random() * 21) : 5 + Math.floor(Math.random() * 11);
const before = tr[pick];
tr[pick] = Math.min(TRAIN_CAP, tr[pick] + gain);
const real = tr[pick] - before;
state.br += real * 2;
addChat('Тренировка', `🏋️ ${heroDisplayName(k)}: ${names[pick]} +${real} (+${real * 2} БР)!`);
updateHUD(); saveGame(); renderChar();
}
function renderCharTabCharacter(box) {
const k = state.charSel, h = getHeroByKey(k);
if (!h) { box.innerHTML = '<div style="color:#aaa;padding:20px;">Нет персонажей.</div>'; return; }
const s = heroStats(k);
const stars = state.heroStars[k] || 1, bLvl = state.heroBonusLvls[k] || 0;
const upCost = 100 + bLvl * 75;
const promoted = !!state.heroPromoted[k];
const trainBar = (label, val) => `<div class="train-row"><div style="display:flex;justify-content:space-between;"><span>${label}</span><b style="color:#facc15;">${val}/${TRAIN_CAP}</b></div><div class="train-bar"><div class="train-fill" style="width:${Math.min(100, val / TRAIN_CAP * 100)}%;"></div></div></div>`;
box.innerHTML = `<div class="char-layout">
<div class="char-left"><div class="cl-title">Напарники</div><div class="pt-grid">${partnerListHtml('charSel', null, 'selectCharHero')}</div></div>
<div class="char-center">
<div class="cc-art">${h.img ? `<img src="${h.img}">` : h.ico}</div>
<div class="cc-name">${heroDisplayName(k)}</div>
<div class="cc-rank">Ур. ${state.lvl} | <span class="rank-badge rank-${h.rank}">${h.rank}</span> | ★${stars}${promoted ? ' | ⬆️ Повышен' : ''}</div>
<button class="btn-gold" style="width:100%;" onclick="enhanceSelected()">Усилить (${upCost} ⚪)</button>
<div class="cc-desc">${h.cls}<br>Навыки: ${h.skills.join(' ')}</div>
</div>
<div class="char-right">
<div class="cl-title">Хар-ки</div>
<div class="cr-stats">
<div class="stat-row"><span>Атака</span><b>${s.atk}</b></div>
<div class="stat-row"><span>Защита</span><b>${s.def}</b></div>
<div class="stat-row"><span>Скорость</span><b>${s.spd}</b></div>
<div class="stat-row"><span>Точность</span><b>${s.acc}</b></div>
<div class="stat-row"><span>Уклонение</span><b>${s.eva}</b></div>
</div>
<div class="cl-title">Тренировка</div>
<div class="train-block">
${trainBar('💪 Сила магии', s.mag)}
${trainBar('✨ Дух', s.spr)}
${trainBar('🏃 Ловкость', s.agi)}
<div class="mode-row">
<label><input type="radio" name="trainmode" ${state.trainMode === 'normal' ? 'checked' : ''} onchange="setTrainMode('normal')"> Обычная (сер.)</label>
<label><input type="radio" name="trainmode" ${state.trainMode === 'special' ? 'checked' : ''} onchange="setTrainMode('special')"> Особая (💠)</label>
</div>
<div style="font-size:9px;color:#aaa;margin-bottom:4px;">Обычная: 20 000 ⚪ (+5-15 к одной хар-ке).<br>Особая: 15 💠 (+20-40).</div>
<button class="btn-gold" style="width:100%;" onclick="startTraining()">Начать</button>
</div>
</div>
</div>`;
}

// ===== ВКЛАДКА 2: МАГИЯ =====
function selectMagicHero(k) { state.magicSel = k; saveGame(); renderMagic(); }
function ensureHeroSkills(k) {
if (!state.heroSkills[k]) state.heroSkills[k] = { learned: [], r1: null, r2: null, r3: null, ult: null };
const sk = state.heroSkills[k];
if (!sk.learned) sk.learned = [];
return sk;
}
function spellById(id) { return SPELL_CATALOG.find(x => x.id === id); }
function slotKeyForSpell(sp) { return sp.type === 'ult' ? 'ult' : 'r' + sp.round; }
function switchMagicCat(tab) { state.magicCatTab = tab; renderMagic(); }
function learnSpell(id) {
ensureCharState();
const k = state.magicSel, sk = ensureHeroSkills(k), sp = spellById(id);
if (!sp) return;
if (sk.learned.includes(id)) return;
const cost = sp.type === 'ult' ? 100 : 50;
if (state.elementEnergy < cost) return alert(`Для изучения нужно ${cost} ⚡ энергии стихий!`);
state.elementEnergy -= cost;
sk.learned.push(id);
sk[slotKeyForSpell(sp)] = { id: id, lv: 1 };
addChat('Магия', `📘 ${heroDisplayName(k)} изучил «${sp.name}» и поместил в слот!`);
saveGame(); renderMagic();
}
function upgradeSkillSlot(slotKey) {
ensureCharState();
const k = state.magicSel, sk = ensureHeroSkills(k);
const eq = sk[slotKey]; if (!eq) return alert('Слот пуст — изучите заклинание справа!');
const sp = spellById(eq.id); if (!sp) return;
const cost = eq.lv * (sp.type === 'ult' ? 25 : 10);
if (state.elementEnergy < cost) return alert(`Нужно ${cost} ⚡ энергии стихий!`);
state.elementEnergy -= cost; eq.lv++;
state.br += 8;
addChat('Магия', `⬆️ «${sp.name}» Ур.${eq.lv} (+8 БР)!`);
updateHUD(); saveGame(); renderMagic();
}
function slotDmg(sp, lv) { return sp.type === 'ult' ? sp.base + lv * 150 : sp.base + lv * 40; }
function renderCharTabMagic(box) {
const k = state.magicSel, sk = ensureHeroSkills(k);
const slots = [
{ key: 'r1', label: '1-й раунд' }, { key: 'r2', label: '2-й раунд' },
{ key: 'r3', label: '3-й раунд' }, { key: 'ult', label: 'Ульта', ult: true }
];
const slotsHtml = slots.map(sl => {
const eq = sk[sl.key];
const sp = eq ? spellById(eq.id) : null;
const cost = sp ? eq.lv * (sp.type === 'ult' ? 25 : 10) : 0;
return `<div class="sk-slot ${sl.ult ? 'ult-slot' : ''}">
<div class="sk-ico">${sp ? sp.ico : '➕'}</div>
<div class="sk-info">
<div class="sk-round">${sl.label}</div>
<div class="sk-name">${sp ? sp.name : 'Пусто'}</div>
${sp ? `<div class="sk-dmg">Lv: ${eq.lv} | Урон +${slotDmg(sp, eq.lv)}</div>` : '<div class="sk-dmg" style="color:#888;">Изучите магию справа</div>'}
</div>
${sp ? `<button class="btn-silver" style="font-size:9px;" onclick="upgradeSkillSlot('${sl.key}')">Усилить (${cost} ⚡)</button>` : ''}
</div>`;
}).join('');
const catSpells = SPELL_CATALOG.filter(sp => sp.type === (state.magicCatTab === 'ult' ? 'ult' : 'magic'));
const catHtml = catSpells.map(sp => {
const learned = sk.learned.includes(sp.id);
const equipped = Object.values(sk).some(v => v && v.id === sp.id);
const cost = sp.type === 'ult' ? 100 : 50;
return `<div class="sp-card ${learned ? 'sp-learned' : ''} ${equipped ? 'sp-equipped' : ''}" onclick="${learned ? '' : `learnSpell('${sp.id}')`}">
<div class="sp-ico">${sp.ico}</div><b>${sp.name}</b>
<div style="color:#8ef542;">Урон +${sp.base}</div>
<div style="color:#aaa;font-size:8px;">${sp.desc}</div>
<div style="color:#80f3ff;">${learned ? (equipped ? 'В слоте ✓' : 'Изучено') : `Изучить: ${cost} ⚡`}</div>
</div>`;
}).join('');
box.innerHTML = `<div class="char-layout">
<div class="char-left">
<div class="cl-title">Напарники</div>
<div class="pt-grid">${partnerListHtml('magicSel', null, 'selectMagicHero')}</div>
<div style="margin-top:8px;text-align:center;font-size:11px;color:#80f3ff;font-weight:bold;">⚡ Энергия стихий: ${state.elementEnergy}</div>
</div>
<div class="char-center"><div class="cl-title">${heroDisplayName(k)} — слоты магии</div><div class="skill-grid">${slotsHtml}</div></div>
<div class="char-right">
<div class="tab-bar" style="margin-bottom:6px;">
<button class="tab-btn ${state.magicCatTab === 'magic' ? 'active' : ''}" onclick="switchMagicCat('magic')">Магия</button>
<button class="tab-btn ${state.magicCatTab === 'ult' ? 'active' : ''}" onclick="switchMagicCat('ult')">Ульта</button>
</div>
<div class="spell-grid">${catHtml}</div>
</div>
</div>`;
}

// ===== ВКЛАДКА 3: РАНГ МАГА (только главный герой) =====
function doRankOrder() {
ensureCharState();
if (state.silver < 100) return alert('Нужно 100 ⚪ на снаряжение для заказа!');
state.silver -= 100; state.rankOrders++; state.reputation += 10;
addChat('Ранг', `📜 Заказ выполнен! +10 репутации.`);
updateHUD(); saveGame(); renderRank();
}
function claimRankDaily() {
ensureCharState();
const today = new Date().toDateString();
if (state.rankDailyDate === today) return alert('Награда уже забрана сегодня!');
const cur = RANK_LADDER[state.rankIdx];
state.rankDailyDate = today;
state.silver += cur.dailySilver; state.crystals += cur.dailyCrystals;
addChat('Ранг', `🎁 Награда ранга ${cur.rank}: +${cur.dailySilver} ⚪ и +${cur.dailyCrystals} 💠!`);
updateHUD(); saveGame(); renderRank();
}
function promoteMageRank() {
ensureCharState();
const next = RANK_LADDER[state.rankIdx + 1];
if (!next) return alert('Вы достигли максимального ранга SSS!');
if (state.reputation < next.rep || state.questWins < next.wins || state.rankOrders < next.orders) return alert('Условия повышения ещё не выполнены!');
state.rankIdx++;
state.br += 500;
addChat('Ранг', `🏅 Новый ранг мага: ${next.rank}! (+500 БР)`);
updateHUD(); saveGame(); renderRank();
}
function condRow(label, have, need) {
const ok = have >= need;
return `<div class="cond-row"><span>${label}</span><span class="${ok ? 'cond-ok' : 'cond-bad'}">${have} / ${need} ${ok ? '✓' : ''}</span></div>`;
}
function renderCharTabRank(box) {
ensureCharState();
const cur = RANK_LADDER[state.rankIdx], next = RANK_LADDER[state.rankIdx + 1];
const canUp = next && state.reputation >= next.rep && state.questWins >= next.wins && state.rankOrders >= next.orders;
const today = new Date().toDateString();
const col = (r, isNext) => `<div class="rank-col ${isNext ? 'next-col' : ''}">
<div style="text-align:center;color:#ffd700;font-weight:bold;">${isNext ? 'Далее' : 'Сейчас'}</div>
<div class="rank-letter rank-${r.rank}">${r.rank}</div>
<div style="font-size:10px;color:#ffd700;text-align:center;margin-bottom:4px;">Условия</div>
${condRow('Репутация', state.reputation, r.rep)}
${condRow('Задания ранга (победы)', state.questWins, r.wins)}
${condRow('Заказы', state.rankOrders, r.orders)}
<div style="font-size:10px;color:#ffd700;margin-top:5px;">Награды</div>
<div class="cond-row"><span>Атака</span><b style="color:#ff7733;">+${r.atk}</b></div>
<div class="cond-row"><span>Здоровье</span><b style="color:#ff7733;">+${r.hp}</b></div>
<div class="cond-row"><span>Размер строя</span><b>${r.squad}</b></div>
<div class="cond-row"><span>Награда в день</span><b style="color:#8ef542;">${r.dailySilver} ⚪ + ${r.dailyCrystals} 💠</b></div>
</div>`;
box.innerHTML = `<div style="font-size:10px;color:#ccc;margin-bottom:6px;">Репутацию дают победы на арене (бои) и заказы. Ранг повышает боевой рейтинг.</div>
<div class="rank-cols">${col(cur, false)}${next ? col(next, true) : '<div class="rank-col"><div class="rank-letter rank-SSS">MAX</div><div style="text-align:center;color:#5aff89;">Вы на вершине!</div></div>'}</div>
<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
<button class="btn-gold" style="flex:1;" onclick="promoteMageRank()" ${canUp ? '' : 'disabled'}>⬆️ Повысить ранг${next ? ` (${next.rank})` : ''}</button>
<button class="btn-silver" onclick="doRankOrder()">📜 Выполнить заказ (100 ⚪)</button>
<button class="btn-silver" onclick="claimRankDaily()" ${state.rankDailyDate === today ? 'disabled' : ''}>🎁 Награда дня</button>
</div>`;
}

// ===== ВКЛАДКА 4: ПОВЫШЕНИЕ (напарники, БЕЗ главного героя) =====
function selectPromoHero(k) { state.promoSel = k; renderRank(); }
function buyPromoMat(mat) {
ensureCharState();
const m = PROMO_MATS[mat];
if (state.silver < m.cost) return alert(`Нужно ${m.cost} ⚪!`);
state.silver -= m.cost; state.mats[mat] = (state.mats[mat] || 0) + 1;
addChat('Повышение', `🛒 Куплен ${m.ico} ${m.name} (всего: ${state.mats[mat]}).`);
updateHUD(); saveGame(); renderRank();
}
function promoteHero() {
ensureCharState();
const k = state.promoSel, h = getHeroByKey(k);
if (!h || !h.canPromote || k === 'zeref') return alert('Этого героя нельзя повышать.');
if (state.heroPromoted[k]) return alert('Уже повышен!');
if (state.lvl < h.promoReqLvl) return alert(`Нужен ${h.promoReqLvl} уровень ГЛАВНОГО героя!`);
if ((state.mats[h.promoMat] || 0) < 1) return alert(`Нужен материал: ${PROMO_MATS[h.promoMat].name}!`);
state.mats[h.promoMat]--;
state.heroPromoted[k] = true;
state.br += 300;
addChat('Повышение', `⬆️ ${h.name} повышен! (+300 БР, статы ×1.5)`);
updateHUD(); saveGame(); renderRank();
}
function renderCharTabPromotion(box) {
ensureCharState();
const list = state.ownedHeroes.filter(k => { const h = getHeroByKey(k); return h && h.canPromote && k !== 'zeref'; });
if (list.length === 0) { box.innerHTML = '<div style="color:#aaa;padding:16px;">Нет напарников, которых можно повышать. Нанимайте героев B-ранга и выше в Таверне!</div>'; return; }
if (!state.promoSel || !list.includes(state.promoSel)) state.promoSel = list[0];
const k = state.promoSel, h = getHeroByKey(k);
const before = heroStats(k);
const after = {
atk: Math.floor(before.atk * 1.5), def: Math.floor(before.def * 1.5), spd: Math.floor(before.spd * 1.5),
acc: Math.floor(before.acc * 1.5), eva: Math.floor(before.eva * 1.5)
};
const done = !!state.heroPromoted[k];
const lvlOk = state.lvl >= h.promoReqLvl, matOk = (state.mats[h.promoMat] || 0) >= 1;
const statLine = (label, a, b2) => `<div class="cond-row"><span>${label}</span><span>${a} → <b style="color:#5aff89;">${b2}</b></span></div>`;
box.innerHTML = `<div class="char-layout">
<div class="char-left"><div class="cl-title">Напарники</div><div class="pt-grid">${partnerListHtml('promoSel', (kk, hh) => hh.canPromote && kk !== 'zeref', 'selectPromoHero')}</div></div>
<div class="char-center">
<div class="cc-art" style="height:90px;font-size:44px;">${h.img ? `<img src="${h.img}">` : h.ico}</div>
<div class="cc-name">${h.name} <span class="rank-badge rank-${h.rank}">${h.rank}</span> ${done ? '✅' : ''}</div>
<div class="promo-compare" style="margin-top:6px;">
<div class="promo-col"><div style="color:#ffd700;text-align:center;margin-bottom:3px;">До повышения</div>
${statLine('Магия', before.atk, after.atk)}
${statLine('Дух', before.def, after.def)}
${statLine('Ловк.', before.spd, after.spd)}
<div style="color:#80f3ff;margin-top:3px;">Навык 15% оглушить</div></div>
<div class="promo-col after-col"><div style="color:#5aff89;text-align:center;margin-bottom:3px;">После повышения</div>
<div class="cond-row"><span>Магия</span><b>${after.atk}</b></div>
<div class="cond-row"><span>Дух</span><b>${after.def}</b></div>
<div class="cond-row"><span>Ловк.</span><b>${after.spd}</b></div>
<div style="color:#80f3ff;margin-top:3px;">Навык 20% оглушить, атакует всех</div></div>
</div>
</div>
<div class="char-right">
<div class="cl-title">Условия</div>
${condRow('Уровень героя', state.lvl, h.promoReqLvl)}
<div class="cond-row"><span>${PROMO_MATS[h.promoMat].ico} ${PROMO_MATS[h.promoMat].name}</span><span class="${matOk ? 'cond-ok' : 'cond-bad'}">${state.mats[h.promoMat] || 0}/1</span></div>
<button class="btn-silver" style="width:100%;margin:6px 0;" onclick="buyPromoMat('${h.promoMat}')">Купить материал (${PROMO_MATS[h.promoMat].cost} ⚪)</button>
<button class="btn-gold" style="width:100%;" onclick="promoteHero()" ${done || !lvlOk || !matOk ? 'disabled' : ''}>${done ? '✅ Повышен' : 'Повысить'}</button>
</div>
</div>`;
}

// ===== ВКЛАДКА 5: ПОТЕНЦИАЛ (все персонажи) =====
function selectPotHero(k) { state.potSel = k; state.potPending = null; renderRank(); }
function potStatus(pct) { return pct >= 41 ? 'Легендарный' : (pct >= 21 ? 'Редкий' : 'Обычный'); }
function potStatusColor(pct) { return pct >= 41 ? '#ff5555' : (pct >= 21 ? '#c084fc' : '#cbd5e1'); }
function rollPotentialSilver() {
ensureCharState();
if (state.silver < 20000) return alert('Нужно 20 000 ⚪!');
state.silver -= 20000;
state.potPending = { key: state.potSel, pct: 1 + Math.floor(Math.random() * 20) };
updateHUD(); saveGame(); renderRank();
}
function rollPotentialFruit() {
ensureCharState();
if (state.fruits < 1) return alert('Нужен 🍎 Плод потенциала!');
state.fruits--;
let pct = 21 + Math.floor(Math.random() * 25);
let spike = '';
if (Math.random() < 0.25) { pct = Math.min(50, pct + 5); spike = ' 🔥 ВСПЛЕСК +5%!'; }
state.potPending = { key: state.potSel, pct: pct };
addChat('Потенциал', `🍎 Переброс: ${pct}%${spike}`);
updateHUD(); saveGame(); renderRank();
}
function acceptPotential() {
const p = state.potPending; if (!p) return;
const old = (state.heroPot[p.key] || {}).pct || 0;
state.heroPot[p.key] = { pct: p.pct };
const brAdd = Math.max(0, Math.round((p.pct - old) * 4));
state.br += brAdd;
addChat('Потенциал', `💎 ${heroDisplayName(p.key)}: потенциал ${p.pct}% (+${brAdd} БР)!`);
state.potPending = null;
updateHUD(); saveGame(); renderRank();
}
function rejectPotential() { state.potPending = null; renderRank(); }
function renderCharTabPotential(box) {
ensureCharState();
const k = state.potSel, h = getHeroByKey(k);
if (!h) { box.innerHTML = '<div style="color:#aaa;padding:16px;">Нет персонажей.</div>'; return; }
const pct = (state.heroPot[k] || {}).pct || 0;
const pending = state.potPending && state.potPending.key === k ? state.potPending : null;
box.innerHTML = `<div class="char-layout">
<div class="char-left"><div class="cl-title">Персонажи</div><div class="pt-grid">${partnerListHtml('potSel', null, 'selectPotHero')}</div></div>
<div class="char-center" style="text-align:center;">
<div class="cl-title">Предел: <span class="rank-badge rank-SS">SSS</span></div>
<div class="pot-big">${pending ? pending.pct : pct}%</div>
<div class="pot-status" style="color:${potStatusColor(pending ? pending.pct : pct)};">Оценка: ${potStatus(pending ? pending.pct : pct)}</div>
<div style="font-size:10px;color:#aaa;">Статус: ${pending ? 'Ожидает решения' : 'Обычный'}<br>Бонус: +${pending ? pending.pct : pct}% к базовым статам</div>
<div style="font-size:9px;color:#888;margin-top:6px;">Бонус зависит только от базовых характеристик персонажа.</div>
${pending ? `<div class="pot-pending"><div>Новый результат: <b style="color:#5aff89;">${pending.pct}%</b> (сейчас ${pct}%)</div>
<div style="display:flex;gap:5px;margin-top:5px;"><button class="btn-gold" style="flex:1;" onclick="acceptPotential()">Принять</button><button class="btn-red" style="flex:1;" onclick="rejectPotential()">Оставить</button></div></div>` : ''}
</div>
<div class="char-right">
<div class="cl-title">Тренировка потенциала</div>
<div class="train-block">
<div style="font-size:10px;color:#ccc;margin-bottom:6px;">За серебро — новый случайный потенциал в диапазоне 1-20%.</div>
<button class="btn-gold" style="width:100%;margin-bottom:8px;" onclick="rollPotentialSilver()">За серебро (20 000 ⚪)</button>
<div style="font-size:10px;color:#ccc;margin-bottom:6px;">За плод — результат 21-45%. Есть шанс всплеска +5%.</div>
<button class="btn-silver" style="width:100%;" onclick="rollPotentialFruit()">Переброс (🍎 ${state.fruits})</button>
</div>
</div>
</div>`;
}

// ===== МАГАЗИН: кристаллы и плоды =====
function buyCrystals() {
ensureCharState();
if (state.gold < 10) return alert('Нужно 10 🪙!');
state.gold -= 10; state.crystals += 50;
addChat('Магазин', '💠 Куплено 50 кристаллов стихий!');
updateHUD(); saveGame();
}
function buyFruit() {
ensureCharState();
if (state.gold < 25) return alert('Нужно 25 🪙!');
state.gold -= 25; state.fruits += 1;
addChat('Магазин', '🍎 Куплен Плод потенциала!');
updateHUD(); saveGame();
}

ensureCharState();

// =========================================================================
// СВЯЗКА ВКЛАДОК: РАНГ / МАГИЯ / ПЕРСОНАЖ (интеграция)
// =========================================================================
let activeRankTab = 'mage';

function switchRankTab(tab) {
  activeRankTab = tab;
  const map = { mage: 'tab-rank-mage', promotion: 'tab-rank-promotion', potential: 'tab-rank-potential' };
  Object.keys(map).forEach(k => {
    const el = document.getElementById(map[k]);
    if (el) el.classList.toggle('active', k === tab);
  });
  renderRank();
}

function renderRank() {
  ensureCharState();
  const box = document.getElementById('rank-tab-content');
  if (!box) return;
  if (activeRankTab === 'mage') renderCharTabRank(box);
  else if (activeRankTab === 'promotion') renderCharTabPromotion(box);
  else renderCharTabPotential(box);
}

function renderMagic() {
  ensureCharState();
  const box = document.getElementById('magic-tab-content');
  if (box) renderCharTabMagic(box);
}

// Переопределяем select-функции для корректного обновления окон
function selectCharHero(k) {
  state.charSel = k;
  saveGame();
  if (typeof renderChar === 'function') renderChar();
}
function selectMagicHero(k) {
  state.magicSel = k;
  saveGame();
  renderMagic();
}
function selectPromoHero(k) {
  state.promoSel = k;
  renderRank();
}
function selectPotHero(k) {
  state.potSel = k;
  state.potPending = null;
  renderRank();
}
