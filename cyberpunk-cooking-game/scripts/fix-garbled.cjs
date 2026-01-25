// Batch-fix garbled characters and broken JSX closing tags in client pages (CommonJS)
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
// 扫描整个 client/src 目录（包含 pages、data、widgets 等）
const TARGET_DIR = path.join(ROOT, 'client', 'src');

function collectFiles(dir, exts, out = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) collectFiles(p, exts, out);
    else if (exts.includes(path.extname(e.name))) out.push(p);
  }
  return out;
}

const files = collectFiles(TARGET_DIR, ['.tsx', '.ts']);

const replacements = [
  { r: /�\?\/(\w+)>/g, v: '</$1>' },
  // 常见乱码符号：统一去除或替换
  { r: /�\?/g, v: '' },
  { r: /�/g, v: '' },

  // 词语级修复
  { r: /烹饪会\?/g, v: '烹饪会话' },
  { r: /不存在\?/g, v: '不存在' },
  { r: /普通水\?/g, v: '普通水平' },
  { r: /大师\?/g, v: '大师之作' },
  { r: /传奇\?/g, v: '传奇品质' },
  { r: /神话\?/g, v: '神话级' },

  // 数据与类型词条
  { r: /普\?/g, v: '普通' },
  { r: /稀\?/g, v: '稀有' },
  { r: /刀\?/g, v: '刀具' },
  { r: /调料\?/g, v: '调料' },
  { r: /蛋白\?/g, v: '蛋白质' },
  { r: /碳水化合\?/g, v: '碳水化合物' },

  // 引号内被截断的稀有标记，如 '稀 ' 或 "稀 "
  { r: /(['"])稀\s*(['"])/g, v: '$1稀有$2' },
  // 文案类：需要声 -> 需要声望
  { r: /需要声\s/g, v: '需要声望 ' },

  { r: /🗺�/g, v: '🗺️' },
  { r: /运行�/g, v: '运行中' },
  { r: /维护�/g, v: '维护中' },
  { r: /校准�/g, v: '校准中' },
  { r: /稀�/g, v: '稀有' },
  { r: /普�/g, v: '普通' },
  { r: /新配�/g, v: '新配方' },
  { r: /已收�/g, v: '已收集' },
  { r: /已解�/g, v: '已解锁' },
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
  { r: /微型游戏: (\d+)�/g, v: '微型游戏: $1' },
  { r: /研究�\s(\d+)/g, v: '研究数 $1' },
  { r: /改造等�\s(\d+)/g, v: '改造等级 $1' },
  { r: />\s*([\u4e00-\u9fa5\w\s:#+%-]+)\s*\?\/(div|h\d|span|p|TabsTrigger)>/g, v: '>$1</$2>' },
];

let changed = 0;
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const before = content;
  for (const { r, v } of replacements) content = content.replace(r, v);
  if (content !== before) {
    fs.writeFileSync(file, content, 'utf8');
    changed++;
    console.log(`Fixed: ${path.relative(ROOT, file)}`);
  }
}
console.log(`Done. Updated ${changed} file(s).`);

