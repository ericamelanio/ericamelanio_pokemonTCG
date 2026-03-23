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
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2"> My Favorite Cards</h1>
        <p className="text-gray-600">Your personal collection of favorite Pokémon cards</p>
      </div>
      {favoriteIds.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🤍</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No favorites yet</h3>
          <p className="text-gray-500">
            Start exploring cards and add them to your favorites by clicking the heart button!
          </p>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <p className="text-gray-600">
              Showing {data?.data?.length || 0} favorite cards
            </p>
          </div>
          <CardGrid cards={data?.data} loading={isLoading} error={error} />
        </>
      )}
    </div>
  );
};

export default FavoritesPage;