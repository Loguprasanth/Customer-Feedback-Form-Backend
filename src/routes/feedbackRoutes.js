const express = require('express');
const router = express.Router();
const { createFeedback, getFeedbacks } = require('../controllers/feedbackController');
const validateFeedback = require('../middleware/validation');

router.post('/feedback', validateFeedback, createFeedback);
router.get('/feedbacks', getFeedbacks);

module.exports = router;
