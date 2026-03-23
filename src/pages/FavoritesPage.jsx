import { useSelector } from 'react-redux';
import { useGetCardsQuery } from '../api/pokemonApi';
import CardGrid from '../components/CardGrid';

const FavoritesPage = () => {
  const favoriteIds = useSelector((state) => state.favorites.favorites);

  const { data, error, isLoading } = useGetCardsQuery({
    q: favoriteIds.length > 0 ? `id:${favoriteIds.join('|')}` : '',
  });

  return (
    <div className="container page-content">
      <div className="page-heading">
        <h1>My Favorite Cards</h1>
        <p>Your personal collection of favorite Pokémon cards</p>
      </div>
      {favoriteIds.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🤍</div>
          <h3>No favorites yet</h3>
          <p>Start exploring cards and add them to your favorites by clicking the heart button!</p>
        </div>
      ) : (
        <>
          <p style={{color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem'}}>
            Showing {data?.data?.length || 0} favorite cards
          </p>
          <CardGrid cards={data?.data} loading={isLoading} error={error} />
        </>
      )}
    </div>
  );
};

export default FavoritesPage;