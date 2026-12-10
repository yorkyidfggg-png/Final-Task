document.getElementById("welcomeBtn").addEventListener("click", function() {
    document.getElementById("welcomeMsg").textContent = "أهلاً وسهلاً بك في صفحتي البحثية! نتمنى لك قراءة ممتعة ومفيدة 🌹";
});

document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        this.textContent = "☀️ العودة للوضع الفاتح";
    } else {
        this.textContent = "🌙 تغيير لون الخلفية";
    }
});

document.getElementById("toggleBtn").addEventListener("click", function() {
    let box = document.getElementById("summaryBox");
    if (box.style.display === "none") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
});
