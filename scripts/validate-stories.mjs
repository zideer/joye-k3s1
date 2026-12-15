import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = path.resolve('src/data/stories');
const files = (await readdir(dir))
  .filter((file) => /^\d{2}\.js$/.test(file))
  .sort();

const categories = new Set([
  'family',
  'school',
  'friendship',
  'growth',
  'imagination',
  'emotion',
  'season',
  'culture',
  'pets'
]);

const coreFriends = ['李文允', '方嘉桐', '杜一菲'];
const otherFriends = ['张申浦', '杨依鹿', '豆豆'];
const allFriends = [...coreFriends, ...otherFriends];
const countHan = (text) => (text.match(/[\u4e00-\u9fa5]/g) || []).length;
const minCoverage = { 李文允: 6, 方嘉桐: 6, 杜一菲: 4, 张申浦: 2, 杨依鹿: 2, 豆豆: 8 };

const stories = [];
let hasError = false;
let hasWarning = false;

for (const file of files) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href);
  stories.push({ file, ...mod.default });
}

const seen = new Set();
const dates = [];

for (const story of stories) {
  const errors = [];
  const warnings = [];
  const where = `${String(story.id).padStart(2, '0')}.js`;

  if (!/^\d{2}\.js$/.test(story.file) || String(story.id).padStart(2, '0') !== story.file.slice(0, 2)) {
    errors.push('文件名与 id 不一致');
  }
  if (seen.has(story.id)) errors.push('id 重复');
  seen.add(story.id);
  if (!story.title || !story.summary) errors.push('缺少标题或摘要');
  if (!story.date || Number.isNaN(new Date(story.date).getTime())) errors.push('日期无效');
  if (!story.age) errors.push('缺少年龄字段');
  if (!Number.isInteger(story.chapter) || story.chapter < 1 || story.chapter > 5) errors.push('篇章无效');
  if (!categories.has(story.category)) errors.push('分类无效');
  if (!Array.isArray(story.keywords) || story.keywords.length < 3) errors.push('关键词少于 3 个');
  if (!story.cover || !story.cover.alt || !story.cover.description || !story.cover.prompt) {
    errors.push('插画信息不完整');
  }
  if (story.cover && typeof story.cover.src !== 'string') {
    errors.push('cover.src 应为字符串（可留空，表示插画待补）');
  }
  if (!Array.isArray(story.body) || story.body.length < 6) errors.push('正文段落过少');
  if (!Array.isArray(story.questions) || story.questions.length !== 2) errors.push('亲子题不是 2 道');
  if (!story.reflection) errors.push('缺少故事感想');
  if (!story.writingTips || !Array.isArray(story.writingTips.items) || story.writingTips.items.length < 2) {
    errors.push('缺少写作技巧说明（至少 2 条）');
  } else if (story.writingTips.items.some((item) => !item.name || !item.note)) {
    errors.push('写作技巧缺少名称或说明');
  }
  if (!story.writingTips?.takeaway) errors.push('写作技巧缺少总结');
  if (story.date < '2024-09-01' || story.date > '2025-01-18') errors.push('日期超出本学期范围');

  const bodyCount = countHan((story.body || []).join(''));
  const reflectionCount = countHan(story.reflection || '');
  if (bodyCount < 900 || bodyCount > 2200) warnings.push(`正文 ${bodyCount} 字（目标 900—2200）`);
  if (reflectionCount < 50 || reflectionCount > 120) warnings.push(`感想 ${reflectionCount} 字（目标约 60—110）`);

  (story.questions || []).forEach((item, index) => {
    if (!item.q || !item.a || countHan(item.a) < 15) {
      errors.push(`第 ${index + 1} 道亲子题缺少问题或参考答案`);
    }
  });

  const text = (story.body || []).join('');
  if (text.includes('魏佳悦')) errors.push('出现了已转学人物“魏佳悦”');
  const mentions = allFriends.filter((name) => text.includes(name));
  dates.push({ id: story.id, date: story.date, chapter: story.chapter });

  if (errors.length) hasError = true;
  if (warnings.length) hasWarning = true;

  const marks = [errors.length ? `ERROR ${errors.join('；')}` : 'ok', warnings.length ? `warn: ${warnings.join('；')}` : '']
    .filter(Boolean)
    .join(' · ');

  console.log(
    `${where} ${String(story.title).padEnd(16, '　')} 正文 ${String(bodyCount).padStart(4)} 字 · 感想 ${String(
      reflectionCount
    ).padStart(3)} 字 · 人物 [${mentions.join('/') || '—'}] · ${marks}`
  );
}

if (stories.length !== 35) {
  console.log(`\n共 ${stories.length} 篇（目标 35 篇）`);
  hasError = true;
}

if (stories.some((story, index) => story.id !== index + 1)) {
  console.log('\n编号警告：故事编号应从 01 连续到 35。');
  hasWarning = true;
}

const firstText = (stories[0]?.body || []).join('');
if (stories[0] && (!firstText.includes('大班') || !firstText.includes('米老师'))) {
  console.log('\n第 1 篇应交代升入大班，并让米老师出场。');
  hasWarning = true;
}

for (let index = 1; index < dates.length; index += 1) {
  if (dates[index].date < dates[index - 1].date) {
    console.log(`\n时间线警告：第 ${dates[index].id} 篇日期早于第 ${dates[index - 1].id} 篇`);
    hasWarning = true;
  }
}

const coverage = Object.fromEntries(
  allFriends.map((name) => [
    name,
    stories.filter((story) => (story.body || []).join('').includes(name)).map((story) => story.id)
  ])
);
console.log('\n人物覆盖：');
for (const [name, ids] of Object.entries(coverage)) {
  console.log(`  ${name}: ${ids.length} 篇 (${ids.join(', ') || '无'})`);
}

for (const [name, min] of Object.entries(minCoverage)) {
  if (coverage[name].length < min) {
    console.log(`贯穿性警告：${name} 只出现在 ${coverage[name].length} 篇，建议不少于 ${min} 篇。`);
    hasWarning = true;
  }
}

for (let chapter = 1; chapter <= 5; chapter += 1) {
  const inChapter = stories.filter((story) => story.chapter === chapter);
  const withFriends = inChapter.filter((story) =>
    coreFriends.some((name) => (story.body || []).join('').includes(name))
  );
  if (withFriends.length < 2) {
    console.log(`章节警告：第 ${chapter} 章只有 ${withFriends.length} 篇出现核心同学，建议至少 2 篇。`);
    hasWarning = true;
  }
}

console.log(hasError ? '\n结果：存在错误，需要修正。' : hasWarning ? '\n结果：通过，但有警告。' : '\n结果：全部通过。');
process.exitCode = hasError ? 1 : 0;
