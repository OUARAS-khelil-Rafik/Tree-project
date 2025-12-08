import React from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Heart, Code2, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-effect border-t border-white/5 mt-12 md:mt-16"
    >
      <div className="container-responsive py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-10">
          {/* About */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="p-2 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20"
              >
                <Code2 size={20} className="text-purple-400" />
              </motion.div>
              <h3 className="text-lg font-bold gradient-text">
                About This Project
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A comprehensive educational platform featuring C programming courses with interactive code examples, 
              detailed explanations, and professional animations. Perfect for students and developers.
            </p>
          </motion.div>

          {/* Courses */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold text-white">Courses Covered</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              {[
                '📚 Arrays & Pointers',
                '🏗️ Structures & Unions',
                '🔗 Linked Lists',
                '🔄 Recursion & Trees',
                '🔍 Sorting & Searching',
                '📁 File I/O Operations',
              ].map((course, idx) => (
                <motion.li 
                  key={idx}
                  whileHover={{ x: 5, color: '#a78bfa' }}
                  className="cursor-default transition-colors"
                >
                  {course}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            whileHover={{ y: -5 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold text-white">Connect With Developer</h3>
            <div className="flex gap-3">
              {[
                { icon: Github, href: 'https://github.com', label: 'GitHub', color: 'hover:text-purple-400' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400' },
                { icon: Mail, href: 'mailto:contact@ouaras.dev', label: 'Email', color: 'hover:text-pink-400' },
              ].map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  whileHover={{ scale: 1.2, rotate: 10, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl bg-white/5 text-gray-400 ${color} transition-colors border border-white/10 hover:border-purple-500/30`}
                  title={label}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
            
            {/* Tech Stack */}
            <div className="pt-4">
              <p className="text-gray-500 text-xs mb-2">Built with:</p>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Tailwind', 'Framer Motion'].map((tech) => (
                  <span 
                    key={tech}
                    className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-400 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <motion.p 
              className="text-gray-400 text-sm flex items-center gap-2"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Developed with 
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <Heart size={16} className="text-red-500 fill-red-500" />
              </motion.span>
              by <span className="font-bold gradient-text">OUARAS Khelil Rafik</span>
            </motion.p>
            <p className="text-gray-500 text-sm">
              © {currentYear} C Programming Educational Platform
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};
