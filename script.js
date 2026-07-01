let monedas = 0;
let preguntaActual = 0;
let respondida = false;

let aciertos = 0;
let fallos = 0;

// ===== GUARDAR Y CARGAR PROGRESO =====

function guardarProgreso() {
    localStorage.setItem("progreso", JSON.stringify({
        monedas,
        preguntaActual,
        aciertos,
        fallos
    }));
}

function cargarProgreso() {

    const datos = JSON.parse(localStorage.getItem("progreso"));

    if(datos){
        monedas = datos.monedas || 0;
        preguntaActual = datos.preguntaActual || 0;
        aciertos = datos.aciertos || 0;
        fallos = datos.fallos || 0;
    }

}

cargarProgreso();

const menu = document.getElementById("menu");
const juego = document.getElementById("juego");

const btnContinuar = document.getElementById("continuar");
const btnNuevaPartida = document.getElementById("nuevaPartida");
const btnSiguiente = document.getElementById("siguiente");
const btnPista = document.getElementById("pista");
const btnVolver = document.getElementById("volverMenu");

// Mostrar u ocultar el botón Continuar
if (localStorage.getItem("progreso")) {
    btnContinuar.style.display = "block";
} else {
    btnContinuar.style.display = "none";
}

// CONTINUAR PARTIDA
btnContinuar.addEventListener("click", () => {

    menu.style.display = "none";
    juego.style.display = "block";

    document.getElementById("monedas").textContent = monedas;
    document.getElementById("aciertos").textContent = aciertos;
    document.getElementById("fallos").textContent = fallos;

    cargarPregunta();

});

// NUEVA PARTIDA
const popup = document.getElementById("confirmacion");
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");

btnNuevaPartida.addEventListener("click", () => {
    popup.style.display = "flex";
});

btnNo.addEventListener("click", () => {
    popup.style.display = "none";
});

btnSi.addEventListener("click", () => {

    popup.style.display = "none";

    localStorage.removeItem("progreso");

    monedas = 0;
    preguntaActual = 0;
    aciertos = 0;
    fallos = 0;

    menu.style.display = "none";
    juego.style.display = "block";

    document.getElementById("monedas").textContent = "0";
    document.getElementById("aciertos").textContent = "0";
    document.getElementById("fallos").textContent = "0";

    cargarPregunta();

});

function cargarPregunta() {

    respondida = false;

    const pregunta = preguntas[preguntaActual];

    document.getElementById("frase").textContent = pregunta.frase;
    document.getElementById("numeroPregunta").textContent = preguntaActual + 1;
    document.getElementById("totalPreguntas").textContent = preguntas.length;
    document.getElementById("mensaje").textContent = "";

    const opciones = document.getElementById("opciones");
    opciones.innerHTML = "";

    btnSiguiente.style.display = "none";

    pregunta.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");
        boton.textContent = opcion;

        boton.onclick = () => {

            if (respondida) return;

            respondida = true;

            if (indice === pregunta.correcta) {

                boton.style.background = "#2ecc71";
                boton.style.color = "white";

                aciertos++;
                monedas += 10;

                document.getElementById("aciertos").textContent = aciertos;
                document.getElementById("monedas").textContent = monedas;

                document.getElementById("mensaje").textContent =
                "✅ ¡Correcto! +10 monedas";

            } else {

                boton.style.background = "#e74c3c";
                boton.style.color = "white";

                opciones.children[pregunta.correcta].style.background = "#2ecc71";
                opciones.children[pregunta.correcta].style.color = "white";

                fallos++;

                document.getElementById("fallos").textContent = fallos;

                document.getElementById("mensaje").textContent =
                "❌ Incorrecto";

            }

            guardarProgreso();

            Array.from(opciones.children).forEach(btn => {
                btn.disabled = true;
            });

            btnSiguiente.style.display = "block";

        };

        opciones.appendChild(boton);

    });

}

btnSiguiente.onclick = () => {

    preguntaActual++;

    guardarProgreso();

    if (preguntaActual < preguntas.length) {

        cargarPregunta();

    } else {

        alert(
            "🎉 ¡Felicidades!\n\n" +
            "Aciertos: " + aciertos + "\n" +
            "Fallos: " + fallos + "\n" +
            "Monedas ganadas: " + monedas
        );

        localStorage.removeItem("progreso");

        juego.style.display = "none";
        menu.style.display = "block";

        preguntaActual = 0;
        monedas = 0;
        aciertos = 0;
        fallos = 0;

        document.getElementById("monedas").textContent = "0";
        document.getElementById("aciertos").textContent = "0";
        document.getElementById("fallos").textContent = "0";

    }

};

btnPista.onclick = () => {

    if (monedas < 25) {

        alert("❌ Necesitas 25 monedas.");
        return;

    }

    monedas -= 25;

    document.getElementById("monedas").textContent = monedas;

    guardarProgreso();

    alert("💡 Pista:\n\n" + preguntas[preguntaActual].pista);

};

// BOTÓN VOLVER AL MENÚ

btnVolver.onclick = () => {

    if (confirm("¿Seguro que quieres volver al menú?")) {

        localStorage.removeItem("progreso");

        juego.style.display = "none";
        menu.style.display = "block";

        preguntaActual = 0;
        monedas = 0;
        aciertos = 0;
        fallos = 0;

        document.getElementById("monedas").textContent = "0";
        document.getElementById("aciertos").textContent = "0";
        document.getElementById("fallos").textContent = "0";

        if (btnContinuar) {
            btnContinuar.style.display = "none";
        }

    }

};
const modalSalir = document.getElementById("modalSalir");
const confirmarSalir = document.getElementById("confirmarSalir");
const cancelarSalir = document.getElementById("cancelarSalir");

btnVolver.onclick = () => {
    modalSalir.style.display = "flex";
};

cancelarSalir.onclick = () => {
    modalSalir.style.display = "none";
};

confirmarSalir.onclick = () => {
    modalSalir.style.display = "none";
    juego.style.display = "none";
    menu.style.display = "block";
};