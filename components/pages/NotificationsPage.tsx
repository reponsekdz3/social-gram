
import React from 'react';
// FIX: Corrected import paths
import { notifications } from '../../data/mockData';
import { Notification } from '../../types';

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => {
    const renderText = () => {
        switch (notification.type) {
            case 'like':
                return <p><span className="font-bold">{notification.user.username}</span> liked your post.</p>;
            case 'comment':
                return <p><span className="font-bold">{notification.user.username}</span> commented: "Nice!" on your post.</p>;
            case 'follow':
                return <p><span className="font-bold">{notification.user.username}</span> started following you.</p>;
            default:
                return null;
        }
    };

    return (
        <div className="flex items-center justify-between p-3 bg-foreground rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center">
                <div className="relative">
                     <img src={notification.user.avatar} alt={notification.user.username} className="w-14 h-14 rounded-full"/>
                     {/* Icon overlay can go here */}
                </div>
                <div className="ml-4 text-sm">
                    {renderText()}
                    <p className="text-xs text-secondary">{notification.timestamp}</p>
                </div>
            </div>
            {notification.postImageUrl ? (
                <img src={notification.postImageUrl} alt="Post thumbnail" className="w-12 h-12 object-cover rounded-md"/>
            ) : (
                <button className="bg-accent text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-accent-hover">Follow</button>
            )}
        </div>
    );
};

const NotificationsPage: React.FC = () => {
    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Notifications</h1>
            <div className="space-y-3">
                {notifications.map(n => <NotificationItem key={n.id} notification={n} />)}
            </div>
        </div>
    );
};

export default NotificationsPage;
