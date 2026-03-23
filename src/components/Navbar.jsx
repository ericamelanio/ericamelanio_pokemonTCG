import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import erikaLogo from '../assets/Erika_anime_Journeys.jpg';

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    if (searchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen]);

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <div className="container">
          <Link to="/" className="nav-brand">
            <img src={erikaLogo} alt="Logo" className="nav-brand-icon" />
            Pokémon TCG Cards
          </Link>
          <div className="nav-links">
            <Link to="/">Browse</Link>
            <Link to="/favorites"> Favorites</Link>
            <button
              className={`nav-search-toggle ${searchOpen ? 'active' : ''}`}
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
            >
              Search
            </button>
          </div>
        </div>
      </div>
      <div className={`navbar-search-dropdown ${searchOpen ? 'open' : ''}`} ref={dropdownRef}>
        <div className="container">
          <SearchBar />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;