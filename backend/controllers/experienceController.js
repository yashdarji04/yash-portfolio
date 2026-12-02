const Experience = require('../models/Experience');

const getExperience = async (req, res, next) => {
  try {
    const exp = await Experience.find().sort({ isCurrent: -1, startDate: -1 });
    res.json({ success: true, data: exp });
  } catch (error) { next(error); }
};

const createExperience = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.technologies === 'string') data.technologies = data.technologies.split(',').map(t => t.trim());
    const exp = await Experience.create(data);
    res.status(201).json({ success: true, data: exp, message: 'Experience added successfully' });
  } catch (error) { next(error); }
};

const updateExperience = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.technologies === 'string') data.technologies = data.technologies.split(',').map(t => t.trim());
    const exp = await Experience.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!exp) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, data: exp, message: 'Experience updated successfully' });
  } catch (error) { next(error); }
};

const deleteExperience = async (req, res, next) => {
  try {
    const exp = await Experience.findByIdAndDelete(req.params.id);
    if (!exp) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, message: 'Experience deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = { getExperience, createExperience, updateExperience, deleteExperience };
