let score = 0;

const fruits = document.querySelectorAll(".fruit");
const boxes = document.querySelectorAll(".box");

fruits.forEach(fruit => {

fruit.addEventListener("dragstart", e => {

e.dataTransfer.setData("fruit", fruit.id);

});

});

boxes.forEach(box => {

box.addEventListener("dragover", e => {

e.preventDefault();
box.classList.add("active");

});

box.addEventListener("dragleave", () => {

box.classList.remove("active");

});

box.addEventListener("drop", e => {

box.classList.remove("active");

let fruit = e.dataTransfer.getData("fruit");

if(fruit === box.dataset.fruit){

document.getElementById("message").innerHTML="⭐ توصيل رائع!";

document.getElementById(fruit).style.display="none";

score++;

document.getElementById("score").innerHTML=score;

}else{

document.getElementById("message").innerHTML="🙂 حاول مره اخري";

}

});

});