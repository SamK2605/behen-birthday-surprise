const btn = document.getElementById('startBtn');
const music = document.getElementById('bgMusic');

btn.addEventListener('click', () => {

  music.play();

  document.querySelector('.memory')
  .scrollIntoView({
    behavior:'smooth'
  });

});

// slideshow

const slides = document.querySelectorAll('.slide');

let current = 0;

function nextSlide(){

  slides[current].classList.remove('active');

  current = (current + 1) % slides.length;

  slides[current].classList.add('active');

}

setInterval(nextSlide, 2500);