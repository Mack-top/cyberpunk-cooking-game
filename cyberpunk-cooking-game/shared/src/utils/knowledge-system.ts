// 知识管理系统 - 收集和展示游戏世界知识
export interface KnowledgeItem {
  id: string;
  title: string;
  description: string;
  content: string;
  category: KnowledgeCategory;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  source: string; // NPC ID 或来源
  unlockConditions: string[];
  relatedQuests: string[];
  relatedItems: string[];
  discoveredAt?: Date;
  isUnlocked: boolean;
  tags: string[];
}

export type KnowledgeCategory = 
  | 'cooking' 
  | 'world_lore' 
  | 'technology' 
  | 'history' 
  | 'secrets' 
  | 'characters' 
  | 'locations' 
  | 'science';

export interface KnowledgeCollection {
  id: string;
  name: string;
  description: string;
  items: string[]; // KnowledgeItem IDs
  completionReward: {
    type: 'experience' | 'skill' | 'item' | 'currency' | 'title';
    value: string;
    amount: number;
  };
  isCompleted: boolean;
}

export interface KnowledgeProgress {
  totalItems: number;
  unlockedItems: number;
  categoryProgress: Record<KnowledgeCategory, number>;
  collectionsCompleted: number;
  totalCollections: number;
}

export class KnowledgeManager {
  private knowledgeItems: Map<string, KnowledgeItem> = new Map();
  private knowledgeCollections: Map<string, KnowledgeCollection> = new Map();
  private playerKnowledge: Set<string> = new Set();
  private knowledgeHistory: Array<{itemId: string, discoveredAt: Date}> = [];

  constructor() {
    this.initializeKnowledgeSystem();
  }

  // 初始化知识系统
  private initializeKnowledgeSystem() {
    this.createKnowledgeItems();
    this.createKnowledgeCollections();
  }

