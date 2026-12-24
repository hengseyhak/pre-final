import { useState } from 'react';
import { menu } from '../data/menu';
import FoodCard from '../components/FoodCard';

function Menu({ onAddToCart }) {
  const [search, setSearch] = useState('');

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="menu-page">
      <div className='menu-header'>
        <h2>Campus Caf Menu</h2>
        <input
          type="text"
          placeholder="Search food or drink..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>
      {filteredMenu.length === 0 ? (
        <p className="empty-message">No food found</p>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
