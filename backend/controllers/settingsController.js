const SiteSettings = require('../models/SiteSettings');

const ALLOWED_SETTINGS_FIELDS = [
  'siteTitle',
  'description',
  'themeMode',
  'contactEmail',
  'phone',
  'location',
  'isUnderMaintenance',
  'accentColor',
];

const getSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) settings = await SiteSettings.create({});
    res.json({ success: true, data: settings });
  } catch (error) { next(error); }
};

const updateSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) settings = new SiteSettings();
    for (const key of ALLOWED_SETTINGS_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, key)) {
        settings[key] = req.body[key];
      }
    }
    await settings.save();
    res.json({ success: true, data: settings, message: 'Settings updated successfully' });
  } catch (error) { next(error); }
};

module.exports = { getSettings, updateSettings };