  // 创建知识条目
  private createKnowledgeItems() {
    // 烹饪知识
    const cookingKnowledge: KnowledgeItem[] = [
      {
        id: 'quantum_cooking_basics',
        title: '量子烹饪基础',
        description: '量子力学在烹饪中的应用原理',
        content: '量子烹饪是一种革命性的烹饪技术，利用量子叠加原理让食材同时处于多种状态。通过特殊的量子刀具和烹饪设备，厨师可以创造出前所未有的料理体验。',
        category: 'cooking',
        rarity: 'rare',
        source: 'quantum_scientist',
        unlockConditions: ['talk_to_quantum_scientist'],
        relatedQuests: ['quantum_experiment'],
        relatedItems: ['quantum_knife'],
        isUnlocked: false,
        tags: ['量子', '烹饪', '科学', '实验']
      },
      {
        id: 'phoenix_egg_legend',
        title: '凤凰蛋传说',
        description: '传说中的永生食材',
        content: '凤凰蛋是赛博朋克世界中最珍贵的食材之一。据说，用它制作的料理能让食用者获得永生的味道记忆，每一口都能感受到凤凰涅槃时的神圣力量。',
        category: 'cooking',
        rarity: 'legendary',
        source: 'cyber_merchant',
        unlockConditions: ['talk_to_cyber_merchant'],
        relatedQuests: ['phoenix_egg_cooking'],
        relatedItems: ['phoenix_egg'],
        isUnlocked: false,
        tags: ['凤凰', '永生', '传说', '珍贵']
      },
      {
        id: 'imperial_cooking_history',
        title: '宫廷烹饪史',
        description: '古代帝国的烹饪传统',
        content: '在古代帝国时期，烹饪不仅仅是为了满足口腹之欲，更是一种艺术和权力的象征。宫廷厨师掌握着最精湛的技艺，每一道菜都承载着深厚的文化底蕴。',
        category: 'cooking',
        rarity: 'epic',
        source: 'cyber_merchant',
        unlockConditions: ['talk_to_cyber_merchant'],
        relatedQuests: ['learn_imperial_recipes'],
        relatedItems: ['imperial_cookbook'],
        isUnlocked: false,
        tags: ['宫廷', '历史', '传统', '艺术']
      }
    ];

    // 世界知识
    const worldKnowledge: KnowledgeItem[] = [
      {
        id: 'cyberpunk_revolution',
        title: '赛博朋克革命',
        description: '改变世界格局的重大事件',
        content: '赛博朋克革命是一场改变世界格局的重大事件。在这场革命中，科技与人性发生了前所未有的碰撞，导致了社会的巨大变革。许多传统行业被颠覆，新的生存方式应运而生。',
        category: 'world_lore',
        rarity: 'uncommon',
        source: 'master_chef',
        unlockConditions: ['talk_to_master_chef'],
        relatedQuests: ['imperial_court_story'],
        relatedItems: ['revolution_medal'],
        isUnlocked: false,
        tags: ['革命', '历史', '社会', '变革']
      },
      {
        id: 'quantum_theory',
        title: '量子理论',
        description: '现代物理学的基础理论',
        content: '量子理论是现代物理学的基础理论，描述了微观世界的基本规律。在赛博朋克世界中，量子技术被广泛应用于各个领域，包括烹饪、交通、通信等。',
        category: 'science',
        rarity: 'rare',
        source: 'quantum_scientist',
        unlockConditions: ['talk_to_quantum_scientist'],
        relatedQuests: ['quantum_mechanics_basics'],
        relatedItems: ['quantum_textbook'],
        isUnlocked: false,
        tags: ['物理', '科学', '量子', '理论']
      }
    ];

    // 秘密知识
    const secretKnowledge: KnowledgeItem[] = [
      {
        id: 'guardian_secrets',
        title: '守护者秘密',
        description: '古老家族的秘密使命',
        content: '守护者是一个古老的家族，他们世代守护着烹饪的真相。在这个世界，食物不仅仅是营养，它是连接现实与虚幻的桥梁。守护者知道如何通过烹饪来改变现实。',
        category: 'secrets',
        rarity: 'legendary',
        source: 'mysterious_stranger',
        unlockConditions: ['talk_to_mysterious_stranger'],
        relatedQuests: ['family_history_investigation'],
        relatedItems: ['guardian_amulet'],
        isUnlocked: false,
        tags: ['守护者', '秘密', '家族', '使命']
      },
      {
        id: 'food_secrets',
        title: '食物的秘密',
        description: '食物中隐藏的真相',
        content: '食物中隐藏着记忆。每一道菜都承载着制作者的情感、记忆和灵魂。通过特殊的烹饪技巧，我们可以提取这些记忆，甚至植入新的记忆。这就是食物的真正力量。',
        category: 'secrets',
        rarity: 'epic',
        source: 'mysterious_stranger',
        unlockConditions: ['talk_to_mysterious_stranger'],
        relatedQuests: ['world_truth_quest'],
        relatedItems: ['memory_extractor'],
        isUnlocked: false,
        tags: ['食物', '记忆', '灵魂', '力量']
      }
    ];

    // 添加所有知识条目
    [...cookingKnowledge, ...worldKnowledge, ...secretKnowledge].forEach(item => {
      this.knowledgeItems.set(item.id, item);
    });
  }

  // 创建知识集合
  private createKnowledgeCollections() {
    const collections: KnowledgeCollection[] = [
      {
        id: 'quantum_cooking_collection',
        name: '量子烹饪全集',
        description: '收集所有量子烹饪相关的知识',
        items: ['quantum_cooking_basics', 'quantum_theory'],
        completionReward: {
          type: 'skill',
          value: 'quantum_cooking_mastery',
          amount: 1
        },
        isCompleted: false
      },
      {
        id: 'ancient_secrets_collection',
        name: '古代秘密全集',
        description: '收集所有古代秘密和传说',
        items: ['phoenix_egg_legend', 'imperial_cooking_history', 'cyberpunk_revolution'],
        completionReward: {
          type: 'title',
          value: '古代秘密守护者',
          amount: 1
        },
        isCompleted: false
      },
      {
        id: 'guardian_lore_collection',
        name: '守护者传说全集',
        description: '收集所有守护者相关的知识',
        items: ['guardian_secrets', 'food_secrets'],
        completionReward: {
          type: 'item',
          value: 'guardian_blade',
          amount: 1
        },
        isCompleted: false
      }
    ];

    collections.forEach(collection => {
      this.knowledgeCollections.set(collection.id, collection);
    });
  }

  // 解锁知识条目
  unlockKnowledge(knowledgeId: string, playerData: any): boolean {
    const knowledge = this.knowledgeItems.get(knowledgeId);
    if (!knowledge) return false;

    // 检查解锁条件
    if (!this.checkUnlockConditions(knowledge.unlockConditions, playerData)) {
      return false;
    }

    // 解锁知识
    knowledge.isUnlocked = true;
    knowledge.discoveredAt = new Date();
    this.playerKnowledge.add(knowledgeId);
    this.knowledgeHistory.push({
      itemId: knowledgeId,
      discoveredAt: new Date()
    });

    // 检查集合完成状态
    this.checkCollectionCompletion();

    return true;
  }

