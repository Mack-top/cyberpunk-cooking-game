export interface DirectorState {
    stressLevel: number; // 0-100, 玩家当前的压力值
    intensity: number;   // 0-100, 导演期望的强度
    playerPerformance: {
        damageTaken: number;
        battlesWon: number;
        battlesLost: number;
        averageWinTime: number; // 秒
    };
    lastEventTime: number;
}

export interface DifficultyModifiers {
    statMultiplier: number; // 属性倍率
    aiAggression: number;   // AI进攻欲望 (0-1)
    dropRateMultiplier: number; // 掉落倍率
    eventChance: number;    // 事件触发概率
}

export class DifficultyManager {
    private static instance: DifficultyManager;
    private state: DirectorState;

    private constructor() {
        this.state = {
            stressLevel: 0,
            intensity: 50, // 默认中等强度
            playerPerformance: {
                damageTaken: 0,
                battlesWon: 0,
                battlesLost: 0,
                averageWinTime: 30
            },
            lastEventTime: Date.now()
        };
    }

    public static getInstance(): DifficultyManager {
        if (!DifficultyManager.instance) {
            DifficultyManager.instance = new DifficultyManager();
        }
        return DifficultyManager.instance;
    }

    // 更新导演状态 (每秒或每回合调用)
    public updateState(currentHealth: number, maxHealth: number, inCombat: boolean) {
        // 计算压力值: 低血量 = 高压力
        const healthPercent = currentHealth / maxHealth;
        let stress = (1 - healthPercent) * 100;

        // 战斗中压力随时间缓慢增加
        if (inCombat) {
            stress += 0.5; // 每tick增加
        } else {
            stress -= 1.0; // 脱战快速恢复
        }

        this.state.stressLevel = Math.max(0, Math.min(100, stress));
    }

    // 获取当前的难度修正
    public getDifficultyModifiers(playerLevel: number): DifficultyModifiers {
        // 基础难度随等级线性增长
        let multiplier = 1 + (playerLevel * 0.1);

        // 动态调整: 
        // 如果玩家胜率太高 (>=80%) 或 winTime 很短，增加难度
        // 如果玩家压力过大 (>80), 降低难度

        const totalBattles = this.state.playerPerformance.battlesWon + this.state.playerPerformance.battlesLost;
        const winRate = totalBattles > 0 ? this.state.playerPerformance.battlesWon / totalBattles : 0.5;

        if (winRate > 0.8) {
            multiplier *= 1.2;
        } else if (winRate < 0.4 || this.state.stressLevel > 80) {
            multiplier *= 0.8; // 怜悯机制
        }

        return {
            statMultiplier: multiplier,
            aiAggression: Math.min(1, 0.5 + (winRate - 0.5) + (this.state.intensity / 200)),
            dropRateMultiplier: 1 + (multiplier - 1) * 0.5, // 难度越高奖励越好
            eventChance: 0.1 * (this.state.stressLevel / 50) // 压力越大越容易触发特殊事件(如救援或补刀)
        };
    }

    // 记录战斗结果
    public recordBattleResult(won: boolean, duration: number, damageTaken: number) {
        if (won) {
            this.state.playerPerformance.battlesWon++;
            // 更新平均时间
            this.state.playerPerformance.averageWinTime =
                (this.state.playerPerformance.averageWinTime * 0.7) + (duration * 0.3);
        } else {
            this.state.playerPerformance.battlesLost++;
        }

        this.state.playerPerformance.damageTaken += damageTaken;
    }

    // 导演决策: 是否触发特殊事件
    public checkForDirectorEvent(): 'ambush' | 'relief' | 'none' {
        const now = Date.now();
        if (now - this.state.lastEventTime < 30000) return 'none'; // 30秒冷却

        // 巅峰低谷法则 (Peaks and Valleys)
        if (this.state.stressLevel > 85) {
            this.state.lastEventTime = now;
            return 'relief'; // 玩家快挂了，给点补给
        }

        if (this.state.stressLevel < 20 && Math.random() < 0.3) {
            this.state.lastEventTime = now;
            return 'ambush'; // 玩家太轻松，来点刺激
        }

        return 'none';
    }

    // 重置(调试用)
    public reset() {
        this.state.playerPerformance = {
            damageTaken: 0,
            battlesWon: 0,
            battlesLost: 0,
            averageWinTime: 30
        };
    }
}
