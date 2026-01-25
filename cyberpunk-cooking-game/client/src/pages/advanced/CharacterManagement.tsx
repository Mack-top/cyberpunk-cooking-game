import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";

import { User, Shield, Zap, Brain, Activity, UserPlus } from 'lucide-react';

interface Character {
    id: string;
    name: string;
    level: number;
    exp: number;
    next_level_exp: number;
    attributes: {
        strength: number;
        agility: number;
        intelligence: number;
        constitution: number;
        available_points: number;
    };
    talents: {
        id: string;
        name: string;
        level: number;
        maxLevel: number;
        description: string;
    }[];
}

interface CharacterManagementProps {
    character: Character;
    onUpgradeAttribute: (attr: 'strength' | 'agility' | 'intelligence' | 'constitution') => void;
    onUpgradeTalent: (talentId: string) => void;
}

export const CharacterManagement: React.FC<CharacterManagementProps> = ({
    character,
    onUpgradeAttribute,
    onUpgradeTalent
}) => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 属性核心 */}
                <Card className="bg-black/60 backdrop-blur-md border-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.05)]">
                    <CardHeader className="border-b border-green-500/10 pb-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-xl text-green-400 flex items-center gap-2">
                                    <User className="w-5 h-5" /> 神经物理指标
                                </CardTitle>
                                <CardDescription className="text-gray-500 font-mono text-xs uppercase tracking-tighter mt-1">生物识别协议 v4.2</CardDescription>
                            </div>
                            <Badge variant="outline" className="border-green-500 text-green-400 bg-green-500/5">
                                可用潜能点: {character.attributes.available_points}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-6">
                        <AttributeBar
                            label="结构强度 (STR)"
                            value={character.attributes.strength}
                            onUpgrade={() => onUpgradeAttribute('strength')}
                            disabled={character.attributes.available_points <= 0}
                            icon={<Shield className="w-4 h-4 text-orange-400" />}
                        />
                        <AttributeBar
                            label="动能转换 (AGI)"
                            value={character.attributes.agility}
                            onUpgrade={() => onUpgradeAttribute('agility')}
                            disabled={character.attributes.available_points <= 0}
                            icon={<Zap className="w-4 h-4 text-cyan-400" />}
                        />
                        <AttributeBar
                            label="意识核心 (INT)"
                            value={character.attributes.intelligence}
                            onUpgrade={() => onUpgradeAttribute('intelligence')}
                            disabled={character.attributes.available_points <= 0}
                            icon={<Brain className="w-4 h-4 text-purple-400" />}
                        />
                        <AttributeBar
                            label="机体容错 (CON)"
                            value={character.attributes.constitution}
                            onUpgrade={() => onUpgradeAttribute('constitution')}
                            disabled={character.attributes.available_points <= 0}
                            icon={<Activity className="w-4 h-4 text-green-400" />}
                        />
                    </CardContent>
                    <CardFooter className="bg-green-500/5 py-3 border-t border-green-500/10">
                        <p className="text-[10px] text-gray-500 italic">警告: 属性分配完成后，神经元重连可能产生短暂不适感。</p>
                    </CardFooter>
                </Card>

                {/* 神经天赋节点 */}
                <Card className="bg-black/60 backdrop-blur-md border-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.05)]">
                    <CardHeader className="border-b border-green-500/10 pb-4">
                        <CardTitle className="text-xl text-green-400 flex items-center gap-2">
                            <UserPlus className="w-5 h-5" /> 进化分支节点
                        </CardTitle>
                        <CardDescription className="text-gray-500 font-mono text-xs uppercase tracking-tighter mt-1">神经拓扑映射</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-6">
                        {character.talents.map((talent) => (
                            <div key={talent.id} className="group">
                                <div className="flex justify-between items-end mb-2">
                                    <div>
                                        <span className="text-sm font-bold text-gray-200 group-hover:text-green-400 transition-colors uppercase">{talent.name}</span>
                                        <p className="text-[10px] text-gray-500 mt-0.5">{talent.description}</p>
                                    </div>
                                    <span className="text-xs font-mono text-green-400 bg-green-950/30 px-2 py-0.5 rounded border border-green-500/20">
                                        LV.{talent.level}/{talent.maxLevel}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex-grow bg-gray-900 h-1.5 rounded-full overflow-hidden border border-white/5">
                                        <div
                                            className="bg-green-500 h-full transition-all duration-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                                            style={{ width: `${(talent.level / talent.maxLevel) * 100}%` }}
                                        />
                                    </div>
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-7 w-7 border-green-500/30 hover:bg-green-500 hover:text-black transition-all"
                                        disabled={talent.level >= talent.maxLevel}
                                        onClick={() => onUpgradeTalent(talent.id)}
                                    >
                                        +
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                    <CardFooter className="pt-4 border-t border-green-500/10">
                        <Button className="w-full bg-green-900/40 hover:bg-green-700 text-green-100 border border-green-500/30 transition-all font-mono uppercase tracking-widest text-xs">
                            引导新神经通路
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};

interface AttributeBarProps {
    label: string;
    value: number;
    onUpgrade: () => void;
    disabled: boolean;
    icon: React.ReactNode;
}

const AttributeBar: React.FC<AttributeBarProps> = ({ label, value, onUpgrade, disabled, icon }) => (
    <div className="space-y-2 group">
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                {icon}
                <span className="text-xs font-mono text-gray-400 group-hover:text-gray-200 transition-colors uppercase tracking-tight">{label}</span>
            </div>
            <span className="text-lg font-black font-mono text-white">{value}</span>
        </div>
        <div className="flex items-center gap-3">
            <div className="flex-grow bg-gray-900 h-2.5 rounded-sm overflow-hidden border border-white/5">
                <div
                    className="bg-gradient-to-r from-green-900 to-green-500 h-full transition-all duration-700 ease-out"
                    style={{ width: `${Math.min(value * 3, 100)}%` }}
                />
            </div>
            <Button
                size="sm"
                variant="outline"
                className="h-7 w-7 p-0 border-green-500/30 hover:bg-green-500 hover:text-black transition-all font-black"
                disabled={disabled}
                onClick={onUpgrade}
            >
                +
            </Button>
        </div>
    </div>
);

export default CharacterManagement;
