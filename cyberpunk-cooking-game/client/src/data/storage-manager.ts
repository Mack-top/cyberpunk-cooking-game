/**
 * StorageManager - 赛博存储管理器
 * 负责处理基于账户 ID 的命名空间本地存档
 */

export class StorageManager {
    private static PREFIX = 'cyber_save_';

    /**
     * 保存数据到指定账户
     */
    static save(userId: string, key: string, data: unknown): void {
        try {
            const storageKey = `${this.PREFIX}${userId}_${key}`;
            localStorage.setItem(storageKey, JSON.stringify(data));
        } catch (e) {
            console.error('存储保存失败:', e);
        }
    }

    /**
     * 从指定账户加载数据
     */
    static load<T>(userId: string, key: string, defaultValue: T): T {
        try {
            const storageKey = `${this.PREFIX}${userId}_${key}`;
            const savedData = localStorage.getItem(storageKey);
            return savedData ? JSON.parse(savedData) : defaultValue;
        } catch (e) {
            console.error('存储加载失败:', e);
            return defaultValue;
        }
    }

    /**
     * 获取所有可用用户 ID
     */
    static getUserIds(): string[] {
        const ids = new Set<string>();
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key?.startsWith(this.PREFIX)) {
                const parts = key.split('_');
                if (parts.length >= 3) {
                    ids.add(parts[2]);
                }
            }
        }
        return Array.from(ids);
    }

    /**
     * 删除账户数据
     */
    static clear(userId: string): void {
        const keysToRemove: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key?.startsWith(`${this.PREFIX}${userId}`)) {
                keysToRemove.push(key);
            }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
    }
}
