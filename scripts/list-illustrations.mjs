import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const storyDir = path.join(root, 'src', 'data', 'stories');
const outFile = path.join(root, 'docs', 'illustrations.md');

const files = (await fs.readdir(storyDir))
  .filter((name) => /^\d{2}\.js$/.test(name))
  .sort();

const pick = (source, pattern, fallback = '') => {
  const match = source.match(pattern);
  return match ? match[1].trim() : fallback;
};

const rows = [];
const sections = [];

for (const file of files) {
  const raw = await fs.readFile(path.join(storyDir, file), 'utf8');
  const id = pick(raw, /id:\s*(\d+)/);
  const title = pick(raw, /title:\s*'([^']*)'/);
  const date = pick(raw, /date:\s*'([^']*)'/);
  const alt = pick(raw, /alt:\s*'([^']*)'/);
  const description = pick(raw, /description:\s*'([^']*)'/);
  const prompt = pick(raw, /prompt:\s*`([\s\S]*?)`/);

  rows.push(`| ${String(id).padStart(2, '0')} | ${date} | ${title} | ${alt} |`);
  sections.push(`### ${String(id).padStart(2, '0')} · ${title}（${date}）

- 画面：${alt}
- 描述：${description}
- 建议尺寸：1024 × 768（4:3），输出 raw-images/generated/story-${String(id).padStart(2, '0')}.png

\`\`\`text
${prompt}
\`\`\`
`);
}

const content = `# K3-S1 故事插图清单

35 篇故事的插图均已完成：源图为 \`raw-images/generated/story-NN.png\`，压缩后的成图在 \`public/images/stories/NN.webp\`，已写入各篇的 \`cover.src\`。下面的画面说明与英文提示词继续保留，便于后续重绘或调整。

补图流程：

1. 按清单生成 PNG，放进 \`raw-images/generated/\`，命名为 \`story-NN.png\`。
2. 运行 \`npm run images\`，会输出 \`public/images/stories/NN.webp\`。
3. 把 \`src/data/stories/NN.js\` 里的 \`cover.src\` 从 \`''\` 改为 \`'images/stories/NN.webp'\`。
4. 运行 \`npm run validate\` 与 \`npm run build\`，检查封面、卡片与分享图。

统一风格：温暖的原创儿童绘本插画，柔和的秋天与初冬光线，低饱和的姜黄 / 枫红 / 杏黄 / 雾蓝 / 暖棕，人物形象与人物设定图一致（佳宜：齐肩黑发、黄色星星发卡、姜黄色书包），画面中不出现任何文字、字母或水印。

## 一览表

| 篇 | 日期 | 标题 | 画面 |
| --- | --- | --- | --- |
${rows.join('\n')}

## 逐篇说明

${sections.join('\n')}
`;

await fs.mkdir(path.dirname(outFile), { recursive: true });
await fs.writeFile(outFile, content, 'utf8');
console.log(`已写入 ${outFile}，共 ${files.length} 篇。`);
