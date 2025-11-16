import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Container, Typography, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [bots, setBots] = useState([]);

  const fetchBots = async () => {
    const { data } = await axios.get('http://localhost:3001/api/bots');
    for (const bot of data) {
      const { data: trades } = await axios.get(`http://localhost:3001/api/bots/${bot.id}/trades`);
      const openTrades = trades.filter(t => t.status === 'OPEN');
      const totalInvestment = openTrades.reduce((sum, trade) => sum + trade.price * trade.quantity, 0);
      const avgPrice = openTrades.reduce((sum, trade) => sum + trade.price, 0) / openTrades.length;
      const { data: ticker } = await axios.get(`https://api.binance.com/api/v3/ticker/price?symbol=${bot.tradingPair}`);
      const currentPrice = parseFloat(ticker.price);
      const pnl = totalInvestment > 0 ? (currentPrice - avgPrice) / avgPrice * 100 : 0;

      bot.totalInvestment = totalInvestment.toFixed(2);
      bot.pnl = pnl.toFixed(2);
      bot.safetyOrdersFilled = openTrades.length - 1;
    }
    setBots(data);
  };

  useEffect(() => {
    fetchBots();
  }, []);

  const startBot = async (id) => {
    await axios.post(`http://localhost:3001/api/bots/${id}/start`);
    fetchBots();
  };

  const stopBot = async (id) => {
    await axios.post(`http://localhost:3001/api/bots/${id}/stop`);
    fetchBots();
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Button component={Link} to="/create-bot" variant="contained" color="primary">
        Create New Bot
      </Button>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Trading Pair</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Total Investment</TableCell>
            <TableCell>P/L (%)</TableCell>
            <TableCell>Safety Orders</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bots.map((bot) => (
            <TableRow key={bot.id}>
              <TableCell>{bot.tradingPair}</TableCell>
              <TableCell>{bot.status}</TableCell>
              <TableCell>{bot.totalInvestment}</TableCell>
              <TableCell>{bot.pnl}</TableCell>
              <TableCell>{bot.safetyOrdersFilled}</TableCell>
              <TableCell>
                <Button onClick={() => startBot(bot.id)}>Start</Button>
                <Button onClick={() => stopBot(bot.id)}>Stop</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
};

export default Dashboard;
