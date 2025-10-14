import React, { useState } from 'react';
// FIX: Corrected import paths
import { users } from '../../data/mockData';
import { User } from '../../types';

const ShareModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const filteredUsers = users.filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-lg p-6 w-full max-w-sm relative">
                <button onClick={onClose} className="absolute top-2 right-4 text-2xl font-bold">&times;</button>
                <h2 className="text-xl font-bold mb-4 text-center">Share</h2>
                <input
                    type="text"
                    placeholder="Search for people"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-foreground-light p-2 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <div className="space-y-3 max-h-60 overflow-y-auto">
                    {filteredUsers.map(user => (
                        <div key={user.id} className="flex items-center">
                            <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full" />
                            <p className="ml-3 font-semibold">{user.name}</p>
                            <button className="ml-auto bg-accent text-white px-3 py-1 rounded-lg text-sm font-semibold">
                                Send
                            </button>
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 bg-accent text-white p-2 rounded-lg font-semibold hover:bg-accent-hover">
                    Share
                </button>
            </div>
        </div>
    );
};

export default ShareModal;
