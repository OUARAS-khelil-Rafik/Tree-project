import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowLeft, BookOpen, Award, Zap, Target } from 'lucide-react';
import type { CourseContent } from '../data/coursesData';
import { CodeViewer } from './CodeViewer';

interface CourseDetailProps {
  course: CourseContent;
  onBack: () => void;
}

export const CourseDetail: React.FC<CourseDetailProps> = ({ course, onBack }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8 md:py-12"
    >
      <div className="container-responsive">
        {/* Back Button */}
        <motion.button
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={{ x: -5, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold mb-8 transition-colors glass-effect px-4 py-2 rounded-xl"
        >
          <motion.div
            animate={{ x: [0, -3, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <ArrowLeft size={20} />
          </motion.div>
          Back to Courses
        </motion.button>

        {/* Course Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-10 md:mb-14"
        >
          <motion.div 
            variants={itemVariants}
            className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-6"
          >
            <motion.span 
              className="text-5xl md:text-7xl"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {course.icon}
            </motion.span>
            <div>
              <h1 className="font-bold gradient-text mb-2">
                {course.title}
              </h1>
              <div className="flex items-center gap-2 text-gray-400">
                <Target size={16} />
                <span className="text-sm">Complexity: {course.complexity}</span>
              </div>
            </div>
          </motion.div>
          
          <motion.p 
            variants={itemVariants}
            className="text-gray-300 leading-relaxed text-lg md:text-xl max-w-4xl"
          >
            {course.description}
          </motion.p>
        </motion.div>

        {/* Key Points Section */}
        <motion.section
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-10 md:mb-14 glass-effect rounded-2xl md:rounded-3xl p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="p-2 rounded-xl bg-gradient-to-r from-yellow-500/20 to-amber-500/20"
            >
              <Award size={24} className="text-yellow-400" />
            </motion.div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Key Concepts to Master</h2>
          </div>
          
          <motion.ul 
            className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {course.keyPoints.map((point, idx) => (
              <motion.li
                key={idx}
                variants={itemVariants}
                whileHover={{ x: 5, scale: 1.02 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <motion.span 
                  className="text-green-400 font-bold text-lg mt-0.5 flex-shrink-0"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
                >
                  ✓
                </motion.span>
                <span className="text-gray-300">{point}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.section>

        {/* Code Examples Section */}
        <motion.section
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-2 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20"
            >
              <BookOpen size={24} className="text-purple-400" />
            </motion.div>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Practical Code Examples
            </h2>
            <span className="text-gray-500 text-sm">({course.examples.length} examples)</span>
          </div>

          <div className="space-y-8 md:space-y-10">
            {course.examples.map((example, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.1 }}
                className="glass-effect rounded-2xl md:rounded-3xl p-5 md:p-8 hover:border-purple-500/30 transition-all duration-300"
              >
                {/* Example Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <motion.span
                      className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm md:text-base"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {idx + 1}
                    </motion.span>
                    <h3 className="text-lg md:text-2xl font-bold text-white">
                      {example.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-start gap-2 text-gray-400 ml-11 md:ml-13">
                    <Zap size={16} className="text-yellow-400 flex-shrink-0 mt-1" />
                    <p className="text-sm md:text-base leading-relaxed">
                      {example.description}
                    </p>
                  </div>
                </div>

                <CodeViewer
                  code={example.code}
                  output={example.output}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Bottom Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 md:mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg shadow-lg"
          >
            ← Explore More Courses
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};
