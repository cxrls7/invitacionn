/**
 * LÓGICA DE NAVEGACIÓN Y EVENTOS
 */

// Configuración de la fecha: Sábado 25 de Abril de 2026 a las 4:00 PM
const fechaEvento = new Date("April 25, 2026 16:00:00").getTime();

// Función principal para cambiar entre "pestañas" o pantallas
function cambiarPantalla(idPantalla) {
    // 1. Buscamos todas las secciones con la clase full-screen
    const pantallas = document.querySelectorAll('.full-screen');
    
    // 2. Las ocultamos todas
    pantallas.forEach(pantalla => {
        pantalla.classList.add('oculto');
    });
    
    // 3. Mostramos solo la que necesitamos
    const pantallaSeleccionada = document.getElementById(idPantalla);
    if (pantallaSeleccionada) {
        pantallaSeleccionada.classList.remove('oculto');
    }
}

// Función del Contador para la pantalla de "SÍ"
function iniciarContador() {
    const x = setInterval(function() {
        const ahora = new Date().getTime();
        const distancia = fechaEvento - ahora;

        // Cálculos de tiempo
        const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distancia % (1000 * 60)) / 1000);

        // Renderizar en el div del contador
        const contadorDiv = document.getElementById("contador");
        if (contadorDiv) {
            contadorDiv.innerHTML = `<span>${d}d</span> <span>${h}h</span> <span>${m}m</span> <span>${s}s</span>`;
        }

        // Si la fecha ya pasó
        if (distancia < 0) {
            clearInterval(x);
            if (contadorDiv) contadorDiv.innerHTML = "¡ES EL DIAA! 🥳";
        }
    }, 1000);
}

// Función para el botón del Calendario
function abrirCalendario() {
    const titulo = encodeURIComponent("Cita con Carlitos (Wet Sunday)");
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${titulo}&dates=20260425T160000/20260425T190000`;
    window.open(url, "_blank");
}

// Función para el botón del Reloj
function abrirReloj() {
    // Nota: Los navegadores bloquean el acceso directo a la app de Alarma,
    // mostramos un recordatorio visual bonito.
    alert("⏰ ¡Recordatorio anotado!\nSábado 25 de Abril a las 4:00 PM.");
}

/**
 * LÓGICA PARA LA LLUVIA (Pantalla de No)
 */
function crearLluvia() {
    const contenedor = document.querySelector('.lluvia-container');
    if (!contenedor) return;

    for (let i = 0; i < 50; i++) {
        const gota = document.createElement('div');
        gota.className = 'gota';
        gota.style.left = Math.random() * 100 + 'vw';
        gota.style.animationDuration = Math.random() * 1 + 0.5 + 's';
        gota.style.opacity = Math.random();
        contenedor.appendChild(gota);
    }
}

// Variable para controlar la creación de gotas
let intervaloLluvia;

function cambiarPantalla(idPantalla) {
    const pantallas = document.querySelectorAll('.full-screen');
    pantallas.forEach(p => p.classList.add('oculto'));
    
    const pantallaActual = document.getElementById(idPantalla);
    pantallaActual.classList.remove('oculto');

    // SI ENTRA A UNA PANTALLA TRISTE, ACTIVA LA LLUVIA
    if (idPantalla === 'pantalla-segura' || idPantalla === 'pantalla-final-triste') {
        detenerLluvia(); // Limpiamos por si acaso
        activarLluvia();
    } else {
        detenerLluvia(); // Si vuelve al inicio o al SI, quitamos la lluvia
    }
}

function activarLluvia() {
    // Buscamos todos los contenedores de lluvia activos en el HTML
    const contenedores = document.querySelectorAll('.lluvia-container');
    
    intervaloLluvia = setInterval(() => {
        contenedores.forEach(container => {
            const gota = document.createElement('div');
            gota.classList.add('gota');
            
            // Posición aleatoria y velocidad
            gota.style.left = Math.random() * 100 + "vw";
            gota.style.animationDuration = Math.random() * 0.5 + 0.5 + "s";
            gota.style.opacity = Math.random();
            
            container.appendChild(gota);
            
            // Borrar la gota después de que termine la animación para no saturar la PC
            setTimeout(() => {
                gota.remove();
            }, 1000);
        });
    }, 50); // Crea una gota cada 50ms
}

function detenerLluvia() {
    clearInterval(intervaloLluvia);
    intervaloLluvia = null;
    document.querySelectorAll('.lluvia-container').forEach(c => c.innerHTML = '');
}