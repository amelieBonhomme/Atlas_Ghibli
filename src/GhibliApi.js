
export const API_URL = 'https://ghibliapi.vercel.app';

export function getFilms(f) {
    return {
        id: f.id,
        titre: f.title,
        titreOriginal: f.original_title,
        image: f.image,
        banniere: f.movie_banner,
        description: f.description,
        realisateur: f.director,
        producteur: f.producer,
        dateSortie: f.release_date,
        duree: f.running_time,
        note: f.rt_score,
        id: f.id,
        url: f.url,
    };
}

export function getPersonnages(p) {
    return {
        id: p.id,
        nom: p.name,
        genre: p.gender,
        age: p.age,
        films: p.films,
        espece: p.species,
    };
}

export function getLieux(l) {
    return {
        id: l.id,
        nom: l.name,
        climat: l.climate,
        terrain: l.terrain,
        eauSurface: l.surface_water,
        habitants: l.residents,
        films: l.films,
        id: l.id,
        url: l.url,
    };
}
