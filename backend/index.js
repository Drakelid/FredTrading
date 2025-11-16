const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
const botRoutes = require('./routes/bots');
const settingsRoutes = require('./routes/settings');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/bots', botRoutes);
app.use('/api/settings', settingsRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({ error: err.message });
});

const startServer = async () => {
  await sequelize.sync();
  return app.listen(3001, () => {
    console.log(`Server is running on port 3001`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
