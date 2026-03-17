const User = require('../models/User');

const userController = {
  // Get all users (admin only)
  getAllUsers: async (req, res) => {
    try {
      console.log('Fetching all users...');
      
      const users = await User.find({}, '-password')
        .sort({ createdAt: -1 })
        .lean(); // Use lean() for better performance

      console.log(`Found ${users.length} users`);

      res.status(200).json({
        success: true,
        count: users.length,
        users
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch users',
        error: error.message 
      });
    }
  },

  // Get user by ID (admin only)
  getUserById: async (req, res) => {
    try {
      const user = await User.findById(req.params.id, '-password').lean();
      
      if (!user) {
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }

      res.status(200).json({
        success: true,
        user
      });
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch user',
        error: error.message 
      });
    }
  },

  // Update user (admin only)
  updateUser: async (req, res) => {
    try {
      const { name, role, address } = req.body;
      
      // Validate role if provided
      if (role && !['user', 'admin'].includes(role)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid role. Must be either "user" or "admin"' 
        });
      }

      const user = await User.findById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }

      // Update fields
      if (name) user.name = name;
      if (role) user.role = role;
      if (address) {
        user.address = {
          ...user.address,
          ...address
        };
      }

      await user.save();

      res.status(200).json({ 
        success: true, 
        message: 'User updated successfully',
        user: {
          id: user._id,
          name: user.name,
          mobileNumber: user.mobileNumber,
          role: user.role,
          address: user.address
        }
      });
    } catch (error) {
      console.error('Error updating user:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update user',
        error: error.message 
      });
    }
  },

  // Delete user (admin only)
  deleteUser: async (req, res) => {
    try {
      // Check if user has any orders before deleting
      const Order = require('../models/Order');
      const hasOrders = await Order.exists({ user: req.params.id });
      
      if (hasOrders) {
        return res.status(400).json({ 
          success: false, 
          message: 'Cannot delete user with existing orders. Consider deactivating instead.' 
        });
      }

      const user = await User.findByIdAndDelete(req.params.id);
      
      if (!user) {
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }

      res.status(200).json({ 
        success: true, 
        message: 'User deleted successfully' 
      });
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to delete user',
        error: error.message 
      });
    }
  },

  // Get user statistics (admin only)
  getUserStats: async (req, res) => {
    try {
      const totalUsers = await User.countDocuments();
      const totalCustomers = await User.countDocuments({ role: 'user' });
      const totalAdmins = await User.countDocuments({ role: 'admin' });
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const newToday = await User.countDocuments({
        createdAt: { $gte: today }
      });

      const thisWeek = new Date();
      thisWeek.setDate(thisWeek.getDate() - 7);
      
      const newThisWeek = await User.countDocuments({
        createdAt: { $gte: thisWeek }
      });

      res.status(200).json({
        success: true,
        stats: {
          totalUsers,
          totalCustomers,
          totalAdmins,
          newToday,
          newThisWeek
        }
      });
    } catch (error) {
      console.error('Error fetching user stats:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch user statistics',
        error: error.message 
      });
    }
  }
};

module.exports = userController;