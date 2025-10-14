
import React, { useState } from 'react';
// FIX: Corrected import path for constants
import { PhotoIcon, XMarkIcon } from '../../constants';

interface CreateStoryModalProps {
    onClose: () => void;
}

const CreateStoryModal: React.FC<CreateStoryModalProps> = ({ onClose }) => {
    const [imagePreview, setImagePreview] = useState<string | null>(null);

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
        console.log("Sharing story with image:", imagePreview);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-xl w-full max-w-md relative transform transition-all duration-300">
                <header className="p-3 border-b border-foreground-light flex items-center justify-between">
                    <h2 className="text-lg font-bold">Create new story</h2>
                    <button onClick={onClose}><XMarkIcon className="w-6 h-6" /></button>
                </header>

                <div className="h-[70vh] flex flex-col items-center justify-center p-4">
                    {imagePreview ? (
                        <div className="w-full h-full flex flex-col items-center">
                            <div className="flex-grow w-full max-w-[300px] mb-4">
                                <img src={imagePreview} alt="Story preview" className="w-full h-full object-contain rounded-lg" />
                            </div>
                            <button 
                                onClick={handleShare}
                                className="w-full max-w-[300px] bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent-hover"
                            >
                                Share to Story
                            </button>
                        </div>
                    ) : (
                         <div className="text-center p-8 w-full">
                            <PhotoIcon className="w-16 h-16 mx-auto text-secondary" />
                            <p className="mt-4 text-xl">Select an image for your story</p>
                            <label htmlFor="story-file-upload" className="mt-4 inline-block bg-accent text-white px-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-accent-hover">
                                Select from computer
                            </label>
                            <input id="story-file-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreateStoryModal;
