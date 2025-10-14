import React, { useState, useRef, useEffect } from 'react';
import { reels } from '../../data/mockData';
import { Reel } from '../../types';
import UploadReelModal from '../common/UploadReelModal';
import { SpeakerWaveIcon, SpeakerXMarkIcon, HeartIcon, ChatBubbleOvalLeftEllipsisIcon, PaperAirplaneIcon, EllipsisHorizontalIcon, PlayIcon, PauseIcon } from '../../constants';

const ReelItem: React.FC<{ reel: Reel; isVisible: boolean }> = ({ reel, isVisible }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [showPlayPause, setShowPlayPause] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (isVisible) {
            videoRef.current?.play();
            setIsPlaying(true);
        } else {
            videoRef.current?.pause();
            setIsPlaying(false);
        }
    }, [isVisible]);

    const handleVideoClick = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
            setShowPlayPause(true);
            setTimeout(() => setShowPlayPause(false), 500);
        }
    };

    return (
        <div className="relative h-full w-full snap-start rounded-lg overflow-hidden">
            <video
                ref={videoRef}
                onClick={handleVideoClick}
                src={reel.videoUrl}
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover"
            />

            <div className="absolute top-4 right-4 z-10">
                <button onClick={() => setIsMuted(!isMuted)} className="p-2 bg-black/30 rounded-full">
                    {isMuted ? <SpeakerXMarkIcon /> : <SpeakerWaveIcon />}
                </button>
            </div>
            
            {showPlayPause && (
                 <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none transition-opacity duration-300">
                    <div className="bg-black/50 p-4 rounded-full">
                        {isPlaying ? <PlayIcon /> : <PauseIcon />}
                    </div>
                 </div>
            )}

            <div className="absolute bottom-0 left-0 p-4 text-white bg-gradient-to-t from-black/50 w-full">
                <div className="flex items-center mb-2">
                    <img src={reel.user.avatar} alt={reel.user.username} className="w-10 h-10 rounded-full border-2 border-white" />
                    <p className="font-bold ml-2">{reel.user.username}</p>
                    <button className="ml-3 text-sm font-semibold border px-3 py-1 rounded-md">Follow</button>
                </div>
                <p className="text-sm">{reel.caption}</p>
            </div>
            <div className="absolute bottom-4 right-2 text-white flex flex-col items-center space-y-5">
                <button className="flex flex-col items-center">
                    <HeartIcon />
                    <span className="text-xs font-semibold">{reel.likes}</span>
                </button>
                <button className="flex flex-col items-center">
                    <ChatBubbleOvalLeftEllipsisIcon />
                    <span className="text-xs font-semibold">{reel.comments}</span>
                </button>
                <button className="flex flex-col items-center">
                    <PaperAirplaneIcon />
                    <span className="text-xs font-semibold">{reel.shares}</span>
                </button>
                 <button><EllipsisHorizontalIcon /></button>
            </div>
        </div>
    );
};

const ReelsPage: React.FC = () => {
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [visibleReelId, setVisibleReelId] = useState<string | null>(reels[0]?.id || null);
    const reelRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleReelId(entry.target.getAttribute('data-reel-id'));
                    }
                });
            },
            { threshold: 0.5 } // 50% of the item must be visible
        );

        reelRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            reelRefs.current.forEach((ref) => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);


    return (
        <div className="relative h-[calc(100vh-4rem)] w-full max-w-md mx-auto text-white">
            <div className="absolute top-4 left-4 z-10">
                <h2 className="text-2xl font-bold">Reels</h2>
            </div>
            <div className="absolute top-4 right-4 z-10">
                <button 
                    onClick={() => setIsUploadModalOpen(true)}
                    className="bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent-hover"
                >
                    Upload Reel
                </button>
            </div>
            <div className="h-full w-full snap-y snap-mandatory overflow-y-scroll scrollbar-hide rounded-lg bg-black">
                {reels.map((reel, index) => (
                     <div
                        key={reel.id}
                        // FIX: Changed ref callback to have a block body to ensure it returns void.
                        ref={el => { reelRefs.current[index] = el; }}
                        data-reel-id={reel.id}
                        className="h-full w-full snap-start"
                    >
                        <ReelItem reel={reel} isVisible={visibleReelId === reel.id} />
                    </div>
                ))}
            </div>
            {isUploadModalOpen && <UploadReelModal onClose={() => setIsUploadModalOpen(false)} />}
        </div>
    );
};

export default ReelsPage;