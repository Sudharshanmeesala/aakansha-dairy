const Setting = require('../models/Setting');

const settingController = {
  // Get settings
  getSettings: async (req, res) => {
    try {
      const settings = await Setting.getSettings();
      
      res.status(200).json({
        success: true,
        settings
      });
    } catch (error) {
      console.error('Error fetching settings:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch settings',
        error: error.message 
      });
    }
  },

  // Update settings
  updateSettings: async (req, res) => {
    try {
      let settings = await Setting.findOne();
      
      if (!settings) {
        settings = new Setting();
      }

      // Update fields
      const updatableFields = [
        'storeName', 'storeEmail', 'storePhone', 'address',
        'deliveryHours', 'deliverySlots', 'maxDeliveryDays',
        'freeDeliveryThreshold', 'deliveryCharge', 'notifications'
      ];

      updatableFields.forEach(field => {
        if (req.body[field] !== undefined) {
          settings[field] = req.body[field];
        }
      });

      settings.updatedBy = req.user.userId;
      settings.updatedAt = new Date();

      await settings.save();

      res.status(200).json({
        success: true,
        message: 'Settings updated successfully',
        settings
      });
    } catch (error) {
      console.error('Error updating settings:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update settings',
        error: error.message 
      });
    }
  },

  // Reset to default settings
  resetSettings: async (req, res) => {
    try {
      // Delete existing settings
      await Setting.deleteMany({});
      
      // Create new default settings
      const settings = await Setting.create({});

      res.status(200).json({
        success: true,
        message: 'Settings reset to default',
        settings
      });
    } catch (error) {
      console.error('Error resetting settings:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to reset settings',
        error: error.message 
      });
    }
  }
};

module.exports = settingController;