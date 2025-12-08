import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { CourseCard } from './components/CourseCard';
import { CourseDetail } from './components/CourseDetail';
import { coursesData } from './data/coursesData';
import type { CourseContent } from './data/coursesData';

function App() {
  const [selectedCourse, setSelectedCourse] = useState<CourseContent | null>(null);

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <CustomCursor />
      <Header />

      <AnimatePresence mode="wait">
        {selectedCourse ? (
          <CourseDetail
            key="detail"
            course={selectedCourse}
            onBack={() => setSelectedCourse(null)}
          />
        ) : (
          <main key="main" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Hero Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Master C Programming
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Comprehensive guide to Data Structures and Algorithms with practical C code examples,
                detailed explanations, and real-world applications.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-4xl"
                >
                  🚀
                </motion.div>
              </div>
            </motion.section>

            {/* Courses Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
            >
              {coursesData.map((course) => (
                <motion.div key={course.id} variants={itemVariants}>
                  <CourseCard
                    {...course}
                    examples={course.examples.length}
                    keyPoints={course.keyPoints.length}
                    onClick={() => setSelectedCourse(course)}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Stats Section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-12 text-white shadow-2xl mb-16 border border-purple-400 border-opacity-20"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                <motion.div whileHover={{ scale: 1.1 }}>
                  <div className="text-5xl font-bold mb-2">7</div>
                  <p className="text-blue-100 text-lg">Courses</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }}>
                  <div className="text-5xl font-bold mb-2">18+</div>
                  <p className="text-blue-100 text-lg">Code Examples</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }}>
                  <div className="text-5xl font-bold mb-2">📈</div>
                  <p className="text-blue-100 text-lg">Beginner to Advanced</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }}>
                  <div className="text-5xl font-bold mb-2">🎓</div>
                  <p className="text-blue-100 text-lg">Free Learning</p>
                </motion.div>
              </div>
            </motion.section>
          </main>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;