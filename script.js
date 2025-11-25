document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Ваше повідомлення надіслано! (симуляція)");

    this.reset();
});
