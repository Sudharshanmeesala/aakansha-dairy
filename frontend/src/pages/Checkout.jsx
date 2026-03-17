import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import { FaRupeeSign, FaMapMarkerAlt, FaCalendar, FaSpinner } from 'react-icons/fa'; // Changed FaIndianRupeeSign to FaRupeeSign
import toast from 'react-hot-toast';

const Checkout = () => {
  const { user, isAuthenticated } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    pincode: user?.address?.pincode || ''
  });

  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliverySlot, setDeliverySlot] = useState('Morning (6-8 AM)');
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  const deliverySlots = [
    'Morning (6-8 AM)',
    'Late Morning (8-10 AM)',
    'Afternoon (4-6 PM)'
  ];

  // Generate next 7 days for delivery
  const getNextDays = () => {
    const dates = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  // Redirect if not authenticated or cart empty
  React.useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
    } else if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      navigate('/products');
    }
  }, [isAuthenticated, cartItems, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate address
    if (!deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.state || !deliveryAddress.pincode) {
      toast.error('Please fill complete delivery address');
      return;
    }

    if (!deliveryDate) {
      toast.error('Please select delivery date');
      return;
    }

    setLoading(true);

    try {
      // Prepare order data
      const orderData = {
        products: cartItems.map(item => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: getCartTotal(),
        deliveryAddress,
        deliveryDate,
        deliverySlot,
        paymentMethod
      };

      console.log('📦 Placing order:', orderData);

      // Make API call
      const response = await api.post('/orders', orderData);

      console.log('✅ Order placed:', response.data);

      if (response.data) {
        toast.success('Order placed successfully!');
        clearCart();
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('❌ Order failed:', error);
      
      if (error.response) {
        toast.error(error.response.data?.message || 'Failed to place order');
      } else if (error.request) {
        toast.error('No response from server. Please try again.');
      } else {
        toast.error('Failed to place order');
      }
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart before checkout</p>
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/products')}
          style={{ marginTop: '20px' }}
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '30px' }}>Checkout</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleSubmit}>
            {/* Delivery Address */}
            <div className="card" style={{ padding: '30px', marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaMapMarkerAlt /> Delivery Address
              </h3>
              
              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  className="form-control"
                  value={deliveryAddress.street}
                  onChange={(e) => setDeliveryAddress({...deliveryAddress, street: e.target.value})}
                  required
                  placeholder="House number, street name"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={deliveryAddress.city}
                    onChange={(e) => setDeliveryAddress({...deliveryAddress, city: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={deliveryAddress.state}
                    onChange={(e) => setDeliveryAddress({...deliveryAddress, state: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  className="form-control"
                  value={deliveryAddress.pincode}
                  onChange={(e) => setDeliveryAddress({...deliveryAddress, pincode: e.target.value})}
                  pattern="[0-9]{6}"
                  maxLength="6"
                  required
                  placeholder="6-digit pincode"
                />
              </div>
            </div>

            {/* Delivery Schedule */}
            <div className="card" style={{ padding: '30px', marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaCalendar /> Delivery Schedule
              </h3>

              <div className="form-group">
                <label>Delivery Date *</label>
                <select
                  className="form-control"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  required
                >
                  <option value="">Select delivery date</option>
                  {getNextDays().map(date => (
                    <option key={date} value={date}>
                      {new Date(date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Delivery Slot *</label>
                <select
                  className="form-control"
                  value={deliverySlot}
                  onChange={(e) => setDeliverySlot(e.target.value)}
                  required
                >
                  {deliverySlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card" style={{ padding: '30px', marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '20px' }}>Payment Method</h3>

              <div style={{ display: 'flex', gap: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="radio"
                    name="payment"
                    value="Cash"
                    checked={paymentMethod === 'Cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="radio"
                    name="payment"
                    value="Online"
                    checked={paymentMethod === 'Online'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Online Payment
                </label>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ 
                width: '100%', 
                padding: '15px', 
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <FaSpinner className="spinner" /> Placing Order...
                </>
              ) : (
                'Place Order'
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card" style={{ padding: '30px', position: 'sticky', top: '100px' }}>
            <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>

            {cartItems.map(item => (
              <div key={item._id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '15px',
                paddingBottom: '15px',
                borderBottom: '1px solid #eee'
              }}>
                <div>
                  <span style={{ fontWeight: '600' }}>{item.name}</span>
                  <span style={{ color: '#666', marginLeft: '10px' }}>x {item.quantity}</span>
                </div>
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <FaRupeeSign size={12} /> {/* Changed to FaRupeeSign */}
                  {item.price * item.quantity}
                </span>
              </div>
            ))}

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '20px',
              paddingTop: '20px',
              borderTop: '2px solid #eee',
              fontSize: '20px',
              fontWeight: 'bold'
            }}>
              <span>Total</span>
              <span style={{ display: 'flex', alignItems: 'center', color: '#4CAF50' }}>
                <FaRupeeSign size={14} /> {/* Changed to FaRupeeSign */}
                {getCartTotal()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;