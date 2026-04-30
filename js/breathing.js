let flower = document.getElementById("flower");
let textGuide = document.getElementById("textGuide");

let running = false;
let speech = null;

function speak(text){
    speech = new SpeechSynthesisUtterance(text);
    speech.lang = "ar";
    speech.rate = 0.6;
    speech.pitch = 1;
    speech.volume = 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}

function breathingCycle(){
    if(!running) return;

    // شهيق → الوردة تصغر
    flower.classList.remove("exhale");
    flower.classList.add("inhale");
    textGuide.innerHTML = "خذ نفس ببطء";
    speak("خذ نفس ببطء");

    setTimeout(()=>{
        if(!running) return;

        // زفير → الوردة تكبر
        flower.classList.remove("inhale");
        flower.classList.add("exhale");
        textGuide.innerHTML = "أخرج النفس ببطء";
        speak("أخرج النفس ببطء");

    }, 5000);

    setTimeout(()=>{
        breathingCycle(); // كرر الدورة
    }, 10000);
}

// بدء اللعبة عند الضغط على الوردة
flower.addEventListener("click", function(){
    if(!running){
        running = true;
        breathingCycle();
    }
});

// إيقاف الصوت واللعبة عند مغادرة الصفحة
document.addEventListener("visibilitychange", function() {
    if(document.hidden){
        running = false;
        speechSynthesis.cancel();
        flower.classList.remove("inhale","exhale");
        textGuide.innerHTML = "اضغط على 🌸 للبدء";
    }
});