const { generateMonster, calculateDrops } = require('./game-data');

// 战斗系统
class CombatSystem {
  constructor() {
    this.activeBattles = new Map();
  }

  // 开始战斗
  startBattle(playerId, monsterType, level = null) {
    const monster = generateMonster(monsterType, level);
    const battleId = `battle_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const battle = {
      id: battleId,
      playerId: playerId,
      monster: monster,
      turn: 'player', // 'player' or 'monster'
      status: 'active', // 'active', 'victory', 'defeat'
      startTime: new Date().toISOString(),
      log: [`遭遇了 ${monster.name}！`]
    };
    
    this.activeBattles.set(battleId, battle);
    return battle;
  }

  // 玩家攻击
  playerAttack(battleId, attackType = 'normal') {
    const battle = this.activeBattles.get(battleId);
    if (!battle || battle.status !== 'active' || battle.turn !== 'player') {
      return { error: '无效的战斗状态' };
    }

    // 计算伤害
    let damage = this.calculatePlayerDamage(attackType);
    let criticalHit = Math.random() < 0.15; // 15%暴击率
    
    if (criticalHit) {
      damage = Math.round(damage * 1.5);
      battle.log.push(`💥 暴击！造成了 ${damage} 点伤害！`);
    } else {
      battle.log.push(`⚔️ 攻击命中，造成了 ${damage} 点伤害`);
    }

    // 应用伤害
    battle.monster.hp = Math.max(0, battle.monster.hp - damage);

    // 检查怪物是否死亡
    if (battle.monster.hp <= 0) {
      battle.status = 'victory';
      battle.log.push(`🎉 击败了 ${battle.monster.name}！`);
      
      // 计算掉落
      const drops = calculateDrops(battle.monster);
      battle.rewards = drops;
      
      // 记录掉落日志
      drops.forEach(drop => {
        if (drop.type === 'credits') {
          battle.log.push(`💰 获得了 ${drop.amount} 信用点`);
        } else if (drop.type === 'material') {
          battle.log.push(`📦 获得了 ${drop.name} x${drop.amount}`);
        } else if (drop.type === 'equipment') {
          battle.log.push(`⚡ 获得了装备: ${drop.item.name}`);
        }
      });
      
      return { battle, victory: true };
    }

    // 怪物反击
    battle.turn = 'monster';
    return this.monsterAttack(battleId);
  }

  // 怪物攻击
  monsterAttack(battleId) {
    const battle = this.activeBattles.get(battleId);
    if (!battle || battle.status !== 'active') {
      return { error: '无效的战斗状态' };
    }

    // 计算怪物伤害
    const damage = Math.round(battle.monster.attack * (0.8 + Math.random() * 0.4));
    battle.log.push(`👹 ${battle.monster.name} 攻击了你，造成了 ${damage} 点伤害！`);

    // 切换回玩家回合
    battle.turn = 'player';

    return { battle, monsterDamage: damage };
  }

  // 计算玩家伤害
  calculatePlayerDamage(attackType) {
    const baseDamage = 30; // 基础攻击力
    
    switch (attackType) {
      case 'normal':
        return Math.round(baseDamage * (0.9 + Math.random() * 0.2));
      case 'heavy':
        return Math.round(baseDamage * 1.5 * (0.8 + Math.random() * 0.4));
      case 'quick':
        return Math.round(baseDamage * 0.7 * (0.9 + Math.random() * 0.2));
      default:
        return baseDamage;
    }
  }

  // 使用物品
  useItem(battleId, itemId) {
    const battle = this.activeBattles.get(battleId);
    if (!battle || battle.status !== 'active' || battle.turn !== 'player') {
      return { error: '无效的战斗状态' };
    }

    // 这里可以实现物品使用逻辑
    battle.log.push(`🧪 使用了物品`);
    battle.turn = 'monster';
    
    return this.monsterAttack(battleId);
  }

  // 逃跑
  flee(battleId) {
    const battle = this.activeBattles.get(battleId);
    if (!battle || battle.status !== 'active') {
      return { error: '无效的战斗状态' };
    }

    const fleeChance = 0.7; // 70%逃跑成功率
    if (Math.random() < fleeChance) {
      battle.status = 'fled';
      battle.log.push(`🏃 成功逃脱了！`);
      return { battle, fled: true };
    } else {
      battle.log.push(`❌ 逃跑失败！`);
      battle.turn = 'monster';
      return this.monsterAttack(battleId);
    }
  }

  // 获取战斗状态
  getBattle(battleId) {
    return this.activeBattles.get(battleId);
  }

  // 结束战斗
  endBattle(battleId) {
    this.activeBattles.delete(battleId);
  }

  // 生成随机遭遇
  generateRandomEncounter(playerLevel = 1) {
    const encounterTypes = Object.keys(require('./game-data').MONSTER_TYPES);
    const randomType = encounterTypes[Math.floor(Math.random() * encounterTypes.length)];
    
    // 根据玩家等级调整怪物等级
    const monsterLevel = Math.max(1, playerLevel + Math.floor(Math.random() * 3) - 1);
    
    return {
      type: randomType,
      level: monsterLevel,
      description: this.getEncounterDescription(randomType)
    };
  }

  // 获取遭遇描述
  getEncounterDescription(monsterType) {
    const descriptions = {
      STREET_GANG: [
        '在昏暗的小巷里，几个帮派成员挡住了你的去路...',
        '送餐途中，你遇到了想要"收保护费"的街头混混...',
        '一群帮派分子围了上来，看起来不怀好意...'
      ],
      CYBER_BEAST: [
        '废弃工厂区传来奇怪的咆哮声，一只变异生物出现了...',
        '赛博改造的野兽从阴影中跳出，眼中闪烁着红光...',
        '机械与血肉融合的怪物阻挡了你的道路...'
      ],
      AI_SECURITY: [
        '企业区的安保系统被激活，无人机开始追踪你...',
        'AI安保机器人检测到了"异常活动"...',
        '公司的防御系统将你识别为入侵者...'
      ]
    };
    
    const typeDescriptions = descriptions[monsterType] || ['遭遇了未知的威胁...'];
    return typeDescriptions[Math.floor(Math.random() * typeDescriptions.length)];
  }
}

module.exports = CombatSystem;