import { User, Post, Comment, Story, UserStory, Reel, Notification, Conversation, Message } from '../types';

export const users: User[] = [
    { id: '1', username: 'john_doe', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?u=john_doe', isFollowing: true },
    { id: '2', username: 'jane_smith', name: 'Jane Smith', avatar: 'https://i.pravatar.cc/150?u=jane_smith', isFollowing: false },
    { id: '3', username: 'sam_wilson', name: 'Sam Wilson', avatar: 'https://i.pravatar.cc/150?u=sam_wilson', isFollowing: true },
    { id: '4', username: 'lisa_ray', name: 'Lisa Ray', avatar: 'https://i.pravatar.cc/150?u=lisa_ray', isFollowing: false },
    { id: '5', username: 'chris_green', name: 'Chris Green', avatar: 'https://i.pravatar.cc/150?u=chris_green', isFollowing: true },
];

const mockComments: Comment[] = [
    { id: 'c1', user: users[1], content: 'This is amazing!', timestamp: '2h ago' },
    { id: 'c2', user: users[2], content: 'Great shot!', timestamp: '1h ago' },
];

export const posts: Post[] = [
    { id: 'p1', user: users[0], imageUrl: 'https://picsum.photos/seed/p1/600/600', caption: 'Beautiful sunset!', likes: 120, comments: mockComments, timestamp: '3h ago', isLiked: true, isBookmarked: false },
    { id: 'p2', user: users[1], imageUrl: 'https://picsum.photos/seed/p2/600/600', caption: 'Exploring the city.', likes: 250, comments: [], timestamp: '5h ago', isLiked: false, isBookmarked: true },
    { id: 'p3', user: users[2], imageUrl: 'https://picsum.photos/seed/p3/600/600', caption: 'My new puppy!', likes: 500, comments: mockComments, timestamp: '1d ago', isLiked: true, isBookmarked: true },
    { id: 'p4', user: users[3], imageUrl: 'https://picsum.photos/seed/p4/600/600', caption: 'Food adventures.', likes: 80, comments: [], timestamp: '2d ago', isLiked: false, isBookmarked: false },
];

export const stories: UserStory[] = [
    { user: users[1], stories: [{ id: 's1', imageUrl: 'https://picsum.photos/seed/s1/400/800', duration: 5000 }] },
    { user: users[2], stories: [{ id: 's2', imageUrl: 'https://picsum.photos/seed/s2/400/800', duration: 3000 }, { id: 's3', imageUrl: 'https://picsum.photos/seed/s3/400/800', duration: 4000 }] },
    { user: users[3], stories: [{ id: 's4', imageUrl: 'https://picsum.photos/seed/s4/400/800', duration: 6000 }] },
    { user: users[4], stories: [{ id: 's5', imageUrl: 'https://picsum.photos/seed/s5/400/800', duration: 5000 }] },
];

export const reels: Reel[] = [
    { id: 'r1', user: users[0], videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', caption: 'Funny moments!', likes: 1200, comments: 45, shares: 12 },
    { id: 'r2', user: users[1], videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', caption: 'Travel vlog.', likes: 3400, comments: 120, shares: 50 },
    { id: 'r3', user: users[3], videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', caption: 'Cooking tutorial.', likes: 850, comments: 22, shares: 5 },
];

export const notifications: Notification[] = [
    { id: 'n1', type: 'like', user: users[1], timestamp: '2m ago', postImageUrl: 'https://picsum.photos/seed/p1/100/100' },
    { id: 'n2', type: 'comment', user: users[2], timestamp: '15m ago', postImageUrl: 'https://picsum.photos/seed/p1/100/100' },
    { id: 'n3', type: 'follow', user: users[3], timestamp: '1h ago' },
    { id: 'n4', type: 'like', user: users[4], timestamp: '3h ago', postImageUrl: 'https://picsum.photos/seed/p3/100/100' },
];

const mockMessages: Record<string, Message[]> = {
    '2': [
        { id: 'm1', sender: users[1], content: 'Hey, how are you?', timestamp: '10:00 AM' },
        { id: 'm2', sender: users[0], content: 'I am good, thanks! How about you?', timestamp: '10:01 AM' },
    ],
    '3': [
        { id: 'm3', sender: users[2], content: 'Did you see my latest post?', timestamp: 'Yesterday' },
    ],
};

export const conversations: Conversation[] = [
    { id: 'conv1', user: users[1], lastMessage: 'I am good, thanks! How about you?', timestamp: '10:01 AM', unreadCount: 2, messages: mockMessages['2'] },
    { id: 'conv2', user: users[2], lastMessage: 'Did you see my latest post?', timestamp: 'Yesterday', unreadCount: 0, messages: mockMessages['3'] },
    { id: 'conv3', user: users[3], lastMessage: 'Let\'s catch up soon!', timestamp: '2d ago', unreadCount: 0, messages: [] },
];
