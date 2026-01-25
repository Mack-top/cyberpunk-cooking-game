
import React from 'react';
import { LiveFloatingWindow } from '@/components/live-hud/LiveFloatingWindow';
import { InteractiveTaskBar } from '@/components/live-hud/InteractiveTaskBar';

export default function HUDPreview() {
    const [taskSteps, setTaskSteps] = React.useState(3);

    return (
        <div className="min-h-screen bg-gray-100 p-8 flex flex-col gap-10 font-sans">
            <header className="mb-4 border-b border-gray-300 pb-4">
                <h1 className="text-3xl font-bold text-gray-800">HUD Component Disassembly</h1>
                <p className="text-gray-500 mt-2">Design verification on neutral background (Glassmorphism + Neon effects check).</p>
            </header>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-700">1. Floating Window (悬浮窗)</h2>
                <div className="p-10 bg-white border border-gray-200 rounded-xl shadow-sm flex items-start gap-8 bg-checkerboard">
                    {/* Component Instance 1 */}
                    <LiveFloatingWindow />

                    {/* Component Instance 2 - Variant */}
                    <LiveFloatingWindow
                        streamerName="Pro_Gamer_X"
                        viewerCount={58900}
                        likeCount={12000}
                        className="border-purple-500/30"
                    />
                </div>
                <p className="text-sm text-gray-500 italic">Background checkerboard pattern simulates transparency/blur effectiveness.</p>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-700">2. Interactive Task Bar (互动任务条)</h2>
                <div className="p-10 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col gap-6">
                    {/* State: In Progress */}
                    <InteractiveTaskBar
                        taskName="Hack the Mainframe"
                        totalSteps={5}
                        currentSteps={taskSteps}
                        rewardText="500 EXP"
                    />

                    {/* State: Completed */}
                    <InteractiveTaskBar
                        taskName="Defeat Cyber-Demon"
                        totalSteps={1}
                        currentSteps={1}
                        rewardText="Legendary Loot Box"
                    />

                    <div className="mt-4 p-4 bg-gray-50 rounded border text-sm text-gray-600 max-w-sm">
                        <p className="font-bold mb-2">Interactive Test:</p>
                        <button
                            onClick={() => setTaskSteps(prev => (prev + 1) % 6)}
                            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded"
                        >
                            Increment Step ({taskSteps}/5)
                        </button>
                    </div>
                </div>
            </section>

            {/* Global CSS for checkoutboard visual aid if needed */}
            <style>{`
            .bg-checkerboard {
                background-image: linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f0f0f0 75%), linear-gradient(-45deg, transparent 75%, #f0f0f0 75%);
                background-size: 20px 20px;
                background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
            }
        `}</style>
        </div>
    );
}
