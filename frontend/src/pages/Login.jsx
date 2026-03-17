import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [mode, setMode] = useState('user');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState('send');
  const [loading, setLoading] = useState(false);
  
  const { sendOTP, loginWithOTP, adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    
    // Validate mobile number
    if (!/^[0-9]{10}$/.test(mobileNumber)) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    
    try {
      console.log('Sending OTP to:', mobileNumber);
      const result = await sendOTP(mobileNumber);
      
      if (result) {
        setStep('verify');
        toast.success(`OTP sent to ${mobileNumber}`);
        
        // If result is a string (actual OTP), auto-fill it
        if (typeof result === 'string' && result.length === 6) {
          setOtp(result);
          
          // Show OTP in a prominent way
          toast.success(
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '14px', marginBottom: '5px' }}>🔐 Test OTP:</div>
              <div style={{ 
                fontSize: '32px', 
                fontWeight: 'bold',
                letterSpacing: '5px',
                color: '#2196F3'
              }}>
                {result}
              </div>
            </div>,
            { 
              duration: 15000,
              style: {
                background: '#e3f2fd',
                color: '#0d47a1',
                border: '2px solid #2196F3'
              }
            }
          );
        }
      }
    } catch (error) {
      console.error('Send OTP error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    
    if (!/^[0-9]{6}$/.test(otp)) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    
    try {
      console.log('Verifying OTP:', { mobileNumber, otp });
      const success = await loginWithOTP(mobileNumber, otp);
      
      if (success) {
        toast.success('Login successful!');
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Verify OTP error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    setLoading(true);
    
    try {
      console.log('Admin login attempt:', email);
      const success = await adminLogin(email, password);
      
      if (success) {
        toast.success('Admin login successful!');
        navigate('/admin');
      }
    } catch (error) {
      console.error('Admin login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 200px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '40px 20px',
      background: '#f5f5f5'
    }}>
      <div style={{ 
        maxWidth: '400px', 
        width: '100%', 
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        padding: '40px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <img 
            src="/images/logo.png" 
            alt="Aakansha Dairy" 
            style={{ height: '60px', marginBottom: '20px' }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/200x80/4CAF50/ffffff?text=Aakansha';
            }}
          />
          <h2 style={{ fontSize: '28px', marginBottom: '10px', color: '#333' }}>
            {mode === 'user' ? 'Welcome Back!' : 'Admin Login'}
          </h2>
          <p style={{ color: '#666' }}>
            {mode === 'user' 
              ? 'Login with your mobile number' 
              : 'Access admin dashboard'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
          <button
            onClick={() => {
              setMode('user');
              setStep('send');
              setMobileNumber('');
              setOtp('');
            }}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              background: mode === 'user' ? '#4CAF50' : '#f0f0f0',
              color: mode === 'user' ? 'white' : '#333',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            User Login
          </button>
          <button
            onClick={() => {
              setMode('admin');
              setEmail('');
              setPassword('');
            }}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              background: mode === 'admin' ? '#4CAF50' : '#f0f0f0',
              color: mode === 'admin' ? 'white' : '#333',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            Admin Login
          </button>
        </div>

        {mode === 'user' ? (
          step === 'send' ? (
            <form onSubmit={handleSendOTP}>
              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="mobile" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter 10-digit mobile number"
                  required
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '5px',
                    fontSize: '16px'
                  }}
                />
                <small style={{ color: '#666', display: 'block', marginTop: '5px' }}>
                  You will receive a 6-digit OTP
                </small>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: '#4CAF50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={mobileNumber}
                  disabled
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '5px',
                    fontSize: '16px',
                    background: '#f5f5f5'
                  }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  required
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '5px',
                    fontSize: '16px'
                  }}
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: '#4CAF50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  fontSize: '16px',
                  fontWeight: '600',
                  marginBottom: '10px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? 'Verifying...' : 'Verify & Login'}
              </button>
              <button
                type="button"
                onClick={() => setStep('send')}
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: 'white',
                  color: '#4CAF50',
                  border: '2px solid #4CAF50',
                  borderRadius: '5px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                Back
              </button>
            </form>
          )
        ) : (
          <form onSubmit={handleAdminLogin}>
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                required
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '16px'
                }}
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="password" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '16px'
                }}
              />
            </div>
            <div style={{ 
              marginBottom: '20px', 
              padding: '15px', 
              background: '#e8f5e9', 
              borderRadius: '5px',
              border: '1px solid #4CAF50'
            }}>
              <p style={{ fontSize: '14px', color: '#2E7D32', margin: 0 }}>
                <strong>Demo Admin:</strong><br />
                Email: aakanshameesala@gmail.com<br />
                Password: sudharshanmeesala
              </p>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                background: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? 'Logging in...' : 'Login as Admin'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;