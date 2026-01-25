import React from 'react';
import { Card, CardContent } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Hash, Send, Smile, Info, Terminal, User, Bot, Skull } from 'lucide-react';

interface ChatMessage {
    channelId: string;
    senderId: string;
    senderType: 'SYSTEM' | 'PLAYER' | 'NPC' | 'MONSTER';
    senderName: string;
    message: string;
    timestamp: string;
}

interface ChatChannel {
    id: string;
    name: string;
    icon: string;
}

interface IntercomChannelProps {
    channels: ChatChannel[];
    messages: ChatMessage[];
    selectedChannel: string;
    onChannelSelect: (channelId: string) => void;
    onSendMessage: (message: string) => void;
    messageInput: string;
    setMessageInput: (input: string) => void;
}

export const IntercomChannel: React.FC<IntercomChannelProps> = ({
    channels,
    messages,
    selectedChannel,
    onChannelSelect,
    onSendMessage,
    messageInput,
    setMessageInput
}) => {
    const currentChannel = channels.find(c => c.id === selectedChannel);

    const getSenderIcon = (type: string) => {
        switch (type) {
            case 'SYSTEM': return <Terminal className="w-3 h-3 text-purple-400" />;
            case 'NPC': return <Bot className="w-3 h-3 text-green-400" />;
            case 'MONSTER': return <Skull className="w-3 h-3 text-red-400" />;
            default: return <User className="w-3 h-3 text-blue-400" />;
        }
    };

    const getSenderColor = (type: string) => {
        switch (type) {
            case 'SYSTEM': return 'text-purple-400';
            case 'NPC': return 'text-green-400';
            case 'MONSTER': return 'text-red-400';
            default: return 'text-blue-400';
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[600px]">
            {/* 频道列表 */}
            <div className="bg-black/40 backdrop-blur-md border border-cyan-500/20 rounded-lg p-4 flex flex-col">
                <div className="flex items-center gap-2 mb-6 border-b border-cyan-500/10 pb-4">
                    <Hash className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-white">通讯协议频道</h3>
                </div>
                <div className="space-y-2 flex-grow">
                    {channels.map((channel) => (
                        <Button
                            key={channel.id}
                            variant={selectedChannel === channel.id ? "default" : "outline"}
                            className={`w-full justify-start font-mono text-xs transition-all duration-300 ${selectedChannel === channel.id
                                    ? 'bg-cyan-900/40 border-cyan-400 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                                    : 'border-white/5 text-gray-500 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/5'
                                }`}
                            onClick={() => onChannelSelect(channel.id)}
                        >
                            <span className="mr-3 filter grayscale group-hover:grayscale-0">{channel.icon}</span>
                            {channel.name}
                        </Button>
                    ))}
                </div>
                <div className="mt-6 pt-4 border-t border-cyan-500/10">
                    <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        已接入全球量子纠缠网络
                    </div>
                </div>
            </div>

            {/* 聊天内容 */}
            <div className="md:col-span-3 bg-black/40 backdrop-blur-md border border-cyan-500/20 rounded-lg flex flex-col overflow-hidden relative">
                {/* 背景装饰 */}
                <div className="absolute top-0 right-0 w-full h-full bg-[url('/bg/scanline-pattern.png')] opacity-10 pointer-events-none" />

                <div className="p-4 border-b border-cyan-500/10 flex items-center justify-between relative z-10 bg-black/20">
                    <div className="flex items-center gap-3">
                        <span className="text-xl">{currentChannel?.icon}</span>
                        <div className="flex flex-col">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider">{currentChannel?.name}频道</h3>
                            <span className="text-[10px] text-cyan-500 font-mono">STATUS: ENCRYPTED_CONNECTION_ESTABLISHED</span>
                        </div>
                    </div>
                    <Info className="w-4 h-4 text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors" />
                </div>

                <ScrollArea className="flex-grow p-4 relative z-10">
                    <div className="space-y-6">
                        {messages
                            .filter(msg => msg.channelId === selectedChannel)
                            .map((msg, index) => (
                                <div key={index} className="flex gap-4 group">
                                    <div className="flex flex-col items-center gap-1">
                                        <Avatar className="h-9 w-9 border border-white/10 rounded-sm">
                                            <AvatarFallback className={`bg-black font-bold border-2 ${msg.senderType === 'SYSTEM' ? 'border-purple-500 text-purple-400' :
                                                    msg.senderType === 'NPC' ? 'border-green-500 text-green-400' :
                                                        msg.senderType === 'MONSTER' ? 'border-red-500 text-red-400' : 'border-blue-500 text-blue-400'
                                                }`}>
                                                {msg.senderName.substring(0, 2)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex items-baseline gap-2 mb-1">
                                            <span className={`text-xs font-black uppercase flex items-center gap-1.5 ${getSenderColor(msg.senderType)}`}>
                                                {getSenderIcon(msg.senderType)}
                                                {msg.senderName}
                                            </span>
                                            <span className="text-[10px] text-gray-600 font-mono">
                                                [{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}]
                                            </span>
                                        </div>
                                        <div className="bg-white/5 p-3 rounded-tr-xl rounded-bl-xl rounded-br-sm border border-white/5 group-hover:border-cyan-500/20 transition-all">
                                            <p className="text-sm text-gray-300 font-sans leading-relaxed tracking-tight">{msg.message}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </ScrollArea>

                {/* 输入框 */}
                <div className="p-4 border-t border-cyan-500/10 relative z-10 bg-black/30">
                    <div className="flex gap-3">
                        <div className="relative flex-grow">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                <Terminal className="w-3.5 h-3.5 text-cyan-500/50" />
                            </div>
                            <input
                                type="text"
                                placeholder="输入传输协议指令..."
                                className="w-full bg-black/60 border border-cyan-500/30 rounded-full pl-10 pr-12 py-3 text-sm font-mono text-cyan-100 placeholder:text-cyan-900 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && onSendMessage(messageInput)}
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                <Smile className="w-4 h-4 text-cyan-900 hover:text-cyan-400 cursor-pointer transition-colors" />
                            </div>
                        </div>
                        <Button
                            className="bg-cyan-600 hover:bg-cyan-500 text-black font-black uppercase rounded-full w-12 h-12 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                            onClick={() => onSendMessage(messageInput)}
                        >
                            <Send className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IntercomChannel;
