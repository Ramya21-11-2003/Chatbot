import React from 'react';
import {
  Box,
  Typography,
  Avatar,
  Paper,
  Fade,
  Slide,
} from '@mui/material';
import { SmartToy, Person, ThumbUpAltOutlined, ThumbDownAltOutlined } from '@mui/icons-material';
import { Message } from '../types/User';

interface MessageBubbleProps {
  message: Message;
  showReactions?: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, showReactions }) => {
  const isUser = message.sender === 'user';

  return (
    <Fade in timeout={300}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: isUser ? 'flex-end' : 'flex-start',
          mb: 2,
          animation: 'slideIn 0.3s ease-out',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-end',
            maxWidth: '70%',
            flexDirection: isUser ? 'row-reverse' : 'row',
          }}
        >
          <Avatar
            sx={{
              width: 32,
              height: 32,
              mr: isUser ? 0 : 1,
              ml: isUser ? 1 : 0,
              bgcolor: isUser ? 'primary.main' : 'secondary.main',
            }}
          >
            {isUser ? <Person /> : <SmartToy />}
          </Avatar>
          
          <Slide
            direction={isUser ? 'left' : 'right'}
            in
            timeout={300}
          >
            <Paper
              elevation={2}
              sx={{
                p: 2,
                borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                bgcolor: isUser ? 'primary.main' : '#2d2a3a',
                color: isUser ? 'white' : '#c7b8ff',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  bottom: 0,
                  [isUser ? 'right' : 'left']: -8,
                  width: 0,
                  height: 0,
                  border: `8px solid transparent`,
                  [isUser ? 'borderLeftColor' : 'borderRightColor']: isUser ? 'primary.main' : '#2d2a3a',
                  [isUser ? 'borderBottom' : 'borderBottom']: 'none',
                },
              }}
            >
              <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
                {message.text}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  mt: 0.5,
                  opacity: 0.75,
                  fontSize: '0.75rem',
                }}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Typography>
              {!isUser && showReactions && (
                <Box sx={{ display: 'flex', gap: 1, mt: 1, opacity: 0.85 }}>
                  <ThumbUpAltOutlined fontSize="small" sx={{ cursor: 'pointer' }} />
                  <ThumbDownAltOutlined fontSize="small" sx={{ cursor: 'pointer' }} />
                </Box>
              )}
            </Paper>
          </Slide>
        </Box>
      </Box>
    </Fade>
  );
};

export default MessageBubble;

