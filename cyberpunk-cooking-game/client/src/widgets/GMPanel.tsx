import { useState, useEffect } from 'react';
import { useUser } from '@/contexts/UserContext';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { ScrollArea } from '@/shared/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { X, Coins, Zap, Database, Sword, Terminal, Trash2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/shared/ui/use-toast';

import { CyberDialog } from '@/shared/ui/CyberDialog';

export const GMPanel = () => {
    const { gameStats, updateStats, activeUser } = useUser();
    const { toast } = useToast();
    const [isVisible, setIsVisible] = useState(false);
    const [customAmount, setCustomAmount] = useState<string>('1000');
    const [dialog, setDialog] = useState<{
        open: boolean;
        title: string;
        description: string;
        onConfirm: () => void;
    }>({
        open: false,
        title: '',
        description: '',
        onConfirm: () => { }
    });

    // 快捷键监听
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // 按下波浪号 `~` 键开启控制台
            if (e.key === '`' || e.key === 'F9') {
                setIsVisible(prev => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const addResource = (type: 'credits' | 'quantumCoins' | 'gems', amount: number) => {
        updateStats({
            [type]: (gameStats[type] || 0) + amount
        });
        toast({
            title: `GM: Added ${amount} ${type}`,
            className: "bg-green-900 border-green-500 text-green-100"
        });
    };

    const setLevel = (level: number) => {
        updateStats({
            level: level,
            maxExp: level * 1000,
            exp: 0
        });
        toast({ title: `GM: Set Level to ${level}` });
    };

    const unlockAllRecipes = () => {
        // 这里的 ID 需要从 recipes.json 获取，或者简单粗暴加几个测试 ID
        // 实际开发中可以导入 recipes.json
        const allRecipes = ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10"];
        updateStats({
            unlockedRecipes: allRecipes
        });
        toast({ title: "GM: All Recipes Unlocked" });
    };

    const resetAccount = () => {
        if (!activeUser) return;
        setDialog({
            open: true,
            title: '协议警告：重置',
            description: '正在请求数据格式化。此操作将永久擦除当前用户的所有学习数据、财富和物品。此操作不可逆。是否继续执行协议？',
            onConfirm: () => {
                // 构造白板数据
                const resetData = {
                    level: 1,
                    exp: 0,
                    maxExp: 1000,
                    quantumCoins: 1000,
                    credits: 1000,
                    gems: 50,
                    unlockedRecipes: [],
                    reputation: { quantum_chefs: 0 },
                    unlockedAreas: ["area-001"],
                    completedMissions: [],
                    completedChallenges: [],
                    attributes: {
                        strength: 5,
                        agility: 5,
                        intelligence: 5,
                        constitution: 5,
                        available_points: 0
                    }
                };
                updateStats(resetData as any);
                setTimeout(() => window.location.reload(), 500);
                toast({ title: "GM: Account Reset Commencing..." });
            }
        });
    };

    if (!isVisible) return null;

    return (
        <div className="fixed top-10 right-10 z-[99999] w-[400px] shadow-2xl animate-in slide-in-from-right-5 fade-in duration-200">
            <Card className="bg-black/90 border-red-500 text-red-500 font-mono">
                <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-red-900/50">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Terminal className="w-5 h-5" />
                        GM_OVERRIDE_CONSOLE //
                    </CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setIsVisible(false)} className="h-6 w-6 text-red-500 hover:text-red-300">
                        <X className="w-4 h-4" />
                    </Button>
                </CardHeader>
                <CardContent className="p-0">
                    <Tabs defaultValue="resources" className="w-full">
                        <TabsList className="w-full justify-start rounded-none bg-red-950/20 p-0 h-10">
                            <TabsTrigger value="resources" className="data-[state=active]:bg-red-900/40 text-red-700 data-[state=active]:text-red-400 hover:text-red-400 text-xs h-full rounded-none border-b-2 border-transparent data-[state=active]:border-red-500 transition-colors">资源</TabsTrigger>
                            <TabsTrigger value="progression" className="data-[state=active]:bg-red-900/40 text-red-700 data-[state=active]:text-red-400 hover:text-red-400 text-xs h-full rounded-none border-b-2 border-transparent data-[state=active]:border-red-500 transition-colors">养成</TabsTrigger>
                            <TabsTrigger value="debug" className="data-[state=active]:bg-red-900/40 text-red-700 data-[state=active]:text-red-400 hover:text-red-400 text-xs h-full rounded-none border-b-2 border-transparent data-[state=active]:border-red-500 transition-colors">调试</TabsTrigger>
                        </TabsList>

                        <div className="p-4 bg-black/50 h-[400px]">
                            <ScrollArea className="h-full pr-4">
                                <TabsContent value="resources" className="space-y-4 mt-0">
                                    <div className="space-y-2">
                                        <h4 className="text-xs uppercase text-gray-500">快速添加</h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button size="sm" variant="outline" className="border-red-800 text-red-400 hover:bg-red-900/30 hover:text-red-200 justify-start transition-colors" onClick={() => addResource('credits', 1000)}>
                                                <Coins className="w-3 h-3 mr-2" /> +1K 信用点
                                            </Button>
                                            <Button size="sm" variant="outline" className="border-red-800 text-red-400 hover:bg-red-900/30 hover:text-red-200 justify-start transition-colors" onClick={() => addResource('credits', 10000)}>
                                                <Coins className="w-3 h-3 mr-2" /> +10K 信用点
                                            </Button>
                                            <Button size="sm" variant="outline" className="border-red-800 text-red-400 hover:bg-red-900/30 hover:text-red-200 justify-start transition-colors" onClick={() => addResource('quantumCoins', 100)}>
                                                <Zap className="w-3 h-3 mr-2" /> +100 量子币
                                            </Button>
                                            <Button size="sm" variant="outline" className="border-red-800 text-red-400 hover:bg-red-900/30 hover:text-red-200 justify-start transition-colors" onClick={() => addResource('gems', 50)}>
                                                <Database className="w-3 h-3 mr-2" /> +50 宝石
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="space-y-2 pt-2 border-t border-red-900/30">
                                        <h4 className="text-xs uppercase text-gray-500">自定义数量</h4>
                                        <div className="flex gap-2">
                                            <Input
                                                value={customAmount}
                                                onChange={(e) => setCustomAmount(e.target.value)}
                                                className="bg-black border-red-900 h-8 text-xs font-mono"
                                            />
                                        </div>
                                        <div className="grid grid-cols-3 gap-1">
                                            <Button size="sm" className="bg-red-900/50 hover:bg-red-800 text-xs hover:text-red-200 transition-colors" onClick={() => addResource('credits', parseInt(customAmount) || 0)}>加信用</Button>
                                            <Button size="sm" className="bg-red-900/50 hover:bg-red-800 text-xs hover:text-red-200 transition-colors" onClick={() => addResource('quantumCoins', parseInt(customAmount) || 0)}>加量子币</Button>
                                            <Button size="sm" className="bg-red-900/50 hover:bg-red-800 text-xs hover:text-red-200 transition-colors" onClick={() => addResource('gems', parseInt(customAmount) || 0)}>加宝石</Button>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="progression" className="space-y-4 mt-0">
                                    <div className="space-y-2">
                                        <h4 className="text-xs uppercase text-gray-500">等级调整</h4>
                                        <div className="grid grid-cols-3 gap-2">
                                            <Button size="sm" variant="outline" className="border-red-800 text-red-400" onClick={() => setLevel(10)}>Lv.10</Button>
                                            <Button size="sm" variant="outline" className="border-red-800 text-red-400" onClick={() => setLevel(30)}>Lv.30</Button>
                                            <Button size="sm" variant="outline" className="border-red-800 text-red-400" onClick={() => setLevel(50)}>Lv.50</Button>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <h4 className="text-xs uppercase text-gray-500">解锁内容</h4>
                                        <Button size="sm" className="w-full bg-red-900/20 hover:bg-red-900/40 border border-red-800 text-red-300" onClick={unlockAllRecipes}>
                                            <Database className="w-3 h-3 mr-2" />
                                            解锁所有食谱
                                        </Button>
                                        <Button size="sm" className="w-full bg-red-900/20 hover:bg-red-900/40 border border-red-800 text-red-300">
                                            <Sword className="w-3 h-3 mr-2" />
                                            解锁所有关卡 (TODO)
                                        </Button>
                                    </div>
                                </TabsContent>

                                <TabsContent value="debug" className="space-y-4 mt-0">
                                    <div className="p-2 bg-red-950/20 rounded border border-red-900/50 text-xs break-all">
                                        <div className="text-gray-500 mb-1">CURRENT USER ID:</div>
                                        {activeUser?.id || 'NULL'}
                                    </div>

                                    <div className="space-y-2">
                                        <h4 className="text-xs uppercase text-gray-500">危险操作区</h4>
                                        <Button size="sm" className="w-full bg-red-600 hover:bg-red-500 text-white font-bold" onClick={resetAccount}>
                                            <Trash2 className="w-3 h-3 mr-2" />
                                            重置当前账户数据
                                        </Button>
                                        <Button size="sm" variant="outline" className="w-full border-red-600 text-red-500 hover:bg-red-950" onClick={() => {
                                            setDialog({
                                                open: true,
                                                title: '严重警告：系统擦除',
                                                description: '警告：即将清除本地存储 (Level-0 Persistence)。这将导致所有存档丢失。确认执行？',
                                                onConfirm: () => {
                                                    window.localStorage.clear();
                                                    window.location.reload();
                                                }
                                            });
                                        }}>
                                            <AlertTriangle className="w-3 h-3 mr-2" />
                                            WIPE EVERYTHING (LOCALSTORAGE)
                                        </Button>
                                    </div >
                                </TabsContent >
                            </ScrollArea >
                        </div >
                    </Tabs >
                </CardContent >
            </Card >

            <CyberDialog
                open={dialog.open}
                onOpenChange={(open) => setDialog(prev => ({ ...prev, open }))}
                title={dialog.title}
                description={dialog.description}
                variant={'danger'}
                confirmText="确认执行"
                cancelText="终止操作"
                onConfirm={dialog.onConfirm}
            />
        </div >
    );
};
