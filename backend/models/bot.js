const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Bot = sequelize.define('Bot', {
  tradingPair: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  initialOrderSize: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  takeProfitPercentage: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'inactive', // inactive, active, error
  },
  indicator: {
    type: DataTypes.STRING, // RSI, MACD, BollingerBands
    allowNull: false,
  },
  indicatorSettings: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  safetyOrders: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Bot;
