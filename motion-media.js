const filmCategory='AI视觉作品/综合设计';
const films=[
  ['gutian','云起 · 见古田','Where Clouds Rise · A Glimpse of Gutian'],
  ['lingshu','灵姝·千手红线','Lingshu · A Thousand Hands and a Red Thread'],
  ['siteng','司藤','Si Teng'],
  ['jipuzhige','青丘国志 · 吉普之歌','Chronicles of Qingqiu · The Song of Jipu'],
  ['huzumishi','青丘国志 · 狐族秘史','Chronicles of Qingqiu · Secrets of the Fox Clan'],
  ['qiannianqijing','青丘国志 · 千年奇境','Chronicles of Qingqiu · A Thousand Years of Wonder'],
  ['shennvjuexing','神女觉醒之神猫带我手撕三界','The Goddess Awakens · My Divine Cat and I Take On the Three Realms','nKkji3cn_zU'],
  ['huayaoling','花妖令：一植覆侯府','The Flower Spirit’s Decree · One Plant Topples a Marquis’s House','A2qK0RwSLdo']
].map(([id,title,english,code])=>({
  id,title,english,category:'other',label:filmCategory,film:true,root:'assets/films/'+id,
  hongguo:code && 'https://novelquickapp.com/s/'+code+'/'
}));
const homeHonors=['硕士研究生国家奖学金','第三届全国大学生美术作品展','第十届未来之星全国大学生作品展','白金创意国际大学生平面设计大赛','ktk靳埭强设计奖','海峡两岸汉字文化创意大赛','东盟设计周设计作品展','山西设计奖','东方设计奖全国创新设计大赛','米兰设计周高校设计作品展','未来设计师全国数字艺术设计大赛','........'];
function shuffle(items){
  for(let i=items.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
}
function wallMarkup(){
  const photos=shuffle(Array.from({length:21},(_,i)=>({tile:i})));
  // The atlas starts with 21 photos, followed by a still for each film.
  const previews=shuffle(films.map((film,i)=>({tile:photos.length+i,film})));
  return [0,1,2,3].map(i=>{
    const frames=photos.splice(0,i<3?5:6);
    frames.splice(1+Math.floor(Math.random()*3),0,previews.pop());
    frames.splice(5,0,previews.pop());
    const cells=frames.map(({tile,film})=>{
      const position=(tile%6)*20+'% '+Math.floor(tile/6)*25+'%';
      const video=film?`<video class="${film.hongguo?'wall-drama':''}" muted loop playsinline preload="none" data-clip="${film.root}/${film.hongguo?'wall-full.mp4':'clip.mp4'}"></video>`:'';
      return '<div class="wall-cell" style="background-position:'+position+'">'+video+'</div>';
    }).join('');
    const set='<div class="wall-set">'+cells+'</div>';
    return '<div class="wall-row"><div class="wall-track">'+set.repeat(3)+'</div></div>';
  }).join('');
}
function startWall(){
  const hero=document.querySelector('.hero'),button=document.querySelector('#pause-slide');
  const nameRow=hero.querySelector('.cn-name-row');
  const discipline=nameRow.querySelector('.name-discipline');
  // Measure the visible ticker window, regardless of the moving text inside it.
  const fitName=()=>{
    const width=discipline.getBoundingClientRect().right-nameRow.getBoundingClientRect().left;
    if(width>0)hero.style.setProperty('--name-width',width+'px');
  };
  fitName();
  const nameObserver=new ResizeObserver(fitName);
  [nameRow,discipline,nameRow.querySelector('h2')].forEach(el=>nameObserver.observe(el));
  const videos=[...hero.querySelectorAll('video')],visible=new Set();
  let paused=reducedMotion.matches;
  function sync(){
    const running=!paused && !document.hidden;
    hero.classList.toggle('motion-paused',!running);
    for(const v of videos){
      if(running && visible.has(v)){
        if(!v.hasAttribute('src'))v.src=v.dataset.clip;
        v.play().catch(()=>{});
      }else v.pause();
    }
    button.textContent=paused?'播放':'暂停';
    button.setAttribute('aria-label',paused?'播放封面动画':'暂停封面动画');
  }
  // When the looping track hands off to a duplicate tile, continue the same film.
  const positions=new Map();
  const observer=new IntersectionObserver(entries=>{
    for(const {target:v,isIntersecting} of entries){
      if(isIntersecting)continue;
      if(visible.delete(v) && v.matches('.wall-drama') && v.readyState)positions.set(v.dataset.clip,v.currentTime);
    }
    for(const {target:v,isIntersecting} of entries){
      if(!isIntersecting)continue;
      const time=positions.get(v.dataset.clip);
      if(time!=null && !visible.has(v)){
        if(!v.hasAttribute('src'))v.src=v.dataset.clip;
        v.currentTime=time;
      }
      visible.add(v);
    }
    sync();
  });
  hero.style.setProperty('--wall-preview','url('+wallPreview+')');
  const poster=new Image();
  poster.src='assets/wall/mosaic-v2.webp';
  poster.decode().catch(()=>{}).then(()=>{
    if(!hero.isConnected)return;
    videos.forEach(v=>{
      v.addEventListener('playing',()=>v.classList.add('playing'),{once:true});
      observer.observe(v);
    });
  });
  button.onclick=()=>{paused=!paused;sync()};
  document.addEventListener('visibilitychange',sync);sync();
  return ()=>{nameObserver.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',sync);videos.forEach(v=>{v.pause();v.removeAttribute('src');v.load()})};
}
const seriesStamps=['浙江卫视','中国美术学院'];
const projectStamps={
  xianyuanzhi:['国家级展览入展作品'],
  zhongguozhimai:['国家级展览入展作品'],
  xunmai:['省部级展览主视觉'],
  'meiyu-exhibition':['省部级展览主视觉'],
  caomuyan:['省级展览入展作品'],
  dongtinglihei:['省级展览入展作品'],
  gutian:['福建中烟工业有限责任公司'],
  jipuzhige:seriesStamps,huzumishi:seriesStamps,qiannianqijing:seriesStamps,
  siteng:['腾讯公司','腾讯卫视'],
  shennvjuexing:['红果热度超2000万','观看量破20万+','多平台投放'],
  huayaoling:['红果热度超4000万','观看量破60万+','多平台投放']
};
function projectTitle(p){
  return escapeHtml(p.title).replace(/神女觉醒之|神猫带我|手撕三界|一植覆侯府/g,word=>'<bdi class="title-phrase">'+word+'</bdi>');
}
function filmCard(p,eager){
  const qr=p.hongguo ? `<a class="film-qr" href="${p.hongguo}" target="_blank" rel="noopener noreferrer" aria-label="在红果观看《${p.title}》全集">
    <img src="${p.root}/hongguo.svg" width="111" height="111" alt="">
    <span>扫码到红果<br>看全集</span>
  </a>` : '';
  const layout=p.hongguo?' portrait-film':p.title.startsWith('青丘国志')?' series-film':'';
  return `<div class="project-reveal reveal-item${layout}" data-project="${p.id}">
    <a class="project-card featured-card original-work" href="#/project/${p.id}">
      <div class="image-wrap artwork-protected">${coverImage(p,eager)}</div>
      <div class="card-meta film-caption">${projectCaption(p)}<span class="film-link">播放影片 ↗</span></div>
    </a>${qr}
  </div>`;
}
function filmPage(p,next){
  const player=`<a class="back-link" href="#/work/other">← 返回${filmCategory}</a>
    <div class="film-heading"><h1 class="page-title">${projectTitle(p)}</h1><p lang="en" class="project-title-en">${escapeHtml(p.english)}</p></div>
    <video class="film-player artwork-protected" autoplay controls controlslist="nodownload noremoteplayback" disablepictureinpicture disableremoteplayback playsinline preload="auto" aria-label="${escapeHtml(p.title)}" poster="${p.root}/poster.jpg" data-stream="${p.root}/film.m3u8"></video>
    <p class="film-error" role="status"></p>`;
  const stage=p.hongguo?'<div class="portrait-stage">'+player+'</div>':player;
  return `<article class="inner-page project-detail${p.hongguo?' portrait-detail':''}" data-project="${p.id}">${stage}${nextProjectLink(next)}</article>`;
}
let playerLibrary;
function loadPlayer(){
  return playerLibrary??=new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.src='assets/player/hls.light.min.js';s.onload=resolve;s.onerror=reject;document.head.append(s);
    }).catch(err=>{playerLibrary=null;throw err});
}
async function warmFilm(film) {
  if(!document.createElement('video').canPlayType('application/vnd.apple.mpegurl'))loadPlayer().catch(()=>{});
  await Promise.all(['film.m3u8','part-000.ts'].map(async name=>{
    const result=await fetch(film.root+'/'+name,{cache:'force-cache',priority:'low'});
    if(!result.ok)throw Error('Film prefetch failed');
    await result.arrayBuffer();
  }));
}
function mountFilm(video){
  video.volume=0.5;
  video.addEventListener('ended',()=>{if(video.isConnected)ambience.setFilm(false)});
  video.addEventListener('play',()=>{if(video.isConnected)ambience.setFilm(true)});
  let player,closed=false;
  function failed(){if(!closed){ambience.setFilm(false);video.nextElementSibling.textContent='影片加载失败，请刷新后重试。'}}
  video.addEventListener('error',failed);
  video.addEventListener('loadedmetadata',async ()=>{
    if(closed)return;
    try{await video.play()}catch(err){
      if(!closed && err.name==='NotAllowedError'){video.muted=true;video.play().catch(()=>{})}
    }
  },{once:true});
  if(video.canPlayType('application/vnd.apple.mpegurl'))video.src=video.dataset.stream;
  else{
    loadPlayer().then(()=>{
      if(closed)return;
      if(!Hls.isSupported()){failed();return}
      player=new Hls({maxBufferLength:20,progressive:true});
      player.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)failed()});
      player.loadSource(video.dataset.stream);player.attachMedia(video);
    }).catch(failed);
  }
  return ()=>{closed=true;video.removeEventListener('error',failed);player?.destroy();video.pause();video.removeAttribute('src');video.load()};
}
function stamps(labels=[]){return '<span class="stamps">'+labels.map(label=>'<span class="stamp">'+label+'</span>').join('')+'</span>'}
