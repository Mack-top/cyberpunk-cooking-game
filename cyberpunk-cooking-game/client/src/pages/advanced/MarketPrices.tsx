import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { TrendingUp, TrendingDown, Info, DollarSign } from 'lucide-react';

interface PricePoint {
    date: string;
    price: number;
}

interface MarketPricesProps {
    priceHistory: Record<string, PricePoint[]>;
}

export const MarketPrices: React.FC<MarketPricesProps> = ({ priceHistory }) => {
    const rareIngredientData = priceHistory.rare_ingredient || [];
    const currentPrice = rareIngredientData.length > 0 ? rareIngredientData[rareIngredientData.length - 1].price : 0;
    const previousPrice = rareIngredientData.length > 1 ? rareIngredientData[rareIngredientData.length - 2].price : currentPrice;
    const change = ((currentPrice - previousPrice) / previousPrice) * 100;
    const isPositive = change >= 0;

    return (
        <div className="space-y-6">
            {/* 市场新闻跑马灯 (模拟) */}
            <div className="bg-orange-500/10 border-y border-orange-500/30 py-2 overflow-hidden whitespace-nowrap">
                <div className="inline-block animate-marquee group">
                    <span className="text-orange-400 font-mono text-xs mx-4"> [ MARKET ALERT ] QUANTUM SPICE SURGED BY 15% IN SECTOR 7 </span>
                    <span className="text-gray-500 font-mono text-xs mx-4"> | </span>
                    <span className="text-orange-400 font-mono text-xs mx-4"> [ TRADING NOTICE ] ARASAKA BIO-PROTEIN EXPORT BAN LIFTED </span>
                    <span className="text-gray-500 font-mono text-xs mx-4"> | </span>
                    <span className="text-orange-400 font-mono text-xs mx-4"> [ TREND ] SYNTHETIC VEGETABLES STABILIZING AT 180C </span>
                    <span className="text-gray-500 font-mono text-xs mx-4"> | </span>
                    <span className="text-orange-400 font-mono text-xs mx-4"> [ MARKET ALERT ] QUANTUM SPICE SURGED BY 15% IN SECTOR 7 </span>
                </div>
            </div>

            <Card className="bg-black/60 backdrop-blur-md border-orange-500/20 text-white overflow-hidden">
                <CardHeader className="border-b border-orange-500/10">
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle className="text-xl font-bold text-orange-400 tracking-tight flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" /> 稀有食材指数 (NC-RI)
                            </CardTitle>
                            <CardDescription className="text-gray-500 font-mono text-[10px] mt-1 italic uppercase underline decoration-orange-500/30">High-Frequence Market Data Stream</CardDescription>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-black font-mono text-white tracking-widest leading-none mb-1">
                                {currentPrice.toLocaleString()} ₵
                            </div>
                            <div className={`text-xs font-mono font-bold flex items-center justify-end gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {isPositive ? '+' : ''}{change.toFixed(2)}% (24H)
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="h-48 w-full bg-black/40 rounded-sm border border-white/5 relative group p-2">
                        {/* 网格线装饰 */}
                        <div className="absolute inset-0 bg-[url('/bg/grid-pattern.png')] bg-repeat opacity-5 pointer-events-none" />

                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                            <defs>
                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                                    <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            {/* 折线 */}
                            <path
                                d={`M 0,${100 - (rareIngredientData[0]?.price / 2000 * 100)} ${rareIngredientData.map((p, i) => `L ${(i / (rareIngredientData.length - 1)) * 100},${100 - (p.price / 2000 * 100)}`).join(' ')}`}
                                fill="none"
                                stroke="#f97316"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]"
                            />
                            {/* 填充 */}
                            <path
                                d={`M 0,100 L 0,${100 - (rareIngredientData[0]?.price / 2000 * 100)} ${rareIngredientData.map((p, i) => `L ${(i / (rareIngredientData.length - 1)) * 100},${100 - (p.price / 2000 * 100)}`).join(' ')} L 100,100 Z`}
                                fill="url(#chartGradient)"
                                stroke="none"
                            />
                            {/* 数据点交互圈 */}
                            {rareIngredientData.map((p, i) => (
                                <circle
                                    key={i}
                                    cx={(i / (rareIngredientData.length - 1)) * 100}
                                    cy={100 - (p.price / 2000 * 100)}
                                    r="1.5"
                                    fill="#fff"
                                    className="animate-pulse"
                                />
                            ))}
                        </svg>

                        {/* X轴便签 */}
                        <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-[10px] text-gray-500 font-mono tracking-tighter">
                            {rareIngredientData.map((p, i) => (
                                <span key={i}>{p.date}</span>
                            ))}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="bg-orange-500/5 py-4 border-t border-orange-500/10 flex items-center gap-2">
                    <Info className="w-4 h-4 text-orange-400 shrink-0" />
                    <p className="text-[10px] text-gray-500 font-mono leading-tight">
                        * 市场行情由 Arasaka 证券交易所提供即时回传，所有价格以信用点 (Credits) 结算。历史波动不代表未来趋势。
                    </p>
                </CardFooter>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    { name: "合成蛋白", price: 320, change: -2.1, color: "text-red-400" },
                    { name: "赛博蔬菜", price: 180, change: 1.7, color: "text-green-400" },
                    { name: "量子调料", price: 750, change: 5.2, color: "text-green-400" }
                ].map((item, idx) => (
                    <Card key={idx} className="bg-black/60 backdrop-blur-md border-orange-500/20 group hover:border-orange-500/50 transition-all shadow-lg hover:shadow-orange-500/5">
                        <CardHeader className="py-3 px-4 flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-gray-300 font-bold group-hover:text-orange-400 transition-colors uppercase text-sm tracking-wider">{item.name}</CardTitle>
                            <DollarSign className="w-4 h-4 text-orange-500/50" />
                        </CardHeader>
                        <CardContent className="py-4 text-center">
                            <div className="text-3xl font-black font-mono text-white mb-1 group-hover:scale-110 transition-transform">{item.price}</div>
                            <div className={`text-[10px] font-mono font-bold ${item.color} flex items-center justify-center gap-1`}>
                                {item.change > 0 ? '+' : ''}{item.change}% TODAY
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default MarketPrices;
