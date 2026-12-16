import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const placeholder = 'images/placeholder.svg';

const crafts = [
  {
    id: 'zhongqiu',
    kicker: '中秋',
    title: '一块月饼，一只烧了耳朵的兔子灯',
    image: 'images/scenes/craft-zhongqiu.webp',
    alt: '中秋的夜晚，阳台上摆着小桌和切开的月饼，佳宜提着一只纸做的兔子灯笼，一只长耳朵被蜡烛烧掉了一角，月亮又圆又低',
    stories: [4],
    lead: '中秋的月亮升得很低，像一只放在楼顶上的银碗。',
    paragraphs: [
      '月饼要切成小块。奶奶说，一块月饼切成好几份，一家人一人一份，“月亮是圆的，月饼要分着吃才圆”。佳宜分到的那一块里有半颗蛋黄，她咬一小口，把剩下的留给豆豆闻一闻。',
      '兔子灯笼是用竹篾和薄纸扎的，两只长耳朵，一颗红眼睛。蜡烛在里面一晃，兔子的影子就在墙上跑。那天佳宜提着它跑得太急，一只耳朵被烧掉了一角。她愣住了，奶奶说：“不要紧，是兔子自己跑得太快。”',
      '阳台上有一棵桂花树，风一过，细小的黄花落在栏杆上。奶奶说，桂花要等风来摇，人手摇下来的不算。佳宜就站在树下等，等头发上落了几粒，才舍得回屋。',
      '月亮最亮的时候，奶奶的银镯子在栏杆上亮了一下。佳宜问她为什么一直看月亮，奶奶说：“我小的时候，也这样看它。它没变，是我变了。”'
    ],
    activities: ['看看今晚的月亮是什么形状，把它画下来', '闻一闻桂花，或者尝一小口桂花味的点心', '用纸和竹签做一只简单的兔子灯（蜡烛由大人点）'],
    safety: '灯笼里的蜡烛由大人点、大人拿；纸灯笼要离窗帘和头发远一点。月饼和桂花点心少量尝，有坚果过敏的小朋友要先问过大人。'
  },
  {
    id: 'chongyang',
    kicker: '重阳',
    title: '一块重阳糕，一杯泡开的菊花茶',
    image: 'images/scenes/craft-chongyang.webp',
    alt: '重阳的早晨，奶奶把切成菱形的重阳糕端上桌，每块上面插着一面红纸小旗，窗边坐着太奶奶，手里捧着一杯菊花茶',
    stories: [8],
    lead: '重阳的早上，奶奶把重阳糕从蒸笼里端出来，热气把窗玻璃糊白了一层。',
    paragraphs: [
      '重阳糕上撒着红枣和核桃，切成菱形。奶奶在每一块上面插一面三角小旗，红纸剪的，插上去像一小片过节的天。“插了旗，就算登过高了。”她说。',
      '菊花茶是淡黄色的，杯底躺着几朵泡开的菊花。佳宜看着它们在水里一点一点打开，说像重新开了一次。太奶奶喝了一口，慢慢说：“这菊花，是去年的。”',
      '太奶奶九十一岁，走路要人扶。那天她坐在窗边，佳宜给她也插了一面小旗。太奶奶把小旗捏在手里看了很久，说：“我小的时候，也插过。”',
      '奶奶说，重阳要敬老。佳宜问为什么，奶奶想了想，说：“因为老人走过很多路，走累了，要有人陪他们坐一会儿。”'
    ],
    activities: ['给家里的老人倒一杯温水，陪他们坐一会儿', '用红纸剪一面小旗，插在点心或花盆上', '看看菊花茶里的花，画一朵泡开的菊花'],
    safety: '倒开水、端热杯由大人来做。剪纸要用圆头剪刀，剪下来的纸屑要收好，不丢在地上。'
  },
  {
    id: 'dongzhi',
    kicker: '冬至',
    title: '一碗汤圆，一粒花生，和一朵没涂完的梅花',
    image: 'images/scenes/craft-dongzhi.webp',
    alt: '冬至的厨房，桌上摆着一盘大小不一的汤圆，佳宜手上还沾着糯米粉，墙上贴着一枝九朵梅花的九九消寒图',
    stories: [22],
    lead: '冬至那天，天黑得最早。奶奶说，冬至大如年。',
    paragraphs: [
      '汤圆是全家一起搓的。奶奶把糯米粉加温水，揉成一个白白的面团，再揪成小块。佳宜搓的汤圆有大有小，还有一个被搓成了长条。奶奶说：“长条也煮，它自己会圆。”',
      '奶奶在一颗汤圆里藏了一粒花生米，说谁吃到谁有福气。佳宜吃到那一颗时，先是愣了一下，然后小心地把花生米吐在手心里，举给全家人看。',
      '墙上贴着一张九九消寒图，是一枝梅花，九朵，每朵九个花瓣。从冬至这天起，每天涂一片花瓣，涂完八十一片，春天就到了。佳宜涂了第一片，涂到花瓣外面去了一点，奶奶说：“涂出去也好看，像雪。”',
      '那天晚上，奶奶说，冬至是一年里最长的一个夜，“过了这一夜，白天就一天比一天长了”。'
    ],
    activities: ['数一数：九九消寒图一共有多少片花瓣？', '用黏土或面团搓几个“汤圆”，比比谁搓得圆', '冬至这天，晚上早一点睡'],
    safety: '煮汤圆的水和锅由大人操作。糯米黏，小朋友要小口吃，不要边跑边吃；对花生过敏的小朋友要提前告诉大人。'
  }
];

