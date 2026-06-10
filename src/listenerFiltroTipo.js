import cargarGeneros from "./cargarGeneros";
import cargarTitulos from "./cargarTitulos";
import fetchPopulares from "./fetchPopulares";

const filtroPelicula = document.getElementById("movie");
const filtroShow = document.getElementById("tv");

filtroPelicula.addEventListener("click", async (e) => {
    e.preventDefault();

    // Cargar los géneros en la barra lateral
    cargarGeneros("movie");

    // Obtener los resultados
    const resultados = await fetchPopulares("movie");

    // Cargar los resultados en el DOM
    cargarTitulos(resultados);

    // Cambiar los estados de los botones y título
    filtroPelicula.classList.add("btn--active");
    filtroShow.classList.remove("btn--active");
    document.querySelector("#populares .main__titulo").innerHTML = "Peliculas Populares";

});

filtroShow.addEventListener("click", async (e) => {
    e.preventDefault();
    // Cargar los géneros en la barra lateral
    cargarGeneros("tv");

    // Obtener los resultados
   const resultados = await fetchPopulares("tv");
   
   // Cargar los resultados en el DOM
   cargarTitulos(resultados);

   // Cambiar los estados de los botones y título
   filtroPelicula.classList.remove("btn--active");
   filtroShow.classList.add("btn--active");
   document.querySelector("#populares .main__titulo").innerHTML = "Series Populares";
    
});