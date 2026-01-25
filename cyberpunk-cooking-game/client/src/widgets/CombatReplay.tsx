export const CombatReplay = ({ history }: { history: any[] }) => {
    return (
        <div className="space-y-2">
            {history.map((log, index) => (
                <div
                    key={log.id}
                    className="flex gap-2 p-2 bg-gray-900/30 rounded border border-cyan-500/5 animate-in fade-in slide-in-from-left duration-200"
                    style={{ animationDelay: `${index * 20}ms` }}
                >
                    <div className="font-mono text-cyan-800 text-[10px] mt-0.5">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' })}
                    </div>
                    <div className="flex-1">
                        <div className={`text-xs ${log.type === 'death' ? 'text-red-500 font-bold' :
                            log.type === 'buff' ? 'text-green-400' :
                                log.type === 'debuff' ? 'text-orange-400' :
                                    log.type === 'heal' ? 'text-blue-400' :
                                        log.type === 'attack' || log.type === 'ability' ? 'text-gray-200' : 'text-gray-400'
                            }`}>
                            {log.message}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
