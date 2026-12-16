import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const stops = [
  {
    id: 'name',
    kicker: '第一站 · 名字',
    title: '两条像逗号的眉毛',
    image: 'images/scenes/doudou-name.webp',
    alt: '客厅的地板上，佳宜盘腿坐着，一只白色卷毛、身上有橙色斑块的小泰迪狗仰头看她，两条小眉毛像两个逗号',
    paragraphs: [
      '今年春天，妈妈从同事家抱回一只小狗。它只有一只鞋盒那么大，白色的卷毛上点缀着许多橙色的斑块，像有人把一小块一小块的橘子皮贴在了它身上。',
      '最特别的是它的两条小眉毛：短短的，弯弯的，一高一低，像两个小逗号。佳宜看着它，忽然就想起了奶奶煮的赤豆汤里浮着的那几颗豆子——于是它有了名字：豆豆。',
      '名字这个东西很奇怪。没有名字的时候，它只是一只小狗；有了名字以后，它就成了“我们家的”。'
    ]
  },
  {
    id: 'moon',
    kicker: '第二站 · 中秋',
    title: '它闻了闻月饼，坐得笔直',
    image: 'images/scenes/doudou-moon.webp',
    alt: '中秋的夜晚，阳台的小桌上摆着切开的月饼，豆豆坐得笔直，鼻子凑近月饼闻，佳宜伸手护着盘子',
    paragraphs: [
      '中秋那晚，月饼切成小块摆在阳台上。豆豆坐得笔直，鼻子往前伸，一寸一寸地靠近，鼻尖都快碰到盘子边了。',
      '佳宜把盘子端起来，说：“这个你不能吃。”豆豆的耳朵往下垂了一点，尾巴在地上轻轻扫了两下，像在商量。奶奶说，月饼太甜太油，狗吃了要生病，“它闻一闻，也算过节了”。',
      '于是那个晚上，它什么也没吃到，只闻了闻月饼、桂花的味道，还有月亮底下那一小片凉风。可它一直坐在桌边，谁也没有赶它走。'
    ]
  },
  {
    id: 'sweater',
    kicker: '第三站 · 毛衣',
    title: '穿上毛衣，它就不会走路了',
    image: 'images/scenes/doudou-freeze.webp',
    alt: '冬天的客厅里，一只穿橙红色手织小毛衣的泰迪狗僵在原地，四条腿分得很开，佳宜蹲在它面前笑',
    paragraphs: [
      '天冷了，奶奶拆了一件旧毛衣，给豆豆织了第一件小毛衣。橙红色的，领口收得刚刚好，尾巴那里还留了一个洞。',
      '第一次穿上的时候，豆豆像被谁按了开关，“啪”地僵住，四条腿分得很开，走三步就往旁边一坐。它扭头想咬背上的毛衣，咬了两下没咬到，很委屈地看了佳宜一眼。',
      '可是下楼以后，风那么大，它一次也没有抖。它走得有点别扭，却一直走在佳宜左边——那是它早就学会的位置。'
    ]
  },
  {
    id: 'dark',
    kicker: '第四站 · 停电',
    title: '停电的晚上，它对着墙叫',
    image: 'images/scenes/doudou-blackout.webp',
    alt: '停电的夜晚，客厅里只亮着一支手电筒，墙上有一只手的影子做成兔子，豆豆站在光里仰头看着墙，脖子伸得很长',
    paragraphs: [
      '停电的那个晚上，屋子里一下子黑透了。豆豆先是愣了一下，然后低低地叫了一声，不是凶，是有点怕。',
      '爸爸打开手电筒，光柱照在墙上。他把两只手叠在一起，墙上就出现了一只兔子，耳朵一抖一抖。豆豆仰着头看，看得脖子都伸长了，忽然对着墙叫了两声，好像那只兔子真的在那儿。',
      '佳宜笑得坐在地上。奶奶说，她小时候点煤油灯，也对着墙做过手影。那晚的黑暗不吓人了，它变成了一块可以演东西的幕布。'
    ]
  },
  {
    id: 'winter',
    kicker: '第五站 · 寒假',
    title: '它在门口，等一个寒假',
    image: 'images/scenes/doudou-winter-door.webp',
    alt: '冬天的门口，豆豆坐在门内，身上穿着小毛衣，鼻子贴着门缝，门外是灰白的天空和光秃秃的树枝',
    paragraphs: [
      '放假那天，佳宜把书包放在地上，蹲下来和豆豆说了很久的话。它听不太懂，但一直坐着，把下巴搁在她的膝盖上。',
      '它不知道“寒假”是什么。它只知道，从明天起，那个每天下午四点半会响的门，不会那么准时地响了；它只知道，有人会一整天在家，有人会陪它下楼，走那一条闻过一百遍的路。',
      '出门要扣好牵引绳，听见“咔”一声才算扣上。这是她们的约定，从它走丢过的那天起，一天也没有忘。'
    ]
  }
];

