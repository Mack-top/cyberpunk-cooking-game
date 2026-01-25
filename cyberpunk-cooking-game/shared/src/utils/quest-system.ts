// 任务系统 - 完整的任务流程管理
import { Quest, QuestObjective, QuestReward } from './ai-system';

export interface QuestProgress {
  questId: string;
  currentStep: number;
  completedObjectives: string[];
  startTime: Date;
  estimatedCompletionTime?: Date;
  actualCompletionTime?: Date;
}

export interface QuestChain {
  id: string;
  name: string;
  description: string;
  quests: string[]; // 任务ID数组
  currentQuestIndex: number;
  status: 'locked' | 'available' | 'active' | 'completed';
  prerequisites: string[];
  rewards: QuestReward[];
}

export interface QuestCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  quests: Quest[];
  unlockLevel: number;
}

export class QuestManager {
  private quests: Map<string, Quest> = new Map();
  private questChains: Map<string, QuestChain> = new Map();
  private questCategories: Map<string, QuestCategory> = new Map();
  private playerQuestProgress: Map<string, QuestProgress> = new Map();
  private activeQuests: Set<string> = new Set();

  constructor() {
    this.initializeQuestSystem();
  }

  // 初始化任务系统
  private initializeQuestSystem() {
    this.createQuestCategories();
    this.createQuestChains();
    this.createIndividualQuests();
  }

  // 创建任务分类
  private createQuestCategories() {
    // 烹饪任务分类
    const cookingCategory: QuestCategory = {
      id: 'cooking',
      name: '烹饪任务',
      description: '学习各种烹饪技巧和菜谱',
      icon: '🍳',
      quests: [],
      unlockLevel: 1
    };

    // 探索任务分类
    const explorationCategory: QuestCategory = {
      id: 'exploration',
      name: '探索任务',
      description: '探索游戏世界的各个区域',
      icon: '🗺️',
      quests: [],
      unlockLevel: 5
    };

    // 社交任务分类
    const socialCategory: QuestCategory = {
      id: 'social',
      name: '社交任务',
      description: '与NPC建立关系和友谊',
      icon: '👥',
      quests: [],
      unlockLevel: 3
    };

    // 科学任务分类
    const scienceCategory: QuestCategory = {
      id: 'science',
      name: '科学任务',
      description: '参与前沿科学研究和实验',
      icon: '🔬',
      quests: [],
      unlockLevel: 10
    };

    this.questCategories.set(cookingCategory.id, cookingCategory);
    this.questCategories.set(explorationCategory.id, explorationCategory);
    this.questCategories.set(socialCategory.id, socialCategory);
    this.questCategories.set(scienceCategory.id, scienceCategory);
  }

  // 创建任务链
  private createQuestChains() {
    // 大师傅的烹饪训练链
    const masterChefChain: QuestChain = {
      id: 'master_chef_training',
      name: '大师傅的烹饪训练',
      description: '跟随大师傅学习传统烹饪技艺',
      quests: [
        'basic_cooking_training',
        'intermediate_cooking_training',
        'advanced_cooking_training',
        'master_cooking_test'
      ],
      currentQuestIndex: 0,
      status: 'available',
      prerequisites: [],
      rewards: [
        { type: 'skill', value: 'master_cooking', amount: 1 },
        { type: 'currency', value: 'credits', amount: 5000 },
        { type: 'item', value: 'master_chef_apron', amount: 1 }
      ]
    };

    // 量子科学家的实验链
    const quantumExperimentChain: QuestChain = {
      id: 'quantum_experiment_series',
      name: '量子烹饪实验系列',
      description: '参与量子科学家的前沿烹饪实验',
      quests: [
        'quantum_mechanics_basics',
        'quantum_ingredient_preparation',
        'quantum_cooking_experiment',
        'quantum_recipe_creation'
      ],
      currentQuestIndex: 0,
      status: 'locked',
      prerequisites: ['master_chef_training'],
      rewards: [
        { type: 'skill', value: 'quantum_cooking', amount: 1 },
        { type: 'knowledge', value: 'quantum_secrets', amount: 1 },
        { type: 'item', value: 'quantum_cookware', amount: 1 }
      ]
    };

    this.questChains.set(masterChefChain.id, masterChefChain);
    this.questChains.set(quantumExperimentChain.id, quantumExperimentChain);
  }

