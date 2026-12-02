const express = require('express');
const router = express.Router();
const { getActiveResume, getAllResumes, uploadResume, setActiveResume, deleteResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/active', getActiveResume);
router.get('/', protect, getAllResumes);
router.post('/upload', protect, upload.single('resume'), uploadResume);
router.patch('/:id/activate', protect, setActiveResume);
router.delete('/:id', protect, deleteResume);

module.exports = router;
