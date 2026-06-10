import fetchGeneros from "./fetchGeneros";
import obtenerGeneros from "./obtenerGenero";

const fetchBusqueda = async (pagina = 1) => {
    
    const tipo = document.querySelector(".main__filtros .btn--active")?.id;
    const idGenero = document.querySelector("#filtro-generos .btn--active")?.dataset.id;
    const anoInicial = document.getElementById("años-min").value || 1950;
    const anoFinal = document.getElementById("años-max").value || 2023;

    // console.log("Buscando...");
    // console.log(tipo, idGenero, anoInicial, anoFinal);

    let url;

    if (tipo === "movie") {
        url = `https://api.themoviedb.org/3/discover/movie?api_key=c0776826dd9e8fb4d705f0dee584cee3&include_adult=false&include_video=false&language=es-MX&page=${pagina}&region=US&release_date.gte=${anoInicial}&release_date.lte=${anoFinal}&sort_by=popularity.desc&with_genres=${idGenero}'`;
    } 
    else if (tipo === "tv") {
        url = `https://api.themoviedb.org/3/discover/tv?api_key=c0776826dd9e8fb4d705f0dee584cee3&first_air_date.gte=${anoInicial}&first_air_date.lte=${anoFinal}&include_adult=false&include_null_first_air_dates=false&language=es-MX&page=${pagina}&sort_by=popularity.desc&with_genres=${idGenero}`;
    };

    try {
        const respuesta = await fetch(url);

        const datos = await respuesta.json();
        const resultados = await datos.results;

        const generos = await fetchGeneros();
        resultados.forEach((resultado) => {
            resultado.genero = obtenerGeneros(resultado.genre_ids[0], generos);
        });

        return resultados;

    } catch (e) {
        console.log(e);
    }



};

export default fetchBusqueda;