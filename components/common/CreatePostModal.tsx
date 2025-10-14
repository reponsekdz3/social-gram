import React, { useState } from 'react';
import { PhotoIcon, XMarkIcon } from '../../constants';

const CreatePostModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-xl w-full max-w-2xl relative">
                <header className="p-3 border-b border-foreground-light flex items-center justify-between">
                    <h2 className="text-lg font-bold">Create new post</h2>
                    {imagePreview && <button onClick={handleShare} className="text-accent font-bold">Share</button>}
                     <button onClick={onClose} className="absolute top-3 right-3"><XMarkIcon /></button>
                </header>
                <div className="flex flex-col md:flex-row h-[70vh]">
                    <div className="w-full md:w-2/3 flex items-center justify-center bg-black/10">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="max-h-full max-w-full object-contain" />
                        ) : (
                            <div className="text-center p-8">
                                <PhotoIcon className="w-16 h-16 mx-auto text-secondary" />
                                <p className="mt-4 text-xl">Drag photos and videos here</p>
                                <label htmlFor="file-upload" className="mt-4 inline-block bg-accent text-white px-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-accent-hover">
                                    Select from computer
                                </label>
                                <input id="file-upload" type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
                            </div>
                        )}
                    </div>
                    {imagePreview && (
                        <div className="w-full md:w-1/3 p-4 flex flex-col border-t md:border-t-0 md:border-l border-foreground-light">
                            <textarea
                                className="w-full bg-transparent p-2 focus:outline-none flex-grow"
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                                placeholder="Write a caption..."
                                rows={8}
                            />
                            <p className="text-xs text-secondary mt-2">{caption.length} / 2,200</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreatePostModal;
