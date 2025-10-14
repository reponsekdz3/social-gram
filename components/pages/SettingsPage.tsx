import React from 'react';

const SettingsPage: React.FC = () => {
    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Settings</h1>

            <div className="bg-foreground p-6 rounded-lg shadow-sm border border-foreground-light">
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4 border-b border-foreground-light pb-2">Profile Settings</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-secondary">Username</label>
                            <input type="text" defaultValue="john_doe" className="mt-1 w-full bg-foreground-light p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-accent" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-secondary">Bio</label>
                            <textarea rows={3} defaultValue="Photographer | Traveler" className="mt-1 w-full bg-foreground-light p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-accent" />
                        </div>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4 border-b border-foreground-light pb-2">Account Settings</h2>
                    <div className="space-y-4">
                         <div className="flex items-center justify-between">
                            <p>Private Account</p>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" value="" className="sr-only peer" />
                                <div className="w-11 h-6 bg-foreground-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                            </label>
                        </div>
                        <a href="#" className="text-accent hover:underline">Change Password</a>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-4 border-b border-foreground-light pb-2">Notifications</h2>
                     <div className="flex items-center justify-between">
                        <p>Push Notifications</p>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-foreground-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                        </label>
                    </div>
                </section>
                
                <div className="mt-8 pt-4 border-t border-foreground-light flex justify-between items-center">
                     <button className="text-negative font-semibold hover:underline">Log Out</button>
                     <button className="bg-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent-hover">Save Changes</button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
