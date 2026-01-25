import React, { useState, useEffect } from 'react';
import { 
  SaveDataType, 
  SaveStatus, 
  SyncStatus, 
  ConflictInfo,
  CloudSaveConfig,
  SaveBackup,
  SaveRestorePoint,
  CloudSaveStats
} from '@shared/types/cloud-save';
import { cloudSaveManager } from '@shared/utils/cloud-save-manager';

export const CloudSaveManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'sync' | 'backups' | 'conflicts' | 'settings'>('overview');
  const [syncStatus, setSyncStatus] = useState<Map<string, SyncStatus>>(new Map());
  const [conflicts, setConflicts] = useState<ConflictInfo[]>([]);
  const [backups, setBackups] = useState<SaveBackup[]>([]);
  const [restorePoints, setRestorePoints] = useState<SaveRestorePoint[]>([]);
  const [stats, setStats] = useState<CloudSaveStats | null>(null);
  const [config, setConfig] = useState<CloudSaveConfig | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000); // 每5秒更新一次
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    try {
      setSyncStatus(cloudSaveManager.getAllSyncStatus());
      setConflicts(cloudSaveManager.getAllConflicts());
      setStats(cloudSaveManager.getStats());
      setConfig(cloudSaveManager.getConfig());
    } catch (error) {
      console.error('Failed to load cloud save data:', error);
    }
  };

  const handleManualSync = async (dataType: SaveDataType) => {
    setIsLoading(true);
    try {
      await cloudSaveManager.manualSync(dataType);
      loadData();
    } catch (error) {
      console.error('Manual sync failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForceSyncAll = async () => {
    setIsLoading(true);
    try {
      await cloudSaveManager.forceSyncAll();
      loadData();
    } catch (error) {
      console.error('Force sync all failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateBackup = () => {
    const description = prompt('请输入备份描述');
    if (description) {
      const backup = cloudSaveManager.createBackup(description, ['manual']);
      setBackups(prev => [...prev, backup]);
    }
  };

  const handleRestoreBackup = async (backupId: string) => {
    if (confirm('确定要恢复这个备份吗？当前数据将被覆盖')) {
      try {
        await cloudSaveManager.restoreBackup(backupId);
        loadData();
        alert('备份恢复成功');
      } catch (error) {
        console.error('Backup restore failed:', error);
        alert('备份恢复失败');
      }
    }
  };

  const handleResolveConflict = (dataType: SaveDataType, resolution: 'local_wins' | 'remote_wins') => {
    // 这里应该调用冲突解决逻辑
    console.log(`Resolving conflict for ${dataType} with resolution: ${resolution}`);
    loadData();
  };

  const handleConfigUpdate = (newConfig: Partial<CloudSaveConfig>) => {
    cloudSaveManager.updateConfig(newConfig);
    setConfig(cloudSaveManager.getConfig());
  };

  const getDataTypeName = (dataType: SaveDataType): string => {
    const names: Record<SaveDataType, string> = {
      'player_data': '玩家数据',
      'game_progress': '游戏进度',
      'inventory': '物品栏',
      'achievements': '成就',
      'settings': '设置',
      'statistics': '统计',
      'custom_recipes': '自定义食谱',
      'social_data': '社交数据'
    };
    return names[dataType] || dataType;
  };

  const getStatusIcon = (status: SaveStatus): string => {
    switch (status) {
      case 'local': return '💾';
      case 'syncing': return '🔄';
      case 'synced': return '✅';
      case 'conflict': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  };

  const getStatusColor = (status: SaveStatus): string => {
    switch (status) {
      case 'local': return 'text-gray-400';
      case 'syncing': return 'text-yellow-400';
      case 'synced': return 'text-green-400';
      case 'conflict': return 'text-orange-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleString('zh-CN');
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">☁️ 云存档管理</h2>
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 ${isOnline ? 'text-green-400' : 'text-red-400'}`}>
            <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-400'}`}></div>
            <span className="text-sm">{isOnline ? '在线' : '离线'}</span>
          </div>
          <button
            onClick={handleForceSyncAll}
            disabled={isLoading}
            className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {isLoading ? '🔄 同步中..' : '🔄 同步所有'}
          </button>
        </div>
      </div>

      {/* 标签页导航 */}
      <div className="flex space-x-1 mb-6 bg-gray-800 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'overview'
              ? 'bg-cyan-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
        >
          总览
        </button>
        <button
          onClick={() => setActiveTab('sync')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'sync'
              ? 'bg-cyan-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
        >
          同步状态
        </button>
        <button
          onClick={() => setActiveTab('backups')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'backups'
              ? 'bg-cyan-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
        >
          备份管理
        </button>
        <button
          onClick={() => setActiveTab('conflicts')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'conflicts'
              ? 'bg-cyan-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
        >
          冲突解决
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'settings'
              ? 'bg-cyan-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
        >
          设置
        </button>
      </div>

      {/* 内容区域 */}
      <div className="space-y-6">
        {activeTab === 'overview' && stats && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">云存档概览</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">💾</div>
                <div className="text-lg font-semibold text-white">{stats.totalSaves}</div>
                <div className="text-sm text-gray-400">总存档数</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">📊</div>
                <div className="text-lg font-semibold text-white">{formatFileSize(stats.totalSize)}</div>
                <div className="text-sm text-gray-400">总大小</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2"></div>
                <div className="text-lg font-semibold text-white">{stats.syncSuccessRate.toFixed(1)}%</div>
                <div className="text-sm text-gray-400">同步成功</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🔗</div>
                <div className="text-lg font-semibold text-white">{stats.devicesConnected}</div>
                <div className="text-sm text-gray-400">连接设备</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-white mb-3">最近同步</h4>
              <div className="text-sm text-gray-300">
                最后同步时间 {stats.lastSync ? formatDate(stats.lastSync) : '从未同步'}
              </div>
              <div className="text-sm text-gray-300 mt-2">
                存储使用: {formatFileSize(stats.storageUsed)} / {formatFileSize(stats.storageLimit)}
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(stats.storageUsed / stats.storageLimit) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sync' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">同步状态</h3>
            <div className="space-y-4">
              {Array.from(syncStatus.entries()).map(([dataType, status]) => (
                <div key={dataType} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`text-xl ${getStatusColor(status.status)}`}>
                        {getStatusIcon(status.status)}
                      </span>
                      <div>
                        <h4 className="text-white font-medium">{getDataTypeName(dataType as SaveDataType)}</h4>
                        <p className="text-sm text-gray-400">
                          状态: {status.status} | 重试: {status.retryCount}/{status.maxRetries}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">
                        最后同步: {formatDate(status.lastSync)}
                      </div>
                      <div className="text-sm text-gray-400">
                        下次同步: {formatDate(status.nextSync)}
                      </div>
                      {status.errorMessage && (
                        <div className="text-sm text-red-400 mt-1">
                          错误: {status.errorMessage}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={() => handleManualSync(dataType as SaveDataType)}
                      disabled={isLoading}
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors"
                    >
                      手动同步
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'backups' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">备份管理</h3>
              <button
                onClick={handleCreateBackup}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                💾 创建备份
              </button>
            </div>
            <div className="space-y-4">
              {backups.map(backup => (
                <div key={backup.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-medium mb-2">{backup.description}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span>📅 {formatDate(backup.timestamp)}</span>
                        <span>💾 {formatFileSize(backup.totalSize)}</span>
                        <span>🏷{backup.tags.join(', ')}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleRestoreBackup(backup.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
                      >
                        恢复
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {backups.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  还没有创建任何备份
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'conflicts' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">冲突解决</h3>
            <div className="space-y-4">
              {conflicts.map(conflict => (
                <div key={conflict.localSave.metadata.dataType} className="bg-gray-800/50 border border-orange-500/50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-white font-medium">
                        {getDataTypeName(conflict.localSave.metadata.dataType)} 数据冲突
                      </h4>
                      <p className="text-sm text-orange-400">
                        检测时 {formatDate(conflict.detectedAt)}
                      </p>
                    </div>
                    <span className="text-orange-400 text-2xl">⚠️</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <h5 className="text-white font-medium mb-2">本地版本</h5>
                      <div className="text-sm text-gray-300">
                        <div>版本: {conflict.localSave.metadata.version}</div>
                        <div>时间: {formatDate(conflict.localSave.metadata.timestamp)}</div>
                        <div>大小: {formatFileSize(conflict.localSave.metadata.size)}</div>
                      </div>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <h5 className="text-white font-medium mb-2">远程版本</h5>
                      <div className="text-sm text-gray-300">
                        <div>版本: {conflict.remoteSave.metadata.version}</div>
                        <div>时间: {formatDate(conflict.remoteSave.metadata.timestamp)}</div>
                        <div>大小: {formatFileSize(conflict.remoteSave.metadata.size)}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleResolveConflict(conflict.localSave.metadata.dataType, 'local_wins')}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      使用本地版本
                    </button>
                    <button
                      onClick={() => handleResolveConflict(conflict.localSave.metadata.dataType, 'remote_wins')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      使用远程版本
                    </button>
                  </div>
                </div>
              ))}
              {conflicts.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  没有发现数据冲突
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && config && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">云存档设置</h3>
            <div className="space-y-4">
              <div className="bg-gray-800/50 rounded-lg p-4">
                <h4 className="text-white font-medium mb-3">同步设置</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={config.autoSync}
                      onChange={(e) => handleConfigUpdate({ autoSync: e.target.checked })}
                      className="mr-2"
                    />
                    <span className="text-gray-300">启用自动同步</span>
                  </label>
                  
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">同步间隔 (分钟)</label>
                    <input
                      type="number"
                      value={config.syncInterval}
                      onChange={(e) => handleConfigUpdate({ syncInterval: parseInt(e.target.value) })}
                      className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white w-32"
                      min="1"
                      max="1440"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-300 mb-1">最大重试次数</label>
                    <input
                      type="number"
                      value={config.maxRetries}
                      onChange={(e) => handleConfigUpdate({ maxRetries: parseInt(e.target.value) })}
                      className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white w-32"
                      min="0"
                      max="10"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4">
                <h4 className="text-white font-medium mb-3">备份设置</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={config.backupEnabled}
                      onChange={(e) => handleConfigUpdate({ backupEnabled: e.target.checked })}
                      className="mr-2"
                    />
                    <span className="text-gray-300">启用自动备份</span>
                  </label>
                  
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">备份保留天数</label>
                    <input
                      type="number"
                      value={config.backupRetention}
                      onChange={(e) => handleConfigUpdate({ backupRetention: parseInt(e.target.value) })}
                      className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white w-32"
                      min="1"
                      max="365"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4">
                <h4 className="text-white font-medium mb-3">冲突解决</h4>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">冲突解决策略</label>
                  <select
                    value={config.conflictResolution}
                    onChange={(e) => handleConfigUpdate({ conflictResolution: e.target.value as any })}
                    className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white w-full"
                  >
                    <option value="auto">自动解决</option>
                    <option value="manual">手动解决</option>
                    <option value="prompt">提示用户</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}; 
