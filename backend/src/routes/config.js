const express = require('express');
const router = express.Router();
const Config = require('../models/Config');

// @route   GET /api/config
// @desc    Get system configuration
// @access  Public
router.get('/', async (req, res) => {
  try {
    let config = await Config.findOne({ isSingleton: true });
    
    // If no config exists, create default
    if (!config) {
      config = new Config({ isSingleton: true });
      await config.save();
    }

    res.json({
      success: true,
      config
    });
  } catch (error) {
    console.error('Fetch config error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch configuration',
      error: error.message 
    });
  }
});

// @route   PUT /api/config
// @desc    Update system configuration
// @access  Public (should be Admin only in production)
router.put('/', async (req, res) => {
  try {
    const updateData = req.body;
    
    let config = await Config.findOne({ isSingleton: true });
    
    if (!config) {
      // Create new config if doesn't exist
      config = new Config({ ...updateData, isSingleton: true });
    } else {
      // Update existing config
      Object.keys(updateData).forEach(key => {
        if (key !== '_id' && key !== 'isSingleton' && key !== 'createdAt' && key !== 'updatedAt') {
          config[key] = updateData[key];
        }
      });
    }
    
    await config.save();

    res.json({
      success: true,
      message: 'Configuration updated successfully',
      config
    });
  } catch (error) {
    console.error('Update config error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to update configuration',
      error: error.message 
    });
  }
});

// @route   POST /api/config/reset
// @desc    Reset configuration to defaults
// @access  Public (should be Admin only in production)
router.post('/reset', async (req, res) => {
  try {
    let config = await Config.findOne({ isSingleton: true });
    
    if (config) {
      await config.deleteOne();
    }
    
    // Create new default config
    config = new Config({ isSingleton: true });
    await config.save();

    res.json({
      success: true,
      message: 'Configuration reset to defaults',
      config
    });
  } catch (error) {
    console.error('Reset config error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to reset configuration',
      error: error.message 
    });
  }
});

module.exports = router;
