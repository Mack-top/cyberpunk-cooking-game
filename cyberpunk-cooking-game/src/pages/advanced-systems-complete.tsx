import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ChefHat, 
  Star, 
  Clock, 
  Trophy, 
  Zap, 
  Target,
  Thermometer,
  Utensils,
  Scissors,
  Droplets,
  Timer,
  Music,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Settings,
  BookOpen,
  Map,
  Home,
  Award,
  TrendingUp,
  Users,
  Gift,
  ShoppingCart,
  Coins,
  Gem,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  Heart,
  Shield,
  Sword,
  Wand2,
  Sparkles,
  Crown,
  Diamond,
  Flame,
  Snowflake,
  Wind,
  Leaf,
  Mountain,
  Sun,
  Moon,
  Waves,
  Eye,
  Brain,
  Gamepad2,
  Headphones,
  Volume2,
  VolumeX,
  Pause,
  Play,
  SkipForward,
  SkipBack,
  RotateCcw,
  RotateCw,
  Maximize,
  Minimize,
  Menu,
  X,
  Search,
  Filter,
  Grid,
  List,
  Calendar,
  MapPin,
  Navigation,
  Compass,
  Globe,
  Wifi,
  WifiOff,
  Battery,
  BatteryLow,
  Signal,
  Bluetooth,
  Camera,
  Mic,
  MicOff,
  Phone,
  PhoneCall,
  PhoneOff,
  Mail,
  Send,
  MessageCircle,
  Bell,
  BellOff,
  Bookmark,
  Share,
  Download,
  Upload,
  Save,
  Edit,
  Trash2,
  Copy,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Move,
  MoreHorizontal,
  MoreVertical
} from "lucide-react";

// 游戏状态接口
interface GameState {
  level: number;
  experience: number;
  coins: number;
  gems: number;
  energy: number;
  maxEnergy: number;
  reputation: number;
  achievements: Achievement[];
  unlockedRecipes: Recipe[];
  inventory: InventoryItem[];
  equipment: Equipment[];
  skills: Skill[];
  currentQuest?: Quest;
  dailyTasks: DailyTask[];
  weeklyChallenge?: WeeklyChallenge;
  seasonalEvent?: SeasonalEvent;
  playerStats: PlayerStats;
  gameSettings: GameSettings;
}

// 成就系统
interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  progress: number;
  maxProgress: number;
  completed: boolean;
  reward: Reward;
  category: 'cooking' | 'exploration' | 'social' | 'collection' | 'mastery';
}

// 菜谱系统
interface Recipe {
  id: string;
  name: string;
  description: string;
  difficulty: number;
  cookingTime: number;
  ingredients: Ingredient[];
  steps: CookingStep[];
  nutritionValue: number;
  sellPrice: number;
  experienceReward: number;
  category: 'appetizer' | 'main' | 'dessert' | 'beverage' | 'special';
  cuisine: 'chinese' | 'japanese' | 'western' | 'fusion' | 'cyberpunk';
  unlockRequirement: UnlockRequirement;
  masteryCriteria: MasteryCriteria;
  variations: RecipeVariation[];
}

// 食材系统
interface Ingredient {
  id: string;
  name: string;
  type: 'protein' | 'vegetable' | 'grain' | 'dairy' | 'spice' | 'sauce' | 'special';
  quality: 'basic' | 'fresh' | 'premium' | 'exotic' | 'synthetic';
  quantity: number;
  price: number;
  nutritionBonus: number;
  flavorProfile: FlavorProfile;
  origin: string;
  seasonality: Season[];
  storageRequirement: StorageType;
}

// 烹饪步骤
interface CookingStep {
  id: string;
  type: 'prep' | 'cook' | 'season' | 'plate' | 'special';
  name: string;
  description: string;
  duration: number;
  difficulty: number;
  minigameType: 'timing' | 'rhythm' | 'precision' | 'sequence' | 'reaction';
  requiredTools: string[];
  techniques: CookingTechnique[];
  qualityFactors: QualityFactor[];
  tips: string[];
}

