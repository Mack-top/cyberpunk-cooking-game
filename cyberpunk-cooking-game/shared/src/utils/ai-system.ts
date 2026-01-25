// AI 系统 - 智能 NPC 和动态剧情
export interface NPC {
  id: string;
  name: string;
  personality: NPCPersonality;
  knowledge: NPCKnowledge;
  relationships: NPCRelationship[];
  currentMood: Mood;
  dialogueTree: DialogueNode[];
  quests: Quest[];
  location: string;
  schedule: NPCSchedule[];
}

export interface NPCPersonality {
  traits: string[];
  interests: string[];
  fears: string[];
  goals: string[];
  communicationStyle: 'formal' | 'casual' | 'friendly' | 'hostile' | 'mysterious';
  emotionalRange: {
    min: number;
    max: number;
    current: number;
  };
}

export interface NPCKnowledge {
  cookingSkills: string[];
  worldLore: string[];
  personalHistory: string[];
  secrets: string[];
  rumors: string[];
}

export interface NPCRelationship {
  targetId: string;
  type: 'friend' | 'enemy' | 'mentor' | 'student' | 'family' | 'stranger';
  trustLevel: number; // 0-100
  familiarity: number; // 0-100
  lastInteraction: Date;
}

export interface Mood {
  primary: string;
  intensity: number; // 0-100
  modifiers: string[];
  duration: number; // 秒
}

export interface DialogueNode {
  id: string;
  text: string;
  conditions: DialogueCondition[];
  responses: DialogueResponse[];
  actions: DialogueAction[];
  nextNode?: string;
}

export interface DialogueCondition {
  type: 'playerLevel' | 'relationship' | 'questStatus' | 'time' | 'location' | 'item';
  value: any;
  operator: 'eq' | 'gt' | 'lt' | 'gte' | 'lte' | 'contains';
}

export interface DialogueResponse {
  text: string;
  effects: DialogueEffect[];
  nextNode?: string;
}

export interface DialogueEffect {
  type: 'relationship' | 'mood' | 'quest' | 'item' | 'knowledge';
  target: string;
  value: any;
}

export interface DialogueAction {
  type: 'giveQuest' | 'giveItem' | 'teachSkill' | 'changeMood' | 'moveTo';
  target: string;
  value: any;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  objectives: QuestObjective[];
  rewards: QuestReward[];
  timeLimit?: number;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  prerequisites: string[];
  status: 'available' | 'active' | 'completed' | 'failed';
}

export interface QuestObjective {
  id: string;
  description: string;
  type: 'collect' | 'craft' | 'defeat' | 'explore' | 'talk';
  target: string;
  amount: number;
  current: number;
  completed: boolean;
}

export interface QuestReward {
  type: 'experience' | 'item' | 'skill' | 'currency' | 'knowledge';
  value: any;
  amount: number;
}

export interface NPCSchedule {
  time: string; // HH:MM 格式
  activity: string;
  location: string;
  priority: 'low' | 'medium' | 'high';
}

import npcData from '../data/npcs.json';
import dialoguesData from '../data/dialogues.json';
import questsData from '../data/quests.json';

// AI 对话管理器
export class DialogueManager {
  private npcs: Map<string, NPC> = new Map();
  private currentDialogue: string | null = null;
  private dialogueHistory: DialogueHistory[] = [];

  constructor() {
    this.initializeDefaultNPCs();
  }

  // 初始化默认 NPC
  private initializeDefaultNPCs() {
    npcData.npcs.forEach((data: any) => {
      const npc: NPC = {
        ...data,
        relationships: [],
        dialogueTree: this.getDialogueTreeForNPC(data.id),
        quests: this.getQuestsForNPC(data.id)
      };
      this.npcs.set(npc.id, npc);
    });
  }

  private getDialogueTreeForNPC(npcId: string): DialogueNode[] {
    return (dialoguesData as any)[npcId] || [];
  }

  private getQuestsForNPC(npcId: string): Quest[] {
    return (questsData as any)[npcId] || [];
  }

  // 开始对话
  startDialogue(npcId: string, playerData: any): DialogueNode | null {
    const npc = this.npcs.get(npcId);
    if (!npc) return null;

    this.currentDialogue = npcId;
    const startNode = npc.dialogueTree.find(node => node.id === 'greeting');

    if (startNode) {
      this.logDialogue(npcId, 'system', '对话开始');
      return this.evaluateDialogueNode(startNode, playerData);
    }

    return null;
  }

  // 继续对话
  continueDialogue(responseIndex: number, playerData: any): DialogueNode | null {
    if (!this.currentDialogue) return null;

    const npc = this.npcs.get(this.currentDialogue);
    if (!npc) return null;

    const currentNode = this.getCurrentDialogueNode();
    if (!currentNode || !currentNode.responses[responseIndex]) return null;

    const response = currentNode.responses[responseIndex];

    // 应用效果
    this.applyDialogueEffects(response.effects, playerData);

    // 记录对话
    this.logDialogue(this.currentDialogue, 'player', response.text);

    // 获取下一个节点
    if (response.nextNode) {
      const nextNode = npc.dialogueTree.find(node => node.id === response.nextNode);
      if (nextNode) {
        return this.evaluateDialogueNode(nextNode, playerData);
      }
    }

    // 结束对话
    this.endDialogue();
    return null;
  }

  // 评估对话节点
  private evaluateDialogueNode(node: DialogueNode, playerData: any): DialogueNode | null {
    // 检查条件
    const canShow = this.checkDialogueConditions(node.conditions, playerData);
    if (!canShow) {
      // 寻找替代节点
      return this.findAlternativeNode(node, playerData);
    }

    return node;
  }

