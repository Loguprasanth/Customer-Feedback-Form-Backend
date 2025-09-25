const Feedback = require('../models/Feedback');

async function createFeedback(req, res, next) {
  try {
    const payload = {
      fullName: req.body.fullName,
      email: req.body.email,
      phone: req.body.phone,
      purchaseDate: req.body.purchaseDate,
      products: req.body.products,  
      feedbackText: req.body.feedback || null,
      qualityRating: req.body.quality,
      staffRating: req.body.staff,
      overallRating: req.body.overall,
      signature: req.body.signature
    };

    const record = await Feedback.create(payload);
    res.status(201).json({ success: true, id: record.id });
  } catch (err) {
    next(err);
  }
}

async function getFeedbacks(req, res, next) {
  try {
    const rows = await Feedback.findAll({ order: [['created_at', 'DESC']] });
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = { createFeedback, getFeedbacks };
