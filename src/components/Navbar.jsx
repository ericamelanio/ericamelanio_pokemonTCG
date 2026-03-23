import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="text-xl font-bold flex items-center gap-2">
          <span style={{backgroundColor: '#f5a623', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold'}}>P</span>
          Pokédex TCG
        </Link>
        <div className="flex space-x-6 items-center">
          <Link to="/" className="flex items-center gap-1 hover:text-blue-300">
            Browse
          </Link>
          <Link to="/favorites" className="flex items-center gap-1 hover:text-blue-300">
            ❤️ Favorites
          </Link>
          <button style={{fontSize: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: '#fff'}}>
            ☀️
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;