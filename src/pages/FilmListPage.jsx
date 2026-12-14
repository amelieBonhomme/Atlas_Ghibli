
import FilmsGrid from '../components/FilmsGrid/FilmsGrid';
import LieuSelect from '../components/LieuSelect';

function FilmListPage({
  selectedLieu, onLieuChange,
  recherche, onRechercheChange,
  filmsVisibles, isLoading, error,
  favorites, onToggleFavorite,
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
    </main>
  );
}

export default FilmListPage;
