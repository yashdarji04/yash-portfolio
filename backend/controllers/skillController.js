const Skill = require('../models/Skill');

const getSkills = async (req, res, next) => {
  try {
    const filter = req.user ? {} : { isActive: true };
    const skills = await Skill.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: skills });
  } catch (error) { next(error); }
};

const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json({ success: true, data: skill, message: 'Skill added successfully' });
  } catch (error) { next(error); }
};

const updateSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!skill) return res.status(404).json({ success: false, message: 'Skill not found' });
    res.json({ success: true, data: skill, message: 'Skill updated successfully' });
  } catch (error) { next(error); }
};

const deleteSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ success: false, message: 'Skill not found' });
    res.json({ success: true, message: 'Skill deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = { getSkills, createSkill, updateSkill, deleteSkill };
