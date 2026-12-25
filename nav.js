document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    const btn = document.createElement("button");
    btn.className = "hamburger";
    btn.setAttribute("aria-label", "Toggle menu");
    btn.innerHTML = '<i class="fas fa-bars"></i>';
    navbar.appendChild(btn);

    btn.addEventListener("click", () => {
        navbar.classList.toggle("nav-open");
    });

    document.querySelectorAll(".dropdown-toggle").forEach(toggle => {
        toggle.addEventListener("click", () => {
            toggle.parentElement.classList.toggle("open");
        });
    });
});