  // 检查解锁条件
  private checkUnlockConditions(conditions: string[], playerData: any): boolean {
    return conditions.every(condition => {
      // 这里可以根据具体的条件类型进行检查
      // 例如：等级要求、任务完成状态、关系等级等
      return true; // 简化版本，总是返回 true
    });
  }

  // 检查集合完成状态
  private checkCollectionCompletion() {
    this.knowledgeCollections.forEach(collection => {
      if (collection.isCompleted) return;

      const allItemsUnlocked = collection.items.every(itemId => 
        this.playerKnowledge.has(itemId)
      );

      if (allItemsUnlocked) {
        collection.isCompleted = true;
      }
    });
  }

  // 获取知识条目
  getKnowledge(knowledgeId: string): KnowledgeItem | undefined {
    return this.knowledgeItems.get(knowledgeId);
  }

  // 获取所有知识条目
  getAllKnowledge(): KnowledgeItem[] {
    return Array.from(this.knowledgeItems.values());
  }

  // 获取已解锁的知识
  getUnlockedKnowledge(): KnowledgeItem[] {
    return Array.from(this.knowledgeItems.values())
      .filter(item => this.playerKnowledge.has(item.id));
  }

  // 获取按类别分类的知识
  getKnowledgeByCategory(category: KnowledgeCategory): KnowledgeItem[] {
    return Array.from(this.knowledgeItems.values())
      .filter(item => item.category === category);
  }

  // 获取知识集合
  getKnowledgeCollections(): KnowledgeCollection[] {
    return Array.from(this.knowledgeCollections.values());
  }

  // 获取知识进度
  getKnowledgeProgress(): KnowledgeProgress {
    const totalItems = this.knowledgeItems.size;
    const unlockedItems = this.playerKnowledge.size;
    
    const categoryProgress: Record<KnowledgeCategory, number> = {
      cooking: 0,
      world_lore: 0,
      technology: 0,
      history: 0,
      secrets: 0,
      characters: 0,
      locations: 0,
      science: 0
    };

    // 计算每个类别的进度
    this.knowledgeItems.forEach(item => {
      if (this.playerKnowledge.has(item.id)) {
        categoryProgress[item.category]++;
      }
    });

    const collectionsCompleted = Array.from(this.knowledgeCollections.values())
      .filter(collection => collection.isCompleted).length;
    const totalCollections = this.knowledgeCollections.size;

    return {
      totalItems,
      unlockedItems,
      categoryProgress,
      collectionsCompleted,
      totalCollections
    };
  }

  // 搜索知识
  searchKnowledge(query: string): KnowledgeItem[] {
    const searchTerm = query.toLowerCase();
    return Array.from(this.knowledgeItems.values())
      .filter(item => 
        item.title.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.content.toLowerCase().includes(searchTerm) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
  }

  // 获取知识历史
  getKnowledgeHistory(): Array<{itemId: string, discoveredAt: Date}> {
    return [...this.knowledgeHistory].sort((a, b) => 
      b.discoveredAt.getTime() - a.discoveredAt.getTime()
    );
  }

  // 获取稀有知识
  getRareKnowledge(rarity: KnowledgeItem['rarity']): KnowledgeItem[] {
    return Array.from(this.knowledgeItems.values())
      .filter(item => item.rarity === rarity);
  }

  // 获取相关知识
  getRelatedKnowledge(knowledgeId: string): KnowledgeItem[] {
    const knowledge = this.knowledgeItems.get(knowledgeId);
    if (!knowledge) return [];

    const relatedIds = new Set([
      ...knowledge.relatedQuests,
      ...knowledge.relatedItems
    ]);

    return Array.from(this.knowledgeItems.values())
      .filter(item => relatedIds.has(item.id));
  }

  // 重置知识系统（用于测试）
  resetKnowledgeSystem() {
    this.playerKnowledge.clear();
    this.knowledgeHistory = [];
    
    this.knowledgeItems.forEach(item => {
      item.isUnlocked = false;
      delete item.discoveredAt;
    });

    this.knowledgeCollections.forEach(collection => {
      collection.isCompleted = false;
    });
  }
}

// 导出单例实例
export const knowledgeManager = new KnowledgeManager(); 