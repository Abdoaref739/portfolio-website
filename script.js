let roleTyping = document.getElementById("role-typing");
let roles = ["Passionate web developer", "Academically lazy student :/", "Sleeping Lover"];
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