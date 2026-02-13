import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Home, BookOpen, Camera, Mail } from 'lucide-react';
import { config } from '../config';

const TributeLayout = ({ children }) => {
    const location = useLocation();

    const navItems = [
        { path: '/', icon: <Home size={18} />, label: 'Home' },
        { path: '/memories', icon: <BookOpen size={18} />, label: 'Journey' },
        { path: '/occasions', icon: <Camera size={18} />, label: 'Moments' },
        { path: '/letter', icon: <Mail size={18} />, label: 'Letter' },
    ];

    return (
        <div className="min-h-screen bg-stone-50 font-body text-stone-800">
            {/* Hero Banner Area */}
            <div className="relative">
                {/* Full Width Banner */}
                <div className="h-64 md:h-80 w-full overflow-hidden">
                    <img
                        src={config.tribute.bannerImage}
                        alt="Banner"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>

                {/* Profile Section (Overlapping) */}
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="-mt-20 md:-mt-24 mb-6 flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
                        {/* Profile Image */}
                        <div className="relative">
                            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
                                <img
                                    src={config.tribute.profileImage}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute bottom-2 right-2 bg-primary text-white p-2 rounded-full shadow-md">
                                <Heart size={20} fill="currentColor" />
                            </div>
                        </div>

                        {/* Name & Bio */}
                        <div className="pb-4 flex-1">
                            <h1 className="text-4xl md:text-5xl font-heading font-bold text-stone-900 mb-2">
                                {config.tribute.name}
                            </h1>
                            <p className="text-lg text-stone-600 font-light max-w-lg mx-auto md:mx-0">
                                {config.tribute.bio}
                            </p>
                        </div>
                    </div>

                    {/* Navigation Tabs */}
                    <nav className="flex flex-wrap justify-center md:justify-start gap-2 border-b border-stone-200 pb-1 mb-8">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={`relative px-6 py-3 rounded-t-lg flex items-center gap-2 text-sm font-medium transition-all duration-300 ${isActive
                                            ? 'text-primary bg-white shadow-sm border-t-2 border-primary'
                                            : 'text-stone-500 hover:text-stone-900 hover:bg-white/50'
                                        }`}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-white"
                                        />
                                    )}
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* Main Content Area */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {children}
                </motion.div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-stone-200 py-8 mt-12">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <p className="font-heading text-xl text-primary italic mb-2">"{config.tribute.quote}"</p>
                    <div className="flex justify-center items-center gap-2 text-stone-400 text-xs tracking-widest uppercase mt-4">
                        <span>Made with Love</span>
                        <Heart size={12} fill="currentColor" />
                        <span>Forever</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default TributeLayout;
