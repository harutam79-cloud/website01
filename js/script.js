const ham = document.querySelector('.hamburger');
const menu = document.querySelector('.sp-nav');
ham.addEventListener('click',() => {
    ham.classList.toggle('active');
    menu.classList.toggle('open');
});



$('.slider').slick({
    arrows:true,
    autoplay:true,
    addptiveHeight:true,
    centerMode:true,
    CenterPadding:"15%",
    dots:true,
    slidesToShow:3,
    responsive: [
        {breakpoint: 1200,
        settings: {
        slidesToShow: 2,
        }
        },
        {breakpoint: 800,
        settings: {
        slidesToShow: 1,
        }
        }
    ]
});

// スクロールして表示領域に入ったらclass付与
$(function () {
  $(".js-fadeUp").on("inview", function () {
    $(this).addClass("is-inview");
  });
  $(".js-fadeLeft").on("inview", function () {
    $(this).addClass("is-inview");
  });
  $(".js-fadeRight").on("inview", function () {
    $(this).addClass("is-inview");
  });
  $(".js-color").on("inview", function () {
    $(this).addClass("is-inview");
  });
});