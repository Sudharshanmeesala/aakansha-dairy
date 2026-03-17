import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Sidebar from '../components/Admin/Sidebar';
import { FaStore, FaTruck, FaBell, FaSave, FaUndo, FaMapMarkerAlt, FaSpinner, FaExclamationTriangle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AdminSettings = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [settings, setSettings] = useState({
    storeName: 'Aakansha Dairy',
    storeEmail: 'admin@aakanshadairy.com',
    storePhone: '+91 98765 43210',
    address: {
      street: '123 Dairy Farm Road',
      city: 'Green Pastures',
      state: 'India',
      pincode: '500001'
    },
    deliveryHours: {
      start: '06:00',
      end: '22:00'
    },
    deliverySlots: [
      'Morning (6-8 AM)',
      'Late Morning (8-10 AM)',
      'Afternoon (4-6 PM)'
    ],
    maxDeliveryDays: 7,
    freeDeliveryThreshold: 500,
    deliveryCharge: 0,
    notifications: {
      email: true,
      sms: true,
      orderUpdates: true,
      promotions: false
    }
  });

  const [newSlot, setNewSlot] = useState('');

  // Fetch settings on component mount
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('⚙️ Fetching settings...');
      
      const response = await api.get('/settings');
      console.log('✅ Settings fetched:', response.data);
      
      if (response.data.success && response.data.settings) {
        setSettings(response.data.settings);
      }
    } catch (error) {
      console.error('❌ Failed to load settings:', error);
      setError(error.message);
      
      if (error.response) {
        toast.error(`Error ${error.response.status}: ${error.response.data?.message || 'Failed to load settings'}`);
      } else if (error.request) {
        toast.error('No response from server. Please check if backend is running.');
      } else {
        toast.error('Failed to load settings');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      console.log('💾 Saving settings:', settings);
      
      const response = await api.put('/settings', settings);
      
      console.log('✅ Settings saved:', response.data);
      
      if (response.data.success) {
        toast.success('Settings saved successfully');
        setSettings(response.data.settings);
      }
    } catch (error) {
      console.error('❌ Failed to save settings:', error);
      
      if (error.response) {
        toast.error(error.response.data?.message || 'Failed to save settings');
      } else if (error.request) {
        toast.error('No response from server');
      } else {
        toast.error('Failed to save settings');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Are you sure you want to reset all settings to default?')) {
      return;
    }

    try {
      setSaving(true);
      console.log('🔄 Resetting settings to default...');
      
      const response = await api.post('/settings/reset');
      
      console.log('✅ Settings reset:', response.data);
      
      if (response.data.success) {
        toast.success('Settings reset to default');
        setSettings(response.data.settings);
      }
    } catch (error) {
      console.error('❌ Failed to reset settings:', error);
      toast.error('Failed to reset settings');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSlot = () => {
    if (newSlot.trim()) {
      if (!settings.deliverySlots.includes(newSlot.trim())) {
        setSettings({
          ...settings,
          deliverySlots: [...settings.deliverySlots, newSlot.trim()]
        });
        setNewSlot('');
        toast.success('Delivery slot added');
      } else {
        toast.error('Slot already exists');
      }
    }
  };

  const handleRemoveSlot = (index) => {
    const newSlots = [...settings.deliverySlots];
    newSlots.splice(index, 1);
    setSettings({
      ...settings,
      deliverySlots: newSlots
    });
    toast.success('Delivery slot removed');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setSettings(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else if (name.startsWith('notifications.')) {
      const notificationKey = name.split('.')[1];
      setSettings(prev => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          [notificationKey]: checked
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '30px', textAlign: 'center' }}>
          <FaSpinner className="spinner" size={40} color="#4CAF50" />
          <p style={{ marginTop: '20px' }}>Loading settings...</p>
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
          <h3 style={{ color: '#F44336', margin: '20px 0' }}>Error Loading Settings</h3>
          <p>{error}</p>
          <button onClick={fetchSettings} className="btn btn-primary" style={{ marginTop: '20px' }}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      
      <div style={{ flex: 1, padding: '30px', background: '#f5f5f5', overflow: 'auto' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '30px',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <div>
            <h1 style={{ fontSize: '32px', marginBottom: '10px' }}>Settings</h1>
            <p style={{ color: '#666' }}>Configure your store settings</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={handleReset} 
              className="btn btn-outline"
              style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
              disabled={saving}
            >
              <FaUndo /> Reset
            </button>
            <button 
              onClick={handleSave} 
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
              disabled={saving}
            >
              {saving ? <FaSpinner className="spinner" /> : <FaSave />}
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '20px' }}>
          {/* Store Information */}
          <div className="card" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaStore /> Store Information
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div className="form-group">
                <label>Store Name</label>
                <input
                  type="text"
                  name="storeName"
                  className="form-control"
                  value={settings.storeName}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Store Email</label>
                <input
                  type="email"
                  name="storeEmail"
                  className="form-control"
                  value={settings.storeEmail}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Store Phone</label>
                <input
                  type="tel"
                  name="storePhone"
                  className="form-control"
                  value={settings.storePhone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <h4 style={{ margin: '20px 0 10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <FaMapMarkerAlt /> Store Address
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div className="form-group">
                <label>Street</label>
                <input
                  type="text"
                  name="address.street"
                  className="form-control"
                  value={settings.address.street}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="address.city"
                  className="form-control"
                  value={settings.address.city}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  name="address.state"
                  className="form-control"
                  value={settings.address.state}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Pincode</label>
                <input
                  type="text"
                  name="address.pincode"
                  className="form-control"
                  value={settings.address.pincode}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Delivery Settings */}
          <div className="card" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaTruck /> Delivery Settings
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div className="form-group">
                <label>Delivery Start Time</label>
                <input
                  type="time"
                  name="deliveryHours.start"
                  className="form-control"
                  value={settings.deliveryHours.start}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Delivery End Time</label>
                <input
                  type="time"
                  name="deliveryHours.end"
                  className="form-control"
                  value={settings.deliveryHours.end}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Max Delivery Days (Advance)</label>
                <input
                  type="number"
                  name="maxDeliveryDays"
                  className="form-control"
                  value={settings.maxDeliveryDays}
                  onChange={handleChange}
                  min="1"
                  max="30"
                />
              </div>
              <div className="form-group">
                <label>Free Delivery Threshold (₹)</label>
                <input
                  type="number"
                  name="freeDeliveryThreshold"
                  className="form-control"
                  value={settings.freeDeliveryThreshold}
                  onChange={handleChange}
                  min="0"
                />
              </div>
              <div className="form-group">
                <label>Delivery Charge (₹)</label>
                <input
                  type="number"
                  name="deliveryCharge"
                  className="form-control"
                  value={settings.deliveryCharge}
                  onChange={handleChange}
                  min="0"
                />
              </div>
            </div>

            <h4 style={{ margin: '20px 0 10px' }}>Delivery Slots</h4>
            <div style={{ marginBottom: '15px' }}>
              {settings.deliverySlots.map((slot, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '10px',
                  padding: '10px',
                  background: '#f5f5f5',
                  borderRadius: '5px'
                }}>
                  <span style={{ flex: 1 }}>{slot}</span>
                  <button
                    onClick={() => handleRemoveSlot(index)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#F44336',
                      cursor: 'pointer',
                      fontSize: '18px',
                      fontWeight: 'bold'
                    }}
                    title="Remove slot"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                className="form-control"
                placeholder="New delivery slot (e.g., Evening 6-8 PM)"
                value={newSlot}
                onChange={(e) => setNewSlot(e.target.value)}
              />
              <button onClick={handleAddSlot} className="btn btn-outline">
                Add Slot
              </button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="card" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaBell /> Notification Settings
            </h3>

            <div style={{ display: 'grid', gap: '15px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="notifications.email"
                  checked={settings.notifications.email}
                  onChange={handleChange}
                />
                Email Notifications
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="notifications.sms"
                  checked={settings.notifications.sms}
                  onChange={handleChange}
                />
                SMS Notifications
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="notifications.orderUpdates"
                  checked={settings.notifications.orderUpdates}
                  onChange={handleChange}
                />
                Order Updates
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="notifications.promotions"
                  checked={settings.notifications.promotions}
                  onChange={handleChange}
                />
                Promotional Updates
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;