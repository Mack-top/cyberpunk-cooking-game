import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Scissors, Timer, Target, Zap } from "lucide-react";

interface CuttingGameProps {
  difficulty: number;
  duration: number;
  onComplete: (score: number) => void;
  onStart: () => void;
}

interface Vegetable {
  id: number;
  x: number;
  y: number;
  type: 'carrot' | 'onion' | 'pepper' | 'mushroom';
  cut: boolean;
  cutTime?: number;
  size: number;
}

interface SlashEffect {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
  color: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export const EnhancedCuttingGame: React.FC<CuttingGameProps> = ({ 
  difficulty, 
  duration, 
  onComplete, 
  onStart 
}) => {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [vegetables, setVegetables] = useState<Vegetable[]>([]);
  const [slashEffects, setSlashEffects] = useState<SlashEffect[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [perfectCuts, setPerfectCuts] = useState(0);
  const [isSlashing, setIsSlashing] = useState(false);
  const [mousePos, setMousePos] = useState<{x: number, y: number}>({x: 0, y: 0});
  const [lastMousePos, setLastMousePos] = useState<{x: number, y: number}>({x: 0, y: 0});
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const vegetableEmojis = {
    carrot: '🥕',
    onion: '🧅', 
    pepper: '🌶️',
    mushroom: '🍄'
  };

  const vegetableColors = {
    carrot: '#ff6b35',
    onion: '#f7f3e9',
    pepper: '#ff4757',
    mushroom: '#8b4513'
  };

  // 游戏主循环
  useEffect(() => {
    if (!isActive) return;

    const gameLoop = setInterval(() => {
      // 更新时间
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsActive(false);
          const finalScore = Math.round((score + combo * 5 + perfectCuts * 10) / Math.max(1, vegetables.length) * 100);
          onComplete(Math.min(100, finalScore));
          return 0;
        }
        return prev - 1;
      });

      // 生成新蔬菜
      if (Math.random() < 0.3 + difficulty * 0.1) {
        spawnVegetable();
      }

      // 更新粒子效果
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy + 0.5, // 重力
        life: p.life - 1
      })).filter(p => p.life > 0));

      // 更新切割效果
      setSlashEffects(prev => prev.map(s => ({
        ...s,
        opacity: s.opacity - 0.05
      })).filter(s => s.opacity > 0));

      // 移除过期蔬菜
      setVegetables(prev => prev.filter(v => !v.cut || (v.cutTime && Date.now() - v.cutTime < 1000)));
    }, 100);

    return () => clearInterval(gameLoop);
  }, [isActive, score, combo, perfectCuts, vegetables.length, difficulty, onComplete]);

  const spawnVegetable = () => {
    const types: (keyof typeof vegetableEmojis)[] = ['carrot', 'onion', 'pepper', 'mushroom'];
    const newVegetable: Vegetable = {
      id: Date.now() + Math.random(),
      x: Math.random() * 70 + 15, // 15% - 85% 的位置
      y: Math.random() * 50 + 25, // 25% - 75% 的位置
      type: types[Math.floor(Math.random() * types.length)],
      cut: false,
      size: 60 + Math.random() * 40 // 60-100px
    };
    
    setVegetables(prev => [...prev, newVegetable]);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!gameAreaRef.current) return;
    
    const rect = gameAreaRef.current.getBoundingClientRect();
    const newPos = {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    };
    
    setLastMousePos(mousePos);
    setMousePos(newPos);

    if (isSlashing) {
      // 检查是否切到蔬菜
      vegetables.forEach(vegetable => {
        if (!vegetable.cut && isNearVegetable(newPos, vegetable)) {
          cutVegetable(vegetable, newPos);
        }
      });

      // 添加切割轨迹效果
      if (Math.abs(newPos.x - lastMousePos.x) > 2 || Math.abs(newPos.y - lastMousePos.y) > 2) {
        addSlashEffect(lastMousePos, newPos);
      }
    }
  };

  const isNearVegetable = (pos: {x: number, y: number}, vegetable: Vegetable) => {
    const distance = Math.sqrt(
      Math.pow(pos.x - vegetable.x, 2) + Math.pow(pos.y - vegetable.y, 2)
    );
    return distance < 8; // 8% 的切割范围
  };

  const cutVegetable = (vegetable: Vegetable, cutPos: {x: number, y: number}) => {
    // 标记蔬菜为已切割
    setVegetables(prev => prev.map(v => 
      v.id === vegetable.id 
        ? { ...v, cut: true, cutTime: Date.now() }
        : v
    ));

    // 增加分数
    setScore(prev => prev + 10);
    
    // 连击系统
    setCombo(prev => prev + 1);
    
    // 完美切割判定（切在蔬菜中心附近）
    const centerDistance = Math.sqrt(
      Math.pow(cutPos.x - vegetable.x, 2) + Math.pow(cutPos.y - vegetable.y, 2)
    );
    if (centerDistance < 3) {
      setPerfectCuts(prev => prev + 1);
    }

    // 添加粒子效果
    addParticles(vegetable);
  };

  const addSlashEffect = (start: {x: number, y: number}, end: {x: number, y: number}) => {
    const newSlash: SlashEffect = {
      id: Date.now() + Math.random(),
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
      opacity: 1,
      color: '#00ffff'
    };
    
    setSlashEffects(prev => [...prev, newSlash]);
  };

  const addParticles = (vegetable: Vegetable) => {
    const particleCount = 8 + Math.floor(Math.random() * 4);
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: Date.now() + Math.random(),
        x: vegetable.x,
        y: vegetable.y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4 - 2,
        life: 30 + Math.floor(Math.random() * 20),
        color: vegetableColors[vegetable.type]
      });
    }
    
    setParticles(prev => [...prev, ...newParticles]);
  };

  const startGame = () => {
    setIsActive(true);
    setTimeLeft(duration);
    setScore(0);
    setCombo(0);
    setPerfectCuts(0);
    setVegetables([]);
    setSlashEffects([]);
    setParticles([]);
    onStart();
  };

  const handleMouseDown = () => {
    if (isActive) {
      setIsSlashing(true);
    }
  };

  const handleMouseUp = () => {
    setIsSlashing(false);
    // 重置连击计时器
    setTimeout(() => {
      setCombo(0);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Scissors className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold text-cyan-400">动态切菜</h3>
        </div>
        <p className="text-gray-400 mb-4">拖拽鼠标切割蔬菜，连击获得更高分数！</p>
      </div>

      {/* 时间和分数显示 */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg px-4 py-2">
          <Timer className="w-4 h-4 text-yellow-400" />
          <span className="text-yellow-400 font-mono text-lg">
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </span>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-gray-800/50 rounded-lg px-4 py-2">
            <div className="text-cyan-400 font-bold text-lg">{score}</div>
            <div className="text-xs text-gray-400">分数</div>
          </div>
          
          {combo > 0 && (
            <div className="bg-orange-600/50 rounded-lg px-4 py-2 animate-pulse">
              <div className="text-orange-400 font-bold text-lg">x{combo}</div>
              <div className="text-xs text-gray-400">连击</div>
            </div>
          )}
          
          {perfectCuts > 0 && (
            <div className="bg-yellow-600/50 rounded-lg px-4 py-2">
              <div className="text-yellow-400 font-bold text-lg">{perfectCuts}</div>
              <div className="text-xs text-gray-400">完美</div>
            </div>
          )}
        </div>
      </div>

      {/* 游戏区域 */}
      <div 
        ref={gameAreaRef}
        className="relative h-96 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-cyan-500/30 overflow-hidden cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* 背景网格 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}></div>
        </div>

        {/* 蔬菜 */}
        {vegetables.map(vegetable => (
          <div
            key={vegetable.id}
            className={`absolute transition-all duration-300 ${
              vegetable.cut 
                ? 'scale-150 opacity-0' 
                : 'hover:scale-110 animate-pulse'
            }`}
            style={{
              left: `${vegetable.x}%`,
              top: `${vegetable.y}%`,
              transform: 'translate(-50%, -50%)',
              fontSize: `${vegetable.size}px`,
              filter: vegetable.cut ? 'blur(2px)' : 'none'
            }}
          >
            {vegetableEmojis[vegetable.type]}
            {!vegetable.cut && (
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400/50 animate-ping"></div>
            )}
          </div>
        ))}

        {/* 切割轨迹效果 */}
        {slashEffects.map(slash => (
          <svg
            key={slash.id}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: slash.opacity }}
          >
            <line
              x1={`${slash.x1}%`}
              y1={`${slash.y1}%`}
              x2={`${slash.x2}%`}
              y2={`${slash.y2}%`}
              stroke={slash.color}
              strokeWidth="3"
              strokeLinecap="round"
              className="drop-shadow-lg"
              style={{
                filter: `drop-shadow(0 0 8px ${slash.color})`
              }}
            />
          </svg>
        ))}

        {/* 粒子效果 */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full pointer-events-none"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: particle.color,
              opacity: particle.life / 50,
              boxShadow: `0 0 4px ${particle.color}`
            }}
          />
        ))}

        {/* 游戏提示 */}
        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="text-center">
              <div className="text-6xl mb-4">🔪</div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">准备切菜！</h3>
              <p className="text-gray-300 mb-6">按住鼠标拖拽切割蔬菜</p>
              <Button
                size="lg"
                onClick={startGame}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 w-48 h-16 text-xl font-bold"
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  <span>开始切菜</span>
                </div>
              </Button>
            </div>
          </div>
        )}

        {/* 切割指示器 */}
        {isActive && isSlashing && (
          <div
            className="absolute w-4 h-4 bg-cyan-400 rounded-full pointer-events-none animate-ping"
            style={{
              left: `${mousePos.x}%`,
              top: `${mousePos.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          />
        )}
      </div>

      {/* 进度条 */}
      {isActive && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-400">
            <span>时间进度</span>
            <span>{Math.round((1 - timeLeft / duration) * 100)}%</span>
          </div>
          <Progress 
            value={(1 - timeLeft / duration) * 100} 
            className="h-3 bg-gray-800/50"
          />
        </div>
      )}

      {/* 操作提示 */}
      {isActive && (
        <div className="text-center text-sm text-gray-400">
          <p>💡 提示：快速连续切割可获得连击奖励！切中蔬菜中心获得完美切割！</p>
        </div>
      )}
    </div>
  );
};