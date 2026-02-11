// script.js

document.getElementById("reveal-btn").addEventListener("click", function() {
    const secretMessage = document.getElementById("secret-message");
    secretMessage.style.display = "block"; // Reveal the secret message
    this.style.display = "none"; // Hide the button after it’s clicked
});
