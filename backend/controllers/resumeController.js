const Resume = require('../models/Resume');
const fs = require('fs');
const { resolveSafeUploadPath } = require('../utils/security');

const getActiveResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ isActive: true }).sort({ createdAt: -1 });
    res.json({ success: true, data: resume });
  } catch (error) { next(error); }
};

const getAllResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 });
    res.json({ success: true, data: resumes });
  } catch (error) { next(error); }
};

const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    // Deactivate all previous
    await Resume.updateMany({}, { isActive: false });
    const resume = await Resume.create({
      fileName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      isActive: true,
    });
    res.status(201).json({ success: true, data: resume, message: 'Resume uploaded and set as active' });
  } catch (error) { next(error); }
};

const setActiveResume = async (req, res, next) => {
  try {
    await Resume.updateMany({}, { isActive: false });
    const resume = await Resume.findByIdAndUpdate(req.params.id, { isActive: true }, { new: true });
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
    res.json({ success: true, data: resume, message: 'Resume set as active' });
  } catch (error) { next(error); }
};

const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findByIdAndDelete(req.params.id);
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
    const filePath = resolveSafeUploadPath(resume.fileUrl);
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
    res.json({ success: true, message: 'Resume deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = { getActiveResume, getAllResumes, uploadResume, setActiveResume, deleteResume };
