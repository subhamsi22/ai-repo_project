const express = require('express');
const { body, validationResult } = require('express-validator');
const Enquiry = require('../models/Enquiry');

const router = express.Router();

// ─── Validation Rules ─────────────────────────────────────────────────────────
const enquiryValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters.'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),

  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required.')
    .matches(/^[6-9]\d{9}$/).withMessage('Please enter a valid 10-digit Indian mobile number.'),
];

// ─── POST /api/enquiry ────────────────────────────────────────────────────────
router.post('/', enquiryValidation, async (req, res) => {
  // 1. Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed. Please check your input.',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  const { name, email, phone } = req.body;

  try {
    // 2. Check for duplicate email enquiry (optional guard)
    const existing = await Enquiry.findOne({ email });
    if (existing) {
      return res.status(200).json({
        success: true,
        message: `We already have your enquiry registered, ${existing.name}! Our team will reach out to you shortly.`,
        data: { id: existing._id },
      });
    }

    // 3. Save new enquiry
    const enquiry = await Enquiry.create({ name, email, phone });

    return res.status(201).json({
      success: true,
      message: `Thank you, ${name}! Your enquiry has been received. Our team will contact you within 24 hours.`,
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
        createdAt: enquiry.createdAt,
      },
    });
  } catch (error) {
    console.error('[POST /api/enquiry] Error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.',
    });
  }
});

// ─── GET /api/enquiry (for admin/testing) ─────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch enquiries.' });
  }
});

module.exports = router;
