document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("modal");
    const close = document.querySelector(".close");


    close.onclick = function () {
        modal.style.display = "none";
    };
});

const myCanvas = document.getElementById("animCanvas");
const ctx = myCanvas.getContext("2d");

let fishX = 0;
let fishY = 100;

let speed = 2;
let direction = 1;

let pixelSize = 15;

let character = [
    [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 2, 1, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0], //spine
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0],
    [0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1],
    [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];

let colors = {
    0: "#5866b800",
    1: "#5866b8",
    2: "#000000"
};


function drawFish() {

    for (let y = 0; y < character.length; y++) {
        for (let x = 0; x < character[y].length; x++) {

            let color = colors[character[y][x]];

            if (color !== null) {
                ctx.fillStyle = color;
                ctx.fillRect(
                    x * pixelSize,
                    y * pixelSize,
                    pixelSize,
                    pixelSize
                   
                    
                );
            } 
        }
    }
    ctx.restore();
}

function animateFish() {
    ctx.clearRect(0, 0, myCanvas.width, myCanvas.height);

    fishX += speed * direction;

    //16 × 15 = 240
    if (fishX + 240 >= myCanvas.width) {
        direction = -1;
    }
    if (fishX <= 0) {
        direction = 1;
    }
    drawFish();

    requestAnimationFrame(animateFish);
}