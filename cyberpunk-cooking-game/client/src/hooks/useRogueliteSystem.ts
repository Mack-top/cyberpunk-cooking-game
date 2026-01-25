/**
 * Roguelite 挑战系统 Hook - 每日挑战 + 无限深渊
 */

import { useState, useCallback, useMemo } from 'react';
import { useUser } from '@/contexts/UserContext';

import rogueliteData from '@/data/db/roguelite.json';

// ============ 类型定义 ============

export interface ChallengeModifier {
    id: string;
    name: string;
    description: string;
    category: 'environment' | 'enemy' | 'player' | 'economy' | 'time';
    rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
    icon: string;
    effects: Array<{ type: string; target: string; value: number }>;
}

export interface DailyChallenge {
    id: string;
    date: string;
    modifiers: ChallengeModifier[];
    missionType: 'delivery' | 'combat' | 'cooking' | 'mixed';
    difficulty: 1 | 2 | 3 | 4 | 5;
    baseReward: {
        quantumCoins: number;
        neuralShards: number;
        exp: number;
    };
    bonusObjectives: BonusObjective[];
    expiresAt: string;
    completed: boolean;
}

export interface BonusObjective {
    id: string;
    name: string;
    description: string;
    type: string;
    bonusMultiplier: number;
    icon: string;
    completed: boolean;
}

export interface AbyssRun {
    id: string;
    startTime: number;
    currentFloor: number;
    highestFloor: number;
    activeModifiers: ChallengeModifier[];
    livesRemaining: number;
    maxLives: number;
    accumulatedRewards: {
        quantumCoins: number;
        neuralShards: number;
        permanentPoints: number;
    };
    isActive: boolean;
    currentFloorType: 'combat' | 'delivery' | 'cooking' | 'boss';
}

export interface PermanentPerk {
    id: string;
    name: string;
    description: string;
    tier: 1 | 2 | 3;
    cost: number;
    effect: { type: string; value: number };
    prerequisites?: string[];
    icon: string;
    unlocked: boolean;
}

// ============ Hook 实现 ============

