/**
 * 经济系统管理器 - 双币制货币体系
 * 量子币 (Quantum Coins): 普通货币，用于日常交易
 * 神经碎片 (Neural Shards): 高阶稀有货币，用于高级解锁和付费点预留
 */

// ============ 类型定义 ============

export interface Currency {
    quantumCoins: number;
    neuralShards: number;
}

export interface PriceTag {
    quantumCoins?: number;
    neuralShards?: number;
}

export interface TransactionResult {
    success: boolean;
    message: string;
    newBalance?: Currency;
}

export interface RewardPackage {
    quantumCoins?: number;
    neuralShards?: number;
    exp?: number;
    reputation?: Record<string, number>;
    items?: Array<{ id: string; quantity: number }>;
}

export type EconomySource =
    | 'delivery_reward'      // 配送奖励
    | 'combat_loot'          // 战斗掉落
    | 'daily_reward'         // 每日奖励
    | 'quest_reward'         // 任务奖励
    | 'achievement_reward'   // 成就奖励
    | 'abyss_clear'          // 深渊通关
    | 'sell_item'            // 出售物品
    | 'faction_bonus';       // 势力奖励

export type EconomySink =
    | 'purchase_ingredient'  // 购买原料
    | 'purchase_recipe'      // 购买配方
    | 'upgrade_cyberware'    // 升级义体
    | 'repair_cyberware'     // 义体维护
    | 'unlock_area'          // 解锁区域
    | 'shop_purchase'        // 商店购买
    | 'faction_tribute';     // 势力进贡

// ============ 经济常量 ============

export const ECONOMY_CONSTANTS = {
    // 货币转换率（仅供参考，神经碎片不可直接购买）
    COINS_TO_SHARDS_DISPLAY_RATE: 1000,

    // 通货膨胀控制
    MAX_DAILY_COIN_GAIN: 50000,
    MAX_DAILY_SHARD_GAIN: 10,

    // 品质加成系数
    QUALITY_MULTIPLIERS: {
        'S': 2.0,
        'A': 1.5,
        'B': 1.2,
        'C': 1.0,
        'D': 0.8
    } as Record<string, number>,

    // 动态价格波动范围
    PRICE_FLUCTUATION_MIN: 0.8,
    PRICE_FLUCTUATION_MAX: 1.3,

    // VIP 折扣
    VIP_DISCOUNTS: {
        0: 1.0,
        1: 0.95,
        2: 0.90,
        3: 0.85,
        4: 0.80,
        5: 0.75
    } as Record<number, number>
};

// ============ 经济管理器类 ============

export class EconomyManager {
    private currency: Currency;
    private vipLevel: number;
    private dailyGains: { coins: number; shards: number };
    private lastDayReset: string;

    constructor(initialCurrency: Currency, vipLevel: number = 0) {
        this.currency = { ...initialCurrency };
        this.vipLevel = vipLevel;
        this.dailyGains = { coins: 0, shards: 0 };
        this.lastDayReset = new Date().toDateString();
    }

    // ============ 资源源 (Sources) ============

    /**
     * 配送奖励结算
     */
    grantDeliveryReward(
        baseReward: number,
        dishQuality: 'S' | 'A' | 'B' | 'C' | 'D',
        deliveryTime: 'perfect' | 'good' | 'late',
        factionBonus: number = 0
    ): RewardPackage {
        this.checkDayReset();

        const qualityMultiplier = ECONOMY_CONSTANTS.QUALITY_MULTIPLIERS[dishQuality];
        const timeMultiplier = deliveryTime === 'perfect' ? 1.3 : deliveryTime === 'good' ? 1.0 : 0.7;
        const factionMultiplier = 1 + (factionBonus / 100);

        const finalCoins = Math.floor(
            baseReward * qualityMultiplier * timeMultiplier * factionMultiplier
        );

        // S级品质有概率获得神经碎片
        let neuralShards = 0;
        if (dishQuality === 'S' && Math.random() < 0.15) {
            neuralShards = 1;
        }

        this.addCurrency({ quantumCoins: finalCoins, neuralShards });

        return {
            quantumCoins: finalCoins,
            neuralShards
        };
    }

    /**
     * 战斗掉落奖励
     */
    grantCombatLoot(
        enemyLevel: number,
        enemyRarity: 'common' | 'elite' | 'boss',
        isAbyssMode: boolean = false
    ): RewardPackage {
        this.checkDayReset();

        const baseCoins = enemyLevel * 10;
        const rarityMultiplier = enemyRarity === 'boss' ? 5 : enemyRarity === 'elite' ? 2 : 1;
        const abyssMultiplier = isAbyssMode ? 1.5 : 1.0;

        const finalCoins = Math.floor(baseCoins * rarityMultiplier * abyssMultiplier);

        // Boss 级别敌人有概率掉落神经碎片
        let neuralShards = 0;
        if (enemyRarity === 'boss' && Math.random() < 0.25) {
            neuralShards = Math.floor(Math.random() * 3) + 1;
        } else if (enemyRarity === 'elite' && Math.random() < 0.05) {
            neuralShards = 1;
        }

        this.addCurrency({ quantumCoins: finalCoins, neuralShards });

        return {
            quantumCoins: finalCoins,
            neuralShards
        };
    }

    /**
     * 任务完成奖励
     */
    grantQuestReward(_questId: string, reward: RewardPackage): RewardPackage {
        this.checkDayReset();

        const coins = reward.quantumCoins || 0;
        const shards = reward.neuralShards || 0;

        this.addCurrency({ quantumCoins: coins, neuralShards: shards });

        return {
            quantumCoins: coins,
            neuralShards: shards,
            exp: reward.exp,
            reputation: reward.reputation,
            items: reward.items
        };
    }

