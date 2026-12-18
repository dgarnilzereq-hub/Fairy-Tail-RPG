// =========================================================================
// ОСНОВНЫЕ СИСТЕМЫ: ПЕРСОНАЖ, ТАВЕРНА, СТРОЙ, БОЙ (С МАГИЕЙ), РЮКЗАК, ИВЕНТЫ
// =========================================================================

// ===== ПЕРСОНАЖ (2 вкладки: Персонаж + Снаряжение) =====
let activeCharTab = 'gear';
function switchCharTab(tab) {
  activeCharTab = tab;
  document.getElementById('tab-char-gear').classList.toggle('active', tab === 'gear');
  document.getElementById('tab-char-roster').classList.toggle('active', tab === 'roster');
  renderChar();
}
function renderChar() {
  document.getElementById('char-summary').textContent = `Ник: ${state.nickname} | Уровень: ${state.lvl}/150 | Опыт: ${state.exp}/${state.nextExp} | БР: ${state.br}`;
  const box = document.getElementById('char-tab-content');
  if (activeCharTab === 'gear') {
    const list = [{ key: 'weapon', name: '⚔️ Меч Огня', bonus: 25 }, { key: 'armor', name: '🛡️ Плащ Гильдии', bonus: 20 }, { key: 'gem', name: '💎 Самоцвет Магии', bonus: 35 }];
    box.innerHTML = `<div class="card-grid">` + list.map(g => {
      const lvl = state.gear[g.key], cost = Math.floor(80 * Math.pow(1.18, lvl - 1)), gain = g.bonus + Math.floor(lvl * 3);
      return `<div class="gear-card"><b>${g.name} (Ур.${lvl})</b><span style="color:#aaa;font-size:10px;">+${gain} БР</span><button class="btn-silver" onclick="upgradeGear('${g.key}',${cost},${gain})">Улучшить (${cost} ⚪)</button></div>`;
    }).join('') + `</div>`;
  } else {
    box.innerHTML = `<div class="char-roster-grid">` + state.ownedHeroes.map(hKey => {
      const h = heroCatalog.find(x => x.key === hKey);
      if (!h) return '';
      const stars = state.heroStars[hKey] || 1, bLvl = state.heroBonusLvls[hKey] || 0;
      const mult = 1 + (stars - 1) * 0.25 + bLvl * 0.1;
      const upCost = 100 + bLvl * 75, inSquad = state.squad.includes(hKey);
      const displayName = hKey === 'zeref' ? state.nickname : h.name;
      const art = h.img ? `<img src="${h.img}">` : `<span class="mage-art-ico">${h.ico}</span>`;
      return `<div class="mage-profile-card"> <div class="mage-profile-top"> <div class="mage-art-box">${art}<span class="rank-badge rank-${h.rank} mage-art-rank">${h.rank}</span></div> <div style="flex:1; min-width:0;"> <b style="color:#ffd700;">${displayName}</b> <span style="color:#facc15; font-size:10px;">★${stars}</span><br> <span style="color:#aaa; font-size:10px;">${h.cls} (+${bLvl})</span> <div style="font-size:10px; color:#8ef542; margin-top:2px;">Ат:${Math.floor(h.matk*mult)} Дух:${Math.floor(h.spirit*mult)} Ловк:${Math.floor(h.agi*mult)}</div> <div class="skill-row" style="margin-top:3px;">${h.skills.map(s =>`<div class="skill-ico">${s}</div>`).join('')}</div> </div> </div> <div style="display:flex; gap:5px;"> <button class="btn-silver" style="flex:1;" onclick="upgradeOwnedHero('${hKey}', ${upCost})">Усилить (${upCost} ⚪)</button> <button class="btn-gold" onclick="closeModal('modal-char'); openModal('modal-squad');">${inSquad ? 'В строю' : 'В строй'}</button> </div> </div>`;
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
  state.br += brGain; addChat('Персонаж', `✨ Маг ${hKey === 'zeref' ? state.nickname : h.name} усилен (+${brGain} БР)!`);
  updateHUD(); renderChar(); saveGame();
}

// ===== ТАВЕРНА (ЭМБЛЕМЫ + АУКЦИОН ЗА ЗОЛОТО + ◀ ▶ СТРАНИЦЫ) =====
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
  const spArt = spHero.img ? `<img src="${spHero.img}">` : `<span style="font-size:48px; position:relative; z-index:1;">${spHero.ico}</span>`;
  const recruitable = heroCatalog.filter(h => h.inTavern && h.stoneType);
  const totalPages = Math.max(1, Math.ceil(recruitable.length / TAVERN_PAGE_SIZE));
  if (tavernPage >= totalPages) tavernPage = totalPages - 1;
  const pageHeroes = recruitable.slice(tavernPage * TAVERN_PAGE_SIZE, (tavernPage + 1) * TAVERN_PAGE_SIZE);
  let cardsHtml = pageHeroes.map(h => {
    const s = stoneInfo[h.stoneType], canBuy = (state.stones[h.stoneType] || 0) >= h.cost, owned = state.ownedHeroes.includes(h.key);
    const art = h.img ? `<img src="${h.img}">` : `<span style="font-size:24px; position:relative; z-index:1;">${h.ico}</span>`;
    return `<div class="tv-hero-card ${canBuy ? 'can-buy' : ''}" onclick="recruitTavernHero('${h.key}')"> <div class="tv-hero-thumb">${art}<span class="rank-badge rank-${h.rank}" style="position:absolute; top:1px; right:4px; z-index:2;">${h.rank}</span></div> <div class="tv-hero-name">${h.name}${owned ? ' ✓' : ''}</div> <div class="tv-hero-cls">${h.cls}</div><div style="font-size:8px; color:#facc15;">Ат: ${h.matk}</div> <div class="tv-hero-cost">${s.ico} ${h.cost}</div> </div>`;
  }).join('');
  for (let i = pageHeroes.length; i < TAVERN_PAGE_SIZE; i++) cardsHtml += `<div class="tv-hero-card empty-slot">✡</div>`;
  document.getElementById('tavern-layout').innerHTML = `<div class="tv-panel"> <div style="text-align:center; font-weight:bold; color:#ffd700; font-size:12px;">✨ Особый маг (Аукцион 🪙)</div> <div class="tv-special-art">${spArt}<span class="rank-badge rank-${spHero.rank}" style="position:absolute; top:4px; right:8px; font-size:18px;">${spHero.rank}</span><span style="position:absolute; bottom:3px; left:6px; font-weight:bold; text-shadow:1px 1px 2px #000; z-index:2;">${spHero.name}</span></div> <div class="tv-stat-box"><div>Маг.Ат: <span style="color:#5aff89;">${spHero.matk}</span> | Дух: <span style="color:#5aff89;">${spHero.spirit}</span></div><div>Ловк: <span style="color:#5aff89;">${spHero.agi}</span> | ${spHero.cls}</div><div class="skill-row" style="margin-top:4px;">${spHero.skills.map(sk =>`<div class="skill-ico">${sk}</div>`).join('')}</div></div> <div class="tv-stat-box"><div>Начальная: <b>${auc.startPrice} 🪙</b> | Моя: <b style="color:#80f3ff;">${auc.myBid} 🪙</b></div><div>Текущая: <b style="color:#ffd700;">${auc.currentPrice} 🪙</b> | <b id="tv-auc-timer" style="color:#ff9f43;">${formatHMS(auc.secondsLeft)}</b></div></div> <div class="bid-grid"><button class="btn-red" onclick="bidSpecialMage(5)">+5 🪙</button><button class="btn-red" onclick="bidSpecialMage(10)">+10 🪙</button><button class="btn-red" onclick="bidSpecialMage(25)">+25 🪙</button><button class="btn-red" onclick="bidSpecialMage(50)">+50 🪙</button></div> <button class="btn-gold" style="font-size:10px;" onclick="claimAuctionNow()" ${auc.myBid >= auc.currentPrice && auc.myBid > 0 ? '' : 'disabled'}>⚡ Забрать карту сейчас</button> </div> <div class="tv-panel" style="min-width:0;"> <div class="stones-bar"><span>🟢 ${state.stones.green}</span><span>🔵 ${state.stones.blue}</span><span>🟣 ${state.stones.purple}</span><span>🟡 ${state.stones.gold}</span><span>🔴 ${state.stones.red}</span></div> <div class="tv-page-indicator"><span>Найм героев за эмблемы</span><b>Стр. ${tavernPage + 1} / ${totalPages}</b></div> <div class="tv-pager-wrap"> <button class="tv-arrow-btn" onclick="changeTavernPage(-1)" ${tavernPage === 0 ? 'disabled' : ''}>◀</button> <div class="tavern-heroes-grid">${cardsHtml}</div> <button class="tv-arrow-btn" onclick="changeTavernPage(1)" ${tavernPage >= totalPages - 1 ? 'disabled' : ''}>▶</button> </div> <div class="guess-box"> <div class="guess-row"> <div><b style="color:#ffd700;">${state.nickname}</b> <span class="rank-badge rank-S">S</span> <span style="font-size:10px; color:#ccc;">| 🪙 ${state.gold} | ⚪ ${state.silver}</span></div> <div style="display:flex; gap:5px; align-items:center;"><span style="font-size:10px; color:#ffd700;">Догадка (50 ⚪):</span><button class="rps-btn" onclick="playGuess('rock')">✊</button><button class="rps-btn" onclick="playGuess('scissors')">✌️</button><button class="rps-btn" onclick="playGuess('paper')">🖐️</button></div> </div> <div class="guess-row"><span style="font-size:10px; color:#8ef542; flex:1;">${lastGuessText}</span><button class="btn-silver" style="font-size:10px;" onclick="playGuess10()">✊×10 (450 ⚪)</button><button class="btn-gold" style="font-size:10px;" onclick="playGuessRankC()">🔥 C/B (150 ⚪)</button></div> </div> </div> <div class="tv-panel"> <div style="text-align:center; font-weight:bold; color:#ffd700; font-size:11px;">Обмен эмблем</div> <div class="exchange-card"><div class="coupon-ico">50%</div><div>+25 🟣 +150 EXP</div><button class="btn-silver" style="width:100%; font-size:10px;" onclick="exchangeStones('blue')">🔵 50</button></div> <div class="exchange-card"><div class="coupon-ico">80%</div><div>+20 🟡 +Камень</div><button class="btn-silver" style="width:100%; font-size:10px;" onclick="exchangeStones('purple')">🟣 50</button></div> <div class="exchange-card"><div class="coupon-ico">100%</div><div>+15 🔴 / Карта S</div><button class="btn-gold" style="width:100%; font-size:10px;" onclick="exchangeStones('gold')">🟡 50</button></div> </div>`;
}
function recruitTavernHero(heroKey) {
  const h = heroCatalog.find(x => x.key === heroKey);
  if (!h || !h.stoneType) return;
  const s = stoneInfo[h.stoneType];
  if ((state.stones[h.stoneType] || 0) < h.cost) return alert(`${h.name} [${h.rank}] (${h.cls})\nАт: ${h.matk}, Дух: ${h.spirit}, Ловк: ${h.agi}\n\nНужно ${h.cost} ${s.ico} (${s.name}).`);
  state.stones[h.stoneType] -= h.cost;
  addItemToBag(makeHeroCardItem(h.key, 1));
  addChat('Таверна', `🃏 Нанята «Карта: ${h.name} [${h.rank}]» (в Рюкзаке)!`);
  saveGame(); renderTavern();
}
function bidSpecialMage(amountGold) {
  const auc = state.auction, newBid = (auc.myBid === 0 ? auc.startPrice : auc.myBid) + amountGold;
  const payNow = auc.myBid === 0 ? (auc.startPrice + amountGold) : amountGold;
  if (state.gold < payNow) return alert(`Для этой ставки нужно ${payNow} 🪙 золота!`);
  state.gold -= payNow; auc.myBid = newBid;
  if (auc.myBid > auc.currentPrice) auc.currentPrice = auc.myBid;
  if (auc.currentPrice < auc.rivalTarget && Math.random() < 0.55) { auc.currentPrice += 5; addChat('Аукцион', `Конкурент перебил цену до ${auc.currentPrice} 🪙!`); }
  else addChat('Аукцион', `Ставка принята: ${auc.myBid} 🪙 (лидируете)!`);
  updateHUD(); saveGame(); renderTavern();
}
function claimAuctionNow() {
  if (state.auction.myBid < state.auction.currentPrice || state.auction.myBid <= 0) return alert('Перебейте текущую цену!');
  finishAuctionRound(true);
}
function finishAuctionRound(forced = false) {
  const auc = state.auction, pool = getAuctionPool();
  if (auc.myBid >= auc.currentPrice && auc.myBid > 0) {
    const wonHero = heroCatalog.find(x => x.key === auc.heroKey) || pool[0];
    addItemToBag(makeHeroCardItem(wonHero.key, 1));
    addChat('Аукцион', `🏆 Особый маг «${wonHero.name} [${wonHero.rank}]» выигран за золото (в Рюкзаке)!`);
  } else if (forced) return;
  else if (auc.myBid > 0) { state.gold += auc.myBid; addChat('Аукцион', `Ставка перебита — возвращено ${auc.myBid} 🪙.`); }
  const nextHero = pool[(pool.findIndex(x => x.key === auc.heroKey) + 1) % pool.length];
  state.auction = createAuctionState(nextHero);
  updateHUD(); saveGame();
  if (document.getElementById('modal-tavern').classList.contains('active')) renderTavern();
}
function playGuess(choice) {
  if (state.silver < 50) return alert('Нужно 50 серебра!');
  state.silver -= 50;
  const opts = ['rock', 'scissors', 'paper'], names = { rock: '✊', scissors: '✌️', paper: '🖐️' }, bot = opts[Math.floor(Math.random() * 3)];
  if (choice === bot) { state.stones.green += 12; lastGuessText = `Ничья (${names[bot]}): +12 🟢`; }
  else if ((choice === 'rock' && bot === 'scissors') || (choice === 'scissors' && bot === 'paper') || (choice === 'paper' && bot === 'rock')) {
    const g = 25 + Math.floor(Math.random() * 16), b = Math.random() < 0.35 ? 10 : 0;
    state.stones.green += g; state.stones.blue += b; lastGuessText = `Победа (${names[bot]}): +${g} 🟢${b ? ` +${b} 🔵` : ''}!`;
  } else { state.stones.green += 6; lastGuessText = `Проигрыш (${names[bot]}): +6 🟢.`; }
  updateHUD(); saveGame(); renderTavern();
}
function playGuess10() {
  if (state.silver < 450) return alert('Нужно 450 серебра!');
  state.silver -= 450; let g = 0, b = 0, p = 0;
  for (let i = 0; i < 10; i++) {
    const r = Math.random();
    if (r < 0.45) { g += 28; if (Math.random() < 0.4) b += 8; } else if (r < 0.75) g += 12; else g += 6;
    if (Math.random() < 0.12) p += 5;
  }
  state.stones.green += g; state.stones.blue += b; state.stones.purple += p;
  lastGuessText = `10 игр: +${g} 🟢, +${b} 🔵${p ? `, +${p} 🟣` : ''}!`;
  updateHUD(); saveGame(); renderTavern();
}
function playGuessRankC() {
  if (state.silver < 150) return alert('Нужно 150 серебра!');
  state.silver -= 150;
  if (Math.random() < 0.55) { state.stones.blue += 18; state.stones.purple += 8; lastGuessText = 'Победа (C/B): +18 🔵 и +8 🟣!'; }
  else { state.stones.blue += 5; lastGuessText = 'Утешительно: +5 🔵.'; }
  updateHUD(); saveGame(); renderTavern();
}
function exchangeStones(type) {
  if (type === 'blue') {
    if (state.stones.blue < 50) return alert('Нужно 50 🔵!');
    state.stones.blue -= 50; state.stones.purple += 25; gainExp(150); addChat('Обмен', '🔵 50 → +25 🟣 и +150 опыта!');
  } else if (type === 'purple') {
    if (state.stones.purple < 50) return alert('Нужно 50 🟣!');
    state.stones.purple -= 50; state.stones.gold += 20;
    addItemToBag({ id: 2, name: "Камень магии", qty: 1, cls: "Материал", skill: "Даёт +60 БР.", usable: "Усилить (+60 БР)" });
    addChat('Обмен', '🟣 50 → +20 🟡 и Камень магии!');
  } else if (type === 'gold') {
    if (state.stones.gold < 50) return alert('Нужно 50 🟡!');
    state.stones.gold -= 50;
    if (Math.random() < 0.5) { state.stones.red += 15; addChat('Обмен', '🟡 50 → +15 🔴 красных эмблем!'); }
    else {
      const sPool = heroCatalog.filter(h => h.rank === 'S');
      const picked = sPool[Math.floor(Math.random() * sPool.length)] || heroCatalog[0];
      addItemToBag(makeHeroCardItem(picked.key, 1));
      addChat('Обмен', `🟡 50 → «Карта: ${picked.name} [${picked.rank}]» (в Рюкзаке)!`);
    }
  }
  updateHUD(); saveGame(); renderTavern();
}

// ===== ПЕНТАГРАММА (СТРОЙ) =====
const pentSlotsLeft = [{ x: 34.8, y: 27, z: 1 }, { x: 76.3, y: 34, z: 2 }, { x: 81.5, y: 71, z: 5 }, { x: 43.1, y: 87.4, z: 6 }, { x: 14.3, y: 59, z: 3 }, { x: 50, y: 56, z: 4 }];
const pentSlotsRight = pentSlotsLeft.map(s => ({ x: 100 - s.x, y: s.y, z: s.z }));
function buildPentagramSVG(slots, colorOuter, colorCenter) {
  const pts = slots.slice(0, 5).map(p => `${p.x * 3},${p.y * 2}`), c = slots[5];
  const starPath = `M ${pts[0]} L ${pts[2]} L ${pts[4]} L ${pts[1]} L ${pts[3]} Z`;
  const rings = slots.slice(0, 5).map(p => `<ellipse cx="${p.x * 3}" cy="${p.y * 2}" rx="20" ry="12" fill="rgba(120,220,255,0.10)" stroke="${colorOuter}" stroke-width="1.6"/>`).join('');
  return `<svg class="battle-pentagram-svg" viewBox="0 0 300 200" preserveAspectRatio="none"><ellipse cx="${c.x * 3}" cy="${c.y * 2}" rx="118" ry="70" fill="rgba(255,215,0,0.04)" stroke="${colorOuter}" stroke-width="1.8" stroke-dasharray="6 4"/><path d="${starPath}" fill="none" stroke="${colorOuter}" stroke-width="1.5" opacity="0.8"/>${rings}<ellipse cx="${c.x * 3}" cy="${c.y * 2}" rx="25" ry="15" fill="rgba(255,215,0,0.16)" stroke="${colorCenter}" stroke-width="2.2"/></svg>`;
}
let pickedHeroForSquad = 'zeref';
function renderSquad() {
  if (!state.ownedHeroes.includes(pickedHeroForSquad)) pickedHeroForSquad = state.ownedHeroes[0] || 'zeref';
  document.getElementById('pent-lvl').textContent = state.pentagramLvl;
  document.getElementById('pent-bonus').textContent = `+${(state.pentagramLvl - 1) * 8}%`;
  const pentCost = Math.floor(150 * Math.pow(1.25, state.pentagramLvl - 1)), pentBtn = document.getElementById('btn-up-pent');
  pentBtn.disabled = state.lvl < 5;
  pentBtn.textContent = state.lvl < 5 ? '🔒 Улучшение с 5 ур.' : `✡️ Улучшить (${pentCost} ⚪)`;
  let html = buildPentagramSVG(pentSlotsLeft, '#7fd4ff', '#ffd700');
  pentSlotsLeft.forEach((slot, idx) => {
    const reqLvl = slotUnlockLvls[idx], unlocked = state.lvl >= reqLvl, h = heroCatalog.find(x => x.key === state.squad[idx]);
    const displayName = !h ? 'Пусто' : (h.key === 'zeref' ? state.nickname : h.name), isCenter = idx === 5;
    html += `<div class="pent-slot ${isCenter ? 'center-slot' : ''} ${!unlocked ? 'locked-slot' : ''}" style="left:${slot.x}%; top:${slot.y}%; z-index:${slot.z};" onclick="placeHeroInSlot(${idx})"><b>${unlocked ? displayName : '🔒 Закрыто'}</b><span>${unlocked ? (isCenter ? '★ ЦЕНТР (+25%)' : 'Слот ' + (idx + 1)) : 'Ур. ' + reqLvl}</span></div>`;
  });
  document.getElementById('pentagram-editor').innerHTML = html;
  document.getElementById('hero-pool').innerHTML = state.ownedHeroes.map(hKey => {
    const h = heroCatalog.find(x => x.key === hKey); if (!h) return '';
    const usedIdx = state.squad.indexOf(h.key), label = h.key === 'zeref' ? state.nickname : h.name, stars = state.heroStars[h.key] || 1;
    return `<div class="hero-pick ${pickedHeroForSquad === h.key ? 'active-pick' : ''}" onclick="selectPoolHero('${h.key}')"><div><b>${h.ico} ${label}</b> <span class="rank-badge rank-${h.rank}">[${h.rank}]</span> <span style="color:#facc15;">★${stars}</span><br><span style="color:#aaa;">${h.cls}</span></div><span style="color:${usedIdx >= 0 ? '#5aff89' : '#ffd700'};">${usedIdx === 5 ? 'В центре' : (usedIdx >= 0 ? 'Слот ' + (usedIdx + 1) : 'Выбрать')}</span></div>`;
  }).join('');
}
function selectPoolHero(key) { pickedHeroForSquad = key; renderSquad(); }
function placeHeroInSlot(slotIdx) {
  const reqLvl = slotUnlockLvls[slotIdx];
  if (state.lvl < reqLvl) return alert(`Этот слот откроется на ${reqLvl} уровне!`);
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
  addChat('Строй', `✡️ Пентаграмма Ур.${state.pentagramLvl} (+45 БР)!`);
  updateHUD(); renderSquad(); saveGame();
}

// ===== БАР, ГИЛЬДИЯ, МАГАЗИН, ИВЕНТЫ =====
function tavernAction(type) {
  if (type === 'eat') { if (state.silver < 80) return alert('Нужно 80 ⚪!'); state.silver -= 80; state.stamina += 40; gainExp(35); addChat('Таверна', `🍖 +40⚡ (всего ${state.stamina}) и +35 опыта!`); }
  else if (type === 'buff') { if (state.silver < 150) return alert('Нужно 150 ⚪!'); state.silver -= 150; state.tavernBuffTurns += 3; addChat('Таверна', '🔥 Эль: +25% урона на 3 боя!'); }
  else if (type === 'exp') { if (state.silver < 120) return alert('Нужно 120 ⚪!'); state.silver -= 120; gainExp(80); addChat('Таверна', '📖 +80 опыта!'); }
  updateHUD(); saveGame();
}
function renderGuild() { document.getElementById('guild-info').textContent = `Уровень гильдии: ${state.guild.lvl} | Опыт: ${state.guild.xp} / ${state.guild.nextXp}`; }
function donateGuild(costSilver, guildXp, brGain) {
  if (state.silver < costSilver) return alert('Недостаточно серебра!');
  state.silver -= costSilver; state.br += brGain; state.guild.xp += guildXp;
  while (state.guild.xp >= state.guild.nextXp) { state.guild.xp -= state.guild.nextXp; state.guild.lvl++; state.guild.nextXp = Math.floor(state.guild.nextXp * 1.4); state.br += 50; addChat('Гильдия', `🏰 Ур.${state.guild.lvl} (+50 БР)!`); }
  updateHUD(); renderGuild(); saveGame();
}
function buyShop(what, costGold) {
  if (state.gold < costGold) return alert('Недостаточно золота!');
  state.gold -= costGold;
  if (what === 'stamina') { state.stamina += 100; addChat('Магазин', `⚡ +100 энергии (всего ${state.stamina})!`); }
  else if (what === 'energy_card') { addItemToBag({ id: 6, name: "Карта энергии", qty: 1, cls: "Особый ресурс", skill: "Прибавляет +50 энергии без лимита.", usable: "Пополнить (+50 ⚡)" }); addChat('Магазин', '🔋 Карта энергии (в Рюкзаке)!'); }
  else if (what === 'rename') { addItemToBag({ id: 5, name: "Карта смены имени", qty: 1, cls: "Особый предмет", skill: "Смена никнейма.", usable: "Сменить никнейм" }); addChat('Магазин', '🪪 Карта смены имени (в Рюкзаке)!'); }
  else if (what === 'scroll') { addItemToBag({ id: 3, name: "Свиток опыта", qty: 1, cls: "Расходник", skill: "+150 опыта.", usable: "Использовать (+150 опыта)" }); addChat('Магазин', '📜 Свиток опыта (в Рюкзаке)!'); }
  else if (what === 'stone') { addItemToBag({ id: 2, name: "Камень магии", qty: 1, cls: "Материал", skill: "+60 БР.", usable: "Усилить (+60 БР)" }); addChat('Магазин', '💎 Камень магии (в Рюкзаке)!'); }
  updateHUD(); saveGame();
}
function claimDaily() {
  if (state.dailyDone) return alert('Уже забрано сегодня!');
  state.dailyDone = true; state.gold += 25; state.silver += 200;
  addChat('Ивент', '🎁 Дневной вход: +25 🪙 и +200 ⚪!'); updateHUD(); saveGame();
}
function playDragonEvent() {
  if (state.lvl < 8) return alert('🔒 С 8 уровня!');
  if (state.gold < 20) return alert('Нужно 20 🪙!');
  state.gold -= 20; const r = Math.random();
  if (r < 0.25) { state.silver += 600; addChat('Клад Дракона', '💎 +600 ⚪!'); }
  else if (r < 0.48) { addItemToBag({ id: 6, name: "Карта энергии", qty: 2, cls: "Особый ресурс", skill: "+50⚡ без лимита.", usable: "Пополнить (+50 ⚡)" }); addChat('Клад Дракона', '🔋 2 Карты энергии!'); }
  else if (r < 0.72) { const pool = heroCatalog.filter(h => h.inEvent); const h = pool[Math.floor(Math.random() * pool.length)] || heroCatalog[0]; addItemToBag(makeHeroCardItem(h.key, 1)); addChat('Клад Дракона', `🃏 «Карта: ${h.name} [${h.rank}]»!`); }
  else if (r < 0.90) { state.br += 90; addChat('Клад Дракона', '🔥 +90 БР!'); }
  else { addItemToBag({ id: 5, name: "Карта смены имени", qty: 1, cls: "Особый предмет", skill: "Смена ника.", usable: "Сменить никнейм" }); addChat('Клад Дракона', '🪪 Карта смены имени!'); }
  updateHUD(); saveGame();
}
function playHeroEventSummon() {
  if (state.lvl < 8) return alert('🔒 С 8 уровня!');
  if (state.gold < 45) return alert('Нужно 45 🪙!');
  state.gold -= 45;
  const pool = heroCatalog.filter(h => h.inEvent);
  const h = pool[Math.floor(Math.random() * pool.length)] || heroCatalog[0];
  addItemToBag(makeHeroCardItem(h.key, 1));
  addChat('Ивент-призыв', `🌟 Выпала «Карта: ${h.name} [${h.rank}]» (в Рюкзаке)!`);
  updateHUD(); saveGame();
}
function playBlessingEvent() {
  if (state.lvl < 8) return alert('🔒 С 8 уровня!');
  if (state.gold < 30) return alert('Нужно 30 🪙!');
  state.gold -= 30; state.br += 120; gainExp(300);
  addChat('Ивент', '✨ Благословение: +120 БР и +300 опыта!'); updateHUD(); saveGame();
}
function renderUnlocks() {
  document.getElementById('unlocks-list').innerHTML = levelMilestones.map(m => {
    const done = state.lvl >= m.lvl;
    return `<div class="unlock-row ${done ? 'done' : ''}"><div><b>${done ? '✅' : '🔒'} Ур. ${m.lvl} — ${m.title}</b><br><span style="color:#ccc;">${m.desc}</span></div><span style="color:${done ? '#5aff89' : '#ffd700'}; font-weight:bold;">${done ? 'Открыто' : 'Скоро'}</span></div>`;
  }).join('');
}

// ===== БОЙ С ИНТЕГРАЦИЕЙ МАГИИ =====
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
  let leftHtml = buildPentagramSVG(pentSlotsLeft, '#7fd4ff', '#ffd700') + `<div class="battle-happy">😺</div>`;
  state.squad.forEach((heroKey, idx) => {
    if (!heroKey || state.lvl < slotUnlockLvls[idx]) return;
    const h = heroCatalog.find(x => x.key === heroKey) || heroCatalog[0], p = pentSlotsLeft[idx], isCenter = idx === 5;
    const displayName = h.key === 'zeref' ? state.nickname : h.name;
    const bodyView = h.img ? `<img src="${h.img}" style="width:100%; height:100%; object-fit:contain;">` : h.ico;
    leftHtml += `<div class="bfighter ally ${isCenter ? 'center-hero' : ''}" id="ally-${idx}" style="left:${p.x}%; top:${p.y}%; z-index:${p.z};"><div class="bf-tag"><span class="bf-name" style="color:${isCenter ? '#00ffff' : '#fff'}">${displayName}${isCenter ? ' ★' : ''}</span><div class="bf-hp"><div class="bf-hp-in" id="ally-hp-${idx}"></div></div></div><div class="bf-body" style="${h.img ? 'background:transparent; border:none; box-shadow:none; width:54px; height:64px;' : 'background:' + h.color};">${bodyView}</div></div>`;
  });
  document.getElementById('left-zone').innerHTML = leftHtml;
  let rightHtml = buildPentagramSVG(pentSlotsRight, '#ff7777', '#ff33ff');
  stage.enemies.forEach((en, idx) => {
    const p = pentSlotsRight[en.slot];
    rightHtml += `<div class="bfighter enemy" id="enemy-${idx}" style="left:${p.x}%; top:${p.y}%; z-index:${p.z};"><div class="bf-tag"><span class="bf-name">${en.name}</span><div class="bf-hp"><div class="bf-hp-in" id="enemy-hp-${idx}"></div></div></div><div class="bf-body">${en.ico}</div></div>`;
  });
  document.getElementById('right-zone').innerHTML = rightHtml;
  document.getElementById('battle-log').textContent = `Враг: ${stage.name}. В бой!`;
  updateBattleUI();
}
function updateBattleUI() {
  const pPct = Math.max(0, (battle.pHp / battle.pMax) * 100), ePct = Math.max(0, (battle.eHp / battle.eMax) * 100);
  document.getElementById('hp-left-bar').style.width = pPct + '%';
  document.getElementById('hp-left-text').textContent = `${Math.max(0, battle.pHp)} / ${battle.pMax}`;
  document.getElementById('hp-right-bar').style.width = ePct + '%';
  document.getElementById('hp-right-text').textContent = `${Math.max(0, battle.eHp)} / ${battle.eMax}`;
  document.querySelectorAll('[id^="ally-hp-"]').forEach(el => el.style.width = pPct + '%');
  document.querySelectorAll('[id^="enemy-hp-"]').forEach(el => el.style.width = ePct + '%');
  document.getElementById('rage-bar').style.width = Math.min(100, battle.rage) + '%';
  document.getElementById('rage-text').textContent = `Очки магии: ${Math.min(100, battle.rage)} / 100`;
  document.getElementById('btn-ult').disabled = !battle.active || battle.rage < 100 || battle.busy;
  document.getElementById('btn-atk').disabled = !battle.active || battle.busy;
  document.getElementById('btn-skip').disabled = !battle.active || battle.busy;
}
function spawnDmg(text, isRight) {
  const el = document.createElement('div');
  el.className = 'dmg-float'; el.textContent = text;
  el.style.left = isRight ? '72%' : '22%'; el.style.top = (30 + Math.random() * 25) + '%';
  if (!isRight) el.style.color = '#ff5252';
  document.getElementById('battle-field').appendChild(el);
  setTimeout(() => el.remove(), 850);
}

// ===== НОВАЯ ФУНКЦИЯ DO TURN С МАГИЕЙ =====
function doTurn(isUlt) {
  if (!battle.active || battle.busy) return;
  const stage = battleStages[state.bossStage] || battleStages[0];
  battle.busy = true; updateBattleUI();

  // 1. Читаем навыки центрального героя
  const centerKey = state.squad[5];
  const skills = (centerKey && typeof ensureHeroSkills === 'function') ? ensureHeroSkills(centerKey) : null;
  
  let spellBonus = 0;
  let spellEffect = null; 
  let spellName = '';
  let spellIco = '';

  // 2. Базовый урон отряда
  const activeCount = state.squad.filter((k, i) => k && state.lvl >= slotUnlockLvls[i]).length || 1;
  const centerBonus = (state.lvl >= 20 && state.squad[5]) ? 1.25 : 1.0;
  const pentBonus = 1 + (state.pentagramLvl - 1) * 0.08;
  const tavernBonus = state.tavernBuffTurns > 0 ? 1.25 : 1.0;
  const base = Math.floor(state.br * (0.45 + activeCount * 0.08) * centerBonus * pentBonus * tavernBonus);

  // 3. Применяем магию
  if (isUlt) {
    if (skills && skills.ult) {
      const sp = SPELL_CATALOG.find(x => x.id === skills.ult.id);
      if (sp) {
        spellBonus += sp.base + (skills.ult.lv * 150);
        spellName = sp.name;
        spellIco = sp.ico;
        if (sp.id === 'ultsky' || sp.id === 'ultroar') spellEffect = 'freeze'; 
      }
    }
    if (spellBonus === 0) spellBonus = Math.floor(base * 1.1); 
  } else {
    let bestSlot = null;
    ['r1', 'r2', 'r3'].forEach(key => {
      if (skills && skills[key]) {
        const sp = SPELL_CATALOG.find(x => x.id === skills[key].id);
        if (sp && (!bestSlot || (sp.base + skills[key].lv * 40) > bestSlot.dmg)) {
          bestSlot = { sp, lv: skills[key].lv, dmg: sp.base + skills[key].lv * 40, key };
        }
      }
    });

    if (bestSlot) {
      spellBonus += bestSlot.dmg;
      spellName = bestSlot.sp.name;
      spellIco = bestSlot.sp.ico;
      if (bestSlot.sp.id === 'icestorm' || bestSlot.sp.id === 'bolt') spellEffect = 'freeze';
      if (bestSlot.sp.id === 'windblade' || bestSlot.sp.id === 'rockfist') spellEffect = 'stun';
    }
    spellBonus += Math.floor(base * (0.9 + Math.random() * 0.25));
  }

  const totalDmg = Math.floor(spellBonus);
  battle.eHp -= totalDmg;

  // 4. Визуализация
  const bossBody = document.querySelector('#enemy-0 .bf-body');
  const bossIco = stage.enemies[0].ico;
  const atk = document.querySelector('.bfighter.ally');
  if (atk) { atk.classList.add('attacking'); setTimeout(() => atk.classList.remove('attacking'), 220); }

  if (isUlt) {
    battle.rage = 0;
    spawnDmg(`${spellIco} -${totalDmg}!`, true);
    addChat('Бой', `⚡ УЛЬТА «${spellName}» нанесла ${totalDmg} урона!`);
  } else {
    battle.rage = Math.min(100, battle.rage + 35);
    spawnDmg(`-${totalDmg}`, true);
    if (spellName) addChat('Бой', `✨ Навык «${spellName}» (+${spellBonus} урона к базе)`);
    else addChat('Бой', `⚔️ Обычная атака отряда (-${totalDmg})`);
  }

  updateBattleUI();
  if (battle.eHp <= 0) { finishBattle(true); return; }

  setTimeout(() => {
    if (battle.frozen > 0) {
      battle.frozen--;
      if (bossBody) bossBody.innerHTML = bossIco;
      document.getElementById('battle-log').textContent = `Враг заморожен и пропускает ход!`;
    } else {
      // Шанс оглушения при обычной атаке
      let enemyMissed = false;
      if (spellEffect === 'stun' && Math.random() < 0.15) {
        enemyMissed = true;
        document.getElementById('battle-log').textContent = `Враг оглушен и промахнулся!`;
      }

      if (!enemyMissed) {
        const eDmg = Math.floor(stage.dmgMin + Math.random() * (stage.dmgMax - stage.dmgMin));
        battle.pHp -= eDmg;
        const enEl = document.getElementById('enemy-0');
        if (enEl) { enEl.classList.add('attacking'); setTimeout(() => enEl.classList.remove('attacking'), 220); }
        spawnDmg(`-${eDmg}`, false);
        document.getElementById('battle-log').textContent = `Отряд нанёс ${totalDmg}! Враг ответил на ${eDmg}.`;
      }
      
      // Применяем заморозку после хода врага (если не пропустил)
      if (spellEffect === 'freeze' && !enemyMissed) {
        battle.frozen = 1;
        if (bossBody) bossBody.innerHTML = `${bossIco}<div class="frozen-ice">❄️</div>`;
      }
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
    state.silver += stage.silver; state.br += stage.br; state.questWins++; gainExp(stage.exp);
    if (typeof ensureCharState === 'function') ensureCharState();
    state.reputation = (state.reputation || 0) + 50;
    state.elementEnergy = (state.elementEnergy || 0) + 30;
    let dropMsg = '';
    if (Math.random() < 0.25) {
      const mk = ['storm', 'tear', 'heart', 'core'][Math.floor(Math.random() * 4)];
      state.mats = state.mats || { storm: 0, tear: 0, heart: 0, core: 0 };
      state.mats[mk] = (state.mats[mk] || 0) + 1;
      dropMsg = ` 📦 +${(typeof PROMO_MATS !== 'undefined' ? PROMO_MATS[mk].name : mk)}`;
    }
    document.getElementById('battle-log').textContent = `ПОБЕДА! +${stage.silver} ⚪, +${stage.exp} опыта, +${stage.br} БР, +50 репутации, +30 стихий!`;
    addChat('Бой', `Победа над «${stage.name}»: +${stage.silver} ⚪, +${stage.exp} опыта, +${stage.br} БР, +50 репутации, +30 ⚡ стихий.${dropMsg}`);
  } else document.getElementById('battle-log').textContent = 'Поражение... Прокачайте шмот или пентаграмму!';
  updateHUD(); saveGame();
}

// ===== МОДАЛЬНЫЕ ОКНА И ЗАПУСК =====
function openModal(id) {
  if (id === 'modal-tavern' && state.lvl < 2) return alert('🔒 Таверна откроется на 2 уровне!');
  if (id === 'modal-shop' && state.lvl < 4) return alert('🔒 Магазин за золото откроется на 4 уровне!');
  if (id === 'modal-guild' && state.lvl < 6) return alert('🔒 Гильдия откроется на 6 уровне!');
  if (id === 'modal-backpack') renderInventory();
  if (id === 'modal-char') renderChar();
  if (id === 'modal-squad') renderSquad();
  if (id === 'modal-tavern' && activeTavernTab === 'recruit') renderTavern();
  if (id === 'modal-guild') renderGuild();
  if (id === 'modal-unlocks') renderUnlocks();
  document.getElementById(id).classList.add('active');
}
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
processEnergyRegen(true);
updateHUD();
updateAfkUI();
