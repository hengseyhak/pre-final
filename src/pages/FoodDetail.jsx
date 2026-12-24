import { useParams, Link } from 'react-router';
import { menu } from '../data/menu';

function FoodDetail({ onAddToCart }) {
  const { id } = useParams();
  const item = menu.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <div className="detail-page">
        <h2>Item not found</h2>
        <Link to="/menu">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-icon">{item.icon}</div>
      <h2>{item.name}</h2>
      <p>Category: {item.category}</p>
      <p>Price: ${item.price.toFixed(2)}</p>

      {/* Sold Out label */}
      {!item.available && <p className="sold-out">Sold Out</p>}

      <div className="detail-actions">
        <button
          onClick={() => onAddToCart(item)}
          disabled={!item.available}
          className="btn-primary"
        >
          Add to Cart
        </button>
        <Link to="/menu" className="details-link">
          Back to Menu
        </Link>
      </div>
    </div>
  );
}

export default FoodDetail;
