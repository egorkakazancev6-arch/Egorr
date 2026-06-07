const burger=document.querySelector('.burger');
const nav=document.querySelector('.nav');
burger.addEventListener('click', start);

function start(){
    burger.classList.toggle('active')
        nav.classList.toggle('show')
}
const Themes = document.querySelector('#Themes');
const img = Themes.querySelector('img');
const header = document.querySelector('header');
let condition = false;

Themes.addEventListener('click', () => {
  if (!condition) {
    
    document.body.style.backgroundColor = '#1a1a1a';
    document.body.style.color = 'grey';
    header.style.backgroundColor = '#1a1a1a';
    img.src = 'night.png';
    
  } else {
    
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'black';
    header.style.backgroundColor = '#1a1a1a';
    img.src = 'day.png';
  }
  condition = !condition; 
});
    
    
