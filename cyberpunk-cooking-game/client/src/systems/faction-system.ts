/**
 * 势力系统管理器 - 声望、任务、冲突与路线管理
 * 支持独占路线（更强叙事）与中立选项共存
 */

// ============ 类型定义 ============

export type FactionId = string;
export type QuestId = string;

export type FactionRelation = 'allied' | 'friendly' | 'neutral' | 'hostile' | 'enemy';
export type QuestStatus = 'locked' | 'available' | 'active' | 'completed' | 'failed';
export type AlignmentPath = 'exclusive' | 'neutral';

export interface FactionReputation {
    current: number;
    max: number;
    tier: 1 | 2 | 3 | 4 | 5;
    tierProgress: number; // 当前阶段进度百分比
}

export interface FactionQuest {
    id: QuestId;
    factionId: FactionId;
    name: string;
    description: string;
    type: 'mainline' | 'repeatable' | 'exclusive';
    status: QuestStatus;
    objectives: QuestObjective[];
    rewards: QuestReward;
    requiredTier: number;
    conflictsWith?: FactionId[]; // 完成此任务会与哪些势力产生冲突
    prerequisites?: QuestId[];
    timeLimit?: number; // 秒
    expiresAt?: string;
}

export interface QuestObjective {
    id: string;
    description: string;
    type: 'deliver' | 'cook' | 'combat' | 'collect' | 'talk' | 'explore';
    target: string;
    current: number;
    required: number;
    completed: boolean;
}

export interface QuestReward {
    quantumCoins?: number;
    neuralShards?: number;
    exp?: number;
    reputation: number;
    items?: Array<{ id: string; quantity: number }>;
    unlocks?: string[]; // 解锁的配方/区域/功能
}

export interface FactionState {
    id: FactionId;
    reputation: FactionReputation;
    relation: FactionRelation;
    activeQuests: QuestId[];
    completedQuests: QuestId[];
    failedQuests: QuestId[];
    shopUnlocks: string[];
    isExclusiveAlly: boolean; // 是否选择了独占路线
}

export interface FactionConflictEvent {
    id: string;
    triggeredBy: QuestId;
    factionA: FactionId;
    factionB: FactionId;
    reputationPenalty: number;
    description: string;
    timestamp: string;
}

export interface PlayerAlignmentState {
    path: AlignmentPath;
    primaryFaction?: FactionId; // 独占路线时的主势力
    conflictHistory: FactionConflictEvent[];
    choicesMade: Array<{ questId: QuestId; choice: string; timestamp: string }>;
}

// ============ 常量 ============

export const FACTION_CONSTANTS = {
    // 声望阶段阈值
    TIER_THRESHOLDS: [0, 1000, 3000, 6000, 10000] as const,

    // 关系转变阈值
    RELATION_THRESHOLDS: {
        allied: 8000,
        friendly: 5000,
        neutral: 2000,
        hostile: 500,
        enemy: 0
    },

    // 独占路线奖励加成
    EXCLUSIVE_PATH_BONUS: 1.5,

    // 中立路线惩罚（声望获取减少）
    NEUTRAL_PATH_PENALTY: 0.7,

    // 冲突声望惩罚
    CONFLICT_PENALTY_MULTIPLIER: 0.5,

    // 每日可重复任务限制
    DAILY_REPEATABLE_LIMIT: 5
};

// ============ 势力管理器类 ============

export class FactionManager {
    private factions: Map<FactionId, FactionState>;
    private alignment: PlayerAlignmentState;
    private allQuests: Map<QuestId, FactionQuest>;
    private dailyRepeatableCount: number;
    private lastDayReset: string;

    constructor(
        savedFactions?: Array<[FactionId, FactionState]>,
        savedAlignment?: PlayerAlignmentState,
        savedQuests?: Array<[QuestId, FactionQuest]>
    ) {
        this.factions = savedFactions ? new Map(savedFactions) : new Map();
        this.alignment = savedAlignment || {
            path: 'neutral',
            conflictHistory: [],
            choicesMade: []
        };
        this.allQuests = savedQuests ? new Map(savedQuests) : new Map();
        this.dailyRepeatableCount = 0;
        this.lastDayReset = new Date().toDateString();
    }

