const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', authController.register);

// @route   POST /api/auth/login
// @desc    Login user and return access + refresh tokens
// @access  Public
router.post('/login', authController.login);

// @route   POST /api/auth/logout
// @desc    Logout user and invalidate refresh token
// @access  Private (any authenticated user)
router.post('/logout', authenticateToken, authController.logout);

// @route   POST /api/auth/refresh-token
// @desc    Issue a new access token using a valid refresh token
// @access  Public
router.post('/refresh-token', authController.refreshToken);

// Example: protected route for Admins only
router.get('/admin-only', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  res.json({ message: 'You are an admin!' });
});
// Protect this route: only authenticated users can access
router.get('/protected', authenticateToken, (req, res) => {
  res.json({ message: 'This is a protected route.' });
});

module.exports = router;