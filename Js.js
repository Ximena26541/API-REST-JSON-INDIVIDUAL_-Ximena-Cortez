// Dirección de la API de Open Library para consultar novelas
const url = "https://openlibrary.org/search.json?q=novelas&limit=30";

// Obtiene el contenedor donde se mostrarán los libros
const contenedor = document.getElementById("libros");

// Arreglo donde se guardarán los libros consultados
let libros = [];

// Consulta los libros de la API
async function consultarLibros() {
    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    // Guarda los resultados de la consulta
    libros = datos.docs;

    // Muestra los libros obtenidos
    mostrarLibros(libros);
}

// Muestra los libros en tarjetas
function mostrarLibros(lista) {
    contenedor.innerHTML = "";

    // Recorre la lista de libros
    lista.forEach(libro => {
        const titulo = libro.title || "Sin título";
        const autor = libro.author_name ? libro.author_name[0] : "Autor desconocido";

        // Obtiene la portada del libro si está disponible
        const portada = libro.cover_i
            ? "https://covers.openlibrary.org/b/id/" + libro.cover_i + "-M.jpg"
            : "";

        // Crea una tarjeta con la información del libro
        contenedor.innerHTML += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                <div class="card shadow-sm">
                    <img src="${portada}" class="card-img-top" alt="Portada de ${titulo}">
                    <div class="card-body">
                        <h5 class="card-title">${titulo}</h5>
                        <p class="card-text">Autor: ${autor}</p>
                    </div>
                </div>
            </div>
        `;
    });
}

// Detecta cuando el usuario escribe en el buscador
document.getElementById("buscar").addEventListener("input", function() {
    const texto = this.value.toLowerCase();

    // Filtra los libros que coinciden con el texto escrito
    const resultado = libros.filter(libro =>
        libro.title && libro.title.toLowerCase().includes(texto)
    );

    // Muestra solamente los resultados encontrados
    mostrarLibros(resultado);
});

// Ejecuta la consulta al abrir la página
consultarLibros();