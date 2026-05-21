document.getElementById('formularioLogin').addEventListener('submit', function(event) {
    event.preventDefault(); // evita recargar

    // Obtener valores
    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;

    // Validación
    if (usuario === ¨melissa && contrasena === "123") {
        alert('Inicio de sesión exitoso. ¡Bienvenido!');
        
        // Redirección
        window.location.href = "login.html"
    } else {
        alert('Usuario o contraseña incorrectos. Intenta nuevamente.');
    }
});