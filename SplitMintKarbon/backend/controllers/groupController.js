const Group = require('../models/Group');
const Expense = require('../models/Expense');

/* =======================
   Create Group
======================= */
exports.createGroup = async (req, res) => {
  try {
    const newGroup = new Group({
      name: req.body.name,
      createdBy: req.user.id,
      participants: req.body.participants // [{ name, email }]
    });

    const group = await newGroup.save();
    res.json(group);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error while creating group');
  }
};

/* =======================
   Get All Groups (Dashboard)
======================= */
exports.getGroups = async (req, res) => {
  try {
    const groups = await Group.find({ createdBy: req.user.id })
      .sort({ createdAt: -1 });

    res.json(groups);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error while fetching groups');
  }
};

/* =======================
   Get Group Summary
   (Balance Engine)
======================= */
exports.getGroupSummary = async (req, res) => {
  try {
    const { groupId } = req.params;
    const expenses = await Expense.find({ group: groupId });

    let balances = {}; // { userId: netAmount }

    expenses.forEach((exp) => {
      // Subtract owed amount from each participant
      exp.splitDetails.forEach((detail) => {
        const userId = detail.user.toString();
        balances[userId] = (balances[userId] || 0) - detail.amountOwed;
      });

      // Add full amount to payer
      const payerId = exp.payer.toString();
      balances[payerId] = (balances[payerId] || 0) + exp.amount;
    });

    res.json(balances);
  } catch (err) {
    console.error(err);
    res.status(500).send('Balance Calculation Error');
  }
};

/* =======================
   Delete Group
   (Cascade Delete)
======================= */
exports.deleteGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ msg: 'Group not found' });
    }

    // Optional authorization check
    if (group.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized to delete this group' });
    }

    // Delete all expenses linked to this group
    await Expense.deleteMany({ group: req.params.id });

    // Delete the group
    await group.deleteOne();

    res.json({ msg: 'Group and associated expenses deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error during deletion');
  }
};
