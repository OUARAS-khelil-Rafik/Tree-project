import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Award, Target, Zap, Code2 } from 'lucide-react';
import type { CourseContent } from '../data/coursesData';
import { CodeViewer } from './CodeViewer';
import { ComplexityGraph } from './ComplexityGraph';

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
      className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold mb-12 transition-all hover:gap-3 group"
        >
          <ArrowLeft size={22} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Courses</span>
        </motion.button>

        {/* Hero Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-16 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl blur-xl opacity-20 -z-10" />
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-12 border border-purple-500 border-opacity-20 backdrop-blur-sm">
            <div className="flex items-start justify-between gap-8">
              <div className="flex-1">
                <div className="text-7xl mb-6 animate-pulse">{course.icon}</div>
                <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                  {course.title}
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                  {course.description}
                </p>
              </div>
              <div className="hidden lg:block">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-1 transform hover:scale-105 transition-transform">
                  <div className="bg-gray-900 rounded-lg p-6 w-48">
                    <p className="text-gray-400 text-sm mb-2">Difficulty</p>
                    <p className="text-2xl font-bold text-blue-400">{course.complexity}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Points & Features */}
        <motion.section
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
              <Award size={28} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">Learning Objectives</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {course.keyPoints.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.25 + idx * 0.05 }}
                whileHover={{ translateY: -4, boxShadow: '0 20px 40px rgba(99, 102, 241, 0.2)' }}
                className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform">
                    <Target size={20} className="text-white" />
                  </div>
                  <p className="text-gray-200 group-hover:text-white transition-colors">{point}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Complexity Graphs */}
        <motion.section
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg">
              <Zap size={28} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">Performance Analysis</h2>
          </div>
          <ComplexityGraph title="Time Complexity Comparison" type="line" />
        </motion.section>

        {/* Code Examples */}
        <motion.section
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg">
              <Code2 size={28} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">Practical Examples</h2>
          </div>

          <div className="space-y-12">
            {course.examples.map((example, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.45 + idx * 0.1 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-900 rounded-2xl border border-gray-700 overflow-hidden hover:border-purple-500 transition-all hover:shadow-2xl hover:shadow-purple-900/20">
                  {/* Example Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {idx + 1}. {example.title}
                        </h3>
                        <p className="text-blue-100 text-lg">
                          {example.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-lg px-4 py-2">
                        <span className="text-sm font-semibold text-white">Example {idx + 1}</span>
                      </div>
                    </div>
                  </div>

                  {/* Code Content */}
                  <div className="p-8">
                    <CodeViewer
                      code={example.code}
                      output={example.output}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};
