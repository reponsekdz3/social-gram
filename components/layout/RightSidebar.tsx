import React from 'react';
import { Link } from 'react-router-dom';
import { users } from '../../data/mockData';
import { User } from '../../types';

const SuggestionItem: React.FC<{ user: User }> = ({ user }) => (
    <div className="flex items-center">
        <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full" />
        <div className="ml-3 flex-grow">
            <Link to={`/profile/${user.username}`} className="font-semibold text-sm hover:underline">{user.username}</Link>
            <p className="text-xs text-secondary">Suggested for you</p>
        </div>
        <button className="text-xs font-bold text-accent hover:text-primary">Follow</button>
    </div>
);

const RightSidebar: React.FC = () => {
    const currentUser = users[0];
    const suggestions = users.slice(1, 5);

    return (
        <aside className="hidden lg:block w-96 p-8 flex-shrink-0">
            <div className="sticky top-8">
                <div className="flex items-center mb-6">
                    <img src={currentUser.avatar} alt={currentUser.username} className="w-14 h-14 rounded-full" />
                    <div className="ml-4 flex-grow">
                        <Link to={`/profile/${currentUser.username}`} className="font-semibold hover:underline">{currentUser.username}</Link>
                        <p className="text-sm text-secondary">{currentUser.name}</p>
                    </div>
                    <button className="text-xs font-bold text-accent hover:text-primary">Switch</button>
                </div>

                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-secondary text-sm">Suggestions For You</h3>
                    <Link to="/explore" className="text-xs font-bold hover:underline">See All</Link>
                </div>

                <div className="space-y-4">
                    {suggestions.map(user => <SuggestionItem key={user.id} user={user} />)}
                </div>

                <footer className="mt-8 text-xs text-secondary">
                    <p>&copy; {new Date().getFullYear()} SOCIAGRAM FROM META</p>
                </footer>
            </div>
        </aside>
    );
};

export default RightSidebar;
