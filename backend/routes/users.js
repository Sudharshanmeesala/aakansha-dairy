const express = require('express');
const router = express.Router();

// Sample users data
let users = [
  {
    _id: '1',
    mobileNumber: '6304236175',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    role: 'user',
    address: {
      street: '123 Green Park',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500001'
    },
    createdAt: new Date('2024-01-15'),
    lastLogin: new Date('2024-03-15'),
    isActive: true
  },
  {
    _id: '2',
    mobileNumber: '9876543210',
    name: 'Priya Patel',
    email: 'priya@example.com',
    role: 'user',
    address: {
      street: '456 Lake View',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500002'
    },
    createdAt: new Date('2024-02-20'),
    lastLogin: new Date('2024-03-16'),
    isActive: true
  },
  {
    _id: '3',
    mobileNumber: '9999999999',
    name: 'Admin User',
    email: 'aakanshameesala@gmail.com',
    role: 'admin',
    address: {
      street: '789 Admin Office',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500003'
    },
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date('2024-03-17'),
    isActive: true
  }
];

// ============================================
// USER MANAGEMENT ENDPOINTS
// ============================================

// GET all users (admin only)
router.get('/', (req, res) => {
  try {
    console.log('👥 GET /users - Fetching all users');
    console.log(`📊 Total users in database: ${users.length}`);
    
    // Remove sensitive data like passwords if they existed
    const safeUsers = users.map(({ password, ...user }) => ({
      ...user,
      // Format dates for better readability
      createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : null,
      lastLogin: user.lastLogin ? new Date(user.lastLogin).toISOString() : null
    }));
    
    console.log(`✅ Returning ${safeUsers.length} users`);
    res.status(200).json(safeUsers);
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching users',
      error: error.message 
    });
  }
});

// GET user statistics
router.get('/stats', (req, res) => {
  try {
    console.log('📊 GET /users/stats - Fetching user statistics');
    
    const totalUsers = users.length;
    const totalCustomers = users.filter(u => u.role === 'user').length;
    const admins = users.filter(u => u.role === 'admin').length;
    const activeUsers = users.filter(u => u.isActive !== false).length;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const newToday = users.filter(u => {
      const createdAt = new Date(u.createdAt);
      createdAt.setHours(0, 0, 0, 0);
      return createdAt >= today;
    }).length;

    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    const newThisWeek = users.filter(u => new Date(u.createdAt) >= lastWeek).length;

    const stats = {
      totalUsers,
      totalCustomers,
      admins,
      activeUsers,
      inactiveUsers: totalUsers - activeUsers,
      newToday,
      newThisWeek,
      usersByRole: {
        admin: admins,
        user: totalCustomers
      }
    };

    console.log('✅ Statistics calculated:', stats);
    res.status(200).json(stats);
  } catch (error) {
    console.error('❌ Error calculating user stats:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error calculating user statistics',
      error: error.message 
    });
  }
});

// GET user by ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🔍 GET /users/${id} - Fetching user by ID`);
    
    const user = users.find(u => u._id === id);
    
    if (user) {
      const { password, ...safeUser } = user;
      console.log(`✅ User found: ${safeUser.name || safeUser.mobileNumber}`);
      res.status(200).json(safeUser);
    } else {
      console.log(`❌ User not found with ID: ${id}`);
      res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }
  } catch (error) {
    console.error('❌ Error fetching user:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching user',
      error: error.message 
    });
  }
});

