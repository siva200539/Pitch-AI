const mongoose = require('mongoose');
const Pitch = require('../models/Pitch');
const { generatePitchDeck } = require('../services/aiService');
const { generatePPT } = require('../services/pptService');

// helper: demo user fallback
const getUserId = (req) => req.body.userId || "demo-user";

// POST /api/pitch/generate
exports.generate = async (req, res) => {
  try {
    const userId = getUserId(req);
    const inputData = req.body;

    const { startupName, industry } = inputData;

    if (!startupName) {
      return res.status(400).json({ message: 'Startup name is required.' });
    }

    // Create pitch record
    const pitch = await Pitch.create({
      userId,
      startupName,
      industry,
      inputData,
      status: 'generating'
    });

    // Call AI
    let aiResult;
    try {
      aiResult = await generatePitchDeck(inputData);
    } catch (aiErr) {
      await Pitch.findByIdAndUpdate(pitch._id, { status: 'failed' });
      return res.status(500).json({ message: aiErr.message });
    }

    // Update pitch
    const updatedPitch = await Pitch.findByIdAndUpdate(
      pitch._id,
      {
        niche: aiResult.niche,
        category: aiResult.category,
        theme: aiResult.theme,
        colorPalette: aiResult.colorPalette,
        iconStyle: aiResult.iconStyle,
        recommendedVisuals: aiResult.recommendedVisuals || [],
        slides: aiResult.slides,
        status: 'completed'
      },
      { new: true }
    );

    res.status(201).json({ pitch: updatedPitch });

  } catch (err) {
    console.error('Generate pitch error:', err);
    res.status(500).json({ message: 'Failed to generate pitch deck.' });
  }
};

// GET /api/pitch/history
exports.history = async (req, res) => {
  try {
    const userId = getUserId(req);

    const pitches = await Pitch.find({ userId, status: 'completed' })
      .select('-slides -inputData')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ pitches });

  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch pitch history.' });
  }
};

// GET /api/pitch/:id
exports.getOne = async (req, res) => {
  try {
    const userId = getUserId(req);

    const pitch = await Pitch.findOne({
      _id: req.params.id,
      userId
    });

    if (!pitch) {
      return res.status(404).json({ message: 'Pitch not found.' });
    }

    res.json({ pitch });

  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch pitch.' });
  }
};

// DELETE /api/pitch/:id
exports.deletePitch = async (req, res) => {
  try {
    const userId = getUserId(req);

    const pitch = await Pitch.findOneAndDelete({
      _id: req.params.id,
      userId
    });

    if (!pitch) {
      return res.status(404).json({ message: 'Pitch not found.' });
    }

    res.json({ message: 'Pitch deleted successfully.' });

  } catch (err) {
    res.status(500).json({ message: 'Failed to delete pitch.' });
  }
};

// PUT /api/pitch/:id
exports.updatePitch = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { slides } = req.body;

    const pitch = await Pitch.findOneAndUpdate(
      { _id: req.params.id, userId },
      { slides, updatedAt: Date.now() },
      { new: true }
    );

    if (!pitch) {
      return res.status(404).json({ message: 'Pitch not found.' });
    }

    res.json({ pitch });

  } catch (err) {
    res.status(500).json({ message: 'Failed to update pitch.' });
  }
};

// GET /api/pitch/stats
exports.getStats = async (req, res) => {
  try {
    const userId = getUserId(req);

    const total = await Pitch.countDocuments({
      userId,
      status: 'completed'
    });

    const recent = await Pitch.find({
      userId,
      status: 'completed'
    })
      .select('startupName niche createdAt')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({ total, recent });

  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch stats.' });
  }
};

// GET /api/pitch/:id/export/ppt
exports.exportPPT = async (req, res) => {
  try {
    const userId = getUserId(req);

    const pitch = await Pitch.findOne({
      _id: req.params.id,
      userId
    });

    if (!pitch) {
      return res.status(404).json({ message: 'Pitch not found.' });
    }

    const buffer = await generatePPT(pitch);

    await Pitch.findByIdAndUpdate(pitch._id, {
      $inc: { exportCount: 1 }
    });

    const filename = `${pitch.startupName.replace(/\s+/g, '_')}_PitchDeck.pptx`;

    res.set({
      'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': buffer.length
    });

    res.send(buffer);

  } catch (err) {
    console.error('PPT export error:', err);
    res.status(500).json({ message: 'Failed to generate PPT.' });
  }
};