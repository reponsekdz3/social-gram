export interface User {
    id: string;
    username: string;
    name: string;
    avatar: string;
    isOnline?: boolean;
    isFollowing?: boolean;
    bio?: string;
    postsCount?: number;
    followersCount?: number;
    followingCount?: number;
}

export interface Comment {
    id: string;
    user: User;
    content: string;
    timestamp: string;
}

export interface Post {
    id: string;
    user: User;
    imageUrl: string;
    caption: string;
    likes: number;
    comments: Comment[];
    timestamp: string;
    isLiked: boolean;
    isBookmarked: boolean;
}

export interface Story {
    id: string;
    imageUrl: string;
    duration: number; // in milliseconds
}

export interface UserStory {
    user: User;
    stories: Story[];
    allViewed?: boolean;
}

export interface Reel {
    id: string;
    user: User;
    videoUrl: string;
    caption: string;
    likes: number;
    comments: number;
    shares: number;
}

export interface Notification {
    id: string;
    user: User;
    type: 'like' | 'comment' | 'follow';
    timestamp: string;
    postImageUrl?: string;
}

export interface Message {
    id: string;
    sender: User;
    content: string;
    timestamp: string;
    isRead: boolean;
}

export interface Chat {
    id: string;
    users: User[];
    messages: Message[];
    lastMessage: Message;
}
