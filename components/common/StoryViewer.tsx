import React, { useState, useEffect, useCallback } from 'react';
// FIX: Corrected import paths
import { UserStory } from '../../types';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, PaperAirplaneIcon } from '../../constants';
import { Link } from 'react-router-dom';

interface StoryViewerProps {
    userStories: UserStory[];
    startIndex: number;
    onClose: () => void;
}

const StoryViewer: React.FC<StoryViewerProps> = ({ userStories, startIndex, onClose }) => {
    const [currentUserIndex, setCurrentUserIndex] = useState(startIndex);
    const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    const currentUserStory = userStories[currentUserIndex];
    const currentStory = currentUserStory.stories[currentStoryIndex];

    const goToNextStory = useCallback(() => {
        if (currentStoryIndex < currentUserStory.stories.length - 1) {
            setCurrentStoryIndex(currentStoryIndex + 1);
        } else if (currentUserIndex < userStories.length - 1) {
            setCurrentUserIndex(currentUserIndex + 1);
            setCurrentStoryIndex(0);
        } else {
            onClose();
        }
    }, [currentStoryIndex, currentUserIndex, currentUserStory, userStories, onClose]);
    
    const goToPrevStory = () => {
        if (currentStoryIndex > 0) {
            setCurrentStoryIndex(currentStoryIndex - 1);
        } else if (currentUserIndex > 0) {
            const prevUserIndex = currentUserIndex - 1;
            setCurrentUserIndex(prevUserIndex);
            setCurrentStoryIndex(userStories[prevUserIndex].stories.length - 1);
        }
    };
    
    useEffect(() => {
        setProgress(0); // Reset progress on story change
        
        const timer = setTimeout(goToNextStory, currentStory.duration);
        
        const interval = setInterval(() => {
            setProgress(p => p + (100 / (currentStory.duration / 100)));
        }, 100);

        return () => {
            clearTimeout(timer);
            clearInterval(interval);
        };
    }, [currentStory, goToNextStory]);

    return (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center text-white">
            <div className="relative w-full max-w-md h-full max-h-[95vh] bg-neutral-900 rounded-lg shadow-2xl flex flex-col overflow-hidden">
                {/* Progress Bars */}
                <div className="absolute top-2 left-2 right-2 flex space-x-1 z-20">
                    {currentUserStory.stories.map((story, index) => (
                        <div key={story.id} className="h-1 bg-white/30 rounded-full flex-grow">
                             <div 
                                className="h-full bg-white rounded-full" 
                                style={{ width: `${index < currentStoryIndex ? 100 : (index === currentStoryIndex ? progress : 0)}%` }}
                             />
                        </div>
                    ))}
                </div>

                {/* Header */}
                 <div className="absolute top-5 left-4 right-4 z-20 flex items-center justify-between">
                    <Link to={`/profile/${currentUserStory.user.username}`} className="flex items-center gap-3">
                        <img src={currentUserStory.user.avatar} alt={currentUserStory.user.username} className="w-9 h-9 rounded-full" />
                        <span className="font-semibold text-sm">{currentUserStory.user.username}</span>
                    </Link>
                    <button onClick={onClose} className="p-1"><XMarkIcon /></button>
                </div>


                {/* Story Image */}
                <div className="flex-grow relative">
                    <img src={currentStory.imageUrl} alt="Story content" className="w-full h-full object-contain" />
                </div>
                
                {/* Navigation */}
                <div className="absolute inset-0 flex justify-between items-center z-10">
                    <button onClick={goToPrevStory} className="h-full w-1/3" aria-label="Previous Story" />
                    <button onClick={goToNextStory} className="h-full w-2/3" aria-label="Next Story" />
                </div>
                
                <button onClick={goToPrevStory} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 p-2 rounded-full z-20 hover:bg-black/50">
                    <ChevronLeftIcon />
                </button>
                <button onClick={goToNextStory} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 p-2 rounded-full z-20 hover:bg-black/50">
                    <ChevronRightIcon />
                </button>

                {/* Reply Bar */}
                <div className="p-4 z-20">
                    <div className="flex items-center gap-3">
                        <input type="text" placeholder={`Reply to ${currentUserStory.user.username}...`} className="flex-grow bg-transparent border border-white/50 rounded-full py-2 px-4 text-sm focus:outline-none focus:border-white" />
                        <button className="hover:scale-110 transition-transform">❤️</button>
                        <button className="hover:scale-110 transition-transform">😂</button>
                        <button className="hover:scale-110 transition-transform">🔥</button>
                        <button><PaperAirplaneIcon /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoryViewer;
