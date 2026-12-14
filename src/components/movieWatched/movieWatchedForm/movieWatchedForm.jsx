
import { useState } from 'react';

const EMPTY_FORM = {
    filmId: '',
    dateVisionnage: new Date().getFullYear()
};

function MovieWatchedForm({ films, onAdd }) {

    const [form, setForm] = useState(EMPTY_FORM);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        const film = films.find((f) => f.id === form.filmId);

        onAdd({
            id: crypto.randomUUID(),
            filmId: form.filmId,
            titre: film.titre,
            realisateur: film.realisateur,
            dateSortie: film.dateSortie,
            dateVisionnage: Number(form.dateVisionnage)
        });

        setForm(EMPTY_FORM);
    }

    const isValid = form.filmId !== '';

    return (
        <form className="travel-form" onSubmit={handleSubmit}>

            <label htmlFor="filmId">Film regardé</label>

            <select
                id="filmId"
                name="filmId"
                value={form.filmId}
                onChange={handleChange}
            >
                <option value="">— Choisir un film —</option>

                {films.map((film) => (
                    <option key={film.id} value={film.id}>
                        {film.titre} ({film.dateSortie})
                    </option>
                ))}

            </select>

            <label htmlFor="dateVisionnage">Année de visionnage</label>

            <input
                id="dateVisionnage"
                name="dateVisionnage"
                type="number"
                min="1950"
                max={new Date().getFullYear()}
                value={form.dateVisionnage}
                onChange={handleChange}
            />

            <button type="submit" className="btn" disabled={!isValid}>
                Ajouter au carnet
            </button>

        </form>
    );
}

export default MovieWatchedForm;
