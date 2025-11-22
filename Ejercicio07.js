const input = document.getElementById("texto");
const btnAgregar = document.getElementById("agregar");
const btnEliminar = document.getElementById("eliminar");
const lista = document.getElementById("lista");
btnAgregar.addEventListener("click", () => {
    const texto = input.value.trim();
    if (texto === "") {
        alert("Debes escribir algo antes de agregar.");
        return;
    }
    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
    input.value = "";
});
btnEliminar.addEventListener("click", () => {
    const ultimo = lista.lastElementChild;
    if (ultimo) {
        ultimo.remove();
    } else {
        alert("No hay elementos para eliminar.");
    }
});
