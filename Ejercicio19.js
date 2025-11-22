const jsonData = '{"nombre":"Ana","edad":20,"ciudad":"Lima"}';
let persona = JSON.parse(jsonData);
persona.edad = 25;
const jsonActualizado = JSON.stringify(persona);
console.log("JSON original:", jsonData);
console.log("Objeto modificado:", persona);
console.log("JSON actualizado:", jsonActualizado);
