let colors = [
{name:"أحمر",value:"#f6b5b5"},
{name:"أزرق",value:"#b5d4f6"},
{name:"أخضر",value:"#b8e6c1"},
{name:"أصفر",value:"#f6f0b5"},
{name:"برتقالي",value:"#f6d1b5"},
{name:"بنفسجي",value:"#d6c6f6"}
]

let targetColorBox = document.getElementById("targetColor")
let container = document.getElementById("colorsContainer")
let message = document.getElementById("message")

let targetColor

function speak(text){

let speech = new SpeechSynthesisUtterance(text)
speech.lang="ar"
speech.rate=0.8
speech.pitch=1.1

speechSynthesis.cancel()
speechSynthesis.speak(speech)

}

function startGame(){

container.innerHTML=""
message.innerHTML=""

targetColor = colors[Math.floor(Math.random()*colors.length)]

targetColorBox.style.background = targetColor.value

// 🔊 يقول اللون أول ما اللعبة تبدأ
setTimeout(()=>{
speak("اختر اللون " + targetColor.name)
},500)

colors.forEach(function(color){

let div = document.createElement("div")

div.classList.add("color")
div.style.background = color.value

div.onclick = function(){

if(color.name === targetColor.name){

// 🎉 مؤثر بصري
div.classList.add("success")

message.innerHTML="⭐ أحسنت ⭐"

speak("ممتاز")

setTimeout(()=>{
startGame()
},1500)

}else{

message.innerHTML="حاول مرة أخرى"

speak("حاول مرة أخرى")

}

}

container.appendChild(div)

})

}

startGame()