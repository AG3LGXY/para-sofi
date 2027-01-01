const botonCarta = document.getElementById("botonCarta");
const mensaje = document.getElementById("mensaje");
const musica = document.getElementById("musica");

botonCarta.addEventListener("click", function () {
    mensaje.classList.toggle("visible");

    if (mensaje.classList.contains("visible")) {
        botonCarta.textContent = "teamo 💗";
        if (musica) musica.play();
    } else {
        botonCarta.textContent = "teamo 💌";
        if (musica) musica.pause();
    }
});