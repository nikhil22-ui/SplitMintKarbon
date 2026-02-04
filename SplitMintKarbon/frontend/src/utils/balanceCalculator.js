export const calculateBalances = (expenses, userId) => {
  let totalSpent = 0;
  let youOwe = 0;
  let youAreOwed = 0;

  expenses.forEach(expense => {
    if (expense.paidBy === userId) {
      totalSpent += expense.amount;
      // Subtract your own share from what others owe you
      const yourShare = expense.splitDetails.find(d => d.user === userId)?.amount || 0;
      youAreOwed += (expense.amount - yourShare);
    } else {
      const myShare = expense.splitDetails.find(d => d.user === userId)?.amount || 0;
      youOwe += myShare;
    }
  });

  return { totalSpent, youOwe, youAreOwed };
};