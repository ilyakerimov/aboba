<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>



gsap.registerPlugin(ScrollTrigger);

gsap.to(".box", {
  x: 500, // движение вправо
  rotation: 360, // поворот
  scrollTrigger: {
    trigger: ".main-article", // элемент, относительно которого срабатывает
    start: "top bottom",       // когда верх .main-article касается низа окна
    end: "bottom top",         // когда низ .main-article касается верха окна
    scrub: true,               // плавное следование за скроллом
    markers: true              // показывает маркеры (для дебага)
  }
});











<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollSmoother.min.js"></script>



gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

ScrollSmoother.create({
  wrapper: ".smooth-wrapper",   // обёртка страницы
  content: ".smooth-content",   // скроллящийся контент
  smooth: 1,                    // скорость плавности
  effects: true,                // включить data-speed/data-lag эффекты
  normalizeScroll: true         // одинаковый скролл на всех устройствах
});
