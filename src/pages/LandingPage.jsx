import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { config } from '../config';
import { Heart } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0 opacity-80">
                <img
                    src={config.tribute.bannerImage}
                    alt="Semantic Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading text-white font-bold leading-tight mb-6 drop-shadow-lg">
                        {config.landing.heroTitle}
                    </h1>

                    <p className="text-xl md:text-2xl text-white/90 font-light mb-10 max-w-2xl mx-auto drop-shadow-md">
                        {config.landing.heroSubtitle}
                    </p>

                    <Link to="/memories">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-white/90 hover:bg-white text-primary rounded-full text-lg font-bold tracking-wide shadow-xl transition-all duration-300 flex items-center gap-3 mx-auto"
                        >
                            <Heart className="w-5 h-5 fill-current" />
                            {config.landing.buttonText}
                        </motion.button>
                    </Link>
                </motion.div>
            </div>

            {/* Decorative Floating Hearts */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-white/20"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: window.innerHeight + 100,
                            scale: Math.random() * 0.5 + 0.5,
                        }}
                        animate={{
                            y: -100,
                            x: Math.random() * window.innerWidth,
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 5,
                        }}
                    >
                        <Heart size={40 + Math.random() * 40} fill="currentColor" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LandingPage;
