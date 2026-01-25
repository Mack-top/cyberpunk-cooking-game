// 赛博朋克战斗系统 - PK与护送核心逻辑
import { useState, useCallback } from 'react';
import { DifficultyManager } from './difficulty-manager';
import { MONSTER_DATABASE } from './monster-database';

// ========== 类型定义 ==========

export interface CombatEntity {
    id: string;
    name: string;
    level: number;
    type: 'player' | 'enemy' | 'vip' | 'ally';
    faction?: string;

    // 基础属性
    health: number;
    maxHealth: number;
    shield: number;
    maxShield: number;
    energy: number;
    maxEnergy: number;

    // 战斗属性
    attack: number;
    defense: number;
    speed: number;
    accuracy: number;
    evasion: number;
    criticalRate: number;
    criticalDamage: number;

    // 特殊能力
    abilities: CombatAbility[];
    buffs: StatusEffect[];
    debuffs: StatusEffect[];

    // AI行为（敌人）
    aiType?: 'aggressive' | 'defensive' | 'balanced' | 'support';
    threatLevel?: number;

    // 行动条系统
    actionGauge: number; // 0-100
    maxActionGauge: number;
}

export interface CombatAbility {
    id: string;
    name: string;
    description: string;
    type: 'attack' | 'defense' | 'buff' | 'debuff' | 'heal' | 'special';
    energyCost: number;
    cooldown: number;
    currentCooldown: number;
    damage?: number;
    healing?: number;
    effects?: StatusEffect[];
    targetType: '自己' | '单体敌人' | '全体敌人' | '单体队友' | '全体队友';
    icon: string;
}

export interface StatusEffect {
    id: string;
    name: string;
    description: string;
    type: 'buff' | 'debuff';
    duration: number;
    currentDuration: number;
    stats: {
        attack?: number;
        defense?: number;
        speed?: number;
        health?: number;
        healing?: number;
    };
    icon: string;
}

export interface CombatLog {
    id: string;
    timestamp: number;
    type: 'attack' | 'ability' | 'heal' | 'buff' | 'debuff' | 'death' | 'escape';
    attacker?: string;
    target?: string;
    ability?: string;
    damage?: number;
    healing?: number;
    critical?: boolean;
    message: string;
}

export interface EscortMission {
    id: string;
    vip: CombatEntity;
    route: EscortCheckpoint[];
    currentCheckpoint: number;
    totalDistance: number;
    currentDistance: number;
    threatLevel: number;
    timeLimit: number;
    elapsedTime: number;
    rewards: {
        credits: number;
        experience: number;
        reputation: number;
        bonusMultiplier: number;
    };
    specialConditions: string[];
    failureConditions: {
        vipDeath: boolean;
        timeOut: boolean;
        playerDeath: boolean;
    };
}

export interface EscortCheckpoint {
    id: string;
    name: string;
    distance: number;
    type: 'safe' | 'combat' | 'ambush' | 'rest' | 'special';
    enemies?: CombatEntity[];
    events?: string[];
    rewards?: {
        credits?: number;
        experience?: number;
        items?: string[];
    };
}

// ========== 战斗系统类 ==========

export class CombatSystem {
    private entities: Map<string, CombatEntity> = new Map();
    private combatLog: CombatLog[] = [];
    private combatActive: boolean = false;
    private environment: string = '晴朗';
    private turnCount: number = 0;

    constructor() { }

    // 初始化战斗
    initializeCombat(playerTeam: CombatEntity[], enemyTeam: CombatEntity[], env: string = '晴朗') {
        this.entities.clear();
        this.combatLog = [];
        this.combatActive = true;
        this.environment = env;
        this.turnCount = 0;

        const director = DifficultyManager.getInstance();
        const modifiers = director.getDifficultyModifiers(playerTeam[0]?.level || 1);

        // 添加所有实体并初始化行动条
        [...playerTeam, ...enemyTeam].forEach(entity => {
            // 如果是敌人，应用导演的数值修正
            if (entity.type === 'enemy') {
                entity.maxHealth = Math.floor(entity.maxHealth * modifiers.statMultiplier);
                entity.health = entity.maxHealth;
                entity.attack = Math.floor(entity.attack * modifiers.statMultiplier);
                entity.speed = Math.floor(entity.speed * modifiers.statMultiplier);
            }

            entity.actionGauge = Math.random() * 20; // 初始随机值避免完全同步
            entity.maxActionGauge = 100;
            this.entities.set(entity.id, entity);
        });

        this.addLog({
            id: `log-${Date.now()}`,
            timestamp: Date.now(),
            type: 'attack',
            message: `⚔️ 战斗开始！当前环境: ${this.environment}`
        });

        // 首次推进时间找到第一个行动者
        this.advanceTimeToNextTurn();
    }

