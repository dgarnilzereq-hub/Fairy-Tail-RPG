// =========================================================================
// ОСНОВНЫЕ СИСТЕМЫ: ПЕРСОНАЖ, ТАВЕРНА, СТРОЙ, БОЙ, РЮКЗАК, ИВЕНТЫ
// =========================================================================

// ===== ПЕРСОНАЖ (СНАРЯЖЕНИЕ + ТРЕНИРОВКИ) =====
let activeCharTab = 'character';
function switchCharTab(tab) {
  activeCharTab = tab;
  const btnChar = document.getElementById('tab-char-character');
  const btnGear = document.getElementById('tab-char-gear');
  if (btnChar) btnChar.classList.toggle('active', tab === 'character');
  if (btnGear) btnGear.classList.toggle('active', tab === 'gear');
  renderChar();
}
function renderChar() {
  ensureCharState && ensureCharState();
  const summary = document.getElementById('char-summary');
  if (summary) summary.textContent = `Ник: ${state.nickname} | Ур. ${state.lvl}/150 | Опыт: ${state.exp}/${state.nextExp} | БР: ${state.br.toLocaleString()}`;
  const box = document.getElementById('char-tab-content');
  if (!box) return;

  if (activeCharTab === 'character') {
    if (typeof renderCharTabCharacter === 'function') {
      renderCharTabCharacter(box);
    } else {
      box.innerHTML = '<div style="color:#aaa;padding:16px;">Загрузка системы персонажей...</div>';
    }
  } else {
    const list = [
      { key: 'weapon', name: '⚔️ Меч Огня', bonus: 25 },
      { key: 'armor', name: '🛡️ Плащ Гильдии', bonus: 20 },
      { key: 'gem', name: '💎 Самоцвет Магии', bonus: 35 }
    ];
    box.innerHTML = `<div class="card-grid">` + list.map(g => {
      const lvl = state.gear[g.key] || 1;
      const cost = Math.floor(80 * Math.pow(1.18, lvl - 1));
      const gain = g.bonus + Math.floor(lvl * 3);
      return `<div class="gear-card"><b>${g.name} (Ур.${lvl})</b><span style="color:#aaa;font-size:10px;">+${gain} БР</span><button class="btn-silver" onclick="upgradeGear('${g.key}',${cost},${gain})">Улучшить (${cost} ⚪)</button></div>`;
    }).join('') + `</div>`;
  }
}
function upgradeGear(key, cost, gain) {
  if (state.silver < cost) return alert('Недостаточно серебра!');
  state.silver -= cost; state.gear[key]++; state.br += gain;
  updateHUD(); renderChar(); saveGame();
}
function upgradeOwnedHero(hKey, cost) {
  if (state.silver < cost) return alert('Недостаточно серебра!');
  state.silver -= cost; state.heroBonusLvls[hKey] = (state.heroBonusLvls[hKey] || 0) + 1;
  const h = heroCatalog.find(x => x.key === hKey), brGain = h ? Math.max(20, Math.round(h.baseBr * 0.2)) : 25;
  state.br += brGain; addChat('Персонаж', `✨ Маг ${hKey === 'zeref' ? state.nickname : (h ? h.name : hKey)} усилен (+${brGain} БР)!`);
  updateHUD(); renderChar(); saveGame();
}

