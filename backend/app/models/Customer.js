const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  company: { type: String },
  status: { type: String, enum: ['active','inactive'], default: 'active' },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);
