const librosJSON = `
[
    { "titulo": "El Principito", "autor": "Antoine de Saint-Exupéry" },
    { "titulo": "Cien Años de Soledad", "autor": "Gabriel García Márquez" },
    { "titulo": "1984", "autor": "George Orwell" }
]
`;
const libros = JSON.parse(librosJSON);
const tabla = document.querySelector("#tablaLibros");
libros.forEach(libro => {
    const fila = document.createElement("tr");
    const celdaTitulo = document.createElement("td");
    celdaTitulo.textContent = libro.titulo;
    const celdaAutor = document.createElement("td");
    celdaAutor.textContent = libro.autor;
    fila.appendChild(celdaTitulo);
    fila.appendChild(celdaAutor);
    tabla.appendChild(fila);
});
