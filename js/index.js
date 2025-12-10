
// 섹션1 슬라이드
const slides = document.querySelector('.slides');
const slide = document.querySelectorAll('.slide');
let index = 0;

document.querySelector('.sec_main_slide_custom_next').addEventListener('click', () => {
  index = (index + 1) % slide.length;
  slides.style.transform = `translateX(-${index * 1920}px)`;
});

document.querySelector('.sec_main_slide_custom_prev').addEventListener('click', () => {
  index = (index - 1 + slide.length) % slide.length;
  slides.style.transform = `translateX(-${index * 1920}px)`;
});



// 섹션4 슬라이드
var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
    });