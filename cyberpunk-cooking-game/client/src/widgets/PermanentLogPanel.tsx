import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { ArrowRight } from 'lucide-react';

export interface LogEntry {
    id: string;
    timestamp: number;
    type: 'attack' | 'ability' | 'buff' | 'debuff' | 'heal' | 'death' | 'system';
    message: string;
}

interface PermanentLogPanelProps {
    logs: LogEntry[];
    isOpen: boolean;
    onToggle: () => void;
}

export const PermanentLogPanel = ({ logs, isOpen, onToggle }: PermanentLogPanelProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs, isOpen]);

    return (
        <div className={`fixed right-4 top-24 bottom-24 z-40 transition-all duration-500 flex items-start ${isOpen ? 'w-80' : 'w-0 overflow-hidden'}`}>
            {/* 切换手柄 */}
            <div
                className="absolute left-[-32px] top-1/2 -translate-y-1/2 w-8 h-32 bg-cyan-950/60 border border-cyan-500/30 border-r-0 rounded-l-xl flex flex-col items-center justify-center cursor-pointer hover:bg-cyan-900/80 transition-colors group"
                onClick={onToggle}
            >
                <div className={`text-[10px] font-bold text-cyan-500 uppercase vertical-text tracking-widest ${isOpen ? 'opacity-50' : 'animate-pulse'}`}>
                    {isOpen ? '收起' : '战斗日志'}
                </div>
                <ArrowRight className={`w-4 h-4 text-cyan-400 transition-transform mt-2 ${isOpen ? '' : 'rotate-180'}`} />
            </div>

            {/* 面板内容 */}
            <Card className="w-full h-full bg-black/80 border-cyan-500/30 backdrop-blur-xl flex flex-col shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                <CardHeader className="py-3 items-center border-b border-cyan-500/20 bg-cyan-950/20">
                    <div className="flex items-center gap-2 w-full justify-between">
                        <CardTitle className="text-xs uppercase tracking-widest text-cyan-400 font-mono">战斗日志</CardTitle>
                        <Badge variant="outline" className="text-[9px] border-cyan-500/50 text-cyan-500 py-0 h-4">实时数据流</Badge>
                    </div>
                </CardHeader>
                <CardContent
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs scrollbar-thin scrollbar-thumb-cyan-900/50"
                >
                    {logs.length === 0 ? (
                        <div className="text-gray-600 italic text-center py-8">等待数据流输入...</div>
                    ) : (
                        logs.map((log, i) => (
                            <div key={log.id || i} className="group border-l border-cyan-900/50 pl-2 py-1 hover:border-cyan-500 transition-colors">
                                <span className="text-cyan-900 text-[10px] block mb-0.5">[{new Date(log.timestamp).toLocaleTimeString([], { hour12: false })}]</span>
                                <span className={`${log.type === 'death' ? 'text-red-500 font-bold' :
                                    log.type === 'buff' ? 'text-green-400' :
                                        log.type === 'debuff' ? 'text-orange-400' :
                                            log.type === 'heal' ? 'text-blue-400' :
                                                log.type === 'attack' || log.type === 'ability' ? 'text-gray-300' : 'text-gray-500'
                                    }`}>
                                    {log.message}
                                </span>
                            </div>
                        ))
                    )}
                </CardContent>
                <div className="p-2 border-t border-cyan-500/10 bg-black/40 text-[9px] text-cyan-900 font-mono flex justify-between">
                    <span>SECTOR_04 // 状态正常</span>
                    <span>{logs.length} 条记录</span>
                </div>
            </Card>
        </div>
    );
};
