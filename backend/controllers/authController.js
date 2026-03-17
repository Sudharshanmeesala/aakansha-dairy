const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { generateOTP, generateToken } = require('../utils/otpGenerator');
const { sendOTPSMS } = require('../utils/smsService');

// Store OTPs temporarily (in production use Redis)
const otpStore = new Map();

const authController = {
  // Send OTP
  sendOTP: async (req, res) => {
    try {
      const { mobileNumber } = req.body;
      const otp = generateOTP();
      
      // Store OTP with expiry (5 minutes)
      otpStore.set(mobileNumber, {
        otp,
        expires: Date.now() + 300000
      });

      // Send SMS
      await sendOTPSMS(mobileNumber, otp);

      res.json({ 
        success: true, 
        message: 'OTP sent successfully',
        // Remove debug in production
        debug: process.env.NODE_ENV === 'development' ? { otp } : undefined
      });
    } catch (error) {
      res.status(500).json({ message: 'Failed to send OTP' });
    }
  },

  // Verify OTP and login/register
  verifyOTP: async (req, res) => {
    try {
      const { mobileNumber, otp } = req.body;
      const storedData = otpStore.get(mobileNumber);

      if (!storedData || storedData.otp !== otp || storedData.expires < Date.now()) {
        return res.status(401).json({ message: 'Invalid or expired OTP' });
      }

      // Clear OTP
      otpStore.delete(mobileNumber);

      // Find or create user
      let user = await User.findOne({ mobileNumber });
      
      if (!user) {
        user = new User({
          mobileNumber,
          role: 'user'
        });
        await user.save();
      }

      // Generate token
      const token = jwt.sign(
        { userId: user._id, role: user.role },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          mobileNumber: user.mobileNumber,
          name: user.name,
          role: user.role,
          address: user.address
        }
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  },

  // Admin login
  adminLogin: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Admin credentials check
      if (email === 'aakanshameesala@gmail.com' && password === 'sudharshanmeesala') {
        const token = jwt.sign(
          { userId: 'admin', role: 'admin' },
          process.env.JWT_SECRET || 'your-secret-key',
          { expiresIn: '7d' }
        );
        
        return res.json({
          success: true,
          token,
          user: {
            email,
            role: 'admin',
            name: 'Admin'
          }
        });
      }

      res.status(401).json({ message: 'Invalid credentials' });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  },

  // Update user profile
  updateProfile: async (req, res) => {
    try {
      const { name, address } = req.body;
      const user = await User.findById(req.user.userId);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      if (name) user.name = name;
      if (address) user.address = address;

      await user.save();

      res.json({
        success: true,
        user: {
          id: user._id,
          mobileNumber: user.mobileNumber,
          name: user.name,
          address: user.address,
          role: user.role
        }
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  },

  // Get user profile
  getProfile: async (req, res) => {
    try {
      const user = await User.findById(req.user.userId, '-password');
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = authController;
