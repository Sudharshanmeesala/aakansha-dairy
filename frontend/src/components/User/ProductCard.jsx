import React from 'react';
import { useCart } from '../../context/CartContext';
import { FaShoppingCart, FaRupeeSign } from 'react-icons/fa'; // Changed FaIndianRupeeSign to FaRupeeSign
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <img 
        src={product.image || `/images/${product.category.toLowerCase()}-product.jpg`} 
        alt={product.name}
        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      />
      <div style={{ padding: '20px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600' }}>{product.name}</h3>
          <span style={{ 
            background: 'var(--primary-light)', 
            color: 'white', 
            padding: '4px 8px', 
            borderRadius: '4px',
            fontSize: '12px'
          }}>
            {product.category}
          </span>
        </div>
        
        <p style={{ color: 'var(--text-light)', marginBottom: '15px', fontSize: '14px' }}>
          {product.description || `Fresh ${product.category.toLowerCase()} from our farm`}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaRupeeSign size={16} /> {/* Changed to FaRupeeSign */}
            <span style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary-color)' }}>
              {product.price}
            </span>
            <span style={{ color: 'var(--text-light)', fontSize: '14px' }}>/{product.unit}</span>
          </div>
          <span style={{ 
            color: product.stock > 0 ? 'green' : 'red',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
          </span>
        </div>

        <button 
          onClick={handleAddToCart}
          className="btn btn-primary"
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          disabled={product.stock === 0}
        >
          <FaShoppingCart />
          {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;