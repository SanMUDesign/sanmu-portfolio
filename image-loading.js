const cardImageSizes = '(max-width: 700px) 88vw, 46vw';
const portraitSizes = '(max-width: 700px) 270px, 310px';
// Request a source for the actual track, including mixed rows and pairs of portraits.
function gallerySizes(img,images) {
  const share=images.length===1
    ? (img.height>img.width ? 1/3 : 1/2)
    : (img.width/img.height)/images.reduce((sum,item)=>sum+item.width/item.height,0);
  return '(max-width: 600px) 88vw, '+Math.ceil(91.7*share)+'vw';
}
function imageSources(asset){
  return asset.variants.map(v => `${v.src} ${v.width}w`).join(', ');
}
function artworkImage(src, alt, sizes, eager = false, className = '') {
  const asset = imageManifest[src];
  const fallback = asset.variants.find(v => v.width >= 1280) || asset.variants.at(-1);
  const srcset = imageSources(asset);
  const source = eager
    ? `src="${fallback.src}" srcset="${srcset}" fetchpriority="high"`
    : `src="${asset.preview}" data-src="${fallback.src}" data-srcset="${srcset}"`;
  return `<img class="${className}" ${source} sizes="${sizes}" width="${asset.width}" height="${asset.height}" style="aspect-ratio:${asset.width}/${asset.height};background:center / cover no-repeat url(${asset.preview})" alt="${escapeHtml(alt)}" decoding="async" draggable="false">`;
}
document.addEventListener('load',event=>{
  if(event.target.matches?.('img[draggable="false"]') && !event.target.hasAttribute('data-src'))event.target.style.background='';
},true);
function loadArtworkNearViewport() {
  const images = [...document.querySelectorAll('img[data-src]')];
  const load = img => {
    img.srcset = img.dataset.srcset;
    img.src = img.dataset.src;
    delete img.dataset.src;
    delete img.dataset.srcset;
  };
  if (!('IntersectionObserver' in window)) { images.forEach(load); return null; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { load(entry.target); observer.unobserve(entry.target); }
  }), { rootMargin: '75% 0px' });
  images.forEach(img => observer.observe(img));
  return observer;
}

// Use the same responsive candidate as the rendered image. Keep speculative
// traffic below visible media and suspend the queue during video playback.
const pendingMedia=new Map(), warmedMedia=new Set();
let warming=0, scheduled=false, started=false;
function queueMedia(key,load,urgent=false){
  if(warmedMedia.has(key))return;
  if(urgent || !pendingMedia.has(key))pendingMedia.set(key,{load,urgent});
}
function queueImage(src,sizes,urgent=false){
  queueMedia(src+' '+sizes,()=>new Promise((resolve,reject)=>{
    const image=new Image();
    image.onload=resolve;
    image.onerror=reject;
    image.fetchPriority='low';
    image.sizes=sizes;
    image.srcset=imageSources(imageManifest[src]);
  }),urgent);
}
function drainMedia(){
  scheduled=false;
  const player=document.querySelector('.film-player');
  if(document.hidden || (player && !player.ended))return;
  while(warming<2 && pendingMedia.size){
    const [key,task]=[...pendingMedia].find(([,t])=>t.urgent) || pendingMedia.entries().next().value;
    pendingMedia.delete(key);
    warmedMedia.add(key);
    warming++;
    task.load().catch(()=>warmedMedia.delete(key)).finally(()=>{
      warming--;
      scheduleMedia();
    });
  }
}
function scheduleMedia(){
  if(!pendingMedia.size || scheduled || warming>=2)return;
  scheduled=true;
  if(window.requestIdleCallback)requestIdleCallback(drainMedia,{timeout:400});
  else setTimeout(drainMedia,60);
}
function queueProject(p,urgent=false){
  if(p.film)queueMedia(p.id,()=>warmFilm(p),urgent);
  else {
    const {images}=galleryRows(p)[0];
    for(const img of images)queueImage(img.src,gallerySizes(img,images),urgent);
  }
}
function primeMedia(){
  const connection=navigator.connection;
  if(connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType))return;
  if(!started){
    started=true;
    const order=[...new Set([...featuredProjects,...portfolioProjects])];
    for(const p of order)queueImage(coverSource(p),cardImageSizes);
    if(profile.portrait)queueImage(profile.portrait,portraitSizes);
    if(connection?.effectiveType!=='3g'){
      for(const p of order)queueProject(p);
      for(const p of suppliedProjects){
        for(const {images} of galleryRows(p).slice(1)){
          for(const img of images)queueImage(img.src,gallerySizes(img,images));
        }
      }
    }
    document.addEventListener('visibilitychange',scheduleMedia);
    document.addEventListener('ended',scheduleMedia,true);
  }
  const filmObserver='IntersectionObserver' in window && new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      queueProject(projectById.get(entry.target.dataset.project),true);
      filmObserver.unobserve(entry.target);
      scheduleMedia();
    }
  },{rootMargin:'250px 0px'});
  if(filmObserver)observers.push(filmObserver);
  for(const card of main.querySelectorAll('.project-reveal')){
    const p=projectById.get(card.dataset.project);
    if(p.film && filmObserver)filmObserver.observe(card);
    const prioritize=()=>{queueProject(p,true);scheduleMedia()};
    for(const type of ['pointerenter','focusin','touchstart'])card.addEventListener(type,prioritize,{once:true,passive:true});
  }
  scheduleMedia();
}

// Discourage routine image saving without interfering with navigation or text copying.
function isArtworkTarget(target) {
  return target instanceof Element && Boolean(target.closest('.artwork-protected, img, .hero-images'));
}
document.addEventListener('contextmenu', event => {
  if (isArtworkTarget(event.target)) event.preventDefault();
});
document.addEventListener('dragstart', event => {
  if (isArtworkTarget(event.target) || event.target.closest?.('.project-card')) event.preventDefault();
});
document.addEventListener('copy', event => {
  const selection = window.getSelection();
  const includesImage = selection && Array.from({length: selection.rangeCount}, (_, i) =>
    selection.getRangeAt(i).cloneContents()).some(fragment => fragment.querySelector('img'));
  if (isArtworkTarget(event.target) || includesImage) event.preventDefault();
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's' &&
      !event.target.closest?.('input, textarea, [contenteditable="true"]')) event.preventDefault();
});
