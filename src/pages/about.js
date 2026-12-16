import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '星光国际幼儿园、于佳宜、米老师、李文允、方嘉桐、杜一菲、杨依鹿、张申浦、小狗豆豆、娜塔莎老师，以及这 35 个故事，都是为这个系列独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一面升到顶的国旗、一根打结的跳绳、一颗摇了一个星期的牙、一件穿上就不会走路的小毛衣。故事不追求惊天动地的转折，而是把一天认真看完：一个五岁多的孩子，是怎么从“我害怕”走到“我再试一次”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会在国歌响起的时候手心出汗，会在台上忘词又自己接下去，会在跳绳输给朋友时脸上挂不住。大人也会手忙脚乱：妈妈上早班前把信折了四折塞进围裙口袋，爸爸把逃生图贴歪了一点，撕下来重贴。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。每篇之后的“写作小课堂”，则把这一篇用过的写法拆开来，给孩子一支可以自己拿起来的笔。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const placeholder = 'images/placeholder.svg';

const sceneGallery = [
  { src: 'images/scenes/classroom.webp', label: '大一班的教室', note: '在三楼，窗台上摆着一排小植物和一只仓鼠笼，门边挂着值日牌' },
  { src: 'images/scenes/doudou-nest.webp', label: '豆豆的小窝', note: '客厅靠窗的角落，一只蓝色的垫子，和一件橙红色的小毛衣' },
  { src: 'images/scenes/playground.webp', label: '幼儿园的操场', note: '升旗台、跳绳的塑胶地，和一面被风吹得鼓起来的国旗' },
  { src: 'images/scenes/late-autumn.webp', label: '深秋的小区', note: '砖地上的粉笔线、落了一层的梧桐叶，和爷爷的卷尺' },
  { src: 'images/scenes/frost-window.webp', label: '三楼的窗', note: '窗玻璃上的冰花，像一座会融化的森林' },
  { src: 'images/scenes/twelfth-home.webp', label: '腊月的家', note: '四点就亮起来的厨房灯、泡在盆里的八样豆子、晾在阳台上的萝卜干' }
];

const faqs = [
  {
    q: '现在发布了哪些学期？',
    a: '这是一个计划跨越十八个学期的长期系列。目前完整创作、完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K2-S1（中班上学期）、K2-S2（中班下学期）与 K3-S1（大班上学期），各 35 篇。其余学期只做世界观与时间线规划，不会用大纲、占位故事或重复内容冒充已经完成的正文。'
  },
  {
    q: '插图是怎么画出来的？',
    a: '所有插图都是为本系列单独生成的原创画面：先按每个人物写出统一的外形设定，再按每一篇的画面说明逐张生成，风格保持温暖的水彩绘本感。人物、场景和道具尽量前后一致，画面里不出现任何文字、字母或水印。'
  },
  {
    q: '需要注册吗？会收集孩子的信息吗？',
    a: '不需要注册，也没有登录、后端或数据库。收藏、已读记录和字号偏好只保存在你自己的浏览器 localStorage 里，不会上传到任何服务器，也不会收集儿童个人信息。'
  },
  {
    q: '可以怎么读？',
    a: '可以按顺序从第 1 篇读到第 35 篇，也可以按章节、分类或关键词找。更适合亲子共读：读故事，聊两个问题，再一起看看篇末的写作小课堂，让孩子自己说说，他今天有没有也遇到类似的一小步。'
  },
  {
    q: '为什么佳宜说话这么简单？',
    a: '因为她才五岁多。这一册从五岁一个月写到五岁半，故事刻意保留了小小孩的短句、重复和具体想法：她会说“心里像被谁挖走了一块”，不会说“我懂得了时间的流逝”。这不是偷懒，而是这个系列最重要的真实感。'
  },
  {
    q: '豆豆是真的吗？',
    a: '豆豆是这个系列里最早出现的伙伴之一：一只白色卷毛、身上点缀橙色斑块、眉毛像两个逗号的泰迪狗。它今年春天到家，这个秋冬长高了一个头，有了第一件小毛衣。故事里它做的每件事，都按一只小狗能理解的方式写：它不懂“寒假”，只懂门响和气味。'
  }
];

