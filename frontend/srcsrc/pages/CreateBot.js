import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Container, Typography, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CreateBot = () => {
  const [tradingPair, setTradingPair] = useState('');
  const [initialOrderSize, setInitialOrderSize] = useState('');
  const [takeProfitPercentage, setTakeProfitPercentage] = useState('');
  const [indicator, setIndicator] = useState('RSI');
  const navigate = useNavigate();

  const handleSave = async () => {
    const newBot = {
      tradingPair,
      initialOrderSize: parseFloat(initialOrderSize),
      takeProfitPercentage: parseFloat(takeProfitPercentage),
      indicator,
      indicatorSettings: {}, // Will be dynamic based on indicator
      safetyOrders: [], // For simplicity, leave empty for now
    };
    await axios.post('http://localhost:3001/api/bots', newBot);
    navigate('/');
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Create a New Bot</Typography>
      <TextField
        label="Trading Pair (e.g., BTCUSDT)"
        value={tradingPair}
        onChange={(e) => setTradingPair(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Initial Order Size"
        value={initialOrderSize}
        onChange={(e) => setInitialOrderSize(e.target.value)}
        fullWidth
        margin="normal"
        type="number"
      />
      <TextField
        label="Take Profit Percentage"
        value={takeProfitPercentage}
        onChange={(e) => setTakeProfitPercentage(e.target.value)}
        fullWidth
        margin="normal"
        type="number"
      />
      <FormControl fullWidth margin="normal">
        <InputLabel id="indicator-label">Indicator</InputLabel>
        <Select
          labelId="indicator-label"
          id="indicator"
          value={indicator}
          onChange={(e) => setIndicator(e.target.value)}
        >
          <MenuItem value="RSI">RSI</MenuItem>
          <MenuItem value="MACD">MACD</MenuItem>
          <MenuItem value="BollingerBands">Bollinger Bands</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained" color="primary" onClick={handleSave}>
        Create Bot
      </Button>
    </Container>
  );
};

export default CreateBot;
