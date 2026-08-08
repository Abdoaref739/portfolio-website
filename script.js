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
    window.location.href = "./newsletter.html";
})