const filmCategory='AI视觉作品/综合设计';
const films=[
  ['gutian','古田Tvc宣传片'], ['lingshu','灵姝·千手红线'], ['siteng','司藤'],
  ['jipuzhige','青丘国志 · 吉普之歌'], ['huzumishi','青丘国志 · 狐族秘史'], ['qiannianqijing','青丘国志 · 千年奇境']
].map(([id,title])=>({id,title,category:'other',label:filmCategory,film:true,root:'assets/films/'+id}));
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
  const previews=shuffle(films.map((film,i)=>({tile:21+i,film})));
  const extraPhoto=photos[0];
  return [0,1,2,3].map(i=>{
    const frames=photos.splice(0,i<2?5:6);
    if(i===3)frames.push(extraPhoto);
    frames.splice(1+Math.floor(Math.random()*3),0,previews.pop());
    if(i<2)frames.splice(5,0,previews.pop());
    const cells=frames.map(({tile,film})=>{
      const position=(tile%6)*20+'% '+Math.floor(tile/6)*25+'%';
      const video=film?'<video muted loop playsinline preload="none" data-clip="'+film.root+'/clip.mp4"></video>':'';
      return '<div class="wall-cell" style="background-position:'+position+'">'+video+'</div>';
    }).join('');
    return '<div class="wall-row"><div class="wall-track"><div class="wall-set">'+cells+'</div><div class="wall-set">'+cells+'</div></div></div>';
  }).join('');
}
function startWall(){
  const hero=document.querySelector('.hero'),button=document.querySelector('#pause-slide');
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
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)entry.isIntersecting?visible.add(entry.target):visible.delete(entry.target);
    sync();
  });
  const poster=new Image();
  poster.src='assets/wall/mosaic.webp';
  poster.decode().catch(()=>{}).then(()=>{
    if(!hero.isConnected)return;
    videos.forEach(v=>{
      v.addEventListener('playing',()=>v.classList.add('playing'),{once:true});
      observer.observe(v);
    });
  });
  button.onclick=()=>{paused=!paused;sync()};
  document.addEventListener('visibilitychange',sync);sync();
  return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);videos.forEach(v=>{v.pause();v.removeAttribute('src');v.load()})};
}
const seriesStamps=['浙江卫视','中国美术学院'];
const filmStamps={
  gutian:['福建中烟工业有限责任公司'],
  jipuzhige:seriesStamps,huzumishi:seriesStamps,qiannianqijing:seriesStamps,
  siteng:['腾讯公司','腾讯卫视']
};
function filmCard(p){
  return '<div class="project-reveal reveal-item" data-project="'+p.id+'"><a class="project-card featured-card original-work" href="#/project/'+p.id+'"><div class="image-wrap artwork-protected"><img loading="lazy" draggable="false" width="960" height="540" src="'+p.root+'/poster.jpg" alt=""></div><div class="card-meta film-caption"><h3>'+p.title+'</h3>'+stamps(filmStamps[p.id])+'<span class="film-link">播放影片 ↗</span></div></a></div>';
}
function filmPage(p,next){
  return '<article class="inner-page project-detail"><a class="back-link" href="#/work/other">← 返回'+filmCategory+'</a><h1 class="page-title">'+p.title+'</h1><video class="film-player artwork-protected" autoplay controls controlslist="nodownload noremoteplayback" disablepictureinpicture disableremoteplayback playsinline preload="auto" aria-label="'+p.title+'" poster="'+p.root+'/poster.jpg" data-stream="'+p.root+'/film.m3u8"></video><p class="film-error" role="status"></p><a class="detail-next" href="#/project/'+next.id+'"><div><small>NEXT PROJECT / 下一个作品</small><strong>'+next.title+'</strong></div><span>↗</span></a></article>';
}
let playerLibrary;
function loadPlayer(){
  return playerLibrary??=new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.src='assets/player/hls.light.min.js';s.onload=resolve;s.onerror=reject;document.head.append(s);
    }).catch(err=>{playerLibrary=null;throw err});
}
const warmedFilms=new Set();
function primeFilms(){
  const cards=[...document.querySelectorAll('.portfolio-grid [data-project]')].filter(card=>films.some(f=>f.id===card.dataset.project));
  if(!cards.length || navigator.connection?.saveData)return;
  const prime=card=>{
    const film=films.find(f=>f.id===card.dataset.project);
    if(warmedFilms.has(film.id))return;
    warmedFilms.add(film.id);
    if(!document.createElement('video').canPlayType('application/vnd.apple.mpegurl'))loadPlayer().catch(()=>{});
    Promise.all(['film.m3u8','part-000.ts'].map(async name=>{
      const result=await fetch(film.root+'/'+name,{cache:'force-cache',priority:'low'});
      if(!result.ok)throw Error();
      await result.arrayBuffer();
    })).catch(()=>warmedFilms.delete(film.id));
  };
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){prime(e.target);observer.unobserve(e.target)}
  }),{threshold:.12});
  for(const card of cards){
    observer.observe(card);
    for(const event of ['pointerenter','focusin','touchstart'])card.addEventListener(event,()=>prime(card),{once:true,passive:true});
  }
  observers.push(observer);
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
      player=new Hls({maxBufferLength:20});
      player.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)failed()});
      player.loadSource(video.dataset.stream);player.attachMedia(video);
    }).catch(failed);
  }
  return ()=>{closed=true;video.removeEventListener('error',failed);player?.destroy();video.pause();video.removeAttribute('src');video.load()};
}
function stamps(labels=[]){return '<span class="stamps">'+labels.map(label=>'<span class="stamp">'+label+'</span>').join('')+'</span>'}
