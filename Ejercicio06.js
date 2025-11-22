const btnMas = document.getElementById("btn_mas");
const btnMenos = document.getElementById("btn_menos");
const valorSpan = document.getElementById("valor_actual");
const mensaje = document.getElementById("mensaje");
let contador = 0;
btnMas.addEventListener("click", () => {
    contador++;
    valorSpan.textContent = contador;
    mensaje.textContent = "";
});
btnMenos.addEventListener("click", () => {
    if (contador === 0) {
        mensaje.textContent = "El contador no puede bajar de cero.";
    } else {
        contador--;
        valorSpan.textContent = contador;
        mensaje.textContent = "";
    }
});
