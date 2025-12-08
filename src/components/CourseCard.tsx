import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';

interface CourseCardProps {
  id: string;
  icon: string;
  title: string;
  description: string;
  complexity: 'Beginner' | 'Intermediate' | 'Advanced';
  onClick: () => void;
}

const complexityConfig = {
  'Beginner': {
    bg: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/30',
    text: 'text-green-400',
    glow: 'rgba(34, 197, 94, 0.3)',
  },
  'Intermediate': {
    bg: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
    glow: 'rgba(234, 179, 8, 0.3)',
  },
  'Advanced': {
    bg: 'bg-gradient-to-r from-red-500/20 to-rose-500/20',
    border: 'border-red-500/30',
    text: 'text-red-400',
    glow: 'rgba(239, 68, 68, 0.3)',
  }
};

export const CourseCard: React.FC<CourseCardProps> = ({
  icon,
  title,
  description,
  complexity,
  onClick
}) => {
  const config = complexityConfig[complexity];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="course-card p-5 md:p-6 cursor-pointer group h-full flex flex-col"
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${config.glow} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Icon and Badge Row */}
        <div className="flex items-start justify-between mb-4">
          <motion.div 
            className="text-4xl md:text-5xl"
            animate={{ 
              rotate: [0, 5, -5, 0],
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            {icon}
          </motion.div>
          
          <motion.span 
            className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${config.bg} ${config.border} ${config.text} flex items-center gap-1`}
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles size={12} />
            {complexity}
          </motion.span>
        </div>
        
        {/* Title */}
        <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
          {description}
        </p>
        
        {/* CTA Button */}
        <motion.div 
          className="flex items-center text-purple-400 font-semibold text-sm mt-auto"
          whileHover={{ x: 5 }}
        >
          <span className="relative">
            Explore Course
            <motion.span
              className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"
            />
          </span>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronRight size={18} className="ml-1" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};
