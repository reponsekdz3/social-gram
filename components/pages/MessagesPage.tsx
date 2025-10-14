import React, { useState } from 'react';
import { conversations } from '../../data/mockData';
import { Conversation, Message } from '../../types';
import { PaperAirplaneIcon } from '../../constants';

const MessagesPage: React.FC = () => {
    const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);

    const ConversationItem: React.FC<{ conv: Conversation; isSelected: boolean; onSelect: () => void }> = ({ conv, isSelected, onSelect }) => (
        <div onClick={onSelect} className={`flex items-center p-3 rounded-lg cursor-pointer ${isSelected ? 'bg-foreground-light' : 'hover:bg-foreground-light'}`}>
            <div className="relative">
                <img src={conv.user.avatar} alt={conv.user.username} className="w-14 h-14 rounded-full" />
                {conv.unreadCount > 0 && 
                    <span className="absolute top-0 right-0 w-5 h-5 bg-negative text-white text-xs rounded-full flex items-center justify-center">{conv.unreadCount}</span>
                }
            </div>
            <div className="ml-4 flex-grow">
                <p className="font-semibold">{conv.user.name}</p>
                <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-primary font-semibold' : 'text-secondary'}`}>{conv.lastMessage}</p>
            </div>
            <p className="text-xs text-secondary ml-2">{conv.timestamp}</p>
        </div>
    );
    
    const ChatWindow: React.FC<{ conv: Conversation | null }> = ({ conv }) => {
        if (!conv) {
            return (
                <div className="flex-grow flex flex-col items-center justify-center text-secondary">
                    <PaperAirplaneIcon className="w-24 h-24" />
                    <h2 className="text-2xl mt-4">Your Messages</h2>
                    <p>Send private photos and messages to a friend or group.</p>
                </div>
            );
        }

        return (
            <div className="flex-grow flex flex-col h-full">
                <header className="p-4 border-b border-foreground-light flex items-center">
                    <img src={conv.user.avatar} alt={conv.user.username} className="w-10 h-10 rounded-full" />
                    <p className="ml-3 font-semibold">{conv.user.name}</p>
                </header>
                <main className="flex-grow p-4 overflow-y-auto space-y-4 flex flex-col-reverse">
                    {/* Messages are reversed for chat layout */}
                    <div className="space-y-4">
                        {conv.messages.slice().reverse().map((msg: Message) => (
                             <div key={msg.id} className={`flex ${msg.sender.id === '1' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs p-3 rounded-2xl ${msg.sender.id === '1' ? 'bg-accent text-white' : 'bg-foreground-light'}`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
                <footer className="p-4 border-t border-foreground-light">
                    <div className="relative">
                         <input type="text" placeholder="Message..." className="w-full bg-foreground-light p-3 pr-12 rounded-full focus:outline-none"/>
                         <button className="absolute right-3 top-1/2 -translate-y-1/2"><PaperAirplaneIcon className="w-6 h-6 text-accent"/></button>
                    </div>
                </footer>
            </div>
        );
    };

    return (
        <div className="flex h-[calc(100vh-4rem)] border border-foreground-light rounded-lg overflow-hidden">
            <aside className="w-1/3 border-r border-foreground-light overflow-y-auto">
                <div className="p-4 border-b border-foreground-light">
                    <h1 className="text-xl font-bold">Messages</h1>
                </div>
                <div className="p-2 space-y-1">
                    {conversations.map(conv => (
                        <ConversationItem 
                            key={conv.id} 
                            conv={conv}
                            isSelected={selectedConversation?.id === conv.id}
                            onSelect={() => setSelectedConversation(conv)}
                        />
                    ))}
                </div>
            </aside>
            <section className="w-2/3 flex flex-col">
                <ChatWindow conv={selectedConversation} />
            </section>
        </div>
    );
};

export default MessagesPage;
