
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}


const currentPage = window.location.pathname.split("/").pop();
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.color = "#f0a500";
  }
});



const text = "Shrey Shah";
let index = 0;

function typeEffect() {
  const typingElement = document.getElementById("typing");

  if (typingElement && index < text.length) {
    typingElement.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

typeEffect();


const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const messageBox = document.getElementById("formMessage");

    messageBox.textContent = "Thank you " + name + "! Your message has been received.";
    form.reset();
  });
}
