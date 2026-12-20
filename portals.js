// =========================================================================
// ПОРТАЛЫ ЛОКАЦИЙ И АРЕНЫ БОЁВ
// =========================================================================
const PORTALS = {
    magnolia: {
        name: 'Магнолия',
        ico: '🏘️',
        unlockLvl: 1,
        mapPos: { x: 18, y: 55 },          // позиция портала на карте мира (%)
        arenaKey: 'arena_magnolia',
        desc: 'Тихий городок магов'
    },
    clover: {
        name: 'Посёлок Клевер',
        ico: '🍀',
        unlockLvl: 10,
        mapPos: { x: 35, y: 30 },
        arenaKey: 'arena_clover',
        desc: 'Лесная глухомань'
    },
    onibus: {
        name: 'Порт Онибус',
        ico: '⚓',
        unlockLvl: 25,
        mapPos: { x: 58, y: 65 },
        arenaKey: 'arena_onibus',
        desc: 'Шумный морской порт'
    },
    ermina: {
        name: 'Курорт Эрмина',
        ico: '🏖️',
        unlockLvl: 40,
        mapPos: { x: 72, y: 35 },
        arenaKey: 'arena_ermina',
        desc: 'Снежный курорт'
    },
    crocus: {
        name: 'Столица Крокус',
        ico: '🏛️',
        unlockLvl: 60,
        mapPos: { x: 82, y: 55 },
        arenaKey: 'arena_crocus',
        desc: 'Сердце Фиоры'
    },
    tenrou: {
        name: 'Остров Тенру',
        ico: '🌴',
        unlockLvl: 90,
        mapPos: { x: 92, y: 75 },
        arenaKey: 'arena_tenrou',
        desc: 'Священный остров'
    }
};

