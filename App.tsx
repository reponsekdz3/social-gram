import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Link, NavLink } from 'react-router-dom';
// FIX: Corrected import paths for components
import RightSidebar from './components/layout/RightSidebar';
import HomePage from './components/pages/HomePage';
import ExplorePage from './components/pages/ExplorePage';
import ReelsPage from './components/pages/ReelsPage';
import MessagesPage from './components/pages/MessagesPage';
import NotificationsPage from './components/pages/NotificationsPage';
import ProfilePage from './components/pages/ProfilePage';
import SettingsPage from './components/pages/SettingsPage';
import CreatePostModal from './components/common/CreatePostModal';
import CreateStoryModal from './components/common/CreateStoryModal';
import {
    HomeIcon,
    MagnifyingGlassIcon,
    FilmIcon as ReelsIcon,
    PaperAirplaneIcon as MessagesIcon,
    HeartIcon as NotificationsIcon,
    PlusCircleIcon as CreateIcon,
    UserCircleIcon,
    Cog6ToothIcon
// FIX: Corrected import paths for constants
} from './constants';

const navItems = [
    { href: '/', icon: HomeIcon, text: 'Home' },
    { href: '/explore', icon: MagnifyingGlassIcon, text: 'Explore' },
    { href: '/reels', icon: ReelsIcon, text: 'Reels' },
    { href: '/messages', icon: MessagesIcon, text: 'Messages' },
    { href: '/notifications', icon: NotificationsIcon, text: 'Notifications' },
];

const NavItem: React.FC<{ item: typeof navItems[0] }> = ({ item }) => (
    <NavLink to={item.href} className={({ isActive }) => `flex items-center p-3 rounded-lg hover:bg-foreground-light ${isActive ? 'font-bold' : ''}`}>
        <item.icon className="w-7 h-7" />
        <span className="ml-4 text-lg hidden xl:block">{item.text}</span>
    </NavLink>
);


const LeftSidebar: React.FC<{ onOpenCreate: () => void, onOpenSearch: () => void }> = ({ onOpenCreate, onOpenSearch }) => (
    <aside className="hidden md:block w-20 xl:w-72 h-screen sticky top-0 flex-shrink-0 p-3 border-r border-foreground-light">
        <div className="flex flex-col h-full">
            <Link to="/" className="text-2xl font-bold mb-8 px-3 hidden xl:block">
                Sociagram
            </Link>
             <Link to="/" className="text-2xl font-bold mb-8 px-3 block xl:hidden">
                S
            </Link>

            <nav className="space-y-2 flex-grow">
                {navItems.map(item => <NavItem key={item.text} item={item} />)}
                 <button onClick={onOpenCreate} className="w-full flex items-center p-3 rounded-lg hover:bg-foreground-light">
                    <CreateIcon className="w-7 h-7" />
                    <span className="ml-4 text-lg hidden xl:block">Create</span>
                </button>
                 <NavLink to="/profile/john_doe" className={({ isActive }) => `flex items-center p-3 rounded-lg hover:bg-foreground-light ${isActive ? 'font-bold' : ''}`}>
                    <UserCircleIcon className="w-7 h-7" />
                    <span className="ml-4 text-lg hidden xl:block">Profile</span>
                </NavLink>
            </nav>

             <div className="mt-auto">
                <NavLink to="/settings" className={({ isActive }) => `flex items-center p-3 rounded-lg hover:bg-foreground-light ${isActive ? 'font-bold' : ''}`}>
                    <Cog6ToothIcon className="w-7 h-7" />
                    <span className="ml-4 text-lg hidden xl:block">Settings</span>
                </NavLink>
            </div>
        </div>
    </aside>
);

const MainLayout: React.FC<{ onOpenCreate: () => void, onOpenSearch: () => void }> = ({ onOpenCreate, onOpenSearch }) => (
    <div className="bg-background text-primary min-h-screen flex">
        <LeftSidebar onOpenCreate={onOpenCreate} onOpenSearch={onOpenSearch}/>
        <main className="flex-grow">
            <div className="lg:flex">
                <div className="w-full lg:w-[calc(100%-24rem)]">
                     <div className="max-w-xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                        <Outlet />
                    </div>
                </div>
                <RightSidebar />
            </div>
        </main>
    </div>
);


const App: React.FC = () => {
    const [isCreatePostOpen, setCreatePostOpen] = useState(false);
    const [isCreateStoryOpen, setCreateStoryOpen] = useState(false);
    
    return (
        <Router>
            <Routes>
                <Route element={<MainLayout onOpenCreate={() => setCreatePostOpen(true)} onOpenSearch={() => { /* open search */}} />}>
                    <Route path="/" element={<HomePage onOpenCreateStory={() => setCreateStoryOpen(true)} />} />
                    <Route path="/explore" element={<ExplorePage />} />
                    <Route path="/reels" element={<ReelsPage />} />
                    <Route path="/messages" element={<MessagesPage />} />
                    <Route path="/notifications" element={<NotificationsPage />} />
                    <Route path="/profile/:username" element={<ProfilePage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                </Route>
            </Routes>
            {isCreatePostOpen && <CreatePostModal onClose={() => setCreatePostOpen(false)} />}
            {isCreateStoryOpen && <CreateStoryModal onClose={() => setCreateStoryOpen(false)} />}
        </Router>
    );
};

export default App;
