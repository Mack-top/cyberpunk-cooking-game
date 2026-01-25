/**
 * 无限深渊入口面板 - 展示深渊挑战和永久升级
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import {
    Flame,
    Heart,
    TrendingUp,
    Lock,
    Unlock,
    Zap,
    Trophy,
    BarChart3,
    Layers
} from 'lucide-react';

import { useRogueliteSystem } from '@/hooks';
import { useUser } from '@/contexts/UserContext';

interface AbyssPanelProps {
    onStartRun?: () => void;
    onContinueRun?: () => void;
}

const AbyssPanel: React.FC<AbyssPanelProps> = ({
    onStartRun,
    onContinueRun
}) => {
    const {
        currentAbyssRun,
        perks,
        startAbyssRun,
        purchasePerk,
        getActiveEffects,
        abyssConfig
    } = useRogueliteSystem();

    const { getMetaProgress } = useUser();
    const metaProgress = getMetaProgress();

    const [showPerks, setShowPerks] = useState(false);

    // 按阶段分组升级
    const perksByTier = {
        1: perks.filter(p => p.tier === 1),
        2: perks.filter(p => p.tier === 2),
        3: perks.filter(p => p.tier === 3)
    };

    const handleStartRun = () => {
        startAbyssRun();
        onStartRun?.();
    };

    return (
        <div className="space-y-4">
            {/* 深渊状态卡片 */}
            <Card className="bg-gradient-to-br from-red-900/40 to-orange-900/40 border-red-500/30 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500" />

                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-red-300">
                        <Layers className="w-5 h-5" />
                        无限深渊
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    {/* 统计数据 */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-black/30 rounded-lg">
                            <Trophy className="w-6 h-6 mx-auto mb-1 text-yellow-500" />
                            <div className="text-2xl font-bold text-white">{metaProgress.highestAbyssFloor}</div>
                            <div className="text-xs text-gray-400">最高层数</div>
                        </div>
                        <div className="text-center p-3 bg-black/30 rounded-lg">
                            <Flame className="w-6 h-6 mx-auto mb-1 text-orange-500" />
                            <div className="text-2xl font-bold text-white">{metaProgress.totalAbyssClears}</div>
                            <div className="text-xs text-gray-400">通关次数</div>
                        </div>
                        <div className="text-center p-3 bg-black/30 rounded-lg">
                            <Zap className="w-6 h-6 mx-auto mb-1 text-purple-500" />
                            <div className="text-2xl font-bold text-white">{metaProgress.permanentPoints}</div>
                            <div className="text-xs text-gray-400">永久点数</div>
                        </div>
                    </div>

                    {/* 当前进行中的挑战 */}
                    {currentAbyssRun?.isActive && (
                        <div className="p-4 bg-red-900/30 rounded-lg border border-red-500/30">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-sm text-red-400 font-semibold">进行中的挑战</span>
                                <Badge className="bg-red-600">
                                    第 {currentAbyssRun.currentFloor} 层
                                </Badge>
                            </div>

                            <div className="flex items-center gap-4 mb-3">
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: currentAbyssRun.maxLives }).map((_, i) => (
                                        <Heart
                                            key={i}
                                            className={`w-5 h-5 ${i < currentAbyssRun.livesRemaining
                                                    ? 'text-red-500 fill-red-500'
                                                    : 'text-gray-600'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-400">
                                    {currentAbyssRun.livesRemaining} / {currentAbyssRun.maxLives} 生命
                                </span>
                            </div>

                            {/* 当前修饰符 */}
                            {currentAbyssRun.activeModifiers.length > 0 && (
                                <div className="flex flex-wrap gap-1 mb-3">
                                    {currentAbyssRun.activeModifiers.map(mod => (
                                        <Badge key={mod.id} variant="outline" className="text-xs">
                                            {mod.icon} {mod.name}
                                        </Badge>
                                    ))}
                                </div>
                            )}

                            {/* 累积奖励 */}
                            <div className="flex items-center gap-3 text-sm">
                                <span className="text-gray-400">累积:</span>
                                <span className="text-yellow-400">🪙{currentAbyssRun.accumulatedRewards.quantumCoins}</span>
                                {currentAbyssRun.accumulatedRewards.neuralShards > 0 && (
                                    <span className="text-purple-400">💎{currentAbyssRun.accumulatedRewards.neuralShards}</span>
                                )}
                            </div>

                            <Button
                                className="w-full mt-3 bg-red-600 hover:bg-red-500"
                                onClick={onContinueRun}
                            >
                                继续挑战
                            </Button>
                        </div>
                    )}

                    {/* 开始新挑战按钮 */}
                    {!currentAbyssRun?.isActive && (
                        <Button
                            className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500"
                            onClick={handleStartRun}
                        >
                            <Flame className="w-4 h-4 mr-2" />
                            进入深渊
                        </Button>
                    )}

                    {/* 永久升级按钮 */}
                    <Button
                        variant="outline"
                        className="w-full border-purple-500/50 text-purple-400"
                        onClick={() => setShowPerks(true)}
                    >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        永久升级 ({perks.filter(p => p.unlocked).length}/{perks.length})
                    </Button>
                </CardContent>
            </Card>

            {/* 永久升级面板 */}
            {showPerks && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-gray-900/95 border-purple-500/50">
                        <CardHeader className="sticky top-0 bg-gray-900/95 z-10">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-purple-400 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5" />
                                    永久升级
                                </CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge className="bg-purple-600">
                                        <Zap className="w-3 h-3 mr-1" />
                                        {metaProgress.permanentPoints} 点数
                                    </Badge>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setShowPerks(false)}
                                    >
                                        ✕
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            {[1, 2, 3].map(tier => (
                                <div key={tier}>
                                    <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-3">
                                        阶段 {tier}
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        {perksByTier[tier as 1 | 2 | 3].map(perk => {
                                            const canAfford = metaProgress.permanentPoints >= perk.cost;
                                            const prereqsMet = !perk.prerequisites ||
                                                perk.prerequisites.every(p => perks.find(pp => pp.id === p)?.unlocked);
                                            const canUnlock = canAfford && prereqsMet && !perk.unlocked;

                                            return (
                                                <div
                                                    key={perk.id}
                                                    className={`p-3 rounded-lg border ${perk.unlocked
                                                            ? 'bg-purple-900/30 border-purple-500/50'
                                                            : canUnlock
                                                                ? 'bg-gray-800/50 border-gray-600 hover:border-purple-500/50 cursor-pointer'
                                                                : 'bg-gray-900/50 border-gray-700/50 opacity-60'
                                                        }`}
                                                    onClick={() => canUnlock && purchasePerk(perk.id)}
                                                >
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xl">{perk.icon}</span>
                                                            <span className={`font-semibold ${perk.unlocked ? 'text-purple-300' : 'text-white'}`}>
                                                                {perk.name}
                                                            </span>
                                                        </div>
                                                        {perk.unlocked ? (
                                                            <Unlock className="w-4 h-4 text-green-500" />
                                                        ) : (
                                                            <Badge variant="outline" className={canAfford ? 'border-purple-500/50' : 'border-gray-600'}>
                                                                {perk.cost}
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-gray-400">{perk.description}</p>
                                                    {!prereqsMet && perk.prerequisites && (
                                                        <div className="mt-2 flex items-center gap-1 text-xs text-yellow-500">
                                                            <Lock className="w-3 h-3" />
                                                            需要前置升级
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default AbyssPanel;
