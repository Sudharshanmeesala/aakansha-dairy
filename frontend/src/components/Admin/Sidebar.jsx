import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaBox, FaShoppingBag, FaUsers, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();

  const menuItems = [
    { path: '/admin', icon: <FaHome />, label: 'Dashboard' },
    { path: '/admin/products', icon: <FaBox />, label: 'Products' },
    { path: '/admin/orders', icon: <FaShoppingBag />, label: 'Orders' },
    { path: '/admin/users', icon: <FaUsers />, label: 'Users' },
    { path: '/admin/settings', icon: <FaCog />, label: 'Settings' },
  ];

  return (
    <div style={{
      width: '250px',
      background: 'white',
      boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
      height: '100vh',
      position: 'sticky',
      top: '0',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
        <img src="/images/logo.png" alt="Aakansha Dairy" style={{ width: '100%', maxWidth: '150px', margin: '0 auto', display: 'block' }} />
        <h3 style={{ textAlign: 'center', marginTop: '10px', color: 'var(--primary-color)' }}>Admin Panel</h3>
      </div>

      <nav style={{ flex: 1, padding: '20px 0' }}>
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 20px',
              color: isActive ? 'var(--primary-color)' : '#666',
              background: isActive ? '#e8f5e9' : 'transparent',
              borderLeft: isActive ? '4px solid var(--primary-color)' : '4px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            })}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '20px', borderTop: '1px solid #eee' }}>
        <button
          onClick={logout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 20px',
            width: '100%',
            border: 'none',
            background: 'none',
            color: '#F44336',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
