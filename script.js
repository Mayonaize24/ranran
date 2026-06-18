function openEnvelope(){
  const envelope = document.getElementById('envelope');
  const card = document.getElementById('card');
  const music = document.getElementById('bg-music');

  envelope.classList.add('open');
  music.play();

  // Tulips falling animation
  for(let i=0;i<30;i++){
    const tulip = document.createElement('div');
    tulip.className='tulip';
    tulip.style.left=Math.random()*100+'vw';
    tulip.style.animationDuration=(3+Math.random()*3)+'s';
    tulip.innerText='🌷';
    document.body.appendChild(tulip);
    setTimeout(()=> tulip.remove(),6000);
  }
}

// Stop music when video plays
const video=document.getElementById('special-video');
const music=document.getElementById('bg-music');
video.addEventListener('play',()=>music.pause());
video.addEventListener('pause',()=>music.play());
video.addEventListener('ended',()=>music.play());