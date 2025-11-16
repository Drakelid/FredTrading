const Trade = require('../models/trade');

const createPaperTrade = async (botId, symbol, side, quantity, price) => {
  const orderId = `paper-${Date.now()}`;
  const trade = await Trade.create({
    botId,
    symbol,
    orderId,
    price,
    quantity,
    side,
  });
  return trade;
};

const getOpenPaperTrades = async (botId) => {
  return Trade.findAll({ where: { botId, status: 'OPEN' } });
};

const closePaperTrade = async (tradeId) => {
  const trade = await Trade.findByPk(tradeId);
  if (trade) {
    trade.status = 'CLOSED';
    await trade.save();
  }
  return trade;
};

module.exports = {
  createPaperTrade,
  getOpenPaperTrades,
  closePaperTrade,
};
