import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Post as PostType } from '../../types';
import {
    HeartIcon,
    ChatBubbleOvalLeftEllipsisIcon,
    PaperAirplaneIcon,
    BookmarkIcon,
    EllipsisHorizontalIcon,
    HeartIconOutline,
    BookmarkIconOutline
} from '../../constants';
import CommentsModal from './CommentsModal';
import LikesModal from './LikesModal';
import ShareModal from './ShareModal';
import { users } from '../../data/mockData';

interface PostProps {
    post: PostType;
}

const Post: React.FC<PostProps> = ({ post }) => {
    const [isLiked, setIsLiked] = useState(post.isLiked);
    const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
    const [isCommentsOpen, setCommentsOpen] = useState(false);
    const [isLikesOpen, setLikesOpen] = useState(false);
    const [isShareOpen, setShareOpen] = useState(false);

    const toggleLike = () => setIsLiked(!isLiked);
    const toggleBookmark = () => setIsBookmarked(!isBookmarked);

    return (
        <>
            <article className="bg-foreground rounded-lg shadow-sm border border-foreground-light">
                <header className="p-4 flex items-center">
                    <Link to={`/profile/${post.user.username}`} className="flex items-center">
                        <img src={post.user.avatar} alt={post.user.username} className="w-10 h-10 rounded-full" />
                        <span className="ml-3 font-semibold">{post.user.username}</span>
                    </Link>
                    <button className="ml-auto"><EllipsisHorizontalIcon className="w-6 h-6" /></button>
                </header>

                <div>
                    <img src={post.imageUrl} alt={post.caption} className="w-full object-cover" />
                </div>

                <footer className="p-4">
                    <div className="flex items-center">
                        <button onClick={toggleLike} className="p-1">
                            {isLiked ? <HeartIcon className="w-7 h-7 text-negative" /> : <HeartIconOutline className="w-7 h-7" />}
                        </button>
                        <button onClick={() => setCommentsOpen(true)} className="p-1 ml-3">
                            <ChatBubbleOvalLeftEllipsisIcon className="w-7 h-7" />
                        </button>
                        <button onClick={() => setShareOpen(true)} className="p-1 ml-3">
                            <PaperAirplaneIcon className="w-7 h-7" />
                        </button>
                        <button onClick={toggleBookmark} className="p-1 ml-auto">
                            {isBookmarked ? <BookmarkIcon className="w-7 h-7" /> : <BookmarkIconOutline className="w-7 h-7" />}
                        </button>
                    </div>

                    <div className="mt-2 text-sm">
                        <button onClick={() => setLikesOpen(true)} className="font-semibold">{post.likes + (isLiked && !post.isLiked ? 1 : !isLiked && post.isLiked ? -1 : 0)} likes</button>
                        <p className="mt-1">
                            <Link to={`/profile/${post.user.username}`} className="font-semibold">{post.user.username}</Link>
                            <span className="ml-2">{post.caption}</span>
                        </p>
                        {post.comments.length > 0 && (
                            <button onClick={() => setCommentsOpen(true)} className="text-secondary mt-1">
                                View all {post.comments.length} comments
                            </button>
                        )}
                        <p className="text-secondary text-xs mt-2 uppercase">{post.timestamp}</p>
                    </div>
                </footer>
            </article>

            {isCommentsOpen && <CommentsModal comments={post.comments} onClose={() => setCommentsOpen(false)} />}
            {isLikesOpen && <LikesModal users={users} onClose={() => setLikesOpen(false)} />}
            {isShareOpen && <ShareModal onClose={() => setShareOpen(false)} />}
        </>
    );
};

export default Post;
