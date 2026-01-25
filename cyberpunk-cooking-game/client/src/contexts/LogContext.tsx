import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export interface LogEntry {
    id: string;
    timestamp: number;
    type: 'attack' | 'ability' | 'buff' | 'debuff' | 'heal' | 'death' | 'system';
    message: string;
}

interface LogContextType {
    logs: LogEntry[];
    isLogOpen: boolean;
    addLog: (entry: Omit<LogEntry, 'id' | 'timestamp'> & { id?: string; timestamp?: number }) => void;
    toggleLog: () => void;
    setLogOpen: (open: boolean) => void;
    clearLogs: () => void;
}

const LogContext = createContext<LogContextType | undefined>(undefined);

export const LogProvider = ({ children }: { children: ReactNode }) => {
    // 初始化日志数据：从 localStorage 读取，处理归档逻辑
    const [logs, setLogs] = useState<LogEntry[]>(() => {
        try {
            const savedLogs = localStorage.getItem('active_logs');
            const lastLogDate = localStorage.getItem('last_log_date');
            const today = new Date().toDateString(); // 使用本地日期字符串进行比较 (YYYY-MM-DD format works well too but toDateString catches day changes)

            if (savedLogs) {
                const parsedLogs = JSON.parse(savedLogs);

                // 检查是否跨天 (如果上次记录日期存在且不是今天)
                if (lastLogDate && lastLogDate !== today) {
                    console.log('Detected new day. Archiving old logs...', { last: lastLogDate, now: today });
                    // 归档旧日志
                    if (parsedLogs.length > 0) {
                        try {
                            const archiveKey = `archived_logs_${lastLogDate}`; // 简单归档键名
                            localStorage.setItem(archiveKey, JSON.stringify(parsedLogs));
                            console.log(`Logs archived to ${archiveKey}`);
                        } catch (e) {
                            console.error('Failed to archive logs:', e);
                        }
                    }
                    // 更新最后记录日期为今天
                    localStorage.setItem('last_log_date', today);
                    // 返回空数组（清空当前活动日志）
                    return [];
                }

                // 没跨天，或者是初次设置 active_logs 的日期，返回保存的日志
                if (!lastLogDate) {
                    localStorage.setItem('last_log_date', today);
                }
                return parsedLogs;
            }

            // 无存档，初始化日期
            localStorage.setItem('last_log_date', today);
            return [];
        } catch (e) {
            console.error('Failed to load logs from storage:', e);
            return [];
        }
    });

    // 监听日志变化并持久化
    React.useEffect(() => {
        try {
            localStorage.setItem('active_logs', JSON.stringify(logs));
        } catch (e) {
            console.error('Failed to save active logs:', e);
        }
    }, [logs]);

    const [isLogOpen, setIsLogOpen] = useState(false);

    const addLog = useCallback((entry: Omit<LogEntry, 'id' | 'timestamp'> & { id?: string; timestamp?: number }) => {
        setLogs(prev => {
            // 简单的去重逻辑 (针对 500ms 内的完全相同消息)
            const now = Date.now();
            if (prev.length > 0) {
                const last = prev[prev.length - 1];
                if (last.message === entry.message && Math.abs(last.timestamp - (entry.timestamp || now)) < 500) {
                    return prev;
                }
            }

            const newEntry: LogEntry = {
                ...entry,
                id: entry.id || `log-${now}-${Math.random()}`,
                timestamp: entry.timestamp || now,
            };

            const updated = [...prev, newEntry];
            return updated.slice(-200); // 增加限制到 200 条，既然有归档了
        });
    }, []);

    const toggleLog = useCallback(() => setIsLogOpen(prev => !prev), []);
    const setLogOpen = useCallback((open: boolean) => setIsLogOpen(open), []);
    const clearLogs = useCallback(() => setLogs([]), []);

    return (
        <LogContext.Provider value={{ logs, isLogOpen, addLog, toggleLog, setLogOpen, clearLogs }}>
            {children}
        </LogContext.Provider>
    );
};

export const useLogs = () => {
    const context = useContext(LogContext);
    if (!context) {
        throw new Error('useLogs must be used within a LogProvider');
    }
    return context;
};
