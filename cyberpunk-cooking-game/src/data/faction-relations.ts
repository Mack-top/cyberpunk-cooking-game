// 势力关系系统 - 赛博朋克势力网络
export interface Faction {
  id: string;
  name: string;
  description: string;
  type: 'corporation' | 'gang' | 'government' | 'underground' | 'neutral';
  territory: string[];
  leader: string;
  ideology: string;
  resources: {
    credits: number;
    influence: number;
    military: number;
    technology: number;
  };
  reputation: {
    min: number;
    max: number;
    current: number;
  };
  color: string;
  icon: string;
}

export interface FactionRelation {
  factionA: string;
  factionB: string;
  relationship: 'allied' | 'friendly' | 'neutral' | 'hostile' | 'war';
  strength: number; // -100 到 100
  history: Array<{
    date: Date;
    event: string;
    impact: number;
  }>;
}

export interface PlayerFactionStatus {
  factionId: string;
  reputation: number;
  rank: string;
  missions_completed: number;
  betrayals: number;
  last_interaction: Date;
  special_status?: 'wanted' | 'protected' | 'vip' | 'blacklisted';
}

// 势力数据
export const FACTIONS: Faction[] = [
  {
    id: 'neon_corp',
    name: '霓虹集团',
    description: '控制城市大部分商业区的超级企业，专注于生物技术和量子计算',
    type: 'corporation',
    territory: ['商业区', '科技园', '高档住宅区'],
    leader: '艾莉森·陈',
    ideology: '技术至上主义',
    resources: { credits: 10000000, influence: 95, military: 70, technology: 98 },
    reputation: { min: -100, max: 100, current: 0 },
    color: '#00FFFF',
    icon: '🏢'
  },
  {
    id: 'shadow_runners',
    name: '暗影行者',
    description: '地下黑客组织，专门从事信息窃取和网络战争',
    type: 'underground',
    territory: ['地下城', '废弃工厂', '数据中心'],
    leader: '零号',
    ideology: '信息自由',
    resources: { credits: 500000, influence: 60, military: 40, technology: 90 },
    reputation: { min: -100, max: 100, current: 0 },
    color: '#800080',
    icon: '💻'
  },
  {
    id: 'steel_wolves',
    name: '钢铁狼帮',
    description: '控制工业区的武装帮派，以改装载具和重型武器闻名',
    type: 'gang',
    territory: ['工业区', '废料场', '地下赛道'],
    leader: '铁拳杰克',
    ideology: '力量为王',
    resources: { credits: 200000, influence: 45, military: 85, technology: 30 },
    reputation: { min: -100, max: 100, current: 0 },
    color: '#FF4500',
    icon: '🐺'
  },
  {
    id: 'quantum_collective',
    name: '量子集合体',
    description: '神秘的科学家组织，研究量子技术和意识上传',
    type: 'neutral',
    territory: ['研究设施', '量子实验室', '隐秘基地'],
    leader: '博士X',
    ideology: '科学进步',
    resources: { credits: 800000, influence: 30, military: 20, technology: 95 },
    reputation: { min: -100, max: 100, current: 0 },
    color: '#FFD700',
    icon: '⚛️'
  },
  {
    id: 'city_guard',
    name: '城市卫队',
    description: '维持城市秩序的执法机构，装备先进的监控和武器系统',
    type: 'government',
    territory: ['政府区', '警察局', '监狱'],
    leader: '指挥官莱克斯',
    ideology: '法律与秩序',
    resources: { credits: 2000000, influence: 80, military: 90, technology: 75 },
    reputation: { min: -100, max: 100, current: 0 },
    color: '#0000FF',
    icon: '🛡️'
  },
  {
    id: 'neon_nomads',
    name: '霓虹游牧者',
    description: '自由的配送员联盟，穿梭于城市各个角落',
    type: 'neutral',
    territory: ['配送站', '中转点', '自由市场'],
    leader: '风行者',
    ideology: '自由贸易',
    resources: { credits: 300000, influence: 50, military: 35, technology: 60 },
    reputation: { min: -100, max: 100, current: 25 },
    color: '#00FF00',
    icon: '🏍️'
  }
];

