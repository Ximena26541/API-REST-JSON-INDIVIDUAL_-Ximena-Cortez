
// Verifica que la sesión pertenezca a un administrador
let sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));

if (!sesion || sesion.tipo !== "administrador") {
    alert("No tienes permiso para entrar al panel de administrador.");

    window.location.href = sesion && sesion.tipo === "usuario"
        ? "usuario.html"
        : "login.html";
}

// Obtiene los libros guardados o crea un arreglo vacío
let libros = JSON.parse(localStorage.getItem("libros")) || [];

// Muestra los libros registrados en la tabla
function mostrarLibros() {
    let tabla = document.getElementById("listaLibros");
    tabla.innerHTML = "";

    // Recorre los libros y muestra sus datos
    libros.forEach(libro => {
        tabla.innerHTML += `
            <tr>
                <td>${libro.titulo}</td>
                <td>${libro.autor}</td>
                <td>${libro.anio}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarLibro(${libro.id})">
                        Editar
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarLibro(${libro.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

// Registra un libro nuevo o modifica uno existente
function guardarLibro() {
    let id = document.getElementById("id").value;
    let titulo = document.getElementById("titulo").value.trim();
    let autor = document.getElementById("autor").value.trim();
    let anio = document.getElementById("anio").value;
    let sinopsis = document.getElementById("sinopsis").value.trim();
    let portada = document.getElementById("portada").value.trim();

    // Verifica que los campos obligatorios estén llenos
    if (titulo === "" || autor === "" || anio === "") {
        alert("Completa los campos obligatorios");
        return;
    }

    // Si no hay ID, registra un libro nuevo
    if (id === "") {
        let nuevoLibro = {
            id: Date.now(),
            titulo: titulo,
            autor: autor,
            anio: anio,
            sinopsis: sinopsis,
            portada: portada
        };
        libros.push(nuevoLibro);
    } else {
        // Si ya tiene ID, modifica los datos del libro
        libros = libros.map(libro => {
            if (libro.id == id) {
                libro.titulo = titulo;
                libro.autor = autor;
                libro.anio = anio;
                libro.sinopsis = sinopsis;
                libro.portada = portada;
            }
            return libro;
        });
    }

    // Guarda los cambios y actualiza la tabla
    localStorage.setItem("libros", JSON.stringify(libros));
    limpiarFormulario();
    mostrarLibros();
    alert("Libro guardado correctamente");
}

// Busca un libro y coloca sus datos en el formulario
function editarLibro(id) {
    let libro = libros.find(libro => libro.id == id);

    document.getElementById("id").value = libro.id;
    document.getElementById("titulo").value = libro.titulo;
    document.getElementById("autor").value = libro.autor;
    document.getElementById("anio").value = libro.anio;
    document.getElementById("sinopsis").value = libro.sinopsis || "";
    document.getElementById("portada").value = libro.portada || "";
}

// Elimina el libro seleccionado
function eliminarLibro(id) {
    if (confirm("¿Deseas eliminar este libro?")) {
        libros = libros.filter(libro => libro.id != id);
        localStorage.setItem("libros", JSON.stringify(libros));
        mostrarLibros();
    }
}

// Limpia todos los campos del formulario
function limpiarFormulario() {
    document.getElementById("id").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";
    document.getElementById("anio").value = "";
    document.getElementById("sinopsis").value = "";
    document.getElementById("portada").value = "";
}

// Confirma el cierre de sesión
function cerrarSesion() {
    if (confirm("¿Deseas cerrar sesión?")) {
        sessionStorage.clear();
        window.location.href = "login.html";
    }
}

// Muestra los libros al abrir la página
mostrarLibros();
