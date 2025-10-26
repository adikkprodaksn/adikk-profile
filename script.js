// Навбар прокрутка эффекті
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const scrollUpBtn = document.querySelector('.scroll-up-btn');

    // Навбар бекітілуі
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }

    // Жоғарыға шығу батырмасы
    if (window.scrollY > 500) {
        scrollUpBtn.classList.add('show');
    } else {
        scrollUpBtn.classList.remove('show');
    }
    const counters = document.querySelectorAll('.count');

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText.replace('%','');
    const increment = target / 50; // 50 қадам

    if (current < target) {
      counter.innerText = Math.ceil(current + increment) + "%";
      setTimeout(updateCount, 30);
    } else {
      counter.innerText = target + "%";
    }
  };
  updateCount();
});
const titles = document.querySelectorAll(".title");

window.addEventListener("scroll", () => {
  titles.forEach(title => {
    const top = title.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.8) {
      title.classList.add("visible");
    }
  });
});


});

// Батырманы басқанда жоғарыға шығару
$('.scroll-up-btn').click(function() {
    $('html, body').animate({scrollTop: 0}, 'slow');
});
var typed = new Typed(".typing", {
    strings: ["Student", "Player", "Stricker", "Assistent"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
})
var typed = new Typed(".typing-2", {
    strings: ["Student", "Player", "Stricker", "Assistent"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
})

// Бургер батырмасы
$(document).ready(function(){
    $('.menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    // Мәзірдегі сілтемеге басқанда меню жабылсын
    $('.navbar .menu li a').click(function(){
        $('.navbar .menu').removeClass("active");
        $('.menu-btn i').removeClass("active");
    });

    // Карусель
    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplayTimeout: 2000,
        autoplayHoverPause: true,
        responsive: {
            0:{
                items: 1,
                nav: false
            },
            600:{
                items: 2,
                nav: false
            },
            1000:{
                items: 3,
                nav: false
            }
        }
    });
});
