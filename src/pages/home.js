import { chapters } from '../data/chapters.js';
import { friends, grownups } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const friendById = (id) => friends.find((friend) => friend.id === id);
const grownupById = (id) => grownups.find((person) => person.id === id);
const placeholder = 'images/placeholder.svg';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 大一班</p>
      <h1 class="hero__title">你好，大班！<br /><span class="hero__name">我是于佳宜。</span></h1>
      <p class="hero__subtitle">这个学期，我们的教室从二楼搬到了三楼。我第一次当升旗手，第一次演一棵树，第一次在台上握住话筒，也掉了人生第一颗牙。秋天长一寸，我就长一寸；冬天最冷的那天，我学会了一边泡脚，一边等春天。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从三楼的风读起</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>35</strong><span>篇成长日记</span></div>
        <div><strong>5</strong><span>个故事章节</span></div>
        <div><strong>6</strong><span>位大一班朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="初秋早晨的幼儿园三楼走廊，佳宜背着姜黄色书包站在窗前，窗外梧桐叶刚开始发黄，米老师在教室门口招手" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 大班上学期</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('heart')} 教室搬到三楼</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“秋天长一寸，我也长一寸。”</p>
        <span>—— 于佳宜，5 岁 1 个月</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个学期</p>
    <h2>从“三楼的风”，到“寒假在门口”</h2>
    <p class="semester-intro__lead">9 月 2 日到 1 月 17 日。开学时，梧桐叶刚刚开始泛黄；放假前，我在玻璃上哈气，用手指种下三棵看不见的树。中间隔着的，是 35 个普通又不太普通的日子。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>9 月 — 1 月</p></div>
      <div><span>年龄</span><p>5 岁 1 个月 → 5 岁 6 个月</p></div>
      <div><span>教室</span><p>从二楼搬到三楼 · 二十一级台阶</p></div>
      <div><span>大事件</span><p>第一次升旗 · 绘本剧 · 跳绳一百下 · 第一颗牙</p></div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个五岁半的小女孩，开始学着“站住”</h2>
        <p>她会在国歌响起的时候手心出汗，会在台上忘了词又自己接下去，会在跳绳比赛里跳到腿软。她也愿意为一棵树站满二十五分钟，为一只仓鼠记下几点喝水，为刚认识的弟弟妹妹把故事讲慢一点。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 5 岁 1 个月 → 5 岁 6 个月</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>会做的事</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识大一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const petFeature = () => `
  <section class="section special-feature" id="doudou">
    <div class="special-feature__banner">
      <img src="${asset('images/scenes/doudou-sweater.webp')}" alt="冬天的楼下，一只穿橙红色手织小毛衣的白色卷毛泰迪狗站着，四条腿分得很开，尾巴轻轻摇" width="1536" height="1024" loading="lazy" />
      <div class="special-feature__banner-text">
        <span class="special-feature__badge">${icon('heart')} 贯穿全册 · 19 篇都有它</span>
        <h2>一只长大了的豆豆</h2>
        <p>去年春天来到于家的泰迪狗，现在一岁多了。它比去年高了一个头，会蹲在门口等放学，会把下巴搁在膝盖上。天冷了，奶奶拆了一件旧毛衣，给它织了第一件小毛衣。</p>
      </div>
    </div>
    <div class="special-feature__body">
      <div class="special-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里多了一个成员</p>
        <h3>它穿上毛衣，就不会走路了</h3>
        <p>第一次穿上的时候，豆豆像被谁按了开关，“啪”地僵住，四条腿分得很开，走三步就往旁边一坐。它想咬背上的毛衣，扭过脖子咬了两下，没咬到，很委屈地看了我一眼。可是下楼以后，风那么大，它一次也没有抖。</p>
        <div class="special-feature__actions">
          <a class="button button--primary" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
          <a class="text-link" href="#/stories/20">先读第 20 篇 ${icon('book')}</a>
        </div>
      </div>
      <ol class="special-steps">
        ${[4, 15, 20, 21, 29, 35]
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map(
            (story) => `<li>
              <a href="#/stories/${story.id}">
                <span>${String(story.id).padStart(2, '0')}</span>
                <strong>${escapeHTML(story.title)}</strong>
                <small>${escapeHTML(story.summary.slice(0, 26))}…</small>
              </a>
            </li>`
          )
          .join('')}
      </ol>
    </div>
    <p class="special-safety">${icon('leaf')} 出门要扣好牵引绳，听见“咔”一声才算扣上；天冷了给短毛的狗穿件薄衣，回家就要脱掉；狗不能吃山楂、葡萄、巧克力和洋葱。</p>
  </section>
`;

