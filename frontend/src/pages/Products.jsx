import React, { useState, useEffect } from 'react';
import { productService } from '../services/products';
import ProductCard from '../components/User/ProductCard';
import { FaFilter, FaSpinner } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', 'Milk', 'Ghee', 'Curd', 'Paneer', 'Butter'];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      console.log('🔄 Fetching products...');
      const data = await productService.getAllProducts();
      console.log('✅ Products received:', data);
      setProducts(data);
    } catch (error) {
      console.error('❌ Failed to load products:', error);
      toast.error('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = filter === 'All' || product.category === filter;
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
                         (product.description && product.description.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '60px 20px',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <FaSpinner className="spinner" size={40} color="#4CAF50" />
        <p style={{ marginTop: '20px', fontSize: '18px', color: '#666' }}>
          Loading delicious products...
        </p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '42px', marginBottom: '10px' }}>Our Products</h1>
        <p style={{ fontSize: '18px', color: 'var(--text-light)' }}>
          Fresh from our farm to your table
        </p>
      </div>

      {/* Filters */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '8px 16px',
                border: 'none',
                background: filter === cat ? '#4CAF50' : '#f0f0f0',
                color: filter === cat ? 'white' : '#333',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'all 0.3s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: '10px 20px',
              paddingLeft: '40px',
              border: '1px solid #ddd',
              borderRadius: '25px',
              width: '250px',
              fontSize: '14px'
            }}
          />
          <FaFilter style={{
            position: 'absolute',
            left: '15px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#999',
            fontSize: '14px'
          }} />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          background: '#f9f9f9',
          borderRadius: '10px'
        }}>
          <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>No products found</h3>
          <p style={{ color: '#666' }}>
            Try adjusting your filters or search term
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '30px'
        }}>
          {filteredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;