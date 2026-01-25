/**
 * 配送系统 Hook - 集成订单管理、料理消耗和奖励结算
 */

import { useState, useCallback, useMemo } from 'react';
import { useUser } from '@/contexts/UserContext';
import { type ItemQuality } from '@/systems';

import deliveryOrdersData from '@/data/db/delivery_orders.json';

// ============ 类型定义 ============

export interface OrderTemplate {
    id: string;
    name: string;
    description: string;
    customerName: string;
    customerIcon: string;
    requiredRecipe: string;
    minQuality: ItemQuality;
    orderType: 'standard' | 'express' | 'vip' | 'faction';
    baseReward: number;
    baseTime: number;
    distance: number;
    sector: string;
    requiredLevel: number;
    requiredFaction?: string;
    requiredFactionTier?: number;
    quantity?: number;
    specialCondition?: string;
    dialogue: {
        accept: string;
        complete_good: string;
        complete_bad: string;
    };
}

export interface ActiveOrder extends OrderTemplate {
    startTime: number;
    timeRemaining: number;
    modifiers: OrderModifier[];
    actualReward: number;
}

export interface OrderModifier {
    id: string;
    name: string;
    description: string;
    effect: 'timeMultiplier' | 'rewardBonus' | 'combatChance' | 'delayChance';
    value: number;
}

export interface DeliveryResult {
    success: boolean;
    timeRating: 'perfect' | 'good' | 'late' | 'failed';
    qualityUsed: ItemQuality;
    coinsEarned: number;
    shardsEarned: number;
    expEarned: number;
    reputationEarned: number;
    message: string;
}

// ============ Hook 实现 ============