    // 推进时间直到有人行动
    private advanceTimeToNextTurn() {
        // 优化行动条推进逻辑：计算最快到达 100 的实体所需的 tick 数
        const aliveEntities = Array.from(this.entities.values()).filter(e => e.health > 0);
        if (aliveEntities.length === 0) return;

        // 检查是否已经有人达到 100
        if (aliveEntities.some(e => e.actionGauge >= 100)) return;

        let minTicks = Infinity;
        aliveEntities.forEach(e => {
            const needed = (100 - e.actionGauge) / (e.speed * 0.1);
            if (needed < minTicks) minTicks = needed;
        });

        const ticks = Math.max(0.1, minTicks);

        aliveEntities.forEach(e => {
            e.actionGauge += e.speed * 0.1 * ticks;
            if (e.actionGauge > 99.9) e.actionGauge = 100;
        });
    }

    getTurnCount() {
        return this.turnCount;
    }

    // 获取当前行动实体
    getCurrentEntity(): CombatEntity | undefined {
        const allEntities = Array.from(this.entities.values()).filter(e => e.health > 0);
        return allEntities.find(e => e.actionGauge >= e.maxActionGauge);
    }

    // 执行攻击
    performAttack(attackerId: string, targetId: string, abilityId?: string): CombatLog[] {
        const attacker = this.entities.get(attackerId);
        const target = this.entities.get(targetId);

        if (!attacker || !target || attacker.health <= 0 || target.health <= 0) {
            return [];
        }

        const logs: CombatLog[] = [];
        let damage = 0;
        let ability: CombatAbility | undefined;

        if (abilityId) {
            // 使用技能
            ability = attacker.abilities.find(a => a.id === abilityId);
            if (!ability || ability.currentCooldown > 0 || attacker.energy < ability.energyCost) {
                return [];
            }

            // 消耗能量
            attacker.energy -= ability.energyCost;
            ability.currentCooldown = ability.cooldown;

            // 计算技能伤害
            if (ability.damage) {
                damage = this.calculateDamage(attacker, target, ability.damage);
            }

            // 应用技能效果
            if (ability.healing && ability.targetType === '自己') {
                attacker.health = Math.min(attacker.maxHealth, attacker.health + ability.healing);
                logs.push({
                    id: `log-${Date.now()}-heal`,
                    timestamp: Date.now(),
                    type: 'heal',
                    attacker: attacker.name,
                    ability: ability.name,
                    healing: ability.healing,
                    message: `${attacker.name} 使用 ${ability.name} 恢复了 ${ability.healing} 生命值`
                });
            }

            // 应用状态效果
            if (ability.effects) {
                ability.effects.forEach(effect => {
                    if (effect.type === 'buff') {
                        attacker.buffs.push({ ...effect, currentDuration: effect.duration });
                    } else {
                        target.debuffs.push({ ...effect, currentDuration: effect.duration });
                    }
                });
            }

        } else {
            // 普通攻击
            damage = this.calculateDamage(attacker, target);
        }

        // 应用伤害
        if (damage > 0) {
            const actualDamage = this.applyDamage(target, damage);
            const isCritical = this.isCriticalHit(attacker);

            logs.push({
                id: `log-${Date.now()}-attack`,
                timestamp: Date.now(),
                type: ability ? 'ability' : 'attack',
                attacker: attacker.name,
                target: target.name,
                ability: ability?.name,
                damage: actualDamage,
                critical: isCritical,
                message: `${attacker.name} ${ability ? '使用 ' + ability.name : '攻击'} ${target.name} 造成 ${actualDamage} 伤害${isCritical ? ' (暴击!)' : ''}`
            });

            // 检查目标是否死亡
            if (target.health <= 0) {
                logs.push({
                    id: `log-${Date.now()}-death`,
                    timestamp: Date.now(),
                    type: 'death',
                    target: target.name,
                    message: `💀 ${target.name} 被击败了！`
                });
            }
        }

        this.combatLog.push(...logs);
        return logs;
    }

