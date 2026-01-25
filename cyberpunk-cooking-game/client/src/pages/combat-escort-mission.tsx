import { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Progress } from '@/shared/ui/progress';
import { Badge } from '@/shared/ui/badge';
import { useCombatSystem, useEscortSystem, CombatEntity, EscortMission, CombatAbility } from '@/data/combat-escort-system';
import { Shield, Sword, Heart, Zap, Play, Pause, AlertTriangle, Wind, ArrowRight, Activity, Target, XCircle } from 'lucide-react';
import { triggerAudioEvent } from '@/data/audio-system';
import { useLogs } from '../contexts/LogContext';
import { useUser } from '@/contexts/UserContext';
import { PermanentLogPanel } from '../widgets/PermanentLogPanel';
import { CombatReplay } from '../widgets/CombatReplay';
import deliveryData from '../data/db/delivery_adventures.json';

// ==========================================
// 辅助组件
// ==========================================

const EntityStatusCard = ({ entity, isCurrentTurn, onClick, isTarget }: { entity: CombatEntity, isCurrentTurn: boolean, onClick?: () => void, isTarget?: boolean }) => {
    const isDead = entity.health <= 0;

    return (
        <Card
            className={`relative transition-all duration-300 ${isDead ? 'opacity-50 grayscale' : ''
                } ${isCurrentTurn ? 'border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.4)] scale-105' : 'border-gray-800'
                } ${isTarget ? 'ring-2 ring-red-500 cursor-pointer hover:bg-red-900/10' : ''
                } ${entity.type === 'enemy' ? 'bg-red-950/20' : entity.type === 'vip' ? 'bg-yellow-950/20' : 'bg-blue-950/20'
                }`}
            onClick={onClick}
        >
            {/* 顶部悬浮回合指示器 */}
            {isCurrentTurn && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                    <Badge className="bg-yellow-500 text-black border-yellow-400 font-bold shadow-[0_0_10px_rgba(234,179,8,0.8)] border-2">
                        正在行动
                    </Badge>
                </div>
            )}
            <div className="absolute top-2 right-2 flex gap-1">
                {entity.buffs.map((buff, i) => (
                    <Badge key={i} variant="outline" className="text-xs border-green-500 text-green-400 bg-green-900/20">
                        {buff.icon}
                    </Badge>
                ))}
                {entity.debuffs.map((debuff, i) => (
                    <Badge key={i} variant="outline" className="text-xs border-red-500 text-red-400 bg-red-900/20">
                        {debuff.icon}
                    </Badge>
                ))}
            </div>

            <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl border-2 ${entity.type === 'enemy' ? 'border-red-500 bg-red-900/30' :
                        entity.type === 'vip' ? 'border-yellow-500 bg-yellow-900/30' :
                            'border-cyan-500 bg-cyan-900/30'
                        }`}>
                        {entity.type === 'enemy' ? '👾' : entity.type === 'vip' ? '👑' : '👮'}
                    </div>
                    <div>
                        <h3 className={`font-bold ${entity.type === 'enemy' ? 'text-red-400' :
                            entity.type === 'vip' ? 'text-yellow-400' : 'text-cyan-400'
                            }`}>
                            {entity.name}
                        </h3>
                        <div className="text-xs text-gray-400">Lv.{entity.level} {entity.faction || '无势力'}</div>
                    </div>
                </div>

                {/* 状态条 */}
                <div className="space-y-2">
                    {/* 生命值 */}
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-gray-400 flex items-center gap-1"><Heart className="w-3 h-3 text-red-500" /> HP</span>
                            <span className="text-red-400">{Math.floor(entity.health)}/{entity.maxHealth}</span>
                        </div>
                        <Progress value={(entity.health / entity.maxHealth) * 100} className="h-2 bg-red-900/20" />
                    </div>

                    {/* 护盾 (如果有) */}
                    {entity.maxShield > 0 && (
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-400 flex items-center gap-1"><Shield className="w-3 h-3 text-blue-500" /> 护盾</span>
                                <span className="text-blue-400">{Math.floor(entity.shield)}/{entity.maxShield}</span>
                            </div>
                            <Progress value={(entity.shield / entity.maxShield) * 100} className="h-1.5 bg-blue-900/20" />
                        </div>
                    )}

                    {/* 能量 (仅玩家/盟友显示详细) */}
                    {(entity.type === 'player' || entity.type === 'ally') && (
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-400 flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-500" /> 能量</span>
                                <span className="text-yellow-400">{Math.floor(entity.energy)}/{entity.maxEnergy}</span>
                            </div>
                            <Progress value={(entity.energy / entity.maxEnergy) * 100} className="h-1.5 bg-yellow-900/20" />
                        </div>
                    )}

                    {/* 行动条 */}
                    {!isDead && (
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] uppercase text-gray-500">
                                <span>行动条</span>
                                <span>{Math.floor(entity.actionGauge)}%</span>
                            </div>
                            <Progress value={entity.actionGauge} className="h-1 bg-gray-900/50" />
                        </div>
                    )}
                </div>
            </CardContent>
        </Card >
    );
};

// ==========================================
// 辅助组件已移动至 @/widgets/
// ==========================================

// ==========================================
// 战斗界面
// ==========================================

const CombatView = ({
    onCombatEnd,
    playerEntity,
    enemies,
    onLog
}: {
    onCombatEnd: (victory: boolean, history: any[]) => void,
    playerEntity: CombatEntity,
    enemies: CombatEntity[],
    onLog: (log: any) => void
}) => {
    const {
        entities,
        combatLog,
        currentTurn,
        initCombat,
        attack,
        nextTurn,
        aiTurn,
        checkEnd,
        escape,
        turnCount
    } = useCombatSystem();

    const [selectedAction, setSelectedAction] = useState<'attack' | 'skill' | 'item' | null>(null);
    const [selectedSkill, setSelectedSkill] = useState<CombatAbility | null>(null);
    const logsEndRef = useRef<HTMLDivElement>(null);

    // 初始化战斗
    useEffect(() => {
        // 传递环境参数
        initCombat([playerEntity], enemies, '极端酸雨');
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // 自动滚动日志 (同步到全局)
    useEffect(() => {
        if (combatLog.length > 0) {
            const lastLog = combatLog[combatLog.length - 1];
            onLog(lastLog);
        }
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [combatLog, onLog]);

    // 战斗循环控制
    useEffect(() => {
        if (!currentTurn) return;

        // 检查战斗结束
        const { ended, winner } = checkEnd();
        if (ended) {
            setTimeout(() => {
                onCombatEnd(winner === 'player', combatLog);
            }, 1500);
            return;
        }

        // AI回合
        if (currentTurn.type === 'enemy' || currentTurn.type === 'ally') {
            console.log('AI Turn Scheduled for:', currentTurn.name, 'Turn:', turnCount);
            // 随机 1-2.5 秒的延迟，让战斗更有节奏感
            const delay = 1000 + Math.random() * 1500;
            const timer = setTimeout(() => {
                try {
                    console.log('--- Executing AI Turn ---', currentTurn.name, '(ID:', currentTurn.id, ')');
                    if (!checkEnd().ended) {
                        const logs = aiTurn(currentTurn.id);
                        console.log('AI Action performed:', logs.length > 0 ? logs[logs.length - 1].message : 'No action performed');
                        nextTurn();
                        console.log('Turn incremented after AI action.');
                    } else {
                        console.log('Combat ended during AI turn wait.');
                    }
                } catch (e) {
                    console.error('CRITICAL AI Turn Error:', e);
                    nextTurn();
                }
            }, delay);
            return () => clearTimeout(timer);
        }
    }, [currentTurn, turnCount, checkEnd, aiTurn, nextTurn, onCombatEnd]);

    // 玩家行动处理
    const handlePlayerAction = (targetId: string) => {
        if (!currentTurn || currentTurn.type !== 'player') return;

        if (selectedAction === 'attack') {
            attack(currentTurn.id, targetId);
            triggerAudioEvent('combat_attack');
            setSelectedAction(null);
            // 增加一点玩家行动后的停顿感
            setTimeout(() => nextTurn(), 800);
        } else if (selectedAction === 'skill' && selectedSkill) {
            attack(currentTurn.id, targetId, selectedSkill.id);
            triggerAudioEvent('combat_skill');
            setSelectedAction(null);
            setSelectedSkill(null);
            setTimeout(() => nextTurn(), 800);
        }
    };

    const currentEnemies = entities.filter(e => e.type === 'enemy');
    const allies = entities.filter(e => e.type === 'player' || e.type === 'ally' || e.type === 'vip');

    const isPlayerTurn = currentTurn?.type === 'player';

    return (
        <div className="h-full flex flex-col gap-4">
            {/* 战场区域 */}
            <div className="flex-1 grid grid-cols-12 gap-4">

                {/* 左侧：我方列表 */}
                <div className="col-span-3 flex flex-col gap-4 justify-center">
                    {allies.map(entity => (
                        <EntityStatusCard
                            key={entity.id}
                            entity={entity}
                            isCurrentTurn={currentTurn?.id === entity.id}
                        />
                    ))}
                </div>

                {/* 中间：战场视觉区 */}
                <div className="col-span-6 relative bg-black/40 rounded-xl border border-cyan-900/30 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-[url('/effects/grid.png')] opacity-20 animate-pulse"></div>

                    {/* 日志与底栏 */}
                    <div className="flex flex-col h-full bg-black/40 border-l border-cyan-500/20 w-full">
                        {/* 顶部状态栏 - 整合环境信息与回合统计 */}
                        <div className="bg-black/60 p-3 flex justify-between items-center border-b border-cyan-500/10 backdrop-blur-md">
                            <div className="flex items-center gap-3">
                                <Badge variant="outline" className="font-mono border-gray-700 text-gray-400 bg-black/40">
                                    第 {turnCount} 回合
                                </Badge>
                                {currentTurn && (
                                    <div className="text-xs font-bold text-gray-300 flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full animate-pulse ${currentTurn.type === 'player' ? 'bg-cyan-400' : 'bg-red-400'}`} />
                                        {currentTurn.name} 的行动序列
                                    </div>
                                )}
                            </div>
                            <Badge variant="outline" className="bg-blue-900/40 border-blue-500/50 text-blue-300 px-3 py-1 backdrop-blur-sm shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                                ⛈️ 极端酸雨 (回合末伤害)
                            </Badge>
                        </div>

                        {/* 日志区域 */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-sm scrollbar-thin scrollbar-thumb-cyan-900">
                            {combatLog.map((log) => (
                                <div key={log.id} className="flex gap-2">
                                    <span className="text-gray-500">[{new Date(log.timestamp).toLocaleTimeString([], { hour12: false })}]</span>
                                    <span className={
                                        log.type === 'death' ? 'text-red-500 font-bold' :
                                            log.type === 'buff' ? 'text-green-400' :
                                                log.type === 'debuff' ? 'text-orange-400' :
                                                    log.type === 'heal' ? 'text-blue-400' : 'text-gray-300'
                                    }>
                                        {log.message}
                                    </span>
                                </div>
                            ))}
                            <div ref={logsEndRef} />
                        </div>

                        {/* 状态指示/思考条 */}
                        <div className="p-4 border-t border-cyan-500/10 flex flex-col items-center gap-2">
                            {currentTurn?.type !== 'player' && (
                                <div className="flex items-center gap-2 text-cyan-400 animate-pulse">
                                    <Activity className="w-4 h-4 animate-spin" />
                                    <span className="text-sm font-bold tracking-widest uppercase">对手正在决策中... (第 {turnCount} 回合)</span>
                                </div>
                            )}
                            {/* 紧急重置/跳过按钮 (开发辅助/报错救难) */}
                            <div className="flex gap-2 w-full">
                                <Button
                                    onClick={nextTurn}
                                    variant="outline"
                                    size="sm"
                                    className="text-[10px] h-6 flex-1 opacity-20 hover:opacity-100 border-red-900/40 text-red-900 hover:text-red-500"
                                >
                                    强制跳过回合 (DEBUG)
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 右侧：敌方列表 */}
                <div className="col-span-3 flex flex-col gap-4 justify-center">
                    {currentEnemies.map(entity => (
                        <EntityStatusCard
                            key={entity.id}
                            entity={entity}
                            isCurrentTurn={currentTurn?.id === entity.id}
                            isTarget={isPlayerTurn && (selectedAction === 'attack' || selectedAction === 'skill')}
                            onClick={() => (isPlayerTurn && (selectedAction === 'attack' || selectedAction === 'skill')) && handlePlayerAction(entity.id)}
                        />
                    ))}
                </div>
            </div>

            {/* 底部操作栏 */}
            <Card className="bg-black/80 border-cyan-500/30 backdrop-blur-xl">
                <CardContent className="p-4 flex gap-4 items-center">
                    {isPlayerTurn ? (
                        <>
                            <div className="flex gap-2">
                                <Button
                                    variant={selectedAction === 'attack' ? 'default' : 'outline'}
                                    className={`h-12 px-6 text-lg border-red-500/50 hover:bg-red-500/20 ${selectedAction === 'attack' ? 'bg-red-600 hover:bg-red-700' : ''}`}
                                    onClick={() => { setSelectedAction('attack'); setSelectedSkill(null); triggerAudioEvent('ui_click'); }}
                                >
                                    <Sword className="mr-2 h-5 w-5" /> 攻击
                                </Button>

                                <div className="relative group">
                                    <Button
                                        variant={selectedAction === 'skill' ? 'default' : 'outline'}
                                        className={`h-12 px-6 text-lg border-cyan-500/50 hover:bg-cyan-500/20 ${selectedAction === 'skill' ? 'bg-cyan-600 hover:bg-cyan-700' : ''}`}
                                        onClick={() => { setSelectedAction(selectedAction === 'skill' ? null : 'skill'); triggerAudioEvent('ui_click'); }}
                                    >
                                        <Zap className="mr-2 h-5 w-5" /> 技能
                                    </Button>

                                    {/* 技能选择弹出框 */}
                                    {selectedAction === 'skill' && (
                                        <div className="absolute bottom-full left-0 mb-2 w-[400px] bg-gray-900 border border-cyan-500/50 rounded-lg p-2 shadow-xl z-50 grid grid-cols-2 gap-2">
                                            {playerEntity.abilities.map(ability => (
                                                <Button
                                                    key={ability.id}
                                                    variant="ghost"
                                                    className={`justify-start h-auto py-2 px-3 hover:bg-cyan-900/30 ${selectedSkill?.id === ability.id ? 'bg-cyan-900/50 border border-cyan-500/50' : ''} ${playerEntity.energy < ability.energyCost || ability.currentCooldown > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                    onClick={() => {
                                                        if (playerEntity.energy >= ability.energyCost && ability.currentCooldown <= 0) {
                                                            setSelectedSkill(ability);
                                                            triggerAudioEvent('ui_hover');
                                                        }
                                                    }}
                                                >
                                                    <div className="text-left">
                                                        <div className="font-bold flex items-center justify-between w-full">
                                                            <span>{ability.icon} {ability.name}</span>
                                                            <span className="text-xs text-yellow-400">{ability.energyCost} EP</span>
                                                        </div>
                                                        <div className="text-xs text-gray-400 mt-1">{ability.description}</div>
                                                        {ability.currentCooldown > 0 && <div className="text-xs text-red-400 mt-1">冷却中: {ability.currentCooldown} 回合</div>}
                                                    </div>
                                                </Button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <Button
                                    variant="outline"
                                    className="h-12 px-6 text-lg border-purple-500/50 hover:bg-purple-500/20"
                                    onClick={() => {
                                        if (escape(playerEntity.id)) {
                                            onCombatEnd(false, combatLog);
                                        }
                                    }}
                                >
                                    <Wind className="mr-2 h-5 w-5" /> 逃跑
                                </Button>

                                <Button
                                    variant="outline"
                                    className="h-12 px-6 text-lg border-yellow-500/50 hover:bg-yellow-500/20 text-yellow-400"
                                    onClick={() => {
                                        // 简单实现：增加行动条
                                        playerEntity.actionGauge += 30;
                                        triggerAudioEvent('ui_click');
                                        // 扣掉 10s 任务时间 (逻辑需由外部驱动，这里暂作提示)
                                    }}
                                >
                                    <Zap className="mr-2 h-5 w-5 fill-current" /> 超频 (耗时)
                                </Button>
                            </div>

                            <div className="flex-1 text-center text-cyan-400 font-mono animate-pulse">
                                {selectedAction === 'attack' ? '请选择攻击目标...' :
                                    selectedAction === 'skill' ? (selectedSkill ? `已选择 [${selectedSkill.name}], 请选择目标...` : '请选择技能...') :
                                        '等待指令...'}
                            </div>
                        </>
                    ) : (
                        <div className="w-full text-center text-gray-400 flex items-center justify-center gap-2">
                            <Activity className="animate-spin" />
                            对手正在思考...
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

// ==========================================
// 护送界面
// ==========================================

const EscortView = ({
    missionData,
    onCombatStart,
    onMissionComplete,
    onMissionFail,
    onBack,
    onLog
}: {
    missionData: EscortMission,
    onCombatStart: (player: CombatEntity, enemies: CombatEntity[]) => void,
    onMissionComplete: (rewards: any) => void,
    onMissionFail: (reason: string) => void,
    onBack: () => void,
    onLog: (log: any) => void
}) => {
    const {
        mission,
        initEscort,
        updateProgress,
        togglePause,
        calculateRewards
    } = useEscortSystem();

    const [speed, setSpeed] = useState(60); // km/h
    const [isPlaying, setIsPlaying] = useState(true);

    // 初始化任务
    useEffect(() => {
        initEscort(missionData);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // 游戏循环
    useEffect(() => {
        if (!isPlaying || !mission) return;

        const timer = setInterval(() => {
            const result = updateProgress(100, speed); // 100ms tick

            if (result.combat && result.checkpoint?.enemies) {
                setIsPlaying(false);
                triggerAudioEvent('combat_start');
                onCombatStart(
                    // 模拟玩家实体 (实际应用中应从全局状态获取)
                    deliveryData.combatPlayer as CombatEntity,
                    result.checkpoint.enemies
                );

            } else if (result.checkpoint) {
                // 通用路标日志
                onLog({
                    timestamp: Date.now(),
                    type: 'system',
                    message: `📍 到达节点: ${result.checkpoint.name} (${result.checkpoint.distance.toFixed(0)}km)`
                });
            } else if (result.completed) {
                setIsPlaying(false);
                const rewards = calculateRewards();
                triggerAudioEvent('mission_complete');
                onMissionComplete(rewards);
            } else if (result.failed) {
                setIsPlaying(false);
                triggerAudioEvent('mission_fail');
                onMissionFail('VIP 死亡或超时');
            }
        }, 100);

        return () => clearInterval(timer);
    }, [isPlaying, mission, speed, updateProgress, onCombatStart, onMissionComplete, onMissionFail, calculateRewards]);

    if (!mission) return <div className="h-full flex items-center justify-center font-mono text-cyan-500 animate-pulse">系统正在接入数据流...</div>;

    const currentCheckpoint = mission.route[mission.currentCheckpoint];
    const progressPercent = (mission.currentDistance / mission.totalDistance) * 100;

    return (
        <div className="h-full flex flex-col gap-6 p-4">
            {/* 顶部信息栏 */}
            <div className="flex justify-between items-center bg-black/40 p-4 rounded-xl border border-cyan-500/20 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={onBack}>
                        <ArrowRight className="rotate-180" />
                    </Button>
                    <div>
                        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                            VIP 护送行动
                        </h2>
                        <div className="flex gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1"><Target className="w-3 h-3" /> {mission.totalDistance} km</span>
                            <span className="flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> 威胁等级: {mission.threatLevel}</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="flex flex-col items-end">
                        <div className="text-xs text-gray-400">时间倒计时</div>
                        <div className="text-xl font-mono text-red-400">
                            {Math.max(0, mission.timeLimit - mission.elapsedTime).toFixed(1)}s
                        </div>
                    </div>
                    <Button
                        size="icon"
                        className={`rounded-full w-12 h-12 ${isPlaying ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-green-600 hover:bg-green-700'}`}
                        onClick={() => { setIsPlaying(!isPlaying); togglePause(); }}
                    >
                        {isPlaying ? <Pause /> : <Play />}
                    </Button>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-12 gap-6">
                {/* 左侧：护送状态 */}
                <Card className="col-span-8 bg-black/60 border-cyan-900/50 overflow-hidden relative">
                    <div className="absolute inset-0 bg-[url('/effects/map_grid.png')] opacity-30"></div>

                    <CardHeader>
                        <CardTitle>护送进度监控</CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10 space-y-8">

                        {/* 路线进度条 */}
                        <div className="relative pt-8 pb-4 px-4">
                            <Progress value={progressPercent} className="h-4 bg-gray-800" />

                            {/* 检查点标记 */}
                            {mission.route.map((cp, idx) => {
                                const cpPos = (cp.distance / mission.totalDistance) * 100;
                                const isPassed = mission.currentDistance >= cp.distance;
                                const isCurrent = idx === mission.currentCheckpoint;
                                const typeIcon = cp.type === 'combat' ? '⚔️' : cp.type === 'rest' ? '🏨' : '🚩';

                                return (
                                    <div
                                        key={cp.id}
                                        className="absolute top-0 transform -translate-x-1/2 flex flex-col items-center"
                                        style={{ left: `${cpPos}%` }}
                                    >
                                        <div className={`text-xl mb-1 transition-all ${isCurrent ? 'scale-150 animate-bounce' : ''}`}>
                                            {typeIcon}
                                        </div>
                                        <div className={`w-3 h-3 rounded-full border-2 ${isPassed ? 'bg-green-500 border-green-500' :
                                            isCurrent ? 'bg-yellow-500 border-yellow-500' : 'bg-black border-gray-600'
                                            }`} />
                                        <div className="text-xs text-gray-400 mt-1 whitespace-nowrap hidden md:block">
                                            {cp.name}
                                        </div>
                                    </div>
                                );
                            })}

                            {/* 车队图标 */}
                            <div
                                className="absolute top-6 transform -translate-x-1/2 transition-all duration-300"
                                style={{ left: `${progressPercent}%` }}
                            >
                                <div className="bg-yellow-500 text-black p-1.5 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.6)]">
                                    <Shield className="w-5 h-5 fill-current" />
                                </div>
                            </div>
                        </div>

                        {/* VIP 状态 */}
                        <div className="bg-yellow-950/30 border border-yellow-600/30 rounded-xl p-6 flex items-center gap-6">
                            <div className="w-20 h-20 rounded-full bg-yellow-900/50 border-2 border-yellow-500 flex items-center justify-center text-4xl shadow-lg">
                                👑
                            </div>
                            <div className="flex-1 space-y-2">
                                <div className="flex justify-between items-end">
                                    <h3 className="text-xl font-bold text-yellow-100">{mission.vip.name}</h3>
                                    <Badge variant="outline" className="border-yellow-500 text-yellow-400">VIP 贵宾</Badge>
                                </div>

                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>生命值状态</span>
                                        <span>{Math.floor(mission.vip.health)}/{mission.vip.maxHealth}</span>
                                    </div>
                                    <Progress value={(mission.vip.health / mission.vip.maxHealth) * 100} className="h-3 bg-red-950" />
                                </div>
                            </div>
                        </div>

                        {/* 环境/当前状态 */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-cyan-950/30 p-4 rounded-lg border border-cyan-800/30">
                                <div className="text-cyan-400 text-sm mb-1">当前位置</div>
                                <div className="text-xl font-bold">{currentCheckpoint.name}</div>
                                <div className="text-xs text-gray-500 mt-1">距离下一节点: {(currentCheckpoint.distance - mission.currentDistance).toFixed(1)} km</div>
                            </div>
                            <div className="bg-purple-950/30 p-4 rounded-lg border border-purple-800/30">
                                <div className="text-purple-400 text-sm mb-1">车队速度</div>
                                <div className="flex items-end gap-2">
                                    <span className="text-2xl font-bold">{speed}</span>
                                    <span className="text-sm text-gray-500 mb-1">km/h</span>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="120"
                                    value={speed}
                                    onChange={(e) => setSpeed(parseInt(e.target.value))}
                                    className="w-full mt-2 accent-purple-500"
                                />
                            </div>
                        </div>

                    </CardContent>
                </Card>

                {/* 右侧：日志与事件 */}
                <div className="col-span-4 flex flex-col gap-4">
                    <Card className="flex-1 bg-black/60 border-gray-800">
                        <CardHeader className="py-3 items-center border-b border-gray-800">
                            <CardTitle className="text-base text-gray-300">行动状态</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400 text-sm italic">环境传感器</span>
                                    <Badge variant="outline" className="text-cyan-500 border-cyan-900">活跃</Badge>
                                </div>
                                <div className="p-4 bg-cyan-950/20 border border-cyan-500/20 rounded-lg">
                                    <div className="text-[10px] text-cyan-700 uppercase mb-2">当前解析数据</div>
                                    <div className="text-sm font-mono text-gray-300">
                                        {mission.currentDistance < 10 ? ' 系统启动中... 路径校验完成' :
                                            mission.currentDistance < 30 ? ' 检测到前方多处电磁异常' :
                                                ' 警告: 高能生物反应集聚中'}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

// ==========================================
// 关卡选择界面
// ==========================================

const LevelSelectionView = ({ onSelect, onBack }: { onSelect: (mission: EscortMission) => void, onBack: () => void }) => {
    const levels = [
        {
            id: 'l1',
            name: '荒坂工业区：高价值芯片护送',
            description: '通过狭窄的工业走廊，预计会遭遇漩涡帮的拦截。',
            dist: 100,
            threat: 2,
            environment: '霓虹烟雾',
            obstacles: '漩涡帮巡逻队、自动炮台',
            vip: { name: '荒坂技术员', icon: '👨‍写' },
            difficulty: '简单'
        },
        {
            id: 'l2',
            name: '恶土边境：走私路线',
            description: '在广阔的沙漠中穿行，不仅要防范乱刀会，还要注意极端的酸雨天气。',
            dist: 250,
            threat: 4,
            environment: '极端酸雨',
            obstacles: '乱刀会伏击、地雷区、沙尘暴',
            vip: { name: '黑市商人', icon: '🕶️' },
            difficulty: '中等'
        },
        {
            id: 'l3',
            name: '公司广场：外交豁免',
            description: '护送高级官员穿过动荡的抗议区域。不仅有敌对势力的刺客，还有大批受阻的交通。',
            dist: 150,
            threat: 5,
            environment: '电子干扰',
            obstacles: '暴恐机动队干扰、公司刺客、抗议人群',
            vip: { name: '公司外交官', icon: '👔' },
            difficulty: '困难'
        }
    ];

    return (
        <div className="h-full flex flex-col p-8 bg-[url('/bg/cyber-grid.png')] bg-repeat opacity-90 overflow-y-auto">
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 uppercase tracking-tighter">
                        任务指派中心
                    </h1>
                    <p className="text-gray-400 mt-2">选择一个配送区域开始护送，请注意区域环境和潜在威胁</p>
                </div>
                <Button variant="outline" onClick={onBack} className="border-gray-700 text-cyan-400 hover:text-cyan-300">返回主界面</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {levels.map((level) => (
                    <Card key={level.id} className="bg-black/80 border-gray-800 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer" onClick={() => {
                        // 构造完整的任务数据
                        const mission: EscortMission = {
                            id: level.id,
                            vip: {
                                id: 'vip-' + level.id, name: level.vip.name, level: 10, type: 'vip', faction: '未知',
                                health: 300, maxHealth: 300, shield: 50, maxShield: 50, energy: 0, maxEnergy: 0,
                                attack: 0, defense: 5, speed: 10, actionGauge: 0, maxActionGauge: 100,
                                accuracy: 0, evasion: 0, criticalRate: 0, criticalDamage: 0,
                                abilities: [], buffs: [], debuffs: []
                            },
                            route: [
                                { id: 'start', name: '出发点', distance: 0, type: 'safe' },
                                {
                                    id: 'danger1', name: '拦截点', distance: level.dist * 0.4, type: 'combat', enemies: [
                                        { id: 'e1', name: '区域劫匪', level: 8 + level.threat, type: 'enemy', health: 100, maxHealth: 100, shield: 20, maxShield: 20, energy: 50, maxEnergy: 50, attack: 15 + level.threat * 2, defense: 2, speed: 12, actionGauge: 0, maxActionGauge: 100, accuracy: 80, evasion: 5, criticalRate: 10, criticalDamage: 120, abilities: [], buffs: [], debuffs: [] }
                                    ]
                                },
                                { id: 'end', name: '终点', distance: level.dist, type: 'safe' }
                            ],
                            currentCheckpoint: 0,
                            totalDistance: level.dist,
                            currentDistance: 0,
                            threatLevel: level.threat,
                            timeLimit: level.dist * 5,
                            elapsedTime: 0,
                            rewards: { credits: level.dist * 100, experience: level.dist * 20, reputation: level.dist * 5, bonusMultiplier: 1.0 },
                            specialConditions: [level.environment],
                            failureConditions: { vipDeath: false, timeOut: false, playerDeath: false }
                        };
                        onSelect(mission);
                    }}>
                        <CardHeader className="relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2">
                                <Badge className={level.difficulty === '困难' ? 'bg-red-600' : level.difficulty === '中等' ? 'bg-orange-600' : 'bg-green-600'}>
                                    {level.difficulty}
                                </Badge>
                            </div>
                            <div className="text-4xl mb-4">{level.vip.icon}</div>
                            <CardTitle className="text-white group-hover:text-cyan-400 transition-colors font-bold text-xl">{level.name}</CardTitle>
                            <CardDescription className="text-gray-400 line-clamp-2 mt-2">{level.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="bg-gray-900/50 p-2 rounded">
                                    <div className="text-gray-500 uppercase">距离</div>
                                    <div className="text-white font-mono">{level.dist} KM</div>
                                </div>
                                <div className="bg-gray-900/50 p-2 rounded">
                                    <div className="text-gray-500 uppercase">威胁</div>
                                    <div className="text-red-400 font-mono">等级 {level.threat}</div>
                                </div>
                                <div className="bg-gray-900/50 p-2 rounded">
                                    <div className="text-gray-500 uppercase">天气</div>
                                    <div className="text-cyan-400 font-mono">{level.environment}</div>
                                </div>
                                <div className="bg-gray-900/50 p-2 rounded">
                                    <div className="text-gray-500 uppercase">主要阻碍</div>
                                    <div className="text-yellow-400 truncate">{level.obstacles}</div>
                                </div>
                            </div>
                            <Button className="w-full mt-4 group-hover:bg-cyan-600 group-hover:text-white" variant="secondary">
                                接受合合约 <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

// ==========================================
// 主页面容器
// ==========================================

export const CombatEscortPage = ({ onBack, initialMission }: { onBack: () => void, initialMission?: EscortMission | any }) => {
    const { gameStats, updateStats } = useUser();
    const [mode, setMode] = useState<'selection' | 'escort' | 'combat' | 'result'>('selection');
    const [activeMission, setActiveMission] = useState<EscortMission | null>(null);
    const [combatContext, setCombatContext] = useState<{ player: CombatEntity, enemies: CombatEntity[] } | null>(null);
    const [missionResult, setMissionResult] = useState<any>(null);
    const [showHistory, setShowHistory] = useState(false);

    // 全局日志系统 (使用 Context)
    const { logs: globalLogs, isLogOpen, toggleLog, clearLogs, addLog } = useLogs();

    const addGlobalLog = useCallback((log: any) => {
        addLog(log);
    }, [addLog]);

    const addSystemMessage = useCallback((message: string, type: string = 'system') => {
        addLog({ type: type as any, message });
    }, [addLog]);

    useEffect(() => {
        if (initialMission) {
            // Check if it's a full mission object or needs construction
            if (initialMission.route && initialMission.vip) {
                setActiveMission(initialMission);
                setMode('escort');
            } else {
                // Construct temporary mission from basic data
                const constructedMission: EscortMission = {
                    id: initialMission.id || 'dynamic-mission-' + Date.now(),
                    vip: {
                        id: 'vip-dynamic', name: '高级VIP客户', level: 10, type: 'vip', faction: '未知',
                        health: 300, maxHealth: 300, shield: 50, maxShield: 50, energy: 0, maxEnergy: 0,
                        attack: 0, defense: 5, speed: 10, actionGauge: 0, maxActionGauge: 100,
                        accuracy: 0, evasion: 0, criticalRate: 0, criticalDamage: 0,
                        abilities: [], buffs: [], debuffs: []
                    },
                    route: [
                        { id: 'start', name: '出发点', distance: 0, type: 'safe' },
                        {
                            id: 'danger1', name: '伏击点', distance: (initialMission.distance || 100) * 0.4, type: 'combat', enemies: [
                                { id: 'e1', name: '赛博强盗', level: 15, type: 'enemy', health: 150, maxHealth: 150, shield: 0, maxShield: 0, energy: 50, maxEnergy: 50, attack: 20, defense: 5, speed: 13, actionGauge: 0, maxActionGauge: 100, accuracy: 85, evasion: 5, criticalRate: 10, criticalDamage: 120, abilities: [], buffs: [], debuffs: [] }
                            ]
                        },
                        { id: 'end', name: '终点', distance: initialMission.distance || 100, type: 'safe' }
                    ],
                    currentCheckpoint: 0,
                    totalDistance: initialMission.distance || 100,
                    currentDistance: 0,
                    threatLevel: initialMission.threatLevel || 3,
                    timeLimit: (initialMission.distance || 100) * 5,
                    elapsedTime: 0,
                    rewards: { credits: 500, experience: 100, reputation: 10, bonusMultiplier: 1.0 },
                    specialConditions: [initialMission.environment || '晴朗'],
                    failureConditions: { vipDeath: false, timeOut: false, playerDeath: false }
                };
                setActiveMission(constructedMission);
                setMode('escort');
            }
        }
    }, [initialMission]);

    const handleLevelSelect = (mission: EscortMission) => {
        setActiveMission(mission);
        clearLogs(); // 开启新任务清空旧日志
        addSystemMessage(`🚀 护送任务启动: ${mission.vip.name}`, 'buff');
        addSystemMessage(`📍 目的地: 终点 (${mission.totalDistance}km)`, 'system');
        setMode('escort');
    };

    const handleCombatStart = (player: CombatEntity, enemies: CombatEntity[]) => {
        addSystemMessage(`⚠️ 遭遇伏击! 战斗锁定已确认`, 'death');
        setCombatContext({ player, enemies });
        setMode('combat');
    };

    const handleCombatEnd = (victory: boolean, history: any[]) => {
        // 保存战斗日志到任务结果中
        const updatedResult = { ...missionResult, history };
        setMissionResult(updatedResult);

        if (victory) {
            addSystemMessage(`✅ 威胁已消除，任务继续`, 'heal');
            setMode('escort');
        } else {
            addSystemMessage(`❌ 任务失败: 防御阵线崩溃`, 'death');
            setMissionResult({ ...updatedResult, success: false, reason: '战斗失败，全员阵亡' });
            setMode('result');
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black text-white overflow-hidden flex flex-col">
            {/* 全局常驻顶部栏 */}
            <div className="h-16 border-b border-cyan-900/30 bg-black/60 backdrop-blur-md flex items-center justify-between px-6 z-50">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="sm" onClick={onBack} className="border-gray-800 text-gray-400 hover:text-white">
                        <ArrowRight className="rotate-180 w-4 h-4 mr-2" /> 返回
                    </Button>
                    <div className="flex items-center gap-3 px-4 py-1.5 bg-cyan-950/20 border border-cyan-500/20 rounded-md">
                        <span className="text-[10px] text-cyan-700 font-mono tracking-widest uppercase">量子时间:</span>
                        <span className="text-sm font-mono text-cyan-400">06:05:04</span>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs text-gray-400 uppercase tracking-tighter font-mono">连接状态: 稳定</span>
                    </div>

                    {/* 常驻日志入口 (数据终端) */}
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleLog()}
                        className={`border-cyan-500/30 font-mono text-xs uppercase transition-all ${isLogOpen ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]' : 'text-cyan-700 hover:text-cyan-400'}`}
                    >
                        <Activity className={`w-4 h-4 mr-2 ${isLogOpen ? 'animate-pulse' : ''}`} />
                        战斗日志
                    </Button>

                    <div className="h-8 w-[1px] bg-gray-800"></div>

                    <div className="flex gap-4">
                        <div className="text-right leading-none">
                            <div className="text-[10px] text-gray-500 uppercase">连胜记录</div>
                            <div className="text-xl font-black text-yellow-400 font-mono">15</div>
                        </div>
                        <div className="text-right leading-none">
                            <div className="text-[10px] text-gray-500 uppercase">今日收入</div>
                            <div className="text-xl font-black text-green-400 font-mono">0</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 内容区域 */}
            <div className="flex-1 relative overflow-hidden">
                {mode === 'selection' && (
                    <LevelSelectionView
                        onSelect={handleLevelSelect}
                        onBack={onBack}
                    />
                )}

                {mode === 'escort' && activeMission && (
                    <EscortView
                        missionData={activeMission}
                        onCombatStart={handleCombatStart}
                        onMissionComplete={(rewards) => {
                            addSystemMessage('🏆 任务圆满完成!', 'buff');

                            // 更新全局玩家数据
                            updateStats({
                                credits: gameStats.credits + rewards.credits,
                                exp: gameStats.exp + rewards.experience,
                                reputation: {
                                    ...gameStats.reputation,
                                    quantum_chefs: (gameStats.reputation.quantum_chefs || 0) + rewards.reputation
                                },
                                completedMissions: [...gameStats.completedMissions, activeMission.id]
                            });

                            setMissionResult({ success: true, rewards });
                            setMode('result');
                        }}
                        onMissionFail={(reason) => {
                            addSystemMessage(`💀 任务中止: ${reason}`, 'death');
                            setMissionResult({ success: false, reason });
                            setMode('result');
                        }}
                        onBack={() => setMode('selection')}
                        onLog={addGlobalLog}
                    />
                )}

                {mode === 'combat' && combatContext && (
                    <CombatView
                        playerEntity={combatContext.player}
                        enemies={combatContext.enemies}
                        onCombatEnd={handleCombatEnd}
                        onLog={addGlobalLog}
                    />
                )}

                {/* 常驻日志面板 - 在选择界面外显示 */}
                {mode !== 'selection' && mode !== 'result' && (
                    <PermanentLogPanel
                        logs={globalLogs}
                        isOpen={isLogOpen}
                        onToggle={() => toggleLog()}
                    />
                )}

                {mode === 'result' && (
                    <div className="flex items-center justify-center h-full bg-black/90 backdrop-blur-xl">
                        <Card className={`w-[500px] border-2 ${missionResult.success ? 'border-yellow-500 bg-yellow-950/30' : 'border-red-500 bg-red-950/30'}`}>
                            <CardHeader>
                                <div className="text-6xl text-center mb-4">{missionResult.success ? '🏆' : '💀'}</div>
                                <CardTitle className={`text-4xl text-center font-black ${missionResult.success ? 'text-yellow-400' : 'text-red-500'}`}>
                                    {missionResult.success ? '任务完成' : '任务失败'}
                                </CardTitle>
                                <CardDescription className="text-center text-xl text-gray-300 mt-2">
                                    {missionResult.success ? 'VIP 安全送达' : missionResult.reason}
                                </CardDescription>
                            </CardHeader>

                            {missionResult.success && (
                                <CardContent className="space-y-4">
                                    <div className="bg-black/40 p-4 rounded-lg space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">获得赏金</span>
                                            <span className="text-yellow-400 font-bold font-mono text-xl">{missionResult.rewards.credits} ₵</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">获得经验</span>
                                            <span className="text-purple-400 font-bold font-mono">{missionResult.rewards.experience} XP</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">声望变动</span>
                                            <span className="text-green-400 font-bold font-mono">+{missionResult.rewards.reputation}</span>
                                        </div>
                                    </div>

                                    {missionResult.rewards.bonuses && missionResult.rewards.bonuses.length > 0 && (
                                        <div className="space-y-1">
                                            <div className="text-sm text-gray-500">额外奖励条件:</div>
                                            {missionResult.rewards.bonuses.map((bonus: string, i: number) => (
                                                <Badge key={i} variant="secondary" className="mr-2 mb-1">{bonus}</Badge>
                                            ))}
                                        </div>
                                    )}

                                    {missionResult.history && (
                                        <div className="space-y-2">
                                            <Button
                                                variant="outline"
                                                className="w-full border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20"
                                                onClick={() => setShowHistory(true)}
                                            >
                                                <Play className="w-4 h-4 mr-2" /> 回看战斗日志 ({missionResult.history.length} 条)
                                            </Button>
                                        </div>
                                    )}

                                    <Button className="w-full h-12 text-lg bg-yellow-600 hover:bg-yellow-500 text-black font-bold mt-4" onClick={onBack}>
                                        返回基地
                                    </Button>
                                </CardContent>
                            )}

                            {!missionResult.success && (
                                <CardContent className="space-y-4">
                                    {missionResult.history && (
                                        <Button
                                            variant="outline"
                                            className="w-full border-red-500/50 text-red-400 hover:bg-red-500/20"
                                            onClick={() => setShowHistory(true)}
                                        >
                                            <Play className="w-4 h-4 mr-2" /> 回看战斗日志
                                        </Button>
                                    )}
                                    <Button className="w-full h-12 text-lg bg-red-600 hover:bg-red-500 text-white font-bold" onClick={onBack}>
                                        确认
                                    </Button>
                                </CardContent>
                            )}
                        </Card>

                        {/* 战斗日志回播弹窗 */}
                        {showHistory && missionResult.history && (
                            <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-8 backdrop-blur-md">
                                <Card className="w-full max-w-2xl h-full max-h-[80vh] bg-black border-cyan-500/50 flex flex-col">
                                    <CardHeader className="flex flex-row items-center justify-between border-b border-cyan-500/20 py-4">
                                        <div>
                                            <CardTitle className="text-cyan-400">战斗数据回顾</CardTitle>
                                            <CardDescription className="text-gray-500 font-mono">ENCRYPTED COMBAT DATA STREAM v2.4</CardDescription>
                                        </div>
                                        <Button variant="ghost" size="icon" onClick={() => setShowHistory(false)} className="text-gray-400 hover:text-white">
                                            <XCircle className="w-6 h-6" />
                                        </Button>
                                    </CardHeader>
                                    <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
                                        <CombatReplay history={missionResult.history} />
                                    </CardContent>
                                    <div className="p-4 border-t border-cyan-500/20 flex justify-center">
                                        <Button onClick={() => setShowHistory(false)} variant="secondary" className="px-8">
                                            关闭报告
                                        </Button>
                                    </div>
                                </Card>
                            </div>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
};

export default CombatEscortPage;
