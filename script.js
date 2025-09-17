
document.getElementById("red").innerText = "Adiós";

document.getElementsByTagName("h1")[1].style.color = "orange";

let nuevoEncabezado = document.createElement("h1");
nuevoEncabezado.innerText = "Nuevo encabezado";

nuevoEncabezado.addEventListener("click", function() {
  nuevoEncabezado.style.color = "brown";
  nuevoEncabezado.style.fontFamily = "Tahoma, sans-serif"
  nuevoEncabezado.style.fontStyle = "italic";
});

document.body.appendChild(nuevoEncabezado);
