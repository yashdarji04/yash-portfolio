'use strict';

const ContactMessage = require('../models/ContactMessage');
const { sendThankYouEmail } = require('../services/gmailService');
const { escapeRegex } = require('../utils/security');

// ─── POST /api/contact  (Public) ─────────────────────────────────────────────
const submitContact = async (req, res, next) => {
  try {
    const name    = (req.body.name    || '').trim();
    const email   = (req.body.email   || '').trim();
    const subject = (req.body.subject || '').trim();
    const message = (req.body.message || '').trim();

    // Validation
    const errors = [];
    if (!name)    errors.push('Full Name is required.');
    if (!email)   errors.push('Email Address is required.');
    if (!subject) errors.push('Subject is required.');
    if (!message) errors.push('Message is required.');
    if (name.length    > 100)  errors.push('Name must be 100 characters or fewer.');
    if (email.length   > 254)  errors.push('Email must be 254 characters or fewer.');
    if (subject.length > 200)  errors.push('Subject must be 200 characters or fewer.');
    if (message.length > 3000) errors.push('Message must be 3000 characters or fewer.');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) errors.push('Please provide a valid email address.');

    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0], errors });
    }

    // Save to MongoDB — store exactly what the visitor entered
    const saved = await ContactMessage.create({ name, email, subject, message, status: 'New' });

    // Gmail API — send Thank You email to visitor
    let emailSent  = false;
    let emailError = null;

    const gmailReady =
      process.env.GMAIL_CLIENT_ID    &&
      process.env.GMAIL_CLIENT_SECRET &&
      process.env.GMAIL_REFRESH_TOKEN &&
      process.env.GMAIL_USER;

    if (gmailReady) {
      try {
        await sendThankYouEmail({ name, email, subject, message });
        emailSent = true;
      } catch (err) {
        emailError = err.message;
        console.error('[Gmail API] sendThankYouEmail failed:', err.message);
      }
    } else {
      console.warn('[Gmail API] Credentials not fully configured — skipping email.');
    }

    // Respond honestly
    if (emailSent) {
      return res.status(201).json({
        success: true,
        message: 'Message submitted successfully and confirmation email sent.',
        emailSent: true,
        data: { id: saved._id },
      });
    }

    if (!gmailReady) {
      return res.status(201).json({
        success: true,
        message: 'Thank you! Your message has been saved. (Email notifications will be active soon.)',
        emailSent: false,
        data: { id: saved._id },
      });
    }

    // Saved OK but email failed
    return res.status(201).json({
      success: true,
      emailSent: false,
      emailError: true,
      message: 'Your message was received, but we could not send the confirmation email. Please try again later.',
      data: { id: saved._id },
    });

  } catch (error) {
    next(error);
  }
};

// ─── GET /api/admin/messages  (Admin) ────────────────────────────────────────
const getMessages = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 50));

    const filter = {};
    if (status && ['New', 'Read', 'Archived'].includes(status)) {
      filter.status = status;
    }
    if (typeof search === 'string' && search.trim()) {
      const re = new RegExp(escapeRegex(search.trim().slice(0, 100)), 'i');
      filter.$or = [{ name: re }, { email: re }, { subject: re }, { message: re }];
    }

    const total  = await ContactMessage.countDocuments(filter);
    const unread = await ContactMessage.countDocuments({ status: 'New' });
    const messages = await ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ success: true, data: messages, total, unread, page });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/admin/messages/:id  (Admin) ────────────────────────────────────
const getMessageById = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findById(req.params.id);
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: msg });
  } catch (error) {
    next(error);
  }
};

// ─── PATCH /api/admin/messages/:id/read  (Admin) ─────────────────────────────
const markAsRead = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: 'Read' },
      { new: true }
    );
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: msg, message: 'Marked as Read' });
  } catch (error) {
    next(error);
  }
};

// ─── PATCH /api/admin/messages/:id/archive  (Admin) ──────────────────────────
const markAsArchived = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: 'Archived' },
      { new: true }
    );
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: msg, message: 'Message archived' });
  } catch (error) {
    next(error);
  }
};

// ─── PATCH /api/admin/messages/:id/status  (Admin) ───────────────────────────
const updateMessageStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['New', 'Read', 'Archived'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }
    const msg = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: msg, message: 'Status updated' });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/admin/messages/:id  (Admin) ─────────────────────────────────
const deleteMessage = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContact,
  getMessages,
  getMessageById,
  markAsRead,
  markAsArchived,
  updateMessageStatus,
  deleteMessage,
};
