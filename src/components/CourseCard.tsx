import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, BookOpen, Code2 } from 'lucide-react';

interface CourseCardProps {
  id: string;
  icon: string;
  title: string;
  description: string;
  complexity: 'Beginner' | 'Intermediate' | 'Advanced';
  onClick: () => void;
  examples?: number;
  keyPoints?: number;
}

const complexityGradients = {
  'Beginner': 'from-green-500 to-emerald-600 text-green-200',
  'Intermediate': 'from-yellow-500 to-orange-600 text-yellow-200',
  'Advanced': 'from-red-500 to-pink-600 text-red-200',
};

export const CourseCard: React.FC<CourseCardProps> = ({
  icon,
  title,
  description,
  complexity,
  onClick,
  examples = 0,
  keyPoints = 0
}) => {
  return (
    <motion.div
      whileHover={{ y: -12, boxShadow: '0 30px 60px rgba(99, 102, 241, 0.3)' }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl cursor-pointer h-80 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-purple-500 transition-all duration-300"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-600/0 to-purple-900/20 group-hover:via-purple-600/20 transition-all duration-500" />
      
      {/* Floating background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -mr-20 -mt-20" />

      {/* Content */}
      <div className="relative h-full flex flex-col p-8 z-10">
        {/* Icon Container */}
        <div className="mb-6 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.15, rotate: 5 }}
            className="text-6xl filter drop-shadow-lg group-hover:drop-shadow-2xl transition-all"
          >
            {icon}
          </motion.div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all text-center">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-300 text-sm mb-6 line-clamp-2 flex-1 leading-relaxed text-center">
          {description}
        </p>

        {/* Stats */}
        {(examples > 0 || keyPoints > 0) && (
          <div className="space-y-2 mb-6 text-sm">
            {examples > 0 && (
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <Code2 size={16} className="text-blue-400" />
                <span>{examples} Examples</span>
              </div>
            )}
            {keyPoints > 0 && (
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <BookOpen size={16} className="text-green-400" />
                <span>{keyPoints} Objectives</span>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-center pt-4 border-t border-gray-700">
          <span className={`px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r ${complexityGradients[complexity]}`}>
            {complexity}
          </span>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-center text-purple-400 group-hover:text-purple-300 transition-colors mt-4 font-semibold text-sm opacity-0 group-hover:opacity-100">
          Learn More <ChevronRight size={18} className="ml-1" />
        </div>
      </div>

      {/* Hover shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10"
        animate={{
          x: ['100%', '-100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ pointerEvents: 'none' }}
      />
    </motion.div>
  );
};
