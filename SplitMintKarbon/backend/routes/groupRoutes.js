const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { 
  createGroup, 
  getGroups,     // Make sure this is here
  deleteGroup    // Make sure this is here
} = require('../controllers/groupController');

// All routes are protected by auth middleware
router.post('/', auth, createGroup);
router.get('/', auth, getGroups);
router.delete('/:id', auth, deleteGroup);

module.exports = router;