    // ============ 势力初始化 ============

    /**
     * 注册一个新势力
     */
    registerFaction(factionId: FactionId): void {
        if (this.factions.has(factionId)) return;

        this.factions.set(factionId, {
            id: factionId,
            reputation: {
                current: 0,
                max: FACTION_CONSTANTS.TIER_THRESHOLDS[4],
                tier: 1,
                tierProgress: 0
            },
            relation: 'neutral',
            activeQuests: [],
            completedQuests: [],
            failedQuests: [],
            shopUnlocks: [],
            isExclusiveAlly: false
        });
    }

    // ============ 声望管理 ============

    /**
     * 增加势力声望
     */
    addReputation(factionId: FactionId, amount: number): {
        newReputation: number;
        tierUp: boolean;
        newTier: number;
        unlocks: string[];
    } {
        const faction = this.factions.get(factionId);
        if (!faction) {
            return { newReputation: 0, tierUp: false, newTier: 1, unlocks: [] };
        }

        this.checkDayReset();

        // 应用路线加成/惩罚
        let adjustedAmount = amount;
        if (this.alignment.path === 'exclusive') {
            if (this.alignment.primaryFaction === factionId) {
                adjustedAmount = Math.floor(amount * FACTION_CONSTANTS.EXCLUSIVE_PATH_BONUS);
            } else {
                adjustedAmount = Math.floor(amount * 0.5); // 非主势力获取减半
            }
        } else {
            adjustedAmount = Math.floor(amount * FACTION_CONSTANTS.NEUTRAL_PATH_PENALTY);
        }

        const oldTier = faction.reputation.tier;
        faction.reputation.current = Math.min(
            faction.reputation.current + adjustedAmount,
            faction.reputation.max
        );

        // 检查阶段提升
        const newTier = this.calculateTier(faction.reputation.current);
        const tierUp = newTier > oldTier;
        faction.reputation.tier = newTier;

        // 计算当前阶段进度
        const tierStart = FACTION_CONSTANTS.TIER_THRESHOLDS[newTier - 1];
        const tierEnd = FACTION_CONSTANTS.TIER_THRESHOLDS[newTier] || faction.reputation.max;
        faction.reputation.tierProgress =
            ((faction.reputation.current - tierStart) / (tierEnd - tierStart)) * 100;

        // 更新关系
        this.updateRelation(faction);

        // 获取解锁内容
        const unlocks = tierUp ? this.getTierUnlocks(factionId, newTier) : [];
        if (tierUp) {
            faction.shopUnlocks.push(...unlocks);
        }

        return {
            newReputation: faction.reputation.current,
            tierUp,
            newTier,
            unlocks
        };
    }

    /**
     * 减少势力声望（冲突惩罚）
     */
    reduceReputation(factionId: FactionId, amount: number): number {
        const faction = this.factions.get(factionId);
        if (!faction) return 0;

        faction.reputation.current = Math.max(0, faction.reputation.current - amount);
        faction.reputation.tier = this.calculateTier(faction.reputation.current);
        this.updateRelation(faction);

        return faction.reputation.current;
    }

    // ============ 任务管理 ============

    /**
     * 接取任务
     */
    acceptQuest(questId: QuestId): {
        success: boolean;
        message: string;
        quest?: FactionQuest;
    } {
        const quest = this.allQuests.get(questId);
        if (!quest) {
            return { success: false, message: '任务不存在' };
        }

        const faction = this.factions.get(quest.factionId);
        if (!faction) {
            return { success: false, message: '势力未解锁' };
        }

        // 检查阶段要求
        if (faction.reputation.tier < quest.requiredTier) {
            return {
                success: false,
                message: `需要 ${quest.factionId} 势力阶段 ${quest.requiredTier}`
            };
        }

        // 检查前置任务
        if (quest.prerequisites) {
            const allPrereqMet = quest.prerequisites.every(
                pq => faction.completedQuests.includes(pq)
            );
            if (!allPrereqMet) {
                return { success: false, message: '未完成前置任务' };
            }
        }

        // 检查每日可重复任务限制
        if (quest.type === 'repeatable') {
            this.checkDayReset();
            if (this.dailyRepeatableCount >= FACTION_CONSTANTS.DAILY_REPEATABLE_LIMIT) {
                return { success: false, message: '今日可重复任务已达上限' };
            }
            this.dailyRepeatableCount++;
        }

        quest.status = 'active';
        faction.activeQuests.push(questId);

        return {
            success: true,
            message: `接取任务：${quest.name}`,
            quest
        };
    }

