import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../config';
import { Calendar, Heart } from 'lucide-react';

const MemoryLane = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-heading text-primary mb-4">
                    {config.memoryLane.title}
                </h1>
                <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto">
                    {config.memoryLane.description}
                </p>
            </motion.div>

            <div className="space-y-24 relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:w-0.5 before:-translate-x-px before:h-full before:bg-gradient-to-b before:from-transparent before:via-primary/20 before:to-transparent">
                {config.memoryLane.memories.map((memory, index) => (
                    <motion.div
                        key={memory.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}
                    >
                        {/* Timeline Dot */}
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 md:-translate-x-1/2 transform -translate-x-1/2 z-10">
                            <Heart size={14} fill="currentColor" />
                        </div>

                        {/* Content Card */}
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                            <div className="aspect-video w-full overflow-hidden rounded-lg mb-4 cursor-pointer">
                                <img
                                    src={memory.image}
                                    alt={memory.title}
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="flex items-center gap-4 text-sm text-primary/80 font-medium mb-2 uppercase tracking-wider">
                                <span className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    {memory.date}
                                </span>
                            </div>
                            <h3 className="text-2xl font-heading text-stone-800 mb-2">{memory.title}</h3>
                            <p className="text-stone-600 leading-relaxed font-light">
                                {memory.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MemoryLane;
