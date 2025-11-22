const productos = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 50 },
    { nombre: "Teclado", precio: 120 }
];
const productosJSON = JSON.stringify(productos);
const productosObj = JSON.parse(productosJSON);
const lista = document.querySelector("#listaProductos");
productosObj.forEach(prod => {
    const li = document.createElement("li");
    li.textContent = `${prod.nombre} - S/ ${prod.precio}`;
    lista.appendChild(li);
});
