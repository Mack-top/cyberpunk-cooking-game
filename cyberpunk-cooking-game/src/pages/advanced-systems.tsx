import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Progress } from "../components/ui/progress"
import { ScrollArea } from "../components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"

// 模拟数据
const MOCK_DATA = {
  rechargePackages: [
    { id: "basic", name: "新手礼包", price: 6, credits: 1000, gems: 50, bonus_items: [{id: "health_potion", name: "生命药水", quantity: 3}], vip_days: 3, vip_level: 1 },
    { id: "standard", name: "标准礼包", price: 30, credits: 5000, gems: 300, bonus_items: [{id: "health_potion", name: "生命药水", quantity: 5}, {id: "energy_drink", name: "能量饮料", quantity: 3}], vip_days: 7, vip_level: 1 },
    { id: "premium", name: "高级礼包", price: 68, credits: 12000, gems: 800, bonus_items: [{id: "health_potion", name: "生命药水", quantity: 10}, {id: "energy_drink", name: "能量饮料", quantity: 5}, {id: "rare_ingredient", name: "稀有食材", quantity: 1}], vip_days: 15, vip_level: 2 },
    { id: "deluxe", name: "豪华礼包", price: 128, credits: 25000, gems: 2000, bonus_items: [{id: "health_potion", name: "生命药水", quantity: 20}, {id: "energy_drink", name: "能量饮料", quantity: 10}, {id: "rare_ingredient", name: "稀有食材", quantity: 3}, {id: "recipe_book", name: "稀有食谱", quantity: 1}], vip_days: 30, vip_level: 3 },
    { id: "ultimate", name: "至尊礼包", price: 328, credits: 70000, gems: 6000, bonus_items: [{id: "health_potion", name: "生命药水", quantity: 50}, {id: "energy_drink", name: "能量饮料", quantity: 30}, {id: "rare_ingredient", name: "稀有食材", quantity: 10}, {id: "recipe_book", name: "稀有食谱", quantity: 3}, {id: "legendary_spatula", name: "传说铲子", quantity: 1}], vip_days: 90, vip_level: 4 },
  ],
  activeEvents: [
    { id: "SUMMER_FESTIVAL", name: "夏日狂欢节", description: "在炎炎夏日，参加各种清凉活动，获取限定奖励！", startTime: "2025-08-15T00:00:00Z", endTime: "2025-08-22T00:00:00Z", rewards: ["夏日清凉饮料", "沙滩烧烤配方", "霓虹泳装"] },
    { id: "MONDAY_MADNESS", name: "疯狂星期一", description: "每周一，所有商店商品9折优惠！", startTime: "2025-08-17T00:00:00Z", endTime: "2025-08-18T00:00:00Z", rewards: ["折扣券", "幸运币"] },
  ],
  character: {
    id: "player123",
    name: "夜城厨神",
    level: 25,
    exp: 12500,
    next_level_exp: 15000,
    credits: 8750,
    gems: 350,
    vip_status: { level: 2, endDate: "2025-09-15T00:00:00Z" },
    attributes: {
      strength: 15,
      agility: 22,
      intelligence: 18,
      constitution: 20,
      available_points: 3
    },
    talents: [
      { id: "quick_hands", name: "快手", level: 2, maxLevel: 3, description: "提高切菜和装盘速度" },
      { id: "iron_stomach", name: "铁胃", level: 1, maxLevel: 3, description: "增加食物恢复效果" },
      { id: "haggler", name: "讨价还价", level: 3, maxLevel: 3, description: "商店购买价格降低" }
    ]
  },
  skills: [
    { id: "cooking", name: "烹饪", level: 8, exp: 750, next_level_exp: 1000, icon: "🍳" },
    { id: "combat", name: "战斗", level: 6, exp: 450, next_level_exp: 800, icon: "⚔️" },
    { id: "social", name: "社交", level: 4, exp: 200, next_level_exp: 500, icon: "🗣️" },
    { id: "exploration", name: "探索", level: 5, exp: 350, next_level_exp: 600, icon: "🧭" }
  ],
  blackMarket: [
    { id: "bm001", name: "改装义肢", price: 15000, description: "增加力量和敏捷", rarity: "稀有", stock: 1, requirements: { vip: 2 } },
    { id: "bm002", name: "黑客芯片", price: 8000, description: "提高智力和黑客能力", rarity: "稀有", stock: 2, requirements: { reputation: "中立" } },
    { id: "bm003", name: "禁忌食谱", price: 12000, description: "解锁特殊菜谱", rarity: "史诗", stock: 1, requirements: { vip: 3 } },
    { id: "bm004", name: "地下格斗场通行证", price: 5000, description: "参加高奖励战斗", rarity: "普通", stock: 5, requirements: {} }
  ],
  priceHistory: {
    "rare_ingredient": [
      { date: "08-10", price: 1200 },
      { date: "08-11", price: 1250 },
      { date: "08-12", price: 1300 },
      { date: "08-13", price: 1180 },
      { date: "08-14", price: 1220 },
      { date: "08-15", price: 1350 },
      { date: "08-16", price: 1400 },
      { date: "08-17", price: 1450 }
    ]
  },
  chatMessages: [
    { channelId: "general", senderId: "system", senderType: "SYSTEM", senderName: "系统", message: "欢迎来到夜城聊天室！请遵守聊天规则。", timestamp: "2025-08-17T08:00:00Z" },
    { channelId: "general", senderId: "player123", senderType: "PLAYER", senderName: "夜城厨神", message: "有人知道哪里可以买到稀有食材吗？", timestamp: "2025-08-17T08:05:00Z" },
    { channelId: "general", senderId: "npc001", senderType: "NPC", senderName: "黑市商人", message: "我这里有你需要的一切，但价格不菲...", timestamp: "2025-08-17T08:07:00Z" },
    { channelId: "general", senderId: "player456", senderType: "PLAYER", senderName: "赛博猎手", message: "小心点，那家伙的东西质量参差不齐。", timestamp: "2025-08-17T08:10:00Z" },
    { channelId: "general", senderId: "monster001", senderType: "MONSTER", senderName: "变异老鼠", message: "*吱吱* 我知道下水道有好东西 *吱吱*", timestamp: "2025-08-17T08:15:00Z" }
  ],
  chatChannels: [
    { id: "general", name: "综合", icon: "💬" },
    { id: "trade", name: "交易", icon: "💰" },
    { id: "guild", name: "帮派", icon: "👥" },
    { id: "world", name: "世界", icon: "🌎" }
  ]
};

