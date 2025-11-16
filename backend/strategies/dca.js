const { calculateRSI, calculateMACD, calculateBollingerBands } = require('../utils/technicalIndicators');
const { createPaperTrade, getOpenPaperTrades } = require('../services/paperTradingService');

const executeDCA = async (bot, closePrices) => {
  try {
    const openTrades = await getOpenPaperTrades(bot.id);

    if (openTrades.length === 0) {
      // No open trades, check for entry condition
      const indicatorValue = await getIndicatorValue(bot, closePrices);
      if (shouldEnter(bot, indicatorValue, closePrices)) {
        await createPaperTrade(bot.id, bot.tradingPair, 'BUY', bot.initialOrderSize, closePrices[closePrices.length - 1]);
      }
    } else {
      // Open trades, check for take profit or safety orders
      const avgPrice = openTrades.reduce((sum, trade) => sum + trade.price, 0) / openTrades.length;
      const currentPrice = closePrices[closePrices.length - 1];
      const pnl = (currentPrice - avgPrice) / avgPrice * 100;

      if (pnl >= bot.takeProfitPercentage) {
        // Take profit
        for (const trade of openTrades) {
          await createPaperTrade(bot.id, bot.tradingPair, 'SELL', trade.quantity, currentPrice);
        }
      } else {
        // Check for safety orders
        const safetyOrders = JSON.parse(bot.safetyOrders);
        for (const order of safetyOrders) {
          if (currentPrice <= avgPrice * (1 - order.priceDeviation)) {
            const openSafetyOrders = openTrades.filter(t => t.price <= avgPrice * (1 - order.priceDeviation));
            if (openSafetyOrders.length < order.count) {
              await createPaperTrade(bot.id, bot.tradingPair, 'BUY', order.size, currentPrice);
            }
          }
        }
      }
    }
  } catch (err) {
    console.error(`Error executing DCA for bot ${bot.id}:`, err);
  }
};

const getIndicatorValue = async (bot, closePrices) => {
  const indicatorSettings = JSON.parse(bot.indicatorSettings);
  switch (bot.indicator) {
    case 'RSI':
      return calculateRSI(closePrices, indicatorSettings.period);
    case 'MACD':
      return calculateMACD(closePrices, indicatorSettings.fastPeriod, indicatorSettings.slowPeriod, indicatorSettings.signalPeriod);
    case 'BollingerBands':
      return calculateBollingerBands(closePrices, indicatorSettings.period, indicatorSettings.stdDev);
    default:
      throw new Error(`Unknown indicator: ${bot.indicator}`);
  }
};

const shouldEnter = (bot, indicatorValue, closePrices) => {
  const indicatorSettings = JSON.parse(bot.indicatorSettings);
  switch (bot.indicator) {
    case 'RSI':
      return indicatorValue[indicatorValue.length - 1] < indicatorSettings.buyThreshold;
    case 'MACD':
      // Buy when MACD crosses above the signal line
      const macd = indicatorValue[indicatorValue.length - 1];
      const previousMacd = indicatorValue[indicatorValue.length - 2];
      return previousMacd.MACD < previousMacd.signal && macd.MACD > macd.signal;
    case 'BollingerBands':
      // Buy when price crosses below the lower band
      const bb = indicatorValue[indicatorValue.length - 1];
      return closePrices[closePrices.length - 1] < bb.lower;
    default:
      return false;
  }
};

module.exports = {
  executeDCA,
};
