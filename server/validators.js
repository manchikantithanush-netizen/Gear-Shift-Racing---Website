const { body, validationResult } = require('express-validator');

const validateContact = [
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name is required (max 100 chars)'),
  body('email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
  body('message').trim().isLength({ min: 1, max: 2000 }).withMessage('Message required (max 2000 chars)')
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array().map(e => ({ param: e.param, msg: e.msg })) });
  }
  next();
};

module.exports = { validateContact, handleValidationErrors };