    /**
     * 更新任务进度
     */
    updateQuestProgress(
        questId: QuestId,
        objectiveId: string,
        progress: number
    ): {
        completed: boolean;
        questCompleted: boolean;
    } {
        const quest = this.allQuests.get(questId);
        if (!quest || quest.status !== 'active') {
            return { completed: false, questCompleted: false };
        }

        const objective = quest.objectives.find(o => o.id === objectiveId);
        if (!objective) {
            return { completed: false, questCompleted: false };
        }

        objective.current = Math.min(objective.current + progress, objective.required);
        objective.completed = objective.current >= objective.required;

        // 检查所有目标是否完成
        const questCompleted = quest.objectives.every(o => o.completed);

        return {
            completed: objective.completed,
            questCompleted
        };
    }

    /**
     * 完成任务
     */
    completeQuest(questId: QuestId): {
        success: boolean;
        rewards: QuestReward;
        conflicts?: FactionConflictEvent[];
    } {
        const quest = this.allQuests.get(questId);
        if (!quest) {
            return { success: false, rewards: { reputation: 0 } };
        }

        const faction = this.factions.get(quest.factionId);
        if (!faction) {
            return { success: false, rewards: { reputation: 0 } };
        }

        // 检查所有目标
        const allCompleted = quest.objectives.every(o => o.completed);
        if (!allCompleted) {
            return { success: false, rewards: { reputation: 0 } };
        }

        quest.status = 'completed';
        faction.activeQuests = faction.activeQuests.filter(q => q !== questId);
        faction.completedQuests.push(questId);

        // 处理冲突
        const conflicts: FactionConflictEvent[] = [];
        if (quest.type === 'exclusive' && quest.conflictsWith) {
            for (const enemyFactionId of quest.conflictsWith) {
                const penalty = Math.floor(quest.rewards.reputation * FACTION_CONSTANTS.CONFLICT_PENALTY_MULTIPLIER);
                this.reduceReputation(enemyFactionId, penalty);

                const conflict: FactionConflictEvent = {
                    id: `conflict-${Date.now()}`,
                    triggeredBy: questId,
                    factionA: quest.factionId,
                    factionB: enemyFactionId,
                    reputationPenalty: penalty,
                    description: `完成 ${quest.name} 导致与 ${enemyFactionId} 的关系恶化`,
                    timestamp: new Date().toISOString()
                };

                conflicts.push(conflict);
                this.alignment.conflictHistory.push(conflict);
            }
        }

        // 记录选择
        this.alignment.choicesMade.push({
            questId,
            choice: quest.type,
            timestamp: new Date().toISOString()
        });

        // 添加声望
        this.addReputation(quest.factionId, quest.rewards.reputation);

        return {
            success: true,
            rewards: quest.rewards,
            conflicts: conflicts.length > 0 ? conflicts : undefined
        };
    }

    // ============ 路线选择 ============

    /**
     * 选择独占路线
     */
    chooseExclusivePath(primaryFactionId: FactionId): {
        success: boolean;
        message: string;
    } {
        if (this.alignment.path === 'exclusive') {
            return {
                success: false,
                message: '已选择独占路线，无法更改'
            };
        }

        const faction = this.factions.get(primaryFactionId);
        if (!faction) {
            return { success: false, message: '势力不存在' };
        }

        this.alignment.path = 'exclusive';
        this.alignment.primaryFaction = primaryFactionId;
        faction.isExclusiveAlly = true;

        return {
            success: true,
            message: `已与 ${primaryFactionId} 建立独占同盟关系！声望获取 +50%`
        };
    }

