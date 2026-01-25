import { CombatEntity, CombatAbility, StatusEffect } from './combat-escort-system';

// 怪物类型定义
export type MonsterCategory = 'environmental' | 'cybernetic' | 'social';

export interface MonsterTemplate {
    id: string;
    name: string;
    category: MonsterCategory;
    baseStats: {
        health: number;
        attack: number;
        defense: number;
        speed: number;
        energy: number;
    };
    scaling: { // 每级成长系数
        health: number;
        attack: number;
        speed: number;
    };
    abilities: CombatAbility[];
    weaknesses: string[]; // 弱点标签 (e.g., 'emp', 'fire', 'psychological')
    resistances: string[]; // 抗性标签
    evolutionThreshold?: number; // 进化所需的战斗回合数
    evolutionId?: string; // 进化后的怪物ID模板
}

// 预定义状态效果 - 怪物专用
const MONSTER_EFFECTS: Record<string, StatusEffect> = {
    RAGE: {
        id: 'eff_rage',
        name: '暴怒',
        description: '攻击力大幅提升，但受到伤害增加',
        type: 'buff',
        duration: 3,
        currentDuration: 3,
        stats: { attack: 20, defense: -10 },
        icon: '💢'
    },
    OVERLOAD: {
        id: 'eff_overload',
        name: '系统过载',
        description: '速度大幅提升，每回合受到自身伤害',
        type: 'buff',
        duration: 99,
        currentDuration: 99,
        stats: { speed: 30 },
        icon: '⚡'
    },
    CONFUSION: {
        id: 'eff_confusion',
        name: '混乱',
        description: '命中率大幅下降',
        type: 'debuff',
        duration: 2,
        currentDuration: 2,
        stats: { attack: -5 }, // 命中率逻辑需在战斗系统中额外处理
        icon: '😵'
    }
};

// 预定义技能库
const MONSTER_ABILITIES: Record<string, CombatAbility> = {
    // 天气/环境类技能
    ACID_SPIT: {
        id: 'abl_acid_spit',
        name: '酸液喷吐',
        description: '造成伤害并降低目标防御',
        type: 'attack',
        energyCost: 20,
        cooldown: 2,
        currentCooldown: 0,
        damage: 15,
        targetType: '单体敌人',
        icon: '🧪',
        effects: [{
            id: 'corrosion', name: '腐蚀', description: '防御降低', type: 'debuff', duration: 3, currentDuration: 3, stats: { defense: -5 }, icon: '😶‍🌫️'
        }]
    },
    STORM_CALL: {
        id: 'abl_storm_call',
        name: '风暴呼唤',
        description: '提升自身速度，利用恶劣天气',
        type: 'buff',
        energyCost: 30,
        cooldown: 4,
        currentCooldown: 0,
        targetType: '自己',
        icon: '⛈️',
        effects: [{
            id: 'tailwind', name: '顺风', description: '速度提升', type: 'buff', duration: 3, currentDuration: 3, stats: { speed: 15 }, icon: '💨'
        }]
    },

    // 赛博类技能
    EMP_BLAST: {
        id: 'abl_emp_blast',
        name: 'EMP冲击',
        description: '造成能量伤害并削减目标能量',
        type: 'attack',
        energyCost: 40,
        cooldown: 3,
        currentCooldown: 0,
        damage: 25,
        targetType: '单体敌人',
        icon: '📡',
        // 削减能量逻辑需在战斗系统中特殊处理
    },
    FIREWALL: {
        id: 'abl_firewall',
        name: '自适应防火墙',
        description: '大幅提升防御力',
        type: 'buff',
        energyCost: 25,
        cooldown: 5,
        currentCooldown: 0,
        targetType: '自己',
        icon: '🛡️',
        effects: [{
            id: 'shield_up', name: '防火墙', description: '防御大幅提升', type: 'buff', duration: 2, currentDuration: 2, stats: { defense: 20 }, icon: '🧱'
        }]
    },

    // NPC/心理类技能
    MOCKERY: {
        id: 'abl_mockery',
        name: '精神嘲讽',
        description: '使目标愤怒，攻击提升但防御大幅下降',
        type: 'debuff',
        energyCost: 15,
        cooldown: 2,
        currentCooldown: 0,
        targetType: '单体敌人',
        icon: '🤬',
        effects: [MONSTER_EFFECTS.RAGE] // 赋予玩家 Rage
    },
    RED_TAPE: {
        id: 'abl_red_tape',
        name: '官僚主义',
        description: '降低目标速度，使其行动迟缓',
        type: 'debuff',
        energyCost: 30,
        cooldown: 4,
        currentCooldown: 0,
        targetType: '单体敌人',
        icon: '📜',
        effects: [{
            id: 'slow', name: '繁文缛节', description: '速度降低', type: 'debuff', duration: 3, currentDuration: 3, stats: { speed: -10 }, icon: '🐌'
        }]
    }
};

