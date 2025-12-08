import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-xl sticky top-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <Code2 size={32} />
            <div>
              <h1 className="text-3xl font-bold">C Programming Courses</h1>
              <p className="text-blue-100 text-sm">Master Data Structures & Algorithms</p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};
