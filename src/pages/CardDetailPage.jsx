import { useParams } from 'react-router-dom';
import { useGetCardByIdQuery } from '../api/pokemonApi';

const CardDetailPage = () => {
  const { id } = useParams();
  const { data: card, error, isLoading } = useGetCardByIdQuery(id);

  if (isLoading) {
    return (
      <div className="container page-content">
        <div className="detail-wrapper">
          <div className="detail-left">
            <div className="skeleton-shimmer" style={{width: '100%', paddingBottom: '140%', borderRadius: 'var(--radius-lg)'}} />
            <div className="skeleton-line skeleton-shimmer" style={{width: '60%', height: '1.1rem', margin: '0.85rem auto 0.5rem'}} />
            <div style={{display: 'flex', gap: '0.4rem', justifyContent: 'center'}}>
              <div className="skeleton-badge skeleton-shimmer" />
              <div className="skeleton-badge skeleton-shimmer" style={{width: '3.5rem'}} />
            </div>
          </div>
          <div className="detail-right">
            <div className="skeleton-line skeleton-shimmer" style={{width: '45%', height: '0.85rem', marginBottom: '0.65rem'}} />
            <div className="skeleton-shimmer" style={{width: '100%', height: '14rem', borderRadius: 'var(--radius-md)'}} />
            <div className="skeleton-line skeleton-shimmer" style={{width: '30%', height: '0.85rem', marginTop: '1.5rem', marginBottom: '0.65rem'}} />
            <div className="skeleton-shimmer" style={{width: '100%', height: '6rem', borderRadius: 'var(--radius-md)'}} />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page-content">
        <p className="text-red-500 text-lg">Error loading card: {error.message}</p>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="container page-content">
        <p className="text-gray-500 text-lg">Card not found</p>
      </div>
    );
  }

  return (
    <div className="container page-content">
      <div className="detail-wrapper">
        {/* Left: Image + Name */}
        <div className="detail-left">
          <img
            src={card.data.images.large}
            alt={card.data.name}
            className="detail-image"
          />
          <h2 className="detail-name">{card.data.name}</h2>
          <div className="detail-badges">
            {card.data.types?.map((t) => (
              <span key={t} className="detail-type-badge">{t}</span>
            ))}
            {card.data.rarity && (
              <span className="detail-rarity-badge">{card.data.rarity}</span>
            )}
          </div>
        </div>

        {/* Right: Details */}
        <div className="detail-right">
          <h3 className="detail-section-title">Card Information</h3>
          <table className="detail-table">
            <tbody>
              <tr>
                <th>HP</th>
                <td>{card.data.hp || 'N/A'}</td>
              </tr>
              <tr>
                <th>Type</th>
                <td>{card.data.types?.join(', ') || 'N/A'}</td>
              </tr>
              <tr>
                <th>Rarity</th>
                <td>{card.data.rarity || 'N/A'}</td>
              </tr>
              <tr>
                <th>Set</th>
                <td>{card.data.set?.name || 'Unknown'}</td>
              </tr>
              <tr>
                <th>Artist</th>
                <td>{card.data.artist || 'Unknown'}</td>
              </tr>
              <tr>
                <th>Supertype</th>
                <td>{card.data.supertype || 'N/A'}</td>
              </tr>
            </tbody>
          </table>

          {card.data.attacks && card.data.attacks.length > 0 && (
            <div className="detail-section">
              <h3 className="detail-section-title"> Attacks</h3>
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Damage</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {card.data.attacks.map((attack, index) => (
                    <tr key={index}>
                      <td className="font-semibold">{attack.name}</td>
                      <td>{attack.damage || '—'}</td>
                      <td className="detail-attack-text">{attack.text || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {card.data.weaknesses && card.data.weaknesses.length > 0 && (
            <div className="detail-section">
              <h3 className="detail-section-title"> Weaknesses</h3>
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {card.data.weaknesses.map((w, index) => (
                    <tr key={index}>
                      <td>{w.type}</td>
                      <td>{w.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {card.data.resistances && card.data.resistances.length > 0 && (
            <div className="detail-section">
              <h3 className="detail-section-title">🛡️ Resistances</h3>
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {card.data.resistances.map((r, index) => (
                    <tr key={index}>
                      <td>{r.type}</td>
                      <td>{r.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardDetailPage;