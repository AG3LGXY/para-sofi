
const botonCarta = document.getElementById("botonCarta");
const mensaje = document.getElementById("mensaje");

botonCarta.addEventListener("click", function () {

    mensaje.classList.toggle("visible");

    if (mensaje.classList.contains("visible")) {
        botonCarta.textContent = "teamo 💗";
    } else {
        botonCarta.textContent = "teamo 💌";
    }

});
