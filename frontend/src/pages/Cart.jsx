import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaTrash, FaPlus, FaMinus, FaShoppingCart, FaRupeeSign } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getCartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <FaShoppingCart size={80} color="#ccc" />
        <h2 style={{ margin: '20px 0' }}>Your cart is empty</h2>
        <p style={{ color: '#666', marginBottom: '30px' }}>
          Looks like you haven't added any products to your cart yet
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/products')}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px' }}>Shopping Cart ({getCartCount()} items)</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Cart Items */}
        <div>
          {cartItems.map(item => (
            <div key={item._id} className="card" style={{ marginBottom: '20px', padding: '20px' }}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <img 
                  src={item.image || `/images/${item.category.toLowerCase()}-product.jpg`}
                  alt={item.name}
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
                />
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>{item.name}</h3>
                      <p style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>
                        {item.category} - {item.unit}
                      </p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      style={{ background: 'none', border: 'none', color: '#F44336', cursor: 'pointer' }}
                    >
                      <FaTrash />
                    </button>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        style={{
                          width: '30px',
                          height: '30px',
                          border: '1px solid #ddd',
                          background: 'white',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        <FaMinus size={12} />
                      </button>
                      <span style={{ fontSize: '16px', fontWeight: '600' }}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        style={{
                          width: '30px',
                          height: '30px',
                          border: '1px solid #ddd',
                          background: 'white',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', fontSize: '18px', fontWeight: '600' }}>
                      <FaRupeeSign size={14} />
                      {item.price * item.quantity}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <div className="card" style={{ padding: '30px', position: 'sticky', top: '100px' }}>
            <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Subtotal ({getCartCount()} items)</span>
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <FaRupeeSign size={12} />
                  {getCartTotal()}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Delivery Charges</span>
                <span style={{ color: '#4CAF50' }}>Free</span>
              </div>
            </div>

            <div style={{
              borderTop: '2px solid #eee',
              paddingTop: '20px',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
                <span>Total</span>
                <span style={{ display: 'flex', alignItems: 'center', color: 'var(--primary-color)' }}>
                  <FaRupeeSign size={14} />
                  {getCartTotal()}
                </span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="btn btn-primary"
              style={{ width: '100%', padding: '15px', fontSize: '16px' }}
            >
              Proceed to Checkout
            </button>

            <button 
              onClick={() => navigate('/products')}
              className="btn btn-outline"
              style={{ width: '100%', marginTop: '10px' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
