
import { Conversation, UserProfile } from './types';

export const CURRENT_USER: UserProfile = {
  id: 'user_1',
  name: 'Me',
  avatar: 'https://picsum.photos/seed/me/100/100',
};

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'kala_kopi_ai',
    name: 'Kala Copy AI',
    avatar: 'https://images.unsplash.com/photo-1675557009875-436f5993936f?w=100&h=100&fit=crop',
    lastMessage: 'Kala Copy Version is ready. How can I help you?',
    lastTimestamp: Date.now(),
    isOnline: true,
  },
  {
    id: 'sarah_smith',
    name: 'Sarah Smith',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    lastMessage: 'The new UI is amazing!',
    lastTimestamp: Date.now() - 3600000,
    isOnline: false,
  },
  {
    id: 'john_doe',
    name: 'John Doe',
    avatar: 'https://picsum.photos/seed/john/100/100',
    lastMessage: 'Did Patwary sir update the AI?',
    lastTimestamp: Date.now() - 7200000,
    isOnline: true,
  },
  {
    id: 'design_team',
    name: 'Design Team',
    avatar: 'https://picsum.photos/seed/team/100/100',
    lastMessage: 'Let\'s check the new features.',
    lastTimestamp: Date.now() - 86400000,
    isOnline: true,
  },
];
