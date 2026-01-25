/**
 * Roguelite 挑战系统 - 每日挑战 + 无限深渊
 * 提供无限可重玩性和 meta-progression
 */

// ============ 类型定义 ============

export type ChallengeModifierId = string;
export type AbyssFloor = number;

export interface ChallengeModifier {
    id: ChallengeModifierId;
    name: string;
    description: string;
    category: 'environment' | 'enemy' | 'player' | 'economy' | 'time';
    effects: ModifierEffect[];
    rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
    icon: string;
}

export interface ModifierEffect {
    type:
    | 'damage_multiplier'      // 伤害倍率
    | 'health_multiplier'      // 生命倍率
    | 'speed_multiplier'       // 速度倍率
    | 'reward_multiplier'      // 奖励倍率
    | 'time_limit'             // 时间限制
    | 'visibility_reduction'   // 能见度降低
    | 'enemy_spawn_rate'       // 敌人刷新率
    | 'healing_reduction'      // 治疗效果降低
    | 'disable_ability';       // 禁用某项能力
    target: 'player' | 'enemy' | 'environment';
    value: number;
    disabledAbility?: string;
}

export interface DailyChallenge {
    id: string;
    date: string; // YYYY-MM-DD
    seed: number;
    modifiers: ChallengeModifier[];
    missionType: 'delivery' | 'combat' | 'cooking' | 'mixed';
    difficulty: 1 | 2 | 3 | 4 | 5;
    baseReward: {
        quantumCoins: number;
        neuralShards: number;
        exp: number;
    };
    bonusObjectives: BonusObjective[];
    leaderboardEnabled: boolean;
    expiresAt: string; // ISO timestamp
}

export interface BonusObjective {
    id: string;
    description: string;
    type: 'speed' | 'no_damage' | 'perfect_delivery' | 's_quality_dish' | 'no_items';
    bonusMultiplier: number;
    completed: boolean;
}

export interface AbyssRun {
    id: string;
    startedAt: string;
    currentFloor: AbyssFloor;
    highestFloor: AbyssFloor;
    activeModifiers: ChallengeModifier[];
    accumulatedRewards: {
        quantumCoins: number;
        neuralShards: number;
        permanentPoints: number;
    };
    livesRemaining: number;
    maxLives: number;
    isActive: boolean;
}

export interface MetaProgression {
    permanentPoints: number; // 永久升级点
    unlockedPerks: string[];
    totalAbyssClears: number;
    totalDailiesCompleted: number;
    highestAbyssFloor: number;
    lifetimeCoinsEarned: number;
    lifetimeShardsEarned: number;
}

export interface PermanentPerk {
    id: string;
    name: string;
    description: string;
    tier: 1 | 2 | 3;
    cost: number;
    effect: {
        type: string;
        value: number;
    };
    prerequisites?: string[];
}

// ============ 修饰符预设库 ============

