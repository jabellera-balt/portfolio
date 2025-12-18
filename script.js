// A. Toggle Dark Mode
document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark-mode");
};

// B. Edit Job Title
document.getElementById("editJobBtn").onclick = function () {
    let newTitle = prompt("Enter new job title:");
    if (newTitle !== null && newTitle.trim() !== "") {
        document.getElementById("jobTitle").textContent = newTitle;
    }
};

// C. Show/Hide Skills
document.getElementById("toggleSkillsBtn").onclick = function () {
    const skills = document.getElementById("skillsSection");
    const btn = document.getElementById("toggleSkillsBtn");

    if (skills.style.display === "none") {
        skills.style.display = "block";
        btn.textContent = "Hide Skills";
    } else {
        skills.style.display = "none";
        btn.textContent = "Show Skills";
    }
};

// D. Live Character Counter
document.getElementById("msgBox").onkeyup = function () {
    const max = 200;
    const current = this.value.length;
    document.getElementById("counter").textContent = max - current;
};

// E. Form Validation
function validateForm() {
    let name = document.getElementById("nameField").value.trim();
    let email = document.getElementById("emailField").value.trim();

    if (name === "" || email === "") {
        alert("Please fill out both Name and Email.");
        return false;
    }
    return true;
}

// F. Auto Display Date
window.onload = function () {
    document.getElementById("dateDisplay").textContent = new Date().toDateString();
};

// G. Extra Feature (Random Quote Generator)
document.getElementById("extraBtn").onclick = function () {
    const quotes = [
        "Keep pushing forward.",
        "You are capable of great things.",
        "Small steps still move you ahead.",
        "Progress is progress.",
        "Believe in your process."
    ];

    const random = Math.floor(Math.random() * quotes.length);
    document.getElementById("extraOutput").textContent = quotes[random];
};
