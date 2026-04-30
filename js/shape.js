
const shapesDiv = document.getElementById("shapes");
const targetsDiv = document.getElementById("targets");
const starsDiv = document.getElementById("stars");

let dragged = null;
let correct = 0;
let level = 1;

// تعريف المستويات
const levels = [
  ["circle","square","triangle"],
  ["circle","square","triangle","circle"]
];

// دالة النطق مع callback عند الانتهاء
function speak(text, callback){
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "ar-SA";
  speech.rate = 0.9;

  speech.onend = function(){
    if(callback) callback();
  };

  speechSynthesis.speak(speech);
}

// إنشاء المستوى
function createLevel(){
  shapesDiv.innerHTML = "";
  targetsDiv.innerHTML = "";
  starsDiv.innerHTML = "";
  correct = 0;

  let shapes = levels[level-1];

  shapes.forEach(shape=>{
    // إنشاء الشكل
    let shapeDiv = document.createElement("div");
    shapeDiv.className = "shape " + shape;
    shapeDiv.draggable = true;
    shapeDiv.dataset.shape = shape;

    shapeDiv.addEventListener("dragstart", ()=>{
      dragged = shapeDiv;
    });

    shapesDiv.appendChild(shapeDiv);

    // إنشاء المكان
    let target = document.createElement("div");
    target.className = "target";
    target.dataset.shape = shape;

    // إظهار الشكل داخل المكان
    if(shape==="circle") target.innerHTML = "○";
    if(shape==="square") target.innerHTML = "□";
    if(shape==="triangle") target.innerHTML = "△";

    // السماح بالإفلات
    target.addEventListener("dragover",(e)=>{
      e.preventDefault();
    });

    target.addEventListener("drop", ()=>{
      if(dragged.dataset.shape === target.dataset.shape){

        target.innerHTML = "";
        target.appendChild(dragged);
        target.classList.add("correct");

        correct++;

        // نطق اسم الشكل عند وضعه
        if(shape==="circle") speak("دائرة");
        if(shape==="square") speak("مربع");
        if(shape==="triangle") speak("مثلث");

        // عند الانتهاء من المستوى
        if(correct === shapes.length){

          starsDiv.innerHTML = "⭐⭐⭐";

          speak("أحسنت", function(){
            level++;
            if(level <= levels.length){
              createLevel();
            }
          });

        }
      }
    });

    targetsDiv.appendChild(target);
  });
}

// بدء اللعبة
createLevel();

