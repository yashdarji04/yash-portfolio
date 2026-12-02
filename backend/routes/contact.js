'use strict';

const express   = require('express');
const rateLimit = require('express-rate-limit');
const router    = express.Router();
const {
  submitContact,
  getMessages,
  getMessageById,
  markAsRead,
  markAsArchived,
  updateMessageStatus,
  deleteMessage,
} = require('../controllers/contactController');
const { protect } = require('../middleware/auth');

// Rate limit: 5 contact submissions per IP per 15 minutes
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions. Please try again after 15 minutes.',
  },
});

// Public
router.post('/', contactLimiter, submitContact);

// Admin (JWT protected)
router.get('/',                  protect, getMessages);
router.get('/:id',               protect, getMessageById);
router.patch('/:id/read',        protect, markAsRead);
router.patch('/:id/archive',     protect, markAsArchived);
router.patch('/:id/status',      protect, updateMessageStatus);
router.delete('/:id',            protect, deleteMessage);

module.exports = router;
