/**
 * 游戏核心系统模块导出
 */

// 经济系统
export {
    EconomyManager,
    createEconomyManager,
    ECONOMY_CONSTANTS,
    type Currency,
    type PriceTag,
    type TransactionResult,
    type RewardPackage,
    type EconomySource,
    type EconomySink
} from './economy-system';

// 库存系统
export {
    InventoryManager,
    createInventoryManager,
    rollDishQuality,
    INVENTORY_CONSTANTS,
    type ItemQuality,
    type IngredientStack,
    type CookedDish,
    type Inventory,
    type InventorySerializable
} from './inventory-system';

// 势力系统
export {
    FactionManager,
    createFactionManager,
    FACTION_CONSTANTS,
    type FactionId,
    type QuestId,
    type FactionRelation,
    type QuestStatus,
    type AlignmentPath,
    type FactionReputation,
    type FactionQuest,
    type QuestObjective,
    type QuestReward,
    type FactionState,
    type FactionConflictEvent,
    type PlayerAlignmentState
} from './faction-system';

// Roguelite 系统
export {
    RogueliteManager,
    createRogueliteManager,
    CHALLENGE_MODIFIERS,
    PERMANENT_PERKS,
    type ChallengeModifier,
    type ModifierEffect,
    type DailyChallenge,
    type BonusObjective,
    type AbyssRun,
    type MetaProgression,
    type PermanentPerk
} from './roguelite-system';
