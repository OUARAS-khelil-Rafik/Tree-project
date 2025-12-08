import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CourseCard } from './components/CourseCard';
import { CourseDetail } from './components/CourseDetail';
import { CustomCursor } from './components/CustomCursor';
import { coursesData } from './data/coursesData';
import type { CourseContent } from './data/coursesData';

// Background particle component
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    delay: Math.random() * 15,
    duration: Math.random() * 20 + 15,
    opacity: Math.random() * 0.3 + 0.1,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            bottom: '-20px',
            background: `linear-gradient(135deg, rgba(102, 126, 234, ${particle.opacity}) 0%, rgba(118, 75, 162, ${particle.opacity}) 100%)`,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, Math.sin(particle.id) * 100],
            rotate: [0, 360],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};

// Background decoration blobs
const BackgroundDecorations = () => (
  <>
    <div
      className="bg-decoration"
      style={{
        width: '600px',
        height: '600px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        top: '-200px',
        right: '-200px',
      }}
    />
    <div
      className="bg-decoration"
      style={{
        width: '400px',
        height: '400px',
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        bottom: '-100px',
        left: '-100px',
      }}
    />
    <div
      className="bg-decoration"
      style={{
        width: '300px',
        height: '300px',
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    />
  </>
);

function App() {
  const [selectedCourse, setSelectedCourse] = useState<CourseContent | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const heroVariants: Variants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Custom cursor for desktop only */}
      {!isMobile && <CustomCursor />}
      
      {/* Background elements */}
      <BackgroundDecorations />
      <FloatingParticles />

      {/* Main content */}
      <div className="relative z-10">
        <Header />

        <AnimatePresence mode="wait">
          {selectedCourse ? (
            <CourseDetail
              key="detail"
              course={selectedCourse}
              onBack={() => setSelectedCourse(null)}
            />
          ) : (
            <main key="main" className="container-responsive py-8 md:py-12">
              {/* Hero Section */}
              <motion.section
                variants={heroVariants}
                initial="hidden"
                animate="visible"
                className="text-center mb-12 md:mb-16"
              >
                <motion.div
                  className="inline-block mb-4"
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <span className="text-6xl md:text-7xl">💻</span>
                </motion.div>
                
                <h1 className="font-bold mb-6">
                  <span className="gradient-text">Master C Programming</span>
                </h1>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8"
                >
                  Comprehensive guide to Data Structures and Algorithms with practical C code examples,
                  detailed explanations, and real-world applications. From pointers to trees, 
                  master every concept with hands-on code.
                </motion.p>

                {/* Animated emoji row */}
                <motion.div 
                  className="flex justify-center gap-4 md:gap-6 flex-wrap"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  {['🚀', '📚', '💡', '🎯', '⚡'].map((emoji, index) => (
                    <motion.span
                      key={emoji}
                      className="text-3xl md:text-4xl"
                      animate={{ 
                        y: [0, -15, 0],
                      }}
                      transition={{ 
                        duration: 2,
                        delay: index * 0.2,
                        repeat: Infinity,
                        repeatType: 'reverse',
                      }}
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.section>

              {/* Courses Grid */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="responsive-grid mb-12 md:mb-16"
              >
                {coursesData.map((course) => (
                  <motion.div 
                    key={course.id} 
                    variants={itemVariants}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <CourseCard
                      {...course}
                      onClick={() => setSelectedCourse(course)}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* Stats Section */}
              <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-effect rounded-2xl md:rounded-3xl p-6 md:p-10 mb-12 md:mb-16 pulse-glow"
              >
                <motion.h2 
                  className="text-center mb-8 gradient-text font-bold"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  Course Statistics
                </motion.h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                  {[
                    { value: '7', label: 'Comprehensive Courses', icon: '📖' },
                    { value: '18+', label: 'Code Examples', icon: '💻' },
                    { value: '100%', label: 'Free Access', icon: '🎁' },
                    { value: '∞', label: 'Learning Potential', icon: '🚀' },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className="stat-card"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)',
                      }}
                    >
                      <motion.span 
                        className="text-3xl md:text-4xl block mb-2"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                      >
                        {stat.icon}
                      </motion.span>
                      <div className="text-2xl md:text-4xl font-bold gradient-text">
                        {stat.value}
                      </div>
                      <p className="text-gray-400 text-sm md:text-base mt-1">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Features Section */}
              <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12 md:mb-16"
              >
                <h2 className="text-center mb-8 md:mb-12 gradient-text font-bold">
                  Why Learn With Us?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: '📝',
                      title: 'Detailed Explanations',
                      description: 'Every concept is explained in depth with clear, concise language that makes complex topics easy to understand.',
                    },
                    {
                      icon: '🔧',
                      title: 'Practical Examples',
                      description: 'Real-world C code examples that you can compile and run immediately. Learn by doing!',
                    },
                    {
                      icon: '🎓',
                      title: 'Progressive Learning',
                      description: 'Start from basics and gradually advance to complex algorithms. Each course builds on the previous.',
                    },
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      className="glass-effect rounded-2xl p-6 text-center"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 }}
                      whileHover={{ 
                        y: -10,
                        boxShadow: '0 25px 50px rgba(102, 126, 234, 0.2)',
                      }}
                    >
                      <motion.span 
                        className="text-5xl block mb-4"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      >
                        {feature.icon}
                      </motion.span>
                      <h3 className="text-xl font-semibold mb-3 text-white">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </main>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </div>
  );
}

export default App;