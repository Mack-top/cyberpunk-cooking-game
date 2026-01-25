import { CombatSystem, EscortSystem, CombatEntity, EscortMission } from './combat-escort-system';
import { DifficultyManager } from './difficulty-manager';

// Mock DifficultyManager
jest.mock('./difficulty-manager', () => ({
    DifficultyManager: {
        getInstance: jest.fn().mockReturnValue({
            getDifficultyModifiers: jest.fn().mockReturnValue({
                statMultiplier: 1,
                aiAggression: 0.5,
                dropRateMultiplier: 1,
                eventChance: 0
            }),
            recordBattleResult: jest.fn()
        })
    }
}));

// Mock Math.random to make tests deterministic
const mockRandom = jest.spyOn(Math, 'random');

describe('CombatSystem', () => {
    let combatSystem: CombatSystem;
    let player: CombatEntity;
    let enemy: CombatEntity;

    beforeEach(() => {
        combatSystem = new CombatSystem();

        // 初始化测试实体
        player = {
            id: 'player1',
            name: 'Player',
            level: 10,
            type: 'player',
            health: 100, maxHealth: 100,
            shield: 50, maxShield: 50,
            energy: 100, maxEnergy: 100,
            attack: 20, defense: 5, speed: 20, // 速度快，先手
            actionGauge: 0, maxActionGauge: 100,
            accuracy: 100, evasion: 0, criticalRate: 0, criticalDamage: 150,
            abilities: [
                {
                    id: 'skill1', name: 'Hit', description: '', type: 'attack',
                    energyCost: 20, cooldown: 2, currentCooldown: 0,
                    damage: 40, targetType: '单体敌人', icon: ''
                }
            ],
            buffs: [], debuffs: []
        };

        enemy = {
            id: 'enemy1',
            name: 'Enemy',
            level: 10,
            type: 'enemy',
            health: 100, maxHealth: 100,
            shield: 0, maxShield: 0,
            energy: 100, maxEnergy: 100,
            attack: 15, defense: 0, speed: 10, // 速度慢，后手
            actionGauge: 0, maxActionGauge: 100,
            accuracy: 100, evasion: 0, criticalRate: 0, criticalDamage: 150,
            abilities: [],
            buffs: [], debuffs: []
        };

        mockRandom.mockReturnValue(0); // 初始行动条为0
    });

    afterEach(() => {
        mockRandom.mockClear();
    });

    test('should initialize combat and apply difficulty modifiers', () => {
        combatSystem.initializeCombat([player], [enemy]);

        // 验证 DifficultyManager 被调用
        expect(DifficultyManager.getInstance().getDifficultyModifiers).toHaveBeenCalled();

        // 验证行动者 (Player speed 20 vs Enemy speed 10, Player will reach 100 first)
        expect(combatSystem.getCurrentEntity()?.id).toBe('player1');
        expect(combatSystem.getCurrentEntity()?.actionGauge).toBe(100);
    });

    test('should deal correct damage with normal attack', () => {
        combatSystem.initializeCombat([player], [enemy]);

        // 玩家攻击 (20 攻击 - 0 防御 = 20 伤害)
        const logs = combatSystem.performAttack('player1', 'enemy1');

        // 验证伤害
        const targetEnemy = combatSystem.getEnemyTeam()[0];
        expect(targetEnemy.health).toBe(80); // 100 - 20
        expect(logs[0].damage).toBe(20);
    });

    test('should reduce shield before health', () => {
        combatSystem.initializeCombat([player], [enemy]);

        // 敌人攻击玩家 (15 攻击 vs 5)
        // 玩家防御 5 => 实际伤害 10
        combatSystem.performAttack('enemy1', 'player1');

        const targetPlayer = combatSystem.getPlayerTeam()[0];
        expect(targetPlayer.shield).toBe(40); // 50 - 10
        expect(targetPlayer.health).toBe(100); // 生命值未变
    });

    test('should handle abilities: consume energy and apply cooldown', () => {
        combatSystem.initializeCombat([player], [enemy]);

        // 使用技能
        combatSystem.performAttack('player1', 'enemy1', 'skill1');

        const actor = combatSystem.getPlayerTeam()[0];
        const target = combatSystem.getEnemyTeam()[0];

        // 验证能量消耗
        expect(actor.energy).toBe(80); // 100 - 20

        // 验证技能冷却
        expect(actor.abilities[0].currentCooldown).toBe(2);

        // 验证伤害 (40 基础伤害 - 0 防御 = 40)
        expect(target.health).toBe(60); // 100 - 40
    });

    test('should handle Action Gauge transitions on nextTurn', () => {
        combatSystem.initializeCombat([player], [enemy]);

        // 当前是玩家 (Gauge=100)
        expect(combatSystem.getCurrentEntity()?.id).toBe('player1');

        // 调用 nextTurn() -> 玩家重置为0 -> 推进时间
        // 因为玩家速度快(20)，每tick玩家+20，敌人+10。
        // 5个tick后玩家又达到100。敌人只到50。
        combatSystem.nextTurn();
        expect(combatSystem.getCurrentEntity()?.id).toBe('player1');
    });

    test('should allow enemy to take turn if player is slower', () => {
        player.speed = 5; // 玩家变慢
        combatSystem.initializeCombat([player], [enemy]);

        // 初始：两者都是0。
        // 每tick：玩家+5, 敌人+10。
        // 10个tick后：敌人100，玩家50。
        expect(combatSystem.getCurrentEntity()?.id).toBe('enemy1');
    });

    test('should apply environmental damage', () => {
        combatSystem.initializeCombat([player], [enemy], '极端酸雨');

        // 极端酸雨每回合会对当前行动者造成伤害 (根据代码逻辑，或者是整体相位)
        // 运行多次回合
        for (let i = 0; i < 10; i++) combatSystem.nextTurn();

        // 检查是否有由于酸雨导致的血量下降
        const p = combatSystem.getPlayerTeam()[0];
        expect(p.health).toBeLessThan(100);
    });

    test('should trigger monster evolution', () => {
        // 设置一个很容易进化的场景 (或者 mock MONSTER_DATABASE，但在 jest 环境下直接控制 turnCount 即可)
        // 我们的进化逻辑在 nextTurn 中
        combatSystem.initializeCombat([player], [enemy]);

        // 模拟很多个回合
        for (let i = 0; i < 30; i++) {
            combatSystem.nextTurn();
        }

        const evolvedEnemy = combatSystem.getEnemyTeam()[0];
        // 关键：名字必须匹配数据库中具有 evolutionThreshold 的怪物
        evolvedEnemy.name = '失控安保无人机';

        // 进化的 threshold 是 5 回合
        for (let i = 0; i < 10; i++) combatSystem.nextTurn();

        expect(evolvedEnemy.name).toContain('进化型');
        expect(evolvedEnemy.attack).toBeGreaterThan(15);
    });
});