  // 检查对话条件
  private checkDialogueConditions(conditions: DialogueCondition[], playerData: any): boolean {
    return conditions.every(condition => {
      const value = this.getConditionValue(condition, playerData);

      switch (condition.operator) {
        case 'eq': return value === condition.value;
        case 'gt': return value > condition.value;
        case 'lt': return value < condition.value;
        case 'gte': return value >= condition.value;
        case 'lte': return value <= condition.value;
        case 'contains': return Array.isArray(value) ? value.includes(condition.value) : value.includes(condition.value);
        default: return false;
      }
    });
  }

  // 获取条件值
  private getConditionValue(condition: DialogueCondition, playerData: any): any {
    switch (condition.type) {
      case 'playerLevel': return playerData.level || 1;
      case 'relationship': return playerData.relationships?.[condition.value] || 0;
      case 'questStatus': return playerData.quests?.[condition.value]?.status || 'unknown';
      case 'time': return new Date().getHours();
      case 'location': return playerData.location || 'unknown';
      case 'item': return playerData.inventory?.[condition.value] || 0;
      default: return null;
    }
  }

  // 应用对话效果
  private applyDialogueEffects(effects: DialogueEffect[], playerData: any) {
    effects.forEach(effect => {
      switch (effect.type) {
        case 'relationship':
          this.updateRelationship(effect.target, effect.value);
          break;
        case 'mood':
          this.updateNPCMood(effect.target, effect.value);
          break;
        case 'quest':
          this.giveQuest(effect.target, effect.value);
          break;
        case 'item':
          this.giveItem(effect.target, effect.value);
          break;
        case 'knowledge':
          this.giveKnowledge(effect.target, effect.value);
          break;
      }
    });
  }

  // 更新关系
  private updateRelationship(targetId: string, value: number) {
    const npc = this.npcs.get(this.currentDialogue!);
    if (!npc) return;

    let relationship = npc.relationships.find(r => r.targetId === targetId);
    if (!relationship) {
      relationship = {
        targetId,
        type: 'stranger',
        trustLevel: 0,
        familiarity: 0,
        lastInteraction: new Date()
      };
      npc.relationships.push(relationship);
    }

    relationship.trustLevel = Math.max(0, Math.min(100, relationship.trustLevel + value));
    relationship.lastInteraction = new Date();
  }

  // 更新 NPC 心情
  private updateNPCMood(npcId: string, moodChange: any) {
    const npc = this.npcs.get(npcId);
    if (!npc) return;

    if (typeof moodChange === 'string') {
      npc.currentMood.primary = moodChange;
    } else if (typeof moodChange === 'number') {
      npc.currentMood.intensity = Math.max(0, Math.min(100, npc.currentMood.intensity + moodChange));
    }
  }

  // 给予任务
  private giveQuest(questId: string, questType: string) {
    // 这里应该与任务系统集成
    console.log(`给予任务: ${questId} (${questType})`);
  }

  // 给予物品
  private giveItem(itemId: string, itemType: string) {
    // 这里应该与物品系统集成
    console.log(`给予物品: ${itemId} (${itemType})`);
  }

  // 给予知识
  private giveKnowledge(knowledgeId: string, knowledgeType: string) {
    // 这里应该与知识系统集成
    console.log(`给予知识: ${knowledgeId} (${knowledgeType})`);
  }

  // 获取当前对话节点
  private getCurrentDialogueNode(): DialogueNode | null {
    // 这里应该实现对话状态管理
    return null;
  }

  // 寻找替代节点
  private findAlternativeNode(currentNode: DialogueNode, playerData: any): DialogueNode | null {
    // 实现替代节点查找逻辑
    return null;
  }

  // 结束对话
  endDialogue() {
    if (this.currentDialogue) {
      this.logDialogue(this.currentDialogue, 'system', '对话结束');
      this.currentDialogue = null;
    }
  }

  // 记录对话历史
  private logDialogue(npcId: string, speaker: string, text: string) {
    this.dialogueHistory.push({
      npcId,
      speaker,
      text,
      timestamp: new Date()
    });
  }

  // 获取对话历史
  getDialogueHistory(npcId?: string): DialogueHistory[] {
    if (npcId) {
      return this.dialogueHistory.filter(log => log.npcId === npcId);
    }
    return this.dialogueHistory;
  }

  // 获取 NPC 信息
  getNPC(npcId: string): NPC | undefined {
    return this.npcs.get(npcId);
  }

  // 获取所有 NPC
  getAllNPCs(): NPC[] {
    return Array.from(this.npcs.values());
  }

  // 更新 NPC 位置
  updateNPCLocation(npcId: string, location: string) {
    const npc = this.npcs.get(npcId);
    if (npc) {
      npc.location = location;
    }
  }

  // 更新 NPC 心情
  updateNPCMoodByTime() {
    this.npcs.forEach(npc => {
      // 根据时间和事件更新心情
      const hour = new Date().getHours();

      if (hour >= 6 && hour < 12) {
        npc.currentMood.primary = 'energetic';
        npc.currentMood.intensity = 70;
      } else if (hour >= 12 && hour < 18) {
        npc.currentMood.primary = 'focused';
        npc.currentMood.intensity = 60;
      } else if (hour >= 18 && hour < 22) {
        npc.currentMood.primary = 'tired';
        npc.currentMood.intensity = 40;
      } else {
        npc.currentMood.primary = 'sleepy';
        npc.currentMood.intensity = 20;
      }
    });
  }
}

// 对话历史记录
export interface DialogueHistory {
  npcId: string;
  speaker: string;
  text: string;
  timestamp: Date;
}

// 导出单例实例
export const dialogueManager = new DialogueManager(); 