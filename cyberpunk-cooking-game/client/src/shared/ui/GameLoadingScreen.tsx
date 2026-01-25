import React from 'react';

export const GameLoadingScreen = () => {
    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center z-[9999]" style={{
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)'
        }}>
            <div className="mb-4 text-center">
                <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00ffff] to-[#ff00ff] mb-2" style={{
                    textShadow: '0 0 20px rgba(0, 255, 255, 0.5)'
                }}>
                    🍜 量子配送
                </div>
                <div className="text-[#ff00ff] text-xl mb-2">觉醒纪元</div>
            </div>

            <div className="w-[300px] h-1 bg-white/10 rounded overflow-hidden mt-4">
                <div className="h-full bg-gradient-to-r from-[#00ffff] to-[#ff00ff] w-3/4 animate-[loading_2s_ease-in-out_infinite]" />
            </div>

            <div className="mt-4 text-[#00ffff] text-sm opacity-80">正在同步量子网络...</div>

            <style>{`
         @keyframes loading {
           0% { width: 0%; }
           50% { width: 70%; }
           100% { width: 100%; }
         }
       `}</style>
        </div>
    );
};
