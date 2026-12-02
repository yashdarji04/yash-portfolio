const Project = require('../models/Project');
const fs = require('fs');
const { resolveSafeUploadPath } = require('../utils/security');

const getProjects = async (req, res, next) => {
  try {
    const filter = req.user ? {} : { isActive: true };
    const projects = await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 });
    res.json({ success: true, data: projects });
  } catch (error) { next(error); }
};

const createProject = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.technologies === 'string') data.technologies = data.technologies.split(',').map(t => t.trim());
    if (req.file) data.image = `/uploads/${req.file.filename}`;
    const project = await Project.create(data);
    res.status(201).json({ success: true, data: project, message: 'Project added successfully' });
  } catch (error) { next(error); }
};

const updateProject = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.technologies === 'string') data.technologies = data.technologies.split(',').map(t => t.trim());
    if (req.file) {
      const existing = await Project.findById(req.params.id);
      const oldPath = resolveSafeUploadPath(existing?.image);
      if (oldPath && fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      data.image = `/uploads/${req.file.filename}`;
    }
    const project = await Project.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project, message: 'Project updated successfully' });
  } catch (error) { next(error); }
};

const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    const imgPath = resolveSafeUploadPath(project.image);
    if (imgPath && fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = { getProjects, createProject, updateProject, deleteProject };
