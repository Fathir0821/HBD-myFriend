/* ===================================== */
/* ELEMENTS */
/* ===================================== */

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const envelope = document.getElementById("envelope");

const clickCounter =
document.getElementById("clickCounter");

const sparkContainer =
document.getElementById("sparkContainer");

const passwordInput =
document.getElementById("passwordInput");

const enterBtn =
document.getElementById("enterBtn");

const popup =
document.getElementById("popup");

const closePopup =
document.getElementById("closePopup");

const introText =
document.getElementById("introText");

const birthdayContent =
document.getElementById("birthdayContent");

/* ===================================== */
/* STARS */
/* ===================================== */

function createStars(){

const stars =
document.getElementById("stars");

for(let i=0;i<120;i++){

const star =
document.createElement("div");

star.classList.add("star");

star.style.left =
Math.random()*100+"%";

star.style.top =
Math.random()*100+"%";

star.style.animationDelay =
Math.random()*3+"s";

star.style.opacity =
Math.random();

stars.appendChild(star);

}

}

createStars();

/* ===================================== */
/* CLICK COUNTER */
/* ===================================== */

let clicks = 0;

/* ===================================== */
/* SPARK EFFECT */
/* ===================================== */

function createSpark(x,y){

for(let i=0;i<10;i++){

const spark =
document.createElement("div");

spark.style.position="absolute";

spark.style.left=x+"px";

spark.style.top=y+"px";

spark.style.width="6px";

spark.style.height="6px";

spark.style.borderRadius="50%";

spark.style.background="gold";

spark.style.pointerEvents="none";

spark.style.boxShadow=
"0 0 10px gold";

document.body.appendChild(spark);

const angle =
Math.random()*360;

const distance =
30 + Math.random()*50;

const dx =
Math.cos(angle)*distance;

const dy =
Math.sin(angle)*distance;

spark.animate(

[
{
transform:
"translate(0,0)",
opacity:1
},

{
transform:
`translate(${dx}px,${dy}px)`,
opacity:0
}

],

{
duration:700
}

);

setTimeout(()=>{

spark.remove();

},700);

}

}

/* ===================================== */
/* ENVELOPE CLICK */
/* ===================================== */

envelope.addEventListener(
"click",
(e)=>{

clicks++;

clickCounter.innerText =
`${clicks} / 15`;

envelope.classList.remove(
"clicked"
);

void envelope.offsetWidth;

envelope.classList.add(
"clicked"
);

createSpark(
e.clientX,
e.clientY
);

if(clicks >= 15){

envelope.style.pointerEvents=
"none";

envelope.animate(

[
{
transform:
"scale(1)"
},

{
transform:
"scale(1.2)"
},

{
transform:
"scale(0)"
}

],

{
duration:1000,
fill:"forwards"
}

);

setTimeout(()=>{

page1.classList.remove(
"active"
);

page2.classList.add(
"active"
);

},1000);

}

});

/* ===================================== */
/* PASSWORD */
/* ===================================== */

enterBtn.addEventListener(
"click",
()=>{

const password =
passwordInput.value.trim();

if(password === "61411"){

page2.classList.remove(
"active"
);

page3.classList.add(
"active"
);

startBirthdayIntro();

}else{

popup.style.display =
"flex";

}

});

/* ===================================== */
/* CLOSE POPUP */
/* ===================================== */

closePopup.addEventListener(
"click",
()=>{

popup.style.display=
"none";

});

/* ===================================== */
/* INTRO CINEMATIC */
/* ===================================== */

function startBirthdayIntro(){

introText.style.display =
"flex";

birthdayContent.style.opacity =
"0";

launchBirthdayEffects();


setTimeout(()=>{

introText.style.opacity =
"0";

setTimeout(()=>{

introText.style.display =
"none";

birthdayContent.style.opacity =
"1";

},1000);

},3000);

}
/* ===================================== */
/* ELEMENTS */
/* ===================================== */

const typedMessage =
document.getElementById("typedMessage");

const musicBtn =
document.getElementById("musicBtn");

const countdown =
document.getElementById("countdown");

const page4 =
document.getElementById("page4");

const birthdayVideo =
document.getElementById("birthdayVideo");

const replayBtn =
document.getElementById("replayBtn");

const thankBtn =
document.getElementById("thankBtn");

/* ===================================== */
/* MESSAGE */
/* ===================================== */

const birthdayText =

`Hbd bro, kita sudah sama-sama menginjak umur 15.

Umur 15 secara biologis masih termasuk fase remaja, tapi aku yakin pikiran kita sudah mau menginjak fase dewasa.

Umur 15 bukan waktu untuk main-main lagi, kita sudah semakin dekat dengan kedewasaan.

Semoga ulang tahunmu kali ini menjadi awal perjalanan yang akan membawa kebahagiaan yang tak pernah berakhir.

Masa depan bukan ditentukan oleh umur, tetapi oleh seberapa cepat kita menyadari bahwa masa depan yang cerah dimulai dari hal-hal baik yang kita lakukan sedini mungkin.`;

