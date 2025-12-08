import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="relative overflow-hidden sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-2xl"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl"
          animate={{ x: [0, 50, -50, 0], y: [0, -50, 50, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-pink-300 rounded-full blur-3xl"
          animate={{ x: [0, -50, 50, 0], y: [0, 50, -50, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4"
          >
            {/* Icon with animation */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="p-3 bg-white/20 rounded-xl backdrop-blur-md"
            >
              <Code2 size={36} className="text-white drop-shadow-lg" />
            </motion.div>

            {/* Text content */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                  C Programming
                </h1>
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles size={28} className="text-yellow-300 drop-shadow-lg" />
                </motion.div>
              </div>
              <p className="text-blue-100 text-lg font-semibold mt-1">
                Master Data Structures & Algorithms
              </p>
              <p className="text-blue-200 text-sm mt-1">
                Learn, Practice, Excel 🚀
              </p>
            </div>
          </motion.div>

          {/* Right side decoration */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="hidden md:flex items-center gap-2 text-sm bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg"
          >
            <span className="text-yellow-300">★</span>
            <span>7 Courses</span>
            <span className="text-yellow-300">★</span>
            <span>18+ Examples</span>
            <span className="text-yellow-300">★</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-50" />
    </motion.header>
  );
};
