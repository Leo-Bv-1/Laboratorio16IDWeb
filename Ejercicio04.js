function cambiarTexto() {
    const parrafo = document.getElementById("miParrafo");
    if (parrafo.textContent === "Texto original") {
        parrafo.textContent = "Texto cambiado";
    } else {
        parrafo.textContent = "Texto original";
    }
}
const boton = document.querySelector("#Boton");
boton.addEventListener("click", cambiarTexto);