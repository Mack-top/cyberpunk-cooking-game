import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import CyberEnhancementSystem from './cyber-enhancement-system'
import { QuantumLaboratory } from './quantum-laboratory'

// 导入新模块化组件
import RechargeCenter from './advanced/RechargeCenter'
import EventsCenter from './advanced/EventsCenter'
import CharacterManagement from './advanced/CharacterManagement'
import SkillTree from './advanced/SkillTree'
import BlackMarket from './advanced/BlackMarket'
import MarketPrices from './advanced/MarketPrices'
import IntercomChannel from './advanced/IntercomChannel'

import advancedData from '../data/db/advanced_systems.json';

interface ChatMessage {
  channelId: string;
  senderId: string;
  senderType: "SYSTEM" | "PLAYER" | "NPC" | "MONSTER";
  senderName: string;
  message: string;
  timestamp: string;
}

interface Talent {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  description: string;
}

interface AdvancedSkill {
  id: string;
  name: string;
  level: number;
  exp: number;
  next_level_exp: number;
  icon: string;
}

// 使用外部数据作为初始状态
const INITIAL_MOCK_DATA = advancedData;


import { useUser } from '../contexts/UserContext';

import { CyberDialog } from '@/shared/ui/CyberDialog';

export function AdvancedSystems({ onNavigate }: { onNavigate: (screen: 'game' | 'cooking' | 'recipe' | 'advanced') => void }) {
  const { activeUser, gameStats, updateStats } = useUser();
  const [activeTab, setActiveTab] = useState("cyber");
  const [dialogState, setDialogState] = useState<{
    open: boolean;
    title: string;
    description: string;
    variant: 'info' | 'success' | 'warning' | 'danger';
  }>({
    open: false,
    title: '',
    description: '',
    variant: 'info'
  });

  // 合并用户信息与统计数据为统一的 Character 对象
  const character = {
    ...gameStats,
    id: activeUser.id,
    name: activeUser.name,
    avatar: activeUser.avatar,
    next_level_exp: gameStats.next_level_exp || 15000 // 提供默认值
  };

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_MOCK_DATA.chatMessages as ChatMessage[]);
  const [selectedChannel, setSelectedChannel] = useState("general");
  const [messageInput, setMessageInput] = useState("");
  const [skills] = useState(character.skills);
  const [blackMarketItems, setBlackMarketItems] = useState(INITIAL_MOCK_DATA.blackMarket);

  // --- 动作处理器 ---

  const handlePurchasePackage = (pkgId: string) => {
    const pkg = INITIAL_MOCK_DATA.rechargePackages.find(p => p.id === pkgId);
    if (pkg) {
      updateStats({
        quantumCoins: gameStats.quantumCoins + pkg.credits,
      });
      setDialogState({
        open: true,
        title: '交易完成',
        description: `充值成功！已将 ${pkg.credits} 信用点注入您的账户。协议哈希已生成。`,
        variant: 'success'
      });
    }
  };

  const handleApplyToEvent = (eventId: string) => {
    setDialogState({
      open: true,
      title: '申请已提交',
      description: `已申请加入活动协议 [${eventId}]. 系统正在进行神经适应性验证...`,
      variant: 'info'
    });
  };

  const handleUpgradeAttribute = (attr: 'strength' | 'agility' | 'intelligence' | 'constitution') => {
    const attrs = gameStats.attributes || { strength: 1, agility: 1, intelligence: 1, constitution: 1, available_points: 0 };
    if (attrs.available_points > 0) {
      updateStats({
        attributes: {
          ...attrs,
          [attr]: (attrs[attr] || 1) + 1,
          available_points: attrs.available_points - 1
        }
      });
    }
  };

  const handleUpgradeTalent = (talentId: string) => {
    // 处理天赋升级并保存
    const talents: Talent[] = (gameStats as { talents: Talent[] }).talents || [];
    updateStats({
      talents: talents.map((t: Talent) =>
        t.id === talentId && t.level < t.maxLevel ? { ...t, level: t.level + 1 } : t
      )
    });
  };

  const handleUpgradeSkill = (skillId: string) => {
    const currentSkills = gameStats.skills || [];
    const updatedSkills = currentSkills.map((s: AdvancedSkill) => {
      if (s.id === skillId) {
        const newExp = s.exp + 100;
        if (newExp >= s.next_level_exp) {
          return { ...s, level: s.level + 1, exp: newExp - s.next_level_exp, next_level_exp: s.next_level_exp + 200 };
        }
        return { ...s, exp: newExp };
      }
      return s;
    });
    updateStats({ skills: updatedSkills });
  };

  const handleBlackMarketPurchase = (itemId: string) => {
    const item = blackMarketItems.find(i => i.id === itemId);
    if (item) {
      if (gameStats.quantumCoins >= item.price && item.stock > 0) {
        updateStats({ quantumCoins: gameStats.quantumCoins - item.price });
        setBlackMarketItems(prev => prev.map(i =>
          i.id === itemId ? { ...i, stock: i.stock - 1 } : i
        ));
        setDialogState({
          open: true,
          title: '黑市交易成功',
          description: `成功从黑市获取 [${item.name}]. 交易记录已清除。`,
          variant: 'success'
        });
      } else {
        setDialogState({
          open: true,
          title: '交易失败',
          description: "信用点不足或商品已售罄。请核对您的资产。",
          variant: 'danger'
        });
      }
    }
  };

  const handleSendMessage = (msg: string) => {
    if (!msg.trim()) return;
    const newMessage: ChatMessage = {
      channelId: selectedChannel,
      senderId: character.id,
      senderType: 'PLAYER',
      senderName: character.name,
      message: msg,
      timestamp: new Date().toISOString()
    };
    setChatMessages(prev => [...prev, newMessage]);
    setMessageInput("");
  };

  return (
    <div className="min-h-screen bg-black bg-opacity-90 text-white p-4">
      <div className="container mx-auto">
        {/* 头部状态条 (核心设计优化) */}
        <header className="mb-6 bg-gray-900/50 backdrop-blur-md p-4 rounded-lg border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.1)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="h-12 w-12 border-2 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  <AvatarImage src="https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=100" />
                  <AvatarFallback className="bg-black text-cyan-400">NC</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 bg-cyan-500 text-black text-[10px] font-black px-1 rounded-sm">LV.{character.level}</div>
              </div>
              <div>
                <h1 className="text-xl font-black text-white uppercase tracking-wider">{character.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-24 bg-gray-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full" style={{ width: `${(character.exp / character.next_level_exp) * 100}%` }} />
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono italic">SYNC: 84.5%</span>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <StatusDisplay label="信用点" value={character.credits} color="text-yellow-400" />
              <StatusDisplay label="量子核心" value={character.gems} color="text-cyan-400" />
              <StatusDisplay label="VIP加密等级" value={`ENCRYPTION-LV.${character.vip_status.level}`} color="text-purple-400" />
            </div>
          </div>
        </header>

        {/* 导航标签页 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-5 md:grid-cols-9 h-auto mb-6 bg-gray-900/80 border border-white/5 p-1 rounded-none">
            <TabTrigger value="cyber" label="机体改造" activeColor="bg-purple-600" />
            <TabTrigger value="quantum" label="量子实验" activeColor="bg-blue-600" />
            <TabTrigger value="recharge" label="充值中心" activeColor="bg-fuchsia-900" />
            <TabTrigger value="events" label="精彩活动" activeColor="bg-indigo-900" />
            <TabTrigger value="character" label="角色信息" activeColor="bg-emerald-900" />
            <TabTrigger value="skills" label="技能天赋" activeColor="bg-amber-900" />
            <TabTrigger value="blackmarket" label="地下黑市" activeColor="bg-rose-900" />
            <TabTrigger value="prices" label="市场行情" activeColor="bg-orange-900" />
            <TabTrigger value="chat" label="互动频道" activeColor="bg-cyan-900" />
          </TabsList>

          {/* 页面内容 - 使用模块化组件 */}
          <div className="min-h-[600px]">
            <TabsContent value="cyber" className="mt-0">
              <CyberEnhancementSystem onNavigate={onNavigate as (screen: string) => void} />
            </TabsContent>

            <TabsContent value="quantum" className="mt-0">
              <QuantumLaboratory onNavigate={onNavigate as (screen: string) => void} />
            </TabsContent>

            <TabsContent value="recharge" className="mt-0">
              <RechargeCenter
                packages={INITIAL_MOCK_DATA.rechargePackages}
                onPurchase={handlePurchasePackage}
              />
            </TabsContent>

            <TabsContent value="events" className="mt-0">
              <EventsCenter
                events={INITIAL_MOCK_DATA.activeEvents}
                onParticipate={handleApplyToEvent}
              />
            </TabsContent>

            <TabsContent value="character" className="mt-0">
              <CharacterManagement
                character={character}
                onUpgradeAttribute={handleUpgradeAttribute}
                onUpgradeTalent={handleUpgradeTalent}
              />
            </TabsContent>

            <TabsContent value="skills" className="mt-0">
              <SkillTree
                skills={skills}
                onUpgradeSkill={handleUpgradeSkill}
              />
            </TabsContent>

            <TabsContent value="blackmarket" className="mt-0">
              <BlackMarket
                items={blackMarketItems}
                onPurchase={handleBlackMarketPurchase}
              />
            </TabsContent>

            <TabsContent value="prices" className="mt-0">
              <MarketPrices priceHistory={INITIAL_MOCK_DATA.priceHistory} />
            </TabsContent>

            <TabsContent value="chat" className="mt-0">
              <IntercomChannel
                channels={INITIAL_MOCK_DATA.chatChannels}
                messages={chatMessages}
                selectedChannel={selectedChannel}
                onChannelSelect={setSelectedChannel}
                onSendMessage={handleSendMessage}
                messageInput={messageInput}
                setMessageInput={setMessageInput}
              />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* 赛博弹窗挂载点 */}
      <CyberDialog
        open={dialogState.open}
        onOpenChange={(open) => setDialogState(prev => ({ ...prev, open }))}
        title={dialogState.title}
        description={dialogState.description}
        variant={dialogState.variant}
        confirmText="Acknowledged"
        onConfirm={() => { }}
      />
    </div>
  )
}

// --- 辅助迷你组件 ---

const StatusDisplay = ({ label, value, color }: { label: string, value: string | number, color: string }) => (
  <div className="text-right group">
    <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">{label}</p>
    <p className={`text-sm font-black font-mono ${color} group-hover:scale-110 transition-transform origin-right`}>
      {typeof value === 'number' ? value.toLocaleString() : value}
    </p>
  </div>
);

const TabTrigger = ({ value, label, activeColor }: { value: string, label: string, activeColor: string }) => (
  <TabsTrigger
    value={value}
    className={`
      data-[state=active]:${activeColor} data-[state=active]:text-white
      text-[10px] md:text-xs py-2 rounded-none border-x border-transparent
      hover:bg-white/5 transition-all uppercase font-bold tracking-tighter
    `}
  >
    {label}
  </TabsTrigger>
);

export default AdvancedSystems;
