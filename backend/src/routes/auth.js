const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', authController.register);

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', authController.login);

// @route   GET /api/auth/google
// @desc    Authenticate with Google OAuth
// @access  Public
// This route will redirect to Google's consent screen
// We'll use Passport.js for this later
// router.get('/google', authController.googleAuth);

module.exports = router;