let roleTyping = document.getElementById("role-typing");
let roles = ["Passionate web developer", "Academically lazy student :/", "STEM High School for Boys student", "phew! What a long name" ,"Sleeping Lover"];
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



/*setInterval(rolesSelecting, 2000);
let projectsCarousel = document.getElementById("projects-carousel");
let maxScroll = projectsCarousel.scrollWidth - projectsCarousel.clientWidth;

projectsCarousel.addEventListener("scroll", function(){
    if(projectsCarousel.scrollLeft >= maxScroll){
        setTimeout(() => {
            projectsCarousel.scrollTo({left: 0, behavior: "smooth"})
        }, 1000);
    }
})


setInterval(() => {
    projectsCarousel.scrollBy({left: 300, behavior: "smooth"})
}, 1000);*/