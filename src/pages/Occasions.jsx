import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../config';

const Occasions = () => {
    const [filter, setFilter] = useState('All');

    const filteredImages = filter === 'All'
        ? config.occasions.gallery
        : config.occasions.gallery.filter(img => img.category === filter);

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-heading text-primary mb-4">
                    {config.occasions.title}
                </h1>
                <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto mb-8">
                    {config.occasions.description}
                </p>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-3">
                    {config.occasions.categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === category
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </motion.div>

            <motion.div
                layout
                className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6"
            >
                <AnimatePresence>
                    {filteredImages.map((item) => (
                        <motion.div
                            layout
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            <img
                                src={item.image}
                                alt={item.caption}
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <p className="text-white font-medium text-lg tracking-wide">{item.caption}</p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default Occasions;
