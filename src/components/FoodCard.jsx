import { Link } from 'react-router';

function FoodCard({ item, onAddToCart }) {
  return (
    <div className="food-card">
      <div className="food-icon">{item.icon}</div>
      <h3>{item.name}</h3>
      <p className="category">{item.category}</p>
      <p className="price">${item.price.toFixed(2)}</p>

      {/* sold out */}
      {!item.available && <p className="sold-out">Sold Out</p>}

      <div className="card-actions">
        <Link to={`/menu/${item.id}`} className="details-link">
          View details
        </Link>
        <button
          onClick={() => onAddToCart(item)}
          disabled={!item.available}
          className="btn-primary"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;
