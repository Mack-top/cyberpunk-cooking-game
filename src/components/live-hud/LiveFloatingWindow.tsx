
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Users, Activity } from "lucide-react";

interface LiveFloatingWindowProps {
    viewerCount?: number;
    likeCount?: number;
    streamerName?: string;
    className?: string;
}

export function LiveFloatingWindow({
    viewerCount = 1240,
    likeCount = 856,
    streamerName = "CyberGamer_01",
    className
}: LiveFloatingWindowProps) {
    return (
        <Card className={`w-72 bg-black/40 backdrop-blur-md border-cyan-500/30 text-cyan-50 shadow-lg pointer-events-auto ${className}`}>
            {/* Header: Streamer Info & Live Badge */}
            <CardHeader className="p-3 flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8 border border-cyan-400">
                        <AvatarImage src="/placeholder-avatar.jpg" />
                        <AvatarFallback className="text-black bg-cyan-400 font-bold">CG</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-sm font-bold text-cyan-300">{streamerName}</CardTitle>
                        <div className="flex items-center text-xs text-green-400 animate-pulse">
                            <Activity className="w-3 h-3 mr-1" />
                            LIVE
                        </div>
                    </div>
                </div>
                <div className="bg-red-500/80 px-2 py-0.5 rounded text-[10px] font-bold text-white tracking-wider">
                    ON AIR
                </div>
            </CardHeader>

            {/* Stats Row */}
            <CardContent className="p-3 pt-0">
                <div className="flex justify-between items-center bg-black/20 p-2 rounded-lg mb-3 border border-white/5">
                    <div className="flex items-center gap-1.5 text-cyan-100">
                        <Users className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm font-mono">{viewerCount.toLocaleString()}</span>
                    </div>
                    <div className="h-4 w-px bg-white/10" />
                    <div className="flex items-center gap-1.5 text-pink-100">
                        <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                        <span className="text-sm font-mono">{likeCount.toLocaleString()}</span>
                    </div>
                </div>

                {/* Mini Chat Preview */}
                <div className="space-y-2 max-h-32 overflow-hidden gradient-mask-b">
                    <div className="text-xs">
                        <span className="text-cyan-400 font-bold mr-1">NeonRider:</span>
                        <span className="text-gray-300">Awesome move! 🔥</span>
                    </div>
                    <div className="text-xs">
                        <span className="text-purple-400 font-bold mr-1">Glitch_X:</span>
                        <span className="text-gray-300">Is that the new T-800 cyberware?</span>
                    </div>
                    <div className="text-xs">
                        <span className="text-yellow-400 font-bold mr-1">V_Fan:</span>
                        <span className="text-gray-300">Reward sent! 💎</span>
                    </div>
                </div>

                {/* Input Placeholder */}
                <div className="mt-3 relative">
                    <input
                        type="text"
                        placeholder="Send a message..."
                        className="w-full bg-black/30 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                    />
                    <MessageCircle className="w-3 h-3 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
            </CardContent>
        </Card>
    );
}
