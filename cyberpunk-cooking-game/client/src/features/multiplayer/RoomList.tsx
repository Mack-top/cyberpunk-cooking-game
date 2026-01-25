import React, { useState, useEffect } from 'react';
import { 
  GameRoom, 
  RoomType, 
  GameMode, 
  RoomCreationOptions,
  RoomSearchOptions 
} from '@shared/types/multiplayer';
import { multiplayerManager } from '@shared/utils/multiplayer-manager';

interface RoomListProps {
  onRoomSelect: (room: GameRoom) => void;
  onCreateRoom: () => void;
}

export const RoomList: React.FC<RoomListProps> = ({ onRoomSelect, onCreateRoom }) => {
  const [rooms, setRooms] = useState<GameRoom[]>([]);
  const [filteredRooms, setFilteredRooms] = useState<GameRoom[]>([]);
  const [searchOptions, setSearchOptions] = useState<RoomSearchOptions>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadRooms();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [rooms, searchOptions]);

  const loadRooms = () => {
    setIsLoading(true);
    try {
      const allRooms = multiplayerManager.searchRooms({});
      setRooms(allRooms);
    } catch (error) {
      console.error('Failed to load rooms:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...rooms];

    if (searchOptions.type) {
      filtered = filtered.filter(room => room.type === searchOptions.type);
    }
    if (searchOptions.gameMode) {
      filtered = filtered.filter(room => room.gameMode === searchOptions.gameMode);
    }
    if (searchOptions.difficulty) {
      filtered = filtered.filter(room => room.settings.difficulty === searchOptions.difficulty);
    }
    if (searchOptions.hasSpace) {
      filtered = filtered.filter(room => room.currentPlayers < room.maxPlayers);
    }

    setFilteredRooms(filtered);
  };

  const getRoomTypeIcon = (type: RoomType) => {
    switch (type) {
      case 'collaboration': return '🤝';
      case 'competition': return '🏆';
      case 'practice': return '📚';
      case 'tournament': return '🎯';
      default: return '🎮';
    }
  };

  const getGameModeIcon = (mode: GameMode) => {
    switch (mode) {
      case 'coop_cooking': return '👨‍🍳';
      case 'speed_cooking': return '⚡';
      case 'taste_test': return '👅';
      case 'recipe_master': return '👑';
      case 'kitchen_battle': return '⚔️';
      default: return '🍳';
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

  const getRoomStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'text-green-400';
      case 'preparing': return 'text-yellow-400';
      case 'playing': return 'text-blue-400';
      case 'finished': return 'text-gray-400';
      case 'closed': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getRoomStatusIcon = (status: string) => {
    switch (status) {
      case 'waiting': return '⏳';
      case 'preparing': return '🔧';
      case 'playing': return '🎮';
      case 'finished': return '🏁';
      case 'closed': return '🔒';
      default: return '❔';
    }
  };

  const handleRefresh = () => {
    loadRooms();
  };

  const handleFilterChange = (key: keyof RoomSearchOptions, value: any) => {
    setSearchOptions(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setSearchOptions({});
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">🏠 房间列表</h2>
        <div className="flex gap-3">
          <button
            onClick={handleRefresh}
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            🔄 刷新
          </button>
          <button
            onClick={onCreateRoom}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            创建房间
          </button>
        </div>
      </div>

      {/* 搜索和过*/}
      <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">房间类型</label>
            <select
              value={searchOptions.type || ''}
              onChange={(e) => handleFilterChange('type', e.target.value || undefined)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">全部类型</option>
              <option value="collaboration">协作模式</option>
              <option value="competition">竞技模式</option>
              <option value="practice">练习模式</option>
              <option value="tournament">锦标</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">游戏模式</label>
            <select
              value={searchOptions.gameMode || ''}
              onChange={(e) => handleFilterChange('gameMode', e.target.value || undefined)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">全部模式</option>
              <option value="coop_cooking">协作烹饪</option>
              <option value="speed_cooking">速度烹饪</option>
              <option value="taste_test">味觉测试</option>
              <option value="recipe_master">食谱大师</option>
              <option value="kitchen_battle">厨房战斗</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">难度</label>
            <select
              value={searchOptions.difficulty || ''}
              onChange={(e) => handleFilterChange('difficulty', e.target.value || undefined)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">全部难度</option>
              <option value="easy">简</option>
              <option value="medium">中等</option>
              <option value="hard">困难</option>
              <option value="expert">专家</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={searchOptions.hasSpace || false}
                onChange={(e) => handleFilterChange('hasSpace', e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm text-gray-300">有空</span>
            </label>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-sm text-gray-400">
            找到 {filteredRooms.length} 个房
          </span>
          <button
            onClick={clearFilters}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            清除过滤
          </button>
        </div>
      </div>

      {/* 房间列表 */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
            <p className="text-gray-400">加载房间..</p>
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🏠</div>
            <p className="text-gray-400 mb-2">没有找到符合条件的房</p>
            <p className="text-sm text-gray-500">尝试调整过滤条件或创建一个新房间</p>
          </div>
        ) : (
          filteredRooms.map(room => (
            <div
              key={room.id}
              className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:border-cyan-500/50 transition-all duration-200 cursor-pointer"
              onClick={() => onRoomSelect(room)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{getRoomTypeIcon(room.type)}</span>
                    <h3 className="text-lg font-semibold text-white">{room.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoomStatusColor(room.status)}`}>
                      {getRoomStatusIcon(room.status)} {room.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-3">{room.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-gray-400">
                      {getGameModeIcon(room.gameMode)} {room.gameMode.replace('_', ' ')}
                    </span>
                    <span className={`font-medium ${getDifficultyColor(room.settings.difficulty)}`}>
                      {room.settings.difficulty}
                    </span>
                    <span className="text-gray-400">
                      ⏱️ {room.settings.timeLimit}分钟
                    </span>
                    <span className="text-gray-400">
                      👥 {room.currentPlayers}/{room.maxPlayers}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-400 mb-2">
                    {room.createdAt.toLocaleDateString()}
                  </div>
                  <div className="text-sm text-gray-300">
                    房主: {room.hostId ? '玩家' + room.hostId.slice(-4) : '未知'}
                  </div>
                </div>
              </div>

              {/* 玩家列表预览 */}
              {room.players.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">玩家:</span>
                    {room.players.slice(0, 3).map((player, index) => (
                      <div key={player.id} className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-cyan-600 rounded-full flex items-center justify-center text-xs text-white">
                          {player.username.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-xs text-gray-300">{player.username}</span>
                        {index < room.players.length - 1 && index < 2 && (
                          <span className="text-gray-500">,</span>
                        )}
                      </div>
                    ))}
                    {room.players.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{room.players.length - 3} 更多
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}; 
