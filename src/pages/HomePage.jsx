import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetCardsQuery } from '../api/pokemonApi';
import CardGrid from '../components/CardGrid';
import SearchBar from '../components/SearchBar';

const HomePage = () => {
  const [searchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const q = searchParams.get('q') || '';
  const type = searchParams.get('type') || '';
  const rarity = searchParams.get('rarity') || '';
  const cardType = searchParams.get('cardType') || '';

  const queryParts = [];
  if (q) queryParts.push(q);
  if (type) queryParts.push(`types:${type}`);
  if (rarity) queryParts.push(`rarity:"${rarity}"`);
  if (cardType) queryParts.push(`supertype:${cardType}`);

  const query = queryParts.join(' ');

  const { data, error, isLoading } = useGetCardsQuery({
    q: query,
    page: currentPage,
    pageSize: 20,
  });

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <div className="container page-content">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-2" style={{color: '#5abbf2'}}>Pokémon TCG Cards</h1>
        <p style={{color: '#a0b8d4'}}>Browse and search thousands of Pokémon trading cards</p>
      </div>
      <SearchBar />
      <CardGrid cards={data?.data} loading={isLoading} error={error} />
      {data && data.totalCount > 20 && (
        <div className="flex justify-center mt-8 space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn btn-primary disabled:bg-gray-300"
          >
            ⬅️ Previous
          </button>
          <div className="flex items-center px-4 py-2 bg-gray-100 rounded">
            <span className="text-sm font-medium">Page {currentPage}</span>
          </div>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={!data.data || data.data.length < 20}
            className="btn btn-primary disabled:bg-gray-300"
          >
            Next ➡️
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;