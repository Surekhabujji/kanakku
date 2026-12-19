const mongoose = require('mongoose');

const helperSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: [true, 'Name is required'], trim: true, maxlength: 50 },
    role: { type: String, required: [true, 'Role is required'], trim: true },
    monthlySalary: {
      type: Number,
      required: [true, 'Monthly salary is required'],
      min: [0, 'Salary cannot be negative'],
    },
    paidLeavesPerMonth: { type: Number, default: 2, min: [0, 'Leaves cannot be negative'] },
    phone: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Helper', helperSchema);