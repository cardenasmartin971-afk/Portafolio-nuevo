function showSection(section) {
  const portfolio = document.getElementById("portfolio-view");
  const dashboard = document.getElementById("dashboard-view");
  const navbar = document.querySelector(".navbar");

  if (section === "dashboard") {
    portfolio.style.display = "none";
    dashboard.style.display = "block";
    navbar.style.display = "none"; // Ocultamos la nav del portafolio para ver el dashboard completo
  } else {
    portfolio.style.display = "block";
    dashboard.style.display = "none";
    navbar.style.display = "flex";
  }
}

// Smooth scroll para los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Lógica para cerrar el anuncio de bienvenida
const modal = document.getElementById('welcome-modal');
const btnCerrar = document.getElementById('close-modal');

if (modal && btnCerrar) {
    btnCerrar.addEventListener('click', () => {
        modal.style.display = 'none';
        // Esto permite que el usuario pueda usar el scroll de la página otra vez
        document.body.style.overflow = 'auto'; 
    });
}

// Espera a que cargue el documento
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('welcome-modal');
    const btnCerrar = document.getElementById('close-modal');

    if (modal && btnCerrar) {
        btnCerrar.addEventListener('click', () => {
            modal.style.display = 'none';
            // Opcional: devuelve el scroll al cerrar
            document.body.style.overflow = 'auto';
        });
    }
});