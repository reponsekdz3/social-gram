import React, { useState } from 'react';
import { stories, posts } from '../../data/mockData';
import Post from '../common/Post';
import StoryViewer from '../common/StoryViewer';
import PostSkeleton from '../common/PostSkeleton';
import { UserStory } from '../../types';

interface HomePageProps {
    onOpenCreateStory: () => void;
}

const StoryReel: React.FC<{ onStoryClick: (index: number) => void, onOpenCreateStory: () => void }> = ({ onStoryClick, onOpenCreateStory }) => (
    <div className="bg-foreground rounded-lg p-4 border border-foreground-light mb-8">
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
            <div className="flex-shrink-0 text-center w-20">
                <button onClick={onOpenCreateStory} className="w-16 h-16 rounded-full bg-foreground-light flex items-center justify-center relative">
                    <img src={stories[0].user.avatar} alt="Current user" className="w-full h-full rounded-full opacity-50" />
                    <span className="absolute text-3xl text-accent">+</span>
                </button>
                <span className="text-xs mt-1 block">Your Story</span>
            </div>
            {stories.map((story, index) => (
                <div key={story.user.id} className="flex-shrink-0 text-center w-20 cursor-pointer" onClick={() => onStoryClick(index)}>
                    <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500">
                        <img src={story.user.avatar} alt={story.user.username} className="w-full h-full rounded-full border-2 border-foreground bg-foreground" />
                    </div>
                    <span className="text-xs mt-1 block truncate">{story.user.username}</span>
                </div>
            ))}
        </div>
    </div>
);

const HomePage: React.FC<HomePageProps> = ({ onOpenCreateStory }) => {
    const [storyViewerState, setStoryViewerState] = useState<{ stories: UserStory[], startIndex: number } | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    React.useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    const openStoryViewer = (startIndex: number) => {
        setStoryViewerState({ stories, startIndex });
    };

    const closeStoryViewer = () => {
        setStoryViewerState(null);
    };

    return (
        <div>
            <StoryReel onStoryClick={openStoryViewer} onOpenCreateStory={onOpenCreateStory} />
            <div className="space-y-8">
                {isLoading ? (
                    <>
                        <PostSkeleton />
                        <PostSkeleton />
                    </>
                ) : (
                    posts.map(post => <Post key={post.id} post={post} />)
                )}
            </div>
            {storyViewerState && (
                <StoryViewer
                    userStories={storyViewerState.stories}
                    startIndex={storyViewerState.startIndex}
                    onClose={closeStoryViewer}
                />
            )}
        </div>
    );
};

export default HomePage;
