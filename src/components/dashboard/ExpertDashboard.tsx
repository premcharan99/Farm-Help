import React from 'react';
import { MessageSquare, FileText, Users, Calendar, Award, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const ExpertDashboard: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stats = [
    { title: 'Questions Answered', value: '247', icon: MessageSquare, color: 'text-blue-600' },
    { title: 'Articles Published', value: '18', icon: FileText, color: 'text-green-600' },
    { title: 'Farmers Helped', value: '1,052', icon: Users, color: 'text-purple-600' },
    { title: 'Rating', value: '4.8/5', icon: Award, color: 'text-yellow-600' },
  ];

  const pendingQuestions = [
    {
      farmer: 'Raj Patel',
      question: 'Best practices for organic cotton farming?',
      time: '2 hours ago',
      category: 'Organic Farming'
    },
    {
      farmer: 'Priya Sharma',
      question: 'How to manage pest control in monsoon season?',
      time: '4 hours ago',
      category: 'Pest Management'
    },
    {
      farmer: 'Mohan Singh',
      question: 'Soil testing recommendations for wheat cultivation',
      time: '6 hours ago',
      category: 'Soil Management'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div {...fadeInUp} className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome, Dr. Sarah!</h1>
        <p className="text-blue-100">Ready to help farmers today? You have 5 pending questions.</p>
        <div className="mt-4 flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <Target className="h-4 w-4 mr-1" />
            <span>Expertise: Crop Management, Sustainable Farming</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <div key={stat.title} className="bg-white rounded-lg p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Questions */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-lg p-6 shadow-sm border"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Pending Questions</h2>
            <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
          </div>
          <div className="space-y-4">
            {pendingQuestions.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-medium text-gray-900">{item.farmer}</span>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{item.question}</p>
                    <p className="text-xs text-gray-500">{item.time}</p>
                  </div>
                  <button className="ml-4 bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                    Answer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 flex items-center space-x-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <span className="text-sm">Write Article</span>
              </button>
              <button className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <span className="text-sm">Schedule Webinar</span>
              </button>
              <button className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 flex items-center space-x-3">
                <MessageSquare className="h-5 w-5 text-gray-400" />
                <span className="text-sm">Answer Questions</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-gray-900 mb-3">This Week</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Questions Answered</span>
                <span className="font-medium">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Articles Published</span>
                <span className="font-medium">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Webinars Conducted</span>
                <span className="font-medium">1</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ExpertDashboard;
