
import React from 'react';
// FIX: Corrected import path for mockData
import { posts } from '../../data/mockData';

const ExplorePage: React.FC = () => {
    // Shuffling posts to simulate a real explore feed
    const shuffledPosts = [...posts, ...posts].sort(() => 0.5 - Math.random());

    return (
        <div className="max-w-6xl mx-auto p-4">
             <h1 className="text-3xl font-bold mb-6">Explore</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {shuffledPosts.map((post, index) => (
                    <div key={`${post.id}-${index}`} className={`bg-foreground rounded-lg overflow-hidden shadow-sm relative group ${index % 6 === 0 ? 'col-span-2 row-span-2' : ''}`}>
                        <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                         <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center text-white opacity-0 group-hover:opacity-100">
                           <div className="flex items-center space-x-6 text-lg">
                               <span className="flex items-center gap-1">🤍 <span>{post.likes}</span></span>
                               <span className="flex items-center gap-1">💬 <span>{post.comments.length}</span></span>
                           </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExplorePage;
