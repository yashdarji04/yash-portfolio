const Profile = require('../models/Profile');
const fs = require('fs');
const { resolveSafeUploadPath } = require('../utils/security');

const ALLOWED_PROFILE_FIELDS = [
  'name', 'title', 'titles', 'bio', 'about', 'email', 'phone', 'location',
  'availability', 'githubUrl', 'linkedinUrl', 'twitterUrl', 'instagramUrl',
  'resumeUrl', 'yearsOfExperience', 'projectsCompleted',
];

// @desc  Get profile (public)
// @route GET /api/profile
const getProfile = async (req, res, next) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});
    res.json({ success: true, data: profile });
  } catch (error) { next(error); }
};

// @desc  Update profile (admin)
// @route PUT /api/profile
const updateProfile = async (req, res, next) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();
    for (const key of ALLOWED_PROFILE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, key)) {
        profile[key] = req.body[key];
      }
    }
    await profile.save();
    res.json({ success: true, data: profile, message: 'Profile updated successfully' });
  } catch (error) { next(error); }
};

// @desc  Upload profile image (admin)
// @route POST /api/profile/image
const uploadProfileImage = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    const imageUrl = `/uploads/${req.file.filename}`;
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();
    const oldPath = resolveSafeUploadPath(profile.profileImage);
    if (oldPath && fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    profile.profileImage = imageUrl;
    await profile.save();
    res.json({ success: true, imageUrl, message: 'Profile image uploaded' });
  } catch (error) { next(error); }
};

module.exports = { getProfile, updateProfile, uploadProfileImage };
