/**
 * 订单面板组件 - 展示可用订单和进行中的配送
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import {
    Package,
    Clock,
    MapPin,
    Star,
    ChevronRight,
    AlertTriangle,
    Zap
} from 'lucide-react';

import { useDeliverySystem } from '@/hooks';

interface OrderPanelProps {
    onStartDelivery?: (orderId: string) => void;
    onViewOrder?: (orderId: string) => void;
}

const OrderPanel: React.FC<OrderPanelProps> = ({
    onStartDelivery,
    onViewOrder
}) => {
    const {
        availableOrders,
        activeOrders,
        acceptOrder,
        getOrderTimeRemaining,
        orderTypes
    } = useDeliverySystem();

    const [showAllOrders, setShowAllOrders] = useState(false);

    // 格式化时间
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // 订单类型图标和颜色
    const orderTypeConfig: Record<string, { icon: string; color: string; bg: string }> = {
        standard: { icon: '📦', color: 'text-gray-400', bg: 'bg-gray-500/20' },
        express: { icon: '⚡', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
        vip: { icon: '👑', color: 'text-purple-400', bg: 'bg-purple-500/20' },
        faction: { icon: '🏴', color: 'text-red-400', bg: 'bg-red-500/20' }
    };

    // 处理接单
    const handleAcceptOrder = (order: any) => {
        const result = acceptOrder(order);
        if (result.success) {
            onStartDelivery?.(order.id);
        }
    };

    return (
        <div className="space-y-4">
            {/* 进行中的订单 */}
            {activeOrders.length > 0 && (
                <Card className="bg-gradient-to-r from-orange-900/30 to-red-900/30 border-orange-500/30">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2 text-orange-400">
                            <Clock className="w-4 h-4" />
                            进行中的配送 ({activeOrders.length})
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {activeOrders.map((order) => {
                            const remaining = getOrderTimeRemaining(order);
                            const totalTime = order.timeRemaining;
                            const progress = ((totalTime - remaining) / totalTime) * 100;
                            const isUrgent = remaining < 60;

                            return (
                                <div
                                    key={order.id}
                                    className={`p-3 rounded-lg border ${isUrgent
                                        ? 'bg-red-900/30 border-red-500/50 animate-pulse'
                                        : 'bg-gray-800/50 border-gray-700/50'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">{order.customerIcon}</span>
                                            <div>
                                                <h4 className="text-sm font-semibold text-white">{order.name}</h4>
                                                <p className="text-xs text-gray-400">{order.customerName}</p>
                                            </div>
                                        </div>
                                        <Badge className={isUrgent ? 'bg-red-600' : 'bg-orange-600'}>
                                            <Clock className="w-3 h-3 mr-1" />
                                            {formatTime(remaining)}
                                        </Badge>
                                    </div>

                                    <Progress value={progress} className="h-1.5 mb-2" />

                                    {/* 修饰符 */}
                                    {order.modifiers.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mb-2">
                                            {order.modifiers.map((mod: any) => (
                                                <Badge key={mod.id} variant="outline" className="text-xs">
                                                    {mod.name}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-400 flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />
                                            {order.sector}
                                        </span>
                                        <Button
                                            size="sm"
                                            className="h-7 bg-orange-600 hover:bg-orange-500"
                                            onClick={() => onViewOrder?.(order.id)}
                                        >
                                            配送中
                                            <ChevronRight className="w-3 h-3 ml-1" />
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            )}

            {/* 可用订单列表 */}
            <Card className="bg-gray-900/80 border-gray-700/50 backdrop-blur-xl">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-green-400">
                            <Package className="w-5 h-5" />
                            可接订单
                        </CardTitle>
                        <Badge variant="outline" className="text-gray-200 border-gray-600">{availableOrders.length} 个</Badge>
                    </div>
                </CardHeader>

                <CardContent className="space-y-3">
                    {availableOrders.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                            <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p>暂无可用订单</p>
                            <p className="text-xs">提升等级或声望解锁更多订单</p>
                        </div>
                    ) : (
                        <>
                            {(showAllOrders ? availableOrders : availableOrders.slice(0, 3)).map((order) => {
                                const typeConfig = orderTypeConfig[order.orderType] || orderTypeConfig.standard;

                                return (
                                    <div
                                        key={order.id}
                                        className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-green-500/50 transition-all"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="text-3xl">{order.customerIcon}</div>
                                                <div>
                                                    <h4 className="font-semibold text-white">{order.name}</h4>
                                                    <p className="text-xs text-gray-400">{order.customerName}</p>
                                                </div>
                                            </div>
                                            <Badge className={`${typeConfig.bg} ${typeConfig.color}`}>
                                                {typeConfig.icon} {orderTypes.find(t => t.id === order.orderType)?.name}
                                            </Badge>
                                        </div>

                                        <p className="text-sm text-gray-400 mb-3">{order.description}</p>

                                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {Math.floor(order.baseTime / 60)}分钟
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                距离 {order.distance}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Star className="w-3 h-3" />
                                                要求品质 {order.minQuality}+
                                            </span>
                                        </div>

                                        {/* 势力要求 */}
                                        {order.requiredFaction && (
                                            <div className="flex items-center gap-1 text-xs text-yellow-500 mb-3">
                                                <AlertTriangle className="w-3 h-3" />
                                                需要 {order.requiredFaction} 阶段 {order.requiredFactionTier}
                                            </div>
                                        )}

                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <span className="text-yellow-400 font-mono font-bold">
                                                    🪙 {order.baseReward}
                                                </span>
                                            </div>
                                            <Button
                                                size="sm"
                                                className="bg-green-600 hover:bg-green-500"
                                                onClick={() => handleAcceptOrder(order)}
                                            >
                                                <Zap className="w-3 h-3 mr-1" />
                                                接单
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })}

                            {availableOrders.length > 3 && !showAllOrders && (
                                <Button
                                    variant="ghost"
                                    className="w-full text-gray-400"
                                    onClick={() => setShowAllOrders(true)}
                                >
                                    查看更多 ({availableOrders.length - 3})
                                    <ChevronRight className="w-4 h-4 ml-1" />
                                </Button>
                            )}
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default OrderPanel;
