import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { ShoppingCart, ShieldAlert, Lock, Info } from 'lucide-react';

interface BlackMarketItem {
    id: string;
    name: string;
    price: number;
    description: string;
    rarity: string;
    stock: number;
    requirements: {
        vip?: number;
        reputation?: string;
    };
}

interface BlackMarketProps {
    items: BlackMarketItem[];
    onPurchase: (itemId: string) => void;
}

export const BlackMarket: React.FC<BlackMarketProps> = ({ items, onPurchase }) => {
    return (
        <div className="space-y-6">
            <div className="bg-red-950/20 border border-red-500/30 p-6 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                    <ShieldAlert className="w-24 h-24 text-red-500" />
                </div>
                <div className="relative z-10">
                    <h3 className="text-2xl font-black text-red-500 uppercase italic tracking-tighter mb-2 italic">地下黑市协议 (UNDERGROUND PROTOCOL)</h3>
                    <p className="text-sm text-gray-400 max-w-2xl">
                        警告：此处的交易不受夜城法律保护。购买违禁品可能会导致你在公司区域的声望下降，但你会获得在明面上永远找不到的尖端科技。
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {items.map((item) => {
                    const isEpic = item.rarity === '史诗';
                    const isRare = item.rarity === '稀有';

                    return (
                        <Card key={item.id} className="bg-black/80 backdrop-blur-xl border-red-500/20 hover:border-red-500/60 transition-all group overflow-hidden">
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-xl text-gray-100 group-hover:text-red-500 transition-colors font-bold uppercase tracking-tight">{item.name}</CardTitle>
                                        <CardDescription className="text-xs text-gray-500 font-mono mt-1">库存编号: {item.id} | 可用数量: {item.stock}</CardDescription>
                                    </div>
                                    <Badge variant="outline" className={`${isEpic ? 'bg-purple-900/40 text-purple-400 border-purple-500/50' : isRare ? 'bg-blue-900/40 text-blue-400 border-blue-500/50' : 'bg-gray-800 text-gray-400'} uppercase font-black px-3 py-1`}>
                                        {item.rarity}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4 pt-4">
                                <div className="bg-white/5 p-3 rounded-md border border-white/5">
                                    <p className="text-sm text-gray-300 leading-relaxed italic">
                                        "{item.description}"
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {item.requirements.vip && (
                                        <Badge variant="outline" className="bg-purple-950/30 text-purple-400 border-purple-500/30 flex items-center gap-1.5 py-1 px-3">
                                            <Lock className="w-3 h-3" /> VIP {item.requirements.vip} 以上授权
                                        </Badge>
                                    )}
                                    {item.requirements.reputation && (
                                        <Badge variant="outline" className="bg-blue-950/30 text-blue-400 border-blue-500/30 flex items-center gap-1.5 py-1 px-3">
                                            <Info className="w-3 h-3" /> 声望: {item.requirements.reputation}
                                        </Badge>
                                    )}
                                </div>
                            </CardContent>
                            <CardFooter className="bg-red-500/5 border-t border-white/5 py-4 flex justify-between items-center px-6">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none mb-1">价格 (信用点)</span>
                                    <span className="text-2xl font-black text-yellow-500 font-mono drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">
                                        {item.price.toLocaleString()} ₵
                                    </span>
                                </div>
                                <Button
                                    className="bg-red-700 hover:bg-red-600 text-white font-bold px-8 h-12 shadow-lg shadow-red-900/20 group-hover:scale-105 active:scale-95 transition-all"
                                    onClick={() => onPurchase(item.id)}
                                >
                                    <ShoppingCart className="w-4 h-4 mr-2" /> 匿名购买
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>

            <div className="flex justify-center pt-8">
                <div className="text-center space-y-2">
                    <p className="text-xs text-gray-500 font-mono uppercase tracking-[0.3em]">
                        加密链接保持中... 端到端加密已开启
                    </p>
                    <div className="flex gap-1 justify-center">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="w-1.5 h-1.5 bg-red-500/20 animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlackMarket;