// 势力关系矩阵
export const FACTION_RELATIONS: FactionRelation[] = [
  {
    factionA: 'neon_corp',
    factionB: 'city_guard',
    relationship: 'friendly',
    strength: 60,
    history: [
      { date: new Date('2024-01-15'), event: '签署安全合作协议', impact: 20 },
      { date: new Date('2024-03-10'), event: '联合打击黑客活动', impact: 15 }
    ]
  },
  {
    factionA: 'neon_corp',
    factionB: 'shadow_runners',
    relationship: 'hostile',
    strength: -75,
    history: [
      { date: new Date('2024-02-20'), event: '数据泄露事件', impact: -30 },
      { date: new Date('2024-04-05'), event: '网络攻击', impact: -25 }
    ]
  },
  {
    factionA: 'shadow_runners',
    factionB: 'steel_wolves',
    relationship: 'friendly',
    strength: 45,
    history: [
      { date: new Date('2024-02-14'), event: '武器交易合作', impact: 25 },
      { date: new Date('2024-03-22'), event: '联合行动', impact: 20 }
    ]
  },
  {
    factionA: 'shadow_runners',
    factionB: 'city_guard',
    relationship: 'hostile',
    strength: -80,
    history: [
      { date: new Date('2024-01-10'), event: '大规模逮捕行动', impact: -40 },
      { date: new Date('2024-03-15'), event: '监控系统破坏', impact: -20 }
    ]
  },
  {
    factionA: 'steel_wolves',
    factionB: 'city_guard',
    relationship: 'hostile',
    strength: -65,
    history: [
      { date: new Date('2024-02-05'), event: '街头冲突', impact: -35 },
      { date: new Date('2024-04-12'), event: '非法赛车取缔', impact: -15 }
    ]
  }
];

// 势力关系管理器
export class FactionRelationManager {
  private relations: Map<string, FactionRelation>;
  private playerStatus: Map<string, PlayerFactionStatus>;

  constructor() {
    this.relations = new Map();
    this.playerStatus = new Map();
    this.initializeRelations();
    this.initializePlayerStatus();
  }

  private initializeRelations() {
    FACTION_RELATIONS.forEach(relation => {
      const key = this.getRelationKey(relation.factionA, relation.factionB);
      this.relations.set(key, relation);
    });
  }

  private initializePlayerStatus() {
    FACTIONS.forEach(faction => {
      this.playerStatus.set(faction.id, {
        factionId: faction.id,
        reputation: faction.reputation.current,
        rank: this.calculateRank(faction.reputation.current),
        missions_completed: 0,
        betrayals: 0,
        last_interaction: new Date()
      });
    });
  }

  private getRelationKey(factionA: string, factionB: string): string {
    return [factionA, factionB].sort().join('-');
  }

  // 获取两个势力之间的关系
  getRelation(factionA: string, factionB: string): FactionRelation | null {
    const key = this.getRelationKey(factionA, factionB);
    return this.relations.get(key) || null;
  }

  // 更新势力关系
  updateRelation(factionA: string, factionB: string, impact: number, event: string) {
    const key = this.getRelationKey(factionA, factionB);
    let relation = this.relations.get(key);

    if (!relation) {
      relation = {
        factionA,
        factionB,
        relationship: 'neutral',
        strength: 0,
        history: []
      };
    }

    relation.strength = Math.max(-100, Math.min(100, relation.strength + impact));
    relation.relationship = this.calculateRelationshipType(relation.strength);

    relation.history.push({
      date: new Date(),
      event,
      impact
    });

    if (relation.history.length > 10) {
      relation.history = relation.history.slice(-10);
    }

    this.relations.set(key, relation);
  }

  private calculateRelationshipType(strength: number): 'allied' | 'friendly' | 'neutral' | 'hostile' | 'war' {
    if (strength >= 80) return 'allied';
    if (strength >= 40) return 'friendly';
    if (strength >= -40) return 'neutral';
    if (strength >= -80) return 'hostile';
    return 'war';
  }

