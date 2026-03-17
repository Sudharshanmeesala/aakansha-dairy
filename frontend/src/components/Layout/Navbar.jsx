import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { FaShoppingCart, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          <img src="/images/logo.png" alt="Aakansha Dairy" />
          <span>Aakansha Dairy</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About Us</Link>
          
          {isAuthenticated ? (
            <>
              {isAdmin ? (
                <>
                  <Link to="/admin">Dashboard</Link>
                  <Link to="/admin/products">Manage Products</Link>
                  <Link to="/admin/orders">Orders</Link>
                </>
              ) : (
                <>
                  <Link to="/dashboard">My Dashboard</Link>
                  <Link to="/cart" className="cart-icon">
                    <FaShoppingCart size={20} />
                    {cartItems.length > 0 && (
                      <span className="cart-badge">{cartItems.length}</span>
                    )}
                  </Link>
                </>
              )}
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '8px 16px' }}>
                <FaSignOutAlt style={{ marginRight: '5px' }} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '8px 24px' }}>
              <FaUser style={{ marginRight: '5px' }} /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;