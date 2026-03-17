import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Remove Navigate
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import AdminUsers from './pages/AdminUsers';
import AdminSettings from './pages/AdminSettings';
import About from './pages/About';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import './App.css';

 
function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#4CAF50',
                  secondary: '#FFFAEE',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#F44336',
                  secondary: '#FFFAEE',
                },
              },
            }}
          />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="about" element={<About />} />
              <Route path="login" element={<Login />} />
              <Route path="cart" element={<Cart />} />
              
              {/* Protected User Routes */}
              <Route element={<PrivateRoute />}>
                <Route path="dashboard" element={<UserDashboard />} />
                <Route path="checkout" element={<Checkout />} />
              </Route>
              
              {/* Protected Admin Routes */}
              <Route element={<AdminRoute />}>
                <Route path="admin" element={<AdminDashboard />} />
                <Route path="admin/products" element={<AdminProducts />} />
                <Route path="admin/orders" element={<AdminOrders />} />
                <Route path="admin/users" element={<AdminUsers />} />
                <Route path="admin/settings" element={<AdminSettings />} />
              </Route>
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

