import React, { useState } from 'react';
import { PhotoIcon, XMarkIcon } from '../../constants';

interface CreatePostModalProps {
    onClose: () => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose }) => {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [caption, setCaption] = useState('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleShare = () => {
        console.log("Sharing post:", { caption, image: imagePreview });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-xl w-full max-w-lg relative transform transition-all duration-300">
                <header className="p-3 border-b border-foreground-light flex items-center justify-between">
                    <h2 className="text-lg font-bold">Create new post</h2>
                    <button onClick={onClose}><XMarkIcon className="w-6 h-6" /></button>
                </header>

                <div className="h-[70vh] flex flex-col items-center justify-center p-4">
                    {imagePreview ? (
                        <div className="w-full h-full flex items-start gap-4">
                            <div className="w-2/3 h-full">
                                <img src={imagePreview} alt="Post preview" className="w-full h-full object-contain rounded-lg" />
                            </div>
                            <div className="w-1/3 h-full flex flex-col">
                                <textarea
                                    value={caption}
                                    onChange={(e) => setCaption(e.target.value)}
                                    placeholder="Write a caption..."
                                    rows={8}
                                    className="w-full bg-transparent focus:outline-none text-sm p-2"
                                ></textarea>
                                <button
                                    onClick={handleShare}
                                    className="mt-auto w-full bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent-hover"
                                >
                                    Share
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center p-8 w-full">
                            <PhotoIcon className="w-16 h-16 mx-auto text-secondary" />
                            <p className="mt-4 text-xl">Drag photos and videos here</p>
                            <label htmlFor="post-file-upload" className="mt-4 inline-block bg-accent text-white px-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-accent-hover">
                                Select from computer
                            </label>
                            <input id="post-file-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreatePostModal;