// Арены боёв — у каждой свой набор врагов
const ARENAS = {
    arena_magnolia: {
        name: 'Окрестности Магнолии',
        bg: 'linear-gradient(180deg,#3a5a2a,#1a2a10)',
        unlockLvl: 1,
        enemies: [
            { id:'m1', name:'Лесной разбойник', ico:'🗡️', lvl:1,  hp:300,   dmgMin:20,  dmgMax:35,  silver:150,  exp:60,   br:15,  drop:'🟢' },
            { id:'m2', name:'Бродячий маг',     ico:'🔥', lvl:3,  hp:700,   dmgMin:45,  dmgMax:70,  silver:300,  exp:140,  br:30,  drop:'🟢' },
            { id:'m3', name:'Главарь банды',    ico:'🪓', lvl:6,  hp:1500,  dmgMin:80,  dmgMax:130, silver:600,  exp:280,  br:55,  drop:'🔵' },
            { id:'m4', name:'Тёмный маг',       ico:'🌑', lvl:10, hp:3200,  dmgMin:150, dmgMax:240, silver:1200, exp:550,  br:110, drop:'🔵' },
            { id:'m5', name:'Призрак Магнолии', ico:'👻', lvl:15, hp:6500,  dmgMin:280, dmgMax:420, silver:2500, exp:1100, br:220, drop:'🟣' }
        ]
    },
    arena_clover: {
        name: 'Лес Клевера',
        bg: 'linear-gradient(180deg,#2d4a20,#0f1f08)',
        unlockLvl: 10,
        enemies: [
            { id:'c1', name:'Волк-оборотень',   ico:'🐺', lvl:10, hp:4500,  dmgMin:200, dmgMax:320, silver:1500, exp:700,  br:140, drop:'🔵' },
            { id:'c2', name:'Древний энту',     ico:'🌳', lvl:14, hp:8000,  dmgMin:320, dmgMax:500, silver:2800, exp:1300, br:240, drop:'🔵' },
            { id:'c3', name:'Ведьма леса',      ico:'🧙‍♀️', lvl:18, hp:13000, dmgMin:480, dmgMax:720, silver:4500, exp:2100, br:380, drop:'🟣' },
            { id:'c4', name:'Хозяин чащи',      ico:'🦌', lvl:22, hp:22000, dmgMin:700, dmgMax:1050,silver:7500, exp:3500, br:600, drop:'🟣' }
        ]
    },
    arena_onibus: {
        name: 'Порт Онибус',
        bg: 'linear-gradient(180deg,#1e3a5f,#0a1a2f)',
        unlockLvl: 25,
        enemies: [
            { id:'o1', name:'Пират-маг',        ico:'🏴‍☠️', lvl:25, hp:28000, dmgMin:900,  dmgMax:1400,silver:9000,  exp:4500, br:800,  drop:'🟣' },
            { id:'o2', name:'Капитан корабля',  ico:'⚓', lvl:30, hp:48000, dmgMin:1400, dmgMax:2100,silver:15000, exp:7500, br:1300, drop:'🟡' },
            { id:'o3', name:'Морской змей',     ico:'🐍', lvl:35, hp:80000, dmgMin:2200, dmgMax:3300,silver:25000, exp:12000,br:2100, drop:'🟡' },
            { id:'o4', name:'Левиафан',         ico:'🐋', lvl:40, hp:140000,dmgMin:3800, dmgMax:5500,silver:42000, exp:20000,br:3500, drop:'🟡' }
        ]
    },
    arena_ermina: {
        name: 'Снега Эрмины',
        bg: 'linear-gradient(180deg,#4a6b8a,#1a2a3f)',
        unlockLvl: 40,
        enemies: [
            { id:'e1', name:'Ледяной голем',    ico:'🧊', lvl:40, hp:180000,dmgMin:5000, dmgMax:7500,silver:55000, exp:26000,br:4500, drop:'🟡' },
            { id:'e2', name:'Снежный дух',      ico:'❄️', lvl:45, hp:280000,dmgMin:7500, dmgMax:11000,silver:85000, exp:40000,br:7000, drop:'🔴' },
            { id:'e3', name:'Властелин вьюги',  ico:'🌨️', lvl:50, hp:450000,dmgMin:11000,dmgMax:16000,silver:130000,exp:60000,br:10500,drop:'🔴' },
            { id:'e4', name:'Дельфа-Убийца',    ico:'⚔️', lvl:55, hp:720000,dmgMin:17000,dmgMax:25000,silver:210000,exp:95000,br:16500,drop:'🔴' }
        ]
    },
    arena_crocus: {
        name: 'Столица Фиоры',
        bg: 'linear-gradient(180deg,#5a3a6a,#2a1a3a)',
        unlockLvl: 60,
        enemies: [
            { id:'cr1', name:'Страж дворца',    ico:'🛡️', lvl:60, hp:950000, dmgMin:22000,dmgMax:33000,silver:280000,exp:125000,br:22000,drop:'🔴' },
            { id:'cr2', name:'Министр магии',   ico:'📜', lvl:68, hp:1500000,dmgMin:34000,dmgMax:50000,silver:450000,exp:200000,br:35000,drop:'🔴' },
            { id:'cr3', name:'Рыцарь-чародей',  ico:'⚜️', lvl:75, hp:2400000,dmgMin:52000,dmgMax:75000,silver:720000,exp:320000,br:55000,drop:'💎' },
            { id:'cr4', name:'Император тьмы',  ico:'👑', lvl:85, hp:4000000,dmgMin:85000,dmgMax:125000,silver:1200000,exp:520000,br:90000,drop:'💎' }
        ]
    },
    arena_tenrou: {
        name: 'Остров Тенру',
        bg: 'linear-gradient(180deg,#6a4a2a,#3a2a10)',
        unlockLvl: 90,
        enemies: [
            { id:'t1', name:'Древний дракон',   ico:'🐲', lvl:90,  hp:5500000, dmgMin:115000,dmgMax:170000,silver:1600000,exp:700000, br:120000,drop:'💎' },
            { id:'t2', name:'Дух Тенру',        ico:'🌟', lvl:100, hp:8500000, dmgMin:175000,dmgMax:260000,silver:2500000,exp:1100000,br:185000,drop:'💎' },
            { id:'t3', name:'Анкселам-тень',    ico:'👁️', lvl:120, hp:14000000,dmgMin:280000,dmgMax:420000,silver:4200000,exp:1800000,br:310000,drop:'💎' },
            { id:'t4', name:'Зеф-Разрушитель',  ico:'💀', lvl:150, hp:25000000,dmgMin:480000,dmgMax:720000,silver:7500000,exp:3200000,br:550000,drop:'💎' }
        ]
    }
};

// Состояние: какие враги побеждены на каких аренах
function ensureArenaState() {
    if (!state.arenaProgress) state.arenaProgress = {};
}

function isEnemyDefeated(arenaKey, enemyId) {
    ensureArenaState();
    return !!(state.arenaProgress[arenaKey] && state.arenaProgress[arenaKey][enemyId]);
}

function markEnemyDefeated(arenaKey, enemyId) {
    ensureArenaState();
    if (!state.arenaProgress[arenaKey]) state.arenaProgress[arenaKey] = {};
    state.arenaProgress[arenaKey][enemyId] = true;
}

function getArenaClearedCount(arenaKey) {
    ensureArenaState();
    const prog = state.arenaProgress[arenaKey] || {};
    return Object.keys(prog).length;
}

// ===== ОТКРЫТИЕ ПОРТАЛА =====
let currentArenaKey = null;

function openPortal(locKey) {
    const portal = PORTALS[locKey];
    if (!portal) return;
    if (state.lvl < portal.unlockLvl) {
        return alert(`🔒 Портал «${portal.name}» откроется на ${portal.unlockLvl} уровне!`);
    }
    currentArenaKey = portal.arenaKey;
    renderArena();
    openModal('modal-arena');
}

