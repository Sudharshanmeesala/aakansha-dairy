import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Admin/Sidebar';
import toast from 'react-hot-toast';

// Import icons individually to avoid any import issues
import { FaBox } from 'react-icons/fa';
import { FaShoppingBag } from 'react-icons/fa';
import { FaUsers } from 'react-icons/fa';
import { FaRupeeSign } from 'react-icons/fa';
import { FaSpinner } from 'react-icons/fa';
import { FaClock } from 'react-icons/fa';
import { FaExclamationTriangle } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    todayOrders: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('📊 Fetching admin dashboard data...');
      
      // Fetch products - use admin endpoint to get all products
      const productsRes = await api.get('/products/admin/all');
      console.log('✅ Products fetched:', productsRes.data);
      
      // Fetch orders
      const ordersRes = await api.get('/orders/all');
      console.log('✅ Orders fetched:', ordersRes.data);
      
      // Fetch users
      const usersRes = await api.get('/users');
      console.log('✅ Users fetched:', usersRes.data);

      const orders = ordersRes.data || [];
      const today = new Date().toDateString();

      // Calculate stats
      const totalRevenue = orders
        .filter(o => o.orderStatus === 'Delivered')
        .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

      const todayOrders = orders.filter(o => 
        o.createdAt && new Date(o.createdAt).toDateString() === today
      ).length;

      const pendingOrders = orders.filter(o => 
        ['Pending', 'Confirmed', 'Processing'].includes(o.orderStatus)
      ).length;

      setStats({
        totalProducts: productsRes.data?.length || 0,
        totalOrders: orders.length,
        totalUsers: usersRes.data?.length || 0,
        totalRevenue,
        pendingOrders,
        todayOrders
      });

      setRecentOrders(orders.slice(0, 5));
      
    } catch (error) {
      console.error('❌ Failed to load dashboard data:', error);
      setError(error.message);
      
      if (error.response) {
        toast.error(`Error ${error.response.status}: ${error.response.data?.message || 'Failed to load data'}`);
      } else if (error.request) {
        toast.error('No response from server. Please check if backend is running.');
      } else {
        toast.error('Failed to load dashboard data');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '30px', textAlign: 'center' }}>
          <FaSpinner className="spinner" size={40} color="#4CAF50" />
          <p style={{ marginTop: '20px' }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '30px', textAlign: 'center' }}>
          <FaExclamationTriangle size={50} color="#F44336" />
          <h3 style={{ color: '#F44336', margin: '20px 0' }}>Error Loading Dashboard</h3>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="btn btn-primary" style={{ marginTop: '20px' }}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      
      <div style={{ flex: 1, padding: '30px', background: '#f5f5f5' }}>
        <h1 style={{ marginBottom: '30px' }}>Dashboard</h1>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              background: '#e3f2fd',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaBox size={30} color="#2196F3" />
            </div>
            <div>
              <p style={{ color: '#666', fontSize: '14px' }}>Total Products</p>
              <h2 style={{ fontSize: '28px' }}>{stats.totalProducts}</h2>
            </div>
          </div>

          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              background: '#e8f5e9',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaShoppingBag size={30} color="#4CAF50" />
            </div>
            <div>
              <p style={{ color: '#666', fontSize: '14px' }}>Total Orders</p>
              <h2 style={{ fontSize: '28px' }}>{stats.totalOrders}</h2>
            </div>
          </div>

          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              background: '#fff3e0',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaUsers size={30} color="#FF9800" />
            </div>
            <div>
              <p style={{ color: '#666', fontSize: '14px' }}>Total Users</p>
              <h2 style={{ fontSize: '28px' }}>{stats.totalUsers}</h2>
            </div>
          </div>

          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              background: '#e8f5e9',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaRupeeSign size={30} color="#4CAF50" />
            </div>
            <div>
              <p style={{ color: '#666', fontSize: '14px' }}>Total Revenue</p>
              <h2 style={{ fontSize: '28px' }}>₹{stats.totalRevenue}</h2>
            </div>
          </div>

          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              background: '#ffebee',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaClock size={30} color="#F44336" />
            </div>
            <div>
              <p style={{ color: '#666', fontSize: '14px' }}>Pending Orders</p>
              <h2 style={{ fontSize: '28px' }}>{stats.pendingOrders}</h2>
            </div>
          </div>

          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              background: '#e0f2f1',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FaShoppingBag size={30} color="#009688" />
            </div>
            <div>
              <p style={{ color: '#666', fontSize: '14px' }}>Today's Orders</p>
              <h2 style={{ fontSize: '28px' }}>{stats.todayOrders}</h2>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3>Recent Orders</h3>
            <Link to="/admin/orders" className="btn btn-outline" style={{ padding: '8px 16px' }}>
              View All
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>No orders found</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Order ID</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Customer</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Amount</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>#{order._id?.slice(-8).toUpperCase() || 'N/A'}</td>
                    <td style={{ padding: '12px' }}>{order.user?.name || order.user?.mobileNumber || 'N/A'}</td>
                    <td style={{ padding: '12px' }}>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</td>
                    <td style={{ padding: '12px' }}>₹{order.totalAmount || 0}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        background: order.orderStatus === 'Delivered' ? '#4CAF50' : 
                                   order.orderStatus === 'Cancelled' ? '#F44336' : '#FFA000',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px'
                      }}>
                        {order.orderStatus || 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;