/* ==========================================
   1. CONTROL DE VISTAS (DASHBOARD / PORTAFOLIO)
   ========================================== */
function showSection(section) {
    const portfolio = document.getElementById("portfolio-view");
    const dashboard = document.getElementById("dashboard-view");
    const navbar = document.querySelector(".navbar");

    if (section === "dashboard") {
        if(portfolio) portfolio.style.display = "none";
        if(dashboard) dashboard.style.display = "block";
        if(navbar) navbar.style.display = "none";
    } else {
        if(portfolio) portfolio.style.display = "block";
        if(dashboard) dashboard.style.display = "none";
        if(navbar) navbar.style.display = "flex";
    }
}

/* ==========================================
   2. MENÚ MÓVIL (HAMBURGUESA)
   ========================================== */
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Cerrar el menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if(navLinks) navLinks.classList.remove('active');
    });
});

/* ==========================================
   3. ANUNCIO DE BIENVENIDA (MODAL)
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('welcome-modal');
    const btnCerrar = document.getElementById('close-modal');

    // Bloquear scroll al iniciar
    if (modal) {
        document.body.style.overflow = 'hidden';
    }

    // Lógica para cerrar el modal
    if (modal && btnCerrar) {
        btnCerrar.onclick = function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Devolver scroll
        };
    }
});