  // 获取玩家与势力的状态
  getPlayerStatus(factionId: string): PlayerFactionStatus | null {
    return this.playerStatus.get(factionId) || null;
  }

  // 更新玩家声望
  updatePlayerReputation(factionId: string, change: number, reason: string) {
    const status = this.playerStatus.get(factionId);
    if (!status) return;

    const oldReputation = status.reputation;
    status.reputation = Math.max(-100, Math.min(100, status.reputation + change));
    status.rank = this.calculateRank(status.reputation);
    status.last_interaction = new Date();

    this.updateSpecialStatus(factionId, status);
    this.applyChainReaction(factionId, change, reason);

    console.log(`势力 ${factionId} 声望变化: ${oldReputation} -> ${status.reputation} (${reason})`);
  }

  private calculateRank(reputation: number): string {
    if (reputation >= 80) return '传奇';
    if (reputation >= 60) return '英雄';
    if (reputation >= 40) return '受尊敬的';
    if (reputation >= 20) return '友好的';
    if (reputation >= 0) return '中立的';
    if (reputation >= -20) return '不受欢迎的';
    if (reputation >= -40) return '敌视的';
    if (reputation >= -60) return '仇恨的';
    return '死敌';
  }

  private updateSpecialStatus(factionId: string, status: PlayerFactionStatus) {
    if (status.reputation <= -80) {
      status.special_status = 'wanted';
    } else if (status.reputation >= 80) {
      status.special_status = 'vip';
    } else if (status.betrayals >= 3) {
      status.special_status = 'blacklisted';
    } else {
      status.special_status = undefined;
    }
  }

  private applyChainReaction(sourceFactionId: string, reputationChange: number, reason: string) {
    FACTIONS.forEach(faction => {
      if (faction.id === sourceFactionId) return;

      const relation = this.getRelation(sourceFactionId, faction.id);
      if (!relation) return;

      let chainImpact = 0;

      if (relation.relationship === 'allied') {
        chainImpact = reputationChange * 0.5;
      } else if (relation.relationship === 'friendly') {
        chainImpact = reputationChange * 0.3;
      } else if (relation.relationship === 'hostile') {
        chainImpact = -reputationChange * 0.3;
      } else if (relation.relationship === 'war') {
        chainImpact = -reputationChange * 0.5;
      }

      if (Math.abs(chainImpact) >= 1) {
        const chainStatus = this.playerStatus.get(faction.id);
        if (chainStatus) {
          chainStatus.reputation = Math.max(-100, Math.min(100, chainStatus.reputation + chainImpact));
          chainStatus.rank = this.calculateRank(chainStatus.reputation);
        }
      }
    });
  }

  // 完成任务
  completeMission(factionId: string, missionType: string, success: boolean) {
    const status = this.playerStatus.get(factionId);
    if (!status) return;

    if (success) {
      status.missions_completed++;
      let reputationGain = 5;

      switch (missionType) {
        case 'delivery': reputationGain = 3; break;
        case 'combat': reputationGain = 8; break;
        case 'stealth': reputationGain = 6; break;
        case 'negotiation': reputationGain = 4; break;
        case 'sabotage': reputationGain = 10; break;
      }

      this.updatePlayerReputation(factionId, reputationGain, `完成${missionType}任务`);
    } else {
      this.updatePlayerReputation(factionId, -2, `任务失败`);
    }
  }

  // 获取势力战争状态
  getWarStatus(): Array<{ factionA: string, factionB: string, intensity: number }> {
    const wars: Array<{ factionA: string, factionB: string, intensity: number }> = [];
    
    this.relations.forEach(relation => {
      if (relation.relationship === 'war') {
        wars.push({
          factionA: relation.factionA,
          factionB: relation.factionB,
          intensity: Math.abs(relation.strength)
        });
      }
    });

    return wars;
  }

  // 获取所有势力数据
  getAllFactions(): Faction[] {
    return [...FACTIONS];
  }

  // 获取玩家所有势力状态
  getAllPlayerStatus(): PlayerFactionStatus[] {
    return Array.from(this.playerStatus.values());
  }
}

// 导出单例实例
export const factionManager = new FactionRelationManager();