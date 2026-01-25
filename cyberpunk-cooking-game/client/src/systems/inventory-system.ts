/**
 * 库存管理系统 - 原料与成品料理管理
 */

// ============ 类型定义 ============

export type ItemQuality = 'S' | 'A' | 'B' | 'C' | 'D';

export interface IngredientStack {
    id: string;
    name: string;
    quantity: number;
    maxStack: number;
    rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
    category: 'meat' | 'vegetable' | 'spice' | 'quantum' | 'synthetic';
    expiresAt?: string; // ISO 日期字符串，可选过期时间
}

export interface CookedDish {
    id: string;
    recipeId: string;
    name: string;
    quality: ItemQuality;
    quantity: number;
    cookedAt: string; // ISO 时间戳
    chef: string; // 烹饪者 ID
    bonusEffects?: string[];
}

export interface Inventory {
    ingredients: Map<string, IngredientStack>;
    cookedDishes: Map<string, CookedDish[]>; // 按配方 ID 分组
    maxSlots: number;
    usedSlots: number;
}

export interface InventorySerializable {
    ingredients: Array<[string, IngredientStack]>;
    cookedDishes: Array<[string, CookedDish[]]>;
    maxSlots: number;
    usedSlots: number;
}

// ============ 库存常量 ============

export const INVENTORY_CONSTANTS = {
    DEFAULT_MAX_SLOTS: 50,
    SLOT_EXPANSION_COST: 1000, // 每次扩容费用
    SLOT_EXPANSION_AMOUNT: 10,
    MAX_POSSIBLE_SLOTS: 200,
    DISH_FRESHNESS_HOURS: 48, // 料理保鲜时间

    // 品质概率分布（烹饪时）
    QUALITY_WEIGHTS: {
        base: { S: 0.05, A: 0.15, B: 0.30, C: 0.35, D: 0.15 },
        skilled: { S: 0.10, A: 0.25, B: 0.35, C: 0.25, D: 0.05 },
        master: { S: 0.20, A: 0.35, B: 0.30, C: 0.15, D: 0.00 }
    } as Record<string, Record<ItemQuality, number>>,

    // 原料稀有度颜色
    RARITY_COLORS: {
        common: '#9CA3AF',
        uncommon: '#10B981',
        rare: '#3B82F6',
        epic: '#8B5CF6',
        legendary: '#F59E0B'
    }
};

// ============ 库存管理器类 ============

export class InventoryManager {
    private inventory: Inventory;

    constructor(savedData?: InventorySerializable) {
        if (savedData) {
            this.inventory = {
                ingredients: new Map(savedData.ingredients),
                cookedDishes: new Map(savedData.cookedDishes),
                maxSlots: savedData.maxSlots,
                usedSlots: savedData.usedSlots
            };
        } else {
            this.inventory = {
                ingredients: new Map(),
                cookedDishes: new Map(),
                maxSlots: INVENTORY_CONSTANTS.DEFAULT_MAX_SLOTS,
                usedSlots: 0
            };
        }
    }

    // ============ 原料管理 ============

    /**
     * 添加原料
     */
    addIngredient(ingredient: Omit<IngredientStack, 'quantity'>, quantity: number): {
        success: boolean;
        message: string;
        actualAdded: number;
    } {
        const existing = this.inventory.ingredients.get(ingredient.id);

        if (existing) {
            // 计算可添加数量
            const spaceInStack = existing.maxStack - existing.quantity;
            const actualAdded = Math.min(quantity, spaceInStack);

            existing.quantity += actualAdded;

            return {
                success: actualAdded > 0,
                message: actualAdded === quantity
                    ? `添加了 ${actualAdded} 个 ${ingredient.name}`
                    : `添加了 ${actualAdded} 个 ${ingredient.name}，堆叠已满`,
                actualAdded
            };
        } else {
            // 检查槽位
            if (this.inventory.usedSlots >= this.inventory.maxSlots) {
                return {
                    success: false,
                    message: '库存已满，请扩容或清理',
                    actualAdded: 0
                };
            }

            const maxStack = ingredient.maxStack || 99;
            const actualAdded = Math.min(quantity, maxStack);

            this.inventory.ingredients.set(ingredient.id, {
                ...ingredient,
                quantity: actualAdded,
                maxStack
            });
            this.inventory.usedSlots++;

            return {
                success: true,
                message: `获得新原料：${ingredient.name} x${actualAdded}`,
                actualAdded
            };
        }
    }

