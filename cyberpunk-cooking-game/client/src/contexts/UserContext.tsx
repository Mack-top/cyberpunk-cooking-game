import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, ReactNode } from 'react';
import { StorageManager } from '../data/storage-manager';
import advancedData from '../data/db/advanced_systems.json';
import factionsData from '../data/db/factions.json';

// 导入新系统
import {
    createEconomyManager,
    createInventoryManager,
    createFactionManager,
    createRogueliteManager,
    type Currency,
    type InventorySerializable,
    type FactionState,
    type PlayerAlignmentState,
    type FactionQuest,
    type MetaProgression,
    type ItemQuality,
    type RewardPackage
} from '../systems';

// ============ 类型定义 ============

interface UserProfile {
    id: string;
    name: string;
    avatar: string;
}

interface Skill {
    id: string;
    name: string;
    level: number;
    exp: number;
    next_level_exp: number;
    icon: string;
}

// 扩展的游戏状态接口
interface GameStats {
    // 基础信息
    level: number;
    exp: number;
    maxExp: number;
    next_level_exp: number;

    // 双币制货币系统
    quantumCoins: number;
    neuralShards: number;
    credits: number; // 保留兼容
    gems: number; // 保留兼容

    // 配方与区域
    unlockedRecipes: string[];
    unlockedAreas: string[];
    completedMissions: string[];
    completedChallenges: string[];

    // 声望系统（简化版，详细数据在 factionData 中）
    reputation: Record<string, number>;

    // 属性与技能
    attributes: {
        strength: number;
        agility: number;
        intelligence: number;
        constitution: number;
        available_points: number;
    };
    skills: Skill[];
    talents: {
        id: string;
        name: string;
        level: number;
        maxLevel: number;
        description: string;
    }[];

    // VIP
    vip_status: {
        level: number;
        endDate: string;
    };

    // 新增：库存数据
    inventory: InventorySerializable;

    // 新增：势力详细数据
    factionData: {
        factions: Array<[string, FactionState]>;
        alignment: PlayerAlignmentState;
        quests: Array<[string, FactionQuest]>;
    };

    // 新增：Roguelite 元进度
    metaProgression: MetaProgression;
}

// Context 类型
interface UserContextType {
    activeUser: UserProfile | null;
    gameStats: GameStats;
    allUsers: UserProfile[];

    // 基础操作
    updateStats: (updates: Partial<GameStats>) => void;
    unlockRecipe: (recipeId: string) => void;
    switchUser: (userId: string) => void;
    createUser: (name: string, avatar: string) => void;
    logout: () => void;

    // 新增：经济系统操作
    addCurrency: (coins: number, shards?: number) => void;
    spendCurrency: (coins: number, shards?: number) => { success: boolean; message: string };
    grantDeliveryReward: (baseReward: number, dishQuality: ItemQuality, deliveryTime: 'perfect' | 'good' | 'late') => RewardPackage;
    grantCombatReward: (enemyLevel: number, enemyRarity: 'common' | 'elite' | 'boss', isAbyss?: boolean) => RewardPackage;

