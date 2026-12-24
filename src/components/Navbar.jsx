import { NavLink } from 'react-router';

function Navbar({ totalItems }) {
  const getLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? 'bold' : 'normal',
    color: isActive ? '#d97706' : '#1f2937',
    textDecoration: isActive ? 'underline' : 'none',
    marginRight: '1.5rem',
  });

  return (
    <nav className="navbar">
      <div className="nav-brand">Campus Cafe</div>
      <div className="nav-links">
        <NavLink to="/" style={getLinkStyle} end>
          Home
        </NavLink>
        <NavLink to="/menu" style={getLinkStyle}>
          Menu
        </NavLink>
        <NavLink to="/cart" style={getLinkStyle}>
          Cart {totalItems > 0 && <span className="cart-badge">({totalItems})</span>}
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
