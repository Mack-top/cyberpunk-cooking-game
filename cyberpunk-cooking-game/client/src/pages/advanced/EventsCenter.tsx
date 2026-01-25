import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Calendar, Gift, Clock, AlertCircle } from 'lucide-react';

interface GameEvent {
    id: string;
    name: string;
    description: string;
    startTime: string;
    endTime: string;
    rewards: string[];
}

interface EventsCenterProps {
    events: GameEvent[];
    onParticipate: (eventId: string) => void;
}

export const EventsCenter: React.FC<EventsCenterProps> = ({ events, onParticipate }) => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between bg-blue-900/10 border border-blue-500/20 p-4 rounded-lg">
                <div className="flex items-center gap-3">
                    <Calendar className="text-blue-400 w-6 h-6" />
                    <h3 className="text-lg font-bold text-blue-100">活跃任务与限时活动</h3>
                </div>
                <Badge variant="outline" className="border-blue-500 text-blue-400">{events.length} 个活动进行中</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map((event) => {
                    const isActive = new Date(event.endTime) > new Date();
                    return (
                        <Card key={event.id} className="bg-black/60 backdrop-blur-md border-blue-500/20 hover:border-blue-500/50 transition-all group">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-xl text-blue-100 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{event.name}</CardTitle>
                                        <CardDescription className="flex items-center gap-2 text-gray-400 mt-1 font-mono text-[10px]">
                                            <Clock className="w-3 h-3" />
                                            {new Date(event.startTime).toLocaleDateString()} - {new Date(event.endTime).toLocaleDateString()}
                                        </CardDescription>
                                    </div>
                                    <Badge variant="outline" className={`${isActive ? 'bg-blue-600 border-blue-400 text-white' : 'bg-gray-800 border-gray-600 text-gray-400'} animate-pulse`}>
                                        {isActive ? "进行中" : "已结束"}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-sm text-gray-300 leading-relaxed">
                                    {event.description}
                                </p>
                                <div className="p-3 bg-blue-900/20 rounded-md border border-blue-500/10">
                                    <h4 className="text-xs font-bold text-blue-400 uppercase mb-2 flex items-center gap-2">
                                        <Gift className="w-3 h-3" /> 潜在战利品提取
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {event.rewards.map((reward, index) => (
                                            <Badge key={index} variant="secondary" className="bg-black/40 text-blue-200 border border-blue-500/30 font-mono text-[10px]">
                                                {reward}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button
                                    className={`w-full ${isActive ? 'bg-blue-600 hover:bg-blue-500' : 'bg-gray-800'} text-white font-mono uppercase tracking-widest text-xs h-10`}
                                    onClick={() => onParticipate(event.id)}
                                    disabled={!isActive}
                                >
                                    {isActive ? "接入活动协议" : "协议已过期"}
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>

            {!events.some(e => new Date(e.endTime) > new Date()) && (
                <div className="flex items-center gap-3 p-8 bg-gray-900/40 rounded-xl border border-dashed border-gray-700 justify-center">
                    <AlertCircle className="text-gray-500" />
                    <p className="text-gray-500">当前没有更多公开任务，请关注地下频道更新...</p>
                </div>
            )}
        </div>
    );
};

export default EventsCenter;