  // 创建独立任务
  private createIndividualQuests() {
    // 基础烹饪训练任务
    const basicCookingTraining: Quest = {
      id: 'basic_cooking_training',
      title: '基础烹饪训练',
      description: '学习基本的烹饪技巧和食材处理',
      objectives: [
        {
          id: 'chop_vegetables',
          description: '切碎 10 种不同的蔬菜',
          type: 'craft',
          target: 'chopped_vegetables',
          amount: 10,
          current: 0,
          completed: false
        },
        {
          id: 'learn_basic_recipes',
          description: '学习 5 个基础菜谱',
          type: 'collect',
          target: 'basic_recipes',
          amount: 5,
          current: 0,
          completed: false
        },
        {
          id: 'practice_cooking',
          description: '完成 3 次基础烹饪',
          type: 'craft',
          target: 'basic_dishes',
          amount: 3,
          current: 0,
          completed: false
        }
      ],
      rewards: [
        { type: 'skill', value: 'basic_cooking', amount: 1 },
        { type: 'experience', value: 'cooking', amount: 100 },
        { type: 'currency', value: 'credits', amount: 200 }
      ],
      difficulty: 'easy',
      prerequisites: [],
      status: 'available'
    };

    // 街边美食挑战任务
    const streetFoodChallenge: Quest = {
      id: 'street_food_challenge',
      title: '街边美食挑战',
      description: '尝试制作各种街边美食',
      objectives: [
        {
          id: 'make_street_food',
          description: '制作 5 种不同的街边美食',
          type: 'craft',
          target: 'street_food_dishes',
          amount: 5,
          current: 0,
          completed: false
        },
        {
          id: 'sell_street_food',
          description: '成功销售 10 份街边美食',
          type: 'craft',
          target: 'sold_street_food',
          amount: 10,
          current: 0,
          completed: false
        }
      ],
      rewards: [
        { type: 'skill', value: 'street_food_cooking', amount: 1 },
        { type: 'currency', value: 'credits', amount: 500 },
        { type: 'item', value: 'street_vendor_cart', amount: 1 }
      ],
      difficulty: 'medium',
      prerequisites: ['basic_cooking_training'],
      status: 'available'
    };

    this.quests.set(basicCookingTraining.id, basicCookingTraining);
    this.quests.set(streetFoodChallenge.id, streetFoodChallenge);

    // 将任务添加到相应分类
    const cookingCategory = this.questCategories.get('cooking');
    if (cookingCategory) {
      cookingCategory.quests.push(basicCookingTraining, streetFoodChallenge);
    }
  }

  // 接受任务
  acceptQuest(questId: string, playerData: any): boolean {
    const quest = this.quests.get(questId);
    if (!quest || quest.status !== 'available') {
      return false;
    }

    // 检查前置条件
    if (!this.checkPrerequisites(quest.prerequisites, playerData)) {
      return false;
    }

    // 创建任务进度
    const progress: QuestProgress = {
      questId,
      currentStep: 0,
      completedObjectives: [],
      startTime: new Date()
    };

    this.playerQuestProgress.set(questId, progress);
    this.activeQuests.add(questId);
    quest.status = 'active';

    return true;
  }

  // 检查前置条件
  private checkPrerequisites(prerequisites: string[], playerData: any): boolean {
    return prerequisites.every(prereq => {
      // 检查等级要求
      if (prereq.startsWith('level_')) {
        const requiredLevel = parseInt(prereq.split('_')[1]);
        return playerData.level >= requiredLevel;
      }

      // 检查已完成的任务
      if (prereq.startsWith('quest_')) {
        const questId = prereq.split('_')[1];
        return this.playerQuestProgress.get(questId)?.completedObjectives.length === 
               this.quests.get(questId)?.objectives.length;
      }

      // 检查技能要求
      if (prereq.startsWith('skill_')) {
        const [skillName, requiredLevel] = prereq.split('_').slice(1);
        const playerSkill = playerData.skills?.find((s: any) => s.name === skillName);
        return playerSkill && playerSkill.level >= parseInt(requiredLevel);
      }

      return true;
    });
  }