    // 新增：库存操作
    addIngredient: (id: string, name: string, quantity: number, rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary') => { success: boolean; message: string };
    consumeIngredient: (id: string, quantity: number) => { success: boolean; message: string };
    addCookedDish: (recipeId: string, name: string, quality: ItemQuality) => { success: boolean; message: string };
    consumeDish: (recipeId: string, preferredQuality?: ItemQuality) => { success: boolean; dish?: any; message: string };
    getInventoryStatus: () => { usedSlots: number; maxSlots: number; ingredientTypes: number; totalDishes: number };

    // 新增：势力操作
    addFactionReputation: (factionId: string, amount: number) => { newReputation: number; tierUp: boolean; unlocks: string[] };
    chooseFactionPath: (factionId: string, isExclusive: boolean) => { success: boolean; message: string };

    // 新增：Roguelite 操作
    getDailyChallenge: () => any;
    startAbyssRun: () => any;
    getMetaProgress: () => MetaProgression;
    unlockPerk: (perkId: string) => { success: boolean; message: string };
}

// ============ 初始状态生成 ============

const getInitialStats = (): GameStats => {
    const baseSkills = JSON.parse(JSON.stringify(advancedData.skills));
    const baseTalents = JSON.parse(JSON.stringify(advancedData.character.talents));
    const baseAttributes = JSON.parse(JSON.stringify(advancedData.character.attributes));
    const baseVip = JSON.parse(JSON.stringify(advancedData.character.vip_status));

    return {
        level: 1,
        exp: 0,
        maxExp: 1000,
        next_level_exp: 1000,

        // 双币制
        quantumCoins: 1000,
        neuralShards: 0,
        credits: 1000,
        gems: 50,

        unlockedRecipes: [],
        unlockedAreas: ["area-001"],
        completedMissions: [],
        completedChallenges: [],

        reputation: { 'quantum-corp': 0, 'shadow-syndicate': 0 },

        attributes: baseAttributes,
        skills: baseSkills,
        talents: baseTalents,
        vip_status: baseVip,

        // 新增字段默认值
        inventory: {
            ingredients: [],
            cookedDishes: [],
            maxSlots: 50,
            usedSlots: 0
        },

        factionData: {
            factions: factionsData.factions.map(f => [f.id, {
                id: f.id,
                reputation: 0,
                tier: 1,
                unlockedPerks: [],
                exclusive: false
            }] as [string, FactionState]),
            alignment: {
                path: 'neutral',
                conflictHistory: [],
                choicesMade: []
            },
            quests: []
        },

        metaProgression: {
            permanentPoints: 0,
            unlockedPerks: [],
            totalAbyssClears: 0,
            totalDailiesCompleted: 0,
            highestAbyssFloor: 0,
            lifetimeCoinsEarned: 0,
            lifetimeShardsEarned: 0
        }
    };
};

// ============ Context 创建 ============

const UserContext = createContext<UserContextType | undefined>(undefined);

// ============ Provider 组件 ============

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [activeUser, setActiveUser] = useState<UserProfile | null>(() => {
        const lastUser = StorageManager.load('system', 'last_active_user', null);
        return lastUser;
    });

    // 深度合并统计数据
    const mergeStats = (saved: Record<string, any>, defaults: GameStats): GameStats => {
        return {
            ...defaults,
            ...saved,
            reputation: { ...defaults.reputation, ...(saved.reputation || {}) },
            attributes: { ...defaults.attributes, ...(saved.attributes || {}) },
            skills: Array.isArray(saved.skills) ? saved.skills : defaults.skills,
            talents: Array.isArray(saved.talents) ? saved.talents : defaults.talents,
            unlockedRecipes: Array.isArray(saved.unlockedRecipes) ? saved.unlockedRecipes : defaults.unlockedRecipes,
            unlockedAreas: Array.isArray(saved.unlockedAreas) ? saved.unlockedAreas : defaults.unlockedAreas,
            completedMissions: Array.isArray(saved.completedMissions) ? saved.completedMissions : defaults.completedMissions,
            completedChallenges: Array.isArray(saved.completedChallenges) ? saved.completedChallenges : defaults.completedChallenges,
            // 新增字段合并
            inventory: saved.inventory || defaults.inventory,
            factionData: saved.factionData || defaults.factionData,
            metaProgression: { ...defaults.metaProgression, ...(saved.metaProgression || {}) }
        };
    };

    const [gameStats, setGameStats] = useState<GameStats>(() => {
        const defaults = getInitialStats();
        if (!activeUser) return defaults;

        const saved = StorageManager.load(activeUser.id, 'game_stats', null);
        return saved ? mergeStats(saved, defaults) : defaults;
    });

    const [allUsers, setAllUsers] = useState<UserProfile[]>(() => {
        const userIds = StorageManager.getUserIds();
        if (userIds.length === 0) {
            return activeUser ? [activeUser] : [];
        }
        return userIds.map(id => StorageManager.load(id, 'profile', { id, name: id, avatar: '👤' }));
    });

    // 系统管理器实例（使用 useMemo 确保随状态更新）
    const economyManager = useMemo(() =>
        createEconomyManager(gameStats.quantumCoins, gameStats.neuralShards, gameStats.vip_status.level),
        [gameStats.quantumCoins, gameStats.neuralShards, gameStats.vip_status.level]
    );

    const inventoryManager = useMemo(() =>
        createInventoryManager(gameStats.inventory),
        [gameStats.inventory]
    );

    const factionManager = useMemo(() =>
        createFactionManager(
            gameStats.factionData.factions,
            gameStats.factionData.alignment,
            gameStats.factionData.quests
        ),
        [gameStats.factionData]
    );

    const rogueliteManager = useMemo(() =>
        createRogueliteManager(gameStats.metaProgression),
        [gameStats.metaProgression]
    );

