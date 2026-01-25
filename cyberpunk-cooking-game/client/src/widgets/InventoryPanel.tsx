/**
 * 库存面板组件 - 展示原料和成品料理库存
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import {
    Package,
    ChefHat,
    Plus,
    Filter
} from 'lucide-react';
import { useUser } from '@/contexts/UserContext';

import ingredientsData from '@/data/db/ingredients.json';

interface InventoryPanelProps {
    onSelectIngredient?: (ingredientId: string) => void;
    onSelectDish?: (dishId: string) => void;
    compact?: boolean;
}

const InventoryPanel: React.FC<InventoryPanelProps> = ({
    onSelectIngredient,
    onSelectDish,
    compact = false
}) => {
    const { gameStats, getInventoryStatus } = useUser();
    const inventory = gameStats.inventory;
    const status = getInventoryStatus();

    const [activeTab, setActiveTab] = useState<'ingredients' | 'dishes'>('ingredients');
    const [sortBy, setSortBy] = useState<'name' | 'quantity' | 'rarity'>('name');

    // 稀有度颜色映射
    const rarityColors: Record<string, string> = ingredientsData.rarityColors;

    // 品质颜色映射
    const qualityConfig: Record<string, { color: string; name: string }> = {
        S: { color: '#FFD700', name: '完美' },
        A: { color: '#8B5CF6', name: '优秀' },
        B: { color: '#3B82F6', name: '良好' },
        C: { color: '#10B981', name: '普通' },
        D: { color: '#9CA3AF', name: '次品' }
    };

    // 获取原料信息
    const getIngredientInfo = (id: string) => {
        return ingredientsData.ingredients.find(i => i.id === id);
    };

    // 排序原料
    const sortedIngredients = (inventory.ingredients || []).map(e => e[1]).sort((a, b) => {
        switch (sortBy) {
            case 'quantity':
                return b.quantity - a.quantity;
            case 'rarity':
                const rarityOrder = ['legendary', 'epic', 'rare', 'uncommon', 'common'];
                return rarityOrder.indexOf(a.rarity || 'common') - rarityOrder.indexOf(b.rarity || 'common');
            default:
                return a.name.localeCompare(b.name);
        }
    });

    // 排序料理
    const sortedDishes = (inventory.cookedDishes || []).flatMap(e => e[1]).sort((a, b) => {
        const qualityOrder = ['S', 'A', 'B', 'C', 'D'];
        return qualityOrder.indexOf(a.quality) - qualityOrder.indexOf(b.quality);
    });

    if (compact) {
        return (
            <Card className="bg-gray-900/60 border-gray-700/50">
                <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <Package className="w-4 h-4 text-cyan-400" />
                            <span className="text-sm font-semibold text-white">库存</span>
                        </div>
                        <Badge variant="outline" className="text-xs text-gray-300 border-gray-600">
                            {status.usedSlots}/{status.maxSlots}
                        </Badge>
                    </div>
                    <Progress value={(status.usedSlots / status.maxSlots) * 100} className="h-1.5" />
                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                        <span>{status.ingredientTypes} 种原料</span>
                        <span>{status.totalDishes} 份料理</span>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="bg-gray-900/80 border-gray-700/50 backdrop-blur-xl">
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-cyan-400">
                        <Package className="w-5 h-5" />
                        库存管理
                    </CardTitle>
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-gray-200 border-gray-600">
                            {status.usedSlots}/{status.maxSlots} 槽位
                        </Badge>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Plus className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
                <Progress value={(status.usedSlots / status.maxSlots) * 100} className="h-1.5 mt-2" />
            </CardHeader>

            <CardContent>
                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
                    <TabsList className="grid w-full grid-cols-2 bg-gray-800/50">
                        <TabsTrigger value="ingredients" className="data-[state=active]:bg-cyan-600/30">
                            <Package className="w-4 h-4 mr-2" />
                            原料 ({status.ingredientTypes})
                        </TabsTrigger>
                        <TabsTrigger value="dishes" className="data-[state=active]:bg-cyan-600/30">
                            <ChefHat className="w-4 h-4 mr-2" />
                            料理 ({status.totalDishes})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="ingredients" className="space-y-3 mt-4">
                        {/* 排序控制 */}
                        <div className="flex items-center gap-2">
                            <Filter className="w-4 h-4 text-gray-400" />
                            <div className="flex gap-1">
                                {['name', 'quantity', 'rarity'].map((sort) => (
                                    <Button
                                        key={sort}
                                        variant={sortBy === sort ? 'default' : 'ghost'}
                                        size="sm"
                                        className={`h-7 text-xs ${sortBy !== sort ? 'text-gray-300 hover:text-white' : ''}`}
                                        onClick={() => setSortBy(sort as any)}
                                    >
                                        {sort === 'name' ? '名称' : sort === 'quantity' ? '数量' : '稀有度'}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        {/* 原料列表 */}
                        <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                            {sortedIngredients.length === 0 ? (
                                <div className="col-span-2 text-center py-8 text-gray-500">
                                    <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                    <p>暂无原料</p>
                                </div>
                            ) : (
                                sortedIngredients.map((item) => {
                                    const info = getIngredientInfo(item.id);
                                    return (
                                        <div
                                            key={item.id}
                                            className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-cyan-500/50 cursor-pointer transition-all"
                                            onClick={() => onSelectIngredient?.(item.id)}
                                        >
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="text-sm font-semibold text-white truncate">
                                                    {item.name}
                                                </span>
                                                <span
                                                    className="text-xs font-mono px-1.5 py-0.5 rounded"
                                                    style={{
                                                        backgroundColor: `${rarityColors[item.rarity || 'common']}20`,
                                                        color: rarityColors[item.rarity || 'common']
                                                    }}
                                                >
                                                    x{item.quantity}
                                                </span>
                                            </div>
                                            {info && (
                                                <p className="text-xs text-gray-500 truncate">{info.cyberName}</p>
                                            )}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value="dishes" className="space-y-3 mt-4">
                        {/* 料理列表 */}
                        <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
                            {sortedDishes.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    <ChefHat className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                    <p>暂无料理</p>
                                </div>
                            ) : (
                                sortedDishes.map((dish, idx) => {
                                    const qualityInfo = qualityConfig[dish.quality] || qualityConfig.C;
                                    return (
                                        <div
                                            key={`${dish.id}-${idx}`}
                                            className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center justify-between"
                                            onClick={() => onSelectDish?.(dish.id)}
                                        >
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-semibold text-white">
                                                        {dish.name}
                                                    </span>
                                                    <Badge
                                                        style={{ backgroundColor: `${qualityInfo.color}30`, color: qualityInfo.color }}
                                                    >
                                                        {dish.quality} - {qualityInfo.name}
                                                    </Badge>
                                                </div>
                                                <p className="text-xs text-gray-500">厨师: {dish.chef}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-sm font-mono text-cyan-400">x{dish.quantity}</span>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
};

export default InventoryPanel;
