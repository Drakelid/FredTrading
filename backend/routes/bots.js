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

router.get('/dashboard', asyncHandler(async (req, res) => {
  const bots = await Bot.findAll();
  const dashboardData = [];

  for (const bot of bots) {
    const { data: trades } = await axios.get(`http://localhost:3001/api/bots/${bot.id}/trades`);
    const openTrades = trades.filter(t => t.status === 'OPEN');
    const totalInvestment = openTrades.reduce((sum, trade) => sum + trade.price * trade.quantity, 0);
    const avgPrice = openTrades.reduce((sum, trade) => sum + trade.price, 0) / openTrades.length;
    const { data: ticker } = await axios.get(`https://api.binance.com/api/v3/ticker/price?symbol=${bot.tradingPair}`);
    const currentPrice = parseFloat(ticker.price);
    const pnl = totalInvestment > 0 ? (currentPrice - avgPrice) / avgPrice * 100 : 0;

    dashboardData.push({
      ...bot.toJSON(),
      totalInvestment: totalInvestment.toFixed(2),
      pnl: pnl.toFixed(2),
      safetyOrdersFilled: openTrades.length > 0 ? openTrades.length - 1 : 0,
    });
  }

  res.json(dashboardData);
}));

// Create a new bot
router.post('/', asyncHandler(async (req, res) => {
  const { tradingPair, initialOrderSize, takeProfitPercentage, indicator, indicatorSettings, safetyOrders } = req.body;

  if (!tradingPair || !initialOrderSize || !takeProfitPercentage || !indicator || !indicatorSettings || !safetyOrders) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const botData = {
    tradingPair,
    initialOrderSize,
    takeProfitPercentage,
    indicator,
    indicatorSettings: JSON.stringify(indicatorSettings),
    safetyOrders: JSON.stringify(safetyOrders),
  };

  console.log('Creating bot with data:', botData);

  try {
    const bot = await Bot.create(botData);
    res.json(bot);
  } catch (err) {
    console.error('Error creating bot:', err.stack);
    res.status(500).json({ error: 'Failed to create bot' });
  }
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
