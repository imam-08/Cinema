import { rechercheDeFilmParId } from "../modules/films.js";

document.body.insertAdjacentHTML("afterbegin", `<nav class="navigation">
        <a href="index.html" class="lien-navigation">Accueil</a>
        <a href="search.html" class="lien-navigation">Rechercher</a>
    </nav> `);

const affichage = document.querySelector("#affichage");
const parametres = new URLSearchParams(window.location.search);
const idFilm = parametres.get("id");
function valeurDisponible(information) {
    return information && information !== "N/A" ? information : "Information non disponible";
}
function formaterDateDVD(date) {
    if (!date || date === "N/A") {
        return "Date de sortie DVD non disponible";
    }
    const dateConvertie = new Date(date);
    return dateConvertie.toLocaleDateString("fr-FR");
}
async function afficherDetailsDuFilm() {
    if (!idFilm) {
        affichage.innerHTML = "<p>Aucun film sélectionné.</p>";
        return;
    }
    affichage.innerHTML = "<p>Chargement du film...</p>";
    try {
        const film = await rechercheDeFilmParId(idFilm);

        if (film.Response !== "True") {
            affichage.innerHTML = "<p>Film introuvable.</p>";
            return;
        }
        affichage.innerHTML = `<section class="details-film">
        <div class="informations-film">
            <h1>${film.Title}</h1>
            <p class="annee-film">${film.Year} | ${film.Runtime}</p>
            <p><strong>Genre :</strong> ${film.Genre}</p>
            <p><strong>Réalisateur :</strong> ${film.Director}</p>
            <p><strong>Acteurs :</strong> ${film.Actors}</p>
            <p><strong>Scénariste :</strong> ${film.Writer}</p>
            <p><strong>Note du film :</strong> ${film.imdbRating}/10</p>
            <p><strong>Sortie du film :</strong> ${formaterDateDVD(film.DVD)}</p>
            <h2>Déscription</h2>
            <p class="synopsis-film">${film.Plot}</p>
        </div>
        <div class="affiche-film">
            <img
            src="${film.Poster !== "N/A" ? film.Poster : "/images/affichage-indisponible.png"}"
            onerror="this.onerror=null; this.src='/images/affichage-indisponible.png';"
            alt="Affiche de ${film.Title}"></div></section>`;
    } catch (erreur) {
        console.error("Erreur :", erreur);
        affichage.innerHTML = "<p>Impossible de charger le film.</p>";
    }
}
afficherDetailsDuFilm();