// POST create new user (admin only)
router.post('/', (req, res) => {
  try {
    console.log('➕ POST /users - Creating new user:', req.body);
    
    const { mobileNumber, name, email, role = 'user', address } = req.body;
    
    // Validate required fields
    if (!mobileNumber) {
      return res.status(400).json({ 
        success: false,
        message: 'Mobile number is required' 
      });
    }
    
    // Check if user already exists
    const existingUser = users.find(u => u.mobileNumber === mobileNumber);
    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: 'User with this mobile number already exists' 
      });
    }
    
    // Generate new ID
    const newId = (Math.max(...users.map(u => parseInt(u._id)), 0) + 1).toString();
    
    const newUser = {
      _id: newId,
      mobileNumber,
      name: name || null,
      email: email || null,
      role,
      address: address || {},
      createdAt: new Date(),
      lastLogin: null,
      isActive: true
    };
    
    users.push(newUser);
    
    const { password, ...safeUser } = newUser;
    console.log(`✅ User created with ID: ${newId}`);
    
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      user: safeUser
    });
  } catch (error) {
    console.error('❌ Error creating user:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error creating user',
      error: error.message 
    });
  }
});

// PUT update user (admin only)
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    console.log(`✏️ PUT /users/${id} - Updating user:`, req.body);
    
    const index = users.findIndex(u => u._id === id);
    
    if (index !== -1) {
      // Don't allow _id to be updated
      const { _id, ...updateData } = req.body;
      
      // Update user
      users[index] = { 
        ...users[index], 
        ...updateData,
        updatedAt: new Date()
      };
      
      const { password, ...safeUser } = users[index];
      console.log(`✅ User updated: ${safeUser.name || safeUser.mobileNumber}`);
      
      res.status(200).json({
        success: true,
        message: 'User updated successfully',
        user: safeUser
      });
    } else {
      console.log(`❌ User not found with ID: ${id}`);
      res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }
  } catch (error) {
    console.error('❌ Error updating user:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error updating user',
      error: error.message 
    });
  }
});

// PATCH update user status (activate/deactivate)
router.patch('/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;
    
    console.log(`🔄 PATCH /users/${id}/status - Setting isActive to: ${isActive}`);
    
    const index = users.findIndex(u => u._id === id);
    
    if (index !== -1) {
      users[index].isActive = isActive;
      
      const { password, ...safeUser } = users[index];
      console.log(`✅ User status updated: ${safeUser.name || safeUser.mobileNumber} is now ${isActive ? 'active' : 'inactive'}`);
      
      res.status(200).json({
        success: true,
        message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
        user: safeUser
      });
    } else {
      console.log(`❌ User not found with ID: ${id}`);
      res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }
  } catch (error) {
    console.error('❌ Error updating user status:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error updating user status',
      error: error.message 
    });
  }
});

// DELETE user (admin only)
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🗑️ DELETE /users/${id} - Deleting user`);
    
    const index = users.findIndex(u => u._id === id);
    
    if (index !== -1) {
      const deletedUser = users[index];
      users.splice(index, 1);
      
      console.log(`✅ User deleted: ${deletedUser.name || deletedUser.mobileNumber}`);
      
      res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        user: {
          id: deletedUser._id,
          name: deletedUser.name,
          mobileNumber: deletedUser.mobileNumber
        }
      });
    } else {
      console.log(`❌ User not found with ID: ${id}`);
      res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }
  } catch (error) {
    console.error('❌ Error deleting user:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error deleting user',
      error: error.message 
    });
  }
});

// GET user activity summary
router.get('/analytics/activity', (req, res) => {
  try {
    console.log('📈 GET /users/analytics/activity - Fetching user activity');
    
    const now = new Date();
    const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const last30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const activity = {
      activeLast24Hours: users.filter(u => u.lastLogin && new Date(u.lastLogin) >= last24Hours).length,
      activeLast7Days: users.filter(u => u.lastLogin && new Date(u.lastLogin) >= last7Days).length,
      activeLast30Days: users.filter(u => u.lastLogin && new Date(u.lastLogin) >= last30Days).length,
      neverLoggedIn: users.filter(u => !u.lastLogin).length
    };
    
    console.log('✅ Activity analytics:', activity);
    res.status(200).json(activity);
  } catch (error) {
    console.error('❌ Error fetching user activity:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching user activity',
      error: error.message 
    });
  }
});

module.exports = router;