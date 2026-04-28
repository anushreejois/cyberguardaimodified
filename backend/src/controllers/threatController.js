// backend/src/controllers/threatController.js
const Threat = require('../models/Threat');

/**
 * @desc    Fetch all threats from MongoDB with sorting
 * @route   GET /api/threats
 */
exports.getAllThreats = async (req, res) => {
  try {
    // Fetch all threats from the database, sorted by newest first
    const threats = await Threat.find().sort({ createdAt: -1 });
    
    res.json({ 
      success: true, 
      threats: threats,
      total: threats.length
    });
  } catch (error) {
    console.error('❌ Error fetching threats:', error);
    res.status(500).json({ success: false, message: 'Server Error fetching threats' });
  }
};

/**
 * @desc    Seed the database with initial threat data
 * @route   POST /api/threats/seed
 */
exports.seedThreats = async (req, res) => {
  try {
    // 1. Wipe existing data so we don't create endless duplicates
    await Threat.deleteMany({});

    // 2. Some realistic starting data
    const seedData = [
      { 
        name: 'APT29 Spear Phishing Campaign', 
        severity: 'critical', 
        confidence: 95, 
        status: 'active',
        source: '192.168.1.50',
        indicators: ['suspicious_domain.com', 'malicious.exe']
      },
      { 
        name: 'Banking Trojan Detection', 
        severity: 'high', 
        confidence: 82, 
        status: 'investigating',
        source: 'fake-bank-login.net',
        indicators: ['trojan.dll']
      },
      { 
        name: 'Unusual Port Scan', 
        severity: 'medium', 
        confidence: 60, 
        status: 'resolved',
        source: '10.0.0.105',
        indicators: []
      }
    ];

    // 3. Insert into MongoDB
    const createdThreats = await Threat.insertMany(seedData);
    
    res.json({ 
      success: true, 
      message: '✅ Database successfully seeded!', 
      count: createdThreats.length,
      data: createdThreats 
    });
  } catch (error) {
    console.error('❌ Error seeding DB:', error);
    res.status(500).json({ success: false, message: 'Failed to seed database' });
  }
};