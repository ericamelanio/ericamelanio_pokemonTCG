import Card from './Card';

const CardGrid = ({ cards, loading, error }) => {
  if (loading) {
    return (
      <div className="card-grid">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-card-image skeleton-shimmer" />
            <div className="skeleton-card-body">
              <div className="skeleton-line skeleton-shimmer" style={{width: '70%', height: '0.9rem'}} />
              <div className="skeleton-row">
                <div className="skeleton-badge skeleton-shimmer" />
                <div className="skeleton-badge skeleton-shimmer" style={{width: '3.5rem'}} />
              </div>
              
              <div className="skeleton-stats">
                <div className="skeleton-stat skeleton-shimmer" />
                <div className="skeleton-stat skeleton-shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state">
        <p style={{color: 'var(--danger)'}}>Error loading cards: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {cards?.slice(0, 9).map((card) => (
        <Card key={card.id} card={card} />
      ))}
    </div>
  );
};

export default CardGrid;