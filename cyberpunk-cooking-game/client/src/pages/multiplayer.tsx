import React, { useState } from 'react';
import { RoomList } from '@/features/multiplayer/RoomList';
import { CloudSaveManager } from '@/features/cloud-save/CloudSaveManager';
import { GameRoom } from '@shared/types/multiplayer';

export const MultiplayerPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rooms' | 'cloud-save' | 'stats'>('rooms');
  const [selectedRoom, setSelectedRoom] = useState<GameRoom | null>(null);
  const [showCreateRoom, setShowCreateRoom] = useState(false);

  const handleRoomSelect = (room: GameRoom) => {
    setSelectedRoom(room);
    // 这里可以导航到房间详情页面或直接加入房间
    console.log('Selected room:', room);
  };

  const handleCreateRoom = () => {
    setShowCreateRoom(true);
    // 这里可以打开创建房间的模态框
    console.log('Create room clicked');
  };

  const handleBackToRooms = () => {
    setSelectedRoom(null);
    setShowCreateRoom(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6">
      {/* 标题区域 */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
          🌐 多节点实时共振中心
        </h1>
        <p className="text-xl text-gray-300">
          同步多个维度的觉醒者意识，进行战术协作或竞技
        </p>
        <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span>多人系统: 在线</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
            <span>云存 同步</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            <span>房间服务: 运行</span>
          </div>
        </div>
      </div>

      {/* 标签页导*/}
      <div className="flex space-x-1 mb-6 bg-gray-800 rounded-lg p-1 max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab('rooms')}
          className={`flex-1 px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'rooms'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          🏠 游戏房间
        </button>
        <button
          onClick={() => setActiveTab('cloud-save')}
          className={`flex-1 px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'cloud-save'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          ☁️ 云存
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex-1 px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'stats'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
          📊 统计信息
        </button>
      </div>

      {/* 内容区域 */}
      <div className="max-w-6xl mx-auto">
        {activeTab === 'rooms' && (
          <div>
            {selectedRoom ? (
              <div className="space-y-6">
                {/* 房间详情头部 */}
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={handleBackToRooms}
                        className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        返回房间列表
                      </button>
                      <h2 className="text-2xl font-bold text-white">{selectedRoom.name}</h2>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">
                        状 {selectedRoom.status}
                      </div>
                      <div className="text-sm text-gray-400">
                        玩家: {selectedRoom.currentPlayers}/{selectedRoom.maxPlayers}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 房间详情内容 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* 房间信息 */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">房间信息</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">房间类型</label>
                          <p className="text-white">{selectedRoom.type}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">游戏模式</label>
                          <p className="text-white">{selectedRoom.gameMode}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">难度</label>
                          <p className="text-white">{selectedRoom.settings.difficulty}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-1">时间限制</label>
                          <p className="text-white">{selectedRoom.settings.timeLimit} 分钟</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-400 mb-1">描述</label>
                        <p className="text-gray-300">{selectedRoom.description}</p>
                      </div>
                    </div>

                    {/* 玩家列表 */}
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">玩家列表</h3>
                      <div className="space-y-3">
                        {selectedRoom.players.map(player => (
                          <div key={player.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center text-white font-semibold">
                                {player.username.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="text-white font-medium">{player.username}</div>
                                <div className="text-sm text-gray-400">等级 {player.level}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {player.role === 'host' && (
                                <span className="px-2 py-1 bg-yellow-600 text-yellow-100 text-xs rounded-full">
                                  房主
                                </span>
                              )}
                              <span className={`px-2 py-1 rounded-full text-xs ${player.isReady
                                  ? 'bg-green-600 text-green-100'
                                  : 'bg-gray-600 text-gray-300'
                                }`}>
                                {player.isReady ? '已准备' : '未准备'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 侧边*/}
                  <div className="space-y-6">
                    {/* 快速操*/}
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">快速操</h3>
                      <div className="space-y-3">
                        <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                          🎮 加入游戏
                        </button>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                          💬 打开聊天
                        </button>
                        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                          📋 查看规则
                        </button>
                      </div>
                    </div>

                    {/* 房间统计 */}
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">房间统计</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">创建时间</span>
                          <span className="text-white">{selectedRoom.createdAt.toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">最大玩家数</span>
                          <span className="text-white">{selectedRoom.maxPlayers}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">当前玩家</span>
                          <span className="text-white">{selectedRoom.currentPlayers}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">观众数量</span>
                          <span className="text-white">{selectedRoom.spectators.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <RoomList onRoomSelect={handleRoomSelect} onCreateRoom={handleCreateRoom} />
            )}
          </div>
        )}

        {activeTab === 'cloud-save' && (
          <CloudSaveManager />
        )}

        {activeTab === 'stats' && (
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-6">📊 多人游戏统计</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-800/50 rounded-lg p-6 text-center">
                <div className="text-4xl mb-2">🏆</div>
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">总胜利次</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-6 text-center">
                <div className="text-4xl mb-2">🎮</div>
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">总游戏次</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-6 text-center">
                <div className="text-4xl mb-2">🤝</div>
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">协作游戏</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-6 text-center">
                <div className="text-4xl mb-2"></div>
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-sm text-gray-400">最快完成时</div>
              </div>
            </div>

            <div className="mt-8 bg-gray-800/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">最近游戏记</h3>
              <div className="text-center py-8 text-gray-400">
                还没有游戏记
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 创建房间模态框占位*/}
      {showCreateRoom && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-gray-800 rounded-lg max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">创建新房</h2>
              <button
                onClick={() => setShowCreateRoom(false)}
                className="text-gray-400 hover:text-white transition-colors text-2xl"
              >

              </button>
            </div>
            <div className="text-center py-8 text-gray-400">
              创建房间功能开发中...
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setShowCreateRoom(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiplayerPage; 
