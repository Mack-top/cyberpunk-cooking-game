import { useState, useEffect } from 'react';
import { Progress } from '@/shared/ui/progress';

interface SystemBootLoaderProps {
    onComplete: () => void;
}

export const SystemBootLoader: React.FC<SystemBootLoaderProps> = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("正在初始化内核 (INITIALIZING KERNEL)...");
    const [logs, setLogs] = useState<string[]>([]);

    const bootSequence = [
        { progress: 10, text: "加载圣杯内核 (HolyGrail Kernel v4.2)..." },
        { progress: 25, text: "验证神经链接签名..." },
        { progress: 40, text: "同步夜城地理数据..." },
        { progress: 55, text: "加密协议握手成功" },
        { progress: 70, text: "加载全息材质包..." },
        { progress: 85, text: "正在唤醒潜意识模块..." },
        { progress: 95, text: "欢迎回来，觉醒者。" },
        { progress: 100, text: "系统就绪" }
    ];

    useEffect(() => {
        let currentStep = 0;

        const interval = setInterval(() => {
            if (currentStep >= bootSequence.length) {
                clearInterval(interval);
                setTimeout(onComplete, 800);
                return;
            }

            const step = bootSequence[currentStep];
            setProgress(step.progress);
            setStatusText(step.text);
            setLogs(prev => [...prev.slice(-4), `> ${step.text}`]);

            currentStep++;
        }, 400); // 调整加载速度

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center font-mono text-cyan-500 p-8">
            <div className="w-full max-w-md space-y-6">

                {/* 顶部 Logo 或 表头 */}
                <div className="text-center mb-8 animate-pulse">
                    <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 tracking-tighter">
                        神经链接 (NEURAL LINK)
                    </h1>
                    <p className="text-xs text-cyan-800 tracking-[0.5em] mt-2">系统启动序列 (SYSTEM BOOT SEQUENCE)</p>
                </div>

                {/* 进度条区域 */}
                <div className="relative">
                    <div className="flex justify-between text-xs mb-2 text-cyan-400">
                        <span>{statusText}</span>
                        <span>{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2 bg-gray-900 border border-cyan-900/50" />
                    {/* 装饰性光晕 */}
                    <div
                        className="absolute top-0 bottom-0 w-2 bg-cyan-400/50 blur-md transition-all duration-300"
                        style={{ left: `${progress}%` }}
                    />
                </div>

                {/* 滚动日志终端 */}
                <div className="mt-8 bg-black/80 border border-cyan-900/30 p-4 rounded h-32 overflow-hidden font-mono text-xs text-gray-500 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                    {logs.map((log, i) => (
                        <div key={i} className="mb-1 last:text-cyan-400 last:animate-pulse">
                            {log}
                        </div>
                    ))}
                    <div className="animate-pulse">_</div>
                </div>

                {/* 底部装饰 */}
                <div className="text-center mt-12 opacity-30">
                    <p className="text-[10px] text-gray-600 uppercase">
                        已通过量子代理建立安全连接 (Secure Connection Established via Quantum Proxy)
                    </p>
                </div>
            </div>
        </div>
    );
};
