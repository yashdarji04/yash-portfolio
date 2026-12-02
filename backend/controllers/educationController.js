const Education = require('../models/Education');

const getEducation = async (req, res, next) => {
  try {
    const edu = await Education.find().sort({ order: 1, startYear: -1 });
    res.json({ success: true, data: edu });
  } catch (error) { next(error); }
};

const createEducation = async (req, res, next) => {
  try {
    const edu = await Education.create(req.body);
    res.status(201).json({ success: true, data: edu, message: 'Education added successfully' });
  } catch (error) { next(error); }
};

const updateEducation = async (req, res, next) => {
  try {
    const edu = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!edu) return res.status(404).json({ success: false, message: 'Education not found' });
    res.json({ success: true, data: edu, message: 'Education updated successfully' });
  } catch (error) { next(error); }
};

const deleteEducation = async (req, res, next) => {
  try {
    const edu = await Education.findByIdAndDelete(req.params.id);
    if (!edu) return res.status(404).json({ success: false, message: 'Education not found' });
    res.json({ success: true, message: 'Education deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = { getEducation, createEducation, updateEducation, deleteEducation };
