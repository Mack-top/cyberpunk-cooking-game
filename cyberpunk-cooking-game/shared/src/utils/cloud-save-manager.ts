// 云存档管理器
import {
  SaveData,
  SaveMetadata,
  SaveDataType,
  SaveStatus,
  SyncStatus,
  ConflictInfo,
  CloudSaveConfig,
  SyncEvent,
  SaveBackup,
  SaveRestorePoint,
  CloudSaveStats,
  SaveMigration,
  SaveValidationResult,
  CloudServiceStatus,
  DeviceInfo,
  SyncStrategy,
  CleanupStrategy
} from '../types/cloud-save';

export class CloudSaveManager {
  private localSaves: Map<string, SaveData> = new Map();
  private remoteSaves: Map<string, SaveData> = new Map();
  private syncStatus: Map<string, SyncStatus> = new Map();
  private conflicts: Map<string, ConflictInfo> = new Map();
  private backups: Map<string, SaveBackup> = new Map();
  private restorePoints: Map<string, SaveRestorePoint> = new Map();
  private devices: Map<string, DeviceInfo> = new Map();
  private eventListeners: Map<string, Array<(event: SyncEvent) => void>> = new Map();
  private config: CloudSaveConfig;
  private isOnline: boolean = false;
  private syncInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.config = this.getDefaultConfig();
    this.initializeManager();
  }

  // 获取默认配置
  private getDefaultConfig(): CloudSaveConfig {
    return {
      autoSync: true,
      syncInterval: 15, // 15分钟
      maxRetries: 3,
      retryDelay: 30, // 30秒
      compressionEnabled: true,
      encryptionEnabled: false,
      backupEnabled: true,
      backupRetention: 30, // 30天
      conflictResolution: 'auto',
      syncOnStartup: true,
      syncOnShutdown: true
    };
  }

  // 初始化管理器
  private initializeManager() {
    this.registerCurrentDevice();
    this.loadLocalSaves();
    this.startAutoSync();
  }

  // 注册当前设备
  private registerCurrentDevice() {
    const deviceId = this.generateDeviceId();
    const deviceInfo: DeviceInfo = {
      id: deviceId,
      name: this.getDeviceName(),
      type: this.getDeviceType(),
      platform: this.getPlatform(),
      version: '1.0.0',
      lastSeen: new Date(),
      isOnline: true,
      syncEnabled: true
    };

    this.devices.set(deviceId, deviceInfo);
    this.setCurrentDeviceId(deviceId);
  }

  // 生成设备ID
  private generateDeviceId(): string {
    const storedId = localStorage.getItem('cloud_save_device_id');
    if (storedId) return storedId;

    const newId = `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('cloud_save_device_id', newId);
    return newId;
  }

  // 获取设备名称
  private getDeviceName(): string {
    if (typeof navigator !== 'undefined') {
      return navigator.platform || 'Unknown Device';
    }
    return 'Unknown Device';
  }

  // 获取设备类型
  private getDeviceType(): DeviceInfo['type'] {
    if (typeof window !== 'undefined') {
      const userAgent = navigator.userAgent.toLowerCase();
      if (/mobile|android|iphone|ipad|phone/i.test(userAgent)) {
        return 'mobile';
      } else if (/tablet|ipad/i.test(userAgent)) {
        return 'tablet';
      }
    }
    return 'desktop';
  }

  // 获取平台
  private getPlatform(): DeviceInfo['platform'] {
    if (typeof navigator !== 'undefined') {
      const userAgent = navigator.userAgent.toLowerCase();
      if (/win/i.test(userAgent)) return 'windows';
      if (/mac/i.test(userAgent)) return 'macos';
      if (/linux/i.test(userAgent)) return 'linux';
      if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios';
      if (/android/i.test(userAgent)) return 'android';
    }
    return 'web';
  }

  // 设置当前设备ID
  private setCurrentDeviceId(deviceId: string) {
    this.currentDeviceId = deviceId;
  }

  private currentDeviceId: string = '';

  // 加载本地存档
  private loadLocalSaves() {
    try {
      const savedData = localStorage.getItem('cloud_save_local_data');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        Object.entries(parsed).forEach(([key, value]) => {
          this.localSaves.set(key, value as SaveData);
        });
      }
    } catch (error) {
      console.error('Failed to load local saves:', error);
    }
  }

  // 保存本地存档
  private saveLocalSaves() {
    try {
      const data = Object.fromEntries(this.localSaves);
      localStorage.setItem('cloud_save_local_data', JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save local saves:', error);
    }
  }

  // 开始自动同步
  private startAutoSync() {
    if (this.config.autoSync && this.syncInterval === null) {
      this.syncInterval = setInterval(() => {
        this.performAutoSync();
      }, this.config.syncInterval * 60 * 1000);
    }
  }

  // 停止自动同步
  private stopAutoSync() {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
  }

  // 执行自动同步
  private async performAutoSync() {
    if (!this.isOnline) return;

    const dataTypes: SaveDataType[] = ['player_data', 'game_progress', 'inventory'];
    
    for (const dataType of dataTypes) {
      try {
        await this.syncDataType(dataType);
      } catch (error) {
        console.error(`Auto sync failed for ${dataType}:`, error);
      }
    }
  }

  // 同步特定数据类型
  async syncDataType(dataType: SaveDataType): Promise<boolean> {
    const localSave = this.getLocalSave(dataType);
    const remoteSave = this.getRemoteSave(dataType);

    if (!localSave && !remoteSave) {
      return true; // 没有数据需要同步
    }

    if (!localSave && remoteSave) {
      // 只有远程存档，下载到本地
      return await this.downloadSave(dataType);
    }

    if (localSave && !remoteSave) {
      // 只有本地存档，上传到远程
      return await this.uploadSave(dataType);
    }

    if (localSave && remoteSave) {
      // 两者都有，检查是否需要同步
      if (this.needsSync(localSave, remoteSave)) {
        if (this.hasConflict(localSave, remoteSave)) {
          return await this.resolveConflict(dataType);
        } else {
          // 没有冲突，同步较新的版本
          const newerSave = this.getNewerSave(localSave, remoteSave);
          if (newerSave === localSave) {
            return await this.uploadSave(dataType);
          } else {
            return await this.downloadSave(dataType);
          }
        }
      }
    }

    return true;
  }

  // 检查是否需要同步
  private needsSync(localSave: SaveData, remoteSave: SaveData): boolean {
    return localSave.metadata.version !== remoteSave.metadata.version ||
           localSave.metadata.timestamp.getTime() !== remoteSave.metadata.timestamp.getTime() ||
           localSave.metadata.checksum !== remoteSave.metadata.checksum;
  }

  // 检查是否有冲突
  private hasConflict(localSave: SaveData, remoteSave: SaveData): boolean {
    // 检查版本冲突
    if (localSave.metadata.version !== remoteSave.metadata.version) {
      const localTime = localSave.metadata.timestamp.getTime();
      const remoteTime = remoteSave.metadata.timestamp.getTime();
      const timeDiff = Math.abs(localTime - remoteTime);
      
      // 如果时间差小于5分钟且版本不同，可能存在冲突
      if (timeDiff < 5 * 60 * 1000) {
        return true;
      }
    }

    // 检查数据冲突
    if (localSave.metadata.checksum !== remoteSave.metadata.checksum) {
      return true;
    }

    return false;
  }

  // 获取较新的存档
  private getNewerSave(localSave: SaveData, remoteSave: SaveData): SaveData {
    const localTime = localSave.metadata.timestamp.getTime();
    const remoteTime = remoteSave.metadata.timestamp.getTime();
    
    if (localTime > remoteTime) {
      return localSave;
    } else if (remoteTime > localTime) {
      return remoteSave;
    } else {
      // 时间相同，比较版本号
      return localSave.metadata.version > remoteSave.metadata.version ? localSave : remoteSave;
    }
  }

  // 解决冲突
  private async resolveConflict(dataType: SaveDataType): Promise<boolean> {
    const localSave = this.getLocalSave(dataType);
    const remoteSave = this.getRemoteSave(dataType);
    
    if (!localSave || !remoteSave) return false;

    const conflictInfo: ConflictInfo = {
      localSave,
      remoteSave,
      conflictType: 'data_divergence',
      detectedAt: new Date()
    };

    this.conflicts.set(dataType, conflictInfo);

    // 根据配置自动解决冲突
    if (this.config.conflictResolution === 'auto') {
      return await this.autoResolveConflict(dataType);
    } else if (this.config.conflictResolution === 'prompt') {
      // 触发用户提示事件
      this.emitEvent({
        id: `conflict_${Date.now()}`,
        operation: 'resolve_conflict',
        dataType,
        playerId: localSave.metadata.playerId,
        timestamp: new Date(),
        status: 'started',
        metadata: { conflictInfo }
      });
      return false; // 等待用户手动解决
    }

    return false;
  }

  // 自动解决冲突
  private async autoResolveConflict(dataType: SaveDataType): Promise<boolean> {
    const conflictInfo = this.conflicts.get(dataType);
    if (!conflictInfo) return false;

    // 默认策略：本地存档优先
    const resolution = 'local_wins';
    conflictInfo.resolution = resolution;
    conflictInfo.resolvedAt = new Date();

    if (resolution === 'local_wins') {
      return await this.uploadSave(dataType);
    } else if (resolution === 'remote_wins') {
      return await this.downloadSave(dataType);
    }

    return false;
  }

  // 上传存档
  private async uploadSave(dataType: SaveDataType): Promise<boolean> {
    const localSave = this.getLocalSave(dataType);
    if (!localSave) return false;

    try {
      // 模拟上传过程
      await this.simulateNetworkDelay();
      
      // 更新远程存档
      this.remoteSaves.set(dataType, localSave);
      
      // 更新同步状态
      this.updateSyncStatus(dataType, 'synced');
      
      // 记录同步事件
      this.recordSyncEvent('upload', dataType, 'completed');
      
      return true;
    } catch (error) {
      this.updateSyncStatus(dataType, 'error', error.message);
      this.recordSyncEvent('upload', dataType, 'failed', error.message);
      return false;
    }
  }

  // 下载存档
  private async downloadSave(dataType: SaveDataType): Promise<boolean> {
    const remoteSave = this.getRemoteSave(dataType);
    if (!remoteSave) return false;

    try {
      // 模拟下载过程
      await this.simulateNetworkDelay();
      
      // 更新本地存档
      this.localSaves.set(dataType, remoteSave);
      this.saveLocalSaves();
      
      // 更新同步状态
      this.updateSyncStatus(dataType, 'synced');
      
      // 记录同步事件
      this.recordSyncEvent('download', dataType, 'completed');
      
      return true;
    } catch (error) {
      this.updateSyncStatus(dataType, 'error', error.message);
      this.recordSyncEvent('download', dataType, 'failed', error.message);
      return false;
    }
  }

  // 模拟网络延迟
  private async simulateNetworkDelay(): Promise<void> {
    return new Promise(resolve => {
      setTimeout(resolve, Math.random() * 1000 + 500); // 500-1500ms
    });
  }

  // 更新同步状态
  private updateSyncStatus(dataType: SaveDataType, status: SaveStatus, errorMessage?: string) {
    const currentStatus = this.syncStatus.get(dataType) || {
      lastSync: new Date(),
      nextSync: new Date(Date.now() + this.config.syncInterval * 60 * 1000),
      status: 'local',
      progress: 0,
      retryCount: 0,
      maxRetries: this.config.maxRetries
    };

    currentStatus.status = status;
    currentStatus.lastSync = new Date();
    currentStatus.nextSync = new Date(Date.now() + this.config.syncInterval * 60 * 1000);
    
    if (errorMessage) {
      currentStatus.errorMessage = errorMessage;
      currentStatus.retryCount++;
    } else {
      currentStatus.errorMessage = undefined;
      currentStatus.retryCount = 0;
    }

    this.syncStatus.set(dataType, currentStatus);
  }

  // 记录同步事件
  private recordSyncEvent(operation: string, dataType: SaveDataType, status: string, errorMessage?: string) {
    const event: SyncEvent = {
      id: `sync_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      operation: operation as any,
      dataType,
      playerId: 'current_player', // 应该从当前用户获取
      timestamp: new Date(),
      status: status as any,
      errorMessage
    };

    this.emitEvent(event);
  }

  // 创建存档
  createSave(dataType: SaveDataType, data: any, tags: string[] = []): SaveData {
    const metadata: SaveMetadata = {
      id: `save_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      playerId: 'current_player', // 应该从当前用户获取
      dataType,
      version: 1,
      timestamp: new Date(),
      deviceId: this.currentDeviceId,
      checksum: this.calculateChecksum(data),
      size: JSON.stringify(data).length,
      isCompressed: false,
      tags,
      description: `自动保存的 ${dataType} 数据`
    };

    const saveData: SaveData = {
      metadata,
      data
    };

    this.localSaves.set(dataType, saveData);
    this.saveLocalSaves();
    this.updateSyncStatus(dataType, 'local');

    return saveData;
  }

  // 更新存档
  updateSave(dataType: SaveDataType, data: any): SaveData | null {
    const existingSave = this.localSaves.get(dataType);
    if (!existingSave) return null;

    const updatedSave: SaveData = {
      ...existingSave,
      metadata: {
        ...existingSave.metadata,
        version: existingSave.metadata.version + 1,
        timestamp: new Date(),
        checksum: this.calculateChecksum(data),
        size: JSON.stringify(data).length
      },
      data,
      previousVersion: existingSave.metadata.id
    };

    this.localSaves.set(dataType, updatedSave);
    this.saveLocalSaves();
    this.updateSyncStatus(dataType, 'local');

    return updatedSave;
  }

  // 删除存档
  deleteSave(dataType: SaveDataType): boolean {
    const deleted = this.localSaves.delete(dataType);
    if (deleted) {
      this.saveLocalSaves();
      this.syncStatus.delete(dataType);
      this.conflicts.delete(dataType);
    }
    return deleted;
  }

  // 获取本地存档
  getLocalSave(dataType: SaveDataType): SaveData | undefined {
    return this.localSaves.get(dataType);
  }

  // 获取远程存档
  getRemoteSave(dataType: SaveDataType): SaveData | undefined {
    return this.remoteSaves.get(dataType);
  }

  // 获取同步状态
  getSyncStatus(dataType: SaveDataType): SyncStatus | undefined {
    return this.syncStatus.get(dataType);
  }

  // 获取所有同步状态
  getAllSyncStatus(): Map<string, SyncStatus> {
    return new Map(this.syncStatus);
  }

  // 获取冲突信息
  getConflict(dataType: SaveDataType): ConflictInfo | undefined {
    return this.conflicts.get(dataType);
  }

  // 获取所有冲突
  getAllConflicts(): ConflictInfo[] {
    return Array.from(this.conflicts.values());
  }

  // 手动同步
  async manualSync(dataType: SaveDataType): Promise<boolean> {
    return await this.syncDataType(dataType);
  }

  // 强制同步所有
  async forceSyncAll(): Promise<boolean> {
    const dataTypes: SaveDataType[] = [
      'player_data',
      'game_progress',
      'inventory',
      'achievements',
      'settings',
      'statistics',
      'custom_recipes',
      'social_data'
    ];

    const results = await Promise.all(
      dataTypes.map(dataType => this.syncDataType(dataType))
    );

    return results.every(result => result);
  }

  // 创建备份
  createBackup(description: string, tags: string[] = []): SaveBackup {
    const backupId = `backup_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const backup: SaveBackup = {
      id: backupId,
      playerId: 'current_player',
      timestamp: new Date(),
      description,
      saveData: Array.from(this.localSaves.values()),
      totalSize: Array.from(this.localSaves.values())
        .reduce((total, save) => total + save.metadata.size, 0),
      isCompressed: false,
      checksum: this.calculateBackupChecksum(Array.from(this.localSaves.values())),
      tags
    };

    this.backups.set(backupId, backup);
    return backup;
  }

  // 恢复备份
  async restoreBackup(backupId: string): Promise<boolean> {
    const backup = this.backups.get(backupId);
    if (!backup) return false;

    try {
      // 创建恢复点
      this.createRestorePoint('备份恢复前', 'manual');

      // 恢复所有存档
      backup.saveData.forEach(saveData => {
        this.localSaves.set(saveData.metadata.dataType, saveData);
      });

      this.saveLocalSaves();
      return true;
    } catch (error) {
      console.error('Failed to restore backup:', error);
      return false;
    }
  }

  // 创建恢复点
  createRestorePoint(description: string, trigger: SaveRestorePoint['trigger']): SaveRestorePoint {
    const restorePointId = `restore_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const restorePoint: SaveRestorePoint = {
      id: restorePointId,
      playerId: 'current_player',
      timestamp: new Date(),
      description,
      saveData: Array.from(this.localSaves.values()),
      isAutomatic: trigger !== 'manual',
      trigger
    };

    this.restorePoints.set(restorePointId, restorePoint);
    return restorePoint;
  }

  // 计算校验和
  private calculateChecksum(data: any): string {
    const dataString = JSON.stringify(data);
    let hash = 0;
    for (let i = 0; i < dataString.length; i++) {
      const char = dataString.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 转换为32位整数
    }
    return hash.toString(36);
  }

  // 计算备份校验和
  private calculateBackupChecksum(saveData: SaveData[]): string {
    const combinedData = saveData.map(save => ({
      dataType: save.metadata.dataType,
      checksum: save.metadata.checksum,
      version: save.metadata.version
    }));
    return this.calculateChecksum(combinedData);
  }

  // 事件监听器管理
  addEventListener(eventType: string, callback: (event: SyncEvent) => void): void {
    if (!this.eventListeners.has(eventType)) {
      this.eventListeners.set(eventType, []);
    }
    this.eventListeners.get(eventType)!.push(callback);
  }

  removeEventListener(eventType: string, callback: (event: SyncEvent) => void): void {
    const listeners = this.eventListeners.get(eventType);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index !== -1) {
        listeners.splice(index, 1);
      }
    }
  }

  // 发送事件
  private emitEvent(event: SyncEvent): void {
    const listeners = this.eventListeners.get('sync') || [];
    listeners.forEach(callback => {
      try {
        callback(event);
      } catch (error) {
        console.error('Error in cloud save event listener:', error);
      }
    });
  }

  // 获取云存档统计
  getStats(): CloudSaveStats {
    const totalSaves = this.localSaves.size;
    const totalSize = Array.from(this.localSaves.values())
      .reduce((total, save) => total + save.metadata.size, 0);
    
    const lastSync = Array.from(this.syncStatus.values())
      .reduce((latest, status) => 
        status.lastSync > latest ? status.lastSync : latest, 
        new Date(0)
      );

    const syncSuccessRate = Array.from(this.syncStatus.values())
      .filter(status => status.status === 'synced').length / Math.max(1, totalSaves) * 100;

    return {
      totalSaves,
      totalSize,
      lastSync,
      syncSuccessRate,
      averageSyncTime: 0, // 需要实现时间跟踪
      conflictsResolved: this.conflicts.size,
      backupsCreated: this.backups.size,
      devicesConnected: this.devices.size,
      storageUsed: totalSize,
      storageLimit: 100 * 1024 * 1024 // 100MB 示例限制
    };
  }

  // 清理过期数据
  cleanupExpiredData(): void {
    const now = new Date();
    const maxAge = this.config.backupRetention * 24 * 60 * 60 * 1000; // 转换为毫秒

    // 清理过期备份
    const expiredBackups: string[] = [];
    this.backups.forEach((backup, id) => {
      if (now.getTime() - backup.timestamp.getTime() > maxAge) {
        expiredBackups.push(id);
      }
    });
    expiredBackups.forEach(id => this.backups.delete(id));

    // 清理过期恢复点
    const expiredRestorePoints: string[] = [];
    this.restorePoints.forEach((restorePoint, id) => {
      if (now.getTime() - restorePoint.timestamp.getTime() > maxAge) {
        expiredRestorePoints.push(id);
      }
    });
    expiredRestorePoints.forEach(id => this.restorePoints.delete(id));
  }

  // 设置在线状态
  setOnlineStatus(isOnline: boolean): void {
    this.isOnline = isOnline;
    
    if (isOnline && this.config.autoSync) {
      this.startAutoSync();
      // 在线后立即同步
      this.performAutoSync();
    } else if (!isOnline) {
      this.stopAutoSync();
    }
  }

  // 更新配置
  updateConfig(newConfig: Partial<CloudSaveConfig>): void {
    this.config = { ...this.config, ...newConfig };
    
    // 重新启动自动同步
    if (this.config.autoSync) {
      this.stopAutoSync();
      this.startAutoSync();
    } else {
      this.stopAutoSync();
    }
  }

  // 获取配置
  getConfig(): CloudSaveConfig {
    return { ...this.config };
  }

  // 销毁管理器
  destroy(): void {
    this.stopAutoSync();
    this.saveLocalSaves();
    this.eventListeners.clear();
  }
}

// 导出单例实例
export const cloudSaveManager = new CloudSaveManager(); 