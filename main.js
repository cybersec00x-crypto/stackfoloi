const menuBtn = document.getElementById('menuBtn');
const drawer  = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
let body =document.body;
let tbtn =document.getElementById('tbtn')

function setMenu(open) {
  drawer.classList.toggle('open', open);
  overlay.classList.toggle('show', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  drawer.setAttribute('aria-hidden', String(!open));
}

menuBtn.addEventListener('click', () => setMenu(!drawer.classList.contains('open')));
overlay.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });


if (localStorage.getItem('bg')) {
    body.style.background = localStorage.getItem('bg');
    
}
function bgcolor(color)
{
    localStorage.setItem('bg',color)
    body.style.background =color;
    
}
window.onscroll =function(){
    if (scrollY >=300){
        tbtn.style.display ='block';
        
    }else{
         tbtn.style.display ='none';

    }
}
tbtn.onclick =function(){
    scroll({
        left:0,
        top:0,
        behavior:"smooth",

    })
        
    
}

