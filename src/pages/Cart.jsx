import { useState } from 'react';
import { Link } from 'react-router';

function Cart({ cart, onUpdateQty, onRemoveItem, onClearCart }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  // Derived total price (not stored in separate state)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validation checks
    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!/^\d{9,10}$/.test(phone.trim())) {
      newErrors.phone = 'Phone must be 9 to 10 digits.';
    }
    if (!pickupTime) {
      newErrors.pickupTime = 'Please select a pickup time.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Valid order
    setErrors({});
    setSubmittedOrder({ name: name.trim(), time: pickupTime });
    onClearCart();
    setName('');
    setPhone('');
    setPickupTime('');
  };

  // Check for successful order BEFORE checking empty cart
  if (submittedOrder) {
    return (
      <div className="cart-page">
        <div className="success-box">
          <h2>Thank you, {submittedOrder.name}! Your order will be ready at {submittedOrder.time}.</h2>
          <Link to="/menu" className="details-link">Order more items</Link>
        </div>
      </div>
    );
  }

  // Empty cart view
  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your cart is empty</h2>
        <Link to="/menu" className="details-link">Go to Menu</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Order Cart</h2>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div>
              <strong>{item.icon} {item.name}</strong> (${item.price.toFixed(2)} each)
            </div>
            <div className="cart-controls">
              <button onClick={() => onUpdateQty(item.id, -1)}>−</button>
              <span className="qty">{item.qty}</span>
              <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
              <span className="subtotal">
                Subtotal: ${(item.price * item.qty).toFixed(2)}
              </span>
              <button onClick={() => onRemoveItem(item.id)} className="btn-remove">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <h3 className="total-price">Total: ${totalPrice.toFixed(2)}</h3>

      {/* Control order form with field errors */}
      <form onSubmit={handleSubmit} className="order-form">
        <h3>Pickup Details</h3>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="012345678"
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label>Pickup Time:</label>
          <select
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          >
            <option value="">-- Select time --</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
          </select>
          {errors.pickupTime && <p className="error-text">{errors.pickupTime}</p>}
        </div>
        <button type="submit" className="btn-primary">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Cart;