export function AdvancedSystems({ onNavigate }: { onNavigate: (screen: 'game' | 'cooking' | 'recipe' | 'advanced') => void }) {
  const [activeTab, setActiveTab] = useState("recharge");
  const [selectedChannel, setSelectedChannel] = useState("general");
  const [chatMessage, setChatMessage] = useState("");
  
  // 模拟发送消息
  const sendMessage = () => {
    if (chatMessage.trim()) {
      alert(`消息已发送到${selectedChannel}频道: ${chatMessage}`);
      setChatMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-black bg-opacity-90 text-white p-4">
      <div className="container mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-center mb-2 text-cyan-400 font-mono">夜城高级系统</h1>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src="https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=100" />
                <AvatarFallback>NC</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{MOCK_DATA.character.name}</p>
                <p className="text-xs text-gray-400">等级 {MOCK_DATA.character.level}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-right">
                <p className="text-xs text-gray-400">信用点</p>
                <p className="text-sm font-medium text-yellow-400">{MOCK_DATA.character.credits}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">赛博宝石</p>
                <p className="text-sm font-medium text-cyan-400">{MOCK_DATA.character.gems}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">VIP等级</p>
                <p className="text-sm font-medium text-purple-400">{MOCK_DATA.character.vip_status.level}</p>
              </div>
            </div>
          </div>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-7 mb-4 bg-gray-900">
            <TabsTrigger value="recharge" className="data-[state=active]:bg-purple-900">充值</TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-blue-900">活动</TabsTrigger>
            <TabsTrigger value="character" className="data-[state=active]:bg-green-900">人物</TabsTrigger>
            <TabsTrigger value="skills" className="data-[state=active]:bg-yellow-900">技能</TabsTrigger>
            <TabsTrigger value="blackmarket" className="data-[state=active]:bg-red-900">黑市</TabsTrigger>
            <TabsTrigger value="prices" className="data-[state=active]:bg-orange-900">价格</TabsTrigger>
            <TabsTrigger value="chat" className="data-[state=active]:bg-cyan-900">聊天</TabsTrigger>
          </TabsList>

          {/* 充值系统 */}
          <TabsContent value="recharge" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MOCK_DATA.rechargePackages.map((pkg) => (
                <Card key={pkg.id} className="bg-gray-900 border-purple-500 border">
                  <CardHeader>
                    <CardTitle className="flex justify-between">
                      <span>{pkg.name}</span>
                      <Badge variant="outline" className="bg-purple-900 text-white">¥{pkg.price}</Badge>
                    </CardTitle>
                    <CardDescription className="text-gray-400">VIP {pkg.vip_level} · {pkg.vip_days} 天</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span>信用点</span>
                        <span className="text-yellow-400">{pkg.credits}</span>
                      </li>
                      <li className="flex justify-between">
                        <span>赛博宝石</span>
                        <span className="text-cyan-400">{pkg.gems}</span>
                      </li>
                      {pkg.bonus_items.map((item) => (
                        <li key={item.id} className="flex justify-between">
                          <span>{item.name}</span>
                          <span className="text-green-400">x{item.quantity}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">购买</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 活动系统 */}
          <TabsContent value="events" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_DATA.activeEvents.map((event) => (
                <Card key={event.id} className="bg-gray-900 border-blue-500 border">
                  <CardHeader>
                    <div className="flex justify-between">
                      <CardTitle>{event.name}</CardTitle>
                      <Badge variant="outline" className="bg-blue-900 text-white">
                        {new Date(event.endTime) > new Date() ? "进行中" : "已结束"}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {new Date(event.startTime).toLocaleDateString()} - {new Date(event.endTime).toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">{event.description}</p>
                    <div>
                      <h4 className="text-sm font-medium mb-2">奖励:</h4>
                      <div className="flex flex-wrap gap-2">
                        {event.rewards.map((reward, index) => (
                          <Badge key={index} variant="secondary" className="bg-blue-900/50">{reward}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">参与活动</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 人物系统 */}
          <TabsContent value="character" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-gray-900 border-green-500 border">
                <CardHeader>
                  <CardTitle>角色属性</CardTitle>
                  <CardDescription className="text-gray-400">可用点数: {MOCK_DATA.character.attributes.available_points}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>力量</span>
                      <span>{MOCK_DATA.character.attributes.strength}</span>
                    </div>
                    <div className="flex items-center">
                      <Progress value={MOCK_DATA.character.attributes.strength * 3} className="flex-grow h-2 bg-gray-700" />
                      <Button size="sm" variant="outline" className="ml-2 h-6 w-6 p-0" disabled={MOCK_DATA.character.attributes.available_points <= 0}>+</Button>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>敏捷</span>
                      <span>{MOCK_DATA.character.attributes.agility}</span>
                    </div>
                    <div className="flex items-center">
                      <Progress value={MOCK_DATA.character.attributes.agility * 3} className="flex-grow h-2 bg-gray-700" />
                      <Button size="sm" variant="outline" className="ml-2 h-6 w-6 p-0" disabled={MOCK_DATA.character.attributes.available_points <= 0}>+</Button>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>智力</span>
                      <span>{MOCK_DATA.character.attributes.intelligence}</span>
                    </div>
                    <div className="flex items-center">
                      <Progress value={MOCK_DATA.character.attributes.intelligence * 3} className="flex-grow h-2 bg-gray-700" />
                      <Button size="sm" variant="outline" className="ml-2 h-6 w-6 p-0" disabled={MOCK_DATA.character.attributes.available_points <= 0}>+</Button>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>体质</span>
                      <span>{MOCK_DATA.character.attributes.constitution}</span>
                    </div>
                    <div className="flex items-center">
                      <Progress value={MOCK_DATA.character.attributes.constitution * 3} className="flex-grow h-2 bg-gray-700" />
                      <Button size="sm" variant="outline" className="ml-2 h-6 w-6 p-0" disabled={MOCK_DATA.character.attributes.available_points <= 0}>+</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-green-500 border">
                <CardHeader>
                  <CardTitle>天赋</CardTitle>
                  <CardDescription className="text-gray-400">已解锁天赋</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {MOCK_DATA.character.talents.map((talent) => (
                    <div key={talent.id}>
                      <div className="flex justify-between mb-1">
                        <span>{talent.name}</span>
                        <span>等级 {talent.level}/{talent.maxLevel}</span>
                      </div>
                      <div className="flex items-center">
                        <Progress value={(talent.level / talent.maxLevel) * 100} className="flex-grow h-2 bg-gray-700" />
                        <Button size="sm" variant="outline" className="ml-2 h-6 w-6 p-0" disabled={talent.level >= talent.maxLevel}>+</Button>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{talent.description}</p>
                    </div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-green-600 hover:bg-green-700">解锁新天赋</Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          {/* 技能系统 */}
          <TabsContent value="skills" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_DATA.skills.map((skill) => (
                <Card key={skill.id} className="bg-gray-900 border-yellow-500 border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-2xl">{skill.icon}</span>
                      <span>{skill.name}</span>
                    </CardTitle>
                    <CardDescription className="text-gray-400">等级 {skill.level}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>经验值</span>
                        <span>{skill.exp} / {skill.next_level_exp}</span>
                      </div>
                      <Progress value={(skill.exp / skill.next_level_exp) * 100} className="h-2 bg-gray-700" />
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`h-2 rounded ${i < skill.level % 5 ? 'bg-yellow-500' : 'bg-gray-700'}`}
                        />
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-yellow-600 hover:bg-yellow-700">提升技能</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 黑市系统 */}
          <TabsContent value="blackmarket" className="space-y-4">
            <div className="bg-gray-900 p-4 rounded-lg mb-4">
              <p className="text-red-400 italic">警告：黑市交易有风险，可能会降低你在某些区域的声望。</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_DATA.blackMarket.map((item) => (
                <Card key={item.id} className="bg-gray-900 border-red-500 border">
                  <CardHeader>
                    <div className="flex justify-between">
                      <CardTitle>{item.name}</CardTitle>
                      <Badge variant="outline" className={`${item.rarity === '史诗' ? 'bg-purple-900' : item.rarity === '稀有' ? 'bg-blue-900' : 'bg-gray-700'} text-white`}>
                        {item.rarity}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">库存: {item.stock}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">{item.description}</p>
                    {item.requirements.vip && (
                      <Badge variant="outline" className="bg-purple-900/50 mr-2">需要 VIP {item.requirements.vip}</Badge>
                    )}
                    {item.requirements.reputation && (
                      <Badge variant="outline" className="bg-blue-900/50">需要声望: {item.requirements.reputation}</Badge>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <span className="text-yellow-400 font-medium">{item.price} 信用点</span>
                    <Button className="bg-red-600 hover:bg-red-700">购买</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 价格系统 */}
          <TabsContent value="prices" className="space-y-4">
            <Card className="bg-gray-900 border-orange-500 border">
              <CardHeader>
                <CardTitle>稀有食材价格走势</CardTitle>
                <CardDescription className="text-gray-400">过去7天价格变化</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between gap-2">
                  {MOCK_DATA.priceHistory.rare_ingredient.map((record, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div 
                        className="w-full bg-orange-600" 
                        style={{ 
                          height: `${(record.price / 1500) * 100}%`,
                          opacity: 0.5 + (index / (MOCK_DATA.priceHistory.rare_ingredient.length * 2))
                        }}
                      />
                      <span className="text-xs mt-2">{record.date}</span>
                      <span className="text-xs text-orange-400">{record.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <div className="w-full flex justify-between">
                  <span className="text-sm">当前价格: <span className="text-orange-400 font-medium">1450 信用点</span></span>
                  <span className="text-sm text-green-400">+3.6% 今日</span>
                </div>
              </CardFooter>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gray-900 border-orange-500 border">
                <CardHeader>
                  <CardTitle>合成蛋白</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-center text-orange-400">320</div>
                  <div className="text-sm text-center text-red-400">-2.1% 今日</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900 border-orange-500 border">
                <CardHeader>
                  <CardTitle>赛博蔬菜</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-center text-orange-400">180</div>
                  <div className="text-sm text-center text-green-400">+1.7% 今日</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900 border-orange-500 border">
                <CardHeader>
                  <CardTitle>量子调料</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-center text-orange-400">750</div>
                  <div className="text-sm text-center text-green-400">+5.2% 今日</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 聊天系统 */}
          <TabsContent value="chat" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gray-900 border border-cyan-500 rounded-lg p-4">
                <h3 className="text-lg font-medium mb-4">频道</h3>
                <div className="space-y-2">
                  {MOCK_DATA.chatChannels.map((channel) => (
                    <Button 
                      key={channel.id}
                      variant={selectedChannel === channel.id ? "default" : "outline"}
                      className={`w-full justify-start ${selectedChannel === channel.id ? 'bg-cyan-900' : ''}`}
                      onClick={() => setSelectedChannel(channel.id)}
                    >
                      <span className="mr-2">{channel.icon}</span>
                      {channel.name}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-3 bg-gray-900 border border-cyan-500 rounded-lg flex flex-col h-[500px]">
                <div className="p-4 border-b border-gray-700">
                  <h3 className="text-lg font-medium">
                    {MOCK_DATA.chatChannels.find(c => c.id === selectedChannel)?.icon} {' '}
                    {MOCK_DATA.chatChannels.find(c => c.id === selectedChannel)?.name}频道
                  </h3>
                </div>
                <ScrollArea className="flex-grow p-4">
                  <div className="space-y-4">
                    {MOCK_DATA.chatMessages
                      .filter(msg => msg.channelId === selectedChannel)
                      .map((msg, index) => (
                        <div key={index} className="flex gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className={
                              msg.senderType === 'SYSTEM' ? 'bg-purple-900' : 
                              msg.senderType === 'NPC' ? 'bg-green-900' : 
                              msg.senderType === 'MONSTER' ? 'bg-red-900' : 'bg-blue-900'
                            }>
                              {msg.senderName.substring(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-baseline gap-2">
                              <span className={`font-medium text-sm ${
                                msg.senderType === 'SYSTEM' ? 'text-purple-400' : 
                                msg.senderType === 'NPC' ? 'text-green-400' : 
                                msg.senderType === 'MONSTER' ? 'text-red-400' : 'text-blue-400'
                              }`}>
                                {msg.senderName}
                              </span>
                              <span className="text-xs text-gray-500">
                                {new Date(msg.timestamp).toLocaleTimeString()}
                              </span>
                            </div>
                            <p className="text-sm text-gray-300">{msg.message}</p>
                          </div>
                        </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="p-4 border-t border-gray-700">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="输入消息..."
                      className="flex-grow bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-sm"
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    />
                    <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={sendMessage}>发送</Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
