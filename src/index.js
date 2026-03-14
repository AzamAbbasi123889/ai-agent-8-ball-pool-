const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const chetoRoutes = require('./routes/cheto');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/components', express.static(path.join(__dirname, 'components')));

// API Routes
app.use('/api/cheto', chetoRoutes);

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Cheto Tools server running on port ${PORT}`);
  console.log(`🎱 Frontend: http://localhost:${PORT}`);
  console.log(`🤖 API: http://localhost:${PORT}/api/cheto/`);
});

module.exports = app;