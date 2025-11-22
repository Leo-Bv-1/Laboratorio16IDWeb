document.querySelector("#btnGuardar").addEventListener("click", () => {
    const nombre = document.querySelector("#nombreInput").value;
    const usuario = {
        nombre: nombre
    };
    const usuarioJSON = JSON.stringify(usuario);
    console.log(usuarioJSON);
});