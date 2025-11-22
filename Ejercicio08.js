const form = document.getElementById("miFormulario");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    limpiarErrores();
    let valido = true;
    if (inputNombre.value.trim() === "") {
        mostrarError(inputNombre, "El nombre no puede estar vacío");
        valido = false;
    }
    if (inputCorreo.value.trim() === "") {
        mostrarError(inputCorreo, "El correo no puede estar vacío");
        valido = false;
    }
    if (valido) {
        alert("Formulario enviado correctamente!");
    }
});
function mostrarError(input, mensaje) {
    const span = document.createElement("span");
    const br = document.createElement("br");
    span.textContent = mensaje;
    span.classList.add("error");
    input.after(br);
    br.after(span);
}
function limpiarErrores() {
    const spans = document.querySelectorAll("form span");
    spans.forEach(span => span.remove());
}