export const CHALLENGE_MODIFIERS: ChallengeModifier[] = [
    // 环境类
    {
        id: 'acid_rain',
        name: '酸雨倾盆',
        description: '酸雨持续对玩家造成伤害，每5秒损失1%生命',
        category: 'environment',
        effects: [{ type: 'damage_multiplier', target: 'player', value: 1.01 }],
        rarity: 'common',
        icon: '🌧️'
    },
    {
        id: 'emp_storm',
        name: 'EMP 风暴',
        description: '电磁脉冲干扰，义体能力效果降低50%',
        category: 'environment',
        effects: [{ type: 'disable_ability', target: 'player', value: 0.5, disabledAbility: 'cyberware' }],
        rarity: 'uncommon',
        icon: '⚡'
    },
    {
        id: 'dense_fog',
        name: '浓雾弥漫',
        description: '能见度大幅降低，敌人更容易偷袭',
        category: 'environment',
        effects: [{ type: 'visibility_reduction', target: 'environment', value: 0.6 }],
        rarity: 'common',
        icon: '🌫️'
    },
    {
        id: 'quantum_flux',
        name: '量子涨落',
        description: '时空不稳定，所有时间限制缩短30%',
        category: 'environment',
        effects: [{ type: 'time_limit', target: 'environment', value: 0.7 }],
        rarity: 'rare',
        icon: '🌀'
    },

    // 敌人类
    {
        id: 'elite_swarm',
        name: '精英狂潮',
        description: '精英敌人出现概率翻倍',
        category: 'enemy',
        effects: [{ type: 'enemy_spawn_rate', target: 'enemy', value: 2.0 }],
        rarity: 'uncommon',
        icon: '👹'
    },
    {
        id: 'armored_foes',
        name: '重甲之敌',
        description: '所有敌人防御力提升50%',
        category: 'enemy',
        effects: [{ type: 'damage_multiplier', target: 'enemy', value: 0.67 }],
        rarity: 'common',
        icon: '🛡️'
    },
    {
        id: 'berserker_rage',
        name: '狂暴化',
        description: '敌人攻击力提升100%，但血量降低30%',
        category: 'enemy',
        effects: [
            { type: 'damage_multiplier', target: 'enemy', value: 2.0 },
            { type: 'health_multiplier', target: 'enemy', value: 0.7 }
        ],
        rarity: 'rare',
        icon: '😡'
    },

    // 玩家类
    {
        id: 'glass_cannon',
        name: '玻璃大炮',
        description: '伤害输出提升50%，但承受伤害也提升50%',
        category: 'player',
        effects: [
            { type: 'damage_multiplier', target: 'player', value: 1.5 },
            { type: 'damage_multiplier', target: 'enemy', value: 1.5 }
        ],
        rarity: 'uncommon',
        icon: '💥'
    },
    {
        id: 'no_healing',
        name: '禁止回复',
        description: '无法使用任何治疗物品或技能',
        category: 'player',
        effects: [{ type: 'healing_reduction', target: 'player', value: 0 }],
        rarity: 'rare',
        icon: '🚫'
    },

    // 经济类
    {
        id: 'double_or_nothing',
        name: '孤注一掷',
        description: '奖励翻倍，但失败将失去所有收益',
        category: 'economy',
        effects: [{ type: 'reward_multiplier', target: 'environment', value: 2.0 }],
        rarity: 'legendary',
        icon: '🎰'
    },
    {
        id: 'poverty_mode',
        name: '贫穷模式',
        description: '无法使用商店，但奖励提升30%',
        category: 'economy',
        effects: [
            { type: 'disable_ability', target: 'player', value: 1, disabledAbility: 'shop' },
            { type: 'reward_multiplier', target: 'environment', value: 1.3 }
        ],
        rarity: 'uncommon',
        icon: '💸'
    }
];

// ============ 永久升级预设 ============

export const PERMANENT_PERKS: PermanentPerk[] = [
    // Tier 1
    {
        id: 'base_health_1',
        name: '体质强化 I',
        description: '基础生命值 +10%',
        tier: 1,
        cost: 100,
        effect: { type: 'health_bonus', value: 0.1 }
    },
    {
        id: 'base_damage_1',
        name: '力量强化 I',
        description: '基础攻击力 +10%',
        tier: 1,
        cost: 100,
        effect: { type: 'damage_bonus', value: 0.1 }
    },
    {
        id: 'starting_coins',
        name: '初始资金',
        description: '每次挑战开始时获得 500 量子币',
        tier: 1,
        cost: 150,
        effect: { type: 'starting_coins', value: 500 }
    },

    // Tier 2
    {
        id: 'base_health_2',
        name: '体质强化 II',
        description: '基础生命值 +20%',
        tier: 2,
        cost: 300,
        effect: { type: 'health_bonus', value: 0.2 },
        prerequisites: ['base_health_1']
    },
    {
        id: 'extra_life',
        name: '额外生命',
        description: '深渊模式初始生命 +1',
        tier: 2,
        cost: 500,
        effect: { type: 'extra_lives', value: 1 }
    },
    {
        id: 'modifier_resist',
        name: '抗性增强',
        description: '负面修饰符效果减少 20%',
        tier: 2,
        cost: 400,
        effect: { type: 'modifier_resistance', value: 0.2 }
    },

    // Tier 3
    {
        id: 'double_shard_chance',
        name: '碎片猎手',
        description: '神经碎片掉落概率翻倍',
        tier: 3,
        cost: 1000,
        effect: { type: 'shard_drop_multiplier', value: 2 },
        prerequisites: ['extra_life', 'modifier_resist']
    },
    {
        id: 'boss_slayer',
        name: 'Boss 杀手',
        description: '对 Boss 造成的伤害 +50%',
        tier: 3,
        cost: 800,
        effect: { type: 'boss_damage', value: 0.5 },
        prerequisites: ['base_damage_1']
    }
];

