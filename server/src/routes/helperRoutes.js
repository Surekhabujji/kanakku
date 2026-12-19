const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getHelpers,
  createHelper,
  updateHelper,
  deleteHelper,
} = require('../controllers/helperController');

const router = express.Router();

router.use(protect);

router.route('/').get(getHelpers).post(createHelper);
router.route('/:id').put(updateHelper).delete(deleteHelper);

module.exports = router;