    // 当活跃用户改变时加载对应存档
    useEffect(() => {
        if (!activeUser) return;
        const defaults = getInitialStats();
        const saved = StorageManager.load(activeUser.id, 'game_stats', null);
        setGameStats(saved ? mergeStats(saved, defaults) : defaults);
        StorageManager.save('system', 'last_active_user', activeUser);
    }, [activeUser]);

    // 当统计数据改变时持久化
    useEffect(() => {
        if (!activeUser) return;
        StorageManager.save(activeUser.id, 'game_stats', gameStats);
    }, [gameStats, activeUser]);

    // ============ 基础操作 ============

    const updateStats = useCallback((updates: Partial<GameStats>) => {
        setGameStats(prev => ({ ...prev, ...updates }));
    }, []);

    const unlockRecipe = useCallback((recipeId: string) => {
        setGameStats(prev => {
            if (prev.unlockedRecipes.includes(recipeId)) return prev;
            return {
                ...prev,
                unlockedRecipes: [...prev.unlockedRecipes, recipeId]
            };
        });
    }, []);

    const switchUser = useCallback((userId: string) => {
        const userIdx = allUsers.findIndex(u => u.id === userId);
        if (userIdx !== -1) {
            setActiveUser(allUsers[userIdx]);
        }
    }, [allUsers]);

    const logout = useCallback(() => {
        setActiveUser(null);
        StorageManager.save('system', 'last_active_user', null);
    }, []);

    const createUser = useCallback((name: string, avatar: string) => {
        const newId = `player-${Date.now()}`;
        const newUser: UserProfile = { id: newId, name, avatar };

        StorageManager.save(newId, 'profile', newUser);
        StorageManager.save(newId, 'game_stats', getInitialStats());

        setAllUsers(prev => [...prev, newUser]);
        setActiveUser(newUser);
    }, []);

    // ============ 经济系统操作 ============

    const addCurrency = useCallback((coins: number, shards: number = 0) => {
        setGameStats(prev => ({
            ...prev,
            quantumCoins: prev.quantumCoins + coins,
            neuralShards: prev.neuralShards + shards
        }));
    }, []);

    const spendCurrency = useCallback((coins: number, shards: number = 0): { success: boolean; message: string } => {
        if (gameStats.quantumCoins < coins) {
            return { success: false, message: `量子币不足！需要 ${coins}，当前 ${gameStats.quantumCoins}` };
        }
        if (gameStats.neuralShards < shards) {
            return { success: false, message: `神经碎片不足！需要 ${shards}，当前 ${gameStats.neuralShards}` };
        }

        setGameStats(prev => ({
            ...prev,
            quantumCoins: prev.quantumCoins - coins,
            neuralShards: prev.neuralShards - shards
        }));

        return { success: true, message: `消耗 ${coins} 量子币${shards > 0 ? ` + ${shards} 神经碎片` : ''}` };
    }, [gameStats.quantumCoins, gameStats.neuralShards]);

    const grantDeliveryReward = useCallback((
        baseReward: number,
        dishQuality: ItemQuality,
        deliveryTime: 'perfect' | 'good' | 'late'
    ): RewardPackage => {
        const factionBonus = Object.values(gameStats.reputation).reduce((a, b) => a + b, 0) / 100;
        const reward = economyManager.grantDeliveryReward(baseReward, dishQuality, deliveryTime, factionBonus);

        const balance = economyManager.getBalance();
        setGameStats(prev => ({
            ...prev,
            quantumCoins: balance.quantumCoins,
            neuralShards: balance.neuralShards
        }));

        return reward;
    }, [economyManager, gameStats.reputation]);

    const grantCombatReward = useCallback((
        enemyLevel: number,
        enemyRarity: 'common' | 'elite' | 'boss',
        isAbyss: boolean = false
    ): RewardPackage => {
        const reward = economyManager.grantCombatLoot(enemyLevel, enemyRarity, isAbyss);

        const balance = economyManager.getBalance();
        setGameStats(prev => ({
            ...prev,
            quantumCoins: balance.quantumCoins,
            neuralShards: balance.neuralShards
        }));

        return reward;
    }, [economyManager]);

    // ============ 库存操作 ============

    const addIngredient = useCallback((
        id: string,
        name: string,
        quantity: number,
        rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'
    ): { success: boolean; message: string } => {
        const result = inventoryManager.addIngredient({
            id,
            name,
            maxStack: 99,
            rarity,
            category: 'meat' // 默认类别
        }, quantity);

        setGameStats(prev => ({
            ...prev,
            inventory: inventoryManager.serialize()
        }));

        return { success: result.success, message: result.message };
    }, [inventoryManager]);

