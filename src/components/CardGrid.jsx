import Card from './Card';

const CardGrid = ({ cards, loading, error }) => {
  if (loading) {
    return (
      <div className="grid gap-2" style={{gridTemplateColumns: 'repeat(3, 1fr)'}}>
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="bg-gray-200 rounded-lg h-72 animate-pulse"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 text-lg">Error loading cards: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-2" style={{gridTemplateColumns: 'repeat(3, 1fr)'}}>
      {cards?.slice(0, 9).map((card) => (
        <Card key={card.id} card={card} />
      ))}
    </div>
  );
};

export default CardGrid;