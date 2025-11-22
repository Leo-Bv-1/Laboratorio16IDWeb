const usuario = {
    nombre: "Carlos",
    correo: "carlos@gmail.com",
    rol: "Administrador"
};
localStorage.setItem("usuarioData", JSON.stringify(usuario));
const usuarioGuardado = localStorage.getItem("usuarioData");
const usuarioObj = JSON.parse(usuarioGuardado);
document.querySelector("#infoUsuario").textContent =
    `Nombre: ${usuarioObj.nombre}, Correo: ${usuarioObj.correo}, Rol: ${usuarioObj.rol}`;
