import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";

interface RechargePackage {
    id: string;
    name: string;
    price: number;
    credits: number;
    gems: number;
    bonus_items: { id: string; name: string; quantity: number }[];
    vip_days: number;
    vip_level: number;
}

interface RechargeCenterProps {
    packages: RechargePackage[];
    onPurchase: (pkgId: string) => void;
}

export const RechargeCenter: React.FC<RechargeCenterProps> = ({ packages, onPurchase }) => {
    return (
        <div className="space-y-4">
            <div className="bg-purple-900/20 border border-purple-500/30 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-bold text-purple-400 mb-2">VIP 尊享特权</h3>
                <p className="text-sm text-gray-400">充值不仅可以获得基础资源，还能解锁强大的 VIP 特权和限量道具。</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {packages.map((pkg) => (
                    <Card key={pkg.id} className="bg-black/40 backdrop-blur-sm border-purple-500/30 border text-white flex flex-col h-full hover:border-purple-400 transition-all shadow-[0_0_15px_rgba(147,51,234,0.1)]">
                        <CardHeader className="relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
                                <div className="absolute top-0 right-0 w-full h-full bg-purple-500/10 rotate-45 translate-x-1/2 -translate-y-1/2"></div>
                            </div>
                            <CardTitle className="flex justify-between items-center z-10">
                                <span className="text-xl font-black italic tracking-tighter">{pkg.name}</span>
                                <Badge variant="outline" className="bg-purple-900/50 text-purple-200 border-purple-500 text-lg py-1 px-3">¥{pkg.price}</Badge>
                            </CardTitle>
                            <CardDescription className="text-purple-400 font-mono text-xs">
                                VIP {pkg.vip_level} 级代理 · {pkg.vip_days} 天加密时长
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/10">
                                    <span className="text-gray-400 text-sm">协议点 (信用)</span>
                                    <span className="text-yellow-400 font-bold font-mono">{pkg.credits.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/10">
                                    <span className="text-gray-400 text-sm">量子核心 (宝石)</span>
                                    <span className="text-cyan-400 font-bold font-mono">{pkg.gems.toLocaleString()}</span>
                                </div>
                            </div>

                            {pkg.bonus_items.length > 0 && (
                                <div className="space-y-2">
                                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">附加增强组件</p>
                                    <div className="grid grid-cols-1 gap-1">
                                        {pkg.bonus_items.map((item) => (
                                            <div key={item.id} className="flex justify-between items-center py-1 text-sm border-b border-white/5">
                                                <span className="text-gray-300">● {item.name}</span>
                                                <span className="text-green-400 font-mono">x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                        <CardFooter className="mt-auto pt-6">
                            <Button
                                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold h-12 rounded-none clip-path-polygon-[0%_0%,100%_0%,100%_80%,90%_100%,0%_100%]"
                                onClick={() => onPurchase(pkg.id)}
                            >
                                启动支付协议
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RechargeCenter;