// ===== ТАВЕРНА =====
let activeTavernTab = 'recruit', tavernPage = 0, lastGuessText = 'Выберите ✊, ✌️ или 🖐️, чтобы выиграть эмблемы!';
function switchTavernTab(tab) {
  activeTavernTab = tab;
  document.getElementById('tab-tv-recruit').classList.toggle('active', tab === 'recruit');
  document.getElementById('tab-tv-bar').classList.toggle('active', tab === 'bar');
  document.getElementById('tavern-recruit-view').style.display = tab === 'recruit' ? 'flex' : 'none';
  document.getElementById('tavern-bar-view').style.display = tab === 'bar' ? 'block' : 'none';
  if (tab === 'recruit') renderTavern();
}
function changeTavernPage(delta) {
  const totalPages = Math.max(1, Math.ceil(heroCatalog.filter(h => h.inTavern && h.stoneType).length / TAVERN_PAGE_SIZE));
  tavernPage = Math.max(0, Math.min(totalPages - 1, tavernPage + delta));
  renderTavern();
}
function renderTavern() {
  const auc = state.auction, spHero = heroCatalog.find(x => x.key === auc.heroKey) || getAuctionPool()[0];
  const spArt = spHero.img ? `<img src="${spHero.img}">` : `<span style="font-size:48px;">${spHero.ico}</span>`;
  const recruitable = heroCatalog.filter(h => h.inTavern && h.stoneType);
  const totalPages = Math.max(1, Math.ceil(recruitable.length / TAVERN_PAGE_SIZE));
  if (tavernPage >= totalPages) tavernPage = totalPages - 1;
  const pageHeroes = recruitable.slice(tavernPage * TAVERN_PAGE_SIZE, (tavernPage + 1) * TAVERN_PAGE_SIZE);
  let cardsHtml = pageHeroes.map(h => {
    const s = stoneInfo[h.stoneType], canBuy = (state.stones[h.stoneType] || 0) >= h.cost, owned = state.ownedHeroes.includes(h.key);
    const art = h.img ? `<img src="${h.img}">` : `<span style="font-size:24px;">${h.ico}</span>`;
    return `<div class="tv-hero-card ${canBuy ? 'can-buy' : ''}" onclick="recruitTavernHero('${h.key}')"><div class="tv-hero-thumb">${art}<span class="rank-badge rank-${h.rank}" style="position:absolute;top:1px;right:4px;">${h.rank}</span></div><div class="tv-hero-name">${h.name}${owned ? ' ✓' : ''}</div><div class="tv-hero-cls">${h.cls}</div><div class="tv-hero-cost">${s.ico} ${h.cost}</div></div>`;
  }).join('');
  for (let i = pageHeroes.length; i < TAVERN_PAGE_SIZE; i++) cardsHtml += `<div class="tv-hero-card empty-slot">✡</div>`;
  document.getElementById('tavern-layout').innerHTML = `
    <div class="tv-panel">
      <div style="text-align:center;font-weight:bold;color:#ffd700;">✨ Аукцион 🪙</div>
      <div class="tv-special-art">${spArt}<span class="rank-badge rank-${spHero.rank}" style="position:absolute;top:4px;right:8px;">${spHero.rank}</span><span style="position:absolute;bottom:3px;left:6px;font-weight:bold;">${spHero.name}</span></div>
      <div class="tv-stat-box">Ат: ${spHero.matk} | Дух: ${spHero.spirit} | Ловк: ${spHero.agi}</div>
      <div class="tv-stat-box">Старт: ${auc.startPrice} | Моя: ${auc.myBid} | Текущая: <b style="color:#ffd700;">${auc.currentPrice}</b> | <b id="tv-auc-timer">${formatHMS(auc.secondsLeft)}</b></div>
      <div class="bid-grid"><button class="btn-red" onclick="bidSpecialMage(5)">+5</button><button class="btn-red" onclick="bidSpecialMage(10)">+10</button><button class="btn-red" onclick="bidSpecialMage(25)">+25</button><button class="btn-red" onclick="bidSpecialMage(50)">+50</button></div>
      <button class="btn-gold" onclick="claimAuctionNow()" ${auc.myBid >= auc.currentPrice && auc.myBid > 0 ? '' : 'disabled'}>⚡ Забрать сейчас</button>
    </div>
    <div class="tv-panel">
      <div class="stones-bar"><span>🟢 ${state.stones.green}</span><span>🔵 ${state.stones.blue}</span><span>🟣 ${state.stones.purple}</span><span>🟡 ${state.stones.gold}</span><span>🔴 ${state.stones.red}</span></div>
      <div class="tv-page-indicator"><span>Найм</span><b>Стр. ${tavernPage + 1}/${totalPages}</b></div>
      <div class="tv-pager-wrap"><button class="tv-arrow-btn" onclick="changeTavernPage(-1)">◀</button><div class="tavern-heroes-grid">${cardsHtml}</div><button class="tv-arrow-btn" onclick="changeTavernPage(1)">▶</button></div>
      <div class="guess-box">
        <div class="guess-row"><b>${state.nickname}</b> | 🪙 ${state.gold} | ⚪ ${state.silver}
          <button class="rps-btn" onclick="playGuess('rock')">✊</button>
          <button class="rps-btn" onclick="playGuess('scissors')">✌️</button>
          <button class="rps-btn" onclick="playGuess('paper')">🖐️</button>
        </div>
        <div class="guess-row"><span style="color:#8ef542;">${lastGuessText}</span>
          <button class="btn-silver" onclick="playGuess10()">✊×10</button>
          <button class="btn-gold" onclick="playGuessRankC()">C/B</button>
        </div>
      </div>
    </div>
    <div class="tv-panel">
      <div style="text-align:center;color:#ffd700;">Обмен эмблем</div>
      <div class="exchange-card"><div>+25 🟣 +150 EXP</div><button class="btn-silver" onclick="exchangeStones('blue')">🔵 50</button></div>
      <div class="exchange-card"><div>+20 🟡 +Камень</div><button class="btn-silver" onclick="exchangeStones('purple')">🟣 50</button></div>
      <div class="exchange-card"><div>+15 🔴 / Карта S</div><button class="btn-gold" onclick="exchangeStones('gold')">🟡 50</button></div>
    </div>`;
}