describe('EscortSystem', () => {
    let escortSystem: EscortSystem;
    let mission: EscortMission;

    beforeEach(() => {
        escortSystem = new EscortSystem();
        mockRandom.mockReturnValue(0.5);

        mission = {
            id: 'm1',
            vip: {
                id: 'vip', name: 'VIP', level: 1, type: 'vip',
                health: 100, maxHealth: 100, shield: 0, maxShield: 0, energy: 0, maxEnergy: 0,
                attack: 0, defense: 0, speed: 0, actionGauge: 0, maxActionGauge: 100,
                accuracy: 0, evasion: 0, criticalRate: 0, criticalDamage: 0,
                abilities: [], buffs: [], debuffs: []
            },
            route: [
                { id: 'cp1', name: 'Start', distance: 0, type: 'safe' },
                { id: 'cp2', name: 'Danger', distance: 10, type: 'combat', enemies: [] }
            ],
            currentCheckpoint: 0,
            totalDistance: 20,
            currentDistance: 0,
            threatLevel: 1,
            timeLimit: 100,
            elapsedTime: 0,
            rewards: { credits: 100, experience: 10, reputation: 10, bonusMultiplier: 1 },
            specialConditions: [],
            failureConditions: { vipDeath: false, timeOut: false, playerDeath: false }
        };

        escortSystem.initializeEscort(mission);
    });

    afterEach(() => {
        mockRandom.mockClear();
    });

    test('should update progress correctly', () => {
        // 假设 speed 为 1 km/s (为了测试方便)
        escortSystem.updateProgress(1000, 1);

        const currentMission = escortSystem.getMission();
        expect(currentMission?.currentDistance).toBe(1);
        expect(currentMission?.elapsedTime).toBe(1);
    });

    test('should trigger combat at combat checkpoint', () => {
        const missionData = escortSystem.getMission();
        if (missionData) {
            // 设置状态：刚刚通过了Start(cp1)，正前往Danger(cp2)
            missionData.currentCheckpoint = 1;
            missionData.currentDistance = 9.9;
        }

        // 前进 0.2km -> 10.1km >= 10km (cp2)
        const result = escortSystem.updateProgress(1000, 0.2);

        expect(result.checkpoint).toBeDefined();
        expect(result.checkpoint?.id).toBe('cp2');
        expect(result.combat).toBe(true);
    });

    test('should fail if time limit exceeded', () => {
        // 模拟超时
        escortSystem.updateProgress(200000, 0); // 200s, 远超 10s 限时

        const result = escortSystem.updateProgress(100, 0);
        expect(result.failed).toBe(true);
        expect(escortSystem.getMission()?.failureConditions.timeOut).toBe(true);
    });
});
