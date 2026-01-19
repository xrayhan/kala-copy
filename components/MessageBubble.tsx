
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
  avatar: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isMe, avatar }) => {
  return (
    <div className={`flex items-end gap-2 mb-4 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isMe && (
        <img 
          src={avatar} 
          alt="avatar" 
          className="w-8 h-8 rounded-full flex-shrink-0"
        />
      )}
      <div className={`flex flex-col max-w-[70%] sm:max-w-[60%] ${isMe ? 'items-end' : 'items-start'}`}>
        {message.image && (
          <div className="mb-1">
            <img 
              src={message.image} 
              alt="shared" 
              className="rounded-2xl max-w-full h-auto border border-gray-100 shadow-sm"
              loading="lazy"
            />
          </div>
        )}
        {message.text && (
          <div 
            className={`px-4 py-2 rounded-2xl text-sm leading-relaxed ${
              isMe 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-gray-100 text-gray-800 rounded-bl-none'
            }`}
          >
            {message.text}
          </div>
        )}
        <span className="text-[10px] text-gray-400 mt-1 px-1">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};

export default MessageBubble;
