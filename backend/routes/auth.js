const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

// Generate OTP (6-digit)
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Store OTPs temporarily (in production use Redis)
const otpStore = new Map();

// Admin credentials
const ADMIN_EMAIL = 'aakanshameesala@gmail.com';
const ADMIN_PASSWORD = 'sudharshanmeesala';

// @route   POST /api/auth/send-otp
// @desc    Send OTP to mobile number
// @access  Public
router.post('/send-otp', [
  body('mobileNumber').isMobilePhone('any').withMessage('Valid mobile number is required')
], async (req, res) => {
  console.log('📱 Send OTP request received:', req.body);
  
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Validation errors:', errors.array());
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid mobile number',
      errors: errors.array() 
    });
  }

  try {
    const { mobileNumber } = req.body;
    
    // Validate mobile number format
    if (!/^[0-9]{10}$/.test(mobileNumber)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please enter a valid 10-digit mobile number' 
      });
    }

    const otp = generateOTP();
    console.log(`✅ Generated OTP for ${mobileNumber}: ${otp}`);
    
    // Store OTP with expiry (5 minutes)
    otpStore.set(mobileNumber, {
      otp,
      expires: Date.now() + 300000 // 5 minutes
    });

    // Return OTP for testing (remove in production)
    res.status(200).json({ 
      success: true, 
      message: 'OTP sent successfully',
      debug: { 
        otp: otp,
        note: 'This OTP is shown for testing purposes only'
      }
    });

  } catch (error) {
    console.error('Send OTP error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send OTP. Please try again.' 
    });
  }
});

// @route   POST /api/auth/verify-otp
// @desc    Verify OTP and login/register user
// @access  Public
router.post('/verify-otp', [
  body('mobileNumber').isMobilePhone('any').withMessage('Valid mobile number is required'),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
], async (req, res) => {
  console.log('🔐 Verify OTP request received:', req.body);
  
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Validation errors:', errors.array());
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid input',
      errors: errors.array() 
    });
  }

  try {
    const { mobileNumber, otp } = req.body;
    
    // Check if OTP exists
    const storedData = otpStore.get(mobileNumber);
    console.log('Stored OTP data:', storedData);

    if (!storedData) {
      return res.status(401).json({ 
        success: false, 
        message: 'No OTP found for this number. Please request a new OTP.' 
      });
    }

    // Check if OTP is expired
    if (storedData.expires < Date.now()) {
      otpStore.delete(mobileNumber);
      return res.status(401).json({ 
        success: false, 
        message: 'OTP has expired. Please request a new OTP.' 
      });
    }

    // Check if OTP matches
    if (storedData.otp !== otp) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid OTP. Please try again.' 
      });
    }

    // Clear OTP after successful verification
    otpStore.delete(mobileNumber);

    // Find or create user
    let user = await User.findOne({ mobileNumber });
    
    if (!user) {
      console.log('Creating new user for:', mobileNumber);
      user = new User({
        mobileNumber,
        role: 'user',
        isVerified: true,
        createdAt: new Date()
      });
      await user.save();
      console.log('New user created:', user._id);
    } else {
      console.log('Existing user found:', user._id);
      user.isVerified = true;
      await user.save();
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user._id, 
        mobileNumber: user.mobileNumber,
        role: user.role 
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    console.log('✅ Login successful for:', mobileNumber);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        mobileNumber: user.mobileNumber,
        name: user.name || '',
        email: user.email || '',
        role: user.role,
        address: user.address || {}
      }
    });

  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to verify OTP. Please try again.' 
    });
  }
});

// @route   POST /api/auth/admin/login
// @desc    Admin login
// @access  Public
router.post('/admin/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  console.log('👤 Admin login request received:', req.body.email);
  
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Validation errors:', errors.array());
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid input',
      errors: errors.array() 
    });
  }

  try {
    const { email, password } = req.body;

    // Check admin credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      console.log('✅ Admin login successful');
      
      // Generate token
      const token = jwt.sign(
        { 
          userId: 'admin', 
          email: ADMIN_EMAIL,
          role: 'admin' 
        },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );
      
      return res.status(200).json({
        success: true,
        message: 'Admin login successful',
        token,
        user: {
          email: ADMIN_EMAIL,
          role: 'admin',
          name: 'Administrator'
        }
      });
    }

    console.log('❌ Invalid admin credentials');
    res.status(401).json({ 
      success: false, 
      message: 'Invalid email or password' 
    });

  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Login failed. Please try again.' 
    });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', async (req, res) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Authentication required' 
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    if (decoded.role === 'admin') {
      return res.status(200).json({
        success: true,
        message: 'Admin profile updated',
        user: {
          email: decoded.email,
          role: 'admin',
          name: 'Administrator'
        }
      });
    }

    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    const { name, address } = req.body;
    
    if (name) user.name = name;
    if (address) {
      user.address = {
        ...user.address,
        ...address
      };
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        mobileNumber: user.mobileNumber,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Profile update error:', error);
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid token' 
      });
    }
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update profile' 
    });
  }
});

module.exports = router;