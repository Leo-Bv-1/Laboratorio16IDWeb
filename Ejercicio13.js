const form = document.querySelector("#formUsuario");
const nombreInput = document.querySelector("#nombre");
const edadInput = document.querySelector("#edad");
const tbody = document.querySelector("#tbody");
let usuarios = [];
let editIndex = null;
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombreInput.value;
  const edad = edadInput.value;
  if (editIndex !== null) {
    usuarios[editIndex] = { nombre, edad };
    editIndex = null;
    form.querySelector("button").textContent = "Agregar";
  } else {
    usuarios.push({ nombre, edad });
  }
  form.reset();
  renderTabla();
});
tbody.addEventListener("click", (e) => {
  const btn = e.target;
  if (btn.dataset.accion === "eliminar") {
    const index = btn.dataset.index;
    usuarios.splice(index, 1);
    renderTabla();
  }
  if (btn.dataset.accion === "editar") {
    const index = btn.dataset.index;
    nombreInput.value = usuarios[index].nombre;
    edadInput.value = usuarios[index].edad;
    editIndex = index;
    form.querySelector("button").textContent = "Actualizar";
  }
});
function renderTabla() {
  tbody.innerHTML = "";
  usuarios.forEach((u, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.nombre}</td>
      <td>${u.edad}</td>
      <td>
        <button data-accion="editar" data-index="${i}">Editar</button>
        <button data-accion="eliminar" data-index="${i}">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}