    /**
     * 深渊通关奖励
     */
    grantAbyssClearReward(floorLevel: number): RewardPackage {
        this.checkDayReset();

        // 每层递增奖励
        const baseCoins = 500 + (floorLevel * 100);
        const baseShards = Math.floor(floorLevel / 5); // 每5层给1个碎片

        this.addCurrency({ quantumCoins: baseCoins, neuralShards: baseShards });

        return {
            quantumCoins: baseCoins,
            neuralShards: baseShards
        };
    }

    // ============ 资源汇 (Sinks) ============

    /**
     * 购买物品
     */
    purchase(price: PriceTag): TransactionResult {
        const requiredCoins = price.quantumCoins || 0;
        const requiredShards = price.neuralShards || 0;

        // 应用 VIP 折扣（仅对量子币生效）
        const discount = ECONOMY_CONSTANTS.VIP_DISCOUNTS[this.vipLevel] || 1.0;
        const discountedCoins = Math.floor(requiredCoins * discount);

        if (this.currency.quantumCoins < discountedCoins) {
            return {
                success: false,
                message: `量子币不足！需要 ${discountedCoins}，当前 ${this.currency.quantumCoins}`
            };
        }

        if (this.currency.neuralShards < requiredShards) {
            return {
                success: false,
                message: `神经碎片不足！需要 ${requiredShards}，当前 ${this.currency.neuralShards}`
            };
        }

        this.currency.quantumCoins -= discountedCoins;
        this.currency.neuralShards -= requiredShards;

        return {
            success: true,
            message: `购买成功！消耗 ${discountedCoins} 量子币${requiredShards > 0 ? ` + ${requiredShards} 神经碎片` : ''}`,
            newBalance: { ...this.currency }
        };
    }

    /**
     * 升级义体
     */
    upgradeCyberware(
        currentLevel: number,
        baseUpgradeCost: number
    ): TransactionResult {
        // 升级成本指数增长
        const cost = Math.floor(baseUpgradeCost * Math.pow(1.5, currentLevel));
        const shardCost = currentLevel >= 5 ? Math.floor(currentLevel / 5) : 0;

        return this.purchase({
            quantumCoins: cost,
            neuralShards: shardCost
        });
    }

    /**
     * 解锁区域
     */
    unlockArea(_areaId: string, unlockCost: PriceTag): TransactionResult {
        return this.purchase(unlockCost);
    }

    // ============ 动态价格系统 ============

    /**
     * 计算动态市场价格
     */
    calculateDynamicPrice(
        basePrice: number,
        supplyLevel: 'abundant' | 'normal' | 'scarce' | 'rare',
        demandLevel: 'low' | 'normal' | 'high' | 'critical'
    ): number {
        const supplyMultiplier = {
            abundant: 0.8,
            normal: 1.0,
            scarce: 1.3,
            rare: 1.8
        }[supplyLevel];

        const demandMultiplier = {
            low: 0.85,
            normal: 1.0,
            high: 1.25,
            critical: 1.6
        }[demandLevel];

        // 添加随机波动
        const fluctuation = ECONOMY_CONSTANTS.PRICE_FLUCTUATION_MIN +
            Math.random() * (ECONOMY_CONSTANTS.PRICE_FLUCTUATION_MAX - ECONOMY_CONSTANTS.PRICE_FLUCTUATION_MIN);

        return Math.floor(basePrice * supplyMultiplier * demandMultiplier * fluctuation);
    }

    // ============ 工具方法 ============

    private addCurrency(amount: { quantumCoins?: number; neuralShards?: number }): void {
        const coins = amount.quantumCoins || 0;
        const shards = amount.neuralShards || 0;

        // 每日上限检查
        if (this.dailyGains.coins + coins > ECONOMY_CONSTANTS.MAX_DAILY_COIN_GAIN) {
            // 超出部分不计入（防止刷币）
            const allowedCoins = Math.max(0, ECONOMY_CONSTANTS.MAX_DAILY_COIN_GAIN - this.dailyGains.coins);
            this.currency.quantumCoins += allowedCoins;
            this.dailyGains.coins += allowedCoins;
        } else {
            this.currency.quantumCoins += coins;
            this.dailyGains.coins += coins;
        }

        if (this.dailyGains.shards + shards > ECONOMY_CONSTANTS.MAX_DAILY_SHARD_GAIN) {
            const allowedShards = Math.max(0, ECONOMY_CONSTANTS.MAX_DAILY_SHARD_GAIN - this.dailyGains.shards);
            this.currency.neuralShards += allowedShards;
            this.dailyGains.shards += allowedShards;
        } else {
            this.currency.neuralShards += shards;
            this.dailyGains.shards += shards;
        }
    }

    private checkDayReset(): void {
        const today = new Date().toDateString();
        if (today !== this.lastDayReset) {
            this.dailyGains = { coins: 0, shards: 0 };
            this.lastDayReset = today;
        }
    }

    getBalance(): Currency {
        return { ...this.currency };
    }

    setVipLevel(level: number): void {
        this.vipLevel = Math.max(0, Math.min(5, level));
    }

    getDailyProgress(): { coins: number; shards: number; maxCoins: number; maxShards: number } {
        return {
            coins: this.dailyGains.coins,
            shards: this.dailyGains.shards,
            maxCoins: ECONOMY_CONSTANTS.MAX_DAILY_COIN_GAIN,
            maxShards: ECONOMY_CONSTANTS.MAX_DAILY_SHARD_GAIN
        };
    }
}

// ============ 导出工厂函数 ============

export function createEconomyManager(
    quantumCoins: number = 1000,
    neuralShards: number = 0,
    vipLevel: number = 0
): EconomyManager {
    return new EconomyManager({ quantumCoins, neuralShards }, vipLevel);
}
