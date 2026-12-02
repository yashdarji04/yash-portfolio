const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, uploadProfileImage } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getProfile);
router.put('/', protect, updateProfile);
router.post('/image', protect, upload.single('image'), uploadProfileImage);

module.exports = router;
