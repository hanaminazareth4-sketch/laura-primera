// 1. Lógica para el Carrusel
const paneles = document.querySelectorAll('.panel');

paneles.forEach(panel => {
    panel.addEventListener('click', () => { // Cambiado de mouseenter a click
        quitarClasesActivas();
        panel.classList.add('activo');
    });
});

function quitarClasesActivas() {
    paneles.forEach(panel => {
        panel.classList.remove('activo');
    });
}

// 2. Lógica para el Scroll de la Navbar
window.addEventListener('scroll', () => {
    const logo = document.querySelector('.logo');
    const navbar = document.querySelector('.navbar-glass');

    if (window.scrollY > 50) {
        navbar.style.height = "60px";
        navbar.style.background = "rgba(220, 208, 255, 0.8)"; // Se vuelve un poco más sólida
        logo.style.height = "35px";
    } else {
        navbar.style.height = "70px";
        navbar.style.background = "rgba(220, 208, 255, 0.4)";
        logo.style.height = "45px";
    }
});

