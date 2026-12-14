
import { NavLink } from 'react-router-dom';
import './Header.css';

function Header({ titre, sousTitre, countFavorites }) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-title">
          <h1>{titre}</h1>
          <p>{sousTitre}</p>
        </div>

        <span className="fav-count">
          ★ {countFavorites} {countFavorites > 1 ? 'favoris' : 'favori'}
        </span>
      </div>

      <nav className="navbar">
        <NavLink
          to="/films"
          end
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Films
        </NavLink>

        <NavLink
          to="/carnet"
          className="nav-link"
        >
          Carnet de visionnage
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
