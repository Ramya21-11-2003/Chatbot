import React from 'react';
import { Avatar, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import { Person } from '@mui/icons-material';
import { User } from '../types/User';

interface UserProfileProps {
  user: User;
}

const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  return (
    <ListItem sx={{ px: 2, py: 1 }}>
      <ListItemAvatar>
        <Avatar sx={{ bgcolor: 'primary.main' }}>
          <Person />
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={user.name}
        secondary={user.email}
        primaryTypographyProps={{
          variant: 'subtitle2',
          fontWeight: 'bold',
        }}
        secondaryTypographyProps={{
          variant: 'caption',
        }}
      />
    </ListItem>
  );
};

export default UserProfile;

