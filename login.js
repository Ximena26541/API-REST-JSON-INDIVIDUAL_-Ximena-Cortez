
// Inicia sesión y verifica los datos ingresados
function iniciarSesion() {
    let usuario = document.getElementById("usuario").value.trim();
    let contrasena = document.getElementById("contrasena").value;
    let mensaje = document.getElementById("mensaje");

    if (usuario === "admin" && contrasena === "admin123") {
        guardarSesion(usuario, "Administrador", "administrador", "administrador.html");

    } else if (usuario === "usuario" && contrasena === "usuario123") {
        guardarSesion(usuario, "Usuario", "usuario", "usuario.html");

    } else {
        mensaje.textContent = "Usuario o contraseña incorrectos";
        mensaje.className = "text-danger text-center mt-3";
    }
}

// Guarda la información de la sesión
function guardarSesion(usuario, nombreRol, rol, pagina) {
    sessionStorage.removeItem("rol");
    sessionStorage.removeItem("usuarioActivo");

    let sesion = {
        user: usuario,
        rol: nombreRol,
        tipo: rol,
        url: pagina
    };

    sessionStorage.setItem("sesionActiva", JSON.stringify(sesion));

    let accesos = JSON.parse(sessionStorage.getItem("registroAccesos")) || [];
    accesos.push("Acceso: " + new Date().toLocaleString("es-MX"));

    sessionStorage.setItem("registroAccesos", JSON.stringify(accesos));

    window.location.href = pagina;
}
