require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Connect Database
connectDB();

const app = express();

// Hide framework fingerprint & enforce baseline security headers
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// CORS
app.use(cors({
  origin: [process.env.CLIENT_URL || 'http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files statically with nosniff
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'), {
    dotfiles: 'deny',
    setHeaders: (res) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
    },
  })
);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'Portfolio API is running' }));

// Mount Routes
app.use('/api/auth',            require('./routes/auth'));
app.use('/api/profile',         require('./routes/profile'));
app.use('/api/skills',          require('./routes/skills'));
app.use('/api/projects',        require('./routes/projects'));
app.use('/api/experience',      require('./routes/experience'));
app.use('/api/education',       require('./routes/education'));
app.use('/api/services',        require('./routes/services'));
app.use('/api/resume',          require('./routes/resume'));
app.use('/api/messages',        require('./routes/messages'));
app.use('/api/contact',         require('./routes/contact'));       // Gmail API contact form
app.use('/api/admin/messages',  require('./routes/contact'));       // Admin messages (same controller)
app.use('/api/social-links',    require('./routes/socialLinks'));
app.use('/api/settings',        require('./routes/settings'));
app.use('/api/dashboard',       require('./routes/dashboard'));

// Error Handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 API docs: http://localhost:${PORT}/api/health`);
});