/* ===================================== */
/* TYPEWRITER */
/* ===================================== */

function startTyping(){

typedMessage.innerHTML="";

let i = 0;

const typing = setInterval(()=>{

typedMessage.innerHTML +=
birthdayText.charAt(i);

i++;

if(i >= birthdayText.length){

clearInterval(typing);

}

},35);

}

/* ===================================== */
/* COUNTDOWN */
/* ===================================== */

function startCountdown(){

let time = 30;

countdown.innerText = time;

musicBtn.disabled = true;

const timer = setInterval(()=>{

time--;

countdown.innerText = time;

if(time <= 0){

clearInterval(timer);

musicBtn.disabled = false;

musicBtn.innerHTML =
"🎵 Play Your Favorite Music";

}

},1000);

}

/* ===================================== */
/* BALLOON */
/* ===================================== */

function createBalloon(){

const container =
document.getElementById(
"balloonsContainer"
);

const balloon =
document.createElement("div");

balloon.classList.add(
"balloon"
);

balloon.style.left =
Math.random()*100 + "%";

balloon.style.background =
`hsl(${Math.random()*360},
80%,65%)`;

balloon.style.animationDuration =
(8 + Math.random()*8) + "s";

container.appendChild(
balloon
);

setTimeout(()=>{

balloon.remove();

},16000);

}

function startBalloons(){

setInterval(()=>{

createBalloon();

},700);

}

/* ===================================== */
/* CONFETTI */
/* ===================================== */

function createConfetti(){

const container =
document.getElementById(
"confettiContainer"
);

const confetti =
document.createElement("div");

confetti.classList.add(
"confetti"
);

confetti.style.left =
Math.random()*100 + "%";

confetti.style.background =
`hsl(${Math.random()*360},
100%,60%)`;

confetti.style.animationDuration =
(4 + Math.random()*4) + "s";

container.appendChild(
confetti
);

setTimeout(()=>{

confetti.remove();

},8000);

}

function startConfetti(){

setInterval(()=>{

createConfetti();

},120);

}

/* ===================================== */
/* FIREWORKS */
/* ===================================== */

const canvas =
document.getElementById(
"fireworks"
);

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let particles = [];

class Particle{

constructor(
x,
y,
color
){

this.x = x;
this.y = y;

this.color = color;

this.radius =
Math.random()*3 + 1;

this.speedX =
(Math.random()-0.5)*10;

this.speedY =
(Math.random()-0.5)*10;

this.life = 100;

}

update(){

this.x += this.speedX;
this.y += this.speedY;

this.life--;

}

draw(){

ctx.beginPath();

ctx.arc(
this.x,
this.y,
this.radius,
0,
Math.PI*2
);

ctx.fillStyle =
this.color;

ctx.fill();

}

}

function createExplosion(){

const x =
Math.random()*canvas.width;

const y =
Math.random()*
(canvas.height/2);

const color =
`hsl(${Math.random()*360},
100%,60%)`;

for(let i=0;i<120;i++){

particles.push(

new Particle(
x,
y,
color
)

);

}

}

function animateFireworks(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

for(
let i=0;
i<particles.length;
i++
){

particles[i].update();

particles[i].draw();

if(
particles[i].life <= 0
){

particles.splice(i,1);

i--;

}

}

requestAnimationFrame(
animateFireworks
);

}

function startFireworks(){

setInterval(()=>{

createExplosion();

},1200);

animateFireworks();

}

/* ===================================== */
/* PAGE 3 STARTER */
/* ===================================== */

function launchBirthdayEffects(){

startTyping();

startCountdown();

startBalloons();

startConfetti();

startFireworks();

}

/* ===================================== */
/* MUSIC BUTTON */
/* ===================================== */

musicBtn.addEventListener(
"click",
()=>{

page3.classList.remove(
"active"
);

page4.classList.add(
"active"
);

birthdayVideo.play();

});

/* ===================================== */
/* VIDEO REPLAY */
/* ===================================== */

replayBtn.addEventListener(
"click",
()=>{

birthdayVideo.currentTime = 0;

birthdayVideo.play();

});

/* ===================================== */
/* THANK YOU */
/* ===================================== */

thankBtn.addEventListener(
"click",
()=>{

alert(
"❤️ Terima kasih sudah menonton ❤️"
);

});

/* ===================================== */
/* RESIZE */
/* ===================================== */

window.addEventListener(
"resize",
()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

});

/* ===================================== */
/* INTEGRATION */
/* ===================================== */

/*
Tambahkan SATU BARIS ini
di dalam function
startBirthdayIntro()

tepat setelah:

birthdayContent.style.opacity = "1";

yaitu:

launchBirthdayEffects();

sehingga menjadi:

birthdayContent.style.opacity = "1";

launchBirthdayEffects();

*/