function recruitTavernHero(heroKey) {
  const h = heroCatalog.find(x => x.key === heroKey);
  if (!h || !h.stoneType) return;
  const s = stoneInfo[h.stoneType];
  if ((state.stones[h.stoneType] || 0) < h.cost) return alert(`Нужно ${h.cost} ${s.ico}`);
  state.stones[h.stoneType] -= h.cost;
  addItemToBag(makeHeroCardItem(h.key, 1));
  addChat('Таверна', `🃏 Карта: ${h.name} [${h.rank}] (в Рюкзаке)!`);
  saveGame(); renderTavern();
}

function bidSpecialMage(amountGold) {
  const auc = state.auction, newBid = (auc.myBid === 0 ? auc.startPrice : auc.myBid) + amountGold;
  const payNow = auc.myBid === 0 ? (auc.startPrice + amountGold) : amountGold;
  if (state.gold < payNow) return alert(`Нужно ${payNow} 🪙`);
  state.gold -= payNow; auc.myBid = newBid;
  if (auc.myBid > auc.currentPrice) auc.currentPrice = auc.myBid;
  if (auc.currentPrice < auc.rivalTarget && Math.random() < 0.55) { auc.currentPrice += 5; addChat('Аукцион', `Конкурент: ${auc.currentPrice} 🪙`); }
  else addChat('Аукцион', `Ставка: ${auc.myBid} 🪙`);
  updateHUD(); saveGame(); renderTavern();
}

function claimAuctionNow() {
  if (state.auction.myBid < state.auction.currentPrice || state.auction.myBid <= 0) return alert('Перебейте цену!');
  finishAuctionRound(true);
}

function finishAuctionRound(forced = false) {
  const auc = state.auction, pool = getAuctionPool();
  if (auc.myBid >= auc.currentPrice && auc.myBid > 0) {
    const wonHero = heroCatalog.find(x => x.key === auc.heroKey) || pool[0];
    addItemToBag(makeHeroCardItem(wonHero.key, 1));
    addChat('Аукцион', `🏆 ${wonHero.name} [${wonHero.rank}] выигран!`);
  } else if (forced) return;
  else if (auc.myBid > 0) { state.gold += auc.myBid; addChat('Аукцион', `Возврат ${auc.myBid} 🪙`); }
  const nextHero = pool[(pool.findIndex(x => x.key === auc.heroKey) + 1) % pool.length];
  state.auction = createAuctionState(nextHero);
  updateHUD(); saveGame();
  if (document.getElementById('modal-tavern')?.classList.contains('active')) renderTavern();
}

function playGuess(choice) {
  if (state.silver < 50) return alert('Нужно 50 ⚪');
  state.silver -= 50;
  const opts = ['rock', 'scissors', 'paper'], names = { rock: '✊', scissors: '✌️', paper: '🖐️' };
  const bot = opts[Math.floor(Math.random() * 3)];
  if (choice === bot) { state.stones.green += 12; lastGuessText = `Ничья: +12 🟢`; }
  else if ((choice === 'rock' && bot === 'scissors') || (choice === 'scissors' && bot === 'paper') || (choice === 'paper' && bot === 'rock')) {
    const g = 25 + Math.floor(Math.random() * 16), b = Math.random() < 0.35 ? 10 : 0;
    state.stones.green += g; state.stones.blue += b; lastGuessText = `Победа: +${g} 🟢${b ? ' +'+b+' 🔵' : ''}`;
  } else { state.stones.green += 6; lastGuessText = `Проигрыш: +6 🟢`; }
  updateHUD(); saveGame(); renderTavern();
}

function playGuess10() {
  if (state.silver < 450) return alert('Нужно 450 ⚪');
  state.silver -= 450; let g = 0, b = 0, p = 0;
  for (let i = 0; i < 10; i++) {
    const r = Math.random();
    if (r < 0.45) { g += 28; if (Math.random() < 0.4) b += 8; }
    else if (r < 0.75) g += 12; else g += 6;
    if (Math.random() < 0.12) p += 5;
  }
  state.stones.green += g; state.stones.blue += b; state.stones.purple += p;
  lastGuessText = `10 игр: +${g} 🟢 +${b} 🔵${p ? ' +'+p+' 🟣' : ''}`;
  updateHUD(); saveGame(); renderTavern();
}