export function useDeliverySystem() {
    const {
        gameStats,
        consumeDish,
        addCurrency,
        addFactionReputation,
        grantDeliveryReward,
        updateStats
    } = useUser();

    const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([]);
    const [isDelivering, setIsDelivering] = useState(false);

    // 获取订单类型配置
    const orderTypes = useMemo(() => deliveryOrdersData.orderTypes, []);

    // 获取时间评级配置
    const timeRatings = useMemo(() => deliveryOrdersData.deliveryTimeRatings, []);

    // 获取所有订单模板
    const allOrderTemplates = useMemo(() =>
        deliveryOrdersData.orderTemplates as OrderTemplate[],
        []);

    // 获取可用订单（满足等级和势力要求）
    const availableOrders = useMemo(() => {
        return allOrderTemplates.filter(order => {
            // 检查等级
            if (gameStats.level < order.requiredLevel) return false;

            // 检查势力要求
            if (order.requiredFaction && order.requiredFactionTier) {
                const factionRep = gameStats.reputation[order.requiredFaction] || 0;
                const currentTier = Math.floor(factionRep / 1000) + 1;
                if (currentTier < order.requiredFactionTier) return false;
            }

            // 检查特殊条件
            if (order.specialCondition === 'night_only') {
                const hour = new Date().getHours();
                if (hour < 20 && hour > 6) return false; // 只在晚上可用
            }

            return true;
        });
    }, [allOrderTemplates, gameStats]);

    // 生成随机修饰符
    const generateModifiers = useCallback((): OrderModifier[] => {
        const modifiers: OrderModifier[] = [];
        const modifierData = deliveryOrdersData.randomOrderModifiers;

        // 随机天气
        const weather = modifierData.weather[Math.floor(Math.random() * modifierData.weather.length)];
        if (weather.id !== 'clear') {
            modifiers.push({
                id: weather.id,
                name: weather.name,
                description: weather.description,
                effect: 'timeMultiplier',
                value: weather.timeMultiplier
            });
        }

        // 随机交通
        const traffic = modifierData.traffic[Math.floor(Math.random() * modifierData.traffic.length)];
        if (traffic.id !== 'clear') {
            modifiers.push({
                id: traffic.id,
                name: traffic.name,
                description: traffic.description,
                effect: 'timeMultiplier',
                value: traffic.timeMultiplier
            });
        }

        // 随机事件（30%概率）
        if (Math.random() < 0.3) {
            const events = modifierData.events.filter(e => e.id !== 'none');
            if (events.length > 0) {
                const event = events[Math.floor(Math.random() * events.length)];
                modifiers.push({
                    id: event.id,
                    name: event.name,
                    description: event.description,
                    effect: 'combatChance' in event ? 'combatChance' : 'delayChance',
                    value: ('combatChance' in event ? event.combatChance : event.delayChance) || 0
                });
            }
        }

        return modifiers;
    }, []);

    // 接受订单
    const acceptOrder = useCallback((orderTemplate: OrderTemplate): {
        success: boolean;
        order?: ActiveOrder;
        message: string;
    } => {
        // 检查是否有足够的料理
        const dishCount = 0; // TODO: 从 inventory 获取
        const requiredQuantity = orderTemplate.quantity || 1;

        // 暂时跳过料理检查，允许接单
        // if (dishCount < requiredQuantity) {
        //     return {
        //         success: false,
        //         message: `库存不足！需要 ${requiredQuantity} 份 ${orderTemplate.requiredRecipe}`
        //     };
        // }

        // 生成修饰符
        const modifiers = generateModifiers();

        // 计算实际时间和奖励
        let timeMultiplier = 1;
        let rewardBonus = 0;

        for (const mod of modifiers) {
            if (mod.effect === 'timeMultiplier') {
                timeMultiplier *= mod.value;
            } else if (mod.effect === 'rewardBonus') {
                rewardBonus += mod.value;
            }
        }

        const orderTypeConfig = orderTypes.find(t => t.id === orderTemplate.orderType);
        const finalTimeMultiplier = timeMultiplier * (orderTypeConfig?.timeMultiplier || 1);
        const finalRewardMultiplier = (orderTypeConfig?.rewardMultiplier || 1);

        const activeOrder: ActiveOrder = {
            ...orderTemplate,
            startTime: Date.now(),
            timeRemaining: Math.floor(orderTemplate.baseTime * finalTimeMultiplier),
            modifiers,
            actualReward: Math.floor(orderTemplate.baseReward * finalRewardMultiplier + rewardBonus)
        };

        setActiveOrders(prev => [...prev, activeOrder]);

        return {
            success: true,
            order: activeOrder,
            message: orderTemplate.dialogue.accept
        };
    }, [orderTypes, generateModifiers]);

    // 完成配送
    const completeDelivery = useCallback((
        order: ActiveOrder,
        actualDeliveryTime: number, // 实际花费秒数
        combatOccurred: boolean = false
    ): DeliveryResult => {
        setIsDelivering(true);

        // 1. 消耗料理
        const quantity = order.quantity || 1;
        let qualityUsed: ItemQuality = 'C';

        for (let i = 0; i < quantity; i++) {
            const result = consumeDish(order.requiredRecipe, order.minQuality);
            if (result.success && result.dish) {
                qualityUsed = result.dish.quality;
            } else {
                // 如果没有料理，允许继续但使用最低品质
                qualityUsed = 'D';
            }
        }

        // 2. 计算时间评级
        const timeRatio = actualDeliveryTime / order.timeRemaining;
        let timeRating: 'perfect' | 'good' | 'late' | 'failed';
        let timeMultiplier: number;
        let repBonus: number;

        const ratings = timeRatings;
        if (timeRatio <= ratings.perfect.threshold) {
            timeRating = 'perfect';
            timeMultiplier = ratings.perfect.multiplier;
            repBonus = ratings.perfect.repBonus;
        } else if (timeRatio <= ratings.good.threshold) {
            timeRating = 'good';
            timeMultiplier = ratings.good.multiplier;
            repBonus = ratings.good.repBonus;
        } else if (timeRatio <= ratings.late.threshold) {
            timeRating = 'late';
            timeMultiplier = ratings.late.multiplier;
            repBonus = ratings.late.repBonus;
        } else {
            timeRating = 'failed';
            timeMultiplier = ratings.failed.multiplier;
            repBonus = ratings.failed.repBonus;
        }

        // 3. 计算奖励
        const deliveryTimeType = timeRating === 'perfect' ? 'perfect' : timeRating === 'good' ? 'good' : 'late';
        const reward = grantDeliveryReward(order.actualReward, qualityUsed, deliveryTimeType);

        const coinsEarned = reward.quantumCoins || 0;
        const shardsEarned = reward.neuralShards || 0;
        const expEarned = Math.floor(order.baseReward * 0.1 * timeMultiplier);

        // 4. 更新经验
        const newExp = gameStats.exp + expEarned;
        if (newExp >= gameStats.maxExp) {
            updateStats({
                exp: newExp - gameStats.maxExp,
                level: gameStats.level + 1,
                maxExp: Math.floor(gameStats.maxExp * 1.2)
            });
        } else {
            updateStats({ exp: newExp });
        }

        // 5. 更新势力声望
        let reputationEarned = 0;
        if (order.requiredFaction) {
            reputationEarned = repBonus + (qualityUsed === 'S' ? 30 : qualityUsed === 'A' ? 15 : 5);
            addFactionReputation(order.requiredFaction, reputationEarned);
        }

        // 6. 从活跃订单移除
        setActiveOrders(prev => prev.filter(o => o.id !== order.id));

        // 7. 记录完成任务
        updateStats({
            completedMissions: [...gameStats.completedMissions, order.id]
        });

        setIsDelivering(false);

        const isGood = timeRating === 'perfect' || timeRating === 'good';

        return {
            success: true,
            timeRating,
            qualityUsed,
            coinsEarned,
            shardsEarned,
            expEarned,
            reputationEarned,
            message: isGood ? order.dialogue.complete_good : order.dialogue.complete_bad
        };
    }, [gameStats, consumeDish, grantDeliveryReward, addFactionReputation, updateStats, timeRatings]);

    // 取消订单
    const cancelOrder = useCallback((orderId: string): void => {
        setActiveOrders(prev => prev.filter(o => o.id !== orderId));
    }, []);

    // 获取订单剩余时间
    const getOrderTimeRemaining = useCallback((order: ActiveOrder): number => {
        const elapsedSeconds = Math.floor((Date.now() - order.startTime) / 1000);
        return Math.max(0, order.timeRemaining - elapsedSeconds);
    }, []);

    // 检查是否有料理满足订单要求
    const canFulfillOrder = useCallback((order: OrderTemplate): {
        canFulfill: boolean;
        bestQuality?: ItemQuality;
        count: number;
    } => {
        // TODO: 实现与库存系统的对接
        // 暂时返回可以完成
        return {
            canFulfill: true,
            bestQuality: 'B',
            count: 1
        };
    }, []);

    return {
        // 数据
        orderTypes,
        allOrderTemplates,
        availableOrders,
        activeOrders,
        isDelivering,

        // 方法
        acceptOrder,
        completeDelivery,
        cancelOrder,
        getOrderTimeRemaining,
        canFulfillOrder,
        generateModifiers
    };
}

export default useDeliverySystem;
