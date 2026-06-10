import fetchGeneros from "./fetchGeneros";
import obtenerGeneros from "./obtenerGenero";


const fetchPopulares = async (filtro = "movie") => {
    const tipo = filtro === "movie" ? "movie" : "tv";

    const url = `https://api.themoviedb.org/3/${tipo}/popular?api_key=c0776826dd9e8fb4d705f0dee584cee3&language=es-MX&page=1`;
   
    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
        const resultados = datos.results;

        const generos = await fetchGeneros();
        resultados.forEach((resultado) => {
            resultado.genero = obtenerGeneros(resultado.genre_ids[0], generos);
        });

        return resultados;

    } catch (e) {
        console.log(e);
    };

};

export default fetchPopulares;