function playGuessRankC() {
  if (state.silver < 150) return alert('Нужно 150 ⚪');
  state.silver -= 150;
  if (Math.random() < 0.55) { state.stones.blue += 18; state.stones.purple += 8; lastGuessText = 'C/B: +18 🔵 +8 🟣'; }
  else { state.stones.blue += 5; lastGuessText = '+5 🔵'; }
  updateHUD(); saveGame(); renderTavern();
}

function exchangeStones(type) {
  if (type === 'blue') {
    if (state.stones.blue < 50) return alert('Нужно 50 🔵');
    state.stones.blue -= 50; state.stones.purple += 25; gainExp(150);
    addChat('Обмен', '🔵50 → +25 🟣 +150 EXP');
  } else if (type === 'purple') {
    if (state.stones.purple < 50) return alert('Нужно 50 🟣');
    state.stones.purple -= 50; state.stones.gold += 20;
    addItemToBag({ id: 2, name: "Камень магии", qty: 1, cls: "Материал", skill: "+60 БР", usable: "Усилить" });
    addChat('Обмен', '🟣50 → +20 🟡 +Камень');
  } else if (type === 'gold') {
    if (state.stones.gold < 50) return alert('Нужно 50 🟡');
    state.stones.gold -= 50;
    if (Math.random() < 0.5) { state.stones.red += 15; addChat('Обмен', '🟡50 → +15 🔴'); }
    else {
      const sPool = heroCatalog.filter(h => h.rank === 'S');
      const picked = sPool[Math.floor(Math.random() * sPool.length)] || heroCatalog[0];
      addItemToBag(makeHeroCardItem(picked.key, 1));
      addChat('Обмен', `🟡50 → Карта ${picked.name}`);
    }
  }
  updateHUD(); saveGame(); renderTavern();
}
// ===== ПЕНТАГРАММА =====
const pentSlotsLeft = [{ x: 34.8, y: 27, z: 1 }, { x: 76.3, y: 34, z: 2 }, { x: 81.5, y: 71, z: 5 }, { x: 43.1, y: 87.4, z: 6 }, { x: 14.3, y: 59, z: 3 }, { x: 50, y: 56, z: 4 }];
const pentSlotsRight = pentSlotsLeft.map(s => ({ x: 100 - s.x, y: s.y, z: s.z }));
function buildPentagramSVG(slots, colorOuter, colorCenter) {
  const pts = slots.slice(0, 5).map(p => `${p.x * 3},${p.y * 2}`), c = slots[5];
  const starPath = `M ${pts[0]} L ${pts[2]} L ${pts[4]} L ${pts[1]} L ${pts[3]} Z`;
  return `<svg class="battle-pentagram-svg" viewBox="0 0 300 200" preserveAspectRatio="none"><ellipse cx="${c.x*3}" cy="${c.y*2}" rx="118" ry="70" fill="rgba(255,215,0,0.04)" stroke="${colorOuter}" stroke-width="1.8"/><path d="${starPath}" fill="none" stroke="${colorOuter}" stroke-width="1.5"/><ellipse cx="${c.x*3}" cy="${c.y*2}" rx="25" ry="15" fill="rgba(255,215,0,0.16)" stroke="${colorCenter}" stroke-width="2"/></svg>`;
}
let pickedHeroForSquad = 'zeref';
function renderSquad() {
  if (!state.ownedHeroes.includes(pickedHeroForSquad)) pickedHeroForSquad = state.ownedHeroes[0] || 'zeref';
  document.getElementById('pent-lvl').textContent = state.pentagramLvl;
  document.getElementById('pent-bonus').textContent = `+${(state.pentagramLvl - 1) * 8}%`;
  const pentCost = Math.floor(150 * Math.pow(1.25, state.pentagramLvl - 1));
  const pentBtn = document.getElementById('btn-up-pent');
  if (pentBtn) { pentBtn.disabled = state.lvl < 5; pentBtn.textContent = state.lvl < 5 ? '🔒 с 5 ур.' : `✡️ Улучшить (${pentCost} ⚪)`; }
  let html = buildPentagramSVG(pentSlotsLeft, '#7fd4ff', '#ffd700');
  pentSlotsLeft.forEach((slot, idx) => {
    const reqLvl = slotUnlockLvls[idx], unlocked = state.lvl >= reqLvl;
    const h = heroCatalog.find(x => x.key === state.squad[idx]);
    const displayName = !h ? 'Пусто' : (h.key === 'zeref' ? state.nickname : h.name);
    const isCenter = idx === 5;
    html += `<div class="pent-slot ${isCenter ? 'center-slot' : ''} ${!unlocked ? 'locked-slot' : ''}" style="left:${slot.x}%;top:${slot.y}%;z-index:${slot.z};" onclick="placeHeroInSlot(${idx})"><b>${unlocked ? displayName : '🔒'}</b><span>${unlocked ? (isCenter ? '★ ЦЕНТР' : 'Слот '+(idx+1)) : 'Ур.'+reqLvl}</span></div>`;
  });
  document.getElementById('pentagram-editor').innerHTML = html;
  document.getElementById('hero-pool').innerHTML = state.ownedHeroes.map(hKey => {
    const h = heroCatalog.find(x => x.key === hKey); if (!h) return '';
    const usedIdx = state.squad.indexOf(h.key), label = h.key === 'zeref' ? state.nickname : h.name;
    const stars = state.heroStars[h.key] || 1;
    return `<div class="hero-pick ${pickedHeroForSquad === h.key ? 'active-pick' : ''}" onclick="selectPoolHero('${h.key}')"><div><b>${h.ico} ${label}</b> <span class="rank-badge rank-${h.rank}">[${h.rank}]</span> ★${stars}</div><span style="color:${usedIdx>=0?'#5aff89':'#ffd700'}">${usedIdx===5?'Центр':(usedIdx>=0?'Слот '+(usedIdx+1):'Выбрать')}</span></div>`;
  }).join('');
}
function selectPoolHero(key) { pickedHeroForSquad = key; renderSquad(); }
function placeHeroInSlot(slotIdx) {
  if (state.lvl < slotUnlockLvls[slotIdx]) return alert(`Откроется на ${slotUnlockLvls[slotIdx]} ур.!`);
  const oldIdx = state.squad.indexOf(pickedHeroForSquad), displaced = state.squad[slotIdx];
  state.squad[slotIdx] = pickedHeroForSquad;
  if (oldIdx >= 0 && oldIdx !== slotIdx) state.squad[oldIdx] = displaced;
  saveGame(); renderSquad();
}
function upgradePentagram() {
  if (state.lvl < 5) return alert('С 5 уровня!');
  const cost = Math.floor(150 * Math.pow(1.25, state.pentagramLvl - 1));
  if (state.silver < cost) return alert('Недостаточно серебра!');
  state.silver -= cost; state.pentagramLvl++; state.br += 45;
  addChat('Строй', `✡️ Пентаграмма Ур.${state.pentagramLvl}!`);
  updateHUD(); renderSquad(); saveGame();
}

