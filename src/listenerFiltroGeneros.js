const contenedor = document.getElementById("filtro-generos");

contenedor.addEventListener("click", (e) => {
    e.preventDefault();

    if (e.target.closest("button")) {
        // Elimina la clase activa si un botón la tiene
        contenedor.querySelector(".btn--active")?.classList.remove("btn--active");

        // Agegar la clase activa al botón que se selecciona
        e.target.classList.add("btn--active");
    };
});