export const aboutPage = {
  title: '关于我们',
  description: '《佳宜时光》的创作手记：星光国际幼儿园的世界观、创作原则、K3-S1 目录、十八学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个五岁半的小女孩，<br />走上了三楼。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文儿童成长故事。第五册记录于佳宜在幼儿园大班上学期的 35 天：教室搬到了三楼，她第一次当升旗手，第一次演一棵树，掉了人生第一颗牙；家里，豆豆穿上了奶奶织的第一件小毛衣。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} K3-S1 · 35 篇</span>
              <span>${icon('user')} 5—6 岁 · 亲子共读</span>
              <span>${icon('clover')} 星光国际幼儿园 · 大一班</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：摊开的图画本、蜡笔、一杯温水和窗台上的一盆小植物" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本翻开的书，一盒蜡笔，一整个秋冬。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果幼儿园是一张小地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>星光国际幼儿园</h3>
              <p>一所普通的城市幼儿园。大一班的教室在三楼，要走二十一级台阶。窗台上摆着一排小植物和一只仓鼠笼，门后贴着五条小约定。操场上有升旗台、滑梯和沙池，美工区的桌子上总铺着旧报纸；到了冬天，窗玻璃上会结满冰花。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>大班上学期</h3>
              <p>故事从九月二日的开学第一天开始，到一月十七日的散学结束。开学时梧桐叶刚刚泛黄，接着是中秋、秋游、霜降、立冬，再是冬至、元旦、腊八和小寒。日期、天气和衣物尽量连续，上一件小事会在下一周留下痕迹。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>大一班的一天</h3>
              <p>早上问好、自由玩、吃点心、做手工、吃午饭、午睡、等放学。升旗那天要比平时早到；绘本剧演出前，午睡谁也睡不着。一天重复很多遍，可是每一遍里，都有一点点不一样的事情发生。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢学会站住，也慢慢认识自己。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>三楼的教室、客厅靠窗的狗垫、升旗台、深秋的砖地、结满冰花的窗、腊月的厨房。这些地方很普通，但一个五岁多小孩的一天，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>K3-S1 完整目录</p>
            <h2>35 篇，一次看完</h2>
            <p>五个章节，每章七个故事。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>十八个学期，六百三十个小故事</h2>
            <p>从幼儿园小班到小学六年级，每年上下两个学期。每一学期 35 篇，跟着佳宜和朋友们一起长大。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.status === 'done' ? '已发布 · 35 篇' : '规划中'}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 我们只在正文真正完成之后，才会标记一个学期为“已发布”。规划中的学期不会提前生成虚构正文。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>原创插图</h3>
              <p>站内不引用任何外部图片链接。35 篇故事封面、章节封面、首页主图、人物设定图与专题场景图都已配齐；每张图都写好了替代文字，方便读屏与加载失败时阅读。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识大一班的朋友们 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/culture">看看传统文化专题 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在冬天的窗前微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              <p>佳宜，翻着这些日记，爸爸常常会停下来，想起你说话时轻轻皱起的眉头，想起你跑过来抱住我时头发上阳光的味道。有些日子真实地发生过，有些是从那些日子里长出来的想象。无论哪一种，都是你长大的痕迹。</p>
              <p>这个学期，爸爸陪你学跳绳。绳子太长，第一下就打到了你的后脑勺。我们把绳子解开，重新量，从一百一十厘米量到二百二十厘米。后来你跳到第一百下的时候，我在旁边数着，数得比你还紧张。佳宜，那天爸爸想告诉你的是：跳得慢不要紧，一直跳才要紧。</p>
              <p>爸爸看见过你蹲在路边看蚂蚁，看见过你把最后一颗糖分给朋友，也看见过你明明害怕，还是把手举起来。很多瞬间你也许早就忘了，爸爸却一直记得。</p>
              <p>爸爸希望，日记里的那个你——会好奇，会心软，也会在害怕的时候再试一次——能一直住在你心里。你可以不勇敢，可以犯错，可以慢一点，也可以在累了的时候回来。家不是要你考满分的地方，是你可以放心把眼泪和心事放下的地方。</p>
              <p>等你长大，再回头看这些日记，也许会觉得幼稚，也许会奇怪爸爸为什么记得这么清楚。没关系。爸爸只希望你能记得，曾经有一个人，那么认真地看见你、爱着你，认真到连你每一个普通的日子，都舍不得错过。</p>
              <p>爸爸会一直在你身后，做那个为你高兴、也随时等你回头的人。你慢慢长大，爸爸慢慢变老，但爱你这件事，不会变。</p>
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。人物图片与故事插图均为系列统一的原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
