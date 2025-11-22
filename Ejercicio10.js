const productos = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 80 },
];

const btn = document.getElementById("btnTabla");
const contenedor = document.getElementById("contenedorTabla");

btn.addEventListener("click", () => {
    contenedor.innerHTML = "";
    const tabla = document.createElement("table");
    tabla.classList.add("tabla-productos");
    const thead = document.createElement("thead");
    const filaHead = document.createElement("tr");
    const thNombre = document.createElement("th");
    thNombre.textContent = "Nombre";
    const thPrecio = document.createElement("th");
    thPrecio.textContent = "Precio";
    filaHead.appendChild(thNombre);
    filaHead.appendChild(thPrecio);
    thead.appendChild(filaHead);
    tabla.appendChild(thead);
    const tbody = document.createElement("tbody");
    productos.forEach(producto => {
        const fila = document.createElement("tr");
        const tdNombre = document.createElement("td");
        tdNombre.textContent = producto.nombre;
        const tdPrecio = document.createElement("td");
        tdPrecio.textContent = producto.precio;
        fila.appendChild(tdNombre);
        fila.appendChild(tdPrecio);
        tbody.appendChild(fila);
    });
    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
});