    /**
     * 保持中立
     */
    stayNeutral(): void {
        this.alignment.path = 'neutral';
        this.alignment.primaryFaction = undefined;
    }

    // ============ 工具方法 ============

    private calculateTier(reputation: number): 1 | 2 | 3 | 4 | 5 {
        for (let i = FACTION_CONSTANTS.TIER_THRESHOLDS.length - 1; i >= 0; i--) {
            if (reputation >= FACTION_CONSTANTS.TIER_THRESHOLDS[i]) {
                return (i + 1) as 1 | 2 | 3 | 4 | 5;
            }
        }
        return 1;
    }

    private updateRelation(faction: FactionState): void {
        const rep = faction.reputation.current;
        const thresholds = FACTION_CONSTANTS.RELATION_THRESHOLDS;

        if (rep >= thresholds.allied) faction.relation = 'allied';
        else if (rep >= thresholds.friendly) faction.relation = 'friendly';
        else if (rep >= thresholds.neutral) faction.relation = 'neutral';
        else if (rep >= thresholds.hostile) faction.relation = 'hostile';
        else faction.relation = 'enemy';
    }

    private getTierUnlocks(factionId: FactionId, tier: number): string[] {
        // 这里返回根据势力和阶段定义的解锁内容
        // 实际实现需要从数据文件读取
        const unlockMap: Record<string, Record<number, string[]>> = {
            'quantum-corp': {
                2: ['recipe_quantum_noodles', 'shop_tech_gear'],
                3: ['area_tech_district', 'recipe_nano_soup'],
                4: ['cyberware_quantum_link'],
                5: ['ending_quantum_ascension']
            },
            'shadow-syndicate': {
                2: ['shop_black_market_basic'],
                3: ['area_underground', 'recipe_shadow_brew'],
                4: ['cyberware_ghost_module'],
                5: ['ending_shadow_emperor']
            }
        };

        return unlockMap[factionId]?.[tier] || [];
    }

    private checkDayReset(): void {
        const today = new Date().toDateString();
        if (today !== this.lastDayReset) {
            this.dailyRepeatableCount = 0;
            this.lastDayReset = today;
        }
    }

    // ============ 查询方法 ============

    getFactionState(factionId: FactionId): FactionState | undefined {
        return this.factions.get(factionId);
    }

    getAllFactions(): FactionState[] {
        return Array.from(this.factions.values());
    }

    getAlignmentState(): PlayerAlignmentState {
        return { ...this.alignment };
    }

    getAvailableQuests(factionId: FactionId): FactionQuest[] {
        const faction = this.factions.get(factionId);
        if (!faction) return [];

        return Array.from(this.allQuests.values()).filter(q =>
            q.factionId === factionId &&
            q.status === 'available' &&
            q.requiredTier <= faction.reputation.tier
        );
    }

    getActiveQuests(): FactionQuest[] {
        return Array.from(this.allQuests.values()).filter(q => q.status === 'active');
    }

    // ============ 序列化 ============

    serialize(): {
        factions: Array<[FactionId, FactionState]>;
        alignment: PlayerAlignmentState;
        quests: Array<[QuestId, FactionQuest]>;
    } {
        return {
            factions: Array.from(this.factions.entries()),
            alignment: this.alignment,
            quests: Array.from(this.allQuests.entries())
        };
    }

    /**
     * 加载任务数据
     */
    loadQuests(quests: FactionQuest[]): void {
        for (const quest of quests) {
            this.allQuests.set(quest.id, quest);
        }
    }
}

// ============ 导出工厂函数 ============

export function createFactionManager(
    savedFactions?: Array<[FactionId, FactionState]>,
    savedAlignment?: PlayerAlignmentState,
    savedQuests?: Array<[QuestId, FactionQuest]>
): FactionManager {
    return new FactionManager(savedFactions, savedAlignment, savedQuests);
}
