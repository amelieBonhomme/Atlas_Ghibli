
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './FilmPage.css';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import { API_URL, getFilms, getPersonnages} from '../../GhibliApi';

function FilmPage({ favorites = [], onToggleFavorite }) {
  // :code dans l'URL /communes/:code
  const { id } = useParams();
  const [personnages, setPersonnages] = useState([]);
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  
  useEffect(() => {
      let ignore = false;

      async function loadFilm() {
          try {
              setIsLoading(true);
              setError(null);

              const responseFilm = await fetch(`${API_URL}/films/${id}`);
              if (responseFilm.status === 404) {
                throw new Error(`Aucune film ne porte l'id' ${code}.`);
              }
              if (!responseFilm.ok) {
                  throw new Error(`Erreur serveur : ${responseFilm.status}`);
              }

              const dataFilm = await responseFilm.json();
              const film = getFilms(dataFilm);

              const responsePersonnages = await fetch(`${API_URL}/people`);

              if (responsePersonnages.status === 404) {
                throw new Error(`Aucune personnage trouvé.`);
              }
              if (!responsePersonnages.ok) {
                  throw new Error(`Erreur serveur : ${responsePersonnages.status}`);
              }

              const dataPersonnages = await responsePersonnages.json();
              const tousLesPersonnages = dataPersonnages.map(getPersonnages);

              const personnagesDuFilm = tousLesPersonnages.filter((personnage) =>
                  personnage.films.includes(film.url)
              );

              if (!ignore) {
                  setDetails(film);
                  setPersonnages(personnagesDuFilm);
              }

          } catch (err) {
              if (!ignore) setError(err.message);

          } finally {
              if (!ignore) setIsLoading(false);
          }
      }

      loadFilm();

      return () => { ignore = true;};
  }, [id]);


  return (
    <main className="film-page">
      <Link to="/films" className="back">
        ← Retour aux films
      </Link>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <FilmDetails 
          details={details}
          personnages={personnages}
          isFavorite={favorites.some((f) => f.id === details.id)}
          onToggleFavorite={() => onToggleFavorite(details)}
        />
      )}
    </main>
  );
}

function FilmDetails({ details, personnages, isFavorite, onToggleFavorite }) {
  return (
    <article className="card film-detail">
      <button
        type="button"
        className={isFavorite ? 'fav fav-on' : 'fav'}
        onClick={onToggleFavorite}
        aria-label={
          isFavorite
            ? 'Retirer des favoris'
            : 'Ajouter aux favoris'
        }
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <div className="card-body">
        <div className="film-header">
          {details.image && (
            <img
              src={details.image}
              alt={`Affiche de ${details.titre}`}
              className="film-poster"
            />
          )}
          <div>
            <h1>{details.titre}</h1>
            {details.titreOriginal && (
              <p className="original-title">
                {details.titreOriginal}
              </p>
            )}
            <span className="badge">
              {details.dateSortie}
            </span>
          </div>
        </div>
        <h3>Synopsis</h3>
        <p>{details.description}</p>
        <h3>Informations sur le film</h3>
        <dl className="facts">
          <dt>Réalisateur</dt>
          <dd>{details.realisateur || 'Non renseigné'}</dd>
          <dt>Producteur</dt>
          <dd>{details.producteur || 'Non renseigné'}</dd>
          <dt>Date de sortie</dt>
          <dd>{details.dateSortie || 'Non renseignée'}</dd>
          <dt>Durée</dt>
          <dd>
            {details.duree
              ? `${details.duree} minutes`
              : 'Non renseignée'}
          </dd>
          <dt>Note Rotten Tomatoes</dt>
          <dd>
            {details.note
              ? `${details.note}/100`
              : 'Non renseignée'}
          </dd>
        </dl>
      </div>
      <section className="characters-section">
          <h3>Personnages du film</h3>

          {personnages.length > 0 ? (
              <div className="characters-list">
                  {personnages.map((personnage) => (
                      <article key={personnage.id} className="character-card">
                          <h4>{personnage.nom}</h4>

                          <p>
                              <strong>Genre :</strong> {personnage.genre || 'Inconnu'}
                          </p>

                          <p>
                              <strong>Âge :</strong> {personnage.age || 'Inconnu'}
                          </p>
                      </article>
                  ))}
              </div>
          ) : (
              <p>Aucun personnage renseigné pour ce film.</p>
          )}
      </section>
    </article>
    
  );
}

export default FilmPage;
