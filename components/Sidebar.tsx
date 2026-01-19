
import React from 'react';
import { Conversation, UserProfile } from '../types';

interface SidebarProps {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  currentUser: UserProfile;
}

const Sidebar: React.FC<SidebarProps> = ({ conversations, activeId, onSelect, currentUser }) => {
  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200 w-full sm:w-[360px]">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-black">Chats</h1>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pb-2">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search Messenger" 
            className="w-full bg-gray-100 rounded-full py-2 px-10 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 absolute left-4 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Active Stories Bar */}
      <div className="flex gap-4 overflow-x-auto px-4 py-3 no-scrollbar scroll-smooth">
        <div className="flex flex-col items-center gap-1 min-w-[64px]">
          <div className="relative p-[2px] rounded-full border border-dashed border-gray-300">
             <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
               </svg>
             </div>
          </div>
          <span className="text-[11px] text-gray-500">Your Story</span>
        </div>
        {conversations.filter(c => c.isOnline).map(conv => (
          <div key={`story-${conv.id}`} className="flex flex-col items-center gap-1 min-w-[64px] cursor-pointer">
            <div className="relative p-[2px] rounded-full border-2 border-blue-500">
              <img src={conv.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-[11px] text-gray-600 truncate w-full text-center">{conv.name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conv) => (
          <div 
            key={conv.id}
            onClick={() => onSelect(conv.id)}
            className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors relative ${
              activeId === conv.id ? 'bg-blue-50/50' : 'hover:bg-gray-50'
            }`}
          >
            <div className="relative flex-shrink-0">
              <img 
                src={conv.avatar} 
                alt={conv.name} 
                className="w-14 h-14 rounded-full object-cover border border-gray-100" 
              />
              {conv.isOnline && (
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-0.5">
                <h3 className={`text-[15px] truncate ${activeId === conv.id || conv.lastMessage?.includes('AI') ? 'font-bold' : 'font-semibold'} text-gray-900`}>
                  {conv.name}
                </h3>
                <span className="text-[12px] text-gray-400 whitespace-nowrap ml-2">
                  {new Date(conv.lastTimestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                </span>
              </div>
              <p className={`text-[13px] truncate ${activeId === conv.id ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                {conv.lastMessage}
              </p>
            </div>
            {activeId === conv.id && (
              <div className="absolute right-0 w-1 h-12 bg-blue-600 rounded-l-full"></div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Profile */}
      <div className="p-4 border-t border-gray-100 flex items-center gap-3 bg-white">
        <img src={currentUser.avatar} alt="Me" className="w-10 h-10 rounded-full shadow-sm ring-1 ring-gray-100" />
        <div className="flex-1">
          <p className="text-[14px] font-bold text-gray-900">{currentUser.name}</p>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <p className="text-[11px] text-gray-500 font-medium uppercase tracking-wider">Online</p>
          </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
