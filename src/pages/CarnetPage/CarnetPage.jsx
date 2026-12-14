
import MovieWatchedForm from '../../components/movieWatched/movieWatchedForm/movieWatchedForm';
import MovieWatchedList from '../../components/movieWatched/movieWatchedList/movieWatchedList';
import './CarnetPage.css';

function CarnetPage({
  films,
  watchedMovies,
  onAddMovie,
  onRemoveMovie,
}) {
  return (
    <main>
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

export default CarnetPage;
