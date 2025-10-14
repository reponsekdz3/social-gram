
import React, { useState } from 'react';
// FIX: Corrected import path for types
import { User } from '../../types';
import { Link } from 'react-router-dom';

interface LikesModalProps {
    users: User[];
    onClose: () => void;
}

const UserListItem: React.FC<{ user: User }> = ({ user }) => {
    const [isFollowing, setIsFollowing] = useState(user.isFollowing);

    return (
        <div className="flex items-center">
            <Link to={`/profile/${user.username}`} className="flex items-center flex-grow">
                <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full" />
                <p className="ml-3 font-semibold">{user.username}</p>
            </Link>
            <button 
                onClick={() => setIsFollowing(!isFollowing)}
                className={`ml-auto px-3 py-1 rounded-lg text-sm font-semibold ${isFollowing ? 'bg-foreground-light text-primary' : 'bg-accent text-white'}`}
            >
                {isFollowing ? 'Following' : 'Follow'}
            </button>
        </div>
    )
}

const LikesModal: React.FC<LikesModalProps> = ({ users, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-lg p-6 w-full max-w-sm relative">
                <button onClick={onClose} className="absolute top-2 right-4 text-2xl font-bold">&times;</button>
                <h2 className="text-xl font-bold mb-4 text-center">Likes</h2>
                <div className="space-y-4 max-h-80 overflow-y-auto">
                    {users.map(user => <UserListItem key={user.id} user={user} />)}
                </div>
            </div>
        </div>
    );
};

export default LikesModal;
