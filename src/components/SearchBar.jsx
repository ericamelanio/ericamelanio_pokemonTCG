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
    <div className="nav-filters">
      <div className="nav-filter-search">
        <input
          type="text"
          placeholder="Search cards by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="nav-filter-input"
        />
      </div>
      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
        className="nav-filter-select"
      >
        <option value="">All Pokemon Types</option>
        {types.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>
      <select
        value={selectedCardType}
        onChange={(e) => setSelectedCardType(e.target.value)}
        className="nav-filter-select"
      >
        <option value="">All Card Categories</option>
        {cardTypes.map((cardType) => (
          <option key={cardType} value={cardType}>{cardType}</option>
        ))}
      </select>
      <select
        value={selectedRarity}
        onChange={(e) => setSelectedRarity(e.target.value)}
        className="nav-filter-select"
      >
        <option value="">All Rarities</option>
        {rarities.map((rarity) => (
          <option key={rarity} value={rarity}>{rarity}</option>
        ))}
      </select>
      <select className="nav-filter-select">
        <option value="">Sort: Newest</option>
        <option value="">Popular</option>
        <option value="">Price: Low → High</option>
        <option value="">Price: High → Low</option>
      </select>
    </div>
  );
};

export default SearchBar;