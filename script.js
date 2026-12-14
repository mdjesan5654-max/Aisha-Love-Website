
function makeHeart(){
  const heart=document.createElement('span');
  heart.className='floating-heart';
  heart.textContent=['♡','♥','💗','💕'][Math.floor(Math.random()*4)];
  heart.style.left=Math.random()*100+'vw';
  heart.style.fontSize=(16+Math.random()*20)+'px';
  heart.style.color=['#d94f83','#f48fb1','#e879a2'][Math.floor(Math.random()*3)];
  const seconds=5+Math.random()*4;
  heart.style.animationDuration=seconds+'s';
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),seconds*1000);
}
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  setInterval(makeHeart,850);
}
function revealGift(){
  document.getElementById('giftText').style.display='block';
  for(let i=0;i<18;i++)setTimeout(makeHeart,i*80);
}
function openPhoto(src){
  document.getElementById('largePhoto').src=src;
  document.getElementById('lightbox').style.display='flex';
}
function closePhoto(){
  document.getElementById('lightbox').style.display='none';
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePhoto()});

// Browser autoplay policy may block sound until the visitor interacts.
document.addEventListener('DOMContentLoaded',()=>{
  const audio=document.getElementById('loveSong');
  const button=document.getElementById('playMusic');
  const note=document.getElementById('musicNote');
  if(!audio) return;
  const tryPlay=()=>audio.play().then(()=>{
    if(button) button.hidden=true;
    if(note) note.textContent='গান চলছে ❤️';
  }).catch(()=>{
    if(button) button.hidden=false;
    if(note) note.textContent='ব্রাউজার অটো-প্লে আটকে দিয়েছে। গান শুনতে একবার Play বাটনে চাপ দাও।';
  });
  if(button) button.addEventListener('click',tryPlay);
  tryPlay();
});
