let animals = [
{emoji:"🐶",name:"كلب"},
{emoji:"🐱",name:"قطة"},
{emoji:"🐸",name:"ضفدع"},
{emoji:"🐼",name:"باندا"}
]

let cards = [...animals,...animals]

cards.sort(()=>0.5-Math.random())

let board = document.getElementById("gameBoard")

let firstCard=null
let secondCard=null
let matches=0

function speak(text){
let speech = new SpeechSynthesisUtterance(text)
speech.lang="ar"
speech.rate=0.8
speech.pitch=1.2
speechSynthesis.speak(speech)
}

function playSound(type){

let sound = new Audio()

if(type==="correct")
sound.src="https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"

if(type==="wrong")
sound.src="https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg"

if(type==="win")
sound.src="https://actions.google.com/sounds/v1/cartoon/concussive_hit_guitar_boing.ogg"

sound.play()
}

cards.forEach(function(item){

let card = document.createElement("div")
card.classList.add("card")

card.dataset.emoji=item.emoji
card.dataset.name=item.name

card.onclick=function(){

if(card.classList.contains("flipped")) return
if(secondCard) return

card.innerHTML=item.emoji
card.classList.add("flipped")

speak(item.name)

if(!firstCard){
firstCard=card
}else{

secondCard=card

if(firstCard.dataset.emoji===secondCard.dataset.emoji){

playSound("correct")

firstCard.classList.add("correct")
secondCard.classList.add("correct")

matches++

firstCard=null
secondCard=null

if(matches===animals.length){
playSound("win")
document.getElementById("winMessage").classList.remove("hidden")
speak("أحسنت لقد فزت")
}

}else{

playSound("wrong")

setTimeout(function(){

firstCard.innerHTML=""
secondCard.innerHTML=""

firstCard.classList.remove("flipped")
secondCard.classList.remove("flipped")

firstCard=null
secondCard=null

},1000)

}

}

}

board.appendChild(card)

})