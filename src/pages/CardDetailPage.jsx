import { useParams } from 'react-router-dom';
import { useGetCardByIdQuery } from '../api/pokemonApi';

const CardDetailPage = () => {
  const { id } = useParams();
  const { data: card, error, isLoading } = useGetCardByIdQuery(id);

  if (isLoading) {
    return (
      <div className="container page-content">
        <div className="bg-gray-200 rounded-lg h-96 animate-pulse"></div>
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
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🔍 Card Details</h1>
          <p className="text-gray-600">Detailed information about this Pokémon card</p>
        </div>
        <div className="card-detail mb-6">
          <div className="md:flex">
            <div className="md:w-1/3 p-6 text-center">
              <img
                src={card.data.images.large}
                alt={card.data.name}
                className=""
              />
            </div>
            <div className="md:w-2/3 p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{card.data.name}</h2>

              <table className="w-full text-left border border-blue-300 bg-white/5 mb-6">
                <tbody>
                  <tr className="border-b border-blue-300">
                    <th className="px-3 py-2 font-medium text-gray-200">HP</th>
                    <td className="px-3 py-2 text-gray-100">{card.data.hp || 'N/A'}</td>
                  </tr>
                  <tr className="border-b border-blue-300">
                    <th className="px-3 py-2 font-medium text-gray-200">Type</th>
                    <td className="px-3 py-2 text-gray-100">{card.data.types?.join(', ') || 'N/A'}</td>
                  </tr>
                  <tr className="border-b border-blue-300">
                    <th className="px-3 py-2 font-medium text-gray-200">Rarity</th>
                    <td className="px-3 py-2 text-gray-100">{card.data.rarity || 'N/A'}</td>
                  </tr>
                  <tr className="border-b border-blue-300">
                    <th className="px-3 py-2 font-medium text-gray-200">Set</th>
                    <td className="px-3 py-2 text-gray-100">{card.data.set?.name || 'Unknown'}</td>
                  </tr>
                  <tr>
                    <th className="px-3 py-2 font-medium text-gray-200">Attacks</th>
                    <td className="px-3 py-2 text-gray-100">{card.data.attacks?.length || 0}</td>
                  </tr>
                </tbody>
              </table>

              {card.data.attacks && card.data.attacks.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">⚔️ Attacks</h3>
                  <div className="space-y-3">
                    {card.data.attacks.map((attack, index) => (
                      <div key={index} className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                        <div className="font-semibold text-gray-800 mb-1">{attack.name}</div>
                        <div className="text-sm text-gray-600 mb-2">{attack.text}</div>
                        <div className="text-sm font-medium text-blue-600">💪 Damage: {attack.damage || 'N/A'}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {card.data.weaknesses && card.data.weaknesses.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">😰 Weaknesses</h3>
                  <div className="flex flex-wrap gap-2">
                    {card.data.weaknesses.map((weakness, index) => (
                      <div key={index} className="bg-red-50 px-3 py-2 rounded-lg border border-red-200">
                        <span className="font-medium text-red-700">{weakness.type}:</span>
                        <span className="ml-1 text-red-600">{weakness.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetailPage;