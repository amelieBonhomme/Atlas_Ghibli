
import { useEffect, useState } from 'react';

const API_URL = 'https://ghibliapi.vercel.app';

function LieuSelect({ value, onChange }) {

    const [lieux, setLieux] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {

        fetch(`${API_URL}/locations`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Le serveur a répondu ${response.status}`);
                }

                return response.json();
            })
            .then(setLieux)
            .catch((err) => setError(err.message));

    }, []);

    return (
        <div className="filter">

            <label htmlFor="lieu">Lieu</label>

            <select
                id="lieu"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={lieux.length === 0}
            >

                <option value="">
                    Tous les lieux
                </option>

                {lieux.map((l) => (

                    <option key={l.id} value={l.id}>
                        {l.name}
                    </option>

                ))}

            </select>

            {error && (
                <span className="filter-error">
                    Liste indisponible ({error})
                </span>
            )}

        </div>
    );
}

export default LieuSelect;
