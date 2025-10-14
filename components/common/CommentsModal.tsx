// Fix: Created the CommentsModal component.
import React from 'react';
// FIX: Corrected import path for types
import { Comment, User } from '../../types';

interface CommentsModalProps {
    comments: Comment[];
    onClose: () => void;
}

const CommentsModal: React.FC<CommentsModalProps> = ({ comments, onClose }) => {
    const currentUser: User = { id: '1', username: 'john_doe', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?u=john_doe' }; // Mock current user

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-lg w-full max-w-md relative flex flex-col h-[80vh]">
                <header className="p-4 border-b border-foreground-light flex items-center justify-between">
                    <h2 className="text-xl font-bold text-center flex-grow">Comments</h2>
                    <button onClick={onClose} className="text-2xl font-bold">&times;</button>
                </header>
                <main className="flex-grow p-4 overflow-y-auto space-y-4">
                    {comments.map(comment => (
                        <div key={comment.id} className="flex items-start gap-3">
                            <img src={comment.user.avatar} alt={comment.user.username} className="w-9 h-9 rounded-full" />
                            <div>
                                <p><span className="font-semibold">{comment.user.username}</span> {comment.content}</p>
                                <p className="text-xs text-secondary mt-1">{comment.timestamp}</p>
                            </div>
                        </div>
                    ))}
                    {comments.length === 0 && <p className="text-secondary text-center">No comments yet.</p>}
                </main>
                <footer className="p-4 border-t border-foreground-light">
                    <div className="flex items-center">
                        <img src={currentUser.avatar} alt="current user" className="w-9 h-9 rounded-full"/>
                        <input type="text" placeholder="Add a comment..." className="w-full bg-transparent p-2 focus:outline-none ml-3" />
                        <button className="text-accent font-semibold">Post</button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default CommentsModal;
