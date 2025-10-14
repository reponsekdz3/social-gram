import React, { useState } from 'react';
// FIX: Corrected import paths
import { users } from '../../data/mockData';
import { User } from '../../types';

const CreateGroupModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [groupName, setGroupName] = useState('');
    const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

    const handleSelectUser = (user: User) => {
        if (selectedUsers.find(u => u.id === user.id)) {
            setSelectedUsers(selectedUsers.filter(u => u.id !== user.id));
        } else {
            setSelectedUsers([...selectedUsers, user]);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-lg p-6 w-full max-w-md relative">
                <button onClick={onClose} className="absolute top-2 right-4 text-2xl font-bold">&times;</button>
                <h2 className="text-xl font-bold mb-4 text-center">Create Group</h2>
                <input
                    type="text"
                    placeholder="Group Name"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    className="w-full bg-foreground-light p-2 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <h3 className="font-semibold mb-2">Add Members</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto mb-4">
                    {users.map(user => (
                        <div key={user.id} className="flex items-center p-2 rounded-lg hover:bg-foreground-light cursor-pointer" onClick={() => handleSelectUser(user)}>
                            <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full" />
                            <p className="ml-3 font-semibold">{user.name}</p>
                            <input type="checkbox" checked={!!selectedUsers.find(u => u.id === user.id)} readOnly className="ml-auto h-5 w-5 rounded text-accent focus:ring-accent"/>
                        </div>
                    ))}
                </div>
                <button className="w-full bg-accent text-white p-2 rounded-lg font-semibold hover:bg-accent-hover" disabled={!groupName || selectedUsers.length === 0}>
                    Create Group
                </button>
            </div>
        </div>
    );
};

export default CreateGroupModal;
