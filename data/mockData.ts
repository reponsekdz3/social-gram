import { User, Post, Comment, Story, UserStory, Reel, Notification, Chat, Message } from '../types';

export const users: User[] = [
    { id: '1', username: 'john_doe', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?u=john_doe', isOnline: true, isFollowing: true, bio: 'Photographer | Traveler', postsCount: 15, followersCount: 250, followingCount: 120 },
    { id: '2', username: 'jane_smith', name: 'Jane Smith', avatar: 'https://i.pravatar.cc/150?u=jane_smith', isOnline: false, isFollowing: false, bio: 'Food Blogger & Chef', postsCount: 42, followersCount: 1200, followingCount: 300 },
    { id: '3', username: 'alex_j', name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?u=alex_j', isOnline: true, isFollowing: true, bio: 'Fitness Enthusiast', postsCount: 110, followersCount: 5000, followingCount: 50 },
    { id: '4', username: 'emily_rose', name: 'Emily Rose', avatar: 'https://i.pravatar.cc/150?u=emily_rose', isOnline: true, isFollowing: false },
    { id: '5', username: 'chris_green', name: 'Chris Green', avatar: 'https://i.pravatar.cc/150?u=chris_green', isOnline: false, isFollowing: true },
];

export const comments: Comment[] = [
    { id: 'c1', user: users[1], content: 'This is amazing!', timestamp: '2 hours ago' },
    { id: 'c2', user: users[2], content: 'Great shot!', timestamp: '1 hour ago' },
    { id: 'c3', user: users[0], content: 'Love this recipe!', timestamp: '30 minutes ago' },
];

export const posts: Post[] = [
    {
        id: 'p1',
        user: users[0],
        imageUrl: 'https://picsum.photos/seed/p1/600/600',
        caption: 'Beautiful sunset over the mountains. #nature #travel',
        likes: 152,
        comments: [comments[1]],
        timestamp: '1 day ago',
        isLiked: false,
        isBookmarked: false,
    },
    {
        id: 'p2',
        user: users[1],
        imageUrl: 'https://picsum.photos/seed/p2/600/600',
        caption: 'Delicious homemade pasta. Who wants the recipe? 🍝',
        likes: 543,
        comments: [comments[0], comments[2]],
        timestamp: '2 days ago',
        isLiked: true,
        isBookmarked: true,
    },
    {
        id: 'p3',
        user: users[2],
        imageUrl: 'https://picsum.photos/seed/p3/600/600',
        caption: 'Morning workout session. #fitness #motivation',
        likes: 89,
        comments: [],
        timestamp: '3 days ago',
        isLiked: false,
        isBookmarked: false,
    },
];

const s1: Story[] = [{ id: 's1-1', imageUrl: 'https://picsum.photos/seed/s1-1/300/500', duration: 5000 }, { id: 's1-2', imageUrl: 'https://picsum.photos/seed/s1-2/300/500', duration: 5000 }];
const s2: Story[] = [{ id: 's2-1', imageUrl: 'https://picsum.photos/seed/s2-1/300/500', duration: 5000 }];
const s3: Story[] = [{ id: 's3-1', imageUrl: 'https://picsum.photos/seed/s3-2/300/500', duration: 5000 }, { id: 's3-2', imageUrl: 'https://picsum.photos/seed/s3-2/300/500', duration: 5000 }];

export const stories: UserStory[] = [
    { user: users[1], stories: s2, allViewed: false },
    { user: users[2], stories: s3, allViewed: true },
    { user: users[3], stories: s1, allViewed: false },
];

export const reels: Reel[] = [
    { id: 'r1', user: users[0], videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', caption: 'Funny moments', likes: 1200, comments: 45, shares: 12 },
    { id: 'r2', user: users[1], videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', caption: 'My new recipe!', likes: 5600, comments: 230, shares: 150 },
    { id: 'r3', user: users[2], videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', caption: 'Workout tips', likes: 3400, comments: 112, shares: 88 },
];

export const notifications: Notification[] = [
    { id: 'n1', user: users[1], type: 'like', timestamp: '2 hours ago', postImageUrl: posts[0].imageUrl },
    { id: 'n2', user: users[2], type: 'comment', timestamp: '5 hours ago', postImageUrl: posts[0].imageUrl },
    { id: 'n3', user: users[3], type: 'follow', timestamp: '1 day ago' },
    { id: 'n4', user: users[4], type: 'like', timestamp: '2 days ago', postImageUrl: posts[1].imageUrl },
];

export const messages: Message[] = [
    { id: 'm1', sender: users[1], content: 'Hey, how are you?', timestamp: '10:30 AM', isRead: false },
    { id: 'm2', sender: users[0], content: 'I am good, thanks! How about you?', timestamp: '10:31 AM', isRead: true },
];

export const chats: Chat[] = [
    {
        id: 'chat1',
        users: [users[0], users[1]],
        messages: messages,
        lastMessage: messages[messages.length - 1],
    },
    {
        id: 'chat2',
        users: [users[0], users[2]],
        messages: [{ id: 'm3', sender: users[2], content: 'Let\'s catch up tomorrow.', timestamp: 'Yesterday', isRead: true }],
        lastMessage: { id: 'm3', sender: users[2], content: 'Let\'s catch up tomorrow.', timestamp: 'Yesterday', isRead: true },
    },
];
