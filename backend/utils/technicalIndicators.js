const ti = require('technicalindicators');

const calculateRSI = async (closePrices, period = 14) => {
  const rsi = ti.RSI.calculate({
    values: closePrices,
    period,
  });
  return rsi;
};

const calculateMACD = async (closePrices, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) => {
  const macd = ti.MACD.calculate({
    values: closePrices,
    fastPeriod,
    slowPeriod,
    signalPeriod,
    SimpleMAOscillator: false,
    SimpleMASignal: false,
  });
  return macd;
};

const calculateBollingerBands = async (closePrices, period = 20, stdDev = 2) => {
  const bb = ti.BollingerBands.calculate({
    values: closePrices,
    period,
    stdDev,
  });
  return bb;
};

module.exports = {
  calculateRSI,
  calculateMACD,
  calculateBollingerBands,
};
