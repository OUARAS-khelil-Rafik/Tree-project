import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface CourseCardProps {
  id: string;
  icon: string;
  title: string;
  description: string;
  complexity: 'Beginner' | 'Intermediate' | 'Advanced';
  onClick: () => void;
}

const complexityColors = {
  'Beginner': 'bg-green-100 text-green-800',
  'Intermediate': 'bg-yellow-100 text-yellow-800',
  'Advanced': 'bg-red-100 text-red-800'
};

export const CourseCard: React.FC<CourseCardProps> = ({
  icon,
  title,
  description,
  complexity,
  onClick
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, translateY: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="course-card p-6 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-5xl">{icon}</div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${complexityColors[complexity]}`}>
          {complexity}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {description}
      </p>
      
      <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">
        Learn More <ChevronRight size={18} className="ml-1" />
      </div>
    </motion.div>
  );
};
