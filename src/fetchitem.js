const fecthItems = async (id) => {

    const tipo = document.querySelector(".main__filtros .btn--active").id;

    try {

        const url = `https://api.themoviedb.org/3/${tipo}/${id}?api_key=c0776826dd9e8fb4d705f0dee584cee3&language=en-US`;
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
        return datos;

    } catch (e) {
        console.log(e);
    };


};

export default fecthItems;