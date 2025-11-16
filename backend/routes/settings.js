const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const settingsFilePath = path.join(__dirname, '../settings.json');

// Get API keys
router.get('/', (req, res) => {
  if (fs.existsSync(settingsFilePath)) {
    const settings = JSON.parse(fs.readFileSync(settingsFilePath));
    res.json(settings);
  } else {
    res.json({});
  }
});

// Save API keys
router.post('/', (req, res) => {
  fs.writeFileSync(settingsFilePath, JSON.stringify(req.body));
  res.json({ message: 'Settings saved' });
});

module.exports = router;
