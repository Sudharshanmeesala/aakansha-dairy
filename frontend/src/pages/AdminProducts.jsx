import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Sidebar from '../components/Admin/Sidebar';
import ProductForm from '../components/Admin/ProductForm';
import { FaEdit, FaTrash, FaPlus, FaSearch, FaSpinner } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      console.log('📦 Fetching products for admin...');
      const response = await api.get('/products');
      console.log('✅ Products fetched:', response.data);
      setProducts(response.data || []);
    } catch (error) {
      console.error('❌ Failed to load products:', error);
      if (error.response) {
        toast.error(`Error ${error.response.status}: ${error.response.data?.message || 'Failed to load products'}`);
      } else if (error.request) {
        toast.error('No response from server. Please check if backend is running.');
      } else {
        toast.error('Failed to load products');
      }
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (productData) => {
    try {
      console.log('➕ Adding product:', productData);
      const response = await api.post('/products', productData);
      console.log('✅ Product added:', response.data);
      toast.success('Product added successfully');
      setShowForm(false);
      fetchProducts();
      return true;
    } catch (error) {
      console.error('❌ Failed to add product:', error);
      if (error.response) {
        toast.error(error.response.data?.message || 'Failed to add product');
      } else {
        toast.error('Failed to add product');
      }
      return false;
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      console.log('✏️ Updating product:', productData);
      const response = await api.put(`/products/${editingProduct._id}`, productData);
      console.log('✅ Product updated:', response.data);
      toast.success('Product updated successfully');
      setShowForm(false);
      setEditingProduct(null);
      fetchProducts();
      return true;
    } catch (error) {
      console.error('❌ Failed to update product:', error);
      if (error.response) {
        toast.error(error.response.data?.message || 'Failed to update product');
      } else {
        toast.error('Failed to update product');
      }
      return false;
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      console.log('🗑️ Deleting product:', productId);
      const response = await api.delete(`/products/${productId}`);
      console.log('✅ Product deleted:', response.data);
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (error) {
      console.error('❌ Failed to delete product:', error);
      if (error.response) {
        toast.error(error.response.data?.message || 'Failed to delete product');
      } else {
        toast.error('Failed to delete product');
      }
    }
  };

  const filteredProducts = products.filter(product =>
    product.name?.toLowerCase().includes(search.toLowerCase()) ||
    product.category?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '30px', textAlign: 'center' }}>
          <FaSpinner className="spinner" size={40} color="#4CAF50" />
          <p style={{ marginTop: '20px' }}>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      
      <div style={{ flex: 1, padding: '30px', background: '#f5f5f5' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1>Manage Products</h1>
            <p style={{ color: '#666' }}>Total products: {products.length}</p>
          </div>
          <button onClick={() => setShowForm(true)} className="btn btn-primary">
            <FaPlus /> Add New Product
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ marginBottom: '20px', position: 'relative' }}>
          <input
            type="text"
            placeholder="Search products by name or category..."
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

        {/* Products Table */}
        {filteredProducts.length === 0 ? (
          <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
            <h3>No products found</h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              {search ? 'Try adjusting your search' : 'Click "Add New Product" to create your first product'}
            </p>
            {!search && (
              <button onClick={() => setShowForm(true)} className="btn btn-primary">
                <FaPlus /> Add New Product
              </button>
            )}
          </div>
        ) : (
          <div className="card" style={{ overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Image</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Category</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Price</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Unit</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Stock</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => (
                  <tr key={product._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '15px' }}>
                      <img 
                        src={product.image || `/images/${product.category?.toLowerCase() || 'product'}-product.jpg`}
                        alt={product.name}
                        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }}
                        onError={(e) => {
                          e.target.src = '/images/product-placeholder.jpg';
                        }}
                      />
                    </td>
                    <td style={{ padding: '15px', fontWeight: '500' }}>{product.name}</td>
                    <td style={{ padding: '15px' }}>{product.category}</td>
                    <td style={{ padding: '15px' }}>₹{product.price}</td>
                    <td style={{ padding: '15px' }}>{product.unit}</td>
                    <td style={{ padding: '15px' }}>
                      <span style={{
                        color: product.stock > 10 ? 'green' : product.stock > 0 ? 'orange' : 'red',
                        fontWeight: '600'
                      }}>
                        {product.stock}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <span style={{
                        background: product.isAvailable ? '#4CAF50' : '#F44336',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px'
                      }}>
                        {product.isAvailable ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <button
                        onClick={() => {
                          setEditingProduct(product);
                          setShowForm(true);
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#2196F3',
                          cursor: 'pointer',
                          marginRight: '10px',
                          fontSize: '16px'
                        }}
                        title="Edit"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product._id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#F44336',
                          cursor: 'pointer',
                          fontSize: '16px'
                        }}
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Product Form Modal */}
        {showForm && (
          <>
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 999
            }} onClick={() => {
              setShowForm(false);
              setEditingProduct(null);
            }} />
            <ProductForm
              product={editingProduct}
              onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
              onCancel={() => {
                setShowForm(false);
                setEditingProduct(null);
              }}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;