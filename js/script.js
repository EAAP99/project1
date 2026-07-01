// Modal del boton Guardar
function mostrarModal() {
    document.getElementById('modal-confirmacion').style.display = 'flex';
}
function cerrarModal(e) {
    document.getElementById('modal-confirmacion').style.display = 'none';
}

// Modal del boton Otro boton
function mostrarModalExtra() {
    document.getElementById('modal-extra').style.display = 'flex';
}
function cerrarModalExtra(e) {
    document.getElementById('modal-extra').style.display = 'none';
}

// Carrusel de la Fase 4
let slideActual = 0;

function moverCarrusel(direccion) {
    const slides = document.getElementById('carrusel-slides');
    const totalSlides = slides.children.length;

    slideActual = slideActual + direccion;

    if (slideActual < 0) {
        slideActual = totalSlides - 1;
    }
    if (slideActual >= totalSlides) {
        slideActual = 0;
    }

    slides.style.transform = 'translateX(' + (-slideActual * 100) + '%)';
}
