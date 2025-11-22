function cambiarTexto() {
    document.getElementById("miParrafo").textContent = "Texto cambiado";
}
let boton = document.querySelector("#Boton");
boton.addEventListener("click", cambiarTexto);