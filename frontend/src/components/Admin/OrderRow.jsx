import React from 'react';
import { format } from 'date-fns';
import { FaEye, FaCheck, FaTruck, FaTimes } from 'react-icons/fa';

const OrderRow = ({ order, onUpdateStatus, onViewDetails }) => {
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

  const statusOptions = ['Pending', 'Confirmed', 'Processing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  return (
    <tr>
      <td style={{ padding: '15px' }}>
        #{order._id.slice(-8).toUpperCase()}
      </td>
      <td style={{ padding: '15px' }}>
        {order.user?.name || order.user?.mobileNumber || 'N/A'}
      </td>
      <td style={{ padding: '15px' }}>
        {format(new Date(order.createdAt), 'dd MMM yyyy')}
      </td>
      <td style={{ padding: '15px' }}>
        ₹{order.totalAmount}
      </td>
      <td style={{ padding: '15px' }}>
        <select
          value={order.orderStatus}
          onChange={(e) => onUpdateStatus(order._id, e.target.value)}
          style={{
            padding: '5px 10px',
            borderRadius: '4px',
            border: `2px solid ${getStatusColor(order.orderStatus)}`,
            background: 'white',
            color: getStatusColor(order.orderStatus),
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          {statusOptions.map(status => (
            <option key={status} value={status} style={{ color: getStatusColor(status) }}>
              {status}
            </option>
          ))}
        </select>
      </td>
      <td style={{ padding: '15px' }}>
        <span style={{
          background: order.paymentStatus === 'Completed' ? '#4CAF50' : '#FFA000',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          {order.paymentStatus}
        </span>
      </td>
      <td style={{ padding: '15px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => onViewDetails(order)}
            style={{
              background: 'none',
              border: 'none',
              color: '#2196F3',
              cursor: 'pointer',
              fontSize: '18px'
            }}
            title="View Details"
          >
            <FaEye />
          </button>
          {order.orderStatus === 'Pending' && (
            <button
              onClick={() => onUpdateStatus(order._id, 'Confirmed')}
              style={{
                background: 'none',
                border: 'none',
                color: '#4CAF50',
                cursor: 'pointer',
                fontSize: '18px'
              }}
              title="Confirm Order"
            >
              <FaCheck />
            </button>
          )}
          {order.orderStatus === 'Confirmed' && (
            <button
              onClick={() => onUpdateStatus(order._id, 'Out for Delivery')}
              style={{
                background: 'none',
                border: 'none',
                color: '#FF9800',
                cursor: 'pointer',
                fontSize: '18px'
              }}
              title="Start Delivery"
            >
              <FaTruck />
            </button>
          )}
          {order.orderStatus !== 'Delivered' && order.orderStatus !== 'Cancelled' && (
            <button
              onClick={() => onUpdateStatus(order._id, 'Cancelled')}
              style={{
                background: 'none',
                border: 'none',
                color: '#F44336',
                cursor: 'pointer',
                fontSize: '18px'
              }}
              title="Cancel Order"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default OrderRow;
