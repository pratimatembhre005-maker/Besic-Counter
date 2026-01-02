
const toggleBtn = document.getElementById("toggle-light");

// Click event add kar rahe hain
toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});