    const consumeIngredient = useCallback((id: string, quantity: number): { success: boolean; message: string } => {
        const result = inventoryManager.consumeIngredient(id, quantity);

        if (result.success) {
            setGameStats(prev => ({
                ...prev,
                inventory: inventoryManager.serialize()
            }));
        }

        return { success: result.success, message: result.message };
    }, [inventoryManager]);

    const addCookedDish = useCallback((
        recipeId: string,
        name: string,
        quality: ItemQuality
    ): { success: boolean; message: string } => {
        const result = inventoryManager.addCookedDish({
            id: `dish-${Date.now()}`,
            recipeId,
            name,
            quality,
            quantity: 1,
            chef: activeUser?.id || 'unknown'
        });

        if (result.success) {
            setGameStats(prev => ({
                ...prev,
                inventory: inventoryManager.serialize()
            }));
        }

        return result;
    }, [inventoryManager, activeUser]);

    const consumeDish = useCallback((
        recipeId: string,
        preferredQuality?: ItemQuality
    ): { success: boolean; dish?: any; message: string } => {
        const result = inventoryManager.consumeDish(recipeId, preferredQuality);

        if (result.success) {
            setGameStats(prev => ({
                ...prev,
                inventory: inventoryManager.serialize()
            }));
        }

        return result;
    }, [inventoryManager]);

    const getInventoryStatus = useCallback(() => {
        return inventoryManager.getStatus();
    }, [inventoryManager]);

    // ============ 势力操作 ============

    const addFactionReputation = useCallback((factionId: string, amount: number) => {
        // 确保势力已注册
        if (!factionManager.getFactionState(factionId)) {
            factionManager.registerFaction(factionId);
        }

        const result = factionManager.addReputation(factionId, amount);

        // 更新简化的 reputation 和详细的 factionData
        setGameStats(prev => ({
            ...prev,
            reputation: {
                ...prev.reputation,
                [factionId]: result.newReputation
            },
            factionData: factionManager.serialize()
        }));

        return result;
    }, [factionManager]);

    const chooseFactionPath = useCallback((factionId: string, isExclusive: boolean): { success: boolean; message: string } => {
        if (isExclusive) {
            const result = factionManager.chooseExclusivePath(factionId);
            if (result.success) {
                setGameStats(prev => ({
                    ...prev,
                    factionData: factionManager.serialize()
                }));
            }
            return result;
        } else {
            factionManager.stayNeutral();
            setGameStats(prev => ({
                ...prev,
                factionData: factionManager.serialize()
            }));
            return { success: true, message: '保持中立路线' };
        }
    }, [factionManager]);

    // ============ Roguelite 操作 ============

    const getDailyChallenge = useCallback(() => {
        return rogueliteManager.generateDailyChallenge();
    }, [rogueliteManager]);

    const startAbyssRun = useCallback(() => {
        const run = rogueliteManager.startAbyssRun();
        return run;
    }, [rogueliteManager]);

    const getMetaProgress = useCallback((): MetaProgression => {
        return rogueliteManager.getMetaProgression();
    }, [rogueliteManager]);

    const unlockPerk = useCallback((perkId: string): { success: boolean; message: string } => {
        const result = rogueliteManager.unlockPerk(perkId);

        if (result.success) {
            setGameStats(prev => ({
                ...prev,
                metaProgression: rogueliteManager.serialize()
            }));
        }

        return { success: result.success, message: result.message };
    }, [rogueliteManager]);

    // ============ Provider 返回 ============

    return (
        <UserContext.Provider value={{
            activeUser,
            gameStats,
            allUsers,

            // 基础操作
            updateStats,
            unlockRecipe,
            switchUser,
            createUser,
            logout,

            // 经济系统
            addCurrency,
            spendCurrency,
            grantDeliveryReward,
            grantCombatReward,

            // 库存系统
            addIngredient,
            consumeIngredient,
            addCookedDish,
            consumeDish,
            getInventoryStatus,

            // 势力系统
            addFactionReputation,
            chooseFactionPath,

            // Roguelite 系统
            getDailyChallenge,
            startAbyssRun,
            getMetaProgress,
            unlockPerk
        }}>
            {children}
        </UserContext.Provider>
    );
};

// ============ Hook ============

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
