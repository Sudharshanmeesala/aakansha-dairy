import React, { useState } from 'react';
import { FaRupeeSign, FaCalendar, FaMapMarkerAlt, FaSpinner } from 'react-icons/fa'; // Changed FaIndianRupeeSign to FaRupeeSign
import { format } from 'date-fns';
import api from '../../services/api';
import toast from 'react-hot-toast';

const OrderSummary = ({ order, onOrderUpdated }) => {
  const [cancelling, setCancelling] = useState(false);

  const getStatusColor = (status) => {
    const colors = {
      'Pending': '#FFA000',
      'Confirmed': '#2196F3',
      'Processing': '#7B1FA2',
      'Out for Delivery': '#FF9800',
      'Delivered': '#4CAF50',
      'Cancelled': '#F44336'
    };
    return colors[status] || '#666';
  };

  const handleCancelOrder = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    setCancelling(true);
    
    try {
      console.log('🔄 Cancelling order:', order._id);
      const response = await api.put(`/orders/${order._id}/cancel`);
      
      console.log('✅ Order cancelled:', response.data);
      toast.success('Order cancelled successfully');
      
      if (onOrderUpdated) {
        onOrderUpdated();
      }
    } catch (error) {
      console.error('❌ Cancel failed:', error);
      
      if (error.response) {
        toast.error(error.response.data?.message || 'Failed to cancel order');
      } else if (error.request) {
        toast.error('No response from server');
      } else {
        toast.error('Failed to cancel order');
      }
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '20px' }}>
      <div style={{ 
        padding: '20px', 
        borderBottom: '1px solid #eee',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#f8f9fa',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div>
          <h4 style={{ marginBottom: '5px' }}>Order #{order._id.slice(-8).toUpperCase()}</h4>
          <p style={{ color: 'var(--text-light)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaCalendar />
            {format(new Date(order.createdAt), 'dd MMM yyyy, hh:mm a')}
          </p>
        </div>
        <span style={{
          background: getStatusColor(order.orderStatus),
          color: 'white',
          padding: '6px 12px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          {order.orderStatus}
        </span>
      </div>

      <div style={{ padding: '20px' }}>
        {order.products && order.products.map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
            paddingBottom: '10px',
            borderBottom: index < order.products.length - 1 ? '1px dashed #eee' : 'none'
          }}>
            <div>
              <span style={{ fontWeight: '600' }}>{item.product?.name || 'Product'}</span>
              <span style={{ color: 'var(--text-light)', marginLeft: '10px' }}>
                x {item.quantity}
              </span>
            </div>
            <span style={{ display: 'flex', alignItems: 'center' }}>
              <FaRupeeSign size={12} /> {/* Changed to FaRupeeSign */}
              {item.price * item.quantity}
            </span>
          </div>
        ))}

        <div style={{
          marginTop: '15px',
          paddingTop: '15px',
          borderTop: '2px solid #eee',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontWeight: '700',
          fontSize: '18px'
        }}>
          <span>Total Amount</span>
          <span style={{ display: 'flex', alignItems: 'center', color: '#4CAF50' }}>
            <FaRupeeSign size={14} /> {/* Changed to FaRupeeSign */}
            {order.totalAmount}
          </span>
        </div>

        <div style={{ marginTop: '15px', color: 'var(--text-light)', fontSize: '14px' }}>
          <p style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
            <FaMapMarkerAlt />
            {order.deliveryAddress?.street}, {order.deliveryAddress?.city} - {order.deliveryAddress?.pincode}
          </p>
          <p style={{ marginBottom: '5px' }}>
            Delivery: {format(new Date(order.deliveryDate), 'dd MMM yyyy')} ({order.deliverySlot})
          </p>
          <p>
            Payment: {order.paymentMethod} ({order.paymentStatus})
          </p>
        </div>

        {order.orderStatus === 'Pending' && (
          <button 
            onClick={handleCancelOrder}
            disabled={cancelling}
            className="btn btn-outline" 
            style={{ 
              marginTop: '15px', 
              width: '100%', 
              color: '#F44336', 
              borderColor: '#F44336',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            {cancelling ? (
              <>
                <FaSpinner className="spinner" /> Cancelling...
              </>
            ) : (
              'Cancel Order'
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;