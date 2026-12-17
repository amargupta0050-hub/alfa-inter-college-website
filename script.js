document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("admissionForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const student = document.getElementById("studentName").value.trim();
  const className = document.getElementById("classChoice").value;
  document.getElementById("formMessage").textContent =
    `Thank you, ${student}. Your demo enquiry for ${className} has been checked in this browser. No data was sent or stored.`;
  this.reset();
});

document.querySelectorAll(".navbar-nav .nav-link, .navbar-brand, .main-nav .btn").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
