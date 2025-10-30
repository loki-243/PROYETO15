let numsquare = 6;
let colors = [];
let pickedColor;
let squares = document.querySelectorAll(".square");
let colorDisplay = document.querySelector("#colorDisplay");
let mensajeDisplay = document.querySelector("#message");
let resetButton = document.querySelector("#reset");
let easy = document.querySelector("#easy");
let hard = document.querySelector("#hard");

init()


function init() {
    reset()

    easy.addEventListener("click", function() {
        easy.classList.add("selected");
        hard.classList.remove("selected");
        numsquare = 3; 
        reset(); 
    });

    hard.addEventListener("click", function() {
        hard.classList.add("selected");
        easy.classList.remove("selected");
        numsquare = 6; 
        reset(); 
    });

    resetButton.addEventListener("click", reset);
}


function reset() {
    colors = generateRandomColors(numsquare); 
    pickedColor = pickColor();
    colorDisplay.textContent = pickedColor;
    mensajeDisplay.textContent = "";
    resetButton.textContent = "Nuevos colores"; 


    for (let i = 0; i < squares.length; i++) {
        if (colors[i]) {
            squares[i].style.backgroundColor = colors[i];
            squares[i].style.display = "block"; 
        } else {
            squares[i].style.display = "none";
        }

        squares[i].onclick = function() {
            let clickedColor = this.style.backgroundColor;
            if (clickedColor === pickedColor) {
                mensajeDisplay.textContent = "¡Correcto!";
                changeColors(clickedColor); 
                resetButton.textContent = "Jugar de nuevo";
            } else {
                this.style.backgroundColor = "#232323";
                mensajeDisplay.textContent = "¡Intenta de nuevo!";
            }
        };
    }
}


function changeColors(color) {
    for (let i = 0; i < squares.length; i++) {
        squares[i].style.backgroundColor = color;
    }
}


function generateRandomColors(num) {
    let arr = [];
    for (let i = 0; i < num; i++) {
        arr.push(randomColor());
    }
    return arr;
}


function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256); 
    let b = Math.floor(Math.random() * 256); 
    return "rgb(" + r + ", " + g + ", " + b + ")";
}


function pickColor() {
    let random = Math.floor(Math.random() * colors.length);
    return colors[random];
}
function setupSquares() {
    for (let i = 0; i < squares.length; i++) {
        squares[i].style.backgroundColor = "#232323";
    }
}
