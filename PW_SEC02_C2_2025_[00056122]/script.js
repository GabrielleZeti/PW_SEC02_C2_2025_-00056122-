function cambiarLayout() {
    const contenedor = document.getElementById("contenedor");
    if (contenedor.style.flexDirection === "column") {
        contenedor.style.flexDirection = "row";
    } else {
        contenedor.style.flexDirection = "column";
    }
}

function cambiarTitulo() {
    document.getElementById("page-title").innerText = "HTML & CSS: Curso practico avanzado";
}

function cambiarColores() {
    const columnas = document.querySelectorAll(".columna");
    columnas.forEach(col => {
        col.style.backgroundColor = "#002245ff";
        col.style.color = "white";
    });
}

function agregarImagen() {
    const footer = document.getElementById("footer");
    if (!document.getElementById("img-footer")) {
        const img = document.createElement("img");
        img.id = "img-footer";
        img.src = "imagenes/logo.jpg";
        footer.appendChild(img);
    }
}
