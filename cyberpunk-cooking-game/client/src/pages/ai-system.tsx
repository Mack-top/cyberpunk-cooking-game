import React, { useState } from 'react';
import { DialogueInterface, NPCList } from '../features/ai/DialogueInterface';
import QuestManager from '../features/ai/QuestManager';
import KnowledgeBase from '../features/ai/KnowledgeBase';

export const AISystem: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'npc-list' | 'quest-system' | 'knowledge-base'>('npc-list');
  const [selectedNPC, setSelectedNPC] = useState<string | null>(null);

  // 模拟玩家数据
  const playerData = {
    level: 5,
    skills: [
      { name: 'cooking', level: 3 },
      { name: 'street_food_cooking', level: 1 }
    ],
    relationships: {},
    quests: {},
    location: 'kitchen_master'
  };

  const handleNPCSearch = (searchTerm: string) => {
    // 实现 NPC 搜索逻辑
    console.log('搜索 NPC:', searchTerm);
  };

  const handleNPCSelect = (npcId: string) => {
    setSelectedNPC(npcId);
    setActiveTab('npc-list');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      {/* 标题区域 */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
          🧠 居民神经连接接口
        </h1>
        <p className="text-xl text-gray-300">
          接入觉醒城市民神经底座，解析底层意识流并干预动态因果链路
        </p>
        <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span>意识网状态: 稳定</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
            <span>神经同步率: 98.7%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            <span>因果链路器: 活跃</span>
          </div>
        </div>
      </div>

      <div className="flex space-x-1 mb-6 bg-gray-800 rounded-lg p-1 max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab('npc-list')}
          className={`flex-1 px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'npc-list'
            ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          📡 生物信标检索
        </button>
        <button
          onClick={() => setActiveTab('quest-system')}
          className={`flex-1 px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'quest-system'
            ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          📋 因果链路管理
        </button>
        <button
          onClick={() => setActiveTab('knowledge-base')}
          className={`flex-1 px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'knowledge-base'
            ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          💾 记忆数据库
        </button>
      </div>

      {/* 内容区域 */}
      <div className="max-w-6xl mx-auto">
        {activeTab === 'npc-list' && (
          <div className="space-y-6">
            {/* NPC 搜索 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6">
              <h2 className="text-xl font-semibold text-white mb-4">🔍 搜索 NPC</h2>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="输入 NPC 名称或关键词..."
                  className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  onChange={(e) => handleNPCSearch(e.target.value)}
                />
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded-lg transition-colors">
                  搜索
                </button>
              </div>
            </div>

            {/* NPC 列表 */}
            <NPCList onSelectNPC={handleNPCSelect} />
          </div>
        )}

        {activeTab === 'quest-system' && (
          <QuestManager playerData={playerData} />
        )}

        {activeTab === 'knowledge-base' && (
          <KnowledgeBase playerData={playerData} />
        )}
      </div>

      {/* 对话界面 - 浮动在右*/}
      {selectedNPC && (
        <div className="fixed right-6 bottom-6 w-96 h-96 bg-gray-800/95 backdrop-blur-sm rounded-lg border border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">意识流交互界面</h3>
            <button
              onClick={() => setSelectedNPC(null)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
          <div className="h-full overflow-hidden">
            <DialogueInterface
              npcId={selectedNPC}
              playerData={playerData}
              onClose={() => setSelectedNPC(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AISystem; 
