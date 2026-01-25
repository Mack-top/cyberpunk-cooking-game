/**
 * 势力声望面板组件 - 展示势力关系、任务和路线选择
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import {
    Shield,
    Zap,
    Lock,
    Unlock,
    ChevronRight,
    AlertTriangle,
    Star,
    Crown
} from 'lucide-react';
import { useUser } from '@/contexts/UserContext';

import factionsData from '@/data/db/factions.json';

interface FactionPanelProps {
    onSelectFaction?: (factionId: string) => void;
    onAcceptQuest?: (questId: string, factionId: string) => void;
}

const FactionPanel: React.FC<FactionPanelProps> = ({
    onSelectFaction,
    onAcceptQuest
}) => {
    const { gameStats, chooseFactionPath, addFactionReputation } = useUser();
    const [selectedFaction, setSelectedFaction] = useState<string | null>(null);
    const [showPathChoice, setShowPathChoice] = useState(false);

    const factions = factionsData.factions;
    const tiers = factionsData.reputationTiers;
    const alignmentPaths = factionsData.alignmentPaths;

    // 获取当前路线
    const currentPath = gameStats.factionData?.alignment?.path || 'neutral';
    const primaryFaction = gameStats.factionData?.alignment?.primaryFaction;

    // 计算声望阶段
    const getTier = (reputation: number) => {
        for (let i = tiers.length - 1; i >= 0; i--) {
            if (reputation >= tiers[i].minRep) {
                return tiers[i];
            }
        }
        return tiers[0];
    };

    // 计算阶段进度
    const getTierProgress = (reputation: number) => {
        const currentTier = getTier(reputation);
        const currentTierIndex = tiers.findIndex(t => t.tier === currentTier.tier);
        const nextTier = tiers[currentTierIndex + 1];

        if (!nextTier) return 100;

        const progress = ((reputation - currentTier.minRep) / (nextTier.minRep - currentTier.minRep)) * 100;
        return Math.min(progress, 100);
    };

    // 处理路线选择
    const handlePathChoice = (factionId: string, isExclusive: boolean) => {
        const result = chooseFactionPath(factionId, isExclusive);
        if (result.success) {
            setShowPathChoice(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* 路线状态显示 */}
            <Card className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-xl">
                <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">
                                {currentPath === 'exclusive' ? alignmentPaths.exclusive.icon : alignmentPaths.neutral.icon}
                            </span>
                            <div>
                                <h3 className="text-lg font-bold text-white">
                                    {currentPath === 'exclusive' ? alignmentPaths.exclusive.name : alignmentPaths.neutral.name}
                                </h3>
                                <p className="text-sm text-gray-400">
                                    {currentPath === 'exclusive'
                                        ? `主势力：${factions.find(f => f.id === primaryFaction)?.name || '未选择'}`
                                        : alignmentPaths.neutral.description}
                                </p>
                            </div>
                        </div>
                        {currentPath === 'neutral' && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowPathChoice(true)}
                                className="border-purple-500/50 text-purple-400 hover:bg-purple-500/20"
                            >
                                选择路线
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* 势力列表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {factions.map((faction) => {
                    const reputation = gameStats.reputation[faction.id] || 0;
                    const tier = getTier(reputation);
                    const progress = getTierProgress(reputation);
                    const isSelected = selectedFaction === faction.id;
                    const isPrimary = primaryFaction === faction.id;

                    return (
                        <Card
                            key={faction.id}
                            className={`relative overflow-hidden cursor-pointer transition-all duration-300 ${faction.bgColor} backdrop-blur-xl border-2 ${isSelected ? faction.borderColor : 'border-gray-700/50'
                                } hover:scale-[1.02]`}
                            onClick={() => {
                                setSelectedFaction(faction.id);
                                onSelectFaction?.(faction.id);
                            }}
                        >
                            {/* 主势力标记 */}
                            {isPrimary && (
                                <div className="absolute top-2 right-2">
                                    <Badge className="bg-yellow-500/80 text-black font-bold">
                                        <Crown className="w-3 h-3 mr-1" />
                                        主势力
                                    </Badge>
                                </div>
                            )}

                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-3">
                                    <span className="text-4xl">{faction.icon}</span>
                                    <div>
                                        <CardTitle className="text-xl text-white">{faction.name}</CardTitle>
                                        <p className="text-xs text-gray-400">{faction.philosophy}</p>
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                {/* 声望进度 */}
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <div className="flex items-center gap-2">
                                            <span style={{ color: tier.color }}>{tier.icon}</span>
                                            <span className="text-sm font-semibold" style={{ color: tier.color }}>
                                                {tier.name}
                                            </span>
                                        </div>
                                        <span className="text-xs text-gray-400 font-mono">
                                            {reputation.toLocaleString()} / {(tiers[tier.tier] || { minRep: 10000 }).minRep?.toLocaleString()}
                                        </span>
                                    </div>
                                    <Progress
                                        value={progress}
                                        className="h-2"
                                        style={{
                                            ['--progress-color' as any]: tier.color
                                        }}
                                    />
                                </div>

                                {/* 阶段福利预览 */}
                                <div className="bg-black/30 rounded-lg p-3">
                                    <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-2">当前阶段福利</h4>
                                    <div className="space-y-1">
                                        {faction.tierBenefits[tier.tier.toString() as keyof typeof faction.tierBenefits]?.benefits.map((benefit: string, idx: number) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                                                <Zap className="w-3 h-3 text-yellow-500" />
                                                {benefit}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* 下一阶段预览 */}
                                {tier.tier < 5 && (
                                    <div className="flex items-center justify-between text-xs text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <Lock className="w-3 h-3" />
                                            下一阶段解锁
                                        </span>
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                )}

                                {/* 竞争关系指示 */}
                                {faction.rivals.length > 0 && (
                                    <div className="flex items-center gap-2 text-xs text-red-400/70">
                                        <AlertTriangle className="w-3 h-3" />
                                        敌对: {faction.rivals.map(r => factions.find(f => f.id === r)?.shortName).join(', ')}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* 路线选择对话框 */}
            {showPathChoice && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                    <Card className="w-full max-w-lg bg-gray-900/95 border-purple-500/50">
                        <CardHeader>
                            <CardTitle className="text-center text-xl text-purple-400">
                                选择你的道路
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-center text-gray-400 text-sm">
                                这个选择将影响你与各势力的关系以及可解锁的内容
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                {/* 中立选项 */}
                                <button
                                    onClick={() => handlePathChoice('', false)}
                                    className="p-4 rounded-xl border-2 border-gray-600 bg-gray-800/50 hover:border-gray-400 transition-all text-left"
                                >
                                    <div className="text-3xl mb-2">{alignmentPaths.neutral.icon}</div>
                                    <h4 className="font-bold text-white">{alignmentPaths.neutral.name}</h4>
                                    <p className="text-xs text-gray-400 mt-1">{alignmentPaths.neutral.description}</p>
                                    <Badge className="mt-2 bg-gray-600">声望 x{alignmentPaths.neutral.bonusMultiplier}</Badge>
                                </button>

                                {/* 独占选项 - 需要选择势力 */}
                                <div className="space-y-2">
                                    <div className="text-center text-sm text-gray-400 mb-2">选择独占势力</div>
                                    {factions.map(faction => (
                                        <button
                                            key={faction.id}
                                            onClick={() => handlePathChoice(faction.id, true)}
                                            className={`w-full p-3 rounded-lg border ${faction.borderColor} ${faction.bgColor} hover:scale-[1.02] transition-all text-left`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span>{faction.icon}</span>
                                                <span className="font-bold text-white">{faction.name}</span>
                                            </div>
                                            <Badge className="mt-1 bg-purple-600">声望 x{alignmentPaths.exclusive.bonusMultiplier}</Badge>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                className="w-full border-gray-600"
                                onClick={() => setShowPathChoice(false)}
                            >
                                稍后决定
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default FactionPanel;
