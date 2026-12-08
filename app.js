
// FSM1L5 - Reaction Arena
// Soy Henry

// Seleccionar elementos del DOM
const likeButton = document.getElementById("likeBtn");
const dislikeButton = document.getElementById("dislikeBtn");
const counter = document.getElementById("counter");
const estado = document.getElementById("estado");

// Contador de reacciones
let reacciones = 0;

// Temporizador para restaurar los botones
let temporizador;

// Función para generar el efecto visual
function mostrarEfecto(tipo) {

    // Quitar cualquier efecto anterior
    document.body.classList.remove(
        "flash-like",
        "flash-dislike"
    );

    // Reiniciar la animación para clics consecutivos
    void document.body.offsetWidth;

    // Activar el efecto correspondiente
    document.body.classList.add("flash-" + tipo);

    // Limpiar los botones
    likeButton.classList.remove("seleccionado");
    dislikeButton.classList.remove("seleccionado");

    if (tipo === "like") {
        likeButton.classList.add("seleccionado");
    } else {
        dislikeButton.classList.add("seleccionado");
    }

    // Cancelar el temporizador anterior
    clearTimeout(temporizador);

    // Restaurar botones después de 650 ms
    temporizador = setTimeout(function() {
        likeButton.classList.remove("seleccionado");
        dislikeButton.classList.remove("seleccionado");
    }, 650);
}

// Función para sumar un like
function contarLikes() {

    reacciones++;

    counter.textContent = reacciones;

    estado.textContent = "💚 ¡Reacción positiva! +1";

    mostrarEfecto("like");

    console.log("Like detectado:", reacciones);
}

// Función para restar un like
function restarLikes() {

    reacciones--;

    counter.textContent = reacciones;

    estado.textContent = "❤️ ¡Impacto negativo! -1";

    mostrarEfecto("dislike");

    console.log("Dislike detectado:", reacciones);
}

// Escuchar los eventos
likeButton.addEventListener("click", contarLikes);

dislikeButton.addEventListener("click", restarLikes);
