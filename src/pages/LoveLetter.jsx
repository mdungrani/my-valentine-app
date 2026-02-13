import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../config';
import { Heart } from 'lucide-react';

const LoveLetter = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center bg-[#f8f5f2]">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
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
        </div>
    );
};

export default LoveLetter;
