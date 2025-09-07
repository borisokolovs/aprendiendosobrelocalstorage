const input = document.getElementById("inputText"); // agarramos la cajita
const boton = document.getElementById("buttonText"); // agarramos el botón

// cuando hago click en el botón:
boton.addEventListener("click", () => {
  const texto = input.value; // agarro lo que escribí
  localStorage.setItem("miTexto", texto); // lo guardo en localStorage con la "llave" llamada miTexto
  input.value = ""; // limpio la cajita para que quede vacía
});
