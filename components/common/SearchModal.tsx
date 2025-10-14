import React, { useState } from 'react';
// FIX: Corrected import path for mockData
import { users } from '../../data/mockData';
import { Link } from 'react-router-dom';

const SearchModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const filteredUsers = searchTerm ? users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
    ) : [];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-start justify-center z-50 pt-20" onClick={onClose}>
            <div className="bg-foreground rounded-lg shadow-lg w-full max-w-md relative" onClick={e => e.stopPropagation()}>
                <input
                    type="text"
                    placeholder="Search"
                    autoFocus
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-transparent p-4 text-lg focus:outline-none"
                />
                <hr className="border-foreground-light"/>
                <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
                    {filteredUsers.length > 0 ? filteredUsers.map(user => (
                        <Link to={`/profile/${user.username}`} onClick={onClose} key={user.id} className="flex items-center p-2 rounded-lg hover:bg-foreground-light">
                            <img src={user.avatar} alt={user.username} className="w-12 h-12 rounded-full" />
                            <div className="ml-3">
                                <p className="font-semibold">{user.username}</p>
                                <p className="text-sm text-secondary">{user.name}</p>
                            </div>
                        </Link>
                    )) : (
                        <p className="text-secondary text-center p-4">
                            {searchTerm ? 'No results found.' : 'Search for users.'}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchModal;