// 怪物数据库
export const MONSTER_DATABASE: Record<string, MonsterTemplate> = {
    // 1. 天气环境型 (Environmental)
    TOXIC_SLUDGE: {
        id: 'm_toxic_sludge',
        name: '剧毒淤泥怪',
        category: 'environmental',
        baseStats: { health: 120, attack: 15, defense: 5, speed: 8, energy: 100 },
        scaling: { health: 15, attack: 2, speed: 0.5 },
        abilities: [MONSTER_ABILITIES.ACID_SPIT],
        weaknesses: ['fire'],
        resistances: ['water', 'poison']
    },
    QUANTUM_STORM: {
        id: 'm_quantum_storm',
        name: '微型量子风暴',
        category: 'environmental',
        baseStats: { health: 80, attack: 25, defense: 0, speed: 20, energy: 150 },
        scaling: { health: 10, attack: 3, speed: 1.5 },
        abilities: [MONSTER_ABILITIES.STORM_CALL],
        weaknesses: ['emp'],
        resistances: ['physical']
    },

    // 2. 赛博路途型 (Cybernetic)
    ROGUE_DRONE: {
        id: 'm_rogue_drone',
        name: '失控安保无人机',
        category: 'cybernetic',
        baseStats: { health: 60, attack: 20, defense: 10, speed: 25, energy: 80 },
        scaling: { health: 8, attack: 2.5, speed: 1.2 },
        abilities: [MONSTER_ABILITIES.EMP_BLAST],
        weaknesses: ['emp', 'hack'],
        resistances: ['chemical'],
        evolutionThreshold: 5, // 5回合后进化
        evolutionId: 'm_rogue_drone_mk2'
    },
    NETRUNNER_PHANTOM: {
        id: 'm_netrunner_phantom',
        name: '网络幽灵',
        category: 'cybernetic',
        baseStats: { health: 100, attack: 10, defense: 5, speed: 15, energy: 200 },
        scaling: { health: 12, attack: 1.5, speed: 1 },
        abilities: [MONSTER_ABILITIES.FIREWALL, MONSTER_ABILITIES.EMP_BLAST],
        weaknesses: ['psychological'], // 心理攻击有效? 这里设定为怕干扰
        resistances: ['physical']
    },

    // 3. NPC刁难型 (Social)
    ANGRY_CUSTOMER: {
        id: 'm_angry_customer',
        name: '暴躁的客户',
        category: 'social',
        baseStats: { health: 150, attack: 5, defense: 0, speed: 10, energy: 100 },
        scaling: { health: 20, attack: 1, speed: 0.5 },
        abilities: [MONSTER_ABILITIES.MOCKERY],
        weaknesses: ['calm'], // 需特定安抚技能
        resistances: ['emp']
    },
    CORPORATE_MANAGER: {
        id: 'm_corp_manager',
        name: '中层管理者',
        category: 'social',
        baseStats: { health: 90, attack: 12, defense: 8, speed: 12, energy: 120 },
        scaling: { health: 10, attack: 1.5, speed: 0.8 },
        abilities: [MONSTER_ABILITIES.RED_TAPE],
        weaknesses: ['money'],
        resistances: ['logic']
    }
};

// 辅助函数：根据等级生成怪物实例
export const generateMonster = (templateId: string, level: number): CombatEntity => {
    const template = MONSTER_DATABASE[templateId];
    if (!template) {
        throw new Error(`Monster template ${templateId} not found`);
    }

    const { baseStats, scaling } = template;

    // 计算属性 (基础 + 成长)
    // 简单的线性成长，可改为曲线
    const health = Math.floor(baseStats.health + (level - 1) * scaling.health);
    const attack = Math.floor(baseStats.attack + (level - 1) * scaling.attack);
    const speed = Math.floor(baseStats.speed + (level - 1) * scaling.speed);

    return {
        id: `${template.id}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        name: template.name,
        level: level,
        type: 'enemy',
        faction: 'HOSTILE', // 默认敌对
        health: health,
        maxHealth: health,
        shield: 0,
        maxShield: 0,
        energy: baseStats.energy,
        maxEnergy: baseStats.energy,
        attack: attack,
        defense: baseStats.defense + Math.floor(level * 0.5),
        speed: speed,
        actionGauge: 0,
        maxActionGauge: 100,
        accuracy: 90,
        evasion: 5,
        criticalRate: 5,
        criticalDamage: 150,
        abilities: template.abilities.map(a => ({ ...a, currentCooldown: 0 })), // 复制技能并重置CD
        buffs: [],
        debuffs: [],
        aiType: template.category === 'environmental' ? 'aggressive' :
            template.category === 'social' ? 'support' : 'balanced'
    };
};
