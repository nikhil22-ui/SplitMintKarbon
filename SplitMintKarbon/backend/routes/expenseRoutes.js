const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { 
    addExpense, 
    getGroupExpenses, 
    updateExpense, 
    deleteExpense 
} = require('../controllers/expenseController');

// @route   POST api/expenses
// @desc    Add a new expense to a group
// @access  Private
router.post('/', auth, addExpense);

// @route   GET api/expenses/:groupId
// @desc    Get all expenses for a specific group (History)
// @access  Private
router.get('/:groupId', auth, getGroupExpenses);

// @route   PUT api/expenses/:id
// @desc    Update an existing expense
// @access  Private
router.put('/:id', auth, updateExpense);

// @route   DELETE api/expenses/:id
// @desc    Delete an expense and trigger balance recalculation
// @access  Private
router.delete('/:id', auth, deleteExpense);

module.exports = router;