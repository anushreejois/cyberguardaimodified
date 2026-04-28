// backend/src/routes/users.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, requireRole } = require('../middleware/authMiddleware');

/**
 * 🔒 SECURITY RESTORED
 * These middlewares ensure ONLY logged-in Admins can access these routes.
 */
router.use(protect);
router.use(requireRole('admin'));

// Route for /api/users
router.route('/')
  .get(userController.getUsers)
  .post(userController.createUser);

// Specialized stats route
router.get('/stats/overview', userController.getUserStats);

// Dynamic routes for specific user IDs
router.route('/:id')
  .get(userController.getUserById)
  .put(userController.updateUser)
  .delete(userController.deleteUser);

module.exports = router;