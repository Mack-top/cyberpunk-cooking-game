// 势力任务生成系统 - 动态任务创建和管理
import { factionManager, Faction, PlayerFactionStatus } from './faction-relations';

export interface Mission {
  id: string;
  factionId: string;
  title: string;
  description: string;
  type: 'delivery' | 'combat' | 'stealth' | 'negotiation' | 'sabotage' | 'rescue' | 'investigation';
  difficulty: number;
  status: 'available' | 'active' | 'completed' | 'failed' | 'expired';
  
  objectives: Array<{
    id: string;
    description: string;
    type: 'location' | 'item' | 'target' | 'time' | 'stealth';
    target?: string;
    quantity?: number;
    completed: boolean;
  }>;

  rewards: {
    credits: number;
    experience: number;
    reputation: number;
    items: Array<{ id: string; name: string; quantity: number; rarity: string }>;
    faction_specific?: any;
  };

  requirements: {
    min_reputation: number;
    max_reputation?: number;
    equipment?: string[];
    skills?: string[];
    completed_missions?: string[];
    faction_relations?: Array<{ factionId: string; min_reputation: number }>;
  };

  constraints: {
    time_limit: number; // 小时
    location: string;
    stealth_required?: boolean;
    no_violence?: boolean;
    faction_exclusive?: boolean;
  };

  consequences: {
    success: Array<{ factionId: string; reputation_change: number; reason: string }>;
    failure: Array<{ factionId: string; reputation_change: number; reason: string }>;
    betrayal?: Array<{ factionId: string; reputation_change: number; reason: string }>;
  };

  created_at: Date;
  expires_at: Date;
  started_at?: Date;
  completed_at?: Date;
}

export class FactionMissionGenerator {
  private missionTemplates: Map<string, any>;
  private activeMissions: Map<string, Mission>;
  private missionHistory: Mission[];

  constructor() {
    this.missionTemplates = new Map();
    this.activeMissions = new Map();
    this.missionHistory = [];
    this.initializeMissionTemplates();
  }

  private initializeMissionTemplates() {
    // 配送任务模板
    this.missionTemplates.set('delivery_basic', {
      type: 'delivery',
      base_difficulty: 1,
      title_templates: ['紧急包裹配送', '机密文件运输', '特殊货物配送', '医疗用品运送'],
      objective_templates: [
        { type: 'location', description: '前往指定地点取货' },
        { type: 'location', description: '将货物安全送达目的地' },
        { type: 'time', description: '在时限内完成配送' }
      ]
    });

    // 战斗任务模板
    this.missionTemplates.set('combat_elimination', {
      type: 'combat',
      base_difficulty: 3,
      title_templates: ['清除敌对势力', '保护重要目标', '武装护送任务', '据点攻坚战'],
      objective_templates: [
        { type: 'target', description: '消灭指定目标' },
        { type: 'location', description: '控制关键区域' },
        { type: 'item', description: '夺取重要物品' }
      ]
    });

    // 潜行任务模板
    this.missionTemplates.set('stealth_infiltration', {
      type: 'stealth',
      base_difficulty: 4,
      title_templates: ['秘密潜入行动', '情报收集任务', '隐秘破坏行动', '监视目标行动'],
      objective_templates: [
        { type: 'location', description: '潜入目标设施' },
        { type: 'item', description: '获取机密信息' },
        { type: 'stealth', description: '避免被发现' }
      ]
    });

    // 谈判任务模板
    this.missionTemplates.set('negotiation_diplomacy', {
      type: 'negotiation',
      base_difficulty: 2,
      title_templates: ['外交谈判任务', '商业协议签署', '冲突调解任务', '和平谈判'],
      objective_templates: [
        { type: 'location', description: '前往谈判地点' },
        { type: 'target', description: '说服目标人物' },
        { type: 'item', description: '获得签署协议' }
      ]
    });
  }

  // 为指定势力生成任务
  generateMissionsForFaction(factionId: string, playerLevel: number = 1, count: number = 3): Mission[] {
    const faction = factionManager.getAllFactions().find(f => f.id === factionId);
    const playerStatus = factionManager.getPlayerStatus(factionId);
    
    if (!faction || !playerStatus) return [];

    const missions: Mission[] = [];
    const reputationLevel = Math.floor((playerStatus.reputation + 100) / 20);

    for (let i = 0; i < count; i++) {
      const mission = this.generateSingleMission(faction, playerStatus, reputationLevel, i);
      if (mission) {
        missions.push(mission);
        this.activeMissions.set(mission.id, mission);
      }
    }

    return missions;
  }

