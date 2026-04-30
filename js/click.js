const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

let score = 0;
let time = 30;
let gameInterval;
let timer;

// ألوان عشوائية
function randomColor() {
    const colors = [
        "#A8DADC", // سماوي هادي
        "#BDE0FE", // أزرق فاتح
        "#CDB4DB", // بنفسجي فاتح
        "#D8F3DC", // أخضر هادي
        "#FFF1E6"  // بيج فاتح
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// إنشاء دائرة
function createCircle() {
    const circle = document.createElement("div");
    circle.classList.add("circle");

    let x = Math.random() * (gameArea.clientWidth - 70);
    let y = Math.random() * (gameArea.clientHeight - 70);

    circle.style.left = x + "px";
    circle.style.top = y + "px";
    circle.style.background = randomColor();

    gameArea.appendChild(circle);

    // حركة بطيئة جدًا
    let moveInterval = setInterval(() => {
        x = Math.random() * (gameArea.clientWidth - 70);
        y = Math.random() * (gameArea.clientHeight - 70);

        circle.style.transition = "all 3s ease"; // أبطأ
        circle.style.left = x + "px";
        circle.style.top = y + "px";
    }, 3000); // تتحرك كل 3 ثواني

    // عند الضغط
    circle.onclick = () => {
        score++;
        scoreDisplay.textContent = score;
        clearInterval(moveInterval);
        circle.remove();
    };

    // تختفي بعد وقت أطول
    setTimeout(() => {
        clearInterval(moveInterval);
        circle.remove();
    }, 7000); // 7 ثواني
}

// بدء اللعبة
function startGame() {
    score = 0;
    time = 30;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;
    gameArea.innerHTML = "";

    // إنشاء دوائر كل ثانية
  gameInterval = setInterval(createCircle, 4000);
    // عداد الوقت
    timer = setInterval(() => {
        time--;
        timeDisplay.textContent = time;

        if (time <= 0) {
            clearInterval(gameInterval);
            clearInterval(timer);
            alert("انتهى الوقت! نتيجتك: " + score);
        }
    }, 1000);
}