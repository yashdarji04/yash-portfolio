const ContactMessage = require('../models/ContactMessage');
const nodemailer = require('nodemailer');
const { escapeHtml, stripCrLf } = require('../utils/security');

// Helper to create Nodemailer transporter
const createTransporter = () => {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS || process.env.EMAIL_PASSWORD;
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });
};

// @desc  Submit contact form (public)
// @route POST /api/contact or POST /api/messages
const submitMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields (Full Name, Email Address, Subject, Message) are required',
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address',
      });
    }

    // 1. Save message to MongoDB
    const newMessage = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'new',
    });

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS || process.env.EMAIL_PASSWORD;
    const adminEmail = process.env.ADMIN_EMAIL || emailUser;
    const submissionDate = new Date().toLocaleString('en-US', {
      dateStyle: 'full',
      timeStyle: 'short',
    });

    // Send emails if SMTP credentials are configured
    if (emailUser && emailPass && !emailUser.includes('your_email') && !emailUser.includes('yourgmail')) {
      try {
        const transporter = createTransporter();

        // 2. Email Notification to Admin
        const safeName = escapeHtml(name.trim());
        const safeEmail = escapeHtml(email.trim());
        const safeSubject = escapeHtml(subject.trim());
        const safeMessage = escapeHtml(message.trim());

        await transporter.sendMail({
          from: `"Portfolio Contact Form" <${emailUser}>`,
          to: adminEmail,
          subject: stripCrLf(`New Portfolio Contact Message from ${name.trim()}`),
          text: `You have received a new contact message.\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim()}\n\nMessage:\n${message.trim()}\n\nDate: ${submissionDate}`,
          html: `
            <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background: #4f46e5; padding: 22px 24px; color: #ffffff;">
                <h2 style="margin: 0; font-size: 20px;">New Portfolio Contact Message</h2>
                <p style="margin: 4px 0 0; opacity: 0.9; font-size: 13px;">From ${safeName}</p>
              </div>
              <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
                <p style="margin-top: 0; font-weight: bold; color: #475569;">You have received a new contact message:</p>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                  <tr><td style="padding: 8px 0; color: #64748b; width: 90px; font-weight: 600;">Name:</td><td style="padding: 8px 0; font-weight: 700; color: #1e293b;">${safeName}</td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #4f46e5; text-decoration: none; font-weight: 600;">${safeEmail}</a></td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Subject:</td><td style="padding: 8px 0; font-weight: 600;">${safeSubject}</td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Date:</td><td style="padding: 8px 0; color: #64748b;">${submissionDate}</td></tr>
                </table>
                <div style="background: #f8fafc; border-left: 4px solid #4f46e5; padding: 14px 18px; border-radius: 6px; margin: 12px 0;">
                  <strong style="color: #475569; display: block; margin-bottom: 6px;">Message:</strong>
                  <div style="white-space: pre-wrap; color: #1e293b;">${safeMessage}</div>
                </div>
              </div>
            </div>`,
        });

        // 3. Automatic Thank You Email to Visitor
        await transporter.sendMail({
          from: `"Yash Darji" <${emailUser}>`,
          to: stripCrLf(email.trim()),
          subject: `Thank You for Contacting Me — Yash Darji`,
          text: `Hello ${name.trim()},\n\nThank you for contacting me through my portfolio website.\n\nI have received your message successfully and will get back to you as soon as possible.\n\nYour Message:\nSubject: ${subject.trim()}\nMessage:\n${message.trim()}\n\nThank you for reaching out.\n\nBest Regards,\nYash Darji\nAI/ML Engineer & Full-Stack Developer`,
          html: `
            <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
              <div style="background: #4f46e5; padding: 26px 24px; color: #ffffff; text-align: center;">
                <h1 style="margin: 0; font-size: 22px; font-weight: 800;">Thank You for Contacting Me! 👋</h1>
                <p style="margin: 6px 0 0; opacity: 0.9; font-size: 14px;">Yash Darji — Portfolio Website</p>
              </div>
              <div style="padding: 26px; color: #334155; font-size: 15px; line-height: 1.7;">
                <p style="margin-top: 0;">Hello <strong>${safeName}</strong>,</p>
                <p>Thank you for contacting me through my portfolio website.</p>
                <p>I have received your message successfully and will get back to you as soon as possible.</p>
                
                <div style="background: #f8fafd; border-left: 4px solid #4f46e5; border-radius: 6px; padding: 14px 18px; margin: 20px 0;">
                  <strong style="color: #4f46e5; display: block; margin-bottom: 6px; font-size: 14px;">Your Message:</strong>
                  <div style="font-size: 13.5px; color: #475569; margin-bottom: 4px;"><strong>Subject:</strong> ${safeSubject}</div>
                  <div style="font-size: 13.5px; color: #1e293b; white-space: pre-wrap;"><strong>Message:</strong><br/>${safeMessage}</div>
                </div>

                <p>Thank you for reaching out.</p>

                <p style="margin-bottom: 0; padding-top: 12px; border-top: 1px solid #f1f5f9;">
                  Best Regards,<br/>
                  <strong style="color: #4f46e5; font-size: 16px;">Yash Darji</strong><br/>
                  <span style="color: #64748b; font-size: 13px;">AI/ML Engineer &amp; Full-Stack Developer</span>
                </p>
              </div>
            </div>`,
        });
      } catch (mailErr) {
        console.error('Nodemailer error during submitMessage:', mailErr.message);
      }
    }

    // 4. Return success response
    res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      data: newMessage,
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all messages (admin)
// @route GET /api/admin/messages or GET /api/messages
const getMessages = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 100 } = req.query;
    const filter = typeof status === 'string' && ['New', 'Read', 'Archived'].includes(status) ? { status } : {};
    const safePage = Math.max(1, parseInt(page, 10) || 1);
    const safeLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 100));
    const total = await ContactMessage.countDocuments(filter);
    const messages = await ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit);
    const unread = await ContactMessage.countDocuments({ status: 'New' });
    res.json({ success: true, data: messages, total, unread, page: safePage });
  } catch (error) {
    next(error);
  }
};

