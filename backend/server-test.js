const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  credentials: true
}));

app.use(express.json());

// Mock user storage
const users = new Map();
const otpStore = new Map();

// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true,
    status: 'OK', 
    message: 'Test server is running',
    timestamp: new Date().toISOString()
  });
});

// Send OTP
app.post('/api/auth/send-otp', (req, res) => {
  console.log('Send OTP request:', req.body);
  const { mobileNumber } = req.body;
  
  if (!mobileNumber || !/^[0-9]{10}$/.test(mobileNumber)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Valid mobile number required' 
    });
  }

  const otp = generateOTP();
  otpStore.set(mobileNumber, {
    otp,
    expires: Date.now() + 300000
  });

  console.log(`OTP for ${mobileNumber}: ${otp}`);
  
  res.json({ 
    success: true, 
    message: 'OTP sent successfully',
    debug: { otp } // Only for testing
  });
});

// Verify OTP
app.post('/api/auth/verify-otp', (req, res) => {
  console.log('Verify OTP request:', req.body);
  const { mobileNumber, otp } = req.body;
  
  const stored = otpStore.get(mobileNumber);
  
  if (!stored || stored.otp !== otp || stored.expires < Date.now()) {
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid or expired OTP' 
    });
  }

  otpStore.delete(mobileNumber);

  // Create or get user
  let user = users.get(mobileNumber);
  if (!user) {
    user = {
      id: Date.now().toString(),
      mobileNumber,
      name: '',
      role: 'user',
      createdAt: new Date()
    };
    users.set(mobileNumber, user);
  }

  const token = 'test-token-' + Date.now();

  res.json({
    success: true,
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      mobileNumber: user.mobileNumber,
      name: user.name,
      role: user.role
    }
  });
});

// Admin login
app.post('/api/auth/admin/login', (req, res) => {
  console.log('Admin login request:', req.body);
  const { email, password } = req.body;

  if (email === 'aakanshameesala@gmail.com' && password === 'sudharshanmeesala') {
    const token = 'admin-token-' + Date.now();
    res.json({
      success: true,
      message: 'Admin login successful',
      token,
      user: {
        email,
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
app.listen(PORT, () => {
  console.log(`✅ Test server running on port ${PORT}`);
  console.log(`📝 Test endpoint: http://localhost:${PORT}/api/health`);
  console.log(`👤 Test admin: aakanshameesala@gmail.com / sudharshanmeesala`);
});