import React, { useState, useEffect } from 'react';
import { knowledgeManager } from '@shared/utils/knowledge-system';
import { KnowledgeItem, KnowledgeCategory, KnowledgeCollection } from '@shared/utils/knowledge-system';

interface KnowledgeBaseProps {
  playerData: any;
}

export const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({ playerData }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'categories' | 'collections' | 'search'>('overview');
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategory>('cooking');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKnowledge, setSelectedKnowledge] = useState<KnowledgeItem | null>(null);
  const [knowledgeProgress, setKnowledgeProgress] = useState(knowledgeManager.getKnowledgeProgress());

  useEffect(() => {
    setKnowledgeProgress(knowledgeManager.getKnowledgeProgress());
  }, [playerData]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setActiveTab('search');
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-400';
      case 'uncommon': return 'text-green-400';
      case 'rare': return 'text-blue-400';
      case 'epic': return 'text-purple-400';
      case 'legendary': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'common': return '⚪';
      case 'uncommon': return '🟢';
      case 'rare': return '🔵';
      case 'epic': return '🟣';
      case 'legendary': return '🟠';
      default: return '❔';
    }
  };

  const getCategoryIcon = (category: KnowledgeCategory) => {
    switch (category) {
      case 'cooking': return '🍳';
      case 'world_lore': return '🌍';
      case 'technology': return '🔬';
      case 'history': return '📚';
      case 'secrets': return '🔒';
      case 'characters': return '👥';
      case 'locations': return '📍';
      case 'science': return '⚛️';
      default: return '📖';
    }
  };

  const getCategoryName = (category: KnowledgeCategory) => {
    switch (category) {
      case 'cooking': return '烹饪知识';
      case 'world_lore': return '世界传说';
      case 'technology': return '科技知识';
      case 'history': return '历史知识';
      case 'secrets': return '秘密知识';
      case 'characters': return '角色知识';
      case 'locations': return '地点知识';
      case 'science': return '科学知识';
      default: return '未知分类';
    }
  };

  const renderKnowledgeCard = (knowledge: KnowledgeItem) => (
    <div
      key={knowledge.id}
      className={`bg-gray-800/50 border rounded-lg p-4 cursor-pointer transition-all duration-200 ${knowledge.isUnlocked
        ? 'border-cyan-500/50 hover:border-cyan-400/70'
        : 'border-gray-700/50 opacity-60'
        }`}
      onClick={() => setSelectedKnowledge(knowledge)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className={`text-lg font-semibold mb-2 ${knowledge.isUnlocked ? 'text-white' : 'text-gray-400'
            }`}>
            {knowledge.title}
          </h3>
          <p className={`text-sm mb-3 ${knowledge.isUnlocked ? 'text-gray-300' : 'text-gray-500'
            }`}>
            {knowledge.description}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`text-sm font-medium ${getRarityColor(knowledge.rarity)}`}>
            {getRarityIcon(knowledge.rarity)} {knowledge.rarity}
          </span>
          <span className="text-xs text-gray-400">
            {getCategoryIcon(knowledge.category)} {getCategoryName(knowledge.category)}
          </span>
        </div>
      </div>

      {knowledge.isUnlocked && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1">
            {knowledge.tags.map((tag, index) => (
              <span key={index} className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300">
                {tag}
              </span>
            ))}
          </div>
          <div className="text-xs text-gray-400">
            发现时间: {knowledge.discoveredAt?.toLocaleDateString()}
          </div>
        </div>
      )}

      {!knowledge.isUnlocked && (
        <div className="text-center py-4">
          <div className="text-2xl mb-2">🔒</div>
          <p className="text-sm text-gray-500">需要解锁条</p>
        </div>
      )}
    </div>
  );

  const renderKnowledgeDetail = () => {
    if (!selectedKnowledge) return null;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
        <div className="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-2">{selectedKnowledge.title}</h2>
                <p className="text-gray-300 mb-4">{selectedKnowledge.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className={`font-medium ${getRarityColor(selectedKnowledge.rarity)}`}>
                    {getRarityIcon(selectedKnowledge.rarity)} {selectedKnowledge.rarity}
                  </span>
                  <span className="text-gray-400">
                    {getCategoryIcon(selectedKnowledge.category)} {getCategoryName(selectedKnowledge.category)}
                  </span>
                  <span className="text-gray-400">来源: {selectedKnowledge.source}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedKnowledge(null)}
                className="text-gray-400 hover:text-white transition-colors text-2xl"
              >

              </button>
            </div>

            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 leading-relaxed mb-6">
                {selectedKnowledge.content}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">标签</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedKnowledge.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {selectedKnowledge.relatedQuests.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">相关任务</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedKnowledge.relatedQuests.map((quest, index) => (
                      <span key={index} className="bg-blue-900/50 px-3 py-1 rounded text-sm text-blue-300">
                        {quest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedKnowledge.relatedItems.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">相关物品</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedKnowledge.relatedItems.map((item, index) => (
                      <span key={index} className="bg-green-900/50 px-3 py-1 rounded text-sm text-green-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">💾 记忆数据库阵列</h2>
        <div className="text-sm text-gray-400">
          数据总数: {knowledgeProgress.totalItems} |
          解析节点: {knowledgeProgress.unlockedItems} |
          完整数据集簇: {knowledgeProgress.collectionsCompleted}/{knowledgeProgress.totalCollections}
        </div>
      </div>

      {/* 搜索*/}
      <div className="mb-6">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="搜索知识..."
            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <button
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded-lg transition-colors"
            onClick={() => handleSearch(searchQuery)}
          >
            搜索
          </button>
        </div>
      </div>

      {/* 标签页导*/}
      <div className="flex space-x-1 mb-6 bg-gray-800 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'overview'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          全息索引
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'categories'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          扇区分类
        </button>
        <button
          onClick={() => setActiveTab('collections')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'collections'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          数据集簇
        </button>
        <button
          onClick={() => setActiveTab('search')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'search'
            ? 'bg-cyan-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          搜索结果
        </button>
      </div>

      {/* 内容区域 */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">核心数据流合集</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {Object.entries(knowledgeProgress.categoryProgress).map(([category, count]) => (
                <div key={category} className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl mb-2">{getCategoryIcon(category as KnowledgeCategory)}</div>
                  <div className="text-lg font-semibold text-white">{count}</div>
                  <div className="text-sm text-gray-400">{getCategoryName(category as KnowledgeCategory)}</div>
                </div>
              ))}
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-white mb-3">近期解析节点</h4>
              <div className="space-y-2">
                {knowledgeManager.getKnowledgeHistory().slice(0, 5).map((item) => {
                  const knowledge = knowledgeManager.getKnowledge(item.itemId);
                  if (!knowledge) return null;
                  return (
                    <div key={item.itemId} className="flex items-center justify-between p-2 bg-gray-700/50 rounded">
                      <span className="text-gray-300">{knowledge.title}</span>
                      <span className="text-xs text-gray-400">{item.discoveredAt.toLocaleDateString()}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">扇区数据分类</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {Object.entries(knowledgeProgress.categoryProgress).map(([category, count]) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category as KnowledgeCategory)}
                  className={`p-4 rounded-lg text-center transition-all duration-200 ${selectedCategory === category
                    ? 'bg-cyan-600/50 border border-cyan-500'
                    : 'bg-gray-800/50 hover:bg-gray-700/50'
                    }`}
                >
                  <div className="text-3xl mb-2">{getCategoryIcon(category as KnowledgeCategory)}</div>
                  <div className="text-lg font-semibold text-white">{count}</div>
                  <div className="text-sm text-gray-400">{getCategoryName(category as KnowledgeCategory)}</div>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {knowledgeManager.getKnowledgeByCategory(selectedCategory).map(knowledge =>
                renderKnowledgeCard(knowledge)
              )}
            </div>
          </div>
        )}

        {activeTab === 'collections' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">因果数据连结集</h3>
            <div className="space-y-4">
              {knowledgeManager.getKnowledgeCollections().map(collection => (
                <div key={collection.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">{collection.name}</h3>
                      <p className="text-gray-300 text-sm mb-3">{collection.description}</p>

                      <div className="flex items-center gap-4 mb-3">
                        <span className={`text-sm font-medium ${collection.isCompleted ? 'text-green-400' : 'text-yellow-400'
                          }`}>
                          {collection.isCompleted ? '已完成' : '🔄 进行中'}
                        </span>
                        <span className="text-sm text-gray-400">
                          进度: {collection.items.filter(id =>
                            knowledgeManager.getKnowledge(id)?.isUnlocked
                          ).length}/{collection.items.length}
                        </span>
                      </div>

                      <div className="mb-3">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${(collection.items.filter(id =>
                                knowledgeManager.getKnowledge(id)?.isUnlocked
                              ).length / collection.items.length) * 100}%`
                            }}
                          ></div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-700">
                        <h4 className="text-sm font-medium text-purple-400 mb-2">完成奖励:</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300">
                            {collection.completionReward.type === 'currency' && '💰'}
                            {collection.completionReward.type === 'experience' && '⭐'}
                            {collection.completionReward.type === 'skill' && '🎯'}
                            {collection.completionReward.type === 'item' && '🎁'}
                            {collection.completionReward.type === 'title' && '👑'}
                            {collection.completionReward.value} x{collection.completionReward.amount}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'search' && searchQuery.trim() && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              搜索结果: "{searchQuery}"
            </h3>
            <div className="space-y-4">
              {knowledgeManager.searchKnowledge(searchQuery).map(knowledge =>
                renderKnowledgeCard(knowledge)
              )}
            </div>
          </div>
        )}
      </div>

      {/* 知识详情弹窗 */}
      {renderKnowledgeDetail()}
    </div>
  );
};

export default KnowledgeBase; 
