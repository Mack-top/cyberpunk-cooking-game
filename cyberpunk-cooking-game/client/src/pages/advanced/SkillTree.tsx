import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Award, ChevronRight } from 'lucide-react';

interface Skill {
    id: string;
    name: string;
    level: number;
    exp: number;
    next_level_exp: number;
    icon: string;
}

interface SkillTreeProps {
    skills: Skill[];
    onUpgradeSkill: (skillId: string) => void;
}

export const SkillTree: React.FC<SkillTreeProps> = ({ skills, onUpgradeSkill }) => {
    return (
        <div className="space-y-6">
            <div className="bg-yellow-900/10 border border-yellow-500/20 p-6 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="bg-yellow-500/10 p-3 rounded-full border border-yellow-500/30">
                        <Award className="text-yellow-400 w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-yellow-100 uppercase tracking-tight">专长协同矩阵</h3>
                        <p className="text-sm text-gray-500 font-mono italic">Skill Synergy Matrix v1.0.8</p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">平均同步率</div>
                    <div className="text-2xl font-black text-yellow-500 font-mono">84.2%</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill) => (
                    <Card key={skill.id} className="bg-black/60 backdrop-blur-md border-yellow-500/20 hover:border-yellow-500/50 transition-all group relative overflow-hidden">
                        {/* 背景装饰 */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 -rotate-45 translate-x-8 -translate-y-8 pointer-events-none group-hover:bg-yellow-500/10 transition-colors" />

                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-3xl filter group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]">
                                        {skill.icon}
                                    </div>
                                    <div>
                                        <CardTitle className="text-lg text-gray-200 group-hover:text-yellow-400 transition-colors font-bold uppercase">{skill.name}</CardTitle>
                                        <CardDescription className="text-[10px] font-mono text-gray-500">已确认等级访问权限: {skill.level}</CardDescription>
                                    </div>
                                </div>
                                <Badge className="bg-yellow-900/30 text-yellow-500 border-yellow-500/30 font-mono">
                                    LV.{skill.level}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-[10px] items-end px-1">
                                        <span className="text-gray-500 font-bold uppercase tracking-widest">经验积攒协议 (EXP)</span>
                                        <span className="text-yellow-400 font-mono">{skill.exp} / {skill.next_level_exp}</span>
                                    </div>
                                    <div className="relative h-2 bg-gray-900 rounded-none overflow-hidden border border-white/5">
                                        <div
                                            className="absolute top-0 left-0 bg-yellow-500 h-full transition-all duration-1000 ease-in-out shadow-[0_0_10px_rgba(234,179,8,0.5)]"
                                            style={{ width: `${(skill.exp / skill.next_level_exp) * 100}%` }}
                                        />
                                        {/* 网格覆盖层 */}
                                        <div className="absolute inset-0 bg-[url('/bg/grid-pattern.png')] bg-repeat opacity-20 pointer-events-none" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-5 gap-1.5 pt-2">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <div
                                            key={i}
                                            className={`h-1.5 rounded-none skew-x-[-15deg] transition-all duration-500 ${i < skill.level % 5 ? 'bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,0.7)]' : 'bg-gray-800'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="pt-2">
                            <Button
                                className="w-full bg-transparent border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all font-mono text-xs uppercase tracking-widest h-9"
                                onClick={() => onUpgradeSkill(skill.id)}
                            >
                                提升专业同步 <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="p-4 bg-yellow-900/5 border border-dashed border-yellow-500/20 rounded-lg text-center">
                <p className="text-xs text-gray-500 font-mono">
                    [ 系统提示：高级技能节点需要在达到 15 级时进行神经重新标定 ]
                </p>
            </div>
        </div>
    );
};

export default SkillTree;
