import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, BookOpen, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="relative bg-gradient-to-br from-primary-50 via-white to-earth-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="text-center lg:text-left lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
              <motion.div {...fadeInUp}>
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Empowering</span>
                  <span className="block text-primary-600">Agriculture</span>
                  <span className="block">Together</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Connect farmers with experts, access vital resources, and build a sustainable future. 
                  Join our community to inspire society about the importance of farming.
                </p>
                
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                  <motion.div
                    {...fadeInUp}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    <Link
                      to="/signup?role=farmer"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10 transition-colors group"
                    >
                      Join as Farmer
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                  <motion.div
                    {...fadeInUp}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    <Link
                      to="/signup?role=expert"
                      className="w-full flex items-center justify-center px-8 py-3 border border-primary-600 text-base font-medium rounded-md text-primary-600 bg-white hover:bg-primary-50 md:py-4 md:text-lg md:px-10 transition-colors group"
                    >
                      Join as Expert
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                  <motion.div
                    {...fadeInUp}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    <Link
                      to="/explore"
                      className="w-full flex items-center justify-center px-8 py-3 border border-earth-400 text-base font-medium rounded-md text-earth-600 bg-white hover:bg-earth-50 md:py-4 md:text-lg md:px-10 transition-colors group"
                    >
                      Explore Content
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                {...fadeInUp}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-12 lg:mt-0"
              >
                <img
                  className="w-full rounded-lg shadow-xl"
                  src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Farmers working in field with modern technology"
                />
              </motion.div>
            </div>
          </main>
        </div>
      </div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="bg-white py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Choose FarmConnect?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Comprehensive platform connecting all stakeholders in agriculture
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <div className="flex justify-center">
                <Users className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Expert Guidance</h3>
              <p className="mt-2 text-gray-600">
                Connect with agricultural experts for personalised advice and solutions
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center">
                <BookOpen className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Rich Resources</h3>
              <p className="mt-2 text-gray-600">
                Access comprehensive guides, policies, and farming techniques
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center">
                <MessageCircle className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Community Support</h3>
              <p className="mt-2 text-gray-600">
                Join discussions, share experiences, and learn from peers
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
