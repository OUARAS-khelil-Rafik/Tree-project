import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Award } from 'lucide-react';
import type { CourseContent } from '../data/coursesData';
import { CodeViewer } from './CodeViewer';

interface CourseDetailProps {
  course: CourseContent;
  onBack: () => void;
}

export const CourseDetail: React.FC<CourseDetailProps> = ({ course, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.button
          whileHover={{ x: -5 }}
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Courses
        </motion.button>

        {/* Course Title */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="text-6xl mb-4">{course.icon}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {course.title}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            {course.description}
          </p>
        </motion.div>

        {/* Key Points */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 bg-blue-50 rounded-lg p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Award size={24} className="text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Key Points</h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {course.keyPoints.map((point, idx) => (
              <motion.li
                key={idx}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                className="flex items-start gap-3"
              >
                <span className="text-blue-600 font-bold text-lg mt-1">✓</span>
                <span className="text-gray-700">{point}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Code Examples */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <BookOpen size={24} className="text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Code Examples</h2>
          </div>

          <div className="space-y-12">
            {course.examples.map((example, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="bg-white rounded-lg border-2 border-gray-200 p-8 hover:border-purple-300 transition-colors"
              >
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {idx + 1}. {example.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {example.description}
                  </p>
                </div>

                <CodeViewer
                  code={example.code}
                  output={example.output}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};