    /**
     * 消耗原料
     */
    consumeIngredient(ingredientId: string, quantity: number): {
        success: boolean;
        message: string;
        remaining: number;
    } {
        const ingredient = this.inventory.ingredients.get(ingredientId);

        if (!ingredient) {
            return {
                success: false,
                message: '原料不存在',
                remaining: 0
            };
        }

        if (ingredient.quantity < quantity) {
            return {
                success: false,
                message: `${ingredient.name} 不足，需要 ${quantity}，仅剩 ${ingredient.quantity}`,
                remaining: ingredient.quantity
            };
        }

        ingredient.quantity -= quantity;
        const remaining = ingredient.quantity;

        // 如果用完了，移除这个槽位
        if (ingredient.quantity <= 0) {
            this.inventory.ingredients.delete(ingredientId);
            this.inventory.usedSlots--;
        }

        return {
            success: true,
            message: `消耗了 ${quantity} 个 ${ingredient.name}`,
            remaining
        };
    }

    /**
     * 检查原料是否足够
     */
    hasEnoughIngredients(requirements: Array<{ id: string; quantity: number }>): {
        canCraft: boolean;
        missing: Array<{ id: string; name: string; required: number; have: number }>;
    } {
        const missing: Array<{ id: string; name: string; required: number; have: number }> = [];

        for (const req of requirements) {
            const ingredient = this.inventory.ingredients.get(req.id);
            const have = ingredient?.quantity || 0;

            if (have < req.quantity) {
                missing.push({
                    id: req.id,
                    name: ingredient?.name || req.id,
                    required: req.quantity,
                    have
                });
            }
        }

        return {
            canCraft: missing.length === 0,
            missing
        };
    }

    // ============ 成品料理管理 ============

    /**
     * 添加烹饪完成的料理
     */
    addCookedDish(dish: Omit<CookedDish, 'cookedAt'>): {
        success: boolean;
        message: string;
    } {
        if (this.inventory.usedSlots >= this.inventory.maxSlots) {
            return {
                success: false,
                message: '库存已满'
            };
        }

        const newDish: CookedDish = {
            ...dish,
            cookedAt: new Date().toISOString()
        };

        const existing = this.inventory.cookedDishes.get(dish.recipeId);

        if (existing) {
            existing.push(newDish);
        } else {
            this.inventory.cookedDishes.set(dish.recipeId, [newDish]);
            this.inventory.usedSlots++;
        }

        return {
            success: true,
            message: `${dish.name} [${dish.quality}级] 已添加到库存`
        };
    }

    /**
     * 消耗料理（用于配送）
     */
    consumeDish(recipeId: string, preferredQuality?: ItemQuality): {
        success: boolean;
        dish?: CookedDish;
        message: string;
    } {
        const dishes = this.inventory.cookedDishes.get(recipeId);

        if (!dishes || dishes.length === 0) {
            return {
                success: false,
                message: '没有该料理的库存'
            };
        }

        // 如果指定了品质，优先匹配
        let dishIndex = -1;
        if (preferredQuality) {
            dishIndex = dishes.findIndex(d => d.quality === preferredQuality);
        }

        // 如果没有匹配或没有指定，使用 FIFO（先进先出）
        if (dishIndex === -1) {
            dishIndex = 0;
        }

        const [consumedDish] = dishes.splice(dishIndex, 1);

        // 如果该配方没有更多料理，移除槽位
        if (dishes.length === 0) {
            this.inventory.cookedDishes.delete(recipeId);
            this.inventory.usedSlots--;
        }

        return {
            success: true,
            dish: consumedDish,
            message: `使用了 ${consumedDish.name} [${consumedDish.quality}级]`
        };
    }

    /**
     * 获取特定配方的料理数量
     */
    getDishCount(recipeId: string): number {
        const dishes = this.inventory.cookedDishes.get(recipeId);
        return dishes?.length || 0;
    }

    /**
     * 获取特定配方的最高品质料理
     */
    getBestDish(recipeId: string): CookedDish | null {
        const dishes = this.inventory.cookedDishes.get(recipeId);
        if (!dishes || dishes.length === 0) return null;

        const qualityOrder: ItemQuality[] = ['S', 'A', 'B', 'C', 'D'];
        return dishes.reduce((best, current) => {
            const bestIdx = qualityOrder.indexOf(best.quality);
            const currentIdx = qualityOrder.indexOf(current.quality);
            return currentIdx < bestIdx ? current : best;
        });
    }

    // ============ 槽位管理 ============

