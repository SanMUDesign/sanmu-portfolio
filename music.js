// Original 24-bar ambient miniature. Carry the final releases into the first bar.
async function renderExhibitionLoop(){
  const bar=4.8;
  const chords=[
    [38,45,52,54],[35,42,50,57],[31,38,47,54],[33,40,50,52],
    [35,42,50,54],[30,37,45,52],[31,38,47,50],[33,40,47,52],
    [38,45,50,54],[33,40,49,57],[35,42,50,57],[31,38,45,54],
    [28,35,43,50],[31,38,47,54],[33,40,45,50],[33,40,49,52],
    [38,45,52,54],[35,42,50,54],[31,38,47,50],[30,37,45,52],
    [28,35,43,50],[31,38,45,54],[33,40,47,50],[33,40,49,52]
  ];
  const length=chords.length*bar;
  const mix=new OfflineAudioContext(2,Math.round((length+14.4)*24000),24000);
  const filter=mix.createBiquadFilter();
  filter.frequency.value=540;
  filter.Q.value=-4;
  filter.connect(mix.destination);
  function voice(note,start,attack,release,volume,pan){
    const osc=mix.createOscillator(),env=mix.createGain(),stereo=mix.createStereoPanner();
    osc.frequency.value=440*2**((note-69)/12);
    stereo.pan.value=pan;
    env.gain.setValueAtTime(0,start);
    env.gain.linearRampToValueAtTime(volume,start+attack);
    env.gain.exponentialRampToValueAtTime(0.00001,start+attack+release);
    osc.connect(env).connect(stereo).connect(filter);
    osc.start(start);
    osc.stop(start+attack+release);
  }
  const phrases=[[0,2,3],[1,3],[2,1,3],[2],[1,2],[3,2,1]];
  const tail=3;
  for(let n=-tail;n<chords.length;n++){
    const index=(n+chords.length)%chords.length;
    const chord=chords[index],time=(n+tail)*bar;
    chord.forEach((key,i)=>voice(key,time+i*.12,2.3,9,.047-i*.005,(i-1.5)*.22));
    phrases[index%phrases.length].forEach((step,i)=>{
      const key=chord[step]+(step<2?12:0);
      const onset=time+[.32,2.15,3.38][i];
      voice(key,onset,.11,4.2,.048,i%2?.28:-.23);
      voice(key+12,onset,.14,2.8,.006,.16);
      voice(key,onset+.83,.26,4,.012,.39);
    });
  }
  const rendered=await mix.startRendering();
  return rendered;
}

const ambience=(()=>{
  const button=document.getElementById('ambience');
  let context,source,rendering,enabled=true,filmActive=false;
  function updateButton(){
    const playing=enabled && !filmActive && context?.state==='running';
    button.classList.toggle('playing',playing);
    button.setAttribute('aria-pressed',String(!!playing));
    button.title=filmActive?'影片播放期间暂停背景音乐':playing?'暂停背景音乐':'播放背景音乐';
    button.setAttribute('aria-label',button.title);
    button.disabled=filmActive;
  }
  async function start(){
    if(!enabled || filmActive || !window.AudioContext)return;
    context??=new AudioContext();
    context.onstatechange=updateButton;
    if(context.state!=='running')await context.resume();
    if(!enabled || filmActive || source)return;
    rendering??=renderExhibitionLoop();
    const audio=await rendering;
    if(source || !enabled || filmActive)return;
    source=context.createBufferSource();
    source.buffer=audio;
    source.loop=true;
    source.loopStart=14.4;
    const volume=context.createGain();
    volume.gain.setValueAtTime(0,context.currentTime);
    volume.gain.linearRampToValueAtTime(2.3,context.currentTime+2);
    source.connect(volume).connect(context.destination);
    source.start(0,14.4);
    updateButton();
  }
  function resume(){start().catch(updateButton)}
  function pause(){if(context)context.suspend().catch(updateButton);updateButton()}
  button.addEventListener('click',()=>{
    enabled=context?.state!=='running' || !enabled;
    if(enabled)resume();else pause();
  });
  function unlock(event){
    if(button.contains(event.target) || context?.state==='running')return;
    resume();
  }
  document.addEventListener('click',unlock,true);
  document.addEventListener('keydown',unlock,true);
  updateButton();
  resume();
  return {setFilm(active){
    filmActive=active;
    if(active)pause();else if(enabled)resume();
    updateButton();
  }};
})();
