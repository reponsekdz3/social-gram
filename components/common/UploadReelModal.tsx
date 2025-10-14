import React, { useState } from 'react';

const UploadReelModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [caption, setCaption] = useState('');
    const [videoFile, setVideoFile] = useState<File | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setVideoFile(event.target.files[0]);
        }
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        // Handle upload logic here
        console.log('Uploading reel:', { caption, videoFile });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-foreground rounded-lg shadow-lg p-8 w-full max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-2xl font-bold">&times;</button>
                <h2 className="text-2xl font-bold mb-6 text-center">Upload New Reel</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="video-upload" className="block text-sm font-medium text-secondary mb-2">
                            Video File
                        </label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-foreground-light border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <svg className="mx-auto h-12 w-12 text-secondary" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <div className="flex text-sm text-secondary">
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-foreground rounded-md font-medium text-accent hover:text-accent-hover focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-accent">
                                        <span>Upload a file</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="video/*" />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs text-secondary">MP4, MOV up to 500MB</p>
                            </div>
                        </div>
                         {videoFile && <p className="text-sm text-positive mt-2">Selected file: {videoFile.name}</p>}
                    </div>
                    <div className="mb-6">
                        <label htmlFor="caption" className="block text-sm font-medium text-secondary mb-2">
                            Caption
                        </label>
                        <textarea
                            id="caption"
                            rows={3}
                            className="w-full bg-foreground-light p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            placeholder="Write a caption..."
                        />
                    </div>
                    <div className="flex justify-end">
                        <button type="button" onClick={onClose} className="bg-foreground-light px-4 py-2 rounded-lg mr-2 font-semibold">
                            Cancel
                        </button>
                        <button type="submit" className="bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent-hover disabled:opacity-50" disabled={!videoFile}>
                            Share
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UploadReelModal;
