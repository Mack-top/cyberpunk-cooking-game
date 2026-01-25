// 云存档系统类型定义

// 存档数据类型
export type SaveDataType = 
  | 'player_data'
  | 'game_progress'
  | 'inventory'
  | 'achievements'
  | 'settings'
  | 'statistics'
  | 'custom_recipes'
  | 'social_data';

// 存档状态
export type SaveStatus = 'local' | 'syncing' | 'synced' | 'conflict' | 'error';

// 设备信息
export interface DeviceInfo {
  id: string;
  name: string;
  type: 'desktop' | 'mobile' | 'tablet' | 'console';
  platform: 'windows' | 'macos' | 'linux' | 'ios' | 'android' | 'web';
  version: string;
  lastSeen: Date;
  isOnline: boolean;
  syncEnabled: boolean;
}

// 存档元数据
export interface SaveMetadata {
  id: string;
  playerId: string;
  dataType: SaveDataType;
  version: number;
  timestamp: Date;
  deviceId: string;
  checksum: string;
  size: number;
  isCompressed: boolean;
  tags: string[];
  description?: string;
}

// 存档数据
export interface SaveData {
  metadata: SaveMetadata;
  data: any;
  previousVersion?: string;
  conflictResolution?: 'local_wins' | 'remote_wins' | 'manual_merge';
}

// 同步状态
export interface SyncStatus {
  lastSync: Date;
  nextSync: Date;
  status: SaveStatus;
  progress: number;
  errorMessage?: string;
  retryCount: number;
  maxRetries: number;
}

// 冲突信息
export interface ConflictInfo {
  localSave: SaveData;
  remoteSave: SaveData;
  conflictType: 'version_mismatch' | 'data_divergence' | 'deletion_conflict';
  detectedAt: Date;
  resolution?: 'local_wins' | 'remote_wins' | 'manual_merge';
  resolvedAt?: Date;
}

// 云存档配置
export interface CloudSaveConfig {
  autoSync: boolean;
  syncInterval: number; // 分钟
  maxRetries: number;
  retryDelay: number; // 秒
  compressionEnabled: boolean;
  encryptionEnabled: boolean;
  backupEnabled: boolean;
  backupRetention: number; // 天
  conflictResolution: 'auto' | 'manual' | 'prompt';
  syncOnStartup: boolean;
  syncOnShutdown: boolean;
  bandwidthLimit?: number; // KB/s
}

// 同步操作
export type SyncOperation = 
  | 'upload'
  | 'download'
  | 'merge'
  | 'resolve_conflict'
  | 'cleanup'
  | 'backup'
  | 'restore';

// 同步事件
export interface SyncEvent {
  id: string;
  operation: SyncOperation;
  dataType: SaveDataType;
  playerId: string;
  timestamp: Date;
  status: 'started' | 'progress' | 'completed' | 'failed' | 'cancelled';
  progress?: number;
  errorMessage?: string;
  metadata?: any;
}

// 存档备份
export interface SaveBackup {
  id: string;
  playerId: string;
  timestamp: Date;
  description: string;
  saveData: SaveData[];
  totalSize: number;
  isCompressed: boolean;
  checksum: string;
  tags: string[];
}

// 存档恢复点
export interface SaveRestorePoint {
  id: string;
  playerId: string;
  timestamp: Date;
  description: string;
  saveData: SaveData[];
  isAutomatic: boolean;
  trigger: 'manual' | 'auto' | 'before_update' | 'before_migration';
  metadata?: any;
}

// 云存档统计
export interface CloudSaveStats {
  totalSaves: number;
  totalSize: number;
  lastSync: Date;
  syncSuccessRate: number;
  averageSyncTime: number;
  conflictsResolved: number;
  backupsCreated: number;
  devicesConnected: number;
  storageUsed: number;
  storageLimit: number;
}

// 存档迁移信息
export interface SaveMigration {
  id: string;
  playerId: string;
  sourceVersion: string;
  targetVersion: string;
  timestamp: Date;
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'rolled_back';
  progress: number;
  errorMessage?: string;
  backupCreated: boolean;
  rollbackAvailable: boolean;
}

// 存档验证结果
export interface SaveValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  checksumMatch: boolean;
  dataIntegrity: boolean;
  versionCompatibility: boolean;
  recommendations: string[];
}

// 云存档服务状态
export interface CloudServiceStatus {
  isOnline: boolean;
  lastHeartbeat: Date;
  responseTime: number;
  uptime: number;
  maintenanceMode: boolean;
  maintenanceMessage?: string;
  version: string;
  features: string[];
  limitations: string[];
}

// 存档同步策略
export interface SyncStrategy {
  name: string;
  description: string;
  priority: 'low' | 'normal' | 'high' | 'critical';
  dataTypes: SaveDataType[];
  conditions: {
    networkType?: 'wifi' | 'ethernet' | 'mobile';
    batteryLevel?: number;
    timeOfDay?: { start: string; end: string };
    deviceType?: string[];
    dataSize?: number;
  };
  actions: {
    syncImmediately: boolean;
    retryOnFailure: boolean;
    notifyUser: boolean;
    fallbackToLocal: boolean;
  };
}

// 存档清理策略
export interface CleanupStrategy {
  name: string;
  description: string;
  criteria: {
    maxAge: number; // 天
    maxVersions: number;
    maxSize: number; // MB
    dataTypes: SaveDataType[];
    tags: string[];
  };
  actions: {
    deleteLocal: boolean;
    deleteRemote: boolean;
    archive: boolean;
    compress: boolean;
  };
  schedule: {
    frequency: 'daily' | 'weekly' | 'monthly';
    time: string;
    enabled: boolean;
  };
}

// 存档分享选项
export interface SaveSharingOptions {
  isPublic: boolean;
  allowDownload: boolean;
  allowEdit: boolean;
  expirationDate?: Date;
  maxDownloads?: number;
  password?: string;
  tags: string[];
  description?: string;
  thumbnail?: string;
}

// 存档分享记录
export interface SaveShareRecord {
  id: string;
  saveId: string;
  playerId: string;
  sharedWith: string[];
  sharedAt: Date;
  expiresAt?: Date;
  downloadCount: number;
  editCount: number;
  isActive: boolean;
  options: SaveSharingOptions;
} 