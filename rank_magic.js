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
  { id: 'icelance', name: 'Ледяное копьё', ico: '🧊', type: 'magic', round: 1, base: 130, desc: 'Морозный снаряд.' },
  { id: 'windblade', name: 'Клинки ветра', ico: '🌪️', type: 'magic', round: 1, base: 125, desc: 'Режущие вихри.' },
  { id: 'bolt', name: 'Грозовой разряд', ico: '⚡', type: 'magic', round: 2, base: 260, desc: 'Молния 2-го раунда.' },
  { id: 'rockfist', name: 'Кулак земли', ico: '🪨', type: 'magic', round: 2, base: 250, desc: 'Каменный удар.' },
  { id: 'whip', name: 'Водный хлыст', ico: '💧', type: 'magic', round: 2, base: 240, desc: 'Бьёт всех врагов.' },
  { id: 'cannon', name: 'Пушка пламени', ico: '🌋', type: 'magic', round: 3, base: 520, desc: 'Тяжёлый удар 3-го раунда.' },
  { id: 'icestorm', name: 'Ледяная буря', ico: '❄️', type: 'magic', round: 3, base: 540, desc: 'Заморозка линии.' },
  { id: 'holylight', name: 'Святой свет', ico: '✨', type: 'magic', round: 3, base: 500, desc: 'Столп света.' },
  { id: 'ultroar', name: 'Рёв дракона', ico: '🐉', type: 'ult', round: 0, base: 1200, desc: 'Ульта: урон всем.' },
  { id: 'ultdevil', name: 'Аура дьявола', ico: '😈', type: 'ult', round: 0, base: 1300, desc: 'Ульта: тьма.' },
  { id: 'ultstar', name: 'Звёздный взрыв', ico: '🌟', type: 'ult', round: 0, base: 1400, desc: 'Ульта: свет.' }
];
const PROMO_MATS = {
  storm: { name: 'Штормовой кристалл', ico: '🌪️' },
  tear: { name: 'Слеза феи', ico: '💧' },
  heart: { name: 'Сердце дракона', ico: '❤️' },
  core: { name: 'Ядро тьмы', ico: '🌑' }
};

function ensureCharState() {
  state.elementEnergy = state.elementEnergy || 0;
  state.reputation = state.reputation || 0;
  state.rankIdx = state.rankIdx || 0;
  state.rankOrders = state.rankOrders || 0;
  state.rankDailyDate = state.rankDailyDate || '';
  state.crystals = state.crystals || 0;
  state.fruits = state.fruits || 1;
  state.honor = state.honor || 0;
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
      <div class="pt-thumb">${h.ico}<span class="rank-badge rank-${h.rank}" style="position:absolute;top:1px;right:3px;font-size:10px;">${h.rank}</span></div>
      <div class="pt-name">${heroDisplayName(k)}</div>
      ${inSquad ? '<span class="pt-battle">В бою</span>' : ''}
    </div>`;
  }).join('');
}
function enhanceSelected() {
  const k = state.charSel, b = state.heroBonusLvls[k] || 0;
  upgradeOwnedHero(k, 100 + b * 75);
}
function startTraining() {
  ensureCharState();
  const k = state.charSel;
  const tr = state.heroTrain[k] = state.heroTrain[k] || { mag: 0, spr: 0, agi: 0 };
  const special = state.trainMode === 'special';
  if (special) { if (state.crystals < 15) return alert('Нужно 15 💠!'); state.crystals -= 15; }
  else { if (state.silver < 20000) return alert('Нужно 20 000 ⚪!'); state.silver -= 20000; }
  const pick = ['mag', 'spr', 'agi'][Math.floor(Math.random() * 3)];
  const names = { mag: 'Сила магии', spr: 'Дух', agi: 'Ловкость' };
  const gain = special ? 20 + Math.floor(Math.random() * 21) : 5 + Math.floor(Math.random() * 11);
  const before = tr[pick];
  tr[pick] = Math.min(TRAIN_CAP, tr[pick] + gain);
  const real = tr[pick] - before;
  state.br += real * 2;
  addChat('Тренировка', `🏋️ ${heroDisplayName(k)}: ${names[pick]} +${real}`);
  updateHUD(); saveGame(); renderChar();
}
function renderCharTabCharacter(box) {
  ensureCharState();
  const k = state.charSel, h = getHeroByKey(k);
  if (!h) { box.innerHTML = '<div style="color:#aaa;padding:20px;">Нет персонажей.</div>'; return; }
  const s = heroStats(k);
  const stars = state.heroStars[k] || 1, bLvl = state.heroBonusLvls[k] || 0;
  const upCost = 100 + bLvl * 75;
  const promoted = !!state.heroPromoted[k];
  const tr = state.heroTrain[k] || { mag: 0, spr: 0, agi: 0 };
  const trainBar = (label, val) => `<div class="train-row"><div style="display:flex;justify-content:space-between;"><span>${label}</span><b style="color:#facc15;">${val}/${TRAIN_CAP}</b></div><div class="train-bar"><div class="train-fill" style="width:${Math.min(100, val / TRAIN_CAP * 100)}%;"></div></div></div>`;
  box.innerHTML = `<div class="char-layout">
    <div class="char-left"><div class="cl-title">Напарники</div><div class="pt-grid">${partnerListHtml('charSel', null, 'selectCharHero')}</div></div>
    <div class="char-center">
      <div class="cc-art">${h.ico}</div>
      <div class="cc-name">${heroDisplayName(k)}</div>
      <div class="cc-rank">Ур.${state.lvl} | <span class="rank-badge rank-${h.rank}">${h.rank}</span> | ★${stars}${promoted ? ' | ⬆️' : ''}</div>
      <button class="btn-gold" style="width:100%;" onclick="enhanceSelected()">Усилить (${upCost} ⚪)</button>
      <div class="cc-desc">${h.cls}<br>${h.skills.join(' ')}</div>
    </div>
    <div class="char-right">
      <div class="cl-title">Хар-ки</div>
      <div class="cr-stats">
        <div class="stat-row"><span>Атака</span><b>${s.atk}</b></div>
        <div class="stat-row"><span>Защита</span><b>${s.def}</b></div>
        <div class="stat-row"><span>Скорость</span><b>${s.spd}</b></div>
      </div>
      <div class="cl-title" style="margin-top:8px;">Тренировка</div>
      ${trainBar('Сила магии', tr.mag)}
      ${trainBar('Дух', tr.spr)}
      ${trainBar('Ловкость', tr.agi)}
      <div style="display:flex;gap:4px;margin-top:6px;">
        <button class="btn-silver ${state.trainMode==='normal'?'active':''}" onclick="setTrainMode('normal')">Обычн. 20к⚪</button>
        <button class="btn-gold ${state.trainMode==='special'?'active':''}" onclick="setTrainMode('special')">Спец. 15💠</button>
      </div>
      <button class="btn-gold" style="width:100%;margin-top:6px;" onclick="startTraining()">Тренировать</button>
    </div>
  </div>`;
}
function selectCharHero(k) { state.charSel = k; saveGame(); renderChar(); }
function setTrainMode(mode) { state.trainMode = mode; renderChar(); }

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
  if (!sp || sk.learned.includes(id)) return;
  const cost = sp.type === 'ult' ? 100 : 50;
  if (state.elementEnergy < cost) return alert(`Нужно ${cost} ⚡!`);
  state.elementEnergy -= cost; sk.learned.push(id);
  sk[slotKeyForSpell(sp)] = { id: id, lv: 1 };
  addChat('Магия', `📘 ${heroDisplayName(k)}: «${sp.name}»`);
  saveGame(); renderMagic();
}
function upgradeSkillSlot(slotKey) {
  ensureCharState();
  const k = state.magicSel, sk = ensureHeroSkills(k), eq = sk[slotKey];
  if (!eq) return alert('Слот пуст!');
  const sp = spellById(eq.id); if (!sp) return;
  const cost = eq.lv * (sp.type === 'ult' ? 25 : 10);
  if (state.elementEnergy < cost) return alert(`Нужно ${cost} ⚡!`);
  state.elementEnergy -= cost; eq.lv++; state.br += 8;
  addChat('Магия', `⬆️ «${sp.name}» Ур.${eq.lv}`);
  updateHUD(); saveGame(); renderMagic();
}
function slotDmg(sp, lv) { return sp.type === 'ult' ? sp.base + lv * 150 : sp.base + lv * 40; }
function selectMagicHero(k) { state.magicSel = k; saveGame(); renderMagic(); }

function renderMagic() {
  ensureCharState();
  const box = document.getElementById('magic-content') || document.getElementById('char-tab-content');
  if (!box) return;
  const k = state.magicSel, sk = ensureHeroSkills(k);
  const slots = [{ key: 'r1', label: '1-й раунд' }, { key: 'r2', label: '2-й раунд' }, { key: 'r3', label: '3-й раунд' }, { key: 'ult', label: 'Ульта', ult: true }];
  const slotsHtml = slots.map(sl => {
    const eq = sk[sl.key], sp = eq ? spellById(eq.id) : null;
    const cost = sp ? eq.lv * (sp.type === 'ult' ? 25 : 10) : 0;
    return `<div class="sk-slot ${sl.ult ? 'ult-slot' : ''}"><div class="sk-ico">${sp ? sp.ico : '➕'}</div><div class="sk-info"><div class="sk-round">${sl.label}</div><div class="sk-name">${sp ? sp.name : 'Пусто'}</div>${sp ? `<div class="sk-dmg">Lv ${eq.lv} | +${slotDmg(sp, eq.lv)}</div>` : ''}</div>${sp ? `<button class="btn-silver" style="font-size:9px;" onclick="upgradeSkillSlot('${sl.key}')">+ (${cost}⚡)</button>` : ''}</div>`;
  }).join('');
  const catSpells = SPELL_CATALOG.filter(sp => sp.type === (state.magicCatTab === 'ult' ? 'ult' : 'magic'));
  const catalogHtml = catSpells.map(sp => {
    const learned = sk.learned.includes(sp.id);
    const cost = sp.type === 'ult' ? 100 : 50;
    return `<div class="spell-card ${learned ? 'learned' : ''}"><div style="font-size:22px;">${sp.ico}</div><div><b>${sp.name}</b><br><span style="font-size:10px;color:#aaa;">${sp.desc}</span></div>${learned ? '<span style="color:#5aff89;">✓</span>' : `<button class="btn-gold" style="font-size:10px;" onclick="learnSpell('${sp.id}')">${cost}⚡</button>`}</div>`;
  }).join('');
  box.innerHTML = `<div class="magic-layout">
    <div class="char-left"><div class="cl-title">Напарники</div><div class="pt-grid">${partnerListHtml('magicSel', null, 'selectMagicHero')}</div></div>
    <div class="magic-main">
      <div class="cl-title">Слоты (${heroDisplayName(k)}) | ⚡ ${state.elementEnergy}</div>
      <div class="skill-slots">${slotsHtml}</div>
      <div class="magic-tabs"><button class="btn-silver ${state.magicCatTab!=='ult'?'active':''}" onclick="switchMagicCat('magic')">Магия</button><button class="btn-silver ${state.magicCatTab==='ult'?'active':''}" onclick="switchMagicCat('ult')">Ульты</button></div>
      <div class="spell-catalog">${catalogHtml}</div>
    </div>
  </div>`;
}
function condRow(label, have, need) {
  const ok = have >= need;
  return `<div class="cond-row ${ok ? 'ok' : ''}"><span>${label}</span><b>${have}/${need}</b></div>`;
}
function promoteMageRank() {
  ensureCharState();
  const next = RANK_LADDER[state.rankIdx + 1];
  if (!next) return alert('Максимальный ранг!');
  if (state.reputation < next.rep || state.questWins < next.wins || state.rankOrders < next.orders)
    return alert('Не выполнены условия!');
  state.rankIdx++;
  state.br += next.atk;
  addChat('Ранг', `🏅 Ранг повышен до ${next.rank}! +${next.atk} БР`);
  updateHUD(); saveGame(); renderRank();
}
function doRankOrder() {
  if (state.silver < 100) return alert('Нужно 100 ⚪!');
  state.silver -= 100; state.rankOrders++; state.reputation += 25;
  addChat('Ранг', '📜 Заказ выполнен: +1 заказ, +25 репутации');
  updateHUD(); saveGame(); renderRank();
}
function claimRankDaily() {
  ensureCharState();
  const today = new Date().toDateString();
  if (state.rankDailyDate === today) return alert('Уже получено!');
  const r = RANK_LADDER[state.rankIdx];
  state.rankDailyDate = today;
  state.silver += r.dailySilver; state.crystals += r.dailyCrystals;
  addChat('Ранг', `🎁 Награда дня: +${r.dailySilver} ⚪ +${r.dailyCrystals} 💠`);
  updateHUD(); saveGame(); renderRank();
}
function renderRank() {
  ensureCharState();
  const box = document.getElementById('rank-content') || document.getElementById('char-tab-content');
  if (!box) return;
  const cur = RANK_LADDER[state.rankIdx], next = RANK_LADDER[state.rankIdx + 1];
  const canUp = next && state.reputation >= next.rep && state.questWins >= next.wins && state.rankOrders >= next.orders;
  const today = new Date().toDateString();
  const col = (r, isNext) => `<div class="rank-col ${isNext ? 'next-col' : ''}">
    <div style="text-align:center;color:#ffd700;font-weight:bold;">${isNext ? 'Далее' : 'Сейчас'}</div>
    <div class="rank-letter rank-${r.rank}">${r.rank}</div>
    ${condRow('Репутация', state.reputation, r.rep)}
    ${condRow('Победы', state.questWins, r.wins)}
    ${condRow('Заказы', state.rankOrders, r.orders)}
    <div style="font-size:10px;color:#ffd700;margin-top:5px;">Награды</div>
    <div class="cond-row"><span>Атака</span><b>+${r.atk}</b></div>
    <div class="cond-row"><span>Строй</span><b>${r.squad}</b></div>
    <div class="cond-row"><span>День</span><b>${r.dailySilver}⚪ + ${r.dailyCrystals}💠</b></div>
  </div>`;
  box.innerHTML = `<div class="rank-cols">${col(cur, false)}${next ? col(next, true) : '<div class="rank-col"><div class="rank-letter">MAX</div></div>'}</div>
  <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
    <button class="btn-gold" style="flex:1;" onclick="promoteMageRank()" ${canUp ? '' : 'disabled'}>⬆️ Повысить${next ? ' → '+next.rank : ''}</button>
    <button class="btn-silver" onclick="doRankOrder()">📜 Заказ (100⚪)</button>
    <button class="btn-silver" onclick="claimRankDaily()" ${state.rankDailyDate === today ? 'disabled' : ''}>🎁 Награда дня</button>
  </div>
  <div class="cl-title" style="margin-top:12px;">Повышение напарников</div>
  <div class="pt-grid">${partnerListHtml('promoSel', (k,h) => h.canPromote && !state.heroPromoted[k], 'selectPromoHero')}</div>
  <div id="promo-detail"></div>
  <div class="cl-title" style="margin-top:12px;">Потенциал</div>
  <div class="pt-grid">${partnerListHtml('potSel', null, 'selectPotHero')}</div>
  <div id="pot-detail"></div>`;
  renderPromoDetail();
  renderPotDetail();
}
function selectPromoHero(k) { state.promoSel = k; renderRank(); }
function selectPotHero(k) { state.potSel = k; renderRank(); }
function renderPromoDetail() {
  const el = document.getElementById('promo-detail'); if (!el) return;
  const k = state.promoSel; if (!k) { el.innerHTML = '<div style="color:#888;font-size:11px;">Выберите напарника</div>'; return; }
  const h = getHeroByKey(k); if (!h || !h.canPromote) { el.innerHTML = ''; return; }
  if (state.heroPromoted[k]) { el.innerHTML = `<div style="color:#5aff89;">✅ ${heroDisplayName(k)} уже повышен!</div>`; return; }
  const mat = h.promoMat, need = 3, have = (state.mats[mat] || 0);
  el.innerHTML = `<div style="font-size:12px;">${heroDisplayName(k)} [${h.rank}] → Повышение<br>
  Нужно: ${PROMO_MATS[mat]?.ico || ''} ×${need} (есть ${have}) | Ур. героя ≥ ${h.promoReqLvl}<br>
  <button class="btn-gold" onclick="doPromote('${k}')" ${have >= need && state.lvl >= h.promoReqLvl ? '' : 'disabled'}>⬆️ Повысить (+50% статов)</button></div>`;
}
function doPromote(k) {
  const h = getHeroByKey(k); if (!h) return;
  const mat = h.promoMat;
  if ((state.mats[mat] || 0) < 3) return alert('Не хватает материалов!');
  if (state.lvl < h.promoReqLvl) return alert(`Нужен ур. ${h.promoReqLvl}!`);
  state.mats[mat] -= 3; state.heroPromoted[k] = true; state.br += Math.round(h.baseBr * 0.5);
  addChat('Повышение', `⬆️ ${heroDisplayName(k)} повышен! +50% статов`);
  updateHUD(); saveGame(); renderRank();
}
function potStatus(pct) { return pct >= 41 ? 'Отлично' : (pct >= 21 ? 'Хорошо' : 'Обычный'); }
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
  if (state.fruits < 1) return alert('Нужен 🍎 плод!');
  state.fruits--;
  let pct = 21 + Math.floor(Math.random() * 25);
  if (Math.random() < 0.25) pct = Math.min(50, pct + 5);
  state.potPending = { key: state.potSel, pct };
  updateHUD(); saveGame(); renderRank();
}
function acceptPotential() {
  const p = state.potPending; if (!p) return;
  const old = (state.heroPot[p.key] || {}).pct || 0;
  state.heroPot[p.key] = { pct: p.pct };
  state.br += Math.max(0, Math.round((p.pct - old) * 4));
  addChat('Потенциал', `💎 ${heroDisplayName(p.key)}: ${p.pct}%`);
  state.potPending = null; updateHUD(); saveGame(); renderRank();
}
function rejectPotential() { state.potPending = null; renderRank(); }
function renderPotDetail() {
  const el = document.getElementById('pot-detail'); if (!el) return;
  const k = state.potSel, h = getHeroByKey(k);
  if (!h) { el.innerHTML = ''; return; }
  const pct = (state.heroPot[k] || {}).pct || 0;
  const pending = state.potPending && state.potPending.key === k ? state.potPending : null;
  el.innerHTML = `<div style="text-align:center;">
    <div class="pot-big" style="color:${potStatusColor(pending ? pending.pct : pct)};">${pending ? pending.pct : pct}%</div>
    <div>${potStatus(pending ? pending.pct : pct)}</div>
    ${pending ? `<button class="btn-gold" onclick="acceptPotential()">Принять</button> <button class="btn-silver" onclick="rejectPotential()">Отклонить</button>` :
    `<button class="btn-silver" onclick="rollPotentialSilver()">Переброс 20к⚪</button> <button class="btn-gold" onclick="rollPotentialFruit()">🍎 Плод</button>`}
  </div>`;
}
function buyCrystals() {
  if (state.gold < 50) return alert('Нужно 50 🪙!');
  state.gold -= 50; state.crystals += 10;
  addChat('Магазин', '+10 💠 кристаллов'); updateHUD(); saveGame();
}
function buyFruit() {
  if (state.gold < 100) return alert('Нужно 100 🪙!');
  state.gold -= 100; state.fruits += 1;
  addChat('Магазин', '+1 🍎 плод'); updateHUD(); saveGame();
}

// Glue для вкладок
function switchRankTab(tab) {
  document.querySelectorAll('.rank-tab-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('rank-tab-' + tab);
  if (btn) btn.classList.add('active');
  renderRank();
}
