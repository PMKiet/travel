import Swiper from "./swiper/swiper-12.0.3/package/swiper-bundle.mjs";

let swiper = document.querySelector('.swiper');
//swiper
let slidePerViewC
if(document.documentElement.offsetWidth >= 766) {
    slidePerViewC = 4;
} else {
    slidePerViewC = 2;
}    

window.addEventListener('resize' , () => {
    if(document.documentElement.offsetWidth >= 766) {
        slidePerViewC = 4;
    } else {
        slidePerViewC = 2;
    }    
})

new Swiper(swiper, {
    slidesPerView: slidePerViewC,
    spaceBetween: 5,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

//show mennu mobile view

document.querySelector(".nav-bar-menu-icon").addEventListener('click', () => {
    document.querySelector(".overlay").style.display = 'block'
    document.querySelector(".nav-bar-middle").style.transform = 'translateX(0)'
})


document.querySelector(".overlay").addEventListener("click", (e) => {
    document.querySelector(".overlay").style.display = 'none'
    document.querySelector(".nav-bar-middle").style.transform = 'translateX(-250px)'
})

///////for all tour
document.querySelector(".btn-show-side-bar").addEventListener('click', () => {
    document.querySelector(".overlay").style.display = 'block'
    document.querySelector(".side-bar").style.transform = 'translateX(0)'
    document.querySelector(".btn-hidden-side-bar").style.display = 'flex'
    document.querySelector(".btn-show-side-bar").style.display = 'none'
})
document.querySelector(".btn-hidden-side-bar").addEventListener('click', () => {
    document.querySelector(".overlay").style.display = 'none'
    document.querySelector(".side-bar").style.transform = 'translateX(180px)'
    document.querySelector(".btn-show-side-bar").style.display = 'flex'
    document.querySelector(".btn-hidden-side-bar").style.display = 'none'
})


document.querySelector(".overlay").addEventListener("click", (e) => {
    document.querySelector(".overlay").style.display = 'none'
    document.querySelector(".side-bar").style.transform = 'translateX(180px)'
})

//all tour end



    