// 库存物品
interface InventoryItem {
  id: string;
  itemId: string;
  quantity: number;
  quality: number;
  expirationDate?: Date;
  purchaseDate: Date;
  source: 'market' | 'quest' | 'achievement' | 'event' | 'craft';
}

// 装备系统
interface Equipment {
  id: string;
  name: string;
  type: 'knife' | 'pan' | 'pot' | 'oven' | 'mixer' | 'special';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  level: number;
  durability: number;
  maxDurability: number;
  bonuses: EquipmentBonus[];
  upgradeLevel: number;
  maxUpgradeLevel: number;
  enchantments: Enchantment[];
  setBonus?: SetBonus;
}

// 技能系统
interface Skill {
  id: string;
  name: string;
  category: 'cutting' | 'seasoning' | 'temperature' | 'timing' | 'presentation' | 'special';
  level: number;
  experience: number;
  maxLevel: number;
  bonuses: SkillBonus[];
  prerequisites: string[];
  masteryReward: Reward;
}

// 任务系统
interface Quest {
  id: string;
  name: string;
  description: string;
  type: 'main' | 'side' | 'daily' | 'weekly' | 'event';
  objectives: QuestObjective[];
  rewards: Reward[];
  timeLimit?: number;
  difficulty: number;
  prerequisites: string[];
  isCompleted: boolean;
  progress: number;
}

// 每日任务
interface DailyTask {
  id: string;
  name: string;
  description: string;
  type: 'cook' | 'serve' | 'collect' | 'upgrade' | 'social';
  target: number;
  progress: number;
  reward: Reward;
  completed: boolean;
  resetTime: Date;
}

// 周挑战
interface WeeklyChallenge {
  id: string;
  name: string;
  description: string;
  theme: string;
  startDate: Date;
  endDate: Date;
  objectives: ChallengeObjective[];
  leaderboard: LeaderboardEntry[];
  rewards: TieredReward[];
  playerRank: number;
  isActive: boolean;
}

// 季节活动
interface SeasonalEvent {
  id: string;
  name: string;
  description: string;
  theme: string;
  startDate: Date;
  endDate: Date;
  specialRecipes: Recipe[];
  eventCurrency: EventCurrency;
  eventShop: EventShopItem[];
  eventQuests: Quest[];
  decorations: Decoration[];
  isActive: boolean;
}

// 玩家统计
interface PlayerStats {
  totalCookingTime: number;
  dishesCooked: number;
  perfectCooks: number;
  customersServed: number;
  totalEarnings: number;
  highestCombo: number;
  favoriteRecipe: string;
  cookingStreak: number;
  lastPlayDate: Date;
  totalPlayTime: number;
  achievementsUnlocked: number;
  recipesDiscovered: number;
  skillPointsEarned: number;
  questsCompleted: number;
}

// 游戏设置
interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  musicVolume: number;
  vibrationEnabled: boolean;
  notificationsEnabled: boolean;
  autoSave: boolean;
  difficulty: 'easy' | 'normal' | 'hard' | 'expert';
  language: string;
  theme: 'light' | 'dark' | 'cyberpunk';
  accessibility: AccessibilitySettings;
}

// 辅助接口定义
interface Reward {
  type: 'coins' | 'gems' | 'experience' | 'item' | 'recipe' | 'achievement';
  amount: number;
  itemId?: string;
}

interface FlavorProfile {
  sweet: number;
  salty: number;
  sour: number;
  bitter: number;
  umami: number;
  spicy: number;
}

interface UnlockRequirement {
  type: 'level' | 'achievement' | 'quest' | 'recipe' | 'skill';
  value: string | number;
}

interface MasteryCriteria {
  perfectCooks: number;
  timeLimit: number;
  qualityThreshold: number;
}

interface RecipeVariation {
  id: string;
  name: string;
  modifiedIngredients: Ingredient[];
  bonusEffects: string[];
}

interface CookingTechnique {
  id: string;
  name: string;
  description: string;
  difficultyModifier: number;
  qualityBonus: number;
}

