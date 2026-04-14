require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const pitchRoutes = require('./routes/pitchRoute');

const app = express();

// ✅ Fix mongoose warning
mongoose.set('strictQuery', true);

// ✅ Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ✅ Routes
app.use('/api/auth', authRoutes);

app.use('/api/pitch', pitchRoutes);
// ✅ Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running 🚀',
    time: new Date().toISOString()
  });
});

app.post("/api/generate", async (req, res) => {
  res.json({ message: "Backend working" });
});

// ❌ 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});
console.log("GEMINI KEY:", process.env.GEMINI_API_KEY);
// ❌ Global error handler
app.use((err, req, res, next) => {
  console.error("ERROR:", err);

  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ✅ Connect DB & Start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    console.log('🚀 Server starting...');

    const server = app.listen(PORT, () => {
      console.log(`🔥 Server running on http://localhost:${PORT}`);
    });

    server.on('error', err => {
      if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use. Stop the process using that port or set a different PORT in .env.`);
        process.exit(1);
      }
      throw err;
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
