
import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import Header from './components/Header/Header';
import FilmListPage from './pages/FilmListPage';
import FilmPage from './pages/FilmPage/FilmPage';
import NotFoundPage from './pages/NotFoundPage';
import CarnetPage from './pages/CarnetPage/CarnetPage';
import { API_URL, getFilms, getLieux } from './GhibliApi';

// Minuscules et sans accents, pour que « meen » trouve « Saint-Méen ».
function normaliser(texte) {
    return texte.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function App() {

    const [favorites, setFavorites] = useState([]);
    const [watchedMovies, setWatchedMovies] = useState([]);
    const [films, setFilms] = useState([]);
    const [lieux, setLieux] = useState([]);
    const [selectedLieu, setSelectedLieu] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [recherche, setRecherche] = useState('');

    const terme = normaliser(recherche.trim());
    const filmsVisibles = films.filter((f) =>
            normaliser(f.titre).includes(terme)
        )
        .filter((film) =>
            selectedLieu === '' ||
            lieux.find((l) => l.id === selectedLieu)
                ?.films.includes(film.url)
        );

    useEffect(() => {
        document.title = `Ghibli - ${favorites.length} favoris`;
    }, [favorites]);

    useEffect(() => {
        let ignore = false;
        async function loadData() {
            
            try {
                setIsLoading(true);
                setError(null);

                const responseFilms = await fetch(`${API_URL}/films`);
                if (!responseFilms.ok) {
                    throw new Error(`Erreur serveur films : ${responseFilms.status}`);
                }
                const dataFilms = await responseFilms.json();

  
                const responseLieux = await fetch(`${API_URL}/locations`);
                if (!responseLieux.ok) {
                    throw new Error(`Erreur serveur lieux : ${responseLieux.status}`);
                }
                const dataLieux = await responseLieux.json();

                if (!ignore) {
                    setFilms(dataFilms.map(getFilms));
                    setLieux(dataLieux.map(getLieux));
                }
            } catch (err) {
                if (!ignore) setError(err.message);

            } finally {
                if (!ignore) setIsLoading(false);
            }


        }
        loadData();
        return () => {ignore = true;};
    }, []);

    let favoriteFilms = 0;
    favorites.forEach(c => {
        favoriteFilms += c.film;
    });

    function toggleFavorite(film) {
        setFavorites((prev) =>
            prev.some((f) => f.id === film.id)
                ? prev.filter((f) => f.id !== film.id)
                : [...prev, film]
        );
    }

    function handleLieuChange(id) {
        setSelectedLieu(id);
        setRecherche('');
    }

    function addMovie(movie) {
        setWatchedMovies((prev) => [...prev, movie]);
    }

    function removeMovie(id) {
        setWatchedMovies((prev) => prev.filter((movie) => movie.id !== id)
        );
    }

    return (
        <>
            <Header titre="Studio Ghibli"
                sousTitre={`${films.length} films à découvrir`}
                countFavorites={favorites.length}
            />

            <Routes>
                <Route path="/" element={<Navigate to="/films" replace />} />
                <Route path="/films">
                    <Route index element={
                        <FilmListPage
                            selectedLieu={selectedLieu}
                            onLieuChange={handleLieuChange}
                            recherche={recherche}
                            onRechercheChange={setRecherche}
                            films={films}
                            filmsVisibles={filmsVisibles}
                            lieux={lieux}
                            isLoading={isLoading}
                            error={error}
                            favorites={favorites}
                            onToggleFavorite={toggleFavorite}
                            watchedMovies={watchedMovies}
                            onAddMovie={addMovie}
                            onRemoveMovie={removeMovie}
                        />
                    } />
                    <Route path=":id" element={
                        <FilmPage
                            favorites={favorites}
                            onToggleFavorite={toggleFavorite}
                            watchedMovies={watchedMovies}
                        />
                    } />
                </Route>
                <Route path="/carnet" element={
                    <CarnetPage
                        films={films}
                        watchedMovies={watchedMovies}
                        onAddMovie={addMovie}
                        onRemoveMovie={removeMovie}
                    />
                } />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
}

export default App;