// @desc  Get single message by ID (admin)
// @route GET /api/admin/messages/:id
const getMessageById = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findById(req.params.id);
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: msg });
  } catch (error) {
    next(error);
  }
};

// @desc  Mark message as read (admin)
// @route PATCH /api/admin/messages/:id/read
const markAsRead = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: 'read' },
      { new: true }
    );
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: msg, message: 'Message marked as read' });
  } catch (error) {
    next(error);
  }
};

// @desc  Mark message as archived (admin)
// @route PATCH /api/admin/messages/:id/archive
const markAsArchived = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: 'archived' },
      { new: true }
    );
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: msg, message: 'Message archived' });
  } catch (error) {
    next(error);
  }
};

// @desc  Update general message status (admin)
// @route PATCH /api/admin/messages/:id/status
const updateMessageStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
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

// @desc  Reply to message via email (admin)
// @route POST /api/admin/messages/:id/reply
const replyToMessage = async (req, res, next) => {
  try {
    const { replyMessage, replySubject } = req.body;
    if (!replyMessage || !replyMessage.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Reply message is required',
      });
    }

    const msg = await ContactMessage.findById(req.params.id);
    if (!msg) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS || process.env.EMAIL_PASSWORD;
    const finalSubject = replySubject || `Re: ${msg.subject}`;
    let emailDispatched = false;

    if (emailUser && emailPass && !emailUser.includes('your_email') && !emailUser.includes('yourgmail')) {
      try {
        const transporter = createTransporter();

        await transporter.sendMail({
          from: `"Yash Darji" <${emailUser}>`,
          to: msg.email,
          subject: finalSubject,
          text: `Hello ${msg.name},\n\nThank you for contacting me.\n\n${replyMessage.trim()}\n\nIf you have any further questions, feel free to reply to this email.\n\nBest Regards,\nYash Darji\nJava Full Stack Developer\nPortfolio Website`,
          html: `
            <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
              <div style="background: #4f46e5; padding: 24px; color: #ffffff;">
                <h2 style="margin: 0; font-size: 20px;">Response from Yash Darji</h2>
                <p style="margin: 4px 0 0; opacity: 0.9; font-size: 13px;">${finalSubject}</p>
              </div>
              <div style="padding: 26px; color: #1e293b; font-size: 15px; line-height: 1.75;">
                <p style="margin-top: 0;">Hello <strong>${msg.name}</strong>,</p>
                <p>Thank you for contacting me.</p>

                <div style="background: #f8fafc; border-left: 4px solid #4f46e5; border-radius: 6px; padding: 16px; margin: 18px 0; color: #0f172a; white-space: pre-wrap;">${replyMessage.trim()}</div>

                <p>If you have any further questions, feel free to reply to this email.</p>

                <p style="margin-bottom: 0; padding-top: 14px; border-top: 1px solid #f1f5f9;">
                  Best Regards,<br/>
                  <strong style="color: #4f46e5; font-size: 16px;">Yash Darji</strong><br/>
                  <span style="color: #64748b; font-size: 13px;">Java Full Stack Developer</span><br/>
                  <span style="color: #64748b; font-size: 12px;">Portfolio Website</span>
                </p>
              </div>
            </div>`,
        });
        emailDispatched = true;
      } catch (err) {
        console.error('Error dispatching admin reply email:', err.message);
      }
    }

    // Update message record in MongoDB
    msg.status = 'replied';
    msg.replyMessage = replyMessage.trim();
    msg.repliedAt = new Date();
    await msg.save();

    res.json({
      success: true,
      message: emailDispatched
        ? `Reply email delivered successfully to ${msg.email}!`
        : `Reply saved in database and status marked as Replied.`,
      data: msg,
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete message (admin)
// @route DELETE /api/admin/messages/:id or DELETE /api/messages/:id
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
  submitMessage,
  getMessages,
  getMessageById,
  markAsRead,
  markAsArchived,
  updateMessageStatus,
  replyToMessage,
  deleteMessage,
};
