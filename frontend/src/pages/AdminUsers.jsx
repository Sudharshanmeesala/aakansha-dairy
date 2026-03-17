import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import Sidebar from '../components/Admin/Sidebar';
// Fixed import - split into separate lines to avoid any import issues
import { FaSearch } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { FaSpinner } from 'react-icons/fa';
import { FaExclamationTriangle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCustomers: 0,
    admins: 0,
    newToday: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  // Define fetchUsers with useCallback to prevent infinite loops
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('👥 Fetching users...');
      const response = await api.get('/users');
      console.log('✅ Users fetched:', response.data);
      setUsers(response.data || []);
    } catch (error) {
      console.error('❌ Failed to load users:', error);
      setError(error.message);
      if (error.response) {
        toast.error(`Error ${error.response.status}: ${error.response.data?.message || 'Failed to load users'}`);
      } else if (error.request) {
        toast.error('No response from server. Please check if backend is running.');
      } else {
        toast.error('Failed to load users');
      }
    } finally {
      setLoading(false);
    }
  }, []); // No dependencies needed

  // Define fetchUserStats with useCallback
  const fetchUserStats = useCallback(async () => {
    try {
      console.log('📊 Fetching user stats...');
      const response = await api.get('/users/stats');
      console.log('✅ User stats fetched:', response.data);
      setStats(response.data || {
        totalUsers: users.length,
        totalCustomers: users.filter(u => u.role === 'user').length,
        admins: users.filter(u => u.role === 'admin').length,
        newToday: 0
      });
    } catch (error) {
      console.error('❌ Failed to load user stats:', error);
      // Set default stats based on users array
      setStats({
        totalUsers: users.length,
        totalCustomers: users.filter(u => u.role === 'user').length,
        admins: users.filter(u => u.role === 'admin').length,
        newToday: 0
      });
    }
  }, [users]); // Depends on users

  // useEffect to fetch data on component mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]); // Only depends on fetchUsers

  // useEffect to fetch stats after users are loaded
  useEffect(() => {
    if (users.length > 0) {
      fetchUserStats();
    }
  }, [users, fetchUserStats]); // Depends on users and fetchUserStats

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(search.toLowerCase()) ||
    user.mobileNumber?.includes(search) ||
    user.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading && users.length === 0) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '30px', textAlign: 'center' }}>
          <FaSpinner className="spinner" size={40} color="#4CAF50" />
          <p style={{ marginTop: '20px' }}>Loading users...</p>
        </div>
      </div>
    );
  }

  if (error && users.length === 0) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '30px', textAlign: 'center' }}>
          <FaExclamationTriangle size={50} color="#F44336" />
          <h3 style={{ color: '#F44336', margin: '20px 0' }}>Error Loading Users</h3>
          <p>{error}</p>
          <button onClick={fetchUsers} className="btn btn-primary" style={{ marginTop: '20px' }}>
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
        <h1 style={{ marginBottom: '30px' }}>Manage Users</h1>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '32px', color: '#2196F3' }}>{stats.totalUsers}</h3>
            <p style={{ color: '#666' }}>Total Users</p>
          </div>
          <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '32px', color: '#4CAF50' }}>{stats.totalCustomers}</h3>
            <p style={{ color: '#666' }}>Customers</p>
          </div>
          <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '32px', color: '#FF9800' }}>{stats.admins}</h3>
            <p style={{ color: '#666' }}>Admins</p>
          </div>
          <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '32px', color: '#9C27B0' }}>{stats.newToday}</h3>
            <p style={{ color: '#666' }}>New Today</p>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{ marginBottom: '20px', position: 'relative' }}>
          <input
            type="text"
            placeholder="Search users by name, mobile or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 20px',
              paddingLeft: '45px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          />
          <FaSearch style={{
            position: 'absolute',
            left: '15px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#999'
          }} />
        </div>

        {/* Users Grid */}
        {filteredUsers.length === 0 ? (
          <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
            <h3>No users found</h3>
            <p style={{ color: '#666' }}>
              {search ? 'Try adjusting your search' : 'No users available'}
            </p>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '20px' 
          }}>
            {filteredUsers.map(user => (
              <div key={user._id} className="card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: user.role === 'admin' ? '#FF9800' : '#4CAF50',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '20px',
                    fontWeight: 'bold'
                  }}>
                    {user.name ? user.name.charAt(0).toUpperCase() : <FaUser />}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>{user.name || 'Not provided'}</h3>
                    <p style={{ color: '#666', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <FaPhone size={12} /> {user.mobileNumber}
                    </p>
                  </div>
                </div>

                {user.address?.street && (
                  <div style={{
                    padding: '10px',
                    background: '#f5f5f5',
                    borderRadius: '5px',
                    fontSize: '14px',
                    color: '#666',
                    display: 'flex',
                    gap: '10px',
                    marginBottom: '15px'
                  }}>
                    <FaMapMarkerAlt style={{ marginTop: '3px', color: '#FF9800' }} />
                    <div>
                      {user.address.street}<br />
                      {user.address.city}, {user.address.state} - {user.address.pincode}
                    </div>
                  </div>
                )}

                <div style={{
                  marginTop: '15px',
                  paddingTop: '15px',
                  borderTop: '1px solid #eee',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '14px',
                  color: '#999'
                }}>
                  <span>Joined: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                  <span style={{
                    background: user.role === 'admin' ? '#FF9800' : '#4CAF50',
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    textTransform: 'capitalize'
                  }}>
                    {user.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;