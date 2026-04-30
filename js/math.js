const questionText = document.getElementById('questionText');
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
const scoreDisplay = document.getElementById('score');

let score = 0;
let correctAnswer = 0;

// دالة للحديث بالعربية
function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
}

// دالة لتوليد سؤال
function generateQuestion() {

    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const operator = Math.random() < 0.5 ? '+' : '-';

    correctAnswer = operator === '+' ? a + b : a - b;

    questionText.textContent = `ما هو ${a} ${operator} ${b} ؟`;

    let opText = operator === '+' ? 'زائد' : 'ناقص';
    speak(`ما هو ${a} ${opText} ${b}`);

    const answers = [correctAnswer];

    while (answers.length < 3) {
        let option = correctAnswer + Math.floor(Math.random() * 5) - 2;

        if (!answers.includes(option)) {
            answers.push(option);
        }
    }

    answers.sort(() => Math.random() - 0.5);

    btn1.textContent = answers[0];
    btn2.textContent = answers[1];
    btn3.textContent = answers[2];

    [btn1, btn2, btn3].forEach(btn => {
        btn.classList.remove('correct', 'wrong');
    });
}

// التحقق من الإجابة
function checkAnswer(selectedBtn) {

    const selected = parseInt(selectedBtn.textContent);

    if (selected === correctAnswer) {

        score++;
        selectedBtn.classList.add('correct');
        speak("أحسنت إجابة صحيحة");

    } else {

        selectedBtn.classList.add('wrong');
        speak(`حاول مرة أخرى الإجابة الصحيحة هي ${correctAnswer}`);
    }

    scoreDisplay.textContent = score;

    setTimeout(generateQuestion, 1000);
}

// إضافة الأحداث للأزرار
[btn1, btn2, btn3].forEach(btn => {
    btn.addEventListener('click', () => checkAnswer(btn));
});

// تشغيل اللعبة مباشرة عند فتح الصفحة
window.onload = generateQuestion;