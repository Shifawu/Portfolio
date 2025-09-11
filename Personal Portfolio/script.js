function toggleMenu() {
    const menu = document.querySelector(".menu-links")
    const icon = document.querySelector(".harmburgar-icon")
    menu.classList.toggle("open")
    icon.classList.toggle("open")
}

const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("status");

    form.addEventListener("submit", function(event) {
      event.preventDefault();

      let name = document.getElementById("name").value;
      let email = document.getElementById("email").value;
      let message = document.getElementById("message").value;

      if (name && email && message) {
        statusEl.style.color = "green";
        statusEl.innerText = "✅ Message captured successfully (but not sent — need backend).";
        form.reset();
      } else {
        statusEl.style.color = "red";
        statusEl.innerText = "❌ Please fill all fields.";
      }
    });