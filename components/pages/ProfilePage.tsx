import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { users, posts } from '../../data/mockData';
import { User } from '../../types';
import ProfileSkeleton from '../common/ProfileSkeleton';

const ProfilePage: React.FC = () => {
    const { username } = useParams<{ username: string }>();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        setIsLoading(true);
        const foundUser = users.find(u => u.username === username) || users[0];
        const timer = setTimeout(() => {
            setUser(foundUser);
            setIsLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, [username]);
    
    if (isLoading || !user) {
        return <ProfileSkeleton />;
    }

    const userPosts = posts.filter(p => p.user.id === user.id);

    return (
        <div className="max-w-4xl mx-auto">
            <header className="flex items-center p-4">
                <img src={user.avatar} alt={user.username} className="w-24 h-24 md:w-36 md:h-36 rounded-full" />
                <section className="ml-8">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl">{user.username}</h1>
                        <button className="bg-foreground-light px-4 py-1.5 rounded-lg font-semibold text-sm">Edit Profile</button>
                    </div>
                    <div className="flex space-x-6 my-4">
                        <span><span className="font-semibold">{userPosts.length}</span> posts</span>
                        <span><span className="font-semibold">1,234</span> followers</span>
                        <span><span className="font-semibold">567</span> following</span>
                    </div>
                    <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm">Photographer | Traveler</p>
                    </div>
                </section>
            </header>

            <div className="border-t border-foreground-light mt-8">
                <div className="flex justify-center space-x-12">
                    <button className="py-3 font-semibold border-t-2 border-primary">POSTS</button>
                    <button className="py-3 font-semibold text-secondary">SAVED</button>
                    <button className="py-3 font-semibold text-secondary">TAGGED</button>
                </div>
                <div className="grid grid-cols-3 gap-1">
                    {userPosts.map(post => (
                        <div key={post.id} className="aspect-square bg-foreground">
                            <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover"/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
