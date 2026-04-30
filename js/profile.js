function showToast(message){
    const toast=document.getElementById("toast");
    toast.textContent=message;
    toast.classList.add("show");

    // Remove the toast after 3s
    setTimeout(()=>{
        toast.classList.remove("show");
    },3000);
}

const toggles=document.querySelectorAll(".saveToggle");
const kidsMode=document.getElementById("kidsMode");

window.onload=function(){
    // Load saved toggle states
    toggles.forEach((toggle,index)=>{
        toggle.checked=localStorage.getItem("toggle"+index)==="true";
    });

    kidsMode.checked=localStorage.getItem("kidsMode")==="true";

    if(kidsMode.checked){
        document.body.style.background="#fff7e6";
    }
};

// Save toggles
toggles.forEach((toggle,index)=>{
    toggle.addEventListener("change",()=>{
        localStorage.setItem("toggle"+index,toggle.checked);
        showToast("Setting saved");
    });
});

// Kids Mode
// Kids Mode
kidsMode.addEventListener("change", () => {
    // Save state
    localStorage.setItem("kidsMode", true); // always true on click

    // Change background immediately
    document.body.style.background = "#fff7e6";

    // Show toast
    showToast("Kids Mode Activated 👶");

    // Navigate immediately
    window.location.href = "puzzel-page.html";
});
// Chart
const ctx=document.getElementById("progressChart");

new Chart(ctx,{
    type:'bar',
    data:{
        labels:['Speech','Emotion','Audio'],
        datasets:[{
            label:'Child Progress %',
            data:[40,70,60],
            borderWidth:1
        }]
    },
    options:{
        responsive:true
    }
});

// Reports
const reports=document.querySelectorAll("#medicalList li");

const reportFiles={
    "Ophthalmological Evaluation Report":"reports/eye.pdf",
    "Audiology & Hearing Assessment Report":"reports/hearing.pdf",
    "Neurological & Brain Evaluation Report":"reports/brain.pdf",
    "Speech & Language Evaluation Report":"reports/speech.pdf"
};

reports.forEach(report=>{
    report.addEventListener("click",()=>{
        const file=reportFiles[report.textContent];
        if(file){
            window.open(file,"_blank");
        } else {
            showToast("Report not available yet");
        }
    });
});

// Logout
document.getElementById("logoutBtn").addEventListener("click",()=>{
    showToast("Logged Out Successfully!");
});