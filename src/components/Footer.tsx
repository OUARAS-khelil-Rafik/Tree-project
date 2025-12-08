import React from 'react';
import { motion } from 'framer-motion';
import { Github, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About This Project
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              A comprehensive educational platform featuring C programming courses with interactive code examples, detailed explanations, and professional animations.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-white">Courses Covered</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• Arrays & Pointers</li>
              <li>• Structures & Unions</li>
              <li>• Linked Lists</li>
              <li>• Recursion & Trees</li>
              <li>• Sorting & Searching</li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-white">Connect</h3>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 10 }}
                href="https://github.com"
                className="text-gray-300 hover:text-blue-400 transition-colors"
                title="GitHub"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 10 }}
                href="mailto:contact@example.com"
                className="text-gray-300 hover:text-blue-400 transition-colors"
                title="Email"
              >
                <Mail size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="text-center text-gray-400 text-sm">
            <p className="mb-2">
              Developed by <span className="font-bold text-blue-400">OUARAS Khelil Rafik</span>
            </p>
            <p>© 2025 C Programming Educational Platform. All rights reserved.</p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};
