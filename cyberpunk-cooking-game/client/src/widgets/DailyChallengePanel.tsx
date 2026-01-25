/**
 * 每日挑战面板组件 - 展示今日挑战和进度
 */

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import {
    Calendar,
    Clock,
    Trophy,
    Zap,
    Target,
    Star,
    Flame,
    AlertCircle
} from 'lucide-react';

import { useRogueliteSystem } from '@/hooks';

interface DailyChallengePanelProps {
    onStartChallenge?: () => void;
    onViewRewards?: () => void;
}

const DailyChallengePanel: React.FC<DailyChallengePanelProps> = ({
    onStartChallenge,
    onViewRewards
}) => {
    const {
        currentDaily,
        generateDailyChallenge,
        dailyConfig
    } = useRogueliteSystem();

    const [timeRemaining, setTimeRemaining] = useState<string>('');

    // 首次加载生成今日挑战
    useEffect(() => {
        if (!currentDaily) {
            generateDailyChallenge();
        }
    }, [currentDaily, generateDailyChallenge]);

    // 倒计时更新
    useEffect(() => {
        const updateTimer = () => {
            if (!currentDaily) return;

            const expires = new Date(currentDaily.expiresAt);
            const now = new Date();
            const diff = expires.getTime() - now.getTime();

            if (diff <= 0) {
                setTimeRemaining('已过期');
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            setTimeRemaining(`${hours}小时 ${minutes}分钟`);
        };

        updateTimer();
        const interval = setInterval(updateTimer, 60000);
        return () => clearInterval(interval);
    }, [currentDaily]);

    if (!currentDaily) {
        return (
            <Card className="bg-gray-900/80 border-gray-700/50">
                <CardContent className="p-8 text-center">
                    <div className="animate-pulse">
                        <Calendar className="w-12 h-12 mx-auto text-gray-600 mb-4" />
                        <p className="text-gray-400">正在生成今日挑战...</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    const difficultyColors = {
        1: 'text-green-400 bg-green-500/20',
        2: 'text-blue-400 bg-blue-500/20',
        3: 'text-purple-400 bg-purple-500/20',
        4: 'text-orange-400 bg-orange-500/20',
        5: 'text-red-400 bg-red-500/20'
    };

    const missionTypeNames = {
        delivery: '配送任务',
        combat: '战斗任务',
        cooking: '烹饪任务',
        mixed: '综合任务'
    };

    const missionTypeIcons = {
        delivery: '📦',
        combat: '⚔️',
        cooking: '🍳',
        mixed: '🎯'
    };

    return (
        <Card className="bg-gradient-to-br from-indigo-950 via-purple-950 to-indigo-950 border-indigo-500/30 backdrop-blur-xl overflow-hidden shadow-2xl relative">
            {/* 顶部装饰光效 */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />

            {/* 背景粒子效果模拟 - 可选 */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none mix-blend-overlay"></div>

            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-white drop-shadow-md">
                        <Calendar className="w-5 h-5 text-indigo-300" />
                        每日挑战
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-indigo-200 font-medium">
                        <Clock className="w-4 h-4" />
                        {timeRemaining}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* 任务类型和难度 */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">{missionTypeIcons[currentDaily.missionType]}</span>
                        <span className="text-lg font-semibold text-white">
                            {missionTypeNames[currentDaily.missionType]}
                        </span>
                    </div>
                    <Badge className={difficultyColors[currentDaily.difficulty]}>
                        <Star className="w-3 h-3 mr-1" />
                        难度 {currentDaily.difficulty}
                    </Badge>
                </div>

                {/* 修饰符列表 */}
                <div className="space-y-2">
                    <h4 className="text-sm text-indigo-200 font-semibold uppercase tracking-wider">挑战修饰符</h4>
                    <div className="flex flex-wrap gap-2">
                        {currentDaily.modifiers.map((mod) => (
                            <Badge
                                key={mod.id}
                                className={`
                                    ${mod.rarity === 'legendary' ? 'bg-yellow-500 text-yellow-950 hover:bg-yellow-400' :
                                        mod.rarity === 'rare' ? 'bg-purple-500 text-white hover:bg-purple-400' :
                                            mod.rarity === 'uncommon' ? 'bg-blue-500 text-white hover:bg-blue-400' :
                                                'bg-gray-200 text-gray-900 hover:bg-white'}
                                    border-0 px-2 py-1
                                `}
                            >
                                <span className="mr-1">{mod.icon}</span>
                                {mod.name}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* 奖励预览 */}
                <div className="bg-black/30 rounded-lg p-3">
                    <h4 className="text-sm text-indigo-200 font-semibold uppercase tracking-wider mb-2">基础奖励</h4>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-yellow-400">
                            <span className="text-lg">🪙</span>
                            <span className="font-mono font-bold">{currentDaily.baseReward.quantumCoins}</span>
                        </div>
                        {currentDaily.baseReward.neuralShards > 0 && (
                            <div className="flex items-center gap-1 text-purple-400">
                                <span className="text-lg">💎</span>
                                <span className="font-mono font-bold">{currentDaily.baseReward.neuralShards}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-1 text-cyan-400">
                            <Zap className="w-4 h-4" />
                            <span className="font-mono font-bold">{currentDaily.baseReward.exp} EXP</span>
                        </div>
                    </div>
                </div>

                {/* 奖励目标 */}
                <div className="space-y-2">
                    <h4 className="text-sm text-indigo-200 font-semibold uppercase tracking-wider">额外奖励目标</h4>
                    {currentDaily.bonusObjectives.map((objective) => (
                        <div
                            key={objective.id}
                            className={`flex items-center justify-between p-2 rounded-lg border ${objective.completed
                                ? 'bg-green-500/10 border-green-500/30'
                                : 'bg-gray-800/50 border-gray-700/50'
                                }`}
                        >
                            <div className="flex items-center gap-2">
                                <span>{objective.icon}</span>
                                <span className={`text-sm ${objective.completed ? 'text-green-400' : 'text-gray-300'}`}>
                                    {objective.description}
                                </span>
                            </div>
                            <Badge className={objective.completed ? 'bg-green-600' : 'bg-gray-700'}>
                                x{objective.bonusMultiplier}
                            </Badge>
                        </div>
                    ))}
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-3 pt-2">
                    <Button
                        className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500"
                        onClick={onStartChallenge}
                        disabled={currentDaily.completed}
                    >
                        {currentDaily.completed ? (
                            <>
                                <Trophy className="w-4 h-4 mr-2" />
                                已完成
                            </>
                        ) : (
                            <>
                                <Flame className="w-4 h-4 mr-2" />
                                开始挑战
                            </>
                        )}
                    </Button>
                    <Button
                        variant="outline"
                        className="border-indigo-500/50 text-indigo-400"
                        onClick={onViewRewards}
                    >
                        <Target className="w-4 h-4" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default DailyChallengePanel;