const familyMember = (person) => `
  <a class="family-card" href="#/characters#${person.id}" style="--family-color:${person.color};--family-soft:${person.soft}">
    <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    <div>
      <span>${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description.split('。')[0])}。</p>
    </div>
  </a>
`;

const familySection = () => {
  const mom = grownupById('mom');
  return `
    <section class="section family-feature" id="family">
      <div class="family-feature__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>我的家</p>
          <h2>妈妈上早班，奶奶熬粥，爷爷量影子，爸爸画逃生图</h2>
          <p>妈妈换了一个早班，天没亮就出门，我给她写了一封画出来的信。奶奶在小雪那天晒了一排萝卜干，在腊八那天四点钟起来熬粥。爷爷用卷尺和粉笔量我的影子，把每一个节气记在一个磨白了边的小本子上。爸爸陪我练跳绳，也和我一起画了一张逃生图，贴在门背后。</p>
          <a class="text-link" href="#/stories/16">读《一封画出来的信》 ${icon('arrowRight')}</a>
        </div>
        <figure class="family-feature__portrait">
          <img src="${asset(mom.image)}" alt="${escapeHTML(mom.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>${icon('heart')} 妈妈 · 琦王花生的坚果柜台</figcaption>
        </figure>
      </div>
      <div class="family-grid">
        ${['dad', 'grandma', 'grandpa'].map((id) => familyMember(grownupById(id))).join('')}
      </div>
    </section>
  `;
};

const teacherSection = () => {
  const mi = grownupById('teacher-mi');
  const natasha = grownupById('teacher-natasha');
  return `
    <section class="section teacher-feature duo-feature" id="teachers">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
        <h2>米老师还在，娜塔莎老师也在</h2>
        <p>米老师把教室搬到三楼，在门口发下值日牌，说“从今天起，你们是这个幼儿园里最大的哥哥姐姐了”。娜塔莎老师教大家说 autumn、leaf 和 ice flower，说 ice flower 的时候，两只手张开，像捧着一朵很容易碎的花。</p>
      </div>
      <div class="duo-grid">
        <article class="duo-card" style="--duo-color:${mi.color};--duo-soft:${mi.soft}">
          <figure><img src="${asset(mi.image)}" alt="${escapeHTML(mi.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${mi.color};--tag-soft:${mi.soft}">大一班班主任</span>
            <h3>米老师</h3>
            <p>${escapeHTML(mi.description)}</p>
            <a class="text-link" href="#/characters#teacher-mi">看看米老师 ${icon('arrowRight')}</a>
          </div>
        </article>
        <article class="duo-card" style="--duo-color:${natasha.color};--duo-soft:${natasha.soft}">
          <figure><img src="${asset(natasha.image)}" alt="${escapeHTML(natasha.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${natasha.color};--tag-soft:${natasha.soft}">外教老师</span>
            <h3>娜塔莎老师</h3>
            <p>${escapeHTML(natasha.description)}</p>
            <a class="text-link" href="#/stories/17">读《大雪：窗上的冰花》 ${icon('arrowRight')}</a>
          </div>
        </article>
      </div>
    </section>
  `;
};

