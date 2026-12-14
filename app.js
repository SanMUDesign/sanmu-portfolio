const main = document.querySelector('#main');
let slideTimer;
let disposeSlideshow = () => {};
let observers = [];
let scrollCleanup = () => {};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const profile = {
  intro: '视觉传达设计专业硕士，平面设计师。深耕品牌视觉体系搭建、大型项目主视觉设计与空间视觉延展，擅长从品牌商业目标推导视觉策略，具备从概念到落地的全链路设计能力，输出兼具市场效力与专业质感的方案。能力覆盖品牌系统、信息可视化、动态影像及AI生成等，持续突破商业设计的审美边界与传播效能',
  introEn: 'A master’s candidate in Visual Communication Design and a graphic designer. I build brand visual systems, key visuals for large-scale projects, and spatial graphics. Translating business objectives into visual strategy, I take projects from concept to production, combining commercial impact with refined execution. My practice spans brand systems, information visualization, motion design, and AI generation, continually exploring new aesthetic and communicative possibilities in commercial design.',
  about: '视觉传达设计专业硕士，实战型平面设计师。精通主视觉设计、空间视觉设计、品牌全案设计、信息设计、字体设计等内容，熟练掌握各类设计制造工艺、设计规范与生产标准，可独立完成从需求对接至成品交付落地的全流程，精准把控设计品质，高效输出高完成度、高质量的作品。',
  aboutEn: 'A master’s candidate in Visual Communication Design and a practice-driven graphic designer. My expertise encompasses key visuals, spatial graphics, comprehensive brand design, information design, and typography. With a thorough understanding of fabrication techniques, design specifications, and production standards, I independently manage the entire process—from briefing to final delivery—maintaining precise quality control and delivering highly resolved, high-quality work efficiently.',
  email: '1647123948@qq.com', phone: '13372529802', wechat: 'SanMuDesign', location: '浙江 杭州',
  // Add the supplied portrait here when it is available, e.g. 'assets/portrait.jpg'.
  portrait: 'assets/portrait.png'
};
const awards = [
  ['第三届全国大学生美术作品展 入展', 'Selected — 3rd National Exhibition of Fine Art by University Students', ['中国美术家协会']],
  ['第十届未来之星全国大学生作品展 入展', 'Selected — 10th Future Stars National University Student Exhibition', ['中国美术家协会']],
  ['海峡两岸汉字文化创意大赛 入展','Selected — Cross-Strait Chinese Character Cultural Creativity Competition', ['福建省美术家协会']],
  ['东盟设计周设计作品展 国家级一等奖入展','National First Prize and Exhibition Selection — ASEAN Design Week', ['广西美术家协会']],
  ['白金创意国际大学生平面设计大赛 铜奖', 'Bronze Award — Platinum Originality International University Students Graphic Design Competition', ['浙江省美术家协会', '中国美术学院']],
  ['ktk靳埭强设计奖 铜奖','Bronze Award — Kan Tai-keung Design Award'],
  ['山西设计奖 银奖', 'Silver Award — Shanxi Design Award'],
  ['中国大学生计算机设计大赛 国家级一等奖', 'National First Prize — Chinese Collegiate Computing Competition'],
  ['东方设计奖 · 全国高校创新设计大赛 国家级一等奖 ×2', '2 National First Prizes — Oriental Design Award · National University Innovation Design Competition', ['中央美术学院']],
  ['全国大学生广告艺术大赛 ×2（国家级二等奖、国家级优秀奖）', 'National Second Prize & National Excellence Award — National College Student Advertising Art Competition'],
  ['米兰设计周高校设计作品展 ×2（国家级二等奖、国家级三等奖）', 'National Second & Third Prizes — Milan Design Week · University Design Exhibition'],
  ['未来设计师 · 全国高校数字艺术设计大赛 国家级二等奖 ×3', '3 National Second Prizes — Future Designer · National University Digital Art & Design Awards'],
  ['米兰设计周高校设计作品展 省级一等奖 ×2', '2 Provincial First Prizes — Milan Design Week · University Design Exhibition'],
  ['未来设计师 · 全国高校数字艺术设计大赛 省级一等奖 ×3', '3 Provincial First Prizes — Future Designer · National University Digital Art & Design Awards'],
  ['浙江省大学生计算机设计大赛 省级一等奖', 'Provincial First Prize — Zhejiang Collegiate Computing Competition'],
  ['浙江省大学生广告创意设计竞赛 ×2（省级二等奖、省级三等奖）', 'Provincial Second & Third Prizes — Zhejiang University Student Advertising & Creative Design Competition'],
  ['东方创意之星 省级三等奖', 'Provincial Third Prize — Oriental Creative Star'],
  ['更多奖项正在收获中......', 'More recognition is on the way......']
];
const capabilities = [
  ['主视觉/空间视觉','Key Visuals / Spatial Graphics'], ['信息可视化传达','Information Visualization'],
  ['品牌全套视觉','Brand Visual Systems'], ['字体设计','Typography'], ['版式编排','Editorial Layout'],
  ['插图艺术','Illustration'], ['Ui/Ux设计','UI / UX Design'], ['交互设计','Interaction Design'],
  ['动态动效影像','Motion Design & Film'], ['AI生成','AI Generation']
];
const software = ['Adobe Illustrator','Adobe Photoshop','Adobe InDesign','Figma','Adobe Premiere Pro','Adobe After Effects','Processing','AI softwares'];
const experience = [
  ['2023/10–2023/12','杭州赫塞文化有限公司','品牌设计师','为正泰集团设计了一系列品牌视觉，包括包装、主视觉等设计，并制作各类海报、动态动效视频。最后进行各类效果图、衍生品的设计制作。'],
  ['2024/04–2024/07','浙江正泰新能源开发有限公司（正泰集团）','市场部设计师','高效输出视觉概念稿及品牌视觉策略，进行完整的品牌全套视觉设计。'],
  ['2025/12–2026/02','阿里巴巴（中国）有限公司','AI视觉设计师','结合项目需求探索 AI 视觉方案，完成图像生成、筛选与细节优化。'],
  ['2026/07–至今（长期线上办公）','时空节拍（杭州）科技有限公司','AI平面设计师','负责公司主视觉与空间视觉设计，输出主视觉、空间视觉、品牌全套视觉、信息图表及动态动效等设计内容。']
];
function home() {
  return `<section class="hero hero-v2">
    <div class="hero-images work-wall" aria-hidden="true">${wallMarkup()}</div>
    <div class="hero-bios"><p class="bio-en" lang="en">${profile.introEn}</p><p class="bio-cn"><span>${profile.intro}</span></p></div>
    <div class="hero-identity">
      <div class="name-area"><div class="name-print-group"><h1><span class="cover-name">SanMu</span><span class="registered">®</span></h1><div class="cn-name-row"><h2 class="hero-cn"><span class="cover-name">林俊杰</span></h2><p class="name-discipline" aria-label="主视觉 / 信息传达 / 字体设计"><span class="ticker" aria-hidden="true"><b>主视觉 / 信息传达 / 字体设计</b><b>主视觉 / 信息传达 / 字体设计</b></span></p></div></div>
      <address class="hero-contact"><div><span>邮箱/Email：</span><a href="mailto:${profile.email}">${profile.email}</a></div><div><span>电话/Phone：</span><a href="tel:${profile.phone}">${profile.phone}</a></div><div><span>地址/Location：</span><span>${profile.location}</span></div></address></div>
      <aside class="hero-awards"><h2>部分奖项荣誉</h2><ul>${homeHonors.map(x=>`<li>${x}</li>`).join('')}</ul></aside>
    </div>
    <nav class="hero-actions" aria-label="探索作品与设计师"><a href="#/work"><span>查看作品</span><small>View Works</small><i aria-hidden="true">↗</i></a><a href="#/about"><span>关于设计师</span><small>About Designer</small><i aria-hidden="true">↗</i></a><a href="#/contact"><span>联系设计师</span><small>Contact Designer</small><i aria-hidden="true">↗</i></a></nav>
    <div class="hero-bottom"><a class="scroll-link mono" href="#selected">SCROLL TO EXPLORE <span>↓</span></a><div class="slide-controls"><button class="pause-btn" id="pause-slide" aria-label="暂停背景轮播">暂停</button></div></div>
  </section><section id="selected"><div class="section-intro"><div><p class="eyebrow">01 / SELECTED WORK</p><h2>精选作品</h2></div><a class="text-link" href="#/work">全部作品 <span>↗</span></a></div><div class="works-grid featured-grid fixed-columns" id="home-grid">${featuredProjects.map(card).join('')}</div><div class="selected-footer"><p class="project-preview-note">更多作品期待您的品鉴......</p><a class="text-link" href="#/work"><span class="link-label">查看完整作品集</span><span class="link-arrow" aria-hidden="true">↗</span></a></div></section><section class="home-outro"><p>好的设计，<br><span>从一次对话开始。</span></p><a class="text-link" href="#/contact"><span class="link-label">保持联系</span><span class="link-arrow" aria-hidden="true">↗</span></a></section>`;
}
const projects = [...suppliedProjects,...films];
const projectById = new Map(projects.map(p=>[p.id,p]));
const featuredProjects = [
  'xianyuanzhi','zhongguozhimai','xunmai','kanjianzhongguo','caomuyan',
  'sanfu','dongtinglihei','yuyin','qiannianqijing','gutian','meiyu-exhibition'
].map(id=>projectById.get(id));
const portfolioProjects = [
  'xianyuanzhi','meiyu-activity','zhongguozhimai','meiyu-exhibition',
  'caomuyan','xunmai','dongtinglihei','kanjianzhongguo',
  'yuyin','youyunti','sanfu','suyuanshijing',...films.map(p=>p.id)
].map(id=>projectById.get(id));
const categories = [['all','全部作品'],['keyvisual','主视觉设计'],['information','信息可视化'],['brand','品牌设计'],['spatial','空间视觉'],['type','字体设计'],['editorial','书籍版式'],['uiux','Ui/Ux设计'],['other',filmCategory]];
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Sample each cover after lazy loading. The moving outline sits on the outer 9%.
const coverTones = new Map();
const sampleCanvas = document.createElement('canvas');
sampleCanvas.width = sampleCanvas.height = 32;
const sampleContext = sampleCanvas.getContext('2d', {willReadFrequently:true});
main.addEventListener('load', event => {
  const image = event.target;
  if (!sampleContext || image.hasAttribute('data-src') || !image.matches('.project-card .image-wrap img')) return;
  const url = image.currentSrc || image.src;
  if (!coverTones.has(url)) {
    sampleContext.drawImage(image,0,0,32,32);
    const pixels = sampleContext.getImageData(0,0,32,32).data;
    let total = 0, weights = 0;
    for (let i=0; i<1024; i++) {
      const x=i%32, y=Math.floor(i/32);
      const weight = x<3 || x>=29 || y<3 || y>=29 ? 5 : 1;
      total += weight * (.2126*pixels[i*4] + .7152*pixels[i*4+1] + .0722*pixels[i*4+2]);
      weights += weight;
    }
    coverTones.set(url, total/weights >= 145);
  }
  image.closest('.image-wrap').classList.toggle('light-cover',coverTones.get(url));
}, true);

