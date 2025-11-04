// var dropdown = document.getElementsByClassName("buttonExpandir");
// var i;

// for (i = 0; i < dropdown.length; i++) {
//   dropdown[i].addEventListener("click", function () {

//     this.classList.toggle("active");


//     var dropdownContent = this.nextElementSibling;
//     if (dropdownContent.style.display === "block") {
//       dropdownContent.style.display = "none";
//       this.style.transform = "none";
//     } else {
//       dropdownContent.style.display = "block";
//       this.style.transform = 'rotate(180deg)';
//     }
//   });
// }

new SimpleSlide({
  slide: 'home_slide', // nome do atributo data-slide="principal"
  nav: true, // se deve ou não mostrar a navegação
  auto: true, // se o slide deve passar automaticamente
  time: 5000, // tempo de transição dos slides
  pauseOnHover: false, // pausa a transição automática
});


if (window.SimpleAnime) {
  new SimpleAnime();
}


// Debounce do Lodash
const debounce = function (func, wait, immediate) {
  let timeout;
  return function (...args) {
    const context = this;
    const later = function () {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
};


//Traz todos os elementos que possuem o data-scroll
const target = document.querySelectorAll('[data-scroll]');

const animateClass = 'animate';

function animeScroll() {
  console.log("Teve Scroll")

  //Traz o valor da distancia do elemento com o topo da página
  const windowTop = window.pageYOffset + ((window.innerHeight * 3) / 4);

  target.forEach(function (element) {
    if ((windowTop) > element.offsetTop) {
      element.classList.add(animateClass);
    } else {
      element.classList.remove(animateClass);
    }
  })
}

animeScroll();

if (target.length) {
  //O listener vai ficar observando qndo houver scroll na página
  window.addEventListener('scroll', debounce(function () {
    animeScroll();
  }, 200));
}



$(function () {
  $(".lista").slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 3,
    prevArrow: $("#arrow-prev"),
    nextArrow: $("#arrow-next"),

    responsive: [
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
})


// function rotateImg() {
//   let img = document.getElementById('imageExpandir')
//   img.style.transform = 'rotate(180deg)';
// }

