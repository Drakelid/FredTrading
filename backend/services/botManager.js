const Bot = require('../models/bot');
const binance = require('./binanceService');
const { calculateRSI, calculateMACD, calculateBollingerBands } = require('../utils/technicalIndicators');

const activeBots = new Map();

const startBot = async (botId) => {
  const bot = await Bot.findByPk(botId);
  if (!bot) {
    throw new Error('Bot not found');
  }

  if (activeBots.has(botId)) {
    return; // Bot already running
  }

  const tradeStream = binance.websockets.chart(bot.tradingPair, '1m', async (symbol, interval, chart) => {
    const closePrices = Object.values(chart).map(candle => parseFloat(candle.close));
    await executeDCA(bot, closePrices);
  });

  activeBots.set(botId, { bot, tradeStream });
  bot.status = 'active';
  await bot.save();
};

const stopBot = async (botId) => {
  const activeBot = activeBots.get(botId);
  if (activeBot) {
    binance.websockets.terminate(activeBot.tradeStream);
    activeBots.delete(botId);
    const bot = await Bot.findByPk(botId);
    bot.status = 'inactive';
    await bot.save();
  }
};

module.exports = {
  startBot,
  stopBot,
};
