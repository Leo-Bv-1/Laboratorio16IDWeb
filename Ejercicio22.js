const form = document.querySelector("#formPerfil");
const perfilMostrado = document.querySelector("#perfilMostrado");
document.addEventListener("DOMContentLoaded", () => {
    const perfilGuardado = localStorage.getItem("perfilUsuario");
    if (perfilGuardado) {
        const perfilObj = JSON.parse(perfilGuardado);
        perfilMostrado.textContent = 
            `Nombre: ${perfilObj.nombre}, Edad: ${perfilObj.edad}, País: ${perfilObj.pais}`;
    }
});
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.querySelector("#nombre").value;
    const edad = document.querySelector("#edad").value;
    const pais = document.querySelector("#pais").value;
    const perfil = {
        nombre,
        edad,
        pais
    };
    localStorage.setItem("perfilUsuario", JSON.stringify(perfil));
    perfilMostrado.textContent = 
        `Nombre: ${perfil.nombre}, Edad: ${perfil.edad}, País: ${perfil.pais}`;
});
