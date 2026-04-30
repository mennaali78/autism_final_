const startBtn = document.getElementById('startBtn');

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA'; // العربية السعودية
    utterance.rate = 0.9; // سرعة الكلام أقل شوية لتكون واضحة للأطفال
    speechSynthesis.speak(utterance);
}

startBtn.addEventListener('click', () => {
    // تشغيل صوت ترحيبي
    speak("مرحبًا بك! استعد للعبنا الممتع");

    // بعد صوت الترحيب، نبدأ اللعبة (مثال هنا Alert)
    setTimeout(() => {
        alert("اللعبة تبدأ الآن! استمتع باللعب 😊");
    }, 1500);
});