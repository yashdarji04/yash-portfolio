const mongoose = require('mongoose');

const SiteSettingsSchema = new mongoose.Schema({
  siteTitle: { type: String, default: 'Yash Darji — Portfolio' },
  description: { type: String, default: 'Full Stack Developer Portfolio' },
  themeMode: { type: String, enum: ['light', 'dark'], default: 'dark' },
  contactEmail: { type: String, default: '' },
  phone: { type: String, default: '' },
  location: { type: String, default: 'Ahmedabad, Gujarat, India' },
  isUnderMaintenance: { type: Boolean, default: false },
  accentColor: { type: String, default: '#7c3aed' },
}, { timestamps: true });

module.exports = mongoose.model('SiteSettings', SiteSettingsSchema);