    // 计算伤害
    private calculateDamage(attacker: CombatEntity, target: CombatEntity, baseDamage?: number): number {
        // 基础伤害
        let damage = baseDamage || attacker.attack;

        // 应用buff效果
        attacker.buffs.forEach(buff => {
            if (buff.stats.attack) {
                damage += buff.stats.attack;
            }
        });

        // 命中检查
        const hitChance = attacker.accuracy - target.evasion;
        if (Math.random() * 100 > hitChance) {
            return 0; // 闪避
        }

        // 暴击检查
        if (this.isCriticalHit(attacker)) {
            damage *= (attacker.criticalDamage / 100);
        }

        // 防御减免
        const defense = target.defense + (target.buffs.reduce((sum, buff) => sum + (buff.stats.defense || 0), 0));
        damage = Math.max(1, damage - defense);

        return Math.floor(damage);
    }

    // 应用伤害
    private applyDamage(target: CombatEntity, damage: number): number {
        let remainingDamage = damage;

        // 先扣除护盾
        if (target.shield > 0) {
            const shieldDamage = Math.min(target.shield, remainingDamage);
            target.shield -= shieldDamage;
            remainingDamage -= shieldDamage;
        }

        // 再扣除生命值
        if (remainingDamage > 0) {
            target.health = Math.max(0, target.health - remainingDamage);
        }

        return damage;
    }

    // 判定暴击
    private isCriticalHit(attacker: CombatEntity): boolean {
        return Math.random() * 100 < attacker.criticalRate;
    }

    // 下一回合
    nextTurn() {
        const current = this.getCurrentEntity();
        if (current) {
            // 重置当前行动者的行动条
            current.actionGauge = 0;

            // 更新技能冷却等逻辑
            current.abilities.forEach(ability => {
                if (ability.currentCooldown > 0) {
                    ability.currentCooldown--;
                }
            });

            current.energy = Math.min(current.maxEnergy, current.energy + 15);

            current.buffs = current.buffs.filter(buff => {
                buff.currentDuration--;
                return buff.currentDuration > 0;
            });

            current.debuffs = current.debuffs.filter(debuff => {
                debuff.currentDuration--;
                return debuff.currentDuration > 0;
            });

            this.turnCount++;

            // 检查怪物进化
            this.checkMonsterEvolution(current);

            // 每一轮(turnCount 等于死亡和存活总数时可视为一轮，或者按固定数)
            this.processEnvironmentEffects();
        }

        // 寻找下一个行动者
        this.advanceTimeToNextTurn();
    }

    private checkMonsterEvolution(entity: CombatEntity) {
        if (entity.type !== 'enemy' || entity.faction === 'EVOLVED') return;

        // 尝试匹配模板获取进化阈值
        const template = Object.values(MONSTER_DATABASE).find(t => t.name === entity.name);

        if (template && template.evolutionThreshold && this.turnCount >= template.evolutionThreshold) {
            this.addLog({
                id: `evo-${Date.now()}`,
                timestamp: Date.now(),
                type: 'buff',
                message: `⚠️ 警报! ${entity.name} 正在发生变异进化！`
            });

            // 数值暴增
            entity.attack = Math.floor(entity.attack * 1.5);
            entity.speed = Math.floor(entity.speed * 1.2);
            entity.name = `进化型 ${entity.name}`;

            // 避免重复触发
            entity.faction = 'EVOLVED';
        }
    }



    private processEnvironmentEffects() {
        // 环境效果逻辑 (Action for Acid Rain, Storms, etc.)
        if (this.environment === '极端酸雨' && this.turnCount % 3 === 0) {
            this.entities.forEach(e => {
                if (e.health > 0) {
                    const dmg = Math.floor(e.maxHealth * 0.05);
                    // 酸雨无视护盾直接扣除生命值
                    e.health = Math.max(1, e.health - dmg);
                    this.addLog({
                        id: `env-${Date.now()}`,
                        timestamp: Date.now(),
                        type: 'debuff',
                        message: `⛈️ 酸雨腐蚀着 ${e.name}，造成 ${dmg} 真实伤害！`
                    });
                }
            });
        }
    }