  private generateSingleMission(faction: Faction, playerStatus: PlayerFactionStatus, reputationLevel: number, index: number): Mission | null {
    const availableTemplates = this.getAvailableTemplates(faction.type, reputationLevel);
    if (availableTemplates.length === 0) return null;

    const template = availableTemplates[Math.floor(Math.random() * availableTemplates.length)];
    const difficulty = Math.max(1, reputationLevel + Math.floor(Math.random() * 3));

    const mission: Mission = {
      id: `${faction.id}_mission_${Date.now()}_${index}`,
      factionId: faction.id,
      title: this.generateMissionTitle(template, faction),
      description: this.generateMissionDescription(template, faction, difficulty),
      type: template.type,
      difficulty,
      status: 'available',
      
      objectives: this.generateObjectives(template, difficulty),
      rewards: this.generateRewards(faction, difficulty, reputationLevel),
      requirements: this.generateRequirements(difficulty, reputationLevel),
      constraints: this.generateConstraints(template, difficulty, faction),
      consequences: this.generateConsequences(faction, difficulty),
      
      created_at: new Date(),
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000 * (difficulty + 1))
    };

    return mission;
  }

  private getAvailableTemplates(factionType: string, reputationLevel: number): any[] {
    const templates = [];
    
    templates.push(this.missionTemplates.get('delivery_basic'));
    
    if (reputationLevel >= 2) {
      templates.push(this.missionTemplates.get('negotiation_diplomacy'));
    }
    
    if (reputationLevel >= 3) {
      templates.push(this.missionTemplates.get('combat_elimination'));
    }
    
    if (reputationLevel >= 4) {
      templates.push(this.missionTemplates.get('stealth_infiltration'));
    }

    return templates.filter(template => {
      if (!template) return false;
      
      switch (factionType) {
        case 'corporation':
          return ['delivery', 'negotiation', 'investigation'].includes(template.type);
        case 'gang':
          return ['combat', 'sabotage', 'delivery'].includes(template.type);
        case 'underground':
          return ['stealth', 'sabotage', 'investigation'].includes(template.type);
        case 'government':
          return ['combat', 'negotiation', 'rescue'].includes(template.type);
        case 'neutral':
          return true;
        default:
          return true;
      }
    });
  }

  private generateMissionTitle(template: any, faction: Faction): string {
    const titles = template.title_templates || ['未知任务'];
    const baseTitle = titles[Math.floor(Math.random() * titles.length)];
    return `${baseTitle} - ${faction.name}`;
  }

  private generateMissionDescription(template: any, faction: Faction, difficulty: number): string {
    return `${faction.name}需要你执行一项重要的${template.type}任务。这是一个难度为${difficulty}级的任务，需要你的专业技能。完成此任务将大大提升你在${faction.name}中的声望。`;
  }

  private generateObjectives(template: any, difficulty: number): Mission['objectives'] {
    const objectives: Mission['objectives'] = [];
    const objectiveTemplates = template.objective_templates || [];
    
    const objectiveCount = Math.min(difficulty + 1, 4);
    
    for (let i = 0; i < objectiveCount && i < objectiveTemplates.length; i++) {
      const objTemplate = objectiveTemplates[i];
      objectives.push({
        id: `obj_${i + 1}`,
        description: objTemplate.description,
        type: objTemplate.type,
        target: objTemplate.target,
        quantity: objTemplate.quantity || 1,
        completed: false
      });
    }

    return objectives;
  }

  private generateRewards(faction: Faction, difficulty: number, reputationLevel: number): Mission['rewards'] {
    const baseCredits = 100;
    const baseExperience = 50;
    const baseReputation = 5;

    const difficultyMultiplier = 1 + (difficulty - 1) * 0.5;
    const levelMultiplier = 1 + reputationLevel * 0.1;

    return {
      credits: Math.round(baseCredits * difficultyMultiplier * levelMultiplier),
      experience: Math.round(baseExperience * difficultyMultiplier * levelMultiplier),
      reputation: Math.round(baseReputation * difficultyMultiplier),
      items: this.generateItemRewards(difficulty, faction.type),
      faction_specific: this.generateFactionSpecificRewards(faction, difficulty)
    };
  }

  private generateItemRewards(difficulty: number, factionType: string): Array<{ id: string; name: string; quantity: number; rarity: string }> {
    const items = [];
    
    if (Math.random() < 0.6) {
      items.push({
        id: 'credits_bonus',
        name: '额外信用点',
        quantity: difficulty * 50,
        rarity: 'common'
      });
    }

    if (difficulty >= 3 && Math.random() < 0.4) {
      const specialItems = this.getSpecialItemsByFactionType(factionType);
      if (specialItems.length > 0) {
        const item = specialItems[Math.floor(Math.random() * specialItems.length)];
        items.push(item);
      }
    }

    return items;
  }

  private getSpecialItemsByFactionType(factionType: string): Array<{ id: string; name: string; quantity: number; rarity: string }> {
    switch (factionType) {
      case 'corporation':
        return [
          { id: 'tech_upgrade', name: '科技升级组件', quantity: 1, rarity: 'rare' },
          { id: 'corporate_access', name: '企业通行证', quantity: 1, rarity: 'uncommon' }
        ];
      case 'gang':
        return [
          { id: 'weapon_mod', name: '武器改装件', quantity: 1, rarity: 'rare' },
          { id: 'armor_plating', name: '装甲板', quantity: 1, rarity: 'uncommon' }
        ];
      case 'underground':
        return [
          { id: 'hacking_tool', name: '黑客工具', quantity: 1, rarity: 'rare' },
          { id: 'stealth_device', name: '隐形装置', quantity: 1, rarity: 'uncommon' }
        ];
      default:
        return [];
    }
  }

  private generateFactionSpecificRewards(faction: Faction, difficulty: number): any {
    switch (faction.id) {
      case 'neon_corp':
        return { tech_points: difficulty * 10 };
      case 'shadow_runners':
        return { hack_exp: difficulty * 15 };
      case 'steel_wolves':
        return { combat_exp: difficulty * 12 };
      default:
        return {};
    }
  }

  private generateRequirements(difficulty: number, reputationLevel: number): Mission['requirements'] {
    return {
      min_reputation: Math.max(-100, (difficulty - 1) * 15 - 50),
      max_reputation: difficulty >= 5 ? 80 : undefined,
      equipment: difficulty > 3 ? ['basic_scanner'] : [],
      skills: difficulty > 4 ? ['combat_level_1'] : [],
      completed_missions: difficulty > 2 ? [`basic_mission_${difficulty - 2}`] : []
    };
  }

  private generateConstraints(template: any, difficulty: number, faction: Faction): Mission['constraints'] {
    const baseTimeLimit = 24;
    const timeLimit = baseTimeLimit + (difficulty - 1) * 12;
    
    return {
      time_limit: timeLimit,
      location: faction.territory[Math.floor(Math.random() * faction.territory.length)],
      stealth_required: template.type === 'stealth',
      no_violence: template.type === 'negotiation',
      faction_exclusive: difficulty >= 4
    };
  }

  private generateConsequences(faction: Faction, difficulty: number): Mission['consequences'] {
    const reputationChange = 5 + difficulty * 2;
    
    return {
      success: [
        { factionId: faction.id, reputation_change: reputationChange, reason: '成功完成任务' }
      ],
      failure: [
        { factionId: faction.id, reputation_change: -Math.floor(reputationChange / 2), reason: '任务失败' }
      ],
      betrayal: [
        { factionId: faction.id, reputation_change: -reputationChange * 2, reason: '背叛势力' }
      ]
    };
  }

  // 获取活跃任务
  getActiveMissions(): Mission[] {
    return Array.from(this.activeMissions.values());
  }

  // 获取指定势力的任务
  getMissionsByFaction(factionId: string): Mission[] {
    return this.getActiveMissions().filter(mission => mission.factionId === factionId);
  }

  // 开始任务
  startMission(missionId: string): boolean {
    const mission = this.activeMissions.get(missionId);
    if (!mission || mission.status !== 'available') return false;

    mission.status = 'active';
    mission.started_at = new Date();
    return true;
  }

  // 完成任务
  completeMission(missionId: string, success: boolean): boolean {
    const mission = this.activeMissions.get(missionId);
    if (!mission || mission.status !== 'active') return false;

    mission.status = success ? 'completed' : 'failed';
    mission.completed_at = new Date();

    // 应用后果
    const consequences = success ? mission.consequences.success : mission.consequences.failure;
    consequences.forEach(consequence => {
      factionManager.updatePlayerReputation(
        consequence.factionId,
        consequence.reputation_change,
        consequence.reason
      );
    });

    // 移动到历史记录
    this.missionHistory.push(mission);
    this.activeMissions.delete(missionId);

    return true;
  }

  // 清理过期任务
  cleanupExpiredMissions(): void {
    const now = new Date();
    const expiredMissions: string[] = [];

    this.activeMissions.forEach((mission, id) => {
      if (now > mission.expires_at && mission.status === 'available') {
        mission.status = 'expired';
        expiredMissions.push(id);
      }
    });

    expiredMissions.forEach(id => {
      const mission = this.activeMissions.get(id);
      if (mission) {
        this.missionHistory.push(mission);
        this.activeMissions.delete(id);
      }
    });
  }

  // 获取任务历史
  getMissionHistory(): Mission[] {
    return [...this.missionHistory];
  }
}

// 导出单例实例
export const missionGenerator = new FactionMissionGenerator();