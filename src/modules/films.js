const cle_api = import.meta.env.VITE_OMDB_API_KEY;

export async function rechercheDeFilm(titre, page = 1) {
    const reponse = await fetch(`https://www.omdbapi.com/?apiKey=${cle_api}&s=${titre}&page=${page}`);
    const resultat = await reponse.json();
    return resultat;
}

export async function rechercheDeFilmParTitre(titre) {
    const reponse = await fetch(`https://www.omdbapi.com/?apiKey=${cle_api}&t=${titre}`);
    const resultat = await reponse.json();
    return resultat;
}
export async function rechercheDeFilmParId(id) {
    const reponse = await fetch(`https://www.omdbapi.com/?apiKey=${cle_api}&i=${id}&plot=full`);
    const resultat = await reponse.json();
    return resultat;
}
