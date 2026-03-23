import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const SearchBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [selectedRarity, setSelectedRarity] = useState(searchParams.get('rarity') || '');
  const [selectedCardType, setSelectedCardType] = useState(searchParams.get('cardType') || '');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const params = {};
      if (searchTerm) {
        params.q = `name:${searchTerm}`;
      }
      if (selectedType) {
        params.type = selectedType;
      }
      if (selectedRarity) {
        params.rarity = selectedRarity;
      }
      if (selectedCardType) {
        params.cardType = selectedCardType;
      }
      setSearchParams(params);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, selectedType, selectedRarity, selectedCardType, setSearchParams]);

  const types = ['Grass', 'Fire', 'Water', 'Lightning', 'Psychic', 'Fighting', 'Darkness', 'Metal', 'Fairy', 'Dragon', 'Colorless'];
  const rarities = ['Common', 'Uncommon', 'Rare', 'Rare Holo', 'Rare Ultra', 'Rare Secret', 'Rare Rainbow', 'Rare Shiny'];
  const cardTypes = ['Pokémon', 'Trainer', 'Energy'];

  return (
    <div className="search-container">
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          � Search cards by name, type, or rarity
        </label>
        <input
          type="text"
          placeholder="Search cards by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-input"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">        <div>
          <label className="block text-sm font-medium mb-2">
            Card Type
          </label>
          <select
            value={selectedCardType}
            onChange={(e) => setSelectedCardType(e.target.value)}
            className="form-select"
          >
            <option value="">All Types</option>
            {cardTypes.map((cardType) => (
              <option key={cardType} value={cardType}>
                {cardType}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Rarity
          </label>
          <select
            value={selectedRarity}
            onChange={(e) => setSelectedRarity(e.target.value)}
            className="form-select"
          >
            <option value="">All Rarities</option>
            {rarities.map((rarity) => (
              <option key={rarity} value={rarity}>
                {rarity}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Sort By
          </label>
          <select
            className="form-select"
          >
            <option value="">Newest</option>
            <option value="">Popular</option>
            <option value="">Price: Low to High</option>
            <option value="">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;