function tavernAction(type) {
  if (type === 'eat') { if (state.silver < 80) return alert('Нужно 80 ⚪'); state.silver -= 80; state.stamina += 40; gainExp(35); addChat('Таверна', `🍖 +40⚡ +35 EXP`); }
  else if (type === 'buff') { if (state.silver < 150) return alert('Нужно 150 ⚪'); state.silver -= 150; state.tavernBuffTurns += 3; addChat('Таверна', '🔥 Эль: +25% на 3 боя'); }
  else if (type === 'exp') { if (state.silver < 120) return alert('Нужно 120 ⚪'); state.silver -= 120; gainExp(80); addChat('Таверна', '📖 +80 EXP'); }
  updateHUD(); saveGame();
}
function renderGuild() { const el = document.getElementById('guild-info'); if (el) el.textContent = `Ур. гильдии: ${state.guild.lvl} | XP: ${state.guild.xp}/${state.guild.nextXp}`; }
function donateGuild(costSilver, guildXp, brGain) {
  if (state.silver < costSilver) return alert('Недостаточно серебра!');
  state.silver -= costSilver; state.br += brGain; state.guild.xp += guildXp;
  while (state.guild.xp >= state.guild.nextXp) { state.guild.xp -= state.guild.nextXp; state.guild.lvl++; state.guild.nextXp = Math.floor(state.guild.nextXp * 1.4); state.br += 50; addChat('Гильдия', `🏰 Ур.${state.guild.lvl}`); }
  updateHUD(); renderGuild(); saveGame();
}
function buyShop(what, costGold) {
  if (state.gold < costGold) return alert('Недостаточно золота!');
  state.gold -= costGold;
  if (what === 'stamina') { state.stamina += 100; addChat('Магазин', `⚡ +100`); }
  else if (what === 'energy_card') { addItemToBag({ id: 6, name: "Карта энергии", qty: 1, cls: "Ресурс", skill: "+50⚡", usable: "Пополнить" }); addChat('Магазин', '🔋 Карта энергии'); }
  else if (what === 'rename') { addItemToBag({ id: 5, name: "Карта смены имени", qty: 1, cls: "Предмет", skill: "Смена ника", usable: "Сменить" }); addChat('Магазин', '🪪 Карта имени'); }
  else if (what === 'scroll') { addItemToBag({ id: 3, name: "Свиток опыта", qty: 1, cls: "Расходник", skill: "+150 EXP", usable: "Использовать" }); addChat('Магазин', '📜 Свиток'); }
  else if (what === 'stone') { addItemToBag({ id: 2, name: "Камень магии", qty: 1, cls: "Материал", skill: "+60 БР", usable: "Усилить" }); addChat('Магазин', '💎 Камень'); }
  updateHUD(); saveGame();
}
function claimDaily() {
  if (state.dailyDone) return alert('Уже забрано!');
  state.dailyDone = true; state.gold += 25; state.silver += 200;
  addChat('Ивент', '🎁 +25 🪙 +200 ⚪'); updateHUD(); saveGame();
}
function playDragonEvent() {
  if (state.lvl < 8) return alert('С 8 ур.!'); if (state.gold < 20) return alert('Нужно 20 🪙');
  state.gold -= 20; const r = Math.random();
  if (r < 0.25) { state.silver += 600; addChat('Клад', '+600 ⚪'); }
  else if (r < 0.48) { addItemToBag({ id: 6, name: "Карта энергии", qty: 2, cls: "Ресурс", skill: "+50⚡", usable: "Пополнить" }); addChat('Клад', '2 Карты энергии'); }
  else if (r < 0.72) { const pool = heroCatalog.filter(h => h.inEvent); const h = pool[Math.floor(Math.random()*pool.length)]||heroCatalog[0]; addItemToBag(makeHeroCardItem(h.key,1)); addChat('Клад', `Карта ${h.name}`); }
  else if (r < 0.90) { state.br += 90; addChat('Клад', '+90 БР'); }
  else { addItemToBag({ id: 5, name: "Карта смены имени", qty: 1, cls: "Предмет", skill: "Ник", usable: "Сменить" }); addChat('Клад', 'Карта имени'); }
  updateHUD(); saveGame();
}
function playHeroEventSummon() {
  if (state.lvl < 8) return alert('С 8 ур.!'); if (state.gold < 45) return alert('Нужно 45 🪙');
  state.gold -= 45;
  const pool = heroCatalog.filter(h => h.inEvent); const h = pool[Math.floor(Math.random()*pool.length)]||heroCatalog[0];
  addItemToBag(makeHeroCardItem(h.key, 1)); addChat('Ивент', `Карта ${h.name}`); updateHUD(); saveGame();
}
function playBlessingEvent() {
  if (state.lvl < 8) return alert('С 8 ур.!'); if (state.gold < 30) return alert('Нужно 30 🪙');
  state.gold -= 30; state.br += 120; gainExp(300); addChat('Ивент', '+120 БР +300 EXP'); updateHUD(); saveGame();
}
function renderUnlocks() {
  const el = document.getElementById('unlocks-list');
  if (el) el.innerHTML = levelMilestones.map(m => {
    const done = state.lvl >= m.lvl;
    return `<div class="unlock-row ${done?'done':''}"><div><b>${done?'✅':'🔒'} Ур.${m.lvl} — ${m.title}</b><br><span style="color:#ccc">${m.desc}</span></div><span style="color:${done?'#5aff89':'#ffd700'}">${done?'Открыто':'Скоро'}</span></div>`;
  }).join('');
}
// ===== БОЙ =====
let battle = { pHp: 0, pMax: 0, eHp: 0, eMax: 0, rage: 40, frozen: 0, active: false, busy: false };
function selectStage(idx) {
  const st = battleStages[idx];
  if (state.lvl < st.minLvl) return alert(`Откроется на ${st.minLvl} уровне!`);
  state.bossStage = idx; saveGame(); setupBattleArena();
}
function openBattle() {
  if (state.stamina < 5) return alert('Не хватает энергии!');
  const wasOverOrAt100 = state.stamina >= 100;
  state.stamina -= 5;
  if (wasOverOrAt100 && state.stamina < 100) state.lastEnergyAt = Date.now();
  updateHUD(); saveGame(); setupBattleArena(); openModal('modal-battle');
}
function setupBattleArena() {
  const stage = battleStages[state.bossStage] || battleStages[0];
  document.getElementById('battle-title').textContent = `Бой: ${stage.name}`;
  document.getElementById('stage-bar').innerHTML = battleStages.map((s, idx) => {
    const locked = state.lvl < s.minLvl;
    return `<div class="stage-chip ${idx === state.bossStage ? 'active' : ''} ${locked ? 'locked' : ''}" onclick="selectStage(${idx})">${locked ? '🔒 ' : ''}${s.name}</div>`;
  }).join('');
  battle.pMax = state.br; battle.pHp = battle.pMax; battle.eMax = stage.hp; battle.eHp = battle.eMax;
  battle.rage = 40; battle.frozen = 0; battle.active = true; battle.busy = false;
  let leftHtml = buildPentagramSVG(pentSlotsLeft, '#7fd4ff', '#ffd700');
  state.squad.forEach((heroKey, idx) => {
    if (!heroKey || state.lvl < slotUnlockLvls[idx]) return;
    const h = heroCatalog.find(x => x.key === heroKey) || heroCatalog[0], p = pentSlotsLeft[idx], isCenter = idx === 5;
    const displayName = h.key === 'zeref' ? state.nickname : h.name;
    leftHtml += `<div class="bfighter ally ${isCenter ? 'center-hero' : ''}" id="ally-${idx}" style="left:${p.x}%;top:${p.y}%;z-index:${p.z};"><div class="bf-body">${h.ico}</div><div class="bf-tag"><span class="bf-name">${displayName}</span></div></div>`;
  });
  document.getElementById('side-player').innerHTML = leftHtml;
  let rightHtml = buildPentagramSVG(pentSlotsRight, '#ff8e8e', '#ff4d4d');
  stage.enemies.forEach((en, i) => {
    const p = pentSlotsRight[en.slot] || pentSlotsRight[5];
    rightHtml += `<div class="bfighter enemy" id="enemy-${i}" style="left:${p.x}%;top:${p.y}%;z-index:${p.z};"><div class="bf-body">${en.ico}</div><div class="bf-tag"><span class="bf-name">${en.name}</span></div></div>`;
  });
  document.getElementById('side-enemy').innerHTML = rightHtml;
  document.getElementById('battle-log').textContent = 'Ваш ход!';
  updateBattleUI();
}
function updateBattleUI() {
  const pPct = Math.max(0, (battle.pHp / battle.pMax) * 100), ePct = Math.max(0, (battle.eHp / battle.eMax) * 100);
  document.getElementById('p-hp-fill').style.width = pPct + '%';
  document.getElementById('e-hp-fill').style.width = ePct + '%';
  document.getElementById('p-hp-text').textContent = `${Math.max(0, Math.floor(battle.pHp))} / ${battle.pMax}`;
  document.getElementById('e-hp-text').textContent = `${Math.max(0, Math.floor(battle.eHp))} / ${battle.eMax}`;
  document.getElementById('rage-fill').style.width = battle.rage + '%';
  document.getElementById('btn-ult').disabled = !battle.active || battle.busy || battle.rage < 100;
  document.getElementById('btn-atk').disabled = !battle.active || battle.busy;
  document.getElementById('btn-def').disabled = !battle.active || battle.busy;
  document.getElementById('btn-skill').disabled = !battle.active || battle.busy;
}
function spawnDmg(txt, isAlly) {
  const field = document.getElementById('battle-field'), el = document.createElement('div');
  el.className = 'dmg-float'; el.textContent = txt;
  el.style.left = (isAlly ? 20 + Math.random() * 25 : 55 + Math.random() * 25) + '%';
  el.style.top = (30 + Math.random() * 30) + '%';
  field.appendChild(el); setTimeout(() => el.remove(), 900);
}
function doTurn(type) {
  if (!battle.active || battle.busy) return;
  battle.busy = true;
  const stage = battleStages[state.bossStage] || battleStages[0];
  let dmg = 0, heal = 0;
  const squadCount = state.squad.filter((k, i) => k && state.lvl >= slotUnlockLvls[i]).length || 1;
  const centerBonus = state.squad[5] && state.lvl >= slotUnlockLvls[5] ? 1.25 : 1;
  const pentBonus = 1 + (state.pentagramLvl - 1) * 0.08;
  const buffBonus = state.tavernBuffTurns > 0 ? 1.25 : 1;
  const base = state.br * (0.08 + Math.random() * 0.06) * squadCount * 0.4 * centerBonus * pentBonus * buffBonus;
  if (type === 'atk') { dmg = Math.floor(base * 1.0); battle.rage = Math.min(100, battle.rage + 18); }
  else if (type === 'skill') { dmg = Math.floor(base * 1.6); battle.rage = Math.min(100, battle.rage + 12); }
  else if (type === 'ult') { dmg = Math.floor(base * 3.2); battle.rage = 0; }
  else if (type === 'def') { heal = Math.floor(battle.pMax * 0.12); battle.pHp = Math.min(battle.pMax, battle.pHp + heal); battle.rage = Math.min(100, battle.rage + 10); battle.frozen = 1; }
  if (dmg > 0) {
    battle.eHp -= dmg; spawnDmg(`-${dmg}`, true);
    const ally = document.getElementById('ally-0') || document.querySelector('.bfighter.ally');
    if (ally) { ally.classList.add('attacking'); setTimeout(() => ally.classList.remove('attacking'), 220); }
  }
  if (heal > 0) spawnDmg(`+${heal}`, true);
  updateBattleUI();
  if (battle.eHp <= 0) { battle.busy = false; finishBattle(true); return; }
  setTimeout(() => {
    if (battle.frozen > 0) { battle.frozen--; document.getElementById('battle-log').textContent = 'Враг пропустил ход!'; }
    else {
      const eDmg = Math.floor(stage.dmgMin + Math.random() * (stage.dmgMax - stage.dmgMin));
      battle.pHp -= eDmg; spawnDmg(`-${eDmg}`, false);
      document.getElementById('battle-log').textContent = `Нанесено ${dmg || 0}. Враг ответил ${eDmg}.`;
    }
    battle.busy = false;
    if (battle.pHp <= 0) finishBattle(false);
    updateBattleUI();
  }, 360);
}
function instantWin() { if (!battle.active || battle.busy) return; battle.eHp = 0; updateBattleUI(); finishBattle(true); }
function finishBattle(won) {
  const stage = battleStages[state.bossStage] || battleStages[0];
  battle.active = false; battle.busy = false;
  if (state.tavernBuffTurns > 0) state.tavernBuffTurns--;
  updateBattleUI();
  if (won) {
    state.silver += stage.silver; state.br += stage.br; state.questWins++;
    gainExp(stage.exp);
    state.elementEnergy = (state.elementEnergy || 0) + Math.floor(8 + stage.br / 20);
    document.getElementById('battle-log').textContent = `ПОБЕДА! +${stage.silver} ⚪ +${stage.exp} EXP +${stage.br} БР`;
    addChat('Бой', `Победа: ${stage.name}`);
    if (typeof onQuestBossDefeated === 'function') onQuestBossDefeated();
    if (typeof onBlitzBattleWon === 'function') onBlitzBattleWon();
  } else {
    document.getElementById('battle-log').textContent = 'Поражение...';
  }
  updateHUD(); saveGame();
}

// ===== МОДАЛКИ =====
function openModal(id) {
  if (id === 'modal-tavern' && state.lvl < 2) return alert('🔒 Таверна с 2 ур.!');
  if (id === 'modal-shop' && state.lvl < 4) return alert('🔒 Магазин с 4 ур.!');
  if (id === 'modal-guild' && state.lvl < 6) return alert('🔒 Гильдия с 6 ур.!');
  if (id === 'modal-rank' && state.lvl < 5) return alert('🔒 Ранг с 5 ур.!');
  if (id === 'modal-magic' && state.lvl < 8) return alert('🔒 Магия с 8 ур.!');
  if (id === 'modal-backpack') renderInventory();
  if (id === 'modal-char') { activeCharTab = 'character'; switchCharTab('character'); }
  if (id === 'modal-squad') renderSquad();
  if (id === 'modal-tavern' && activeTavernTab === 'recruit') renderTavern();
  if (id === 'modal-guild') renderGuild();
  if (id === 'modal-unlocks') renderUnlocks();
  if (id === 'modal-rank' && typeof renderRank === 'function') renderRank();
  if (id === 'modal-magic' && typeof renderMagic === 'function') renderMagic();
  if (id === 'modal-map' && typeof openWorldMap === 'function') openWorldMap();
  if (id === 'modal-quests' && typeof openQuestList === 'function') openQuestList();
  const m = document.getElementById(id);
  if (m) m.classList.add('active');
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('active');
}

// Старт
processEnergyRegen(true);
updateHUD();
updateAfkUI();
addChat('Система', `Добро пожаловать в Магнолию, ${state.nickname}!`);
