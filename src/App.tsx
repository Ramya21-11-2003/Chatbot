import React, { useState } from 'react';
import { Box } from '@mui/material';
import Login from './components/Login';
import ChatApp from './components/ChatApp';
import { User } from './types/User';

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Box sx={{ height: '100vh', overflow: 'hidden' }}>
      {user ? (
        <ChatApp user={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </Box>
  );
}

export default App;

