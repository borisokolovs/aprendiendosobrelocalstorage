const spanData = document.getElementById("data");
const dato = localStorage.getItem("miTexto");

if (dato) {
  spanData.textContent = dato;
}

