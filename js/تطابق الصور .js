const draggables = document.querySelectorAll('.drag-item');
const dropBoxes = document.querySelectorAll('.drop-box');
const scoreElement = document.getElementById('score');
const messageElement = document.getElementById('message');

let score = 0;

draggables.forEach(dragItem => {
    dragItem.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text', e.target.id);
    });
});

dropBoxes.forEach(box => {
    box.addEventListener('dragover', (e) => {
        e.preventDefault();
        box.classList.add('drag-over');
    });

    box.addEventListener('dragleave', () => {
        box.classList.remove('drag-over');
    });

    box.addEventListener('drop', (e) => {
        e.preventDefault();
        box.classList.remove('drag-over');
        
        const draggedId = e.dataTransfer.getData('text');
        const targetMatch = box.getAttribute('data-match');

        if (draggedId === targetMatch) {
            // حالة الإجابة الصحيحة
            handleCorrectMatch(draggedId, box);
        } else {
            // حالة الإجابة الخاطئة
            handleWrongMatch(box);
        }
    });
});

function handleCorrectMatch(itemId, box) {
    const item = document.getElementById(itemId);
    item.style.visibility = 'hidden'; // إخفاء الصورة بعد التوصيل
    box.classList.add('correct');
    box.innerHTML += ' ✅';
    
    score += 10;
    scoreElement.innerText = score;
    messageElement.innerText = "أحسنت! إجابة صحيحة 🌟";
    messageElement.style.color = "#28a745";

    checkWin();
}

function handleWrongMatch(box) {
    box.classList.add('wrong');
    setTimeout(() => box.classList.remove('wrong'), 500);
    messageElement.innerText = "حاول مرة أخرى! ❌";
    messageElement.style.color = "#dc3545";
}

function checkWin() {
    const correctMatches = document.querySelectorAll('.drop-box.correct').length;
    if (correctMatches === draggables.length) {
        messageElement.innerText = "مبروك! لقد فزت بجميع النقاط 🎉";
        messageElement.classList.add('fw-bold', 'fs-2');
    }
}