document.getElementById("formEvento").addEventListener("submit", function(e) {
    e.preventDefault(); // Evita recargar la página

    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let mail = document.getElementById("mail").value.trim();
    let detalles = document.getElementById("detalles").value.trim();
    let cantidad = parseInt(document.getElementById("cantidad").value);

    if (nombre && apellido && telefono && mail && detalles && cantidad >= 6) {
        confirm("✅ ¡Gracias! Hemos recibido tu información y nos pondremos en contacto pronto.");
        document.getElementById("formEvento").reset();
    } else {
        alert("⚠️ Por favor completa todos los campos y recuerda que el mínimo es 6 docenas.");
    }
});