const classmateIds = ['liwenyun', 'fangjiatong', 'du-yifei', 'yangyilu', 'zhangshenpu'];

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const classmatesSection = () => `
  <section class="section characters-preview" id="classmates">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的同学们</p>
        <h2>五个人，五种把事情做好的方式</h2>
        <p>有人把整场的音乐记在心里，有人给跳绳量了三次长短，有人把冰花画了整整一页。有人演一朵花，整场没动一下。</p>
      </div>
      <a class="text-link" href="#/characters">看看所有人的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${classmateIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <p class="classmates-note">${icon('heart')} 这个学期，教室里还来了一位小客人：一只叫“米粒”的仓鼠，它周末要轮流跟小朋友回家。</p>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>大班上学期，分成五段小路</h2>
      <p>从三楼的风，到窗上的冰花，再到门口那个装着花种的纸包。每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const featuredIds = [6, 19, 30];

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>35 篇小日记</p>
        <h2>从三楼的一阵风，到寒假门口的一包花种</h2>
        <p>一杆国旗、一根跳绳、一颗摇动的牙、一锅熬了两个钟头的粥。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="35 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从《开学：三楼的风》开始</strong>
        <p>可以顺着读，也可以随手翻开一页。读过的故事会被悄悄记住。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>编辑挑出的三篇</h3>
        <span>分别关于一杆国旗、一颗牙，和没人看见的第一百下</span>
      </div>
      <div class="story-grid story-grid--three">
        ${featuredIds.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  const cover = story.cover?.src ? asset(story.cover.src) : asset(placeholder);
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${cover}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const twoBigEvents = () => `
  <section class="section mall-feature" id="events">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的两件大事</p>
      <h2>一杆国旗，和一根跳绳</h2>
      <p>升旗那天，我仰着头，把国旗一下一下送到最高的地方。跳绳那天，操场上只剩我一个人，把第一百下跳完了。</p>
    </div>
    <div class="mall-feature__grid">
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/scenes/flag-raising.webp')}" alt="清晨的幼儿园操场，佳宜双手握着旗绳仰头看国旗，张申浦站得笔直敬礼，全班小朋友在下面排队" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('star')} 第一次当升旗手</span>
          <h3>国歌一句，拉一下</h3>
          <p>彩排的时候我要么拉得太快，把国旗追得满杆子跑；要么拉得太慢，国歌都唱完了，旗还在半空。米老师说：“你不要想着把布拉上去，你要想着听歌。”演出那天，风把旗面打在我的脸上，我没有松手。</p>
          <a class="text-link" href="#/stories/6">读《第一次当升旗手》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/scenes/jump-rope.webp')}" alt="冬天的操场上，佳宜跳绳跳到脸红，张申浦举着手大声数数，李文允站得笔直认真地数，天已经快黑了" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('heart')} 跳绳比赛</span>
          <h3>九十二下，和第一百下</h3>
          <p>比赛时我一分钟跳了九十二下。放学以后，同学们都走了，张申浦留下来陪我数，一直数到一百。奶奶说，一百下不是一个大数字，是一百次不放弃。</p>
          <a class="text-link" href="#/stories/30">读《跳绳比赛：第一百下》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
    <div class="mall-feature__note">
      <span>${icon('leaf')} 两件小事里的大道理</span>
      <p>升旗教我们：有些事不能急，要跟着节奏走。跳绳教我们：跳得少不要紧，肯接着跳才要紧。这两句话，都比“你真棒”更有用。</p>
    </div>
  </section>
