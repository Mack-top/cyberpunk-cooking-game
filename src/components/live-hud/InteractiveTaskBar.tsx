
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight, Gift } from "lucide-react";

interface InteractiveTaskBarProps {
    taskName: string;
    totalSteps: number;
    currentSteps: number;
    rewardText?: string;
    onComplete?: () => void;
    className?: string; // Add className prop
}

export function InteractiveTaskBar({
    taskName,
    totalSteps,
    currentSteps,
    rewardText = "100 Credits",
    onComplete,
    className
}: InteractiveTaskBarProps) {
    const [progress, setProgress] = useState(0);
    const percentage = Math.min((currentSteps / totalSteps) * 100, 100);
    const isCompleted = currentSteps >= totalSteps;

    useEffect(() => {
        // Animate progress bar on mount/update
        const timer = setTimeout(() => setProgress(percentage), 100);
        return () => clearTimeout(timer);
    }, [percentage]);

    return (
        <div className={`relative group w-80 ${className}`}>
            {/* Neon Glow Background */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-500 ${isCompleted ? 'from-green-400 to-emerald-500 opacity-60' : ''}`}></div>

            <div className="relative bg-gray-900 border border-white/10 rounded-lg p-3 flex flex-col gap-2 shadow-xl">
                {/* Task Header */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isCompleted ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]' : 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]'}`} />
                        <span className={`text-sm font-bold tracking-wide ${isCompleted ? 'text-green-300' : 'text-cyan-100'}`}>
                            {isCompleted ? "TASK COMPLETE" : "CURRENT MISSION"}
                        </span>
                    </div>
                    <span className="text-xs font-mono text-gray-400">
                        {currentSteps}/{totalSteps}
                    </span>
                </div>

                {/* Task Title */}
                <h3 className="text-sm font-medium text-white truncate pr-2">
                    {taskName}
                </h3>

                {/* Progress Bar Container */}
                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden relative">
                    {/* Animated Striped Pattern Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.1)_75%,transparent)] bg-[length:10px_10px] animate-progress-stripes opacity-30 z-10 pointer-events-none"></div>

                    {/* Fill */}
                    <div
                        className={`h-full transition-all duration-1000 ease-out flex items-center justify-end
                    ${isCompleted ? 'bg-gradient-to-r from-green-500 to-emerald-400' : 'bg-gradient-to-r from-cyan-600 to-blue-500'}
                `}
                        style={{ width: `${progress}%` }}
                    >
                        {/* Glow Tip */}
                        <div className="h-full w-1 bg-white/50 shadow-[0_0_10px_white]"></div>
                    </div>
                </div>

                {/* Reward / Action Area */}
                <div className="flex justify-between items-center mt-1">
                    <div className="flex items-center gap-1.5 text-xs text-yellow-300/90">
                        <Gift className="w-3.5 h-3.5" />
                        <span>{rewardText}</span>
                    </div>

                    {isCompleted ? (
                        <Button
                            size="sm"
                            className="h-7 bg-green-600 hover:bg-green-500 text-white border-0 text-xs px-3 shadow-[0_0_15px_rgba(22,163,74,0.4)] animate-pulse"
                            onClick={onComplete}
                        >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            Claim
                        </Button>
                    ) : (
                        <div className="flex items-center text-[10px] text-gray-500 uppercase tracking-widest">
                            In Progress
                            <ChevronRight className="w-3 h-3 ml-1" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
