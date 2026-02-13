import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const CardLayout = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-surface flex items-center justify-center p-4 md:p-8 relative overflow-hidden font-body text-stone-800">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-secondary via-surface to-white animate-gradient-xy pointer-events-none opacity-60" />

            {/* Background Floating Elements (Subtle) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[45rem] h-[45rem] bg-rose-200/20 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[45rem] h-[45rem] bg-amber-100/30 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
            </div>

            {/* Main Premium Glass Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-full max-w-[420px] md:max-w-[700px] h-[85vh] md:h-[90vh] bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.1)] relative z-10 flex flex-col overflow-hidden"
                style={{
                    boxShadow: '0 25px 50px -12px rgba(114, 47, 55, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
                }}
            >
                {/* Top Shine */}
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/40 to-transparent pointer-events-none" />

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin px-6 py-10 md:px-16 md:py-12 relative z-20">
                    {children}
                </div>

                {/* Minimal Footer */}
                <div className="py-5 text-center bg-white/30 backdrop-blur-md border-t border-white/20">
                    <div className="flex items-center justify-center gap-3 text-[10px] tracking-[0.2em] font-medium text-primary/60 uppercase">
                        <span>Forever</span>
                        <Heart size={8} className="text-primary fill-primary" />
                        <span>Yours</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default CardLayout;
