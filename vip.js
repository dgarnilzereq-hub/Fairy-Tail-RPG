// =========================================================================
// СИСТЕМА VIP УРОВНЕЙ
// =========================================================================
const VIP_LEVELS = [
    { lvl: 0, name: 'VIP0', price: 0, bonusBr: 0, dailySilver: 0, desc: 'Базовый аккаунт' },
    { lvl: 1, name: 'VIP1', price: 100, bonusBr: 50, dailySilver: 1000, desc: '+50 БР, +1000 серебра в день' },
    { lvl: 2, name: 'VIP2', price: 300, bonusBr: 120, dailySilver: 2500, desc: '+120 БР, +2500 серебра в день' },
    { lvl: 3, name: 'VIP3', price: 600, bonusBr: 250, dailySilver: 5000, desc: '+250 БР, +5000 серебра в день' },
    { lvl: 4, name: 'VIP4', price: 1200, bonusBr: 500, dailySilver: 10000, desc: '+500 БР, +10к серебра в день' },
    { lvl: 5, name: 'VIP5', price: 2500, bonusBr: 1000, dailySilver: 20000, desc: '+1000 БР, +20к серебра в день' },
    { lvl: 6, name: 'VIP6', price: 5000, bonusBr: 2000, dailySilver: 40000, desc: '+2000 БР, +40к серебра в день' },
    { lvl: 7, name: 'VIP7', price: 10000, bonusBr: 5000, dailySilver: 80000, desc: '+5000 БР, +80к серебра в день' },
    { lvl: 8, name: 'VIP8', price: 20000, bonusBr: 10000, dailySilver: 150000, desc: '+10к БР, +150к серебра в день' },
    { lvl: 9, name: 'VIP9', price: 40000, bonusBr: 20000, dailySilver: 300000, desc: '+20к БР, +300к серебра в день' },
    { lvl: 10, name: 'VIP10', price: 80000, bonusBr: 50000, dailySilver: 600000, desc: '+50к БР, +600к серебра в день' },
    { lvl: 11, name: 'VIP11', price: 150000, bonusBr: 100000, dailySilver: 1000000, desc: '+100к БР, +1млн серебра в день' },
    { lvl: 12, name: 'VIP12', price: 300000, bonusBr: 200000, dailySilver: 2000000, desc: '+200к БР, +2млн серебра в день' },
    { lvl: 13, name: 'VIP13', price: 600000, bonusBr: 500000, dailySilver: 5000000, desc: '+500к БР, +5млн серебра в день' },
    { lvl: 14, name: 'VIP14', price: 1200000, bonusBr: 1000000, dailySilver: 10000000, desc: '+1млн БР, +10млн серебра в день' },
    { lvl: 15, name: 'VIP15', price: 2500000, bonusBr: 2500000, dailySilver: 25000000, desc: 'МАКСИМУМ: +2.5млн БР, +25млн серебра в день' }
];

function getVipData() {
    return VIP_LEVELS[state.vipLvl] || VIP_LEVELS[0];
}

function openVipMenu() {
    const current = getVipData();
    const next = VIP_LEVELS[state.vipLvl + 1];
    
    let html = `<div style="text-align:center; margin-bottom:10px;">
        <h3 style="color:#ffd700; margin:0;">${current.name}</h3>
        <div style="font-size:10px; color:#aaa;">Текущий уровень</div>
    </div>`;

    if (next) {
        html += `<div class="vip-card">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <b style="color:#fff; font-size:14px;">${next.name}</b>
                <span style="color:#ffd700; font-weight:bold;">💎 ${next.price.toLocaleString()}</span>
            </div>
            <div style="font-size:11px; color:#ccc; margin:4px 0;">${next.desc}</div>
            <button class="btn-gold" style="width:100%;" onclick="buyVip(${next.lvl}, ${next.price})">Повысить до ${next.name}</button>
        </div>`;
    } else {
        html += `<div style="text-align:center; color:#5aff89; padding:10px; border:1px solid #5aff89; border-radius:6px;">🏆 Максимальный VIP достигнут!</div>`;
    }

    // Список всех уровней (для наглядности)
    html += `<div style="margin-top:10px; max-height:150px; overflow-y:auto; border-top:1px solid #444; padding-top:5px;">`;
    VIP_LEVELS.forEach(v => {
        const isCurrent = v.lvl === state.vipLvl;
        html += `<div style="display:flex; justify-content:space-between; padding:3px 0; font-size:10px; ${isCurrent ? 'color:#ffd700; font-weight:bold;' : 'color:#888;'}">
            <span>${v.name}</span>
            <span>${isCurrent ? '✅ Активен' : (v.lvl < state.vipLvl ? 'Пройден' : 'Заблокирован')}</span>
        </div>`;
    });
    html += `</div>`;

    document.getElementById('vip-menu-content').innerHTML = html;
    openModal('modal-vip');
}

function buyVip(lvl, price) {
    if (state.gold < price) return alert(`Нужно ${price.toLocaleString()} 💎 золота!`);
    state.gold -= price;
    state.vipLvl = lvl;
    state.br += VIP_LEVELS[lvl].bonusBr;
    addChat('VIP', `🎉 Поздравляем! Вы получили статус ${VIP_LEVELS[lvl].name}! (+${VIP_LEVELS[lvl].bonusBr} БР)`);
    updateHUD(); saveGame(); openVipMenu(); // Обновить меню
}

function claimVipDaily() {
    const today = new Date().toDateString();
    if (state.vipLastClaim === today) return alert('Награда уже получена сегодня!');
    const vip = getVipData();
    if (vip.dailySilver <= 0) return alert('У вашего VIP уровня нет ежедневной награды.');
    
    state.vipLastClaim = today;
    state.silver += vip.dailySilver;
    addChat('VIP', `🎁 Ежедневная награда ${vip.name}: +${vip.dailySilver.toLocaleString()} ⚪ серебра!`);
    updateHUD(); saveGame();
}
