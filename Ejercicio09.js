const imgGrande = document.getElementById("imgGrande");
const miniaturas = document.querySelectorAll(".img");
miniaturas.forEach(img => {
    img.addEventListener("click", () => {
        imgGrande.src = img.src;
    });
});