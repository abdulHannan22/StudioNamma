const text = document.querySelector(".container");
const image = document.querySelector(".floating-image");

let mouseX = 0;
let mouseY = 0;

text.addEventListener("mouseenter", () => {
    image.style.opacity = "1";
});

text.addEventListener("mouseleave", () => {
    image.style.opacity = "0";
});

document.addEventListener("mousemove", (e) => {

    mouseX = e.clientX;
    mouseY = e.clientY;
    
    mouseX = mouseX - 150;
    mouseY = mouseY - 200;
    image.style.left = mouseX + "px"
    image.style.top = mouseY + "px";

    image.style.transform =`

    peraspective(1000px)
    translateY((rotate*10)px)
    rotateY(45deg)
    rotateX(45deg) `;
    requestAnimationFrame(animate);
});

function toggleMode() {
    // Implementation for toggling dark mode

    const togglebtn = document.getElementById("dark-mode-button");
    const nav = document.querySelector("nav");
    const link = document.querySelectorAll("a");
    if(document.body.classList.contains("dark-mode")) {
        document.body.classList.replace("dark-mode", "white-mode")
        togglebtn.style.color = "black";
        nav.style.color = "black";
        link.forEach((a) => {
            a.style.color = "black";
        });
        togglebtn.innerText = "Dark Mode";
    } 
    else {
        document.body.classList.replace("white-mode", "dark-mode");
        togglebtn.style.color = "white";
        nav.style.color = "white";
        link.forEach((a) => {
            a.style.color = "white";
        });
        togglebtn.innerText = "Light Mode";
    }
}

const circle = document.querySelector(".circle");
const details = document.querySelector(".details");
mouseX = 0;
mouseY = 0;
details.addEventListener( "mouseenter",() =>{
    circle.style.opacity = "1";
});
details.addEventListener("mouseleave", () => {
    circle.style.opacity = "0";
});
details.addEventListener( "mousemove",() =>{
    mouseX = event.clientX;
    mouseY = event.clientY;
    circle.style.left = mouseX + "px"
    circle.style.top = mouseY + "px";
})

const playground = document.querySelector(".playground h1");
const cursor = document.querySelector(".cursor");

playground.addEventListener("mousemove", (e) => {
    cursor.style.opacity = "1";
    cursor.innerHTML = "PLAYGROUND";
    cursor.style.color = "white";
    const x = e.clientX;
    const y = e.clientY;
    cursor.style.left = x + "px";
    cursor.style.top = y + "px";
});

playground.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
    cursor.innerHTML = "";
});

const play = document.querySelector(".playground");
const cursor1 = document.querySelector(".cursor1");
play.addEventListener("mousemove", () => {
    cursor1.style.opacity = "1";
    const x = event.clientX;
    const y = event.clientY;
    cursor1.style.left = x + "px";
    cursor1.style.top = y + "px";
});