const Expense = require('../models/Expense');

// @desc    Add a new expense
exports.addExpense = async (req, res) => {
  const { description, amount, groupId, participants, splitType, customAmounts } = req.body;
  // customAmounts should be an array of { user, value } for exact/percentage

  let splitDetails = [];

  try {
    if (splitType === 'equal') {
      const perPerson = (amount / participants.length).toFixed(2);
      splitDetails = participants.map(userId => ({
        user: userId,
        amountOwed: parseFloat(perPerson)
      }));
    } 
    else if (splitType === 'exact') {
      // customAmounts example: [{user: 'ID1', value: 100}, {user: 'ID2', value: 50}]
      splitDetails = customAmounts.map(item => ({
        user: item.user,
        amountOwed: item.value
      }));
    } 
    else if (splitType === 'percentage') {
      // customAmounts example: [{user: 'ID1', value: 60}, {user: 'ID2', value: 40}] (Total must be 100)
      splitDetails = customAmounts.map(item => ({
        user: item.user,
        amountOwed: (amount * (item.value / 100)).toFixed(2)
      }));
    }

    const newExpense = new Expense({
      description,
      amount,
      payer: req.user.id,
      group: groupId,
      splitType,
      splitDetails
    });

    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error while adding expense');
  }
};

// @desc    Get all expenses for a group (with Search & Filters)
exports.getGroupExpenses = async (req, res) => {
  try {
    const { text, startDate, endDate } = req.query;
    let query = { group: req.params.groupId };

    // Search by description
    if (text) {
      query.description = { $regex: text, $options: 'i' };
    }

    // Filter by date range
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const expenses = await Expense.find(query).sort({ date: -1 }).populate('payer', 'name email');
    res.json(expenses);
  } catch (err) {
    res.status(500).send('Server Error while fetching expenses');
  }
};

// @desc    Delete an expense
exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });

    // Check if user is the payer or group admin (Simplified: checking payer)
    if (expense.payer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await expense.deleteOne();
    res.json({ msg: 'Expense removed' });
  } catch (err) {
    res.status(500).send('Server Error while deleting expense');
  }
};

// @desc    Update an expense
exports.updateExpense = async (req, res) => {
  try {
    let expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });

    expense = await Expense.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(expense);
  } catch (err) {
    res.status(500).send('Server Error while updating expense');
  }
};