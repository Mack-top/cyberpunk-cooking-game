/**
 * 烹饪系统 Hook - 集成库存消耗、品质生成和奖励结算
 */

import { useState, useCallback, useMemo } from 'react';
import { useUser } from '@/contexts/UserContext';
import { rollDishQuality, type ItemQuality } from '@/systems';

import recipesData from '@/data/db/recipes.json';
import ingredientsData from '@/data/db/ingredients.json';

// ============ 类型定义 ============

export interface Recipe {
    id: string;
    name: string;
    category: string;
    description: string;
    difficulty: number;
    cookTime: number;
    basePrice: number;
    baseExp: number;
    unlocked: boolean;
    requiredLevel: number;
    requiredReputation?: number;
    requiredFaction?: string;
    ingredients: Array<{
        id: string;
        name: string;
        quantity: number;
        cyberName: string;
    }>;
    rarity: string;
}

export interface IngredientData {
    id: string;
    name: string;
    cyberName: string;
    category: string;
    rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
    basePrice: number;
    maxStack: number;
    sources: string[];
    requiredFaction?: string;
    requiredTier?: number;
}

export interface CookingResult {
    success: boolean;
    quality: ItemQuality;
    recipe: Recipe;
    expGained: number;
    coinsGained: number;
    message: string;
}

export interface CookingState {
    selectedRecipe: Recipe | null;
    canCook: boolean;
    missingIngredients: Array<{ id: string; name: string; required: number; have: number }>;
    estimatedQuality: { min: ItemQuality; max: ItemQuality };
    bonuses: {
        skillBonus: number;
        equipmentBonus: number;
        factionBonus: number;
    };
}

// ============ Hook 实现 ============

