let targetColor = ""
let score = 0;
let time = 30;
let timer;
let colors =['red','orange','blue','black','green','gray','hotpink','purple','white','yellow','lightgreen','maroon','khaki','brown','navy','indigo'];
const grid = document.getElementById("grid");
const targetColorDisplay = document.getElementById("target-color");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");


function shuffleArray(colors){
for(let i = colors.length-1;i>=0;i--){
     const j = Math.floor(Math.random()*(i+1));
     [colors[i],colors[j]] = [colors[j],colors[i]];
}
return colors;
}

function handleClick(clickedColor){
    if(clickedColor===targetColor){
        score++;
        scoreDisplay.textContent = score;
        createGrid();
    }
}
function createGrid(){
    console.log("Hello")
    grid.innerHTML ="";
    colors=shuffleArray(colors);
    targetColor = colors[Math.floor(Math.random()*16)];
    targetColorDisplay.textContent = targetColor;
    colors.forEach((color)=>{
        const box = document.createElement("div");
        box.className = "color-box";
        box.style.backgroundColor = color;
        box.addEventListener("click",()=>{handleClick(color);});
        grid.appendChild(box)
    })
}
function startGame(){
    
    score = 0;
    time = 30;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;
    createGrid();
    clearInterval(timer);
    timer = setInterval(()=>{
        time--;
        timeDisplay.textContent = time;
        if(time===0){
            clearInterval(timer)
            alert("Times up ! Your Final Score: "+score);
        }
    },1000)
}



// Back Ground color

const light = document.getElementById("light");
const dark = document.getElementById("dark");
const container1 = document.getElementById("container-id");
light.addEventListener('click',()=>{
    container1.style.backgroundColor = "white";
    container1.style.color = "black";
})


dark.addEventListener('click',()=>{
     container1.style.backgroundColor = "black";
     container1.style.color = "white";
})