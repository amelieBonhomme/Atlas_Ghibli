import FilmsGrid from '../components/FilmsGrid/FilmsGrid';
import LieuSelect from '../components/LieuSelect';
import MovieWatchedForm from '../components/movieWatched/movieWatchedForm/movieWatchedForm';
import MovieWatchedList from '../components/movieWatched/movieWatchedList/movieWatchedList';

function FilmListPage({
  selectedLieu, onLieuChange,
  recherche, onRechercheChange,
  films, filmsVisibles, isLoading, error,
  favorites, onToggleFavorite,
  watchedMovies, onAddMovie, onRemoveMovie,
  lieux,
}) {
  return (
    <main>
      <LieuSelect
        lieux={lieux}
        value={selectedLieu}
        onChange={onLieuChange}
      />

      <input
        type="search"
        placeholder="Rechercher un film"
        aria-label="Rechercher un film"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />

      <FilmsGrid
        films={filmsVisibles}
        isLoading={isLoading}
        error={error}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />

      <section className="movie-watched">
        <h2>Carnet de visionnage</h2>

        <div className="movie-watched-cols">
          <MovieWatchedForm
            films={films}
            onAdd={onAddMovie}
          />

          <MovieWatchedList
            trips={watchedMovies}
            onRemove={onRemoveMovie}
          />
        </div>
      </section>
    </main>
  );
}

export default FilmListPage;