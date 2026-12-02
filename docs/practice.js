// Optional practice controls; all playback stays inside the official player API.
const practice = document.createElement('div');
practice.className = 'controls';
practice.innerHTML = '<label>速度 <select id="speed"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><button id="mark-a">設定 A</button><button id="mark-b">設定 B</button><button id="clear-ab">清除循環</button><span id="ab-status">尚未設定循環</span>';
document.querySelector('.toggles').before(practice);
let pointA = null, pointB = null;
function timeNow(){return audio.src ? audio.currentTime : (player?.getCurrentTime?.() || 0)}
function seekTime(t){if(audio.src) audio.currentTime=t; else player?.seekTo?.(t,true)}
function showAB(){document.querySelector('#ab-status').textContent = pointA === null ? '尚未設定循環' : `A ${pointA.toFixed(1)} 秒${pointB === null ? '，請設定 B' : ` → B ${pointB.toFixed(1)} 秒`}`}
document.querySelector('#mark-a').onclick=()=>{pointA=timeNow();pointB=null;showAB()};
document.querySelector('#mark-b').onclick=()=>{let t=timeNow();if(pointA===null||t<=pointA){document.querySelector('#ab-status').textContent='請先設定 A，並在 A 之後設定 B';return}pointB=t;showAB()};
document.querySelector('#clear-ab').onclick=()=>{pointA=pointB=null;showAB()};
document.querySelector('#speed').onchange=e=>{const rate=Number(e.target.value);if(audio.src)audio.playbackRate=rate;else if(player?.setPlaybackRate){player.setPlaybackRate(rate);setTimeout(()=>{if(player.getPlaybackRate?.()!==rate)document.querySelector('#ab-status').textContent='此 YouTube 影片不支援該速度'},300)}};
setInterval(()=>{if(pointA!==null&&pointB!==null&&(audio.src?!audio.paused:player?.getPlayerState?.()===1)&&timeNow()>=pointB)seekTime(pointA)},200);
document.querySelector('#songs').addEventListener('click',()=>{pointA=pointB=null;showAB()});
