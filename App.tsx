
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';
import { Message, Conversation } from './types';
import { INITIAL_CONVERSATIONS, CURRENT_USER } from './constants';
import { getAIResponse } from './services/geminiService';

const App: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = useState<string>(INITIAL_CONVERSATIONS[0].id);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    'kala_kopi_ai': [
      {
        id: 'welcome_1',
        text: 'Halo! I am Kala Copy AI. Built by Patwary sir to be your smartest assistant. How can I help you today? ☕️',
        senderId: 'kala_kopi_ai',
        timestamp: Date.now() - 60000,
        isAI: true
      }
    ]
  });
  const [isTyping, setIsTyping] = useState(false);
  const [isMobileListVisible, setIsMobileListVisible] = useState(true);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeChat = conversations.find(c => c.id === activeChatId) || conversations[0];
  const currentMessages = messages[activeChatId] || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages, isTyping]);

  const handleSelectChat = (id: string) => {
    setActiveChatId(id);
    setIsMobileListVisible(false);
  };

  const addMessage = (chatId: string, message: Partial<Message>) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: CURRENT_USER.id,
      timestamp: Date.now(),
      ...message
    } as Message;

    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), newMessage]
    }));

    setConversations(prev => prev.map(c => 
      c.id === chatId 
        ? { ...c, lastMessage: newMessage.text || 'Shared an image', lastTimestamp: newMessage.timestamp } 
        : c
    ));

    return newMessage;
  };

  const handleSendMessage = async (text: string, image?: string) => {
    addMessage(activeChatId, { text, image, senderId: CURRENT_USER.id });

    if (activeChatId === 'kala_kopi_ai') {
      setIsTyping(true);
      const aiResponse = await getAIResponse(text || "Help me with this image", image);
      setIsTyping(false);
      
      addMessage('kala_kopi_ai', { 
        text: aiResponse, 
        senderId: 'kala_kopi_ai', 
        isAI: true 
      });
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden text-gray-900">
      {/* Sidebar Section */}
      <div className={`${isMobileListVisible ? 'flex' : 'hidden'} sm:flex h-full w-full sm:w-auto transition-all duration-300`}>
        <Sidebar 
          conversations={conversations} 
          activeId={activeChatId} 
          onSelect={handleSelectChat}
          currentUser={CURRENT_USER}
        />
      </div>

      {/* Main Chat Section */}
      <div className={`${!isMobileListVisible ? 'flex' : 'hidden'} sm:flex flex-1 flex-col h-full bg-white relative`}>
        {/* Chat Header */}
        <div className="h-16 px-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0 bg-white/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileListVisible(true)}
              className="sm:hidden p-2 -ml-2 text-blue-600 active:scale-90 transition-transform"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="relative group cursor-pointer">
              <img src={activeChat.avatar} alt="" className="w-10 h-10 rounded-full object-cover shadow-sm transition-transform group-hover:scale-105" />
              {activeChat.isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div className="flex flex-col">
              <h2 className="text-[15px] font-bold text-gray-900 leading-none mb-0.5">{activeChat.name}</h2>
              <p className="text-[11px] text-gray-500 font-medium">
                {activeChat.isOnline ? 'Active now' : 'Active 1h ago'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1 sm:gap-2">
            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-95" title="Audio Call">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </button>
            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-95" title="Video Call">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
            </button>
            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-95" title="Info">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Message Viewport */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 py-2 scroll-smooth"
        >
          {/* Conversation Starter Profile */}
          <div className="flex flex-col items-center my-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <img src={activeChat.avatar} alt="" className="w-24 h-24 rounded-full mb-4 shadow-lg border-4 border-white ring-1 ring-gray-100" />
            <h3 className="text-xl font-bold text-gray-900">{activeChat.name}</h3>
            <p className="text-[13px] text-gray-500 max-w-[240px] text-center mt-1">
              You're chatting in Kala Copy Version. {activeChat.id === 'kala_kopi_ai' ? 'Built by Patwary sir.' : `Say hi to ${activeChat.name.split(' ')[0]}!`}
            </p>
          </div>

          {currentMessages.map((msg) => (
            <MessageBubble 
              key={msg.id} 
              message={msg} 
              isMe={msg.senderId === CURRENT_USER.id}
              avatar={activeChat.avatar}
            />
          ))}
          
          {isTyping && (
            <div className="flex items-end gap-2 mb-6 animate-pulse">
              <img src={activeChat.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
              <div className="bg-gray-100 px-4 py-3 rounded-2xl flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
              </div>
            </div>
          )}
        </div>

        {/* Action Input Section */}
        <ChatInput onSend={handleSendMessage} />
      </div>
    </div>
  );
};

export default App;
