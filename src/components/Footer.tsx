import React from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Heart, Code2, BookOpen } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16 mt-20"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                <Code2 size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                About
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              A comprehensive educational platform featuring C programming courses with interactive code examples, detailed explanations, and professional animations.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={16} className="text-red-500 fill-red-500" />
              </motion.div>
              <span>& React</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg">
                <BookOpen size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Courses</h3>
            </div>
            <ul className="text-gray-300 space-y-3">
              <motion.li whileHover={{ x: 5 }} className="flex items-center gap-2">
                <span className="text-blue-400">▸</span>
                <span>Arrays & Pointers</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-center gap-2">
                <span className="text-purple-400">▸</span>
                <span>Structures & Unions</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-center gap-2">
                <span className="text-pink-400">▸</span>
                <span>Linked Lists</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-center gap-2">
                <span className="text-green-400">▸</span>
                <span>Recursion & Trees</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-center gap-2">
                <span className="text-yellow-400">▸</span>
                <span>Sorting & Algorithms</span>
              </motion.li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Connect</h3>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-blue-500/50"
                title="GitHub"
              >
                <Github size={28} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:contact@example.com"
                className="p-4 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-pink-500/50"
                title="Email"
              >
                <Mail size={28} />
              </motion.a>
            </div>
            <div className="mt-8 p-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-blue-400">Developer:</span><br />
                <span className="text-lg font-bold text-white">OUARAS Khelil Rafik</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="text-center text-gray-400">
            <p className="text-sm">
              © 2025 C Programming Educational Platform • All rights reserved
            </p>
            <p className="text-xs mt-2 text-gray-500">
              Built with React, TypeScript, Tailwind CSS, Framer Motion & Recharts
            </p>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
    </motion.footer>
  );
};
