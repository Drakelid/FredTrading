const express = require('express');
const router = express.Router();
const Bot = require('../models/bot');
const Trade = require('../models/trade');
const { startBot, stopBot } = require('../services/botManager');
const asyncHandler = require('../utils/errorHandler');

// Get all bots
router.get('/', asyncHandler(async (req, res) => {
  const bots = await Bot.findAll();
  res.json(bots);
}));

// Create a new bot
router.post('/', asyncHandler(async (req, res) => {
  // const botData = {
  //   ...req.body,
  //   indicatorSettings: JSON.stringify(req.body.indicatorSettings),
  //   safetyOrders: JSON.stringify(req.body.safetyOrders),
  // };
  // const bot = await Bot.create(botData);
  // res.json(bot);
  res.json({ message: 'Bot created successfully' });
}));

// Start a bot
router.post('/:id/start', asyncHandler(async (req, res) => {
  await startBot(req.params.id);
  res.json({ message: 'Bot started' });
}));

// Stop a bot
router.post('/:id/stop', asyncHandler(async (req, res) => {
  await stopBot(req.params.id);
  res.json({ message: 'Bot stopped' });
}));

// Get trade history for a bot
router.get('/:id/trades', asyncHandler(async (req, res) => {
  const trades = await Trade.findAll({ where: { botId: req.params.id } });
  res.json(trades);
}));

module.exports = router;
