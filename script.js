const scenes = document.querySelectorAll(".scene");
const nextButtons = document.querySelectorAll(".nextBtn");
const startButton = document.getElementById("startJourney");
const celebrateButton = document.getElementById("celebrate");
const music = document.getElementById("bgMusic");
const typing = document.getElementById("typing");
const stars = document.getElementById("stars");

let currentScene = 0;

// Captain message

const captainMessage =
`Good Evening, Passenger Shree...

Welcome aboard Harsh Airways.

Today's destination is not just another place.

It is a journey made with patience,
care,
and twenty-two beautiful days.

Thank you for being part of this flight.

Sit back...

Enjoy the view...

And get ready for something beautiful.

❤️`;


// ----------------------------
// START JOURNEY
// ----------------------------

startButton.onclick = () => {

if(music){

music.volume = 0.5;

music.play().catch(()=>{});

}

showScene(1);

};


// ----------------------------
// NEXT BUTTONS
// ----------------------------

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

currentScene++;

showScene(currentScene);

});

});


// ----------------------------
// SHOW SCENE
// ----------------------------

function showScene(index){

scenes.forEach(scene=>{

scene.classList.remove("active");

});

scenes[index].classList.add("active");

currentScene=index;


// Captain typing

if(scenes[index].id==="captain"){

startTyping();

}

}


// ----------------------------
// TYPEWRITER
// ----------------------------

function startTyping(){

typing.innerHTML="";

let i=0;

const interval=setInterval(()=>{

typing.innerHTML+=captainMessage.charAt(i);

i++;

if(i>=captainMessage.length){

clearInterval(interval);

}

},35);

}


// ----------------------------
// STARS
// ----------------------------

for(let i=0;i<120;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*5+"s";

stars.appendChild(star);

}


// ----------------------------
// CELEBRATION
// ----------------------------

celebrateButton.onclick=()=>{

for(let i=0;i<180;i++){

createConfetti();

}

alert("❤️ Welcome To 28 June ❤️");

};


// ----------------------------
// CONFETTI
// ----------------------------

function createConfetti(){

const confetti=document.createElement("div");

confetti.className="confetti";

confetti.style.left=Math.random()*100+"vw";

confetti.style.animationDuration=
(Math.random()*3+2)+"s";

confetti.style.background=
[
"#FFD700",
"#FF69B4",
"#00E5FF",
"#FFFFFF",
"#FF9800",
"#7CFC00"
][Math.floor(Math.random()*6)];

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.remove();

},5000);

}