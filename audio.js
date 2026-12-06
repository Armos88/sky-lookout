(()=>{
const button=document.getElementById('musicToggle'),start=document.getElementById('startGame');
const music=new Audio('./sky-lookout-theme.mp3');music.loop=true;music.preload='metadata';music.volume=.35;
let wanted=false,attempt=0;
function sync(){button.textContent=wanted&&!music.paused?'Music: On':'Music: Off';button.setAttribute('aria-pressed',String(wanted&&!music.paused));}
async function play(){wanted=true;const token=++attempt;try{await music.play();if(token!==attempt&&!wanted)music.pause();}catch(e){if(token===attempt){wanted=false;sync();button.title='Music could not start. Tap to retry.';}}sync();}
button.addEventListener('click',()=>{if(wanted){wanted=false;++attempt;music.pause();sync();}else play();});
start.addEventListener('click',()=>{if(!wanted)play();});
music.addEventListener('play',sync);music.addEventListener('pause',sync);music.addEventListener('error',()=>{wanted=false;sync();button.title='Music file unavailable';});sync();
})();