// ============ 挑战管理器类 ============

export class RogueliteManager {
    private currentDaily: DailyChallenge | null;
    private currentAbyssRun: AbyssRun | null;
    private metaProgress: MetaProgression;

    constructor(savedMeta?: MetaProgression) {
        this.currentDaily = null;
        this.currentAbyssRun = null;
        this.metaProgress = savedMeta || {
            permanentPoints: 0,
            unlockedPerks: [],
            totalAbyssClears: 0,
            totalDailiesCompleted: 0,
            highestAbyssFloor: 0,
            lifetimeCoinsEarned: 0,
            lifetimeShardsEarned: 0
        };
    }

    // ============ 每日挑战 ============

    /**
     * 生成今日挑战
     */
    generateDailyChallenge(): DailyChallenge {
        const today = new Date();
        const dateStr = today.toISOString().split('T')[0];

        // 使用日期作为种子，确保同一天生成相同挑战
        const seed = this.dateToSeed(dateStr);
        const rng = this.seededRandom(seed);

        // 随机选择 2-4 个修饰符
        const modifierCount = Math.floor(rng() * 3) + 2;
        const shuffled = [...CHALLENGE_MODIFIERS].sort(() => rng() - 0.5);
        const selectedModifiers = shuffled.slice(0, modifierCount);

        // 计算难度（基于修饰符稀有度）
        const rarityScore = selectedModifiers.reduce((sum, m) => {
            const scores = { common: 1, uncommon: 2, rare: 3, legendary: 5 };
            return sum + scores[m.rarity];
        }, 0);
        const difficulty = Math.min(5, Math.max(1, Math.floor(rarityScore / 3))) as 1 | 2 | 3 | 4 | 5;

        // 生成奖励
        const baseCoins = 1000 * difficulty;
        const baseShards = difficulty >= 3 ? Math.floor(difficulty / 2) : 0;
        const baseExp = 500 * difficulty;

        // 生成奖励目标
        const bonusObjectives: BonusObjective[] = [
            {
                id: 'speed_run',
                description: '在 10 分钟内完成',
                type: 'speed',
                bonusMultiplier: 1.3,
                completed: false
            },
            {
                id: 'flawless',
                description: '不受到任何伤害',
                type: 'no_damage',
                bonusMultiplier: 1.5,
                completed: false
            }
        ];

        // 随机任务类型
        const missionTypes: Array<'delivery' | 'combat' | 'cooking' | 'mixed'> =
            ['delivery', 'combat', 'cooking', 'mixed'];
        const missionType = missionTypes[Math.floor(rng() * missionTypes.length)];

        const challenge: DailyChallenge = {
            id: `daily-${dateStr}`,
            date: dateStr,
            seed,
            modifiers: selectedModifiers,
            missionType,
            difficulty,
            baseReward: {
                quantumCoins: baseCoins,
                neuralShards: baseShards,
                exp: baseExp
            },
            bonusObjectives,
            leaderboardEnabled: true,
            expiresAt: new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString()
        };

        this.currentDaily = challenge;
        return challenge;
    }

    /**
     * 完成每日挑战
     */
    completeDailyChallenge(
        completedBonuses: string[]
    ): {
        baseReward: { quantumCoins: number; neuralShards: number; exp: number };
        bonusReward: { quantumCoins: number; neuralShards: number; exp: number };
        totalReward: { quantumCoins: number; neuralShards: number; exp: number };
    } {
        if (!this.currentDaily) {
            return {
                baseReward: { quantumCoins: 0, neuralShards: 0, exp: 0 },
                bonusReward: { quantumCoins: 0, neuralShards: 0, exp: 0 },
                totalReward: { quantumCoins: 0, neuralShards: 0, exp: 0 }
            };
        }

        const base = { ...this.currentDaily.baseReward };
        let bonusMultiplier = 1;

        for (const bonusId of completedBonuses) {
            const bonus = this.currentDaily.bonusObjectives.find(b => b.id === bonusId);
            if (bonus) {
                bonus.completed = true;
                bonusMultiplier *= bonus.bonusMultiplier;
            }
        }

        const bonusReward = {
            quantumCoins: Math.floor(base.quantumCoins * (bonusMultiplier - 1)),
            neuralShards: Math.floor(base.neuralShards * (bonusMultiplier - 1)),
            exp: Math.floor(base.exp * (bonusMultiplier - 1))
        };

        const totalReward = {
            quantumCoins: base.quantumCoins + bonusReward.quantumCoins,
            neuralShards: base.neuralShards + bonusReward.neuralShards,
            exp: base.exp + bonusReward.exp
        };

        // 更新 meta 进度
        this.metaProgress.totalDailiesCompleted++;
        this.metaProgress.lifetimeCoinsEarned += totalReward.quantumCoins;
        this.metaProgress.lifetimeShardsEarned += totalReward.neuralShards;

        return { baseReward: base, bonusReward, totalReward };
    }

