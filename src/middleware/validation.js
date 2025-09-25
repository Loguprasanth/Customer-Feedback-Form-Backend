// simple validation middleware (expand as needed)
function validateFeedback(req, res, next) {
  const { fullName, email, phone, purchaseDate, products, quality, staff, overall, signature } = req.body;
  if (!fullName || !email || !phone || !purchaseDate || !Array.isArray(products) || products.length === 0) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }
  // ratings check
  const ratings = [quality, staff, overall];
  if (ratings.some(r => typeof r !== 'number' || r < 1 || r > 5)) {
    return res.status(400).json({ success: false, message: 'Ratings must be numbers between 1 and 5' });
  }
  if (!signature || typeof signature !== 'string') {
    return res.status(400).json({ success: false, message: 'Signature is required' });
  }
  // basic email regex
  const emailRe = /\S+@\S+\.\S+/;
  if (!emailRe.test(email)) return res.status(400).json({ success: false, message: 'Invalid email' });

  next();
}

module.exports = validateFeedback;
