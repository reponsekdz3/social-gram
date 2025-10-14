import React from 'react';
import { useParams } from 'react-router-dom';
import { users, posts } from '../../data/mockData';
import { Cog6ToothIcon } from '../../constants';

const ProfilePage: React.FC = () => {
    const { username } = useParams<{ username: string }>();
    // In a real app, you'd fetch this data. Here we'll find it in our mock data.
    const user = users.find(u => u.username === username) || users[0];
    const userPosts = posts.filter(p => p.user.id === user.id);

    return (
        <div className="max-w-4xl mx-auto">
            <header className="flex items-center p-4 md:p-8">
                <div className="w-20 h-20 md:w-36 md:h-36 rounded-full overflow-hidden flex-shrink-0">
                    <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                </div>
                <div className="ml-6 md:ml-12">
                    <div className="flex items-center mb-4">
                        <h1 className="text-2xl md:text-3xl font-light">{user.username}</h1>
                        {user.id === '1' ? ( // Assuming '1' is the current user
                            <>
                                <button className="ml-4 border border-foreground-light px-3 py-1 rounded-md text-sm font-semibold">Edit Profile</button>
                                <button className="ml-2 p-2"><Cog6ToothIcon className="w-6 h-6" /></button>
                            </>
                        ) : (
                            <>
                                <button className="ml-4 bg-accent text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-accent-hover">Follow</button>
                                <button className="ml-2 bg-foreground-light px-4 py-1.5 rounded-lg text-sm font-semibold">Message</button>
                            </>
                        )}
                    </div>
                    <div className="hidden md:flex space-x-8">
                        <p><span className="font-bold">{user.postsCount || userPosts.length}</span> posts</p>
                        <p><span className="font-bold">{user.followersCount || 0}</span> followers</p>
                        <p><span className="font-bold">{user.followingCount || 0}</span> following</p>
                    </div>
                    <div className="mt-4">
                        <h2 className="font-bold">{user.name}</h2>
                        <p className="text-secondary">{user.bio}</p>
                    </div>
                </div>
            </header>
            <div className="flex md:hidden justify-around border-y border-foreground-light py-2 text-center my-4">
                 <p><span className="font-bold">{user.postsCount || userPosts.length}</span><br/>posts</p>
                 <p><span className="font-bold">{user.followersCount || 0}</span><br/>followers</p>
                 <p><span className="font-bold">{user.followingCount || 0}</span><br/>following</p>
            </div>

            <hr className="border-foreground-light"/>

            <div className="grid grid-cols-3 gap-1 md:gap-4 mt-4">
                {userPosts.map(post => (
                    <div key={post.id} className="aspect-square bg-foreground-light overflow-hidden group">
                        <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"/>
                    </div>
                ))}
            </div>
             {userPosts.length === 0 && <p className="text-center text-secondary mt-12">No posts yet.</p>}
        </div>
    );
};

export default ProfilePage;