function renderArena() {
    const arena = ARENAS[currentArenaKey];
    if (!arena) return;
    const box = document.getElementById('arena-content');
    if (!box) return;

    const cleared = getArenaClearedCount(currentArenaKey);
    const total = arena.enemies.length;
    const allCleared = cleared >= total;

    let html = `
        <div class="arena-header-block" style="background:${arena.bg};">
            <div class="arena-title-big">${arena.name}</div>
            <div class="arena-progress">Прогресс: <b style="color:#5aff89;">${cleared} / ${total}</b>
                ${allCleared ? '<span class="arena-cleared-badge">✨ ЗАЧИЩЕНО</span>' : ''}
            </div>
        </div>
        <div class="arena-enemies-grid">
    `;

    arena.enemies.forEach(en => {
        const defeated = isEnemyDefeated(currentArenaKey, en.id);
        const locked = state.lvl < en.lvl;
        const cls = defeated ? 'arena-enemy defeated' : (locked ? 'arena-enemy locked' : 'arena-enemy');

        html += `
            <div class="${cls}" onclick="${locked || defeated ? '' : `startArenaBattle('${en.id}')`}">
                <div class="ae-ico">${en.ico}</div>
                <div class="ae-name">${en.name}</div>
                <div class="ae-lvl ${locked ? 'locked-lvl' : ''}">
                    ${locked ? `🔒 Ур. ${en.lvl}` : `Ур. ${en.lvl}`}
                    ${defeated ? ' ✅' : ''}
                </div>
                <div class="ae-stats">
                    <div>❤️ ${en.hp.toLocaleString()}</div>
                    <div>⚔️ ${en.dmgMin}-${en.dmgMax}</div>
                </div>
                <div class="ae-rewards">
                    <span>⚪ ${en.silver.toLocaleString()}</span>
                    <span>✨ ${en.exp.toLocaleString()}</span>
                    <span>🏅 ${en.br}</span>
                    <span>${en.drop}</span>
                </div>
                ${!locked && !defeated ? `<button class="btn-gold ae-fight-btn" onclick="event.stopPropagation();startArenaBattle('${en.id}')">⚔️ В бой!</button>` : ''}
                ${locked ? `<div class="ae-lock-msg">Нужен ${en.lvl} ур.</div>` : ''}
                ${defeated ? `<div class="ae-defeated-msg">Побеждён</div>` : ''}
            </div>
        `;
    });

    html += `</div>`;
    box.innerHTML = html;
}

// ===== БОЙ НА АРЕНЕ =====
let arenaBattleEnemy = null;

function startArenaBattle(enemyId) {
    const arena = ARENAS[currentArenaKey];
    const en = arena.enemies.find(e => e.id === enemyId);
    if (!en) return;
    if (state.lvl < en.lvl) return alert(`🔒 Нужен ${en.lvl} уровень!`);
    if (state.stamina < 5) return alert('⚡ Недостаточно энергии!');

    arenaBattleEnemy = en;
    state.stamina -= 5;
    updateHUD();

    // Настраиваем бой через существующую систему
    battle.pMax = state.br;
    battle.pHp = battle.pMax;
    battle.eMax = en.hp;
    battle.eHp = battle.eMax;
    battle.rage = 40;
    battle.frozen = 0;
    battle.active = true;
    battle.busy = false;
    battle.isArenaBattle = true; // флаг, что это бой на арене

    // Рендерим поле боя
    document.getElementById('battle-title').textContent = `Арена: ${en.name}`;
    document.getElementById('stage-bar').innerHTML = `
        <div class="stage-chip active">⚔️ ${en.name} [Ур.${en.lvl}]</div>
        <div class="stage-chip" style="opacity:0.5;">Арена: ${arena.name}</div>
    `;

    let leftHtml = buildPentagramSVG(pentSlotsLeft, '#7fd4ff', '#ffd700') + `<div class="battle-happy">😺</div>`;
    state.squad.forEach((heroKey, idx) => {
        if (!heroKey || state.lvl < slotUnlockLvls[idx]) return;
        const h = heroCatalog.find(x => x.key === heroKey) || heroCatalog[0];
        const p = pentSlotsLeft[idx], isCenter = idx === 5;
        const displayName = h.key === 'zeref' ? state.nickname : h.name;
        const bodyView = h.img ? `<img src="${h.img}" style="width:100%;height:100%;object-fit:contain;">` : h.ico;
        leftHtml += `<div class="bfighter ally ${isCenter ? 'center-hero' : ''}" id="ally-${idx}" style="left:${p.x}%;top:${p.y}%;z-index:${p.z};">
            <div class="bf-tag"><span class="bf-name" style="color:${isCenter ? '#00ffff' : '#fff'}">${displayName}${isCenter ? ' ★' : ''}</span>
            <div class="bf-hp"><div class="bf-hp-in" id="ally-hp-${idx}"></div></div></div>
            <div class="bf-body" style="${h.img ? 'background:transparent;border:none;box-shadow:none;width:54px;height:64px;' : 'background:' + h.color};">${bodyView}</div>
        </div>`;
    });
    document.getElementById('left-zone').innerHTML = leftHtml;

    let rightHtml = buildPentagramSVG(pentSlotsRight, '#ff7777', '#ff33ff');
    rightHtml += `<div class="bfighter enemy" id="enemy-0" style="left:50%;top:50%;z-index:5;">
        <div class="bf-tag"><span class="bf-name">${en.name}</span>
        <div class="bf-hp"><div class="bf-hp-in" id="enemy-hp-0"></div></div></div>
        <div class="bf-body">${en.ico}</div>
    </div>`;
    document.getElementById('right-zone').innerHTML = rightHtml;

    document.getElementById('battle-log').textContent = `Враг: ${en.name} [Ур.${en.lvl}]. В бой!`;
    updateBattleUI();
    closeModal('modal-arena');
    openModal('modal-battle');
}

