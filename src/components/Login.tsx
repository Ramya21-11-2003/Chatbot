import React, { useState } from 'react';
import { Box, Paper, TextField, Button, Typography, Stack } from '@mui/material';
import { SmartToy } from '@mui/icons-material';
import { User } from '../types/User';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    onLogin({ id: Date.now().toString(), name, email });
  };

  return (
    <Box sx={{ minHeight: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper elevation={6} sx={{ p: { xs: 2, sm: 4 }, width: '100%', maxWidth: 900 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center">
          <Box sx={{ flex: 1, width: '100%' }}>
            <Typography variant="h5" gutterBottom>
              Welcome to your AI Chatbot
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
              Sign in to start chatting. The assistant is excited to help!
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth required />
              <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth required />
              <Button type="submit" variant="contained" size="large" className="send-button" disabled={!name || !email}>
                Continue
              </Button>
            </Box>
          </Box>

          <Box sx={{ flex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Box sx={{ position: 'relative', width: 260, height: 260 }} className="bot-float">
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background: (theme) => `radial-gradient( circle at 30% 30%, ${theme.palette.primary.main}40, transparent 60% )`,
                  filter: 'blur(20px)'
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box sx={{ width: 160, height: 160, borderRadius: '24px', bgcolor: 'background.paper', boxShadow: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <SmartToy sx={{ fontSize: 96, color: 'primary.main' }} />
                </Box>
              </Box>
              <Box sx={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: -4 }}>
                <div className="typing-indicator" aria-hidden>
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Login;


