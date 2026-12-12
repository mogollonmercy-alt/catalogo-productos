
let documentos = [];
let categorias = [];

/**************************************************
 * INICIAR BIBLIOTECA
 **************************************************/

async function iniciarBiblioteca() {

  const contenedor = document.getElementById("documentGrid");

  try {

    contenedor.textContent = "Cargando documentos...";

    const resultado = await getBiblioteca();

    documentos = resultado.documentos || [];
    categorias = resultado.categorias || [];

    cargarCategorias();
    mostrarDocumentos(documentos);

  } catch (error) {

    console.error(error);

    contenedor.textContent =
      "No se pudieron cargar los documentos. Inténtalo más tarde.";

  }
}


/**************************************************
 * CARGAR CATEGORÍAS
 **************************************************/

function cargarCategorias() {

  const select = document.getElementById("categoryFilter");

  select.innerHTML =
    '<option value="">Todas las categorías</option>';

  categorias.forEach(categoria => {

    const option = document.createElement("option");

    option.value = categoria.nombre;
    option.textContent = categoria.nombre;

    select.appendChild(option);

  });

}


/**************************************************
 * MOSTRAR DOCUMENTOS
 **************************************************/

function mostrarDocumentos(lista) {

  const contenedor = document.getElementById("documentGrid");
  const contador = document.getElementById("documentCount");

  contenedor.innerHTML = "";

  contador.textContent =
    lista.length +
    (lista.length === 1 ? " documento" : " documentos");

  if (lista.length === 0) {

    contenedor.textContent =
      "No hay documentos publicados.";

    return;

  }

  lista.forEach(documento => {

    const tarjeta = document.createElement("article");

    tarjeta.className = "document-card";


    // ICONO PDF

    const icono = document.createElement("div");

    icono.className = "pdf-icon";
    icono.textContent = "PDF";


    // TÍTULO

    const titulo = document.createElement("h3");

    titulo.textContent = documento.titulo;


    // CATEGORÍA

    const categoria = document.createElement("p");

    categoria.className = "document-category";
    categoria.textContent = documento.categoria;


    // VERSIÓN

    const version = document.createElement("p");

    version.className = "document-version";

    version.textContent =
      "Versión: " + (documento.version || "No especificada");


    // FECHA DE PUBLICACIÓN

    const fecha = document.createElement("p");

    fecha.className = "document-date";

    fecha.textContent =
      "Publicado: " +
      (documento.fechaPublicacion || "Sin fecha");


    // BOTÓN DE DESCARGA

    const boton = document.createElement("a");

    boton.className = "download-button";
    boton.href = documento.descarga;
    boton.target = "_blank";
    boton.rel = "noopener noreferrer";
    boton.textContent = "Descargar PDF";


    // AGREGAR ELEMENTOS A LA TARJETA

    tarjeta.append(
      icono,
      titulo,
      categoria,
      version,
      fecha,
      boton
    );

    contenedor.appendChild(tarjeta);

  });

}


/**************************************************
 * FILTRAR DOCUMENTOS
 **************************************************/

function filtrarDocumentos() {

  const busqueda = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();

  const categoriaSeleccionada = document
    .getElementById("categoryFilter")
    .value
    .trim()
    .toLowerCase();


  const resultado = documentos.filter(documento => {

    const titulo = String(documento.titulo || "").toLowerCase();

    const categoria = String(documento.categoria || "").toLowerCase();

    const coincideBusqueda =
      titulo.includes(busqueda) ||
      categoria.includes(busqueda);

    const coincideCategoria =
      !categoriaSeleccionada ||
      categoria === categoriaSeleccionada;

    return coincideBusqueda && coincideCategoria;

  });

  mostrarDocumentos(resultado);

}


/**************************************************
 * EVENTOS DE LA PÁGINA
 **************************************************/

document.addEventListener("DOMContentLoaded", () => {

  document.getElementById("searchInput")
    .addEventListener("input", filtrarDocumentos);

  document.getElementById("categoryFilter")
    .addEventListener("change", filtrarDocumentos);

  iniciarBiblioteca();

});
