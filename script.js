let mLeft = 3;
let cLeft = 3;

let mRight = 0;
let cRight = 0;

let boatSide = "left";

updateDisplay();

function updateDisplay(){

document.getElementById("missionariesLeft").innerHTML =
"👨 ".repeat(mLeft);

document.getElementById("cannibalsLeft").innerHTML =
"👹 ".repeat(cLeft);

document.getElementById("missionariesRight").innerHTML =
"👨 ".repeat(mRight);

document.getElementById("cannibalsRight").innerHTML =
"👹 ".repeat(cRight);

}

function move(type){

let boat = document.getElementById("boat");

if(boatSide === "left"){

if(type === "1M" && mLeft >= 1){
mLeft--;
mRight++;
}

if(type === "2M" && mLeft >= 2){
mLeft -= 2;
mRight += 2;
}

if(type === "1C" && cLeft >= 1){
cLeft--;
cRight++;
}

if(type === "2C" && cLeft >= 2){
cLeft -= 2;
cRight += 2;
}

if(type === "1M1C" && mLeft >= 1 && cLeft >= 1){
mLeft--;
cLeft--;
mRight++;
cRight++;
}

boatSide = "right";
boat.style.left = "600px";

}else{

if(type === "1M" && mRight >= 1){
mRight--;
mLeft++;
}

if(type === "2M" && mRight >= 2){
mRight -= 2;
mLeft += 2;
}

if(type === "1C" && cRight >= 1){
cRight--;
cLeft++;
}

if(type === "2C" && cRight >= 2){
cRight -= 2;
cLeft += 2;
}

if(type === "1M1C" && mRight >= 1 && cRight >= 1){
mRight--;
cRight--;
mLeft++;
cLeft++;
}

boatSide = "left";
boat.style.left = "320px";

}

updateDisplay();

checkRule();
checkWin();

}

function checkRule(){

if((mLeft > 0 && cLeft > mLeft) || (mRight > 0 && cRight > mRight)){
alert("Cannibals outnumber missionaries! Missionaries are eaten. Game Over.");
location.reload();
}

}

function checkWin(){

if(mRight === 3 && cRight === 3){
alert("🎉 Congratulations! Everyone crossed the river safely.");
}

}