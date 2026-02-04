const mongoose = require('mongoose');

const GroupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
  participants: [{
    name: { type: String, required: true },
    email: { type: String }, // Optional
    color: { type: String, default: '#e74c3c' }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('group', GroupSchema);