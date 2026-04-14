const mongoose = require('mongoose');

const slideSchema = new mongoose.Schema({
  title: String,
  bullets: [String],
  imagePrompt: String,
  emoji: String,
  graph: {
    type: { type: String },
    data: mongoose.Schema.Types.Mixed
  }
}, { _id: false });

const pitchSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  startupName: {
    type: String,
    required: true,
    trim: true
  },
  tagline: String,
  industry: String,
  niche: String,
  category: String,
  theme: String,
  colorPalette: String,
  iconStyle: String,
  recommendedVisuals: [String],
  inputData: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  slides: [slideSchema],
  status: {
    type: String,
    enum: ['generating', 'completed', 'failed'],
    default: 'generating'
  },
  exportCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true // ✅ auto handles createdAt & updatedAt
});

module.exports = mongoose.model('Pitch', pitchSchema);