// Переопределяем finishBattle для поддержки арен
const _origFinishBattle = finishBattle;
finishBattle = function(won) {
    if (battle.isArenaBattle && arenaBattleEnemy) {
        battle.active = false;
        battle.busy = false;
        battle.isArenaBattle = false;
        updateBattleUI();

        if (won) {
            const en = arenaBattleEnemy;
            state.silver += en.silver;
            state.br += en.br;
            state.questWins++;
            gainExp(en.exp);
            state.elementEnergy = (state.elementEnergy || 0) + Math.floor(10 + en.br / 15);

            // Считаем побеждённым
            markEnemyDefeated(currentArenaKey, en.id);

            // Бонус за полную зачистку
            const arena = ARENAS[currentArenaKey];
            const cleared = getArenaClearedCount(currentArenaKey);
            let bonusMsg = '';
            if (cleared >= arena.enemies.length) {
                const bonusSilver = Math.floor(arena.enemies.reduce((s,e)=>s+e.silver,0) * 0.25);
                const bonusBr = Math.floor(arena.enemies.reduce((s,e)=>s+e.br,0) * 0.3);
                state.silver += bonusSilver;
                state.br += bonusBr;
                bonusMsg = `\n✨ БОНУС ЗАЧИСТКИ: +${bonusSilver} ⚪, +${bonusBr} БР!`;
            }

            document.getElementById('battle-log').textContent =
                `ПОБЕДА над ${en.name}! +${en.silver} ⚪, +${en.exp} опыта, +${en.br} БР!${bonusMsg}`;
            addChat('Арена', `⚔️ Победа над «${en.name}»: +${en.silver} ⚪, +${en.exp} опыта, +${en.br} БР!${bonusMsg}`);
        } else {
            document.getElementById('battle-log').textContent = 'Поражение... Прокачайте персонажей и возвращайтесь!';
        }

        arenaBattleEnemy = null;
        updateHUD();
        saveGame();
        return;
    }
    // Обычный бой
    _origFinishBattle(won);
};

// ===== ИНТЕГРАЦИЯ С КАРТОЙ МИРА =====
// Добавляем порталы на карту мира (вызывается при рендере карты)
function injectPortalsToMap() {
    const mapContent = document.getElementById('map-content');
    if (!mapContent) return;

    // Удаляем старые порталы
    mapContent.querySelectorAll('.map-portal').forEach(el => el.remove());

    Object.keys(PORTALS).forEach(key => {
        const p = PORTALS[key];
        const locked = state.lvl < p.unlockLvl;
        const portal = document.createElement('div');
        portal.className = 'map-portal' + (locked ? ' locked' : '');
        portal.style.left = p.mapPos.x + '%';
        portal.style.top = p.mapPos.y + '%';
        portal.innerHTML = `
            <div class="portal-ico">${locked ? '🔒' : '🌀'}</div>
            <div class="portal-name">${p.name}</div>
            ${locked ? `<div class="portal-lock">Ур. ${p.unlockLvl}</div>` : ''}
        `;
        portal.onclick = () => openPortal(key);
        mapContent.appendChild(portal);
    });
}

// Хук на открытие карты
const _origOpenWorldMap = typeof openWorldMap === 'function' ? openWorldMap : null;
if (typeof window.openWorldMap !== 'function') {
    window.openWorldMap = function() {
        openModal('modal-map');
        setTimeout(injectPortalsToMap, 50);
    };
} else {
    window.openWorldMap = function() {
        _origOpenWorldMap();
        setTimeout(injectPortalsToMap, 50);
    };
}
