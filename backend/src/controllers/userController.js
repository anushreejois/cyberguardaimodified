// backend/src/controllers/userController.js
const User = require('../models/User');

/**
 * @desc    Get all users with filtering
 * @route   GET /api/users
 */
exports.getUsers = async (req, res) => {
  try {
    const { status, role, search } = req.query;
    let query = {};
    
    if (status) query.isActive = status === 'active';
    if (role) query.role = role;
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users', error: error.message });
  }
};

/**
 * @desc    Get single user by ID
 * @route   GET /api/users/:id
 */
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch user', error: error.message });
  }
};

/**
 * @desc    Create a new user (Admin Action)
 * @route   POST /api/users
 */
exports.createUser = async (req, res) => {
  try {
    const { email } = req.body;
    const existingUser = await User.findByEmail(email);
    if (existingUser) return res.status(400).json({ success: false, message: 'User with this email already exists' });

    const user = new User({ ...req.body, permissions: req.body.permissions || ['read'] });
    await user.save();

    res.status(201).json({ success: true, message: 'User created successfully', user: user.toJSON() });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create user', error: error.message });
  }
};

/**
 * @desc    Update user details
 * @route   PUT /api/users/:id
 */
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const updates = ['firstName', 'lastName', 'role', 'organization', 'jobTitle', 'isActive', 'permissions'];
    updates.forEach(field => { if (req.body[field] !== undefined) user[field] = req.body[field]; });

    await user.save();
    res.json({ success: true, message: 'User updated successfully', user: user.toJSON() });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update user', error: error.message });
  }
};

/**
 * @desc    Delete user
 * @route   DELETE /api/users/:id
 */
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete user', error: error.message });
  }
};

/**
 * @desc    Get admin dashboard user stats
 * @route   GET /api/users/stats/overview
 */
exports.getUserStats = async (req, res) => {
  try {
    const [totalUsers, activeUsers, inactiveUsers, usersByRole] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isActive: true }),
      User.countDocuments({ isActive: false }),
      User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }])
    ]);

    res.json({ success: true, stats: { totalUsers, activeUsers, inactiveUsers, usersByRole } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch statistics', error: error.message });
  }
};