    /**
     * 扩容库存
     */
    expandSlots(): {
        success: boolean;
        cost: number;
        newMaxSlots: number;
        message: string;
    } {
        if (this.inventory.maxSlots >= INVENTORY_CONSTANTS.MAX_POSSIBLE_SLOTS) {
            return {
                success: false,
                cost: 0,
                newMaxSlots: this.inventory.maxSlots,
                message: '库存已达最大容量'
            };
        }

        this.inventory.maxSlots += INVENTORY_CONSTANTS.SLOT_EXPANSION_AMOUNT;

        return {
            success: true,
            cost: INVENTORY_CONSTANTS.SLOT_EXPANSION_COST,
            newMaxSlots: this.inventory.maxSlots,
            message: `库存扩容成功！当前容量：${this.inventory.maxSlots}`
        };
    }

    // ============ 工具方法 ============

    /**
     * 清理过期物品
     */
    cleanupExpired(): { ingredientsRemoved: number; dishesRemoved: number } {
        const now = new Date();
        let ingredientsRemoved = 0;
        let dishesRemoved = 0;

        // 清理过期原料
        for (const [id, ingredient] of this.inventory.ingredients) {
            if (ingredient.expiresAt && new Date(ingredient.expiresAt) < now) {
                this.inventory.ingredients.delete(id);
                this.inventory.usedSlots--;
                ingredientsRemoved++;
            }
        }

        // 清理不新鲜的料理
        const freshnessLimit = new Date(now.getTime() - INVENTORY_CONSTANTS.DISH_FRESHNESS_HOURS * 60 * 60 * 1000);

        for (const [recipeId, dishes] of this.inventory.cookedDishes) {
            const freshDishes = dishes.filter(d => new Date(d.cookedAt) > freshnessLimit);
            dishesRemoved += dishes.length - freshDishes.length;

            if (freshDishes.length === 0) {
                this.inventory.cookedDishes.delete(recipeId);
                this.inventory.usedSlots--;
            } else {
                this.inventory.cookedDishes.set(recipeId, freshDishes);
            }
        }

        return { ingredientsRemoved, dishesRemoved };
    }

    /**
     * 获取库存状态
     */
    getStatus(): {
        usedSlots: number;
        maxSlots: number;
        ingredientTypes: number;
        totalDishes: number;
    } {
        let totalDishes = 0;
        for (const dishes of this.inventory.cookedDishes.values()) {
            totalDishes += dishes.length;
        }

        return {
            usedSlots: this.inventory.usedSlots,
            maxSlots: this.inventory.maxSlots,
            ingredientTypes: this.inventory.ingredients.size,
            totalDishes
        };
    }

    /**
     * 序列化（用于存储）
     */
    serialize(): InventorySerializable {
        return {
            ingredients: Array.from(this.inventory.ingredients.entries()),
            cookedDishes: Array.from(this.inventory.cookedDishes.entries()),
            maxSlots: this.inventory.maxSlots,
            usedSlots: this.inventory.usedSlots
        };
    }

    /**
     * 获取所有原料列表
     */
    getAllIngredients(): IngredientStack[] {
        return Array.from(this.inventory.ingredients.values());
    }

    /**
     * 获取所有料理列表
     */
    getAllDishes(): CookedDish[] {
        const allDishes: CookedDish[] = [];
        for (const dishes of this.inventory.cookedDishes.values()) {
            allDishes.push(...dishes);
        }
        return allDishes;
    }
}

// ============ 品质随机生成 ============

/**
 * 根据厨师技能等级随机生成料理品质
 */
export function rollDishQuality(
    skillLevel: number,
    recipesMastered: number,
    hasLuckBonus: boolean = false
): ItemQuality {
    // 确定使用哪个概率表
    let weights: Record<ItemQuality, number>;
    if (skillLevel >= 50 || recipesMastered >= 20) {
        weights = { ...INVENTORY_CONSTANTS.QUALITY_WEIGHTS.master };
    } else if (skillLevel >= 20 || recipesMastered >= 10) {
        weights = { ...INVENTORY_CONSTANTS.QUALITY_WEIGHTS.skilled };
    } else {
        weights = { ...INVENTORY_CONSTANTS.QUALITY_WEIGHTS.base };
    }

    // 幸运加成增加 S 级概率
    if (hasLuckBonus) {
        weights.S *= 1.5;
        weights.D *= 0.5;
    }

    // 归一化
    const total = Object.values(weights).reduce((a, b) => a + b, 0);

    const roll = Math.random() * total;
    let cumulative = 0;

    for (const [quality, weight] of Object.entries(weights) as Array<[ItemQuality, number]>) {
        cumulative += weight;
        if (roll < cumulative) {
            return quality;
        }
    }

    return 'C'; // 默认
}

// ============ 导出工厂函数 ============

export function createInventoryManager(savedData?: InventorySerializable): InventoryManager {
    return new InventoryManager(savedData);
}
