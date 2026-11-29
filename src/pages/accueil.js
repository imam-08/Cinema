import { rechercheDeFilm, rechercheDeFilmParTitre } from "../modules/films.js";

const titresFilms = ["Inception", "Interstellar", "The Godfather", "Gladiator", "The Conjuring",
    "Titanic", "The Dark Knight", "Coco",];

const affichage = document.querySelector("#affichage");

let pageActuelle = 1;

async function filmsSelectiones() {
    const films = [];

    for (const titre of titresFilms) {
        const resultat = await rechercheDeFilmParTitre(titre);

        if (resultat.Response === "True") {
            films.push(resultat);
        }
    }

    return films;
}

async function afficherFilms() {
    try {
        const films = await filmsSelectiones();
        affichage.innerHTML = `
        <nav class="navigation">
        <a href="index.html" id='acceuil'>Accueil</a>
        <a href="search.html" id="recherche">Rechercher</a>
        </nav>
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round" class="logo-cinema"><path d="M14 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2"/><path d="M15.03 8.44a.65.65 0 0 1 0 1.12l-4.06 2.35a.64.64 0 0 1-.97-.56v-4.7a.647.647 0 0 1 .96-.56z"/><path d="M2 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2"/><rect x="2" y="2" width="20" height="14" rx="2"/></svg>
        <h1>Bienvenue dans le meilleur Cinéma de la planète</h1>
        <p class="message-bienvenue">Installez-vous confortablement et profitez des films que vous aimez !</p>
        <div id="liste-films"></div>
        <button id="bouton-plus">Charger plus</button>
    `;

        const listeDesFilms = document.querySelector("#liste-films");
        const boutonPlus = document.querySelector("#bouton-plus");

        boutonPlus.addEventListener("click", chargerPlus);

        for (const film of films) {
            const description = film.Plot !== "N/A" ? film.Plot : "Aucune description disponible.";
            listeDesFilms.innerHTML +=
                `<a href="movie.html?id=${film.imdbID}" class="affichage-film">
        <img src="${film.Poster !== "N/A" ? film.Poster : "/images/affichage-indisponible.png"}"
        onerror="this.onerror=null; this.src='/images/affichage-indisponible.png';"
        alt="Affiche du film ${film.Title}">
        <h2>${film.Title}</h2>
        <p>${film.Year}</p>
        <p class="description-film"><strong>Déscription : </strong>${description}</p>
        <p class="texte-film">Voir le film</p></a>`;
        }
    } catch (erreur) {
        console.error("Erreur :", erreur);
        affichage.innerHTML = `<p class="message-erreur">Impossible de charger les films.
            Vérifiez votre connexion et réessayez.</p>`;
    }
};

async function chargerPlus() {
    const boutonPlus = document.querySelector("#bouton-plus");
    const listeDesFilms = document.querySelector("#liste-films");

    boutonPlus.disabled = true;
    boutonPlus.textContent = "Chargement...";

    let plusDeFilms = false;

    try {
        const prochainePage = pageActuelle + 1;
        const resultat = await rechercheDeFilm("movie", prochainePage);

        if (resultat.Response !== "True" || !resultat.Search || resultat.Search.length === 0) {
            plusDeFilms = true;
            return;
        }

        pageActuelle = prochainePage;

        resultat.Search.forEach((film) => {
            listeDesFilms.innerHTML += `<a href="movie.html?id=${film.imdbID}" class="affichage-film">
                <img src="${film.Poster !== "N/A" ? film.Poster : "/images/affichage-indisponible.png"}"
                onerror="this.onerror=null; this.src='/images/affichage-indisponible.png';"
                alt="Affiche du film ${film.Title}">
                <h2>${film.Title}</h2>
                <p>${film.Year}</p>
                <p class="texte-film">Voir le film</p></a>`;
        });

    } catch (erreur) {
        console.error("Erreur de chargement :", erreur);
        alert("Vérifie ta connexion et réessaie.");

    } finally {
        if (plusDeFilms) {
            boutonPlus.style.display = "none";
        } else {
            boutonPlus.disabled = false;
            boutonPlus.textContent = "Charger plus";
        }
    }
}

afficherFilms();