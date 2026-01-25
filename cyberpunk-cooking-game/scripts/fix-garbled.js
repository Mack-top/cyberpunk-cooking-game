// Batch-fix garbled characters and broken JSX closing tags in client pages
// Usage: node scripts/fix-garbled.js

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TARGET_DIR = path.join(ROOT, 'client', 'src', 'pages');

/**
 * Recursively collect files with given extensions
 */
function collectFiles(dir, exts, out = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      collectFiles(p, exts, out);
    } else if (exts.includes(path.extname(e.name))) {
      out.push(p);
    }
  }
  return out;
}

const files = collectFiles(TARGET_DIR, ['.tsx', '.ts']);

// Common replacements
const replacements = [
  // Fix broken closing tags that lost '<'
  { r: /�\?\/(\w+)>/g, v: '</$1>' },
  // Remove leftover replacement chars
  { r: /�\?/g, v: '' },
  { r: /�/g, v: '' },
  // Emojis that lost VS16
  { r: /🗺�/g, v: '🗺️' },

  // Status strings
  { r: /运行�/g, v: '运行中' },
  { r: /维护�/g, v: '维护中' },
  { r: /校准�/g, v: '校准中' },

  // Rarity and difficulty
  { r: /稀�/g, v: '稀有' },
  { r: /普�/g, v: '普通' },
  { r: /新配�/g, v: '新配方' },
  { r: /已收�/g, v: '已收集' },
  { r: /已解�/g, v: '已解锁' },

  // UI texts
  { r: /主菜�/g, v: '主菜' },
  { r: /排行�/g, v: '排行榜' },
  { r: /菜谱�/g, v: '菜谱' },
  { r: /量子�/g, v: '量子币' },
  { r: /觉醒�/g, v: '觉醒度' },
  { r: /技能加�/g, v: '技能加成' },
  { r: /技能描�/g, v: '技能描述' },
  { r: /前置技�/g, v: '前置技能' },
  { r: /技能数�/g, v: '技能数据' },
  { r: /动态背景效�/g, v: '动态背景效果' },
  { r: /快速统�/g, v: '快速统计' },
  { r: /网络状�/g, v: '网络状态' },
  { r: /能量充�/g, v: '能量充值' },
  { r: /版本: \{module\.version\} �\?运行时间:/g, v: '版本: {module.version} · 运行时间:' },

  // Numbers with dangling marker
  { r: /微型游戏: (\d+)�/g, v: '微型游戏: $1' },
  { r: /研究�\s(\d+)/g, v: '研究数 $1' },
  { r: /改造等�\s(\d+)/g, v: '改造等级 $1' },

  // Common broken tags in JSX content where text swallowed '<'
  { r: />\s*([\u4e00-\u9fa5\w\s:#+%-]+)\s*\?\/(div|h\d|span|p|TabsTrigger)>/g, v: '>$1</$2>' },
];

let changed = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const before = content;
  for (const { r, v } of replacements) {
    content = content.replace(r, v);
  }
  if (content !== before) {
    fs.writeFileSync(file, content, 'utf8');
    changed++;
    console.log(`Fixed: ${path.relative(ROOT, file)}`);
  }
}

console.log(`Done. Updated ${changed} file(s).`);

