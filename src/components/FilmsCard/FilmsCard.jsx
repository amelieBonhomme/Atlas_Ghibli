
import './FilmsCard.css';
import { Link } from 'react-router-dom';

function FilmsCard({ id, titre, image, banniere, description, realisateur, dateSortie, duree, note, isFavorite, onToggleFavorite }) {

    return (
        <article className="card">

            <button
                type="button"
                className={isFavorite ? 'fav fav-on' : 'fav'}
                onClick={onToggleFavorite}
            >
                {isFavorite ? '★' : '☆'}
            </button>

            <div className="card-body">

                <img
                    src={image}
                    alt={titre}
                    className="film-image"
                />

                <h2>
                    <Link to={`/films/${id}`} className="card-link">
                        {titre}
                    </Link>
                </h2>

                <p>{description}</p>

                <div className="film-infos">
                    <span>Réalisateur : {realisateur}</span>
                    <span>Date de sortie :  {dateSortie}</span>
                    <span>Durée : {duree} min</span>
                    <span>Note : {note}/100</span>
                </div>

            </div>
        </article>
    );
}

export default FilmsCard;
