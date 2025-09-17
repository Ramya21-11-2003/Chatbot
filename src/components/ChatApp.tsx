import React, { useRef, useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Paper,
  TextField,
  Button,
  List,
  Divider,
  ListItemButton,
  ListItemText,
  Tooltip,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import SendIcon from '@mui/icons-material/Send';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import { User, Message } from '../types/User';
import UserProfile from './UserProfile';
import MessageBubble from './MessageBubble';

interface ChatAppProps {
  user: User;
  onLogout: () => void;
}

const STORAGE_KEY = 'chat_messages_v1';
const TITLE_KEY = 'chat_title_v1';

const ChatApp: React.FC<ChatAppProps> = ({ user, onLogout }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      type StoredMessage = Omit<Message, 'timestamp'> & { timestamp: string };
      const parsed = JSON.parse(raw) as StoredMessage[];
      return parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
    } catch {
      return [];
    }
  });

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const [title, setTitle] = useState<string>(() => localStorage.getItem(TITLE_KEY) || 'New Chat');
  const [isBotTyping, setIsBotTyping] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(
        messages.map((m) => ({ ...m, timestamp: m.timestamp.toISOString() }))
      )
    );
  }, [messages]);

  useEffect(() => {
    const latestUserMessage = [...messages].reverse().find((m) => m.sender === 'user');
    if (latestUserMessage) {
      const nextTitle = latestUserMessage.text.slice(0, 30) || 'New Chat';
      setTitle(nextTitle);
      localStorage.setItem(TITLE_KEY, nextTitle);
    }
  }, [messages]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate bot reply so messages are visible immediately and have a conversation
    setIsBotTyping(true);
    setTimeout(() => {
      const botMessage: Message = {
        id: (crypto.randomUUID && crypto.randomUUID()) || `${Date.now()}-b`,
        sender: 'bot',
        text: `You said: ${text}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsBotTyping(false);
    }, 400);
  };

  const handleClear = () => {
    setMessages([]);
    setTitle('New Chat');
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(TITLE_KEY, 'New Chat');
  };

  const canSend = input.trim().length > 0;
  const quickSuggestions = ['What can you do?', 'Tell me a joke', 'Help with React', 'Summarize this text'];

  return (
    <Box className="chat-container" sx={{ display: 'flex', height: '100vh' }}>
      <Box className="sidebar" sx={{ width: 300, borderRight: '1px solid', borderColor: 'divider', display: { xs: 'none', sm: 'block' } }}>
        <AppBar position="static" color="transparent" elevation={0}>
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6">Chat</Typography>
            <IconButton onClick={onLogout} color="inherit" size="small">
              <LogoutIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Divider />
        <UserProfile user={user} />
        <Divider />
        <Typography variant="overline" sx={{ px: 2, opacity: 0.7 }}>History</Typography>
        <List sx={{ py: 0 }}>
          <ListItemButton selected>
            <ListItemText
              primary={title}
              secondary={`${messages.length} messages`}
              primaryTypographyProps={{ noWrap: true }}
              secondaryTypographyProps={{ noWrap: true }}
            />
            <Tooltip title="Clear conversation">
              <IconButton size="small" onClick={handleClear}>
                <DeleteSweepIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </ListItemButton>
        </List>
      </Box>

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <AppBar position="static" color="primary">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6">Assistant</Typography>
            <Button
              onClick={onLogout}
              color="inherit"
              startIcon={<PowerSettingsNewIcon />}
              variant="outlined"
              sx={{ textTransform: 'none', borderColor: 'rgba(255,255,255,0.4)' }}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
          <List sx={{ display: 'flex', flexDirection: 'column' }}>
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} showReactions={!isUserMessage(m)} />
            ))}
            {isBotTyping && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <div className="typing-indicator" aria-live="polite">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>Assistant is typing…</Typography>
              </Box>
            )}
          </List>
          <div ref={listEndRef} />
        </Box>

        <Box sx={{ px: 2, pb: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {messages.length === 0 && quickSuggestions.map((s) => (
            <Button key={s} size="small" variant="outlined" onClick={() => setInput(s)}>
              {s}
            </Button>
          ))}
        </Box>
        <Paper elevation={3} sx={{ p: 1.5, display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            fullWidth
            placeholder="Type a message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <Button
            variant="contained"
            endIcon={<SendIcon />}
            className="send-button"
            disabled={!canSend}
            onClick={handleSend}
          >
            Send
          </Button>
        </Paper>
      </Box>
    </Box>
  );
};

function isUserMessage(m: Message) {
  return m.sender === 'user';
}

export default ChatApp;


