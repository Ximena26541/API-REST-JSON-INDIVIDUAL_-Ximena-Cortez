
// Verifica que la sesión pertenezca a un usuario
let sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));

if (!sesion || sesion.tipo !== "usuario") {
    alert("No tienes permiso para entrar al panel de usuario.");

    window.location.href = sesion && sesion.tipo === "administrador"
        ? "administrador.html"
        : "login.html";
}

// Guarda los libros y las listas del usuario
let libros = [];
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
let lectura = JSON.parse(localStorage.getItem("lectura")) || [];

// Consulta los libros de la API y los registrados por el administrador
async function consultarLibros() {
    const respuesta = await fetch("https://openlibrary.org/search.json?q=novelas&limit=30");
    const datos = await respuesta.json();

    libros = datos.docs.map(libro => ({
        id: libro.key,
        titulo: libro.title || "Sin título",
        autor: libro.author_name ? libro.author_name[0] : "Autor desconocido",
        anio: libro.first_publish_year || "No disponible",
        portada: libro.cover_i ? "https://covers.openlibrary.org/b/id/" + libro.cover_i + "-M.jpg" : ""
    }));

    let librosAdmin = JSON.parse(localStorage.getItem("libros")) || [];

    librosAdmin.forEach(libro => {
        libros.push({
            id: "local-" + libro.id,
            titulo: libro.titulo,
            autor: libro.autor,
            anio: libro.anio,
            sinopsis: libro.sinopsis || "Sinopsis no disponible",
            portada: libro.portada || ""
        });
    });

    mostrarLibros(libros);
    mostrarFavoritos();
    mostrarLectura();
}

// Muestra los libros del catálogo
function mostrarLibros(lista) {
    let contenedor = document.getElementById("libros");
    contenedor.innerHTML = "";

    lista.forEach(libro => {
        let indice = libros.indexOf(libro);
        let imagen = libro.portada || "https://placehold.co/200x250?text=Libro";

        contenedor.innerHTML += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                <div class="card shadow-sm">
                    <img src="${imagen}" class="card-img-top" alt="Portada de ${libro.titulo}">
                    <div class="card-body">
                        <h5>${libro.titulo}</h5>
                        <p>Autor: ${libro.autor}</p>
                        <p>Año: ${libro.anio}</p>
                        <button class="btn btn-primary mb-2" onclick="verDetalles(${indice})">Ver detalles</button>
                        <button class="btn btn-outline-danger mb-2" onclick="agregarFavorito('${libro.id}')">Agregar a favoritos</button>
                        <button class="btn btn-success" onclick="agregarLectura('${libro.id}')">Lista de lectura</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Busca libros por su título
function buscarLibro() {
    let texto = document.getElementById("buscar").value.toLowerCase();

    let resultado = libros.filter(libro =>
        libro.titulo.toLowerCase().includes(texto)
    );

    mostrarLibros(resultado);
}

// Consulta y muestra la información de un libro
async function verDetalles(indice) {
    let libro = libros[indice];
    let sinopsis = libro.sinopsis || "Sinopsis no disponible";

    if (libro.id.startsWith("/works/")) {
        try {
            let respuesta = await fetch("https://openlibrary.org" + libro.id + ".json");
            let datos = await respuesta.json();

            if (datos.description) {
                sinopsis = typeof datos.description === "string"
                    ? datos.description
                    : datos.description.value;
            }
        } catch {
            sinopsis = "No se pudo consultar la sinopsis";
        }
    }

    document.getElementById("detalles").innerHTML = `
        <h4>${libro.titulo}</h4>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>Año de publicación:</strong> ${libro.anio}</p>
        <p><strong>Sinopsis:</strong> ${sinopsis}</p>
    `;
}

// Agrega un libro a favoritos
function agregarFavorito(id) {
    agregarALista(id, favoritos, "favoritos");
    mostrarFavoritos();
}

// Agrega un libro a la lista de lectura
function agregarLectura(id) {
    agregarALista(id, lectura, "lectura");
    mostrarLectura();
}

// Guarda un libro en la lista correspondiente
function agregarALista(id, lista, nombre) {
    if (!lista.includes(id)) {
        lista.push(id);
        localStorage.setItem(nombre, JSON.stringify(lista));
        alert("Libro agregado correctamente");
    } else {
        alert("Este libro ya está en tu lista");
    }
}

// Muestra los libros guardados en favoritos o lectura
function mostrarLista(ids, contenedor, funcion, texto) {
    contenedor.innerHTML = "";

    let lista = libros.filter(libro => ids.includes(libro.id));

    lista.forEach(libro => {
        contenedor.innerHTML += `
            <div class="col-md-4 mb-3">
                <div class="card p-3">
                    <h5>${libro.titulo}</h5>
                    <p>${libro.autor}</p>
                    <button class="btn btn-danger" onclick="${funcion}('${libro.id}')">
                        ${texto}
                    </button>
                </div>
            </div>
        `;
    });
}

// Actualiza la sección de favoritos
function mostrarFavoritos() {
    mostrarLista(favoritos, document.getElementById("favoritos"), "eliminarFavorito", "Quitar de favoritos");
}

// Actualiza la lista de lectura
function mostrarLectura() {
    mostrarLista(lectura, document.getElementById("lectura"), "eliminarLectura", "Quitar de mi lista");
}

// Elimina un libro de favoritos
function eliminarFavorito(id) {
    favoritos = favoritos.filter(libro => libro !== id);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    mostrarFavoritos();
}

// Elimina un libro de la lista de lectura
function eliminarLectura(id) {
    lectura = lectura.filter(libro => libro !== id);
    localStorage.setItem("lectura", JSON.stringify(lectura));
    mostrarLectura();
}

// Confirma el cierre de sesión
function cerrarSesion() {
    if (confirm("¿Deseas cerrar sesión?")) {
        sessionStorage.clear();
        window.location.href = "login.html";
    }
}

// Activa la búsqueda y carga el catálogo
document.getElementById("buscar").addEventListener("input", buscarLibro);
consultarLibros();
