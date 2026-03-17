import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Milk',
    price: '',
    unit: 'Liter',
    description: '',
    stock: '',
    isAvailable: true
  });

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.price || !formData.stock) {
      toast.error('Please fill all required fields');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      background: 'white',
      padding: '30px',
      borderRadius: 'var(--border-radius)',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
      width: '90%',
      maxWidth: '500px',
      zIndex: 1000
    }}>
      <h3 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>
        {product ? 'Edit Product' : 'Add New Product'}
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name *</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              className="form-control"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="Milk">Milk</option>
              <option value="Ghee">Ghee</option>
              <option value="Curd">Curd</option>
              <option value="Paneer">Paneer</option>
              <option value="Butter">Butter</option>
            </select>
          </div>

          <div className="form-group">
            <label>Unit *</label>
            <select
              name="unit"
              className="form-control"
              value={formData.unit}
              onChange={handleChange}
              required
            >
              <option value="Liter">Liter</option>
              <option value="Kg">Kg</option>
              <option value="500ml">500ml</option>
              <option value="250gm">250gm</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div className="form-group">
            <label>Price (₹) *</label>
            <input
              type="number"
              name="price"
              className="form-control"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label>Stock *</label>
            <input
              type="number"
              name="stock"
              className="form-control"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="3"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="checkbox"
            name="isAvailable"
            checked={formData.isAvailable}
            onChange={handleChange}
            id="isAvailable"
          />
          <label htmlFor="isAvailable" style={{ margin: 0 }}>Product Available for Sale</label>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            {product ? 'Update Product' : 'Add Product'}
          </button>
          <button type="button" className="btn btn-outline" onClick={onCancel} style={{ flex: 1 }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