interface QualityFactor {
  name: string;
  weight: number;
  description: string;
}

interface EquipmentBonus {
  type: 'speed' | 'quality' | 'durability' | 'experience' | 'special';
  value: number;
  description: string;
}

interface Enchantment {
  id: string;
  name: string;
  effect: string;
  level: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface SetBonus {
  setName: string;
  requiredPieces: number;
  bonus: EquipmentBonus[];
}

interface SkillBonus {
  type: 'accuracy' | 'speed' | 'quality' | 'experience' | 'special';
  value: number;
  description: string;
}

interface QuestObjective {
  id: string;
  description: string;
  type: 'cook' | 'collect' | 'achieve' | 'interact';
  target: number;
  progress: number;
  completed: boolean;
}

interface ChallengeObjective {
  id: string;
  description: string;
  points: number;
  completed: boolean;
}

interface LeaderboardEntry {
  playerId: string;
  playerName: string;
  score: number;
  rank: number;
  avatar: string;
}

interface TieredReward {
  rank: number;
  rewards: Reward[];
}

interface EventCurrency {
  name: string;
  amount: number;
  icon: string;
}

interface EventShopItem {
  id: string;
  name: string;
  price: number;
  currency: 'coins' | 'gems' | 'event';
  limited: boolean;
  stock: number;
}

interface Decoration {
  id: string;
  name: string;
  type: 'kitchen' | 'dining' | 'exterior';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  effect?: string;
}

interface AccessibilitySettings {
  colorBlindSupport: boolean;
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  screenReader: boolean;
}

// 游戏逻辑接口
interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  duration: number;
  actions?: NotificationAction[];
}

interface NotificationAction {
  label: string;
  action: () => void;
  style?: 'primary' | 'secondary' | 'danger';
}

interface CookingSession {
  recipeId: string;
  startTime: Date;
  currentStep: number;
  stepScores: number[];
  totalScore: number;
  bonusMultipliers: number[];
  usedIngredients: InventoryItem[];
  equipmentUsed: Equipment[];
  skillsApplied: Skill[];
}

interface MiniGameData {
  type: 'timing' | 'rhythm' | 'precision' | 'sequence' | 'reaction';
  difficulty: number;
  duration: number;
  parameters: Record<string, any>;
  onComplete: (score: number) => void;
}

interface ParticleEffect {
  id: string;
  type: 'sparkle' | 'smoke' | 'fire' | 'water' | 'explosion' | 'stars';
  x: number;
  y: number;
  velocity: { x: number; y: number };
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface SoundEffect {
  id: string;
  type: 'chop' | 'sizzle' | 'boil' | 'ding' | 'success' | 'failure' | 'ambient';
  volume: number;
  duration: number;
  loop: boolean;
}

interface FlashEffect {
  color: string;
  intensity: number;
  duration: number;
}

interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  fontSize: number;
  velocity: { x: number; y: number };
  life: number;
  maxLife: number;
}

type Season = 'spring' | 'summer' | 'autumn' | 'winter';
type StorageType = 'room' | 'refrigerated' | 'frozen' | 'special';

