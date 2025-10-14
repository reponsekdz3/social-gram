export interface User {
    id: string;
    username: string;
    name: string;
    avatar: string;
    isFollowing?: boolean;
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
    isLiked?: boolean;
    isBookmarked?: boolean;
}

export interface Story {
    id: string;
    imageUrl: string;
    duration: number; // in ms
}

export interface UserStory {
    user: User;
    stories: Story[];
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
    type: 'like' | 'comment' | 'follow';
    user: User;
    timestamp: string;
    postImageUrl?: string;
}

export interface Message {
  id: string;
  sender: User;
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  user: User;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  messages: Message[];
}
