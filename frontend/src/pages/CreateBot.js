import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Container, Typography, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CreateBot = () => {
  const [tradingPair, setTradingPair] = useState('');
  const [initialOrderSize, setInitialOrderSize] = useState('');
  const [takeProfitPercentage, setTakeProfitPercentage] = useState('');
  const [indicator, setIndicator] = useState('RSI');
  const [rsiPeriod, setRsiPeriod] = useState('14');
  const [rsiBuyThreshold, setRsiBuyThreshold] = useState('30');
  const [macdFastPeriod, setMacdFastPeriod] = useState('12');
  const [macdSlowPeriod, setMacdSlowPeriod] = useState('26');
  const [macdSignalPeriod, setMacdSignalPeriod] = useState('9');
  const [bbPeriod, setBbPeriod] = useState('20');
  const [bbStdDev, setBbStdDev] = useState('2');
  const [safetyOrderPriceDeviation, setSafetyOrderPriceDeviation] = useState('2');
  const [safetyOrderSize, setSafetyOrderSize] = useState('10');
  const [safetyOrderCount, setSafetyOrderCount] = useState('3');
  const navigate = useNavigate();

  const handleSave = async () => {
    let indicatorSettings = {};
    if (indicator === 'RSI') {
      indicatorSettings = {
        period: parseInt(rsiPeriod),
        buyThreshold: parseInt(rsiBuyThreshold),
      };
    } else if (indicator === 'MACD') {
      indicatorSettings = {
        fastPeriod: parseInt(macdFastPeriod),
        slowPeriod: parseInt(macdSlowPeriod),
        signalPeriod: parseInt(macdSignalPeriod),
      };
    } else if (indicator === 'BollingerBands') {
      indicatorSettings = {
        period: parseInt(bbPeriod),
        stdDev: parseInt(bbStdDev),
      };
    }

    const safetyOrders = [{
      priceDeviation: parseFloat(safetyOrderPriceDeviation),
      size: parseFloat(safetyOrderSize),
      count: parseInt(safetyOrderCount),
    }];

    const newBot = {
      tradingPair,
      initialOrderSize: parseFloat(initialOrderSize),
      takeProfitPercentage: parseFloat(takeProfitPercentage),
      indicator,
      indicatorSettings,
      safetyOrders,
    };
    console.log('Sending bot creation request:', newBot);
    console.log('Sending bot creation request:', newBot);
    console.log('Sending bot creation request:', newBot);
    console.log('Sending bot creation request:', newBot);
    console.log('Sending bot creation request:', newBot);
    console.log('Sending bot creation request:', newBot);
    console.log('Sending bot creation request:', newBot);
    console.log('Sending bot creation request:', newBot);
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
      {indicator === 'RSI' && (
        <>
          <TextField
            label="RSI Period"
            value={rsiPeriod}
            onChange={(e) => setRsiPeriod(e.target.value)}
            fullWidth
            margin="normal"
            type="number"
          />
          <TextField
            label="RSI Buy Threshold"
            value={rsiBuyThreshold}
            onChange={(e) => setRsiBuyThreshold(e.target.value)}
            fullWidth
            margin="normal"
            type="number"
          />
        </>
      )}
      {indicator === 'MACD' && (
        <>
          <TextField
            label="MACD Fast Period"
            value={macdFastPeriod}
            onChange={(e) => setMacdFastPeriod(e.target.value)}
            fullWidth
            margin="normal"
            type="number"
          />
          <TextField
            label="MACD Slow Period"
            value={macdSlowPeriod}
            onChange={(e) => setMacdSlowPeriod(e.target.value)}
            fullWidth
            margin="normal"
            type="number"
          />
          <TextField
            label="MACD Signal Period"
            value={macdSignalPeriod}
            onChange={(e) => setMacdSignalPeriod(e.target.value)}
            fullWidth
            margin="normal"
            type="number"
          />
        </>
      )}
      {indicator === 'BollingerBands' && (
        <>
          <TextField
            label="Bollinger Bands Period"
            value={bbPeriod}
            onChange={(e) => setBbPeriod(e.target.value)}
            fullWidth
            margin="normal"
            type="number"
          />
          <TextField
            label="Bollinger Bands StdDev"
            value={bbStdDev}
            onChange={(e) => setBbStdDev(e.target.value)}
            fullWidth
            margin="normal"
            type="number"
          />
        </>
      )}
      <TextField
        label="Safety Order Price Deviation (%)"
        value={safetyOrderPriceDeviation}
        onChange={(e) => setSafetyOrderPriceDeviation(e.target.value)}
        fullWidth
        margin="normal"
        type="number"
      />
      <TextField
        label="Safety Order Size"
        value={safetyOrderSize}
        onChange={(e) => setSafetyOrderSize(e.target.value)}
        fullWidth
        margin="normal"
        type="number"
      />
      <TextField
        label="Safety Order Count"
        value={safetyOrderCount}
        onChange={(e) => setSafetyOrderCount(e.target.value)}
        fullWidth
        margin="normal"
        type="number"
      />
      <Button variant="contained" color="primary" onClick={handleSave}>
        Create Bot
      </Button>
    </Container>
  );
};

export default CreateBot;
