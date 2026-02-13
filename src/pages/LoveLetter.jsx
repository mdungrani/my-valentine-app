import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../config';
import { Heart, Mail } from 'lucide-react';

const LoveLetter = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center bg-[#f8f5f2]">
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    <motion.div
                        key="envelope"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="cursor-pointer group"
                        onClick={() => setIsOpen(true)}
                    >
                        <div className="relative w-72 h-48 bg-primary rounded-lg shadow-xl flex items-center justify-center overflow-hidden transform transition-transform group-hover:scale-105">
                            {/* Envelope Flap */}
                            <div className="absolute top-0 left-0 w-full h-full">
                                <div className="absolute top-0 left-0 w-0 h-0 border-l-[144px] border-l-transparent border-t-[100px] border-t-red-600 border-r-[144px] border-r-transparent"></div>
                            </div>

                            {/* Heart Seal */}
                            <div className="z-10 bg-white/20 p-4 rounded-full backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                                <Heart className="w-12 h-12 text-white animate-pulse" fill="currentColor" />
                            </div>

                            <div className="absolute bottom-4 text-white font-heading text-lg opacity-80">
                                Click to Open
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="letter"
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative bg-white max-w-2xl w-full p-8 md:p-16 shadow-2xl rotate-1"
                    >
                        {/* Paper Texture/Fold Effect */}
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#efebe9] to-transparent shadow-sm pointer-events-none" />

                        <div className="space-y-6 text-center">
                            <Heart className="w-12 h-12 text-primary mx-auto mb-6" fill="currentColor" />

                            <h1 className="text-4xl md:text-5xl font-heading text-primary mb-8 font-bold">
                                {config.loveLetter.title}
                            </h1>

                            <div className="space-y-6 text-lg md:text-xl text-stone-700 font-body leading-relaxed md:leading-loose italic">
                                {config.loveLetter.paragraphs.map((para, index) => (
                                    <p key={index}>{para}</p>
                                ))}
                            </div>

                            <div className="pt-12">
                                <p className="text-2xl font-heading text-primary font-bold">{config.loveLetter.closing}</p>
                                <p className="text-3xl font-script text-stone-800 mt-2">{config.loveLetter.signature}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LoveLetter;