  // 更新任务进度
  updateQuestProgress(questId: string, objectiveId: string, progress: number): boolean {
    const quest = this.quests.get(questId);
    const questProgress = this.playerQuestProgress.get(questId);

    if (!quest || !questProgress) {
      return false;
    }

    const objective = quest.objectives.find(obj => obj.id === objectiveId);
    if (!objective) {
      return false;
    }

    objective.current = Math.min(progress, objective.amount);
    
    if (objective.current >= objective.amount && !objective.completed) {
      objective.completed = true;
      questProgress.completedObjectives.push(objectiveId);
      
      // 检查任务是否完成
      if (this.isQuestCompleted(questId)) {
        this.completeQuest(questId);
      }
    }

    return true;
  }

  // 检查任务是否完成
  private isQuestCompleted(questId: string): boolean {
    const quest = this.quests.get(questId);
    if (!quest) return false;

    return quest.objectives.every(obj => obj.completed);
  }

  // 完成任务
  private completeQuest(questId: string): void {
    const quest = this.quests.get(questId);
    const questProgress = this.playerQuestProgress.get(questId);

    if (!quest || !questProgress) return;

    quest.status = 'completed';
    questProgress.actualCompletionTime = new Date();
    this.activeQuests.delete(questId);

    // 处理任务链进度
    this.updateQuestChainProgress(questId);

    // 发放奖励
    this.grantQuestRewards(quest.rewards);
  }

  // 更新任务链进度
  private updateQuestChainProgress(completedQuestId: string): void {
    for (const chain of this.questChains.values()) {
      const questIndex = chain.quests.indexOf(completedQuestId);
      if (questIndex !== -1 && questIndex === chain.currentQuestIndex) {
        chain.currentQuestIndex++;
        
        if (chain.currentQuestIndex >= chain.quests.length) {
          chain.status = 'completed';
        } else {
          // 解锁下一个任务
          const nextQuestId = chain.quests[chain.currentQuestIndex];
          const nextQuest = this.quests.get(nextQuestId);
          if (nextQuest) {
            nextQuest.status = 'available';
          }
        }
        break;
      }
    }
  }

  // 发放任务奖励
  private grantQuestRewards(rewards: QuestReward[]): void {
    rewards.forEach(reward => {
      switch (reward.type) {
        case 'experience':
          console.log(`获得经验: ${reward.value} x${reward.amount}`);
          break;
        case 'skill':
          console.log(`获得技能: ${reward.value} x${reward.amount}`);
          break;
        case 'currency':
          console.log(`获得货币: ${reward.value} x${reward.amount}`);
          break;
        case 'item':
          console.log(`获得物品: ${reward.value} x${reward.amount}`);
          break;
        case 'knowledge':
          console.log(`获得知识: ${reward.value} x${reward.amount}`);
          break;
      }
    });
  }

  // 获取可用任务
  getAvailableQuests(playerData: any): Quest[] {
    return Array.from(this.quests.values()).filter(quest => {
      if (quest.status !== 'available') return false;
      return this.checkPrerequisites(quest.prerequisites, playerData);
    });
  }

  // 获取活跃任务
  getActiveQuests(): Quest[] {
    return Array.from(this.activeQuests).map(questId => this.quests.get(questId)!);
  }

  // 获取任务进度
  getQuestProgress(questId: string): QuestProgress | undefined {
    return this.playerQuestProgress.get(questId);
  }

  // 获取任务分类
  getQuestCategories(): QuestCategory[] {
    return Array.from(this.questCategories.values());
  }

  // 获取任务链
  getQuestChains(): QuestChain[] {
    return Array.from(this.questChains.values());
  }

  // 获取任务详情
  getQuest(questId: string): Quest | undefined {
    return this.quests.get(questId);
  }

  // 放弃任务
  abandonQuest(questId: string): boolean {
    const quest = this.quests.get(questId);
    if (!quest || quest.status !== 'active') {
      return false;
    }

    quest.status = 'available';
    this.playerQuestProgress.delete(questId);
    this.activeQuests.delete(questId);

    // 重置任务目标
    quest.objectives.forEach(obj => {
      obj.current = 0;
      obj.completed = false;
    });

    return true;
  }

  // 获取任务统计
  getQuestStatistics(): {
    total: number;
    available: number;
    active: number;
    completed: number;
    failed: number;
  } {
    const quests = Array.from(this.quests.values());
    return {
      total: quests.length,
      available: quests.filter(q => q.status === 'available').length,
      active: quests.filter(q => q.status === 'active').length,
      completed: quests.filter(q => q.status === 'completed').length,
      failed: quests.filter(q => q.status === 'failed').length
    };
  }
}

// 导出单例实例
export const questManager = new QuestManager(); 