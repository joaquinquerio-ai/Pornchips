// Función para gestionar el envío del formulario
function enviarFormulario(event) {
    event.preventDefault(); // Evita el envío tradicional del formulario

    // Ocultar el formulario y mostrar el mensaje de éxito
    document.getElementById("contactoForm").style.display = "none";
    document.getElementById("mensajeExito").classList.remove("oculto");
}
