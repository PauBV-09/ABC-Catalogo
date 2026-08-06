function colorAleatorio() {
    const colores = ["green", "blue", "red"];
    const indice = Math.floor(Math.random() * colores.length);
    return colores[indice];
}

const encabezados = document.querySelectorAll("h5");

encabezados.forEach(function (h5) {
    h5.addEventListener("click", function () {
        h5.style.color = colorAleatorio();
    });
});