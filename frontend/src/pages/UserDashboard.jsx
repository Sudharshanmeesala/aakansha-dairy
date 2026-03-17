import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import OrderSummary from '../components/User/OrderSummary';
import { FaBox, FaEdit } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const { user, token, updateProfile } = useAuth();
  const { cartItems } = useCart(); // Remove clearCart
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');
  const [editing, setEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    address: user?.address || {
      street: '',
      city: '',
      state: '',
      pincode: ''
    }
  });
  const navigate = useNavigate();

  const fetchOrders = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/orders/my-orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]); // Remove fetchOrders from dependency array or add it

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    const success = await updateProfile(profileForm);
    if (success) {
      setEditing(false);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    if (!user?.address?.street) {
      setActiveTab('profile');
      toast.error('Please complete your profile first');
      return;
    }
    navigate('/checkout');
  };

  const stats = {
    totalOrders: orders.length,
    deliveredOrders: orders.filter(o => o.orderStatus === 'Delivered').length,
    pendingOrders: orders.filter(o => ['Pending', 'Confirmed', 'Processing'].includes(o.orderStatus)).length,
    cancelledOrders: orders.filter(o => o.orderStatus === 'Cancelled').length
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '32px' }}>Welcome, {user?.name || 'Guest'}!</h1>
        <p style={{ color: 'var(--text-light)' }}>Manage your orders and profile</p>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <FaBox size={30} color="var(--primary-color)" />
          <h3 style={{ fontSize: '28px', margin: '10px 0' }}>{stats.totalOrders}</h3>
          <p>Total Orders</p>
        </div>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <FaBox size={30} color="#4CAF50" />
          <h3 style={{ fontSize: '28px', margin: '10px 0' }}>{stats.deliveredOrders}</h3>
          <p>Delivered</p>
        </div>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <FaBox size={30} color="#FF9800" />
          <h3 style={{ fontSize: '28px', margin: '10px 0' }}>{stats.pendingOrders}</h3>
          <p>Pending</p>
        </div>
        <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
          <FaBox size={30} color="#F44336" />
          <h3 style={{ fontSize: '28px', margin: '10px 0' }}>{stats.cancelledOrders}</h3>
          <p>Cancelled</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '2px solid #eee' }}>
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            padding: '10px 20px',
            border: 'none',
            background: 'none',
            borderBottom: activeTab === 'orders' ? '3px solid var(--primary-color)' : 'none',
            color: activeTab === 'orders' ? 'var(--primary-color)' : '#666',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          My Orders
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          style={{
            padding: '10px 20px',
            border: 'none',
            background: 'none',
            borderBottom: activeTab === 'profile' ? '3px solid var(--primary-color)' : 'none',
            color: activeTab === 'profile' ? 'var(--primary-color)' : '#666',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Profile
        </button>
        {cartItems.length > 0 && (
          <button
            onClick={() => setActiveTab('cart')}
            style={{
              padding: '10px 20px',
              border: 'none',
              background: 'none',
              borderBottom: activeTab === 'cart' ? '3px solid var(--primary-color)' : 'none',
              color: activeTab === 'cart' ? 'var(--primary-color)' : '#666',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Cart ({cartItems.length})
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'orders' && (
          <div>
            {loading ? (
              <p>Loading orders...</p>
            ) : orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <h3>No orders yet</h3>
                <p>Start shopping to place your first order!</p>
                <button className="btn btn-primary" onClick={() => navigate('/products')}>
                  Browse Products
                </button>
              </div>
            ) : (
              orders.map(order => <OrderSummary key={order._id} order={order} />)
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="card" style={{ padding: '30px', maxWidth: '600px', margin: '0 auto' }}>
            {editing ? (
              <form onSubmit={handleProfileUpdate}>
                <h3 style={{ marginBottom: '20px' }}>Edit Profile</h3>
                
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Street Address</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profileForm.address.street}
                    onChange={(e) => setProfileForm({
                      ...profileForm, 
                      address: {...profileForm.address, street: e.target.value}
                    })}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileForm.address.city}
                      onChange={(e) => setProfileForm({
                        ...profileForm, 
                        address: {...profileForm.address, city: e.target.value}
                      })}
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileForm.address.state}
                      onChange={(e) => setProfileForm({
                        ...profileForm, 
                        address: {...profileForm.address, state: e.target.value}
                      })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profileForm.address.pincode}
                    onChange={(e) => setProfileForm({
                      ...profileForm, 
                      address: {...profileForm.address, pincode: e.target.value}
                    })}
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                  <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3>Profile Information</h3>
                  <button onClick={() => setEditing(true)} className="btn btn-outline" style={{ padding: '8px 16px' }}>
                    <FaEdit /> Edit
                  </button>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ fontWeight: '600', color: '#666' }}>Mobile Number</label>
                  <p style={{ fontSize: '18px' }}>{user?.mobileNumber}</p>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ fontWeight: '600', color: '#666' }}>Name</label>
                  <p>{user?.name || 'Not provided'}</p>
                </div>

                <div>
                  <label style={{ fontWeight: '600', color: '#666' }}>Delivery Address</label>
                  {user?.address?.street ? (
                    <p>
                      {user.address.street}<br />
                      {user.address.city}, {user.address.state} - {user.address.pincode}
                    </p>
                  ) : (
                    <p style={{ color: '#999' }}>No address provided</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'cart' && (
          <div className="card" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px' }}>Your Cart ({cartItems.length} items)</h3>
            
            {cartItems.map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: '1px solid #eee'
              }}>
                <div>
                  <span style={{ fontWeight: '600' }}>{item.name}</span>
                  <span style={{ color: '#666', marginLeft: '10px' }}>x {item.quantity}</span>
                </div>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <div style={{
              marginTop: '20px',
              paddingTop: '20px',
              borderTop: '2px solid #eee',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '20px',
              fontWeight: '700'
            }}>
              <span>Total</span>
              <span>₹{cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
            </div>

            <button 
              onClick={handleCheckout}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '20px' }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
