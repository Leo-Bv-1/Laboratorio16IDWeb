const tareasJSON = `
[
    { "titulo": "Hacer la compra", "completada": true },
    { "titulo": "Estudiar JavaScript", "completada": false },
    { "titulo": "Lavar la ropa", "completada": true }
]
`;
const tareas = JSON.parse(tareasJSON);
const lista = document.querySelector("#listaTareas");
tareas.forEach(tarea => {
    const li = document.createElement("li");
    li.textContent = tarea.titulo;
    if (tarea.completada) {
        li.classList.add("completada");
    } else {
        li.classList.add("pendiente");
    }
    lista.appendChild(li);
});
