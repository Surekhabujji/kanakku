const Helper = require('../models/Helper');

const setErrorStatus = (err, res) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') res.status(400);
};

// Get all helpers of the logged in owner
const getHelpers = async (req, res, next) => {
  try {
    const helpers = await Helper.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(helpers);
  } catch (err) {
    next(err);
  }
};

// Add a helper
const createHelper = async (req, res, next) => {
  try {
    const { name, role, monthlySalary, paidLeavesPerMonth, phone } = req.body;
    const helper = await Helper.create({
      owner: req.user._id,
      name,
      role,
      monthlySalary,
      paidLeavesPerMonth,
      phone,
    });
    res.status(201).json(helper);
  } catch (err) {
    setErrorStatus(err, res);
    next(err);
  }
};

// Edit a helper
const updateHelper = async (req, res, next) => {
  try {
    const { name, role, monthlySalary, paidLeavesPerMonth, phone } = req.body;
    const helper = await Helper.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { name, role, monthlySalary, paidLeavesPerMonth, phone },
      { new: true, runValidators: true }
    );
    if (!helper) {
      res.status(404);
      throw new Error('Helper not found');
    }
    res.json(helper);
  } catch (err) {
    setErrorStatus(err, res);
    next(err);
  }
};

// Delete a helper
const deleteHelper = async (req, res, next) => {
  try {
    const helper = await Helper.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!helper) {
      res.status(404);
      throw new Error('Helper not found');
    }
    res.json({ message: 'Helper deleted' });
  } catch (err) {
    setErrorStatus(err, res);
    next(err);
  }
};

module.exports = { getHelpers, createHelper, updateHelper, deleteHelper };