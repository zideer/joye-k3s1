import { friends, grownups, pets, classRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const spotlight = {
  joye: null,
  liwenyun: { id: 18, label: '第 18 篇 · 绘本剧：我演一棵树' },
  fangjiatong: { id: 23, label: '第 23 篇 · 等一场雪' },
  'du-yifei': { id: 17, label: '第 17 篇 · 大雪：窗上的冰花' },
  yangyilu: { id: 19, label: '第 19 篇 · 我的第一颗牙' },
  zhangshenpu: { id: 30, label: '第 30 篇 · 跳绳比赛：第一百下' }
};

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  const focus = spotlight[friend.id];
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ` : ''}${friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${focus ? `重点出场：${focus.label}` : '35 篇日记，都是她写的'}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const grownupCard = (person) => `
  <article class="grownup-card grownup-card--photo" style="--grownup-color:${person.color};--grownup-soft:${person.soft}">
    <figure class="grownup-card__photo">
      <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    </figure>
    <div class="grownup-card__body">
      <span class="grownup-card__role">${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description)}</p>
      <div class="grownup-card__likes">${person.likes.map((like) => `<span>${like}</span>`).join('')}</div>
    </div>
  </article>
`;

const petSection = () => {
  const pet = pets[0];
  return `
    <section class="clover-rules teacher-spotlight" aria-labelledby="pet-title" id="pet" style="--clover-color:${pet.color};--clover-soft:${pet.soft}">
      <div class="clover-rules__visual">
        <img src="${asset(pet.image)}" alt="${escapeHTML(pet.alt)}" width="900" height="1200" loading="lazy" />
        <span class="clover-rules__stamp">${icon('heart')} 家里的一口人</span>
      </div>
      <div class="clover-rules__content">
        <p class="eyebrow"><span class="eyebrow__line"></span>一位四条腿的朋友</p>
        <h2 id="pet-title">豆豆：一只有两个“逗号”的小狗</h2>
        <p class="clover-rules__note">${escapeHTML(pet.description)}</p>
        <div class="profile__details">
          <div><span>品种</span><p>泰迪（贵宾犬）</p></div>
          <div><span>特征</span><p>白色卷毛 · 橙色斑块 · 两条眉毛像逗号</p></div>
          <div><span>会做的事</span><p>蹲在门口等放学 · 把下巴搁在膝盖上 · 穿上毛衣不发抖</p></div>
        </div>
        <div class="profile__footer">
          <span class="profile__stories">重点出场：第 04、15、20、21、29、35 篇</span>
          <a class="text-link" href="#/doudou">走进豆豆的小窝 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

export const charactersPage = {
  title: '人物介绍',
  description: '认识于佳宜、李文允、方嘉桐、杜一菲、杨依鹿、张申浦和小狗豆豆，以及米老师、娜塔莎老师、爸爸妈妈、爷爷奶奶和大一班的其他大人。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 大一班</p>
            <h1>大一班的朋友们</h1>
            <p class="characters-hero__subtitle">一个日记的作者，五个一起长大的朋友，两位不一样的老师，每天在门口等他们的大人，还有一只会蹲在门口等放学的小狗。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} 6 位小朋友</span>
              <span>${icon('heart')} 9 位大人</span>
              <span>${icon('sun')} 2024—2025 学年上学期</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第 1 篇开始认识 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="佳宜和大一班的朋友们">
            ${['joye', 'du-yifei', 'liwenyun', 'fangjiatong']
              .map((id) => friends.find((friend) => friend.id === id))
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 大一班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是六个“完美小孩”。有人太安静，有人太着急，有人一开口就把自己的想法说得很大声，也有人做什么都要先看一看别人的脸。</p>
          <p>但他们会为一棵不动的树站满二十五分钟，会在朋友掉牙的时候先递一张纸巾，也会在跳绳比赛输掉的那天，陪着对方一直跳到第一百下。这个学期，他们还一起学会了一件事：站着不动、慢慢等一等，也是一种本事。</p>
        </section>

        <section class="clover-rules teacher-spotlight" aria-labelledby="teachers-title" id="teachers">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('sun')} 两位老师</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
            <h2 id="teachers-title">米老师的值日牌，和娜塔莎老师的 ice flower</h2>
            <p class="clover-rules__note">米老师继续带大一班。高高的马尾辫、米白色针织开衫和那枚向日葵胸针，和去年一样。这个学期，她把教室搬到了三楼，在门口发下值日牌，说：“从今天起，你们是这个幼儿园里最大的哥哥姐姐了。”娜塔莎老师教大家说 autumn、leaf 和 ice flower，说 ice flower 的时候，把两只手张开，像捧着一朵很容易碎的花。</p>
            <div class="teacher-mini">
              <a href="#/characters#teacher-natasha">
                <img src="${asset('images/characters/teacher-natasha.webp')}" alt="娜塔莎老师：栗棕色自然卷中长发、圆脸、细圆框眼镜、穿姜黄色针织开衫、胸前别着红苹果徽章的外教老师" width="900" height="1200" loading="lazy" />
                <span>娜塔莎老师 · 外教</span>
              </a>
              <p>她走路慢慢的，笑起来声音很亮，喜欢和小朋友一起坐在地板上。她教大家用英语说“leaf”，也说“careful”——小心一点，不是因为害怕，是因为手里有一样很容易碎的东西。</p>
            </div>
            <a class="text-link" href="#/stories/17">读《大雪：窗上的冰花》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="profiles" aria-label="大一班的小朋友">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        ${petSection()}

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在学着当大人</h2>
            <p>妈妈天没亮就去上早班，也把一封画出来的信带走；爸爸把逃生图贴在门背后，停电的晚上还在墙上做了一只兔子；爷爷一天量一次影子，说“你踩不住时间，可是你量得住它”。</p>
          </div>
          <div class="grownups-grid grownups-grid--photos">
            ${grownups.map((person) => grownupCard(person)).join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="class-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/classroom.webp')}" alt="大一班的教室：三楼窗边摆着一排小植物和一只仓鼠笼，墙上贴着孩子们的作品，门边挂着值日牌" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 大一班</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>贴在门后的小纸</p>
            <h2 id="class-rules-title">大一班的五条小约定</h2>
            <p class="clover-rules__note">这五条约定是米老师念、小朋友一起点头定下的。字是老师写的，小手指印是每个人自己按的。最后一条，是消防演习那天，大家一起补上的。</p>
            <ol class="rules-list">
              ${classRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/12">读《消防演习：弯下腰，捂住鼻子》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="name-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/joye.webp')}" alt="于佳宜：齐肩黑发、左侧别着黄色星星发卡、背姜黄色小书包的小女孩" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('star')} 名字的故事</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>为什么叫于佳宜</p>
            <h2 id="name-title">“佳”是美好，“宜”是刚刚好</h2>
            <p class="clover-rules__note">爸爸说，他希望女儿开心多一点点，也不用太多，刚刚好就好。英文名 Joye，是暑期体验课上老师听到“Joy”时写下来的。到了大班，她已经会把这个名字一笔一画写在成长袋里的硬卡上，虽然“宜”字的最后一横还是有点歪。</p>
            <a class="text-link" href="https://zideer.github.io/joye-k1s1/#/stories/1">去小班读《我的名字叫于佳宜》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>大班上学期读完了，还有一个春天在前面。豆豆还会长大，小仓鼠米粒过完年就回来，杜一菲的画本翻到了新的一页，张申浦还是跳得最快也最急的那一个。现在，先把这 35 个日子读完吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事目录</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
