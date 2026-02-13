import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, Home, BookOpen, Mail, Camera } from 'lucide-react';

const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { path: '/', icon: <Home size={20} />, label: 'Home' },
        { path: '/memories', icon: <BookOpen size={20} />, label: 'Memories' },
        { path: '/occasions', icon: <Camera size={20} />, label: 'Moments' },
        { path: '/letter', icon: <Mail size={20} />, label: 'Letter' },
    ];

    return (
        <>
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg text-[#9e1b32] hover:bg-[#9e1b32] hover:text-white transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="fixed inset-0 z-40 flex justify-end"
                    >
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
                        />

                        <motion.nav
                            className="relative bg-white h-full w-64 shadow-2xl p-8 flex flex-col justify-center"
                        >
                            <div className="absolute top-8 left-8">
                                <Heart className="text-[#9e1b32]" size={32} fill="#9e1b32" />
                            </div>

                            <ul className="space-y-6">
                                {navItems.map((item) => (
                                    <li key={item.path}>
                                        <NavLink
                                            to={item.path}
                                            onClick={() => setIsOpen(false)}
                                            className={({ isActive }) =>
                                                `flex items-center gap-4 text-xl font-medium transition-colors ${isActive ? 'text-[#9e1b32]' : 'text-gray-500 hover:text-[#9e1b32]'
                                                }`
                                            }
                                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                                        >
                                            {item.icon}
                                            {item.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>

                            <div className="absolute bottom-8 left-0 w-full text-center">
                                <p className="text-sm text-gray-400 font-light" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                                    Made with love
                                </p>
                            </div>
                        </motion.nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;
