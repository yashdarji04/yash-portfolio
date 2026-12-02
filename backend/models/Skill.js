const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: [
      'AI & Machine Learning',
      'AI/ML Libraries',
      'Frontend',
      'Backend',
      'Database',
      'Programming Languages',
      'Tools',
      'Other',
    ],
    default: 'Frontend',
  },
  level: { type: Number, min: 0, max: 100, default: 80 },
  icon: { type: String, default: '' },
  description: { type: String, default: '' },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