    // 执行AI回合
    performAITurn(entityId: string): CombatLog[] {
        const entity = this.entities.get(entityId);
        if (!entity || entity.type === 'player') return [];

        // 获取可攻击的目标
        const targets = Array.from(this.entities.values())
            .filter(e => e.type === 'player' && e.health > 0);

        if (targets.length === 0) return [];

        // AI决策
        const targetId = this.selectAITarget(entity, targets);
        const useAbility = this.shouldUseAbility(entity);

        if (useAbility) {
            const availableAbilities = entity.abilities.filter(
                a => a.currentCooldown === 0 && entity.energy >= a.energyCost
            );
            if (availableAbilities.length > 0) {
                const ability = availableAbilities[0];
                return this.performAttack(entityId, targetId, ability.id);
            }
        }

        return this.performAttack(entityId, targetId);
    }

    // AI选择目标
    private selectAITarget(entity: CombatEntity, targets: CombatEntity[]): string {
        switch (entity.aiType) {
            case 'aggressive':
                // 攻击生命值最低的
                return targets.reduce((prev, curr) =>
                    curr.health < prev.health ? curr : prev
                ).id;

            case 'defensive':
                // 攻击攻击力最高的
                return targets.reduce((prev, curr) =>
                    curr.attack > prev.attack ? curr : prev
                ).id;

            default:
                // 随机选择
                return targets[Math.floor(Math.random() * targets.length)].id;
        }
    }

    // 判断AI是否使用技能
    private shouldUseAbility(entity: CombatEntity): boolean {
        const healthPercent = (entity.health / entity.maxHealth) * 100;

        // 如果生命值低于30%，优先使用治疗技能
        if (healthPercent < 30 && entity.abilities.some(a => a.type === 'heal')) {
            return true;
        }

        // 如果能量充足，有33%概率使用技能
        if (entity.energy >= 50) {
            return Math.random() < 0.33;
        }

        return false;
    }

    // 检查战斗是否结束
    checkCombatEnd(): { ended: boolean; winner: 'player' | 'enemy' | null } {
        const playerAlive = Array.from(this.entities.values()).some(
            e => e.type === 'player' && e.health > 0
        );
        const enemyAlive = Array.from(this.entities.values()).some(
            e => e.type === 'enemy' && e.health > 0
        );

        if (!playerAlive) {
            this.combatActive = false;
            return { ended: true, winner: 'enemy' };
        }

        if (!enemyAlive) {
            this.combatActive = false;
            // 记录给导演
            DifficultyManager.getInstance().recordBattleResult(true, this.turnCount, 0); // 暂时传 0 damage
            return { ended: true, winner: 'player' };
        }

        return { ended: false, winner: null };
    }

    // 尝试逃跑
    attemptEscape(playerId: string): boolean {
        const player = this.entities.get(playerId);
        if (!player) return false;

        // 基于速度计算逃跑成功率
        const escapeChance = Math.min(90, player.speed * 0.5 + 30);
        const success = Math.random() * 100 < escapeChance;

        if (success) {
            this.combatLog.push({
                id: `log-${Date.now()}-escape`,
                timestamp: Date.now(),
                type: 'escape',
                message: `🏃 ${player.name} 成功逃脱了战斗！`
            });
            this.combatActive = false;
        } else {
            this.combatLog.push({
                id: `log-${Date.now()}-escape-fail`,
                timestamp: Date.now(),
                type: 'escape',
                message: `❌ ${player.name} 逃脱失败！`
            });
        }

        return success;
    }

    // 获取战斗日志
    getCombatLog(): CombatLog[] {
        return [...this.combatLog];
    }

    // 添加日志
    private addLog(log: CombatLog) {
        this.combatLog.push(log);
        // 限制日志数量
        if (this.combatLog.length > 100) {
            this.combatLog.shift();
        }
    }

    // 获取所有实体
    getAllEntities(): CombatEntity[] {
        return Array.from(this.entities.values());
    }

    // 获取玩家团队
    getPlayerTeam(): CombatEntity[] {
        return Array.from(this.entities.values()).filter(e =>
            e.type === 'player' || e.type === 'ally'
        );
    }

    // 获取敌人团队
    getEnemyTeam(): CombatEntity[] {
        return Array.from(this.entities.values()).filter(e =>
            e.type === 'enemy'
        );
    }
}

// ========== 护送系统类 ==========

export class EscortSystem {
    private mission: EscortMission | null = null;
    private combatSystem: CombatSystem;
    private isPaused: boolean = false;

