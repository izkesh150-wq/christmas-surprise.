const pages=[...document.querySelectorAll('.page')];let current=0;const byId=id=>document.getElementById(id);
function showPage(n){current=(n+pages.length)%pages.length;pages.forEach((p,i)=>p.classList.toggle('active',i===current));byId('count').textContent=String(current+1).padStart(2,'0')+' / '+String(pages.length).padStart(2,'0');byId('back').disabled=current===0;byId('next').textContent=current===0?'i still got you beeb · click here for more →':current===pages.length-1?'Read it again ↻':'click here baabe for more →';window.scrollTo(0,0)}
byId('unlockForm').addEventListener('submit',e=>{e.preventDefault();if(byId('password').value.trim().toLowerCase()==='silly girl'){byId('gate').hidden=true;byId('book').hidden=false;showPage(0)}else byId('error').hidden=false});
byId('next').onclick=()=>showPage(current+1);byId('back').onclick=()=>showPage(current-1);
byId('deliver').onclick=()=>{byId('flower').classList.remove('moving');void byId('flower').offsetWidth;byId('flower').classList.add('moving');byId('flowerNote').textContent='A flower, sent with love 🌷'};
for(let i=0;i<35;i++){const d=document.createElement('span');d.className='drop';d.textContent=['💗','💕','🌸','✨','💖','🌷'][i%6];d.style.left=Math.random()*100+'%';d.style.fontSize=12+Math.random()*15+'px';d.style.animationDuration=9+Math.random()*12+'s';d.style.animationDelay=-Math.random()*20+'s';byId('rain').append(d)}





const song=byId('song'),play=byId('playSong');let fadeFrame;song.volume=0;song.loop=true;song.playbackRate=1.12;song.preservesPitch=true;
function fadeMusic(){cancelAnimationFrame(fadeFrame);const start=song.volume,begin=performance.now();function step(now){let t=Math.min(1,(now-begin)/2200);song.volume=start+(.25-start)*t;if(t<1)fadeFrame=requestAnimationFrame(step)}fadeFrame=requestAnimationFrame(step)}
play.onclick=async()=>{if(song.paused){song.volume=0;try{await song.play()}catch{byId('songStatus').textContent='Please tap Play again.'}}else{cancelAnimationFrame(fadeFrame);song.pause()}};
song.addEventListener('play',()=>{fadeMusic();play.textContent='Ⅱ Pause Silent Night';byId('disc').classList.add('spinning');byId('songStatus').textContent='Your Christmas piano melody is playing ✨'});
song.addEventListener('pause',()=>{play.textContent='▶ Play Silent Night';byId('disc').classList.remove('spinning');byId('songStatus').textContent='Music paused'});
const previousShow=showPage;showPage=function(n){previousShow(n);if(current===2&&!song.paused){song.volume=0;fadeMusic()}};
