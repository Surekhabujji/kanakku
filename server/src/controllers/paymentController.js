const Payment = require('../models/Payment');
const Helper = require('../models/Helper');

const setErrorStatus = (err, res) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') res.status(400);
};

// Checks that the helper belongs to the logged in owner
const findOwnHelper = async (helperId, ownerId, res) => {
  const helper = await Helper.findOne({ _id: helperId, owner: ownerId });
  if (!helper) {
    res.status(404);
    throw new Error('Helper not found');
  }
  return helper;
};

// List the payments of one helper
const getPayments = async (req, res, next) => {
  try {
    const { helperId } = req.query;
    if (!helperId) {
      res.status(400);
      throw new Error('helperId is required');
    }
    await findOwnHelper(helperId, req.user._id, res);
    const payments = await Payment.find({ helper: helperId, owner: req.user._id }).sort({
      paidOn: -1,
    });
    res.json(payments);
  } catch (err) {
    setErrorStatus(err, res);
    next(err);
  }
};

// Add a payment
const createPayment = async (req, res, next) => {
  try {
    const { helperId, amount, paidOn, method, note } = req.body;
    if (!helperId) {
      res.status(400);
      throw new Error('helperId is required');
    }
    await findOwnHelper(helperId, req.user._id, res);
    const payment = await Payment.create({
      owner: req.user._id,
      helper: helperId,
      amount,
      paidOn: paidOn || undefined,
      method,
      note,
    });
    res.status(201).json(payment);
  } catch (err) {
    setErrorStatus(err, res);
    next(err);
  }
};

// Delete a payment (in case of a mistake)
const deletePayment = async (req, res, next) => {
  try {
    const payment = await Payment.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!payment) {
      res.status(404);
      throw new Error('Payment not found');
    }
    res.json({ message: 'Payment deleted' });
  } catch (err) {
    setErrorStatus(err, res);
    next(err);
  }
};

module.exports = { getPayments, createPayment, deletePayment };