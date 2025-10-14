
import React from 'react';
import { users } from '../../data/mockData';
import { User } from '../../types';
import { Link } from 'react-router-dom';

const ContactItem: React.FC<{ user: User }> = ({ user }) => (
    <Link to={`/profile/${user.username}`} className="flex items-center p-2 rounded-lg hover:bg-foreground-light cursor-pointer">
        <div className="relative">
            <img src={user.avatar} alt={user.username} className="w-9 h-9 rounded-full" />
            {user.isOnline && <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-positive ring-2 ring-white"></span>}
        </div>
        <p className="ml-3 font-semibold text-sm">{user.name}</p>
    </Link>
);

const SuggestionItem: React.FC<{ user: User }> = ({ user }) => (
     <div className="flex items-center p-2">
        <Link to={`/profile/${user.username}`} className="flex items-center flex-grow">
            <img src={user.avatar} alt={user.username} className="w-9 h-9 rounded-full" />
            <div className="ml-3">
                <p className="font-semibold text-sm">{user.username}</p>
                <p className="text-xs text-secondary">Suggested for you</p>
            </div>
        </Link>
        <button className="text-accent text-xs font-bold">Follow</button>
    </div>
);


const RightSidebar: React.FC = () => {
    const onlineUsers = users.filter(u => u.isOnline);
    const suggestedUsers = users.filter(u => !u.isFollowing).slice(0, 3);

    return (
        <aside className="hidden lg:block w-96 h-screen sticky top-0 flex-shrink-0 p-4 border-l border-foreground-light">
             <div className="mb-4">
                <h2 className="text-lg font-bold text-secondary px-2 mb-2">Suggestions For You</h2>
                <div className="space-y-2">
                    {suggestedUsers.map(user => <SuggestionItem key={user.id} user={user} />)}
                </div>
            </div>

            <hr className="my-4 border-foreground-light"/>
            
            <div className="mb-4">
                <h2 className="text-lg font-bold text-secondary px-2 mb-2">Contacts</h2>
                <div className="space-y-2">
                    {onlineUsers.map(user => <ContactItem key={user.id} user={user} />)}
                </div>
            </div>

            <footer className="absolute bottom-4 text-xs text-secondary">
                <p>&copy; {new Date().getFullYear()} Sociagram</p>
            </footer>
        </aside>
    );
};

export default RightSidebar;
