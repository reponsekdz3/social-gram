
import React, { useState } from 'react';
import { posts, stories } from '../../data/mockData';
import Post from '../common/Post';
import StoryViewer from '../common/StoryViewer';
import { UserStory } from '../../types';
import { PlusCircleIcon } from '../../constants';

const StoryCard: React.FC<{ userStory: UserStory; onClick: () => void }> = ({ userStory, onClick }) => (
    <div 
      onClick={onClick}
      className="relative w-28 h-48 rounded-xl cursor-pointer overflow-hidden shadow-md transform hover:scale-105 transition-transform duration-300 flex-shrink-0"
    >
        <img
            src={userStory.stories[0].imageUrl}
            alt={`${userStory.user.username}'s story`}
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-2 left-2 right-2 text-white">
             <div className={`w-10 h-10 rounded-full p-0.5 mx-auto mb-1 ${userStory.allViewed ? 'bg-gray-400' : 'bg-gradient-to-tr from-yellow-400 to-pink-600'}`}>
                <img
                    src={userStory.user.avatar}
                    alt={userStory.user.username}
                    className="w-full h-full rounded-full border-2 border-background"
                />
            </div>
            <p className="text-xs font-semibold text-center truncate">{userStory.user.name}</p>
        </div>
    </div>
);

const AddStoryCard: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <div 
      onClick={onClick}
      className="relative w-28 h-48 rounded-xl cursor-pointer bg-foreground hover:bg-foreground-light transition-colors duration-300 flex-shrink-0 flex flex-col items-center justify-center shadow-md"
    >
        <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center mb-2">
            <PlusCircleIcon className="w-8 h-8"/>
        </div>
        <p className="text-sm font-semibold text-primary">Add Story</p>
    </div>
);


const HomePage: React.FC<{ onOpenCreateStory: () => void }> = ({ onOpenCreateStory }) => {
    const [storyViewerState, setStoryViewerState] = useState({ isOpen: false, startIndex: 0 });

    const openStoryViewer = (index: number) => {
        setStoryViewerState({ isOpen: true, startIndex: index });
    };

    const closeStoryViewer = () => {
        setStoryViewerState({ isOpen: false, startIndex: 0 });
    };

    return (
        <div className="max-w-xl mx-auto">
            {/* Stories */}
            <div className="mb-8">
                <div className="flex space-x-4 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide">
                    <AddStoryCard onClick={onOpenCreateStory} />
                    {stories.map((userStory, index) => (
                        <StoryCard key={userStory.user.id} userStory={userStory} onClick={() => openStoryViewer(index)} />
                    ))}
                </div>
            </div>

            {/* Posts Feed */}
            <div>
                {posts.map(post => (
                    <Post key={post.id} post={post} />
                ))}
            </div>

            {storyViewerState.isOpen && (
                <StoryViewer
                    userStories={stories}
                    startIndex={storyViewerState.startIndex}
                    onClose={closeStoryViewer}
                />
            )}
        </div>
    );
};

export default HomePage;
