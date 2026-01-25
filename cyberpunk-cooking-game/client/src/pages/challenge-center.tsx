/**
 * 挑战中心页面 - 整合势力、每日挑战、深渊等核心玩法
 */

import React, { useState } from 'react';
import { Card, CardContent } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import {
    ArrowLeft,
    Trophy,
    Shield,
    Flame,
    Package,
    Calendar,
    Zap,
    ChefHat
} from 'lucide-react';

import {
    FactionPanel,
    DailyChallengePanel,
    AbyssPanel,
    CurrencyDisplay,
    InventoryPanel,
    OrderPanel
} from '@/widgets';

interface ChallengeCenterProps {
    onBack: () => void;
    onNavigate?: (page: string) => void;
}

const ChallengeCenter: React.FC<ChallengeCenterProps> = ({
    onBack,
    onNavigate
}) => {
    const [activeTab, setActiveTab] = useState('daily');

    const handleStartChallenge = () => {
        // 导航到烹饪或配送界面
        onNavigate?.('cooking');
    };

    const handleStartDelivery = () => {
        onNavigate?.('delivery');
    };

    const handleStartAbyss = () => {
        onNavigate?.('abyss-run');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900">
            {/* 顶部导航栏 */}
            <div className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl border-b border-gray-700/50">
                <div className="max-w-6xl mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onBack}
                                className="bg-black/50 border-gray-600 text-gray-200 hover:bg-gray-800 hover:text-white hover:border-gray-400 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                返回
                            </Button>
                            <h1 className="text-xl font-bold text-white flex items-center gap-2">
                                <Trophy className="w-5 h-5 text-yellow-500" />
                                挑战中心
                            </h1>
                        </div>
                        <CurrencyDisplay size="md" />
                    </div>
                </div>
            </div>

            {/* 主内容区 */}
            <div className="max-w-6xl mx-auto px-4 py-6">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                    {/* 标签页导航 */}
                    <TabsList className="grid grid-cols-5 gap-2 bg-black/40 p-1 rounded-xl h-auto">
                        <TabsTrigger
                            value="daily"
                            className="flex flex-col items-center gap-1 py-3 data-[state=active]:bg-indigo-600/40 text-gray-100 hover:text-white data-[state=active]:text-white transition-all"
                        >
                            <Calendar className="w-5 h-5" />
                            <span className="text-xs">每日挑战</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="abyss"
                            className="flex flex-col items-center gap-1 py-3 data-[state=active]:bg-red-600/40 text-gray-100 hover:text-white data-[state=active]:text-white transition-all"
                        >
                            <Flame className="w-5 h-5" />
                            <span className="text-xs">无限深渊</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="factions"
                            className="flex flex-col items-center gap-1 py-3 data-[state=active]:bg-purple-600/40 text-gray-100 hover:text-white data-[state=active]:text-white transition-all"
                        >
                            <Shield className="w-5 h-5" />
                            <span className="text-xs">势力</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="orders"
                            className="flex flex-col items-center gap-1 py-3 data-[state=active]:bg-green-600/40 text-gray-100 hover:text-white data-[state=active]:text-white transition-all"
                        >
                            <Package className="w-5 h-5" />
                            <span className="text-xs">订单</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="inventory"
                            className="flex flex-col items-center gap-1 py-3 data-[state=active]:bg-cyan-600/40 text-gray-100 hover:text-white data-[state=active]:text-white transition-all"
                        >
                            <ChefHat className="w-5 h-5" />
                            <span className="text-xs">库存</span>
                        </TabsTrigger>
                    </TabsList>

                    {/* 每日挑战 */}
                    <TabsContent value="daily" className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                                <DailyChallengePanel
                                    onStartChallenge={handleStartChallenge}
                                />
                            </div>
                            <div>
                                <InventoryPanel compact />
                            </div>
                        </div>

                        {/* 快速操作 */}
                        <Card className="bg-gray-800/50 border-gray-700/50">
                            <CardContent className="p-4">
                                <div className="grid grid-cols-3 gap-4">
                                    <Button
                                        className="h-16 bg-gradient-to-r from-orange-600 to-red-600"
                                        onClick={() => onNavigate?.('recipe-selection')}
                                    >
                                        <ChefHat className="w-5 h-5 mr-2" />
                                        去烹饪
                                    </Button>
                                    <Button
                                        className="h-16 bg-gradient-to-r from-green-600 to-teal-600"
                                        onClick={() => onNavigate?.('delivery')}
                                    >
                                        <Package className="w-5 h-5 mr-2" />
                                        去配送
                                    </Button>
                                    <Button
                                        className="h-16 bg-gradient-to-r from-purple-600 to-pink-600"
                                        onClick={() => onNavigate?.('equipment')}
                                    >
                                        <Zap className="w-5 h-5 mr-2" />
                                        商店
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* 无限深渊 */}
                    <TabsContent value="abyss" className="space-y-6">
                        <AbyssPanel
                            onStartRun={handleStartAbyss}
                            onContinueRun={handleStartAbyss}
                        />
                    </TabsContent>

                    {/* 势力系统 */}
                    <TabsContent value="factions" className="space-y-6">
                        <FactionPanel />
                    </TabsContent>

                    {/* 订单系统 */}
                    <TabsContent value="orders" className="space-y-6">
                        <OrderPanel
                            onStartDelivery={handleStartDelivery}
                        />
                    </TabsContent>

                    {/* 库存管理 */}
                    <TabsContent value="inventory" className="space-y-6">
                        <InventoryPanel />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};

export default ChallengeCenter;