function card(p,index) {
  const eager=index<2 && (main.dataset.page==='work'||location.hash==='#selected');
  return p.film?filmCard(p,eager):featuredCard(p,eager);
}
function coverSource(p) {
  const key='covers/'+p.id;
  return imageManifest[key] ? key : (p.cardCover || p.gallery[0]).src;
}
function coverImage(p,eager) {
  return artworkImage(coverSource(p),p.title,cardImageSizes,eager);
}
function projectCaption(p,tag='h3') {
  const labels=projectStamps[p.id];
  return `<div class="caption-title${p.film?' film-title':' featured-title'}">
    <${tag}>${projectTitle(p)}</${tag}>${labels?stamps(labels):''}
    <p class="caption-en" lang="en">${escapeHtml(p.english)}</p>
  </div>`;
}
function nextProjectLink(next) {
  return `<a class="detail-next" href="#/project/${next.id}"><div>
    <small>NEXT PROJECT / 下一个作品</small>${projectCaption(next,'strong')}
  </div><span aria-hidden="true">↗</span></a>`;
}
function featuredCard(p,eager) {
  return `<div class="project-reveal reveal-item" data-project="${p.id}"><a class="project-card original-work featured-card" href="#/project/${p.id}" aria-label="查看${escapeHtml(p.title)}">
    <div class="image-wrap artwork-protected">${coverImage(p,eager)}</div>
    <span class="card-arrow" aria-hidden="true">↗</span>
    <div class="card-meta">${projectCaption(p)}
      <div class="featured-info"><p class="caption-category">${p.label} — ${p.year}</p><p class="caption-en" lang="en">${p.labelEnglish} — ${p.year}</p><p class="caption-client">${escapeHtml(p.featuredClient)}</p><p class="caption-en" lang="en">${escapeHtml(p.featuredClientEnglish)}</p></div>
    </div></a></div>`;
}
function portfolio(category='all') {
  if(!categories.some(c=>c[0]===category)) category='all';
  const filtered=category==='all'?portfolioProjects:projects.filter(p=>p.category===category);
  return `<section class="inner-page portfolio-page"><div class="page-heading"><div><p class="eyebrow">02 / PORTFOLIO</p><h1 class="page-title">作品，是我的表达。<br><span>Selected works.</span></h1></div><p class="aside">从视觉策略到落地呈现，<br>在不同媒介中探索设计的可能。</p></div><nav class="filters" aria-label="作品类别">${categories.map(([id,label])=>`<a href="#/work${id==='all'?'':'/'+id}" class="${category===id?'selected':''}" ${category===id?'aria-current="page"':''}>${label}<small>${String(id==='all'?projects.length:projects.filter(p=>p.category===id).length).padStart(2,'0')}</small></a>`).join('')}</nav><div class="works-grid portfolio-grid fixed-columns" aria-label="${categories.find(c=>c[0]===category)[1]}">${filtered.map(card).join('')}</div>${filtered.length?'':'<div class="works-empty"><p class="empty-title">此类别作品整理中</p><p class="empty-title-en" lang="en">Works in this category are being curated.</p><span class="empty-note">新的设计项目即将呈现</span><span class="empty-note-en" lang="en">New design projects are coming soon.</span></div>'}<p class="project-preview-note">更多作品期待您的品鉴......</p></section>`;
}
function about() {
  const portrait=profile.portrait?artworkImage(profile.portrait,'林俊杰个人照片',portraitSizes,true,'portrait'):'<div class="portrait-placeholder"><span>个人照片</span><small>PORTRAIT / 待补充</small></div>';
  return `<section class="inner-page about-page"><div class="page-heading"><div><p class="eyebrow">01 / ABOUT ME</p><h1 class="page-title">保持好奇。<br><span>让想法生长。</span></h1></div><p class="aside">视觉传达设计专业硕士<br>主视觉 / 空间视觉 / 品牌设计</p></div>
    <div class="about-lead"><div class="about-identity"><div class="portrait-wrap artwork-protected reveal-item" data-repeat>${portrait}</div><div class="about-name reveal-item" data-repeat><span class="about-wordmark">SanMu</span><small>林俊杰</small><span class="mono">THOUGHTFUL BY DESIGN.</span></div></div><div class="about-copy"><h2>在秩序中寻找变化，<br>在日常中发现灵感。</h2><p class="about-cn">${profile.about}</p><p class="about-en" lang="en">${profile.aboutEn}</p></div></div>
    <section class="capability-section"><div class="capability-content"><h2>综合设计素质<small>COMPREHENSIVE DESIGN EXPERTISE</small></h2><h3>设计能力 <span>DESIGN CAPABILITIES</span></h3><div class="capability-matrix">${capabilities.map(([cn,en])=>`<div><span>${cn}</span><small lang="en">${en}</small></div>`).join('')}</div><h3>设计软件 <span>DESIGN SOFTWARE</span></h3><div class="software-matrix">${software.map((name,i)=>`<div><span class="mono">${String(i+1).padStart(2,'0')}</span>${name}</div>`).join('')}</div></div></section>
    <section class="resume-section"><h2>教育经历<small>EDUCATION</small></h2><div><article class="resume-item"><time>2021–2025</time><div><h3>杭州师范大学 / 本科</h3><p>视觉传达设计</p></div></article><article class="resume-item"><time>2025–2028</time><div><h3>杭州师范大学 / 硕士</h3><p>视觉传达设计专硕</p></div></article></div></section>
    <section class="resume-section"><h2>实习路径<small>EXPERIENCE</small></h2><div>${experience.map(([date,company,role,description],i)=>`<article class="resume-item job">${stamps([['独角兽企业','中国500强','世界500强','新兴科技企业'][i]])}<time>${date}</time><div><h3>${company}</h3><p class="role-title">${role}</p><p>${description}</p></div></article>`).join('')}</div></section>
    <section class="resume-section"><h2>获奖荣誉<small>RECOGNITION</small></h2><div class="award-list">${awards.map(([cn,en,labels])=>`<article class="award-item recognition">${stamps(labels)}<div><h3>${cn}</h3><p lang="en">${en}</p></div></article>`).join('')}</div></section></section>`;
}
function contactIcon(kind){
  const paths={
    mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
    wechat:'<path d="M16.3 7.1C15.7 4.3 12.8 2.5 9 2.5 4.7 2.5 1.5 5.3 1.5 8.7c0 2 1.1 3.6 3 4.9l-.7 2.5 3.1-1.5.8.1"/><path d="M22.5 14.7c0-3.1-2.9-5.5-6.6-5.5s-6.6 2.4-6.6 5.5 2.9 5.5 6.6 5.5c.7 0 1.3-.1 2-.3l2.9 1.4-.7-2.4a5.3 5.3 0 0 0 2.4-4.2Z"/><path d="M6.2 7.2h.25m5.05 0h.25m1.85 6.5h.25m4.15 0h.25" stroke-width="1.9"/>',
    phone:'<path d="m5.4 3 3-.7 2.1 5-2.2 1.9a14.7 14.7 0 0 0 6.5 6.5l1.9-2.2 5 2.1-.7 3c-.4 1.5-1.7 2.5-3.4 2.2C10.3 19.7 4.3 13.7 3.2 6.4 3 4.8 3.9 3.4 5.4 3Z"/>'
  };
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'+paths[kind]+'</svg>';
}
function contact() {
  return `<section class="inner-page contact-page"><p class="eyebrow">03 / GET IN TOUCH</p><h1 class="page-title">Let's talk<span style="color:var(--white)">.</span></h1><p class="contact-intro">愿与您从一次对话开始，共同打磨兼具美感与表达力的视觉方案。</p><div class="contact-row"><span class="label">${contactIcon("mail")}邮箱/Email</span><a class="contact-value" href="mailto:${profile.email}">${profile.email}</a><span class="plus" aria-hidden="true">↗</span></div><div class="contact-row"><span class="label">${contactIcon("wechat")}微信/Wechat</span><p class="contact-value">${profile.wechat}</p><span class="plus" aria-hidden="true">↗</span></div><div class="contact-row"><span class="label">${contactIcon("phone")}电话/Phone</span><a class="contact-value" href="tel:${profile.phone}">${profile.phone}</a><span class="plus" aria-hidden="true">↗</span></div></section>`;
}
// Keep numeric order within each orientation, including incomplete last rows.
function galleryRows(p) {
  const groups=new Map();
  for(const img of [...p.gallery].sort((a,b)=>a.number-b.number)){
    const columns=img.height>img.width?3:2;
    if(!groups.has(columns))groups.set(columns,[]);
    groups.get(columns).push(img);
  }
  const rows=[], remainder=[];
  for(const [columns,group] of groups){
    for(let i=0;i<group.length;i+=columns){
      const images=group.slice(i,i+columns);
      if(images.length===1)remainder.push(...images);
      else rows.push({images});
    }
  }
  if(remainder.length)rows.push({images:remainder});
  return rows;
}
function projectGallery(p) {
  return `<div class="project-gallery">${galleryRows(p).map(({images},index)=>{
    const tracks=images.map(img=>`minmax(0,${(img.width/img.height).toFixed(6)}fr)`).join(' ');
    const portrait=images.every(img=>img.height>img.width);
    const ratio=images.reduce((sum,img)=>sum+img.width/img.height,0).toFixed(5);
    return `<div class="gallery-row ${portrait?'portrait-row':'landscape-row'}" style="--tracks:${tracks};--ratio:${ratio};--gaps:${images.length-1}">${images.map(img=>`<div class="gallery-image artwork-protected" data-number="${img.number}">${artworkImage(img.src,img.alt,gallerySizes(img,images),index===0)}</div>`).join('')}</div>`;
  }).join('')}</div>`;
}
function detail(id) {
  const p=projects.find(item=>item.id===id);
  if(!p)return `<section class="inner-page"><h1 class="page-title">未找到这个作品</h1><a class="text-link" href="#/work">返回全部作品 ↗</a></section>`;
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  if(p.film)return filmPage(p,next);
  const facts=[['服务客户',p.client],...(p.support?[['支持单位',p.support]]:[]),['创作时间',p.year],['作品类别',p.label]];
  const title=escapeHtml(p.title).replace('——','<span class="project-title-sub">——')+(p.title.includes('——')?'</span>':'');
  return `<article class="inner-page project-detail" data-project="${p.id}">
    <a class="back-link" href="#/work/${p.category}">← 返回${p.label}</a>
    <div class="detail-top">
      <div class="detail-heading-grid">
        <div class="project-heading"><h1 class="page-title">${title}</h1><p class="project-title-en" lang="en">${escapeHtml(p.english)}</p></div>
        <dl class="project-facts">${facts.map(([label,value])=>`<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
      </div>
      <div class="detail-description">
        <p class="project-description-cn" lang="zh-CN">${escapeHtml(p.intro)}</p>
        <p class="project-description-en" lang="en">${escapeHtml(p.introEn)}</p>
      </div>
      ${p.awards.length?`<ul class="project-awards" aria-label="作品奖项">${p.awards.map((award,i)=>`<li><span class="award-cn">${escapeHtml(award)}</span><span class="award-en" lang="en">${escapeHtml(p.awardsEnglish[i])}</span></li>`).join('')}</ul>`:''}
    </div>
    ${projectGallery(p)}
    ${nextProjectLink(next)}
  </article>`;
}

function fitProjectAwards() {
  main.querySelectorAll('.project-awards li').forEach(award=>{
    award.style.fontSize='';
    const style=getComputedStyle(award);
    const available=award.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
    const cn=award.querySelector('.award-cn'),en=award.querySelector('.award-en');
    let size=parseFloat(style.fontSize);
    const contentHeight=()=>cn.getBoundingClientRect().height+en.getBoundingClientRect().height+parseFloat(getComputedStyle(en).marginTop);
    while(contentHeight()>available+.25 && size>9){size-=.25;award.style.fontSize=`${size}px`;}
  });
}
let awardResizeFrame;
window.addEventListener('resize',()=>{cancelAnimationFrame(awardResizeFrame);awardResizeFrame=requestAnimationFrame(fitProjectAwards)});

function clearPageEffects() {
  disposeSlideshow();
  clearInterval(slideTimer);
  observers.forEach(observer=>observer.disconnect());
  observers=[];
  scrollCleanup();
  scrollCleanup=()=>{};
}
function setupMotion() {
  if(reducedMotion.matches || !('IntersectionObserver' in window)) {
    main.classList.remove('motion-ready');
    const actions=main.querySelector('.hero-actions');
    if(actions) actions.inert=false;
    return;
  }
  const aboutPage=main.querySelector('.about-page');
  if(aboutPage){
    aboutPage.querySelectorAll([
      '.about-copy > *', '.capability-content > h2', '.capability-content > h3',
      '.capability-matrix > div', '.software-matrix > div',
      '.resume-section > h2', '.resume-item', '.award-item'
    ].join(',')).forEach(row=>row.classList.add('reveal-item'));
  }
  main.classList.add('motion-ready');
  // Observe badges separately: a tall film cover can be visible before its caption.
  const badges=main.querySelectorAll('.stamps:not(:empty)');
  if(badges.length){
    const badgeObserver=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        entry.target.classList.add('in-view');
        badgeObserver.unobserve(entry.target);
      }
    },{rootMargin:'0px 0px -12px 0px'});
    badges.forEach(group=>badgeObserver.observe(group));
    observers.push(badgeObserver);
  }
  let nextReveal=0;
  const revealObserver=new IntersectionObserver(entries=>{
    // Keep rapid scrolling from queuing seconds of off-screen delays.
    nextReveal=Math.min(nextReveal,performance.now()+220);
    let sequence=0;
    entries.forEach(entry=>{
      if(entry.isIntersecting) {
        let delay=Math.min(sequence++*110,220);
        if(aboutPage){
          // Stagger adjacent rows, even when separate scroll events cross the threshold.
          const now=performance.now();
          delay=Math.max(0,nextReveal-now);
          nextReveal=now+delay+(entry.target.matches('.resume-item,.award-item')?145:85);
        }
        entry.target.style.setProperty('--reveal-delay',delay+'ms');
        entry.target.classList.add('is-visible');
        if(!entry.target.hasAttribute('data-repeat')) revealObserver.unobserve(entry.target);
      } else if(entry.target.hasAttribute('data-repeat')) entry.target.classList.remove('is-visible');
    });
  },{threshold:.06,rootMargin:aboutPage?'0px 0px -58px 0px':'0px 0px -24px 0px'});
  main.querySelectorAll('.reveal-item').forEach(element=>revealObserver.observe(element));
  observers.push(revealObserver);
  const printGroup=main.querySelector('[data-print]');
  if(printGroup) {
    const printObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      entry.target.classList.toggle('is-printed',entry.isIntersecting);
    }),{threshold:.18});
    printObserver.observe(printGroup);
    observers.push(printObserver);
  }
}
// State belongs to each history entry, so the same project can have different origins.
history.scrollRestoration='manual';
main.addEventListener('click',event=>{
  if(event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  const link=event.target.closest('a.project-card, a.detail-next, a.back-link');
  if(!link)return;
  if(link.matches('.back-link')){
    if(history.state?.origin){event.preventDefault();history.back()}
    return;
  }
  event.preventDefault();
  const item=link.closest('.project-reveal');
  const position={
    y:window.scrollY, filters:main.querySelector('.filters')?.scrollLeft||0,
    id:item?.dataset.project, top:item?.getBoundingClientRect().top, width:innerWidth, height:innerHeight
  };
  const label=main.dataset.page==='home'?'精选作品':main.dataset.page==='project'?'上一个作品':main.querySelector('.portfolio-grid').getAttribute('aria-label');
  history.replaceState({...history.state,position},'');
  history.pushState({origin:{href:location.hash||'#/',label}},'',link.hash);
  route();
});
function route() {
  const hash=location.hash;
  const {position,origin}=history.state||{};
  if(hash==='#selected' && main.dataset.page==='home' && !position) {
    document.querySelector('#selected').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});
    return;
  }
  if(hash==='#main'&&main.children.length){main.focus();return}
  const selected=hash==='#selected';
  const parts=(selected?'':hash.replace(/^#\/?/,'')).split('/');
  let page=parts[0]||'home';
  if(!['home','work','about','contact','project'].includes(page))page='home';
  // Keep the filter strip in place when switching categories.
  const filterChange=page==='work'&&main.dataset.page==='work';
  const previousScroll=window.scrollY;
  const filterScroll=main.querySelector('.filters')?.scrollLeft||0;
  clearPageEffects();
  main.classList.remove('motion-ready');
  main.dataset.page=page;
  const active=page==='project'?'work':page;
  document.querySelectorAll('[data-nav]').forEach(a=>{
    const match=a.dataset.nav===active;
    a.classList.toggle('active',match);
    if(match)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  main.innerHTML=page==='work'?portfolio(parts[1]):page==='about'?about():page==='contact'?contact():page==='project'?detail(parts[1]):home();
  const imageObserver=loadArtworkNearViewport();
  if(imageObserver) observers.push(imageObserver);
  fitProjectAwards();
  if(page==='project' && origin){
    const back=main.querySelector('.back-link');
    if(back){back.href=origin.href;back.textContent='← 返回'+origin.label}
  }
  primeMedia();
  if(page==='home')disposeSlideshow=startWall();
  const video=main.querySelector('.film-player');
  ambience.setFilm(Boolean(video));
  if(video)disposeSlideshow=mountFilm(video);
  document.title=({home:'首页',about:'关于我',work:'作品集',contact:'联系',project:projects.find(p=>p.id===parts[1])?.title}[page]||'首页')+' — SanMu 林俊杰';
  const item=position?.id && main.querySelector(`.project-reveal[data-project="${position.id}"]`);
  let top=position?.y ?? (filterChange?previousScroll:0);
  if(item && (position.width!==innerWidth || position.height!==innerHeight)){
    top=window.scrollY+item.getBoundingClientRect().top-Math.min(position.top,innerHeight*.35);
  }
  window.scrollTo({top,behavior:'instant'});
  if(position){
    for(const row of main.querySelectorAll('.project-reveal')){
      const rect=row.getBoundingClientRect();
      if(rect.bottom>0 && rect.top<innerHeight)row.classList.add('is-visible');
    }
  }
  setupMotion();
  if(page==='work'){
    const filters=main.querySelector('.filters');
    const current=filters.querySelector('.selected');
    filters.scrollLeft=position?.filters ?? filterScroll;
    const tab=current.getBoundingClientRect(), strip=filters.getBoundingClientRect();
    if(!position && (tab.left<strip.left || tab.right>strip.right)){
      filters.scrollLeft += (tab.left+tab.right-strip.left-strip.right)/2;
    }
    if(filterChange)current.focus({preventScroll:true});
  }
  if(item)item.querySelector('a').focus({preventScroll:true});
  else if(!filterChange)main.focus({preventScroll:true});
  if(selected && !position)requestAnimationFrame(()=>document.querySelector('#selected')?.scrollIntoView({behavior:'instant'}));
}
// Use the same history entry for keyboard and pointer navigation.
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.repeat || event.defaultPrevented || event.isComposing ||
      document.fullscreenElement || document.webkitFullscreenElement) return;
  const back = main.querySelector('.project-detail .back-link');
  if (!back) return;
  event.preventDefault();
  back.click();
});
window.addEventListener('hashchange',route);
reducedMotion.addEventListener('change',()=>{if(main.dataset.page==='home')route();else setupMotion()});
route();
