const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Trade = sequelize.define('Trade', {
  botId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  symbol: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  orderId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  side: {
    type: DataTypes.STRING, // BUY or SELL
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING, // OPEN or CLOSED
    defaultValue: 'OPEN',
  },
});

module.exports = Trade;
