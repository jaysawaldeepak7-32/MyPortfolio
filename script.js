// 1. Dark and Light Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

});


// 2. Read More Button
const moreBtn = document.getElementById("moreBtn");
const moreText = document.getElementById("moreText");

moreBtn.addEventListener("click", function() {

    moreText.classList.toggle("hidden");

    if (moreText.classList.contains("hidden")) {
        moreBtn.textContent = "Read More";
    } else {
        moreBtn.textContent = "Read Less";
    }

});


// 3. Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    document.getElementById("formMessage").textContent =
        "Thank you " + name + "! Your message submitted successfully.";

    contactForm.reset();

});