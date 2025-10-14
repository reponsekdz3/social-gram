import React from 'react';

const PostSkeleton: React.FC = () => {
    return (
        <div className="bg-foreground rounded-lg shadow-sm border border-foreground-light animate-pulse">
            <div className="p-4 flex items-center">
                <div className="w-10 h-10 bg-foreground-light rounded-full"></div>
                <div className="ml-3 flex-grow">
                    <div className="h-4 bg-foreground-light rounded w-1/4"></div>
                </div>
            </div>
            <div className="w-full h-96 bg-foreground-light"></div>
            <div className="p-4">
                <div className="h-4 bg-foreground-light rounded w-1/4 mb-2"></div>
                <div className="h-4 bg-foreground-light rounded w-3/4"></div>
            </div>
        </div>
    );
};

export default PostSkeleton;