    // ============ 无限深渊 ============

    /**
     * 开始新的深渊挑战
     */
    startAbyssRun(): AbyssRun {
        const extraLives = this.getUnlockedPerkEffect('extra_lives');

        this.currentAbyssRun = {
            id: `abyss-${Date.now()}`,
            startedAt: new Date().toISOString(),
            currentFloor: 1,
            highestFloor: 1,
            activeModifiers: [],
            accumulatedRewards: {
                quantumCoins: 0,
                neuralShards: 0,
                permanentPoints: 0
            },
            livesRemaining: 3 + extraLives,
            maxLives: 3 + extraLives,
            isActive: true
        };

        return this.currentAbyssRun;
    }

    /**
     * 进入下一层
     */
    advanceAbyssFloor(): {
        newFloor: number;
        newModifiers: ChallengeModifier[];
        floorReward: { quantumCoins: number; neuralShards: number; permanentPoints: number };
    } {
        if (!this.currentAbyssRun || !this.currentAbyssRun.isActive) {
            return { newFloor: 0, newModifiers: [], floorReward: { quantumCoins: 0, neuralShards: 0, permanentPoints: 0 } };
        }

        this.currentAbyssRun.currentFloor++;
        this.currentAbyssRun.highestFloor = Math.max(
            this.currentAbyssRun.highestFloor,
            this.currentAbyssRun.currentFloor
        );

        const floor = this.currentAbyssRun.currentFloor;

        // 每 5 层添加一个新修饰符
        const newModifiers: ChallengeModifier[] = [];
        if (floor % 5 === 0) {
            const available = CHALLENGE_MODIFIERS.filter(
                m => !this.currentAbyssRun!.activeModifiers.some(am => am.id === m.id)
            );
            if (available.length > 0) {
                const newMod = available[Math.floor(Math.random() * available.length)];
                newModifiers.push(newMod);
                this.currentAbyssRun.activeModifiers.push(newMod);
            }
        }

        // 计算层奖励
        const floorReward = {
            quantumCoins: floor * 100,
            neuralShards: floor % 10 === 0 ? Math.floor(floor / 10) : 0,
            permanentPoints: floor % 5 === 0 ? Math.floor(floor / 5) : 0
        };

        this.currentAbyssRun.accumulatedRewards.quantumCoins += floorReward.quantumCoins;
        this.currentAbyssRun.accumulatedRewards.neuralShards += floorReward.neuralShards;
        this.currentAbyssRun.accumulatedRewards.permanentPoints += floorReward.permanentPoints;

        return { newFloor: floor, newModifiers, floorReward };
    }

    /**
     * 玩家死亡
     */
    abyssPlayerDeath(): {
        livesRemaining: number;
        runEnded: boolean;
        finalRewards: { quantumCoins: number; neuralShards: number; permanentPoints: number };
    } {
        if (!this.currentAbyssRun) {
            return { livesRemaining: 0, runEnded: true, finalRewards: { quantumCoins: 0, neuralShards: 0, permanentPoints: 0 } };
        }

        this.currentAbyssRun.livesRemaining--;

        if (this.currentAbyssRun.livesRemaining <= 0) {
            return this.endAbyssRun(false);
        }

        return {
            livesRemaining: this.currentAbyssRun.livesRemaining,
            runEnded: false,
            finalRewards: { quantumCoins: 0, neuralShards: 0, permanentPoints: 0 }
        };
    }

