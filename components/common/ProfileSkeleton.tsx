import React from 'react';

const ProfileSkeleton: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto animate-pulse">
            <div className="flex items-center p-4">
                <div className="w-24 h-24 md:w-36 md:h-36 bg-foreground-light rounded-full"></div>
                <div className="ml-8 flex-grow">
                    <div className="h-6 bg-foreground-light rounded w-1/3 mb-4"></div>
                    <div className="flex space-x-6 mb-4">
                        <div className="h-4 bg-foreground-light rounded w-16"></div>
                        <div className="h-4 bg-foreground-light rounded w-16"></div>
                        <div className="h-4 bg-foreground-light rounded w-16"></div>
                    </div>
                    <div className="h-4 bg-foreground-light rounded w-1/4 mb-2"></div>
                    <div className="h-4 bg-foreground-light rounded w-1/2"></div>
                </div>
            </div>
            <div className="border-t border-foreground-light mt-8">
                <div className="grid grid-cols-3 gap-1">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="aspect-square bg-foreground-light"></div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProfileSkeleton;
