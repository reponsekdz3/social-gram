import React, { useState } from 'react';
import { chats, users } from '../../data/mockData';
import { Chat } from '../../types';
import { PaperAirplaneIcon } from '../../constants';

const ChatListItem: React.FC<{ chat: Chat; isActive: boolean; onClick: () => void }> = ({ chat, isActive, onClick }) => {
    const otherUser = chat.users.find(u => u.id !== '1'); // Assuming current user is '1'
    if (!otherUser) return null;

    return (
        <div onClick={onClick} className={`flex items-center p-3 cursor-pointer rounded-lg ${isActive ? 'bg-foreground-light' : 'hover:bg-foreground-light'}`}>
            <div className="relative">
                <img src={otherUser.avatar} alt={otherUser.username} className="w-14 h-14 rounded-full" />
                {otherUser.isOnline && <span className="absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full bg-positive ring-2 ring-foreground"></span>}
            </div>
            <div className="ml-4 flex-grow overflow-hidden">
                <p className="font-semibold truncate">{otherUser.name}</p>
                <p className={`text-sm truncate ${!chat.lastMessage.isRead && chat.lastMessage.sender.id !== '1' ? 'text-primary font-bold' : 'text-secondary'}`}>{chat.lastMessage.content}</p>
            </div>
            <p className="text-xs text-secondary ml-2 flex-shrink-0">{chat.lastMessage.timestamp}</p>
        </div>
    );
};


const MessagesPage: React.FC = () => {
    const [activeChatId, setActiveChatId] = useState<string | null>(chats[0]?.id || null);
    const activeChat = chats.find(c => c.id === activeChatId);
    const currentUser = users.find(u => u.id === '1'); // Assuming current user is '1'

    if (!currentUser) return <div>Loading...</div>;

    const otherUser = activeChat?.users.find(u => u.id !== currentUser.id);

    return (
        <div className="flex h-[calc(100vh-4rem)] max-w-5xl mx-auto bg-foreground rounded-lg shadow-lg border border-foreground-light">
            {/* Chat List */}
            <div className="w-full md:w-1/3 border-r border-foreground-light flex flex-col">
                <header className="p-4 border-b border-foreground-light text-center">
                    <h1 className="text-2xl font-bold">{currentUser.username}</h1>
                </header>
                <div className="flex-grow p-2 space-y-2 overflow-y-auto">
                    {chats.map(chat => (
                        <ChatListItem key={chat.id} chat={chat} isActive={activeChatId === chat.id} onClick={() => setActiveChatId(chat.id)} />
                    ))}
                </div>
            </div>

            {/* Conversation View */}
            <div className="hidden md:w-2/3 md:flex flex-col">
                {activeChat && otherUser ? (
                    <>
                    <header className="p-4 border-b border-foreground-light flex items-center">
                        <img src={otherUser.avatar} alt={otherUser.username} className="w-10 h-10 rounded-full" />
                        <p className="ml-3 font-semibold">{otherUser.name}</p>
                    </header>
                    <main className="flex-grow p-4 space-y-4 overflow-y-auto flex flex-col-reverse">
                        <div className="space-y-4">
                        {activeChat.messages.slice().reverse().map(message => (
                             <div key={message.id} className={`flex items-end gap-2 ${message.sender.id === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                                {message.sender.id !== currentUser.id && <img src={message.sender.avatar} alt={message.sender.username} className="w-8 h-8 rounded-full" />}
                                <div className={`max-w-xs lg:max-w-md p-3 rounded-2xl ${message.sender.id === currentUser.id ? 'bg-accent text-white rounded-br-none' : 'bg-foreground-light rounded-bl-none'}`}>
                                    <p>{message.content}</p>
                                    <p className="text-xs mt-1 text-right opacity-70">{message.timestamp}</p>
                                </div>
                            </div>
                        ))}
                        </div>
                    </main>
                    <footer className="p-4 border-t border-foreground-light">
                        <div className="flex items-center bg-foreground-light rounded-full px-4 py-2">
                            <input type="text" placeholder="Message..." className="w-full bg-transparent focus:outline-none"/>
                            <button className="ml-3 text-accent"><PaperAirplaneIcon className="w-6 h-6"/></button>
                        </div>
                    </footer>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                            <PaperAirplaneIcon className="w-24 h-24 text-secondary mx-auto"/>
                            <h2 className="mt-4 text-2xl font-bold">Your Messages</h2>
                            <p className="text-secondary text-lg">Select a chat to start messaging</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MessagesPage;
