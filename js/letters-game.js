function checkAnswer(answer){

let result=document.getElementById("result");

if(answer=="correct"){
result.innerHTML="أحسنت 👏";
result.style.color="green";
}
else{
result.innerHTML="حاول مرة أخرى";
result.style.color="red";
}

}