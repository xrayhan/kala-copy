
export interface Message {
  id: string;
  text?: string;
  image?: string;
  senderId: string;
  timestamp: number;
  isAI?: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage?: string;
  lastTimestamp: number;
  isOnline: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
}
