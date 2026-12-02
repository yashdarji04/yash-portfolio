const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  image: { type: String, default: '' },
  technologies: [{ type: String }],
  githubUrl: { type: String, default: '' },
  demoUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  category: {
    type: String,
    enum: ['Web', 'Full-Stack', 'AI/ML', 'Mobile', 'Desktop', 'API', 'Tool', 'Other'],
    default: 'Web',
  },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  completedDate: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