    constructor() {
        this.combatSystem = new CombatSystem();
    }

    // 初始化护送任务
    initializeEscort(mission: EscortMission) {
        this.mission = mission;
        this.isPaused = false;
    }

    // 更新护送进度
    updateProgress(deltaTime: number, speed: number): {
        checkpoint?: EscortCheckpoint;
        combat?: boolean;
        completed?: boolean;
        failed?: boolean;
    } {
        if (!this.mission || this.isPaused) return {};

        // 检查是否已经完成（防止越界）
        if (this.mission.currentCheckpoint >= this.mission.route.length) {
            return { completed: true };
        }

        this.mission.elapsedTime += deltaTime / 1000;
        this.mission.currentDistance += speed * (deltaTime / 1000);

        // 检查时间限制
        if (this.mission.elapsedTime >= this.mission.timeLimit) {
            this.mission.failureConditions.timeOut = true;
            return { failed: true };
        }

        // 检查VIP生命值
        if (this.mission.vip.health <= 0) {
            this.mission.failureConditions.vipDeath = true;
            return { failed: true };
        }

        // 检查是否到达检查点
        const currentCheckpoint = this.mission.route[this.mission.currentCheckpoint];

        if (currentCheckpoint && this.mission.currentDistance >= currentCheckpoint.distance) {
            this.mission.currentCheckpoint++;

            // 触发检查点事件 (优先处理当前点的事件)
            if (currentCheckpoint.type === 'combat' || currentCheckpoint.type === 'ambush') {
                return { checkpoint: currentCheckpoint, combat: true };
            }

            // 检查是否完成
            if (this.mission.currentCheckpoint >= this.mission.route.length) {
                return { completed: true };
            }

            // 返回刚刚通过的检查点信息
            return { checkpoint: currentCheckpoint };
        }

        return {};
    }

    // 触发战斗
    triggerCombat(player: CombatEntity, enemies: CombatEntity[]) {
        if (!this.mission) return;

        this.isPaused = true;

        // 包括VIP在队伍中
        const playerTeam = [player, this.mission.vip];

        this.combatSystem.initializeCombat(playerTeam, enemies);
    }

    // 战斗胜利
    onCombatVictory() {
        if (!this.mission) return;

        this.isPaused = false;

        // 奖励加成
        this.mission.rewards.bonusMultiplier += 0.1;

        // VIP恢复部分生命值
        this.mission.vip.health = Math.min(
            this.mission.vip.maxHealth,
            this.mission.vip.health + this.mission.vip.maxHealth * 0.2
        );
    }

    // 战斗失败
    onCombatDefeat() {
        if (!this.mission) return;

        this.mission.failureConditions.playerDeath = true;
    }

    // 计算最终奖励
    calculateFinalRewards(): {
        credits: number;
        experience: number;
        reputation: number;
        bonuses: string[];
    } {
        if (!this.mission) {
            return { credits: 0, experience: 0, reputation: 0, bonuses: [] };
        }

        const bonuses: string[] = [];
        let multiplier = this.mission.rewards.bonusMultiplier;

        // 时间奖励
        const timePercent = (this.mission.elapsedTime / this.mission.timeLimit) * 100;
        if (timePercent < 50) {
            multiplier += 0.5;
            bonuses.push('⚡ 极速完成 +50%');
        } else if (timePercent < 75) {
            multiplier += 0.25;
            bonuses.push('⏱️ 及时完成 +25%');
        }

        // VIP健康奖励
        const vipHealthPercent = (this.mission.vip.health / this.mission.vip.maxHealth) * 100;
        if (vipHealthPercent >= 90) {
            multiplier += 0.3;
            bonuses.push('💚 完美保护 +30%');
        } else if (vipHealthPercent >= 70) {
            multiplier += 0.15;
            bonuses.push('❤️ 良好保护 +15%');
        }

        // 战斗次数惩罚/奖励
        if (this.mission.rewards.bonusMultiplier > 1.5) {
            multiplier += 0.2;
            bonuses.push('⚔️ 战斗大师 +20%');
        }

        return {
            credits: Math.floor(this.mission.rewards.credits * multiplier),
            experience: Math.floor(this.mission.rewards.experience * multiplier),
            reputation: Math.floor(this.mission.rewards.reputation * multiplier),
            bonuses
        };
    }

