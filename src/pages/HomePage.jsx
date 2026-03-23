import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetCardsQuery } from '../api/pokemonApi';
import CardGrid from '../components/CardGrid';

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
      <div className="page-heading">
        <h1>Pokémon TCG Cards</h1>
        <p>Created By: Erica Melanio</p>
      </div>
      <CardGrid cards={data?.data} loading={isLoading} error={error} />
      {data && data.totalCount > 20 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn btn-primary"
          >
            ← Previous
          </button>
          <span className="page-indicator">Page {currentPage}</span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={!data.data || data.data.length < 20}
            className="btn btn-primary"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;