const stopSection = (stop, index) => `
  <article class="stop" id="${stop.id}">
    <div class="stop__marker" aria-hidden="true"><span>${String(index + 1).padStart(2, '0')}</span></div>
    <figure class="stop__image">
      <img src="${asset(stop.image)}" alt="${escapeHTML(stop.alt)}" width="1536" height="1024" loading="lazy" />
    </figure>
    <div class="stop__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>${stop.kicker}</p>
      <h2>${stop.title}</h2>
      ${stop.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
    </div>
  </article>
`;

const profile = [
  { label: '名字', value: '豆豆', note: '因为两条眉毛像两个逗号，也因为奶奶的赤豆汤' },
  { label: '品种', value: '泰迪', note: '白色卷毛，身上点缀许多橙色斑块' },
  { label: '到家', value: '2 月 28 日', note: '今年春天，妈妈从同事家抱回来' },
  { label: '年龄', value: '一岁多', note: '比去年高了一个头，牵引绳换成了长一点的那根' },
  { label: '喜欢', value: '肉干、拖鞋、晒太阳、等放学', note: '还有佳宜放学回来的那一声门响' },
  { label: '害怕', value: '黑、打雷、洗澡水、大狗', note: '还有甩起来的跳绳——绳子带的风，它不喜欢' }
];

const profileList = () =>
  profile
    .map(
      (item) => `
      <li class="pet-note__item">
        <span class="pet-note__label">${escapeHTML(item.label)}</span>
        <strong>${escapeHTML(item.value)}</strong>
        <span class="pet-note__note">${escapeHTML(item.note)}</span>
      </li>`
    )
    .join('');

const relatedStories = () => {
  const ids = [4, 15, 20, 21, 29, 35];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>豆豆出场的故事</p>
          <h2>六个日子，一只小狗</h2>
        </div>
        <a class="text-link" href="#/stories?category=pets">按“豆豆与动物”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map((story) => storyCard(story))
          .join('')}
      </div>
    </section>
  `;
};

export const doudouPage = {
  title: '豆豆的小窝',
  description:
    '豆豆是于家的一只泰迪狗：白色卷毛、橙色斑块、两条像逗号的眉毛。这个秋冬，它长高了一个头，穿上了第一件小毛衣，也学会在门口等放学。',
  render: () => `
    <div class="page page--wuxi">
      <section class="special-hero special-hero--wuxi">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>豆豆的小窝 · 第 04—35 篇</p>
            <h1>它叫豆豆，<br />已经一岁多了</h1>
            <p class="special-hero__lead">今年春天，妈妈从同事家抱回一只泰迪狗。它只有一只鞋盒那么大，白毛上点缀着橙色的斑，两条小眉毛像两个逗号。这个秋冬，它长高了一个头，有了第一件小毛衣，也学会在门口等放学。</p>
            <div class="special-hero__meta">
              <span>${icon('sun')} 2 月 28 日到家</span>
              <span>${icon('book')} 泰迪 · 白色卷毛</span>
              <span>${icon('heart')} 于家的一口人</span>
            </div>
            <a class="button button--primary" href="#/stories/20">从它的第一件毛衣读起 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image special-hero__image--wide">
            <img src="${asset('images/scenes/doudou-sweater.webp')}" alt="冬天的楼下，一只穿橙红色手织小毛衣的白色卷毛泰迪狗站着，四条腿分得很开，尾巴轻轻摇" width="1536" height="1024" fetchpriority="high" />
            <figcaption>${icon('heart')} 豆豆 · 一岁多的小泰迪</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">一只小狗不会说话。它用鼻子闻，用尾巴摇，用一声很细的“嗯”告诉你它想下楼。</p>
          <p>这个专题把它这一个秋冬的事收在一起：名字的来历、中秋那晚闻过的一块月饼、第一件不会走路的小毛衣、停电的晚上对着墙叫的两声，还有一个关于“咔”的约定。</p>
        </section>

        <div class="stop-list">
          ${stops.map((stop, index) => stopSection(stop, index)).join('')}
        </div>

        <section class="reunion-note">
          <div class="reunion-note__head">
            <span class="reunion-note__icon">${icon('heart')}</span>
            <div>
              <p class="eyebrow"><span class="eyebrow__line"></span>小档案</p>
              <h2>豆豆的六件事</h2>
            </div>
          </div>
          <ul class="pet-note">
            ${profileList()}
          </ul>
          <div class="reunion-note__links">
            <a class="text-link" href="#/stories/20">读《豆豆穿上了小毛衣》 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/stories/21">读《停电的晚上》 ${icon('arrowRight')}</a>
          </div>
        </section>

        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>和狗相处的小提醒</h2>
            <p>遇到不认识的狗，先问主人“我可以摸它吗”，再把手慢慢伸过去，让它先闻一闻；不要从背后突然摸，也不要在它吃饭、睡觉时打扰。出门一定扣好牵引绳，听见“咔”一声；天冷了给短毛的狗穿件薄衣，回家就要脱掉；狗不能吃山楂、葡萄、巧克力和洋葱。这些都写进了故事里：豆豆怕过大狗，也在停电的夜里怕过黑。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
