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
