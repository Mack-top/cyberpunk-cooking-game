import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Badge } from '@/shared/ui/badge';
import { useUser } from '@/contexts/UserContext';
import { triggerAudioEvent } from '@/data/audio-system';
import { SystemBootLoader } from './SystemBootLoader';
import { Zap, Shield, AlertTriangle } from 'lucide-react';

// 导入生成的资源
// 注意：实际开发中应移动到 public 或 assets 目录。当前假设已存在。
// 临时使用占位符，请用户确认图片位置
const BG_IMAGE = "/cyberpunk_auth_bg.png";
const CHARACTER_IMAGE = "/cyberpunk_anime_waitress.png";

export const AuthEntry = () => {
    const { createUser, allUsers, switchUser } = useUser();
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [booting, setBooting] = useState(false);

    // 表单状态
    const [username, setUsername] = useState("");
    const [selectedUser, setSelectedUser] = useState<string | null>(null);
    const [loginError, setLoginError] = useState("");

    // 动画Ref
    const charRef = useRef<HTMLDivElement>(null);

    // 处理登录
    const handleLogin = () => {
        if (!selectedUser) {
            setLoginError("请选择一个神经链接节点接入");
            triggerAudioEvent('ui_error');
            return;
        }

        triggerAudioEvent('ui_click');
        setBooting(true); // 启动引导程序
        // 实际切换用户逻辑在 BootLoader 完成后触发
    };

    // 处理注册
    const handleRegister = () => {
        if (!username.trim()) {
            setLoginError("身份别名不能为空");
            triggerAudioEvent('ui_error');
            return;
        }

        triggerAudioEvent('combat_skill'); // 播放酷炫音效
        createUser(username, '🆕'); // 创建用户
        setBooting(true); // 启动引导程序
    };

    // 引导完成回调
    const onBootComplete = () => {
        if (mode === 'login' && selectedUser) {
            switchUser(selectedUser);
        }
        // 如果是注册，createUser 内部已经 setActiveUser，这里其实不需要额外操作，主要用于视觉过渡
        // 为了确保注册的视觉连贯性，我们也可以在 boot 结束后再做路由跳转（App.tsx 会自动监听 activeUser 变化）
    };

    if (booting) {
        return <SystemBootLoader onComplete={onBootComplete} />;
    }

    return (
        <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center bg-black">
            {/* 1. 动态背景层 */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-60 transition-transform duration-[20s] ease-linear hover:scale-110"
                style={{
                    backgroundImage: `url(${BG_IMAGE})`,
                    filter: 'hue-rotate(15deg) contrast(1.2)'
                }}
            />
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

            {/* 2. 装饰性 HUD 网格 */}
            <div className="absolute inset-0 z-0 bg-[url('/effects/grid.png')] opacity-20 pointer-events-none" />

            {/* 3. 主容器: 左侧立绘 + 右侧登录框 (Galgame 风格) */}
            <div className="relative z-10 w-full max-w-6xl h-[80vh] flex items-center gap-12 px-8">

                {/* 左侧: 动漫角色立绘 */}
                <div
                    ref={charRef}
                    className="hidden lg:block flex-1 h-full relative animate-in slide-in-from-left duration-1000 fade-in"
                >
                    <img
                        src={CHARACTER_IMAGE}
                        alt="Operator"
                        className="absolute bottom-0 left-0 h-[110%] w-auto object-contain drop-shadow-[0_0_50px_rgba(6,182,212,0.3)] filter brightness-110"
                        style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                    />
                    {/* 角色对话泡 (可选) */}
                    <div className="absolute top-1/4 -right-10 bg-black/80 border border-cyan-500/50 p-4 rounded-xl rounded-bl-none max-w-xs backdrop-blur-md animate-bounce delay-1000 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                        <p className="text-cyan-400 font-mono text-xs">
                            "监测到未注册的神经信号... 你是夜城的新访客吗？接入由于安全协议保护，请出示你的数字 ID。"
                        </p>
                    </div>
                </div>

                {/* 右侧: 悬浮登录面板 */}
                <div className="flex-1 max-w-md w-full animate-in slide-in-from-right duration-700 fade-in">
                    <Card className="bg-black/70 backdrop-blur-xl border-cyan-500/30 shadow-[0_0_50px_rgba(34,211,238,0.1)] relative overflow-hidden">
                        {/* 装饰边框 */}
                        <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-500 to-purple-600" />
                        <div className="absolute top-0 right-0 p-2">
                            <Badge variant="outline" className="border-cyan-500 text-cyan-400 font-mono text-[10px] animate-pulse">
                                安全连接状态: 激活 (SECURE CONNECTION: ACTIVE)
                            </Badge>
                        </div>

                        <CardHeader className="pl-6">
                            <CardTitle className="text-3xl font-black italic text-white uppercase tracking-tighter">
                                {mode === 'login' ? '神经链接 (NEURAL LINK)' : '新身份铸造 (NEW IDENTITY)'}
                            </CardTitle>
                            <CardDescription className="text-cyan-400/80 font-mono text-xs">
                                {mode === 'login' ? '正在扫描可用接入点...' : '启动身份铸造协议 v2.0...'}
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="pl-6 space-y-6">
                            {mode === 'login' ? (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                        {allUsers.length === 0 ? (
                                            <div className="text-center py-8 text-gray-500 border border-dashed border-gray-700 rounded-lg">
                                                <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                                <p className="text-xs">未检测到本地存档</p>
                                            </div>
                                        ) : (
                                            allUsers.map(user => (
                                                <button
                                                    key={user.id}
                                                    onClick={() => {
                                                        setSelectedUser(user.id);
                                                        setLoginError("");
                                                        triggerAudioEvent('ui_hover');
                                                    }}
                                                    className={`group flex items-center gap-4 p-3 rounded-lg border transition-all duration-300 text-left relative overflow-hidden ${selectedUser === user.id
                                                        ? 'bg-cyan-900/40 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                                                        : 'bg-black/40 border-gray-800 hover:border-cyan-500/50 hover:bg-cyan-900/10'
                                                        }`}
                                                >
                                                    <div className="relative">
                                                        <div className="w-10 h-10 rounded bg-gray-800 flex items-center justify-center text-xl border border-gray-700 group-hover:border-cyan-400 transition-colors">
                                                            {user.avatar}
                                                        </div>
                                                        {selectedUser === user.id && (
                                                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black animate-pulse" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className={`font-bold font-mono group-hover:text-cyan-400 transition-colors ${selectedUser === user.id ? 'text-cyan-300' : 'text-gray-300'}`}>
                                                            {user.name}
                                                        </div>
                                                        <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                                                            Lv.{Math.floor(Math.random() * 50) + 1} 网络行者 (NETRUNNER)
                                                        </div>
                                                    </div>
                                                </button>
                                            ))
                                        )}
                                    </div>
                                    <Button
                                        className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest h-12 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all clip-path-polygon-[0_0,100%_0,100%_70%,90%_100%,0_100%]"
                                        onClick={handleLogin}
                                        disabled={!selectedUser}
                                    >
                                        <Zap className="w-4 h-4 mr-2 fill-current" />
                                        启动协议 (INITIATE PROTOCOL)
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="group relative">
                                        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                                        <Input
                                            placeholder="输入你的代号 (Input Alias)"
                                            className="relative bg-black text-white border-gray-800 focus:border-purple-500 h-12 font-mono text-sm pl-4"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                        />
                                    </div>
                                    <Button
                                        className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest h-12 shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:shadow-[0_0_30px_rgba(147,51,234,0.6)] transition-all"
                                        onClick={handleRegister}
                                    >
                                        <Shield className="w-4 h-4 mr-2" />
                                        铸造身份 (Forge Identity)
                                    </Button>
                                    <p className="text-[10px] text-gray-500 text-center px-4">
                                        * 点击上方按钮即代表您同意放弃生物数据所有权并移交给夜城公司。
                                    </p>
                                </div>
                            )}

                            {loginError && (
                                <div className="p-3 bg-red-900/20 border border-red-500/50 rounded flex items-center gap-2 text-xs text-red-400 animate-shake">
                                    <AlertTriangle className="w-4 h-4" />
                                    {loginError}
                                </div>
                            )}
                        </CardContent>

                        <CardFooter className="pl-6 bg-black/40 border-t border-white/5 py-4 flex justify-between">
                            <Button
                                variant="ghost"
                                className="text-gray-400 hover:text-cyan-400 hover:bg-transparent text-xs transition-colors"
                                onClick={() => {
                                    setMode(mode === 'login' ? 'register' : 'login');
                                    setLoginError("");
                                    triggerAudioEvent('ui_hover');
                                }}
                            >
                                {mode === 'login' ? '申请新ID >>' : '<< 返回已有接口'}
                            </Button>
                            <div className="text-[10px] text-gray-600 font-mono self-center">
                                v2.5.0-beta
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
};
