const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getPayments, createPayment, deletePayment } = require('../controllers/paymentController');

const router = express.Router();

router.use(protect);

router.route('/').get(getPayments).post(createPayment);
router.delete('/:id', deletePayment);

module.exports = router;