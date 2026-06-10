const fetchGeneros = async (filtro = "movie") => {
    const tipo = filtro === "movie" ? "movie" : "tv";

    const url = `https://api.themoviedb.org/3/genre/${tipo}/list?api_key=c0776826dd9e8fb4d705f0dee584cee3&language=es-MX`;

    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
        return datos.genres;

    } catch (e) {
        console.log(e)
    };
};

export default fetchGeneros;