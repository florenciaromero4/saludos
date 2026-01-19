const boton = document.getElementById("saludarBtn");
const inputNombre = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");

let contadorSaludos = 0;

boton.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();

    if (nombre === "") {
        mensaje.textContent = "Primero escribí tu nombre 🙂";
        mensaje.style.color = "red";
        return;
    }

    contadorSaludos++;

    mensaje.textContent = `Hola ${nombre}, saludo número ${contadorSaludos}`;

    if (contadorSaludos % 2 === 0) {
        mensaje.style.color = "green";
    } else {
        mensaje.style.color = "purple";
    }
});