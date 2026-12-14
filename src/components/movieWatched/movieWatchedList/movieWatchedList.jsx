
import './movieWatchedList.css';

function MovieWatchedList({ trips, onRemove }) {

    return (
        <div className="movieWatchedList-list">

            <h3>
                {trips.length} {trips.length > 1 ? 'films regardés' : 'film regardé'}
            </h3>

            <ul>

                {trips.map((trip) => (

                    <li key={trip.id}>

                        <div>
                            <strong>{trip.titre}</strong>

                            <span className="meta">
                                {trip.realisateur} · {trip.dateSortie}
                            </span>
                        </div>

                        <button
                            type="button"
                            className="btn-link"
                            onClick={() => onRemove(trip.id)}
                        >
                            Supprimer
                        </button>

                    </li>

                ))}

            </ul>

        </div>
    );

}

export default MovieWatchedList;
