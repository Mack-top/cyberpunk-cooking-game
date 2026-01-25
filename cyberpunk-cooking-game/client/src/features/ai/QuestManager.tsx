import React, { useState, useEffect } from 'react';
import { questManager } from '@shared/utils/quest-system';
import { Quest, QuestCategory, QuestChain } from '@shared/utils/quest-system';

interface QuestManagerProps {
  playerData: any;
}

export const QuestManager: React.FC<QuestManagerProps> = ({ playerData }) => {
  const [activeTab, setActiveTab] = useState<'available' | 'active' | 'completed' | 'chains'>('available');
  const [availableQuests, setAvailableQuests] = useState<Quest[]>([]);
  const [activeQuests, setActiveQuests] = useState<Quest[]>([]);
  const [questCategories, setQuestCategories] = useState<QuestCategory[]>([]);
  const [questChains, setQuestChains] = useState<QuestChain[]>([]);

  useEffect(() => {
    loadQuestData();
  }, [playerData]);

  const loadQuestData = () => {
    setAvailableQuests(questManager.getAvailableQuests(playerData));
    setActiveQuests(questManager.getActiveQuests());
    setQuestCategories(questManager.getQuestCategories());
    setQuestChains(questManager.getQuestChains());
  };

  const acceptQuest = (questId: string) => {
    if (questManager.acceptQuest(questId, playerData)) {
      loadQuestData();
    }
  };

  const abandonQuest = (questId: string) => {
    if (questManager.abandonQuest(questId)) {
      loadQuestData();
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-orange-400';
      case 'expert': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '🟢';
      case 'medium': return '🟡';
      case 'hard': return '🟠';
      case 'expert': return '🔴';
      default: return '❔';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '安全 (低风险)';
      case 'medium': return '标准 (等效负载)';
      case 'hard': return '高危 (警戒级)';
      case 'expert': return '灾后 (灾难级)';
      default: return '未知';
    }
  };

  const getRewardName = (reward: any) => {
    const idMap: Record<string, string> = {
      'street_food_cooking': '街头烹饪技能',
      'credits': '信用点',
      'street_vendor_cart': '街边摊车',
      'basic_knife_skills': '基础刀工',
      'iron_wok': '铁锅',
      'apprentice_chef_badge': '学徒徽章'
    };

    if (reward.type === 'currency' && !reward.id) return '信用点';
    return idMap[reward.id] || reward.id || '未知奖励';
  };

  const renderQuestCard = (quest: Quest, showActions: boolean = true) => (
    <div key={quest.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{quest.title}</h3>
          <p className="text-gray-300 text-sm mb-3">{quest.description}</p>

          <div className="flex items-center gap-4 mb-3">
            <span className={`text-sm font-medium ${getDifficultyColor(quest.difficulty)}`}>
              {getDifficultyIcon(quest.difficulty)} {getDifficultyText(quest.difficulty)}
            </span>
            <span className="text-sm text-gray-400">
              📍 {quest.objectives.length} 个同步节点
            </span>
          </div>

          {/* 任务目标 */}
          <div className="space-y-2">
            {quest.objectives.map((objective) => (
              <div key={objective.id} className="flex items-center justify-between">
                <span className="text-sm text-gray-300">{objective.description}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(objective.current / objective.amount) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-400">
                    {objective.current}/{objective.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 任务奖励 */}
          <div className="mt-3 pt-3 border-t border-gray-700">
            <h4 className="text-sm font-medium text-cyan-400 mb-2">奖励:</h4>
            <div className="flex flex-wrap gap-2">
              {quest.rewards.map((reward, index) => (
                <span key={index} className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300">
                  {reward.type === 'currency' && '💰'}
                  {reward.type === 'experience' && '⭐'}
                  {reward.type === 'skill' && '🎯'}
                  {reward.type === 'item' && '🎁'}
                  {reward.type === 'knowledge' && '📚'}
                  {getRewardName(reward)} x{reward.amount}
                </span>
              ))}
            </div>
          </div>
        </div>

        {showActions && (
          <div className="flex flex-col gap-2 ml-4">
            {quest.status === 'available' && (
              <button
                onClick={() => acceptQuest(quest.id)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm transition-colors"
              >
                接入链路
              </button>
            )}
            {quest.status === 'active' && (
              <button
                onClick={() => abandonQuest(quest.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm transition-colors"
              >
                切断连接
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const renderQuestChain = (chain: QuestChain) => (
    <div key={chain.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{chain.name}</h3>
          <p className="text-gray-300 text-sm mb-3">{chain.description}</p>

          <div className="flex items-center gap-4 mb-3">
            <span className={`text-sm font-medium ${chain.status === 'completed' ? 'text-green-400' :
              chain.status === 'active' ? 'text-cyan-400' :
                chain.status === 'available' ? 'text-yellow-400' : 'text-gray-400'
              }`}>
              {chain.status === 'completed' && '✅'}
              {chain.status === 'active' && '🔄'}
              {chain.status === 'available' && '🔓'}
              {chain.status === 'locked' && '🔒'}
              {chain.status}
            </span>
            <span className="text-sm text-gray-400">
              进度: {chain.currentQuestIndex + 1}/{chain.quests.length}
            </span>
          </div>

          {/* 任务链进*/}
          <div className="mb-3">
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((chain.currentQuestIndex + 1) / chain.quests.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* 任务链奖*/}
          <div className="pt-3 border-t border-gray-700">
            <h4 className="text-sm font-medium text-purple-400 mb-2">完成奖励:</h4>
            <div className="flex flex-wrap gap-2">
              {chain.rewards.map((reward, index) => (
                <span key={index} className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300">
                  {reward.type === 'currency' && '💰'}
                  {reward.type === 'experience' && '⭐'}
                  {reward.type === 'skill' && '🎯'}
                  {reward.type === 'item' && '🎁'}
                  {reward.type === 'knowledge' && '📚'}
                  {reward.value} x{reward.amount}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">因果链路管理器</h2>
        <div className="text-sm text-gray-400">
          扫描总计: {questManager.getQuestStatistics().total} |
          激活线程: {questManager.getQuestStatistics().active} |
          归档节点: {questManager.getQuestStatistics().completed}
        </div>
      </div>

      <div className="flex space-x-1 mb-6 bg-gray-800 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('available')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'available'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          就绪链路 ({availableQuests.length})
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'active'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          激活线程 ({activeQuests.length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'completed'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          归档历史
        </button>
        <button
          onClick={() => setActiveTab('chains')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'chains'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          因果序列 ({questChains.length})
        </button>
      </div>

      {/* 内容区域 */}
      <div className="space-y-4">
        {activeTab === 'available' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">扫描到的就绪链路</h3>
            {availableQuests.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <div className="text-4xl mb-2">📡</div>
                <p>暂时没有探测到可接入的链</p>
                <p className="text-sm">提升觉醒等级或破解前置因果以解锁更多节点</p>
              </div>
            ) : (
              availableQuests.map(quest => renderQuestCard(quest, true))
            )}
          </div>
        )}

        {activeTab === 'active' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">进行中的任务</h3>
            {activeQuests.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <div className="text-4xl mb-2">🎯</div>
                <p>没有进行中的任务</p>
                <p className="text-sm">接受一些任务开始你的冒险吧</p>
              </div>
            ) : (
              activeQuests.map(quest => renderQuestCard(quest, true))
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">已完成的任务</h3>
            <div className="text-center py-8 text-gray-400">
              <div className="text-4xl mb-2">🏆</div>
              <p>任务完成记录</p>
              <p className="text-sm">这里将显示你完成的所有任</p>
            </div>
          </div>
        )}

        {activeTab === 'chains' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">任务</h3>
            {questChains.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <div className="text-4xl mb-2">🔗</div>
                <p>没有可用的任务链</p>
                <p className="text-sm">完成前置任务来解锁任务链</p>
              </div>
            ) : (
              questChains.map(chain => renderQuestChain(chain))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestManager; 
