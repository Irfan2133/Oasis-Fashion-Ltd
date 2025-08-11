
/*========== Header Section ===========*/
const navBer = document.querySelector("#navber");
const navMenu = document.querySelector("#nav-menu");
const menuBtn = document.querySelector("#menubtn");
const closeBtn = document.querySelector("#closebtn");
const dropMenu = document.querySelector("#dropMenu");
const dropDown = document.querySelector("#dropDown");
const dropMenu1 = document.querySelector("#dropMenu1");
// const dropDown1 = document.querySelector("#dropDown1");
// const dropMenu2 = document.querySelector("#dropMenu2");
const dropDown2 = document.querySelector("#dropDown2");
const navdropMenu = document.querySelector("#navdropMenu");
const navDropdown1 = document.querySelector("#navDropdown1");

dropMenu.onclick = ()=>{
    dropDown.classList.toggle("active");
    dropMenu.classList.toggle("active");
}

// dropMenu1.onclick = ()=>{
//     dropDown1.classList.toggle("active");
//     dropMenu1.classList.toggle("active");
// }

// dropMenu2.onclick = ()=>{
//   dropDown2.classList.toggle("active");
//   dropMenu2.classList.toggle("active");
// }

// navdropMenu.onclick = ()=>{
//     navDropdown1.classList.toggle("active");
//     navdropMenu.classList.toggle("active");
// }


menuBtn.onclick = ()=>{
    navMenu.classList.add("active");
    menuBtn.classList.add("hide");
}


closeBtn.onclick = ()=>{
    navMenu.classList.remove("active");
    menuBtn.classList.remove("hide");
}



// subdropMenu //
// const subdropMenu = document.querySelector("#subdropMenu");
// const subdropDown = document.querySelector("#subdropDown");

// const subdropMenu2 = document.querySelector("#subdropMenu2");
// const subdropDown2 = document.querySelector("#subdropDown2");

// const subdropMenu3 = document.querySelector("#subdropMenu3");
// const subdropDown3 = document.querySelector("#subdropDown3");

// const subdropMenu4 = document.querySelector("#subdropMenu4");
// const subdropDown4 = document.querySelector("#subdropDown4");

// const subdropMenu5 = document.querySelector("#subdropMenu5");
// const subdropDown5 = document.querySelector("#subdropDown5");

// const subdropMenu6 = document.querySelector("#subdropMenu6");
// const subdropDown6 = document.querySelector("#subdropDown6");

// const subdropMenu7 = document.querySelector("#subdropMenu7");
// const subdropDown7 = document.querySelector("#subdropDown7");

// subdropMenu.onclick = ()=>{
//     subdropDown.classList.toggle("active");
//     subdropMenu.classList.toggle("active");
// }

// subdropMenu2.onclick = ()=>{
//     subdropDown2.classList.toggle("active");
//     subdropMenu2.classList.toggle("active");
// }


// subdropMenu3.onclick = ()=>{
//     subdropDown3.classList.toggle("active");
//     subdropMenu3.classList.toggle("active");
// }

// subdropMenu4.onclick = ()=>{
//     subdropDown4.classList.toggle("active");
//     subdropMenu4.classList.toggle("active");
// }

// subdropMenu5.onclick = ()=>{
//     subdropDown5.classList.toggle("active");
//     subdropMenu5.classList.toggle("active");
// }

// subdropMenu6.onclick = ()=>{
//     subdropDown6.classList.toggle("active");
//     subdropMenu6.classList.toggle("active");
// }

// subdropMenu7.onclick = ()=>{
//     subdropDown7.classList.toggle("active");
//     subdropMenu7.classList.toggle("active");
// }







/*========== Header Scroll Section ===========*/
// const headerNavber = document.querySelector(".headerNavber");
// const navLink = document.querySelector("[data-nav-link]");



// window.onscroll = function () {
//   if(document.documentElement.scrollTop > 20){
//      headerNavber.classList.add("active");
//      navLink.classList.add("active");
//   }else{
//      headerNavber.classList.remove("active");
//      navLink.classList.remove("active");
//   }
// }



/*========== Header Scroll Section ===========*/
/**
 * header sticky & back to top
 */

const header = document.querySelector(".headerNavber");
// const backTopBtn = document.querySelector(".nav_list a");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    // backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    // backTopBtn.classList.remove("active");
  }
});




// Animation on Scroll initializing
// AOS.init();




/*========== Client Section ===========*/

var swiper = new Swiper(".client_container", {
  spaceBetween: 24,
  loop: true,
  grabCursor: true,
  autoplay: {
    delay: 1,
    disableOnInteraction: true,
},
speed: 3000,
  // navigation: {
  //   nextEl: ".fa-chevron-right",
  //   prevEl: ".fa-chevron-left",
  // },
  
  breakpoints: {
    350: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
    1200: {
      slidesPerView: 6,
      spaceBetween: 24,
    },
  },
});





/*========== Products Section ===========*/

var swiper = new Swiper(".product_container", {
  spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 1500,
      disableOnInteraction: false,
  },
  // grabCursor: true,
//   autoplay: {
//     delay: 1,
//     disableOnInteraction: true,
// },
// speed: 3000,
  navigation: {
    nextEl: ".fa-angle-right",
    prevEl: ".fa-angle-left",
  },
  
  breakpoints: {
    350: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
  },
});










  







