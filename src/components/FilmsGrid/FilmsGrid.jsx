
import FilmsCard from "../FilmsCard/FilmsCard";
import Loader from "../Loader";
import ErrorMessage from "../ErrorMessage";

function FilmsGrid({ films, isLoading, error, favorites, onToggleFavorite }) {

    if (isLoading) return <Loader />;
    if (error) return <ErrorMessage message={error} />;
    if (films.length === 0) return <p className="empty">Aucun film trouvé.</p>;

    return (
        <section className="grid">
            {films.map((film) => (
                <FilmsCard
                    key={film.id}
                    id={film.id}
                    titre={film.titre}
                    image={film.image}
                    banniere={film.banniere}
                    description={film.description}
                    realisateur={film.realisateur}
                    dateSortie={film.dateSortie}
                    duree={film.duree}
                    note={film.note}
                    isFavorite={favorites.some((f) => f.id === film.id)}
                    onToggleFavorite={() => onToggleFavorite(film)}
                />
            ))}
        </section>
    );
}

export default FilmsGrid;
