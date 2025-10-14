
import React, { useState } from 'react';
import { Post as PostType } from '../../types';
import { users } from '../../data/mockData';
// Fix: Imported HeartIconSolid to be used for the like animation.
import { HeartIcon, ChatBubbleOvalLeftEllipsisIcon, PaperAirplaneIcon, BookmarkIcon, EllipsisHorizontalIcon, HeartIconSolid } from '../../constants';
import CommentsModal from './CommentsModal';
import LikesModal from './LikesModal';
import ShareModal from './ShareModal';
import { Link } from 'react-router-dom';

interface PostProps {
    post: PostType;
}

const Post: React.FC<PostProps> = ({ post: initialPost }) => {
    const [post, setPost] = useState(initialPost);
    const [showComments, setShowComments] = useState(false);
    const [showLikes, setShowLikes] = useState(false);
    const [showShare, setShowShare] = useState(false);
    const [showHeartAnimation, setShowHeartAnimation] = useState(false);

    const likedUsers = users.slice(0, Math.min(users.length, post.likes));

    const handleLike = () => {
        setPost(prevPost => ({
            ...prevPost,
            isLiked: !prevPost.isLiked,
            likes: prevPost.isLiked ? prevPost.likes - 1 : prevPost.likes + 1
        }));
    };
    
    const handleDoubleClickLike = () => {
        if (!post.isLiked) {
            handleLike();
            setShowHeartAnimation(true);
            setTimeout(() => setShowHeartAnimation(false), 800);
        }
    };

    const handleBookmark = () => {
        setPost(prevPost => ({ ...prevPost, isBookmarked: !prevPost.isBookmarked }));
    };

    return (
        <article className="bg-foreground rounded-lg shadow-sm mb-6 border border-foreground-light">
            <header className="flex items-center p-3">
                <Link to={`/profile/${post.user.username}`} className="flex items-center">
                    <img src={post.user.avatar} alt={post.user.username} className="w-9 h-9 rounded-full" />
                    <p className="font-semibold ml-3 text-sm">{post.user.username}</p>
                </Link>
                <button className="ml-auto"><EllipsisHorizontalIcon /></button>
            </header>

            <div className="relative bg-black" onDoubleClick={handleDoubleClickLike}>
                <img src={post.imageUrl} alt={post.caption} className="w-full object-contain max-h-[70vh]" />
                {showHeartAnimation && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <HeartIconSolid className="text-white w-24 h-24 drop-shadow-lg animate-ping" />
                    </div>
                )}
            </div>

            <footer className="p-3">
                <div className="flex items-center">
                    <button onClick={handleLike} className={`mr-3 transition-transform duration-200 hover:scale-110 ${post.isLiked ? 'text-red-500' : ''}`}>
                        <HeartIcon isFilled={post.isLiked} />
                    </button>
                    <button onClick={() => setShowComments(true)} className="mr-3 transition-transform duration-200 hover:scale-110">
                        <ChatBubbleOvalLeftEllipsisIcon />
                    </button>
                    <button onClick={() => setShowShare(true)} className="transition-transform duration-200 hover:scale-110">
                        <PaperAirplaneIcon />
                    </button>
                    <button onClick={handleBookmark} className={`ml-auto transition-transform duration-200 hover:scale-110 ${post.isBookmarked ? 'text-primary' : ''}`}>
                        <BookmarkIcon isFilled={post.isBookmarked} />
                    </button>
                </div>

                <div className="mt-2 text-sm">
                    <button onClick={() => setShowLikes(true)} className="font-bold">{post.likes} likes</button>
                    <p className="mt-1">
                        <Link to={`/profile/${post.user.username}`} className="font-bold mr-2">{post.user.username}</Link>
                        {post.caption}
                    </p>
                </div>

                {post.comments.length > 0 && (
                     <button onClick={() => setShowComments(true)} className="text-secondary text-sm mt-1">
                        View all {post.comments.length} comments
                    </button>
                )}
                <p className="text-secondary text-xs mt-2 uppercase">{post.timestamp}</p>
            </footer>
            
            {showComments && <CommentsModal comments={post.comments} onClose={() => setShowComments(false)} />}
            {showLikes && <LikesModal users={likedUsers} onClose={() => setShowLikes(false)} />}
            {showShare && <ShareModal onClose={() => setShowShare(false)} />}

        </article>
    );
};

export default Post;