// 主组件
const AdvancedSystemsComplete: React.FC = () => {
  // 游戏状态管理
  const [gameState, setGameState] = useState<GameState>({
    level: 1,
    experience: 0,
    coins: 1000,
    gems: 50,
    energy: 100,
    maxEnergy: 100,
    reputation: 0,
    achievements: [],
    unlockedRecipes: [],
    inventory: [],
    equipment: [],
    skills: [],
    dailyTasks: [],
    playerStats: {
      totalCookingTime: 0,
      dishesCooked: 0,
      perfectCooks: 0,
      customersServed: 0,
      totalEarnings: 0,
      highestCombo: 0,
      favoriteRecipe: '',
      cookingStreak: 0,
      lastPlayDate: new Date(),
      totalPlayTime: 0,
      achievementsUnlocked: 0,
      recipesDiscovered: 0,
      skillPointsEarned: 0,
      questsCompleted: 0
    },
    gameSettings: {
      soundEnabled: true,
      musicEnabled: true,
      soundVolume: 80,
      musicVolume: 60,
      vibrationEnabled: true,
      notificationsEnabled: true,
      autoSave: true,
      difficulty: 'normal',
      language: 'zh-CN',
      theme: 'cyberpunk',
      accessibility: {
        colorBlindSupport: false,
        highContrast: false,
        largeText: false,
        reducedMotion: false,
        screenReader: false
      }
    }
  });

  // UI状态管理
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const [showQuests, setShowQuests] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showEventDetails, setShowEventDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // 游戏逻辑状态
  const [currentCookingSession, setCurrentCookingSession] = useState<CookingSession | null>(null);
  const [miniGameActive, setMiniGameActive] = useState(false);
  const [currentMiniGame, setCurrentMiniGame] = useState<MiniGameData | null>(null);
  const [cookingTimer, setCookingTimer] = useState(0);
  const [qualityScore, setQualityScore] = useState(0);
  const [comboMultiplier, setComboMultiplier] = useState(1);
  const [perfectStreak, setPerfectStreak] = useState(0);

  // 动画和效果状态
  const [particleEffects, setParticleEffects] = useState<ParticleEffect[]>([]);
  const [soundEffects, setSoundEffects] = useState<SoundEffect[]>([]);
  const [screenShake, setScreenShake] = useState(false);
  const [flashEffect, setFlashEffect] = useState<FlashEffect | null>(null);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);

  // 引用和定时器
  const gameLoopRef = useRef<number>();
  const audioContextRef = useRef<AudioContext>();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  // 初始化游戏数据
  useEffect(() => {
    initializeGameData();
    startGameLoop();
    
    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // 初始化游戏数据
  const initializeGameData = useCallback(() => {
    // 初始化成就系统
    const initialAchievements: Achievement[] = [
      {
        id: 'first_cook',
        name: '初次下厨',
        description: '完成你的第一道菜',
        icon: 'chef-hat',
        rarity: 'common',
        progress: 0,
        maxProgress: 1,
        completed: false,
        reward: { type: 'coins', amount: 100 },
        category: 'cooking'
      },
      {
        id: 'perfect_timing',
        name: '完美时机',
        description: '在时机游戏中获得完美评分',
        icon: 'target',
        rarity: 'rare',
        progress: 0,
        maxProgress: 1,
        completed: false,
        reward: { type: 'gems', amount: 10 },
        category: 'mastery'
      },
      {
        id: 'speed_demon',
        name: '速度恶魔',
        description: '在30秒内完成一道菜',
        icon: 'zap',
        rarity: 'epic',
        progress: 0,
        maxProgress: 1,
        completed: false,
        reward: { type: 'experience', amount: 500 },
        category: 'cooking'
      }
    ];

    // 初始化基础菜谱
    const initialRecipes: Recipe[] = [
      {
        id: 'basic_fried_rice',
        name: '基础炒饭',
        description: '简单易学的经典炒饭',
        difficulty: 1,
        cookingTime: 180,
        ingredients: [
          {
            id: 'rice',
            name: '米饭',
            type: 'grain',
            quality: 'basic',
            quantity: 1,
            price: 5,
            nutritionBonus: 10,
            flavorProfile: { sweet: 1, salty: 0, sour: 0, bitter: 0, umami: 2, spicy: 0 },
            origin: '本地',
            seasonality: ['spring', 'summer', 'autumn', 'winter'],
            storageRequirement: 'room'
          },
          {
            id: 'egg',
            name: '鸡蛋',
            type: 'protein',
            quality: 'fresh',
            quantity: 2,
            price: 8,
            nutritionBonus: 15,
            flavorProfile: { sweet: 0, salty: 1, sour: 0, bitter: 0, umami: 3, spicy: 0 },
            origin: '农场',
            seasonality: ['spring', 'summer', 'autumn', 'winter'],
            storageRequirement: 'refrigerated'
          }
        ],
        steps: [
          {
            id: 'prep_ingredients',
            type: 'prep',
            name: '准备食材',
            description: '切好所有食材',
            duration: 30,
            difficulty: 1,
            minigameType: 'timing',
            requiredTools: ['knife'],
            techniques: [
              {
                id: 'basic_cutting',
                name: '基础切法',
                description: '均匀切块',
                difficultyModifier: 0,
                qualityBonus: 5
              }
            ],
            qualityFactors: [
              {
                name: '切块均匀度',
                weight: 0.4,
                description: '食材切得越均匀，口感越好'
              },
              {
                name: '切割速度',
                weight: 0.3,
                description: '适当的速度保持食材新鲜'
              },
              {
                name: '刀工技巧',
                weight: 0.3,
                description: '熟练的刀工提升整体品质'
              }
            ],
            tips: ['保持刀具锋利', '切块大小要一致', '注意手指安全']
          }
        ],
        nutritionValue: 25,
        sellPrice: 50,
        experienceReward: 100,
        category: 'main',
        cuisine: 'chinese',
        unlockRequirement: { type: 'level', value: 1 },
        masteryCriteria: {
          perfectCooks: 5,
          timeLimit: 120,
          qualityThreshold: 90
        },
        variations: []
      }
    ];

    // 初始化基础装备
    const initialEquipment: Equipment[] = [
      {
        id: 'basic_knife',
        name: '基础菜刀',
        type: 'knife',
        rarity: 'common',
        level: 1,
        durability: 100,
        maxDurability: 100,
        bonuses: [
          {
            type: 'speed',
            value: 5,
            description: '切菜速度提升5%'
          }
        ],
        upgradeLevel: 0,
        maxUpgradeLevel: 5,
        enchantments: []
      }
    ];

    // 初始化基础技能
    const initialSkills: Skill[] = [
      {
        id: 'basic_cutting',
        name: '基础刀工',
        category: 'cutting',
        level: 1,
        experience: 0,
        maxLevel: 10,
        bonuses: [
          {
            type: 'accuracy',
            value: 10,
            description: '切菜精确度提升10%'
          }
        ],
        prerequisites: [],
        masteryReward: { type: 'coins', amount: 500 }
      }
    ];

    // 更新游戏状态
    setGameState(prev => ({
      ...prev,
      achievements: initialAchievements,
      unlockedRecipes: initialRecipes,
      equipment: initialEquipment,
      skills: initialSkills
    }));
  }, []);

  // 游戏主循环
  const startGameLoop = useCallback(() => {
    gameLoopRef.current = window.setInterval(() => {
      // 更新粒子效果
      setParticleEffects(prev => prev.filter(particle => {
        particle.life -= 1;
        particle.x += particle.velocity.x;
        particle.y += particle.velocity.y;
        return particle.life > 0;
      }));

      // 更新浮动文字
      setFloatingTexts(prev => prev.filter(text => {
        text.life -= 1;
        text.x += text.velocity.x;
        text.y += text.velocity.y;
        return text.life > 0;
      }));

      // 更新能量恢复
      setGameState(prev => ({
        ...prev,
        energy: Math.min(prev.maxEnergy, prev.energy + 1)
      }));
    }, 1000);
  }, []);

  // 渲染主界面
  const renderMainInterface = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
        {/* 顶部状态栏 */}
        <div className="bg-black/50 backdrop-blur-sm border-b border-cyan-500/30 p-4">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-yellow-400" />
                <span className="text-xl font-bold">等级 {gameState.level}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-400" />
                <Progress value={(gameState.experience % 1000) / 10} className="w-32" />
                <span className="text-sm">{gameState.experience}/1000</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-400" />
                <span className="font-bold">{gameState.coins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Gem className="w-5 h-5 text-purple-400" />
                <span className="font-bold">{gameState.gems}</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-400" />
                <Progress value={(gameState.energy / gameState.maxEnergy) * 100} className="w-24" />
                <span className="text-sm">{gameState.energy}/{gameState.maxEnergy}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 主要内容区域 */}
        <div className="max-w-7xl mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6 bg-black/30 backdrop-blur-sm">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Home className="w-4 h-4" />
                总览
              </TabsTrigger>
              <TabsTrigger value="cooking" className="flex items-center gap-2">
                <ChefHat className="w-4 h-4" />
                烹饪
              </TabsTrigger>
              <TabsTrigger value="recipes" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                菜谱
              </TabsTrigger>
              <TabsTrigger value="inventory" className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                库存
              </TabsTrigger>
              <TabsTrigger value="achievements" className="flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                成就
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                设置
              </TabsTrigger>
            </TabsList>

            {/* 总览页面 */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* 玩家统计卡片 */}
                <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-cyan-400">
                      <TrendingUp className="w-5 h-5" />
                      玩家统计
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>制作菜品：</span>
                      <span className="font-bold text-yellow-400">{gameState.playerStats.dishesCooked}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>完美烹饪：</span>
                      <span className="font-bold text-green-400">{gameState.playerStats.perfectCooks}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>总收入：</span>
                      <span className="font-bold text-yellow-400">{gameState.playerStats.totalEarnings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>最高连击：</span>
                      <span className="font-bold text-red-400">{gameState.playerStats.highestCombo}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* 每日任务卡片 */}
                <Card className="bg-black/30 backdrop-blur-sm border-green-500/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-400">
                      <Calendar className="w-5 h-5" />
                      每日任务
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {gameState.dailyTasks.length === 0 ? (
                      <p className="text-gray-400 text-center py-4">暂无每日任务</p>
                    ) : (
                      gameState.dailyTasks.map(task => (
                        <div key={task.id} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">{task.name}</span>
                            <Badge variant={task.completed ? "default" : "secondary"}>
                              {task.completed ? "已完成" : `${task.progress}/${task.target}`}
                            </Badge>
                          </div>
                          <Progress value={(task.progress / task.target) * 100} className="h-2" />
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>

                {/* 最近成就卡片 */}
                <Card className="bg-black/30 backdrop-blur-sm border-purple-500/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-purple-400">
                      <Award className="w-5 h-5" />
                      最近成就
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {gameState.achievements.filter(a => a.completed).slice(-3).map(achievement => (
                      <div key={achievement.id} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          achievement.rarity === 'legendary' ? 'bg-yellow-500' :
                          achievement.rarity === 'epic' ? 'bg-purple-500' :
                          achievement.rarity === 'rare' ? 'bg-blue-500' : 'bg-gray-500'
                        }`}>
                          <Trophy className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{achievement.name}</div>
                          <div className="text-xs text-gray-400">{achievement.description}</div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* 烹饪页面 */}
            <TabsContent value="cooking" className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-cyan-400 mb-4">赛博厨房</h2>
                <p className="text-gray-400 mb-8">在这里开始你的烹饪之旅</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gameState.unlockedRecipes.map(recipe => (
                  <Card key={recipe.id} className="bg-black/30 backdrop-blur-sm border-cyan-500/30 hover:border-cyan-400 transition-colors cursor-pointer">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="text-cyan-400">{recipe.name}</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: recipe.difficulty }, (_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-300 text-sm">{recipe.description}</p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span>{Math.floor(recipe.cookingTime / 60)}分钟</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Coins className="w-4 h-4 text-yellow-400" />
                          <span>{recipe.sellPrice}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-gray-300">所需食材：</h4>
                        <div className="flex flex-wrap gap-1">
                          {recipe.ingredients.map(ingredient => (
                            <Badge key={ingredient.id} variant="secondary" className="text-xs">
                              {ingredient.name} x{ingredient.quantity}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button 
                        className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                        onClick={() => {
                          setSelectedRecipe(recipe);
                          // 这里可以添加开始烹饪的逻辑
                        }}
                      >
                        <ChefHat className="w-4 h-4 mr-2" />
                        开始烹饪
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* 菜谱页面 */}
            <TabsContent value="recipes" className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-green-400 mb-4">菜谱大全</h2>
                <p className="text-gray-400 mb-8">探索各种美味菜谱</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {gameState.unlockedRecipes.map(recipe => (
                  <Card key={recipe.id} className="bg-black/30 backdrop-blur-sm border-green-500/30">
                    <CardContent className="p-4">
                      <h3 className="font-bold text-green-400 mb-2">{recipe.name}</h3>
                      <p className="text-xs text-gray-400 mb-3">{recipe.description}</p>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-yellow-400">难度: {recipe.difficulty}</span>
                        <span className="text-blue-400">{recipe.cuisine}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* 库存页面 */}
            <TabsContent value="inventory" className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-orange-400 mb-4">库存管理</h2>
                <p className="text-gray-400 mb-8">管理你的食材和装备</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 食材库存 */}
                <Card className="bg-black/30 backdrop-blur-sm border-orange-500/30">
                  <CardHeader>
                    <CardTitle className="text-orange-400">食材库存</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {gameState.inventory.length === 0 ? (
                      <p className="text-gray-400 text-center py-8">库存为空</p>
                    ) : (
                      <div className="space-y-2">
                        {gameState.inventory.map(item => (
                          <div key={item.id} className="flex justify-between items-center p-2 bg-gray-800/50 rounded">
                            <span>{item.itemId}</span>
                            <span className="text-yellow-400">x{item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* 装备库存 */}
                <Card className="bg-black/30 backdrop-blur-sm border-orange-500/30">
                  <CardHeader>
                    <CardTitle className="text-orange-400">装备</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {gameState.equipment.map(equipment => (
                        <div key={equipment.id} className="p-3 bg-gray-800/50 rounded">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold">{equipment.name}</span>
                            <Badge variant={equipment.rarity === 'legendary' ? 'default' : 'secondary'}>
                              {equipment.rarity}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-400">
                            等级 {equipment.level} | 耐久度 {equipment.durability}/{equipment.maxDurability}
                          </div>
                          <div className="mt-2">
                            {equipment.bonuses.map((bonus, index) => (
                              <div key={index} className="text-xs text-green-400">
                                {bonus.description}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* 成就页面 */}
            <TabsContent value="achievements" className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-purple-400 mb-4">成就系统</h2>
                <p className="text-gray-400 mb-8">展示你的烹饪成就</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gameState.achievements.map(achievement => (
                  <Card key={achievement.id} className={`bg-black/30 backdrop-blur-sm border transition-colors ${
                    achievement.completed 
                      ? 'border-purple-500/50 bg-purple-900/20' 
                      : 'border-gray-600/30'
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          achievement.completed
                            ? achievement.rarity === 'legendary' ? 'bg-yellow-500' :
                              achievement.rarity === 'epic' ? 'bg-purple-500' :
                              achievement.rarity === 'rare' ? 'bg-blue-500' : 'bg-green-500'
                            : 'bg-gray-600'
                        }`}>
                          <Trophy className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className={`font-bold ${achievement.completed ? 'text-purple-400' : 'text-gray-400'}`}>
                            {achievement.name}
                          </h3>
                          <Badge variant={achievement.completed ? 'default' : 'secondary'} className="text-xs">
                            {achievement.rarity}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-300 mb-3">{achievement.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>进度</span>
                          <span>{achievement.progress}/{achievement.maxProgress}</span>
                        </div>
                        <Progress 
                          value={(achievement.progress / achievement.maxProgress) * 100} 
                          className="h-2"
                        />
                      </div>

                      {achievement.completed && (
                        <div className="mt-3 p-2 bg-green-900/30 rounded text-xs text-green-400">
                          奖励: {achievement.reward.type} +{achievement.reward.amount}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* 设置页面 */}
            <TabsContent value="settings" className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-400 mb-4">游戏设置</h2>
                <p className="text-gray-400 mb-8">自定义你的游戏体验</p>
              </div>

              <div className="max-w-2xl mx-auto space-y-6">
                <Card className="bg-black/30 backdrop-blur-sm border-gray-500/30">
                  <CardHeader>
                    <CardTitle className="text-gray-400">音频设置</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>音效</span>
                      <Button
                        variant={gameState.gameSettings.soundEnabled ? "default" : "secondary"}
                        size="sm"
                        onClick={() => setGameState(prev => ({
                          ...prev,
                          gameSettings: {
                            ...prev.gameSettings,
                            soundEnabled: !prev.gameSettings.soundEnabled
                          }
                        }))}
                      >
                        {gameState.gameSettings.soundEnabled ? "开启" : "关闭"}
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span>背景音乐</span>
                      <Button
                        variant={gameState.gameSettings.musicEnabled ? "default" : "secondary"}
                        size="sm"
                        onClick={() => setGameState(prev => ({
                          ...prev,
                          gameSettings: {
                            ...prev.gameSettings,
                            musicEnabled: !prev.gameSettings.musicEnabled
                          }
                        }))}
                      >
                        {gameState.gameSettings.musicEnabled ? "开启" : "关闭"}
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>音效音量</span>
                        <span>{gameState.gameSettings.soundVolume}%</span>
                      </div>
                      <Progress value={gameState.gameSettings.soundVolume} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>音乐音量</span>
                        <span>{gameState.gameSettings.musicVolume}%</span>
                      </div>
                      <Progress value={gameState.gameSettings.musicVolume} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black/30 backdrop-blur-sm border-gray-500/30">
                  <CardHeader>
                    <CardTitle className="text-gray-400">游戏设置</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>难度</span>
                      <Badge variant="secondary">{gameState.gameSettings.difficulty}</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span>自动保存</span>
                      <Button
                        variant={gameState.gameSettings.autoSave ? "default" : "secondary"}
                        size="sm"
                        onClick={() => setGameState(prev => ({
                          ...prev,
                          gameSettings: {
                            ...prev.gameSettings,
                            autoSave: !prev.gameSettings.autoSave
                          }
                        }))}
                      >
                        {gameState.gameSettings.autoSave ? "开启" : "关闭"}
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span>通知</span>
                      <Button
                        variant={gameState.gameSettings.notificationsEnabled ? "default" : "secondary"}
                        size="sm"
                        onClick={() => setGameState(prev => ({
                          ...prev,
                          gameSettings: {
                            ...prev.gameSettings,
                            notificationsEnabled: !prev.gameSettings.notificationsEnabled
                          }
                        }))}
                      >
                        {gameState.gameSettings.notificationsEnabled ? "开启" : "关闭"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* 通知系统 */}
        <div className="fixed top-20 right-4 space-y-2 z-50">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`p-4 rounded-lg backdrop-blur-sm border max-w-sm animate-in slide-in-from-right ${
                notification.type === 'success' ? 'bg-green-900/80 border-green-500' :
                notification.type === 'warning' ? 'bg-yellow-900/80 border-yellow-500' :
                notification.type === 'error' ? 'bg-red-900/80 border-red-500' :
                'bg-blue-900/80 border-blue-500'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  {notification.type === 'success' && <CheckCircle className="w-5 h-5 text-green-400" />}
                  {notification.type === 'warning' && <AlertCircle className="w-5 h-5 text-yellow-400" />}
                  {notification.type === 'error' && <XCircle className="w-5 h-5 text-red-400" />}
                  {notification.type === 'info' && <Info className="w-5 h-5 text-blue-400" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{notification.title}</h4>
                  <p className="text-xs text-gray-300 mt-1">{notification.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 粒子效果画布 */}
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-40"
          width={typeof window !== 'undefined' ? window.innerWidth : 1920}
          height={typeof window !== 'undefined' ? window.innerHeight : 1080}
        />

        {/* 屏幕效果 */}
        {screenShake && (
          <div className="fixed inset-0 animate-pulse bg-white/10 pointer-events-none z-30" />
        )}
        
        {flashEffect && (
          <div 
            className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-300"
            style={{
              backgroundColor: flashEffect.color,
              opacity: flashEffect.intensity
            }}
          />
        )}
      </div>
    );
  };

  return renderMainInterface();
};

export default AdvancedSystemsComplete;
