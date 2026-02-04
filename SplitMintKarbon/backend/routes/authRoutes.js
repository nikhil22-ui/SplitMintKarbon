const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// The prefix '/api/auth' is already handled in server.js
// So here, we only use '/' or '/register'
router.post('/register', register);
router.post('/login', login);

module.exports = router;