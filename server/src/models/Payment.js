const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    helper: { type: mongoose.Schema.Types.ObjectId, ref: 'Helper', required: true },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [1, 'Amount must be more than 0'],
    },
    paidOn: { type: Date, default: Date.now },
    method: {
      type: String,
      enum: { values: ['cash', 'upi', 'bank'], message: 'Method must be cash, upi or bank' },
      default: 'cash',
    },
    note: { type: String, trim: true, maxlength: [100, 'Note is too long'] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);