export function useCookingSystem() {
    const {
        gameStats,
        consumeIngredient,
        addCookedDish,
        addCurrency,
        updateStats,
        getInventoryStatus
    } = useUser();

    const [isCooking, setIsCooking] = useState(false);

    // 获取所有配方
    const allRecipes = useMemo(() => recipesData.recipes as Recipe[], []);

    // 获取所有原料数据
    const allIngredients = useMemo(() => ingredientsData.ingredients as IngredientData[], []);

    // 获取可用配方（已解锁且满足等级要求）
    const availableRecipes = useMemo(() => {
        return allRecipes.filter(recipe => {
            // 检查是否已解锁
            const isUnlocked = recipe.unlocked || gameStats.unlockedRecipes.includes(recipe.id);

            // 检查等级要求
            const meetsLevel = gameStats.level >= recipe.requiredLevel;

            // 检查势力要求
            let meetsFaction = true;
            if (recipe.requiredFaction && recipe.requiredReputation) {
                const factionRep = gameStats.reputation[recipe.requiredFaction] || 0;
                meetsFaction = factionRep >= recipe.requiredReputation;
            }

            return isUnlocked && meetsLevel && meetsFaction;
        });
    }, [allRecipes, gameStats]);

    // 检查配方是否可以烹饪（原料是否充足）
    const checkCanCook = useCallback((recipe: Recipe): CookingState => {
        const inventoryStatus = getInventoryStatus();
        const missingIngredients: Array<{ id: string; name: string; required: number; have: number }> = [];

        // 检查每个原料
        for (const reqIngredient of recipe.ingredients) {
            // 这里需要与 inventory 系统对接
            // 暂时简化处理
            const have = 0; // TODO: 从 inventory 获取实际数量

            if (have < reqIngredient.quantity) {
                missingIngredients.push({
                    id: reqIngredient.id,
                    name: reqIngredient.name,
                    required: reqIngredient.quantity,
                    have
                });
            }
        }

        // 计算品质预估
        const cookingSkill = gameStats.skills.find(s => s.id === 'cooking')?.level || 1;
        const masteredRecipes = gameStats.unlockedRecipes.length;

        const skillBonus = cookingSkill * 2;
        const equipmentBonus = 0; // TODO: 从设备获取
        const factionBonus = recipe.requiredFaction
            ? Math.floor((gameStats.reputation[recipe.requiredFaction] || 0) / 100)
            : 0;

        // 基于技能预估品质范围
        let minQuality: ItemQuality = 'D';
        let maxQuality: ItemQuality = 'B';

        if (cookingSkill >= 50) {
            minQuality = 'B';
            maxQuality = 'S';
        } else if (cookingSkill >= 30) {
            minQuality = 'C';
            maxQuality = 'A';
        } else if (cookingSkill >= 15) {
            minQuality = 'C';
            maxQuality = 'B';
        }

        return {
            selectedRecipe: recipe,
            canCook: missingIngredients.length === 0,
            missingIngredients,
            estimatedQuality: { min: minQuality, max: maxQuality },
            bonuses: {
                skillBonus,
                equipmentBonus,
                factionBonus
            }
        };
    }, [gameStats, getInventoryStatus]);

    // 执行烹饪
    const cook = useCallback(async (
        recipe: Recipe,
        performanceScore: number = 70 // 来自小游戏的表现分数 0-100
    ): Promise<CookingResult> => {
        setIsCooking(true);

        try {
            // 1. 消耗原料
            for (const ingredient of recipe.ingredients) {
                const result = consumeIngredient(ingredient.id, ingredient.quantity);
                if (!result.success) {
                    // 如果消耗失败，理论上前面的检查应该已经阻止了
                    // 但仍需处理边缘情况
                    setIsCooking(false);
                    return {
                        success: false,
                        quality: 'D',
                        recipe,
                        expGained: 0,
                        coinsGained: 0,
                        message: result.message
                    };
                }
            }

            // 2. 计算品质
            const cookingSkill = gameStats.skills.find(s => s.id === 'cooking')?.level || 1;
            const masteredRecipes = gameStats.unlockedRecipes.length;

            // 表现分数影响最终品质
            const hasLuckBonus = performanceScore >= 90;
            let quality = rollDishQuality(cookingSkill, masteredRecipes, hasLuckBonus);

            // 低表现分数会降低品质
            if (performanceScore < 50) {
                const qualityOrder: ItemQuality[] = ['S', 'A', 'B', 'C', 'D'];
                const currentIdx = qualityOrder.indexOf(quality);
                quality = qualityOrder[Math.min(currentIdx + 1, 4)];
            }

            // 3. 添加成品到库存
            const addResult = addCookedDish(recipe.id, recipe.name, quality);
            if (!addResult.success) {
                setIsCooking(false);
                return {
                    success: false,
                    quality,
                    recipe,
                    expGained: 0,
                    coinsGained: 0,
                    message: addResult.message
                };
            }

            // 4. 计算奖励
            const qualityMultipliers: Record<ItemQuality, number> = {
                'S': 2.0, 'A': 1.5, 'B': 1.2, 'C': 1.0, 'D': 0.8
            };
            const multiplier = qualityMultipliers[quality];

            const expGained = Math.floor(recipe.baseExp * multiplier);
            const coinsGained = Math.floor(recipe.basePrice * 0.1 * multiplier); // 烹饪给少量币

            // 5. 更新玩家状态
            const newExp = gameStats.exp + expGained;
            const shouldLevelUp = newExp >= gameStats.maxExp;

            if (shouldLevelUp) {
                updateStats({
                    exp: newExp - gameStats.maxExp,
                    level: gameStats.level + 1,
                    maxExp: Math.floor(gameStats.maxExp * 1.2)
                });
            } else {
                updateStats({ exp: newExp });
            }

            addCurrency(coinsGained, 0);

            // 6. 更新烹饪技能经验
            const cookingSkillData = gameStats.skills.find(s => s.id === 'cooking');
            if (cookingSkillData) {
                const newSkillExp = cookingSkillData.exp + Math.floor(expGained * 0.5);
                const skillLevelUp = newSkillExp >= cookingSkillData.next_level_exp;

                if (skillLevelUp) {
                    updateStats({
                        skills: gameStats.skills.map(s =>
                            s.id === 'cooking'
                                ? {
                                    ...s,
                                    level: s.level + 1,
                                    exp: newSkillExp - s.next_level_exp,
                                    next_level_exp: Math.floor(s.next_level_exp * 1.3)
                                }
                                : s
                        )
                    });
                } else {
                    updateStats({
                        skills: gameStats.skills.map(s =>
                            s.id === 'cooking' ? { ...s, exp: newSkillExp } : s
                        )
                    });
                }
            }

            setIsCooking(false);

            const qualityNames: Record<ItemQuality, string> = {
                'S': '完美', 'A': '优秀', 'B': '良好', 'C': '普通', 'D': '次品'
            };

            return {
                success: true,
                quality,
                recipe,
                expGained,
                coinsGained,
                message: `烹饪成功！${recipe.name} [${qualityNames[quality]}品质] 已加入库存`
            };

        } catch (error) {
            setIsCooking(false);
            return {
                success: false,
                quality: 'D',
                recipe,
                expGained: 0,
                coinsGained: 0,
                message: '烹饪过程中发生错误'
            };
        }
    }, [gameStats, consumeIngredient, addCookedDish, addCurrency, updateStats]);

    // 批量烹饪
    const batchCook = useCallback(async (
        recipe: Recipe,
        count: number,
        avgPerformance: number = 70
    ): Promise<{
        totalSuccess: number;
        totalFailed: number;
        results: CookingResult[];
    }> => {
        const results: CookingResult[] = [];
        let totalSuccess = 0;
        let totalFailed = 0;

        for (let i = 0; i < count; i++) {
            // 小幅随机波动表现分数
            const performance = avgPerformance + (Math.random() - 0.5) * 20;
            const result = await cook(recipe, Math.max(0, Math.min(100, performance)));

            results.push(result);
            if (result.success) {
                totalSuccess++;
            } else {
                totalFailed++;
                break; // 失败后停止批量烹饪
            }
        }

        return { totalSuccess, totalFailed, results };
    }, [cook]);

    // 获取原料信息
    const getIngredientInfo = useCallback((ingredientId: string): IngredientData | undefined => {
        return allIngredients.find(i => i.id === ingredientId);
    }, [allIngredients]);

    // 购买原料
    const purchaseIngredient = useCallback((
        ingredientId: string,
        quantity: number
    ): { success: boolean; message: string; totalCost: number } => {
        const ingredient = allIngredients.find(i => i.id === ingredientId);
        if (!ingredient) {
            return { success: false, message: '原料不存在', totalCost: 0 };
        }

        // 检查势力要求
        if (ingredient.requiredFaction && ingredient.requiredTier) {
            const factionRep = gameStats.reputation[ingredient.requiredFaction] || 0;
            // 简化的阶段计算
            const tier = Math.floor(factionRep / 1000) + 1;
            if (tier < ingredient.requiredTier) {
                return {
                    success: false,
                    message: `需要 ${ingredient.requiredFaction} 势力阶段 ${ingredient.requiredTier}`,
                    totalCost: 0
                };
            }
        }

        const totalCost = ingredient.basePrice * quantity;

        if (gameStats.quantumCoins < totalCost) {
            return {
                success: false,
                message: `量子币不足！需要 ${totalCost}`,
                totalCost
            };
        }

        // 扣款并添加原料
        addCurrency(-totalCost, 0);
        // TODO: 调用 addIngredient 添加到库存

        return {
            success: true,
            message: `购买了 ${quantity} 个 ${ingredient.name}`,
            totalCost
        };
    }, [allIngredients, gameStats, addCurrency]);

    return {
        // 数据
        allRecipes,
        availableRecipes,
        allIngredients,
        isCooking,

        // 方法
        checkCanCook,
        cook,
        batchCook,
        getIngredientInfo,
        purchaseIngredient
    };
}

export default useCookingSystem;