    /**
     * 结束深渊挑战
     */
    endAbyssRun(completed: boolean): {
        livesRemaining: number;
        runEnded: boolean;
        finalRewards: { quantumCoins: number; neuralShards: number; permanentPoints: number };
    } {
        if (!this.currentAbyssRun) {
            return { livesRemaining: 0, runEnded: true, finalRewards: { quantumCoins: 0, neuralShards: 0, permanentPoints: 0 } };
        }

        this.currentAbyssRun.isActive = false;

        const finalRewards = { ...this.currentAbyssRun.accumulatedRewards };

        // 更新 meta 进度
        if (completed) {
            this.metaProgress.totalAbyssClears++;
        }
        this.metaProgress.highestAbyssFloor = Math.max(
            this.metaProgress.highestAbyssFloor,
            this.currentAbyssRun.highestFloor
        );
        this.metaProgress.permanentPoints += finalRewards.permanentPoints;
        this.metaProgress.lifetimeCoinsEarned += finalRewards.quantumCoins;
        this.metaProgress.lifetimeShardsEarned += finalRewards.neuralShards;

        return {
            livesRemaining: 0,
            runEnded: true,
            finalRewards
        };
    }

    // ============ Meta Progression ============

    /**
     * 解锁永久升级
     */
    unlockPerk(perkId: string): {
        success: boolean;
        message: string;
        remainingPoints: number;
    } {
        const perk = PERMANENT_PERKS.find(p => p.id === perkId);
        if (!perk) {
            return { success: false, message: '升级项不存在', remainingPoints: this.metaProgress.permanentPoints };
        }

        if (this.metaProgress.unlockedPerks.includes(perkId)) {
            return { success: false, message: '已解锁', remainingPoints: this.metaProgress.permanentPoints };
        }

        if (perk.prerequisites) {
            const missingPrereqs = perk.prerequisites.filter(
                p => !this.metaProgress.unlockedPerks.includes(p)
            );
            if (missingPrereqs.length > 0) {
                return {
                    success: false,
                    message: `需先解锁前置升级`,
                    remainingPoints: this.metaProgress.permanentPoints
                };
            }
        }

        if (this.metaProgress.permanentPoints < perk.cost) {
            return {
                success: false,
                message: `永久点数不足，需要 ${perk.cost}`,
                remainingPoints: this.metaProgress.permanentPoints
            };
        }

        this.metaProgress.permanentPoints -= perk.cost;
        this.metaProgress.unlockedPerks.push(perkId);

        return {
            success: true,
            message: `解锁 ${perk.name}！`,
            remainingPoints: this.metaProgress.permanentPoints
        };
    }

    /**
     * 获取已解锁升级的效果值
     */
    getUnlockedPerkEffect(effectType: string): number {
        let totalValue = 0;

        for (const perkId of this.metaProgress.unlockedPerks) {
            const perk = PERMANENT_PERKS.find(p => p.id === perkId);
            if (perk && perk.effect.type === effectType) {
                totalValue += perk.effect.value;
            }
        }

        return totalValue;
    }

    // ============ 工具方法 ============

    private dateToSeed(dateStr: string): number {
        let hash = 0;
        for (let i = 0; i < dateStr.length; i++) {
            const char = dateStr.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }

    private seededRandom(seed: number): () => number {
        return () => {
            seed = (seed * 9301 + 49297) % 233280;
            return seed / 233280;
        };
    }

    // ============ 查询方法 ============

    getCurrentDaily(): DailyChallenge | null {
        return this.currentDaily;
    }

    getCurrentAbyssRun(): AbyssRun | null {
        return this.currentAbyssRun;
    }

    getMetaProgression(): MetaProgression {
        return { ...this.metaProgress };
    }

    getAvailablePerks(): PermanentPerk[] {
        return PERMANENT_PERKS.filter(p => !this.metaProgress.unlockedPerks.includes(p.id));
    }

    // ============ 序列化 ============

    serialize(): MetaProgression {
        return { ...this.metaProgress };
    }
}

// ============ 导出工厂函数 ============

export function createRogueliteManager(savedMeta?: MetaProgression): RogueliteManager {
    return new RogueliteManager(savedMeta);
}
