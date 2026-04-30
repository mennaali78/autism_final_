// فتح الألعاب
function openGame(page){
    window.location.href = page;
}

const kidsMode = document.getElementById("kidsMode");

// اجعل الزر مفعل (أخضر) عند دخول الصفحة
window.onload = () => {
    kidsMode.checked = true; // يظهر أخضر
}

// عند الضغط على الزر، يتحول للرمادي ويذهب لصفحة profile
kidsMode.addEventListener("change", () => {
    if (!kidsMode.checked) {
        window.location.href = "profile.html";
    }
});