const craftSection = (craft, index) => `
  <article class="craft" id="${craft.id}" style="--craft-index:${index}">
    <figure class="craft__image">
      <img src="${asset(craft.image)}" alt="${escapeHTML(craft.alt)}" width="1024" height="768" loading="lazy" />
      <figcaption>${icon('sparkle')} ${craft.kicker} · 大一班的秋冬</figcaption>
    </figure>
    <div class="craft__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>第 ${String(index + 1).padStart(2, '0')} 个节日</p>
      <h2>${craft.title}</h2>
      <p class="craft__lead">${escapeHTML(craft.lead)}</p>
      ${craft.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
      <div class="craft__activities">
        <h3>${icon('clover')} 可以一起做的小事</h3>
        <ul>${craft.activities.map((activity) => `<li>${escapeHTML(activity)}</li>`).join('')}</ul>
      </div>
      <p class="craft__safety">${icon('sun')} ${escapeHTML(craft.safety)}</p>
      <div class="craft__stories">
        ${craft.stories
          .map((id) => {
            const story = getStoryById(id);
            return `<a class="craft__story" href="#/stories/${story.id}">
              <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
              <strong>${escapeHTML(story.title)}</strong>
              ${icon('arrowRight')}
            </a>`;
          })
          .join('')}
      </div>
    </div>
  </article>
`;

const solarSection = () => {
  const terms = [
    { id: 5, name: '秋分', text: '白天和黑夜一样长。爷爷在楼下的砖地上用粉笔画了一道线，量出佳宜的影子比上个月长了一点点。' },
    { id: 10, name: '霜降', text: '草叶上结了第一层薄薄的白霜。柿子还涩，要和一个苹果放在一起，等它慢慢变甜。' },
    { id: 17, name: '大雪', text: '窗玻璃上结了一片冰花，像一座小小的森林。杜一菲把它画满了一整页，说太阳一出来就没有了。' },
    { id: 27, name: '小寒', text: '一年里最冷的日子。方嘉桐把温度计插在门缝边，说最冷的地方不是操场，是门缝。' }
  ];
  return `
    <section class="section spring-feature" id="solar">
      <div class="spring-feature__grid">
        <figure class="spring-feature__image">
          <img src="${asset('images/scenes/autumn-equinox.webp')}" alt="秋分的下午，小区楼下的砖地上，爷爷蹲着用卷尺和粉笔量佳宜的影子，佳宜在旁边举着一个小本子" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('sun')} 爷爷的节气小本子</figcaption>
        </figure>
        <div class="spring-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>第五个专题 · 二十四节气</p>
          <h2>秋天不是一天来的，冬天也不是</h2>
          <p>爷爷有一个小本子，记天气，也记影子。秋分那天他量了一次，霜降那天又量了一次，小寒再量一次。数字加加减减，一个学期就在纸上走完了。</p>
          <ul class="rules-list">
            ${terms
              .map(
                (term) => `<li><span>${term.name}</span><p>${term.text} <a class="text-link" href="#/stories/${term.id}">读这一篇 ${icon('arrowRight')}</a></p></li>`
              )
              .join('')}
          </ul>
          <a class="text-link" href="#/chapters/3">走进冬天的第 3 章 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const relatedStories = () => {
  const ids = [4, 8, 22, 17, 27];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这个专题读完</p>
          <h2>五个关于节气和节日的故事</h2>
        </div>
        <a class="text-link" href="#/stories?category=culture">按“传统文化”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </section>
  `;
};

export const culturePage = {
  title: '传统文化专题',
  description: '中秋的月饼与兔子灯、重阳的重阳糕与菊花茶、冬至的汤圆与九九消寒图，还有秋分到小寒的四个节气：大班上学期的传统文化小专题，记录佳宜和大一班的朋友们怎样看、怎样做、怎样安全地参与。',
  render: () => `
    <div class="page page--culture">
      <section class="special-hero special-hero--culture">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
            <h1>一轮月亮，一块糕，<br />一碗汤圆。</h1>
            <p class="special-hero__lead">这个秋冬，大一班的教室里有三种味道：月饼的甜、重阳糕的热气，还有冬至那碗汤圆的糯米香。它们不是课本上的名词，是奶奶的手、一盏烧了耳朵的兔子灯，和一次耐心的等待。</p>
            <nav class="special-hero__nav" aria-label="专题内容">
              <a href="#zhongqiu">中秋</a>
              <a href="#chongyang">重阳</a>
              <a href="#dongzhi">冬至</a>
              <a href="#solar">节气</a>
            </nav>
            <a class="button button--primary" href="#/stories/4">从月亮开始 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image">
            <img src="${asset('images/scenes/craft-zhongqiu.webp')}" alt="中秋的夜晚，阳台上摆着小桌和切开的月饼，佳宜提着一只纸做的兔子灯笼，月亮又圆又低" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sparkle')} 一块月饼，一桌秋天</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">传统文化不一定在很远的地方。它可能在奶奶摇桂花的手上，在一块蒸得热腾腾的糕上，也在冬至那晚一只搓得歪歪的汤圆里。</p>
          <p>这个专题把第 4、8、22 篇放在一起，也把第 5、10、17、27 篇串起来，记录大一班怎样过中秋、重阳和冬至，也怎样跟着爷爷的小本子，从秋分一直走到小寒。每一件事都保留了小朋友能做的部分，也划清了必须由大人来做的边界。</p>
        </section>

        ${crafts.map((craft, index) => craftSection(craft, index)).join('')}
        ${solarSection()}
        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>我们怎样写“传统文化”</h2>
            <p>不把传统写成需要背诵的知识点，也不为了好看而省略安全边界。小朋友可以看、可以闻、可以揉、可以问；蒸笼、滚水、灯笼里的蜡烛和炉子，由大人来。故事里的每一种味道，都来自真实的生活经验。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
