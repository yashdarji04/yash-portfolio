const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const {
  submitMessage,
  getMessages,
  getMessageById,
  markAsRead,
  markAsArchived,
  updateMessageStatus,
  replyToMessage,
  deleteMessage,
} = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

const messageLimiter = rateLimit({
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
router.post('/', messageLimiter, submitMessage);

// Admin Protected
router.get('/', protect, getMessages);
router.get('/:id', protect, getMessageById);
router.patch('/:id/read', protect, markAsRead);
router.patch('/:id/archive', protect, markAsArchived);
router.patch('/:id/status', protect, updateMessageStatus);
router.post('/:id/reply', protect, replyToMessage);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