    // 获取当前任务
    getMission(): EscortMission | null {
        return this.mission;
    }

    // 获取战斗系统
    getCombatSystem(): CombatSystem {
        return this.combatSystem;
    }

    // 暂停/继续
    togglePause() {
        this.isPaused = !this.isPaused;
    }

    // 检查是否在战斗中
    isInCombat(): boolean {
        return this.combatSystem.getAllEntities().length > 0;
    }
}

// ========== Hook 封装 ==========

export const useCombatSystem = () => {
    const [combatSystem] = useState(() => new CombatSystem());
    const [entities, setEntities] = useState<CombatEntity[]>([]);
    const [combatLog, setCombatLog] = useState<CombatLog[]>([]);
    const [currentTurn, setCurrentTurn] = useState<CombatEntity | undefined>();
    const [turnCount, setTurnCount] = useState(0);

    const initCombat = useCallback((playerTeam: CombatEntity[], enemyTeam: CombatEntity[], environment?: string) => {
        combatSystem.initializeCombat(playerTeam, enemyTeam, environment);
        setEntities(combatSystem.getAllEntities());
        setCombatLog(combatSystem.getCombatLog());
        setCurrentTurn(combatSystem.getCurrentEntity());
        setTurnCount(0);
    }, [combatSystem]);

    const attack = useCallback((attackerId: string, targetId: string, abilityId?: string) => {
        const logs = combatSystem.performAttack(attackerId, targetId, abilityId);
        setEntities([...combatSystem.getAllEntities()]);
        setCombatLog(combatSystem.getCombatLog());
        setTurnCount(combatSystem.getTurnCount());
        return logs;
    }, [combatSystem]);

    const nextTurn = useCallback(() => {
        combatSystem.nextTurn();
        setCurrentTurn(combatSystem.getCurrentEntity());
        setEntities([...combatSystem.getAllEntities()]);
        setTurnCount(combatSystem.getTurnCount());
    }, [combatSystem]);

    const aiTurn = useCallback((entityId: string) => {
        const logs = combatSystem.performAITurn(entityId);
        setEntities([...combatSystem.getAllEntities()]);
        setCombatLog(combatSystem.getCombatLog());
        setTurnCount(combatSystem.getTurnCount());
        return logs;
    }, [combatSystem]);

    const checkEnd = useCallback(() => {
        return combatSystem.checkCombatEnd();
    }, [combatSystem]);

    const escape = useCallback((playerId: string) => {
        const success = combatSystem.attemptEscape(playerId);
        setCombatLog(combatSystem.getCombatLog());
        return success;
    }, [combatSystem]);

    return {
        entities,
        combatLog,
        currentTurn,
        turnCount,
        initCombat,
        attack,
        nextTurn,
        aiTurn,
        checkEnd,
        escape,
        getPlayerTeam: () => combatSystem.getPlayerTeam(),
        getEnemyTeam: () => combatSystem.getEnemyTeam()
    };
};

export const useEscortSystem = () => {
    const [escortSystem] = useState(() => new EscortSystem());
    const [mission, setMission] = useState<EscortMission | null>(null);

    const initEscort = useCallback((missionData: EscortMission) => {
        escortSystem.initializeEscort(missionData);
        setMission(missionData);
    }, [escortSystem]);

    const updateProgress = useCallback((deltaTime: number, speed: number) => {
        const result = escortSystem.updateProgress(deltaTime, speed);
        setMission(escortSystem.getMission());
        return result;
    }, [escortSystem]);

    const triggerCombat = useCallback((player: CombatEntity, enemies: CombatEntity[]) => {
        escortSystem.triggerCombat(player, enemies);
    }, [escortSystem]);

    const onVictory = useCallback(() => {
        escortSystem.onCombatVictory();
        setMission(escortSystem.getMission());
    }, [escortSystem]);

    const onDefeat = useCallback(() => {
        escortSystem.onCombatDefeat();
    }, [escortSystem]);

    const calculateRewards = useCallback(() => {
        return escortSystem.calculateFinalRewards();
    }, [escortSystem]);

    return {
        mission,
        initEscort,
        updateProgress,
        triggerCombat,
        onVictory,
        onDefeat,
        calculateRewards,
        getCombatSystem: () => escortSystem.getCombatSystem(),
        togglePause: () => escortSystem.togglePause(),
        isInCombat: () => escortSystem.isInCombat()
    };
};
