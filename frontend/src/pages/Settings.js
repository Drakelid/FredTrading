import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TextField, Button, Container, Typography } from '@mui/material';

const Settings = () => {
  const [apiKey, setApiKey] = useState('');
  const [apiSecret, setApiSecret] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await axios.get('http://localhost:3001/api/settings');
      setApiKey(data.apiKey || '');
      setApiSecret(data.apiSecret || '');
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    await axios.post('http://localhost:3001/api/settings', { apiKey, apiSecret });
    alert('Settings saved!');
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Settings</Typography>
      <TextField
        label="API Key"
        value={apiKey}
        onChange={(e) => setApiKey(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="API Secret"
        value={apiSecret}
        onChange={(e) => setApiSecret(e.target.value)}
        fullWidth
        margin="normal"
        type="password"
      />
      <Button variant="contained" color="primary" onClick={handleSave}>
        Save
      </Button>
    </Container>
  );
};

export default Settings;
