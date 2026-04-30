const letters = ["أ", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "هـ", "و", "ي"];

// خريطة لربط كل حرف بملفه الصوتي بناءً على لقطة الشاشة الخاصة بك
const audioMap = {
    'أ': '001-alif',   'ب': 'ba',        'ت': '003-taa',   'ث': '004-tha',
    'ج': '005-jeem',   'ح': '006-haa',   'خ': '007-khaa',  'د': '008-dal',
    'ذ': '009-dhal',   'ر': '010-raa',   'ز': '011-jaa',   'س': '012-seen',
    'ش': '013-sheen',  'ص': '014-saad',  'ض': '015-dhaad', 'ط': '016-toa',
    'ظ': '017-dhaa',   'ع': '018-ain',   'غ': '019-ghain', 'ف': '020-faa',
    'ق': '021-qaaf',   'ك': '022-kaaf',  'ل': '023-laam',  'م': '024-meem',
    'ن': '025-noon',   'هـ': '027-ha',   'و': '026-waw',   'ي': '029-yaa'
};

const container = document.getElementById("letters");

letters.forEach(letter => {
    const card = document.createElement("div");
    card.className = "card";
    card.onclick = () => showTrace(letter);
    card.innerHTML = `
        <span class="letter-text">${letter}</span>
        <div class="sound-btn" onclick="speak(event,'${letter}')">🔊</div>
    `;
    container.appendChild(card);
});

// وظيفة تشغيل الصوت من ملفات MP3
function speak(e, letter) {
    if (e) e.stopPropagation();
    const fileName = audioMap[letter];
    if (fileName) {
        const audio = new Audio(`../Audios/${fileName}.mp3`);
        audio.play().catch(err => console.error("تعذر تشغيل الصوت:", err));
    }
}

function showTrace(letter) {
    const overlay = document.getElementById("traceContainer");
    const area = document.getElementById("traceArea");
    overlay.style.display = "flex";

    area.innerHTML = `
        <div class="traceBox">
            <button class="close-btn" onclick="closeTrace()">✕</button>
            <div class="traceLetter">${letter}</div>
            <canvas id="draw" width="350" height="350"></canvas>
            <div class="controls">
                <button class="clearBtn" onclick="clearCanvas()">مسح اللوحة 🧹</button>
            </div>
        </div>
    `;
    startDrawing();
    // نطق الحرف عند فتح لوحة الرسم
    setTimeout(() => speak(null, letter), 300);
}

function closeTrace() {
    document.getElementById("traceContainer").style.display = "none";
}

function clearCanvas() {
    const canvas = document.getElementById("draw");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function startDrawing() {
    const canvas = document.getElementById("draw");
    const ctx = canvas.getContext("2d");
    let drawing = false;

    ctx.lineWidth = 15;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#ff7675";

    // تحسين الحصول على الإحداثيات لضمان الرسم في كل مكان
    const getCoords = (e) => {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        // حساب الإحداثيات بالنسبة لمكان الكانفاس الفعلي في الصفحة
        return { 
            x: (clientX - rect.left) * (canvas.width / rect.width), 
            y: (clientY - rect.top) * (canvas.height / rect.height) 
        };
    };

    const start = (e) => {
        drawing = true;
        const coords = getCoords(e);
        ctx.beginPath();
        ctx.moveTo(coords.x, coords.y);
        e.preventDefault(); 
    };

    const stop = () => {
        drawing = false;
        ctx.closePath();
    };

    const move = (e) => {
        if (!drawing) return;
        e.preventDefault();
        const coords = getCoords(e);
        ctx.lineTo(coords.x, coords.y);
        ctx.stroke();
    };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", stop);

    canvas.addEventListener("touchstart", start, {passive: false});
    canvas.addEventListener("touchmove", move, {passive: false});
    canvas.addEventListener("touchend", stop);
}