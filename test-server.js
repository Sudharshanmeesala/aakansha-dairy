const express = require('express');
const cors = require('cors');

const app = express();

// Allow all origins for testing
app.use(cors({
  origin: '*',
  credentials: true
}));

app.use(express.json());

// Test endpoint
app.get('/api/health', (req, res) => {
  console.log('✅ Health check requested');
  res.json({ 
    success: true,
    message: 'Test server is running',
    timestamp: new Date().toISOString()
  });
});

// Test OTP endpoint
app.post('/api/auth/send-otp', (req, res) => {
  console.log('📱 Test OTP request:', req.body);
  const { mobileNumber } = req.body;
  
  // Generate a random 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  console.log(`✅ Generated OTP for ${mobileNumber}: ${otp}`);
  
  res.json({ 
    success: true, 
    message: 'OTP sent successfully',
    debug: { otp: otp }
  });
});

// Test verify OTP endpoint
app.post('/api/auth/verify-otp', (req, res) => {
  console.log('🔐 Test verify request:', req.body);
  const { mobileNumber, otp } = req.body;
  
  // Accept any 6-digit OTP for testing
  if (otp && otp.length === 6) {
    res.json({
      success: true,
      message: 'Login successful',
      token: 'test-token-' + Date.now(),
      user: {
        id: '123',
        mobileNumber: mobileNumber,
        name: 'Test User',
        role: 'user'
      }
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Invalid OTP'
    });
  }
});

// Test admin login
app.post('/api/auth/admin/login', (req, res) => {
  console.log('👤 Test admin login:', req.body);
  const { email, password } = req.body;
  
  // Check admin credentials
  if (email === 'aakanshameesala@gmail.com' && password === 'sudharshanmeesala') {
    res.json({
      success: true,
      message: 'Admin login successful',
      token: 'admin-token-' + Date.now(),
      user: {
        email: email,
        role: 'admin',
        name: 'Administrator'
      }
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: 'Invalid email or password' 
    });
  }
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Test server running on port ${PORT}`);
  console.log(`📝 Test endpoint: http://localhost:${PORT}/api/health`);
  console.log(`📱 Test OTP endpoint: http://localhost:${PORT}/api/auth/send-otp`);
  console.log(`👤 Test admin: aakanshameesala@gmail.com / sudharshanmeesala`);
});