import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../features/favorites/favoritesSlice';

const Card = ({ card }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);
  const isFavorite = favorites.includes(card.id);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFavorite(card.id));
    } else {
      dispatch(addFavorite(card.id));
    }
  };

  return (
    <Link to={`/card/${card.id}`} className="block">
      <div className="card">
        <div className="card-image-wrap">
          <img
            src={card.images.small}
            alt={card.name}
            className="card-img"
          />
          <button
            onClick={handleFavorite}
            className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
          <span className="hp-pill">HP {card.hp || 'N/A'}</span>
        </div>

        <div className="card-content">
          <h3 className="card-title">{card.name}</h3>
          <div className="card-meta">
            <span className="badge type-badge">{card.types?.[0] || 'Unknown'}</span>
            <span className="badge rarity-badge">{card.rarity || 'N/A'}</span>
          </div>
          <div className="card-stats">
            <div className="stat-item">
              <span className="stat-label">Type</span>
              <span className="stat-value">{card.types?.join(', ') || 'N/A'}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Set</span>
              <span className="stat-value">{card.set?.name || 'Unknown'}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;