import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-effect border-b border-white/5 sticky top-0 z-50"
    >
      <div className="container-responsive py-4 md:py-5">
        <div className="flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3"
          >
            <motion.div
              className="p-2 md:p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/20"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(168, 85, 247, 0.2)',
                  '0 0 40px rgba(168, 85, 247, 0.4)',
                  '0 0 20px rgba(168, 85, 247, 0.2)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Code2 size={24} className="text-purple-400 md:w-7 md:h-7" />
            </motion.div>
            <div>
              <h1 className="text-lg md:text-2xl font-bold gradient-text">
                C Programming Courses
              </h1>
              <div className="flex items-center gap-1 text-gray-400 text-xs md:text-sm">
                <Sparkles size={12} className="text-yellow-400" />
                <span>Master Data Structures & Algorithms</span>
              </div>
            </div>
          </motion.div>

          {/* Navigation Pills */}
          <div className="hidden md:flex items-center gap-2">
            {['Courses', 'Examples', 'About'].map((item, idx) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * idx }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {item}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.header>
  );
};
