let headerHomeBtn = document.getElementById("home-btn");
let headerAbtmeBtn = document.getElementById("abtme-btn");
let headerProjectsBtn = document.getElementById("project-btn");
let headerAwardsBtn = document.getElementById("awards-btn");
let headerGalleryBtn = document.getElementById("gallery-btn");
let headerNewsletterBtn = document.getElementById("header-newsletter-btn");

headerHomeBtn.addEventListener("click", function(){
    window.scrollTo(0, 0)
});
headerAbtmeBtn.addEventListener("click", function(){
    window.scrollTo(0, 980)
});
headerProjectsBtn.addEventListener("click", function(){
    window.scrollTo(0, 1700)
});
headerAwardsBtn.addEventListener("click", function(){
    window.scrollTo(0, 2500)
});
headerGalleryBtn.addEventListener("click", function(){
    window.scrollTo(0, 2900)
});
headerNewsletterBtn.addEventListener("click", function(){
    window.scrollTo(0, 5000)
});

let header = document.querySelector(".header-container");
setInterval(() => {
    if(window.scrollY > 0){
        header.style.position = "fixed";
    }else{
        header.style.position = "sticky";
    }
}, 100)