export function useRogueliteSystem() {
    const { gameStats, addCurrency, updateStats, getMetaProgress, unlockPerk } = useUser();

    const [currentDaily, setCurrentDaily] = useState<DailyChallenge | null>(null);
    const [currentAbyssRun, setCurrentAbyssRun] = useState<AbyssRun | null>(null);

    // 获取配置数据
    const dailyConfig = useMemo(() => rogueliteData.dailyChallengeConfig, []);
    const abyssConfig = useMemo(() => rogueliteData.abyssConfig, []);
    const allModifiers = useMemo(() => rogueliteData.challengeModifiers as ChallengeModifier[], []);
    const allBonusObjectives = useMemo(() => rogueliteData.bonusObjectives, []);
    const floorTypes = useMemo(() => rogueliteData.abyssFloorTypes, []);

    // 获取永久升级状态
    const perks = useMemo((): PermanentPerk[] => {
        const meta = getMetaProgress();
        return rogueliteData.permanentPerks.map(perk => ({
            ...perk,
            tier: perk.tier as 1 | 2 | 3,
            unlocked: meta.unlockedPerks.includes(perk.id)
        }));
    }, [getMetaProgress]);

    // 生成今日挑战
    const generateDailyChallenge = useCallback((): DailyChallenge => {
        const today = new Date();
        const dateStr = today.toISOString().split('T')[0];

        // 使用日期生成种子
        const seed = dateStr.split('-').reduce((acc, val) => acc + parseInt(val), 0);
        const seededRandom = (max: number) => Math.floor((seed * 9301 + 49297) % 233280 / 233280 * max);

        // 选择修饰符
        const modifierCount = dailyConfig.difficultyScaling.baseModifiers +
            Math.floor(today.getDay() / 7 * dailyConfig.difficultyScaling.modifiersPerWeek);

        const shuffled = [...allModifiers].sort(() => 0.5 - Math.random());
        const selectedModifiers = shuffled.slice(0, Math.min(modifierCount, dailyConfig.maxModifiersPerDay));

        // 计算难度
        const rarityScore = selectedModifiers.reduce((sum, m) => {
            const scores = { common: 1, uncommon: 2, rare: 3, legendary: 5 };
            return sum + scores[m.rarity];
        }, 0);
        const difficulty = Math.min(5, Math.max(1, Math.floor(rarityScore / 3))) as 1 | 2 | 3 | 4 | 5;

        // 选择任务类型
        const missionTypes: Array<'delivery' | 'combat' | 'cooking' | 'mixed'> =
            ['delivery', 'combat', 'cooking', 'mixed'];
        const missionType = missionTypes[seededRandom(missionTypes.length)];

        // 计算奖励
        const baseCoins = 1000 * difficulty;
        const baseShards = difficulty >= 3 ? Math.floor(difficulty / 2) : 0;
        const baseExp = 500 * difficulty;

        // 选择奖励目标
        const bonusObjectives: BonusObjective[] = allBonusObjectives
            .slice(0, 3)
            .map(obj => ({ ...obj, completed: false }));

        const challenge: DailyChallenge = {
            id: `daily-${dateStr}`,
            date: dateStr,
            modifiers: selectedModifiers,
            missionType,
            difficulty,
            baseReward: { quantumCoins: baseCoins, neuralShards: baseShards, exp: baseExp },
            bonusObjectives,
            expiresAt: new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString(),
            completed: false
        };

        setCurrentDaily(challenge);
        return challenge;
    }, [dailyConfig, allModifiers, allBonusObjectives]);

    // 完成每日挑战
    const completeDailyChallenge = useCallback((completedBonusIds: string[]): {
        success: boolean;
        totalReward: { quantumCoins: number; neuralShards: number; exp: number };
        message: string;
    } => {
        if (!currentDaily || currentDaily.completed) {
            return {
                success: false,
                totalReward: { quantumCoins: 0, neuralShards: 0, exp: 0 },
                message: '没有可完成的每日挑战'
            };
        }

        // 计算奖励倍数
        let multiplier = 1;
        for (const bonusId of completedBonusIds) {
            const bonus = currentDaily.bonusObjectives.find(b => b.id === bonusId);
            if (bonus) {
                multiplier *= bonus.bonusMultiplier;
                bonus.completed = true;
            }
        }

        const totalReward = {
            quantumCoins: Math.floor(currentDaily.baseReward.quantumCoins * multiplier),
            neuralShards: Math.floor(currentDaily.baseReward.neuralShards * multiplier),
            exp: Math.floor(currentDaily.baseReward.exp * multiplier)
        };

        // 发放奖励
        addCurrency(totalReward.quantumCoins, totalReward.neuralShards);

        // 更新经验
        const newExp = gameStats.exp + totalReward.exp;
        if (newExp >= gameStats.maxExp) {
            updateStats({
                exp: newExp - gameStats.maxExp,
                level: gameStats.level + 1,
                maxExp: Math.floor(gameStats.maxExp * 1.2)
            });
        } else {
            updateStats({ exp: newExp });
        }

        // 更新 meta 进度
        const meta = getMetaProgress();
        updateStats({
            metaProgression: {
                ...meta,
                totalDailiesCompleted: meta.totalDailiesCompleted + 1,
                lifetimeCoinsEarned: meta.lifetimeCoinsEarned + totalReward.quantumCoins,
                lifetimeShardsEarned: meta.lifetimeShardsEarned + totalReward.neuralShards
            }
        });

        setCurrentDaily(prev => prev ? { ...prev, completed: true } : null);

        return {
            success: true,
            totalReward,
            message: `每日挑战完成！获得 ${totalReward.quantumCoins} 量子币${totalReward.neuralShards > 0 ? ` + ${totalReward.neuralShards} 神经碎片` : ''}`
        };
    }, [currentDaily, addCurrency, gameStats, updateStats, getMetaProgress]);

    // 开始深渊挑战
    const startAbyssRun = useCallback((): AbyssRun => {
        const meta = getMetaProgress();

        // 计算额外生命（从永久升级）
        const extraLives = perks
            .filter(p => p.unlocked && p.effect.type === 'extra_lives')
            .reduce((sum, p) => sum + p.effect.value, 0);

        const run: AbyssRun = {
            id: `abyss-${Date.now()}`,
            startTime: Date.now(),
            currentFloor: 1,
            highestFloor: 1,
            activeModifiers: [],
            livesRemaining: abyssConfig.startingLives + extraLives,
            maxLives: Math.min(abyssConfig.maxLives, abyssConfig.startingLives + extraLives),
            accumulatedRewards: {
                quantumCoins: 0,
                neuralShards: 0,
                permanentPoints: 0
            },
            isActive: true,
            currentFloorType: 'combat'
        };

        setCurrentAbyssRun(run);
        return run;
    }, [abyssConfig, perks, getMetaProgress]);

    // 推进深渊层数
    const advanceAbyssFloor = useCallback((floorCleared: boolean): {
        success: boolean;
        newFloor: number;
        newModifier?: ChallengeModifier;
        floorReward: { quantumCoins: number; neuralShards: number; permanentPoints: number };
        isBossFloor: boolean;
    } => {
        if (!currentAbyssRun || !currentAbyssRun.isActive) {
            return {
                success: false,
                newFloor: 0,
                floorReward: { quantumCoins: 0, neuralShards: 0, permanentPoints: 0 },
                isBossFloor: false
            };
        }

        if (!floorCleared) {
            // 失败，扣除生命
            const newLives = currentAbyssRun.livesRemaining - 1;

            if (newLives <= 0) {
                // 挑战结束
                return endAbyssRun();
            }

            setCurrentAbyssRun(prev => prev ? { ...prev, livesRemaining: newLives } : null);

            return {
                success: false,
                newFloor: currentAbyssRun.currentFloor,
                floorReward: { quantumCoins: 0, neuralShards: 0, permanentPoints: 0 },
                isBossFloor: false
            };
        }

        const newFloor = currentAbyssRun.currentFloor + 1;

        // 计算层奖励
        const scaling = abyssConfig.rewardScaling;
        const floorReward = {
            quantumCoins: scaling.baseCoins + scaling.coinsPerFloor * newFloor,
            neuralShards: newFloor % 10 === 0 ? scaling.shardsPerTenFloors : 0,
            permanentPoints: newFloor % 5 === 0 ? scaling.pointsPerFiveFloors : 0
        };

        // 检查是否添加新修饰符
        let newModifier: ChallengeModifier | undefined;
        if (newFloor % abyssConfig.floorsPerModifier === 0) {
            const available = allModifiers.filter(
                m => !currentAbyssRun.activeModifiers.some(am => am.id === m.id)
            );
            if (available.length > 0) {
                newModifier = available[Math.floor(Math.random() * available.length)];
            }
        }

        // 确定层类型
        const isBossFloor = newFloor % abyssConfig.bossFloorInterval === 0;
        let nextFloorType: AbyssRun['currentFloorType'] = 'combat';

        if (isBossFloor) {
            nextFloorType = 'boss';
        } else {
            const roll = Math.random();
            let cumulative = 0;
            for (const ft of floorTypes) {
                cumulative += ft.frequency;
                if (roll < cumulative) {
                    nextFloorType = ft.id as AbyssRun['currentFloorType'];
                    break;
                }
            }
        }

        // 更新状态
        setCurrentAbyssRun(prev => {
            if (!prev) return null;
            return {
                ...prev,
                currentFloor: newFloor,
                highestFloor: Math.max(prev.highestFloor, newFloor),
                activeModifiers: newModifier
                    ? [...prev.activeModifiers, newModifier]
                    : prev.activeModifiers,
                accumulatedRewards: {
                    quantumCoins: prev.accumulatedRewards.quantumCoins + floorReward.quantumCoins,
                    neuralShards: prev.accumulatedRewards.neuralShards + floorReward.neuralShards,
                    permanentPoints: prev.accumulatedRewards.permanentPoints + floorReward.permanentPoints
                },
                currentFloorType: nextFloorType
            };
        });

        return {
            success: true,
            newFloor,
            newModifier,
            floorReward,
            isBossFloor
        };
    }, [currentAbyssRun, abyssConfig, allModifiers, floorTypes]);

    // 结束深渊挑战
    const endAbyssRun = useCallback((): {
        success: boolean;
        newFloor: number;
        floorReward: { quantumCoins: number; neuralShards: number; permanentPoints: number };
        isBossFloor: boolean;
    } => {
        if (!currentAbyssRun) {
            return {
                success: false,
                newFloor: 0,
                floorReward: { quantumCoins: 0, neuralShards: 0, permanentPoints: 0 },
                isBossFloor: false
            };
        }

        const finalRewards = currentAbyssRun.accumulatedRewards;

        // 发放奖励
        addCurrency(finalRewards.quantumCoins, finalRewards.neuralShards);

        // 更新 meta 进度
        const meta = getMetaProgress();
        updateStats({
            metaProgression: {
                ...meta,
                permanentPoints: meta.permanentPoints + finalRewards.permanentPoints,
                highestAbyssFloor: Math.max(meta.highestAbyssFloor, currentAbyssRun.highestFloor),
                lifetimeCoinsEarned: meta.lifetimeCoinsEarned + finalRewards.quantumCoins,
                lifetimeShardsEarned: meta.lifetimeShardsEarned + finalRewards.neuralShards
            }
        });

        setCurrentAbyssRun(prev => prev ? { ...prev, isActive: false } : null);

        return {
            success: true,
            newFloor: currentAbyssRun.currentFloor,
            floorReward: finalRewards,
            isBossFloor: false
        };
    }, [currentAbyssRun, addCurrency, getMetaProgress, updateStats]);

    // 购买永久升级
    const purchasePerk = useCallback((perkId: string): { success: boolean; message: string } => {
        const perk = perks.find(p => p.id === perkId);
        if (!perk) {
            return { success: false, message: '升级项不存在' };
        }

        if (perk.unlocked) {
            return { success: false, message: '已解锁' };
        }

        // 检查前置
        if (perk.prerequisites) {
            const missingPrereqs = perk.prerequisites.filter(
                prereq => !perks.find(p => p.id === prereq)?.unlocked
            );
            if (missingPrereqs.length > 0) {
                return { success: false, message: '需先解锁前置升级' };
            }
        }

        const result = unlockPerk(perkId);
        return result;
    }, [perks, unlockPerk]);

    // 获取激活的永久升级效果
    const getActiveEffects = useCallback((effectType: string): number => {
        return perks
            .filter(p => p.unlocked && p.effect.type === effectType)
            .reduce((sum, p) => sum + p.effect.value, 0);
    }, [perks]);

    return {
        // 数据
        currentDaily,
        currentAbyssRun,
        perks,
        allModifiers,
        floorTypes,
        dailyConfig,
        abyssConfig,

        // 每日挑战方法
        generateDailyChallenge,
        completeDailyChallenge,

        // 深渊方法
        startAbyssRun,
        advanceAbyssFloor,
        endAbyssRun,

        // 永久升级方法
        purchasePerk,
        getActiveEffects
    };
}

export default useRogueliteSystem;
