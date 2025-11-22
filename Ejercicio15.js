const jsonCadena = '{"nombre":"Ana","edad":25,"ciudad":"Cusco"}';
const personaObj = JSON.parse(jsonCadena);
document.querySelector("#resultado").textContent = "Nombre: " + personaObj.nombre;