`;

const grandpaFeature = () => {
  const grandpa = grownupById('grandpa');
  return `
    <section class="section grandpa-feature" id="grandpa">
      <div class="grandpa-feature__grid">
        <figure class="grandpa-feature__visual">
          <img src="${asset('images/scenes/shadow-measure.webp')}" alt="秋天的傍晚，爷爷蹲在地上用卷尺量佳宜的影子，地上画着一道一道白色的粉笔线，豆豆蹲在旁边" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('leaf')} 爷爷的绿色小马扎</figcaption>
        </figure>
        <div class="grandpa-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>爷爷的秋天</p>
          <h2>“你踩不住时间，可是你量得住它”</h2>
          <p>秋分那天，爷爷带着卷尺和粉笔来量我的影子，每隔半小时画一道线。那些线连起来，像一把斜斜的梯子。霜降他拎来一箱柿子，说“冷一冷，它才知道要甜”。小寒他煮一壶姜茶，说“冷是从脚底上来的”。</p>
          <p>他把每一个节气都记在一个小本子上：晴，北风二级，佳宜五岁五个月。他说：“日子太快，不记就没了。”${escapeHTML(grandpa.description.split('。')[1] ?? '')}。</p>
          <div class="grandpa-feature__facts">
            <div><span>爷爷的装备</span><p>旧鸭舌帽 · 绿色小马扎 · 一根黄色卷尺 · 一个记节气的本子</p></div>
            <div><span>我们的约定</span><p>每个节气记一笔，明年今天再量一次影子</p></div>
          </div>
          <a class="text-link" href="#/stories/5">读《秋分：影子长了一点点》 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="special-safety">${icon('leaf')} 量影子、晒柿饼、煮姜茶都由大人带着做。热水壶和刀不碰，霜降的柿子要挑熟的，涩的还要再等两天。</p>
    </section>
  `;
};

const cultureFeature = () => {
  const items = [
    {
      image: 'images/scenes/midautumn.webp',
      alt: '中秋夜的小区桂花树下，奶奶指着月亮说话，佳宜仰头看，桌上摆着月饼和一只兔子灯笼',
      kicker: '中秋',
      title: '月亮是一只银碗',
      text: '奶奶说，月亮像一只银碗，里面装着想念。她把想外婆的那一份，也放在里面了。',
      href: '#/stories/4'
    },
    {
      image: 'images/scenes/chongyang-tea.webp',
      alt: '傍晚的阳台上，佳宜双手端着一杯菊花茶递给奶奶，花盆里插着一面从重阳糕上拔下来的小彩旗',
      kicker: '重阳',
      title: '插了旗，就算登了高',
      text: '我给奶奶泡了一杯菊花茶，把重阳糕上的小旗插进她的花盆。她说，她小时候，她妈妈也这么说。',
      href: '#/stories/8'
    },
    {
      image: 'images/scenes/winter-solstice.webp',
      alt: '冬至傍晚的餐桌，一家人围着大盆搓汤圆，佳宜手心托着一个歪歪的汤圆，桌上撒着糯米粉',
      kicker: '冬至',
      title: '不圆的时候，吃一口甜的',
      text: '我搓的汤圆像土豆，还长尾巴。奶奶说，人哪有天天圆的，不圆的时候，吃一口甜的，心里就圆一点。',
      href: '#/stories/22'
    }
  ];
  return `
    <section class="section culture-feature" id="culture">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
          <h2>一只银碗，一面小旗，一锅慢慢熬的粥</h2>
          <p>这个秋天和冬天，节日不是日历上的两个字。它们是手上的动作，是鼻子里的味道，是奶奶说的那些老话。</p>
        </div>
        <a class="text-link" href="#/culture">打开传统文化专题 ${icon('arrowRight')}</a>
      </div>
      <div class="culture-grid">
        ${items
          .map(
            (item) => `<a class="culture-card" href="${item.href}">
              <figure><img src="${asset(item.image)}" alt="${escapeHTML(item.alt)}" width="1024" height="768" loading="lazy" /></figure>
              <div>
                <span>${item.kicker}</span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>
            </a>`
          )
          .join('')}
      </div>
      <p class="special-safety">${icon('sun')} 热水、刀、灶台和蜡烛都由大人来管。小朋友可以帮着挑豆子、搓汤圆、插小旗，但不碰刀、不碰开水、不玩火。</p>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2025-09-02', title: '开学：三楼的风', text: '二十一级台阶，教室搬到了三楼。', href: '#/stories/1' },
    { date: '2025-09-29', title: '第一次当升旗手', text: '国歌一句，拉一下。国旗到顶，风把它整个撑开。', href: '#/stories/6' },
    { date: '2025-10-08', title: '国庆：一条会唱歌的街', text: '满街的红旗，爷爷说，那时候国庆只有一颗糖。', href: '#/stories/7' },
    { date: '2025-10-18', title: '秋游：捡一袋秋天', text: '一片有洞的叶子，是“风的门”。', href: '#/stories/9' },
    { date: '2025-11-14', title: '我的第一根跳绳', text: '绳子太长，甩起来总打在后脑勺上。', href: '#/stories/13' },
    { date: '2025-12-10', title: '绘本剧：我演一棵树', text: '台词只有一句“沙沙沙”，我站了二十五分钟。', href: '#/stories/18' },
    { date: '2025-12-12', title: '我的第一颗牙', text: '下牙扔屋顶，我试了三次才扔上去。', href: '#/stories/19' },
    { date: '2025-12-31', title: '元旦演出：我当小主持人', text: '话筒哑了，我放下它，自己喊了出来。', href: '#/stories/24' },
    { date: '2026-01-17', title: '寒假在门口', text: '米老师送了一包花种，春天种，夏天开。', href: '#/stories/35' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的时间线</p>
        <h2>从“三楼的风”，到“寒假在门口”</h2>
        <p>一个五岁一个月的小孩，走过一个秋天和一个很冷的冬天。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#8B5D52' : index > 5 ? '#A85A4E' : '#B98248'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会紧张到把“亲爱的老师们”说成“亲爱的老们”，会在跳绳输了的时候脸上挂不住，会把牙摇得不敢拔，也会怕黑、怕一个人待着。故事不急着讲道理，只把一个五岁半的小孩的一天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、大一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从五岁小孩的小事出发</h3>
        <p>一杆国旗、一根跳绳、一颗摇动的牙、一杯菊花茶。成长很少惊天动地，它更多藏在一个下午、一句“再试一次”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>每篇后面有“写作小课堂”</h3>
        <p>每篇故事的感想之后，都有一栏写作技巧：用了哪种修辞，句子好在哪里。孩子可以照着例子，写自己的影子、自己的第一颗牙。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K2-S1（中班上学期）、K2-S2（中班下学期）和 K3-S1（大班上学期）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${semesterIntro()}
        ${joyeIntro()}
        ${petFeature()}
        ${familySection()}
        ${teacherSection()}
        ${classmatesSection()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${twoBigEvents()}
        ${grandpaFeature()}
        ${cultureFeature()}
        ${entryTimeline()}
        ${philosophy()}
      </div>
    </div>
  `
};
