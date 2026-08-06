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


let roleTyping = document.getElementById("role-typing");
let roles = ["Passionate web developer", "Academically lazy student :/" ,"Sleeping Lover"];
let i = 0;
function rolesSelecting(){
    let j = 0;
    let chosenRole = roles[i];
    roleTyping.innerHTML = roles[i];
    i += 1;
    if(i >= roles.length){
        i = 0;
    }
}



setInterval(rolesSelecting, 2000);


// carousel logic

let projectsCarousel = document.getElementById("projects-carousel");
let maxScroll = projectsCarousel.scrollWidth - projectsCarousel.clientWidth;



setInterval(() => {
    projectsCarousel.scrollBy({left: 300, behavior: "smooth"})
}, 2500);


projectsCarousel.addEventListener("scroll", function(){
    if(projectsCarousel.scrollLeft >= maxScroll){
            projectsCarousel.scrollTo({left: 0, behavior: "smooth"});
    }
})

let newsletterBtn = document.getElementById("newsletter-btn");
newsletterBtn.addEventListener("click", function(){
    window.location.href = "./landing.html";
})