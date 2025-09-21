import React from 'react';
import { BookOpen, Users, MessageCircle, Calendar, TrendingUp, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const FarmerDashboard: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const quickActions = [
    {
      title: 'Ask Expert',
      description: 'Get advice from agricultural experts',
      icon: Users,
      href: '/ask-expert',
      color: 'bg-blue-500'
    },
    {
      title: 'Browse Resources',
      description: 'Access farming guides and policies',
      icon: BookOpen,
      href: '/resources',
      color: 'bg-green-500'
    },
    {
      title: 'Join Community',
      description: 'Connect with other farmers',
      icon: MessageCircle,
      href: '/community',
      color: 'bg-purple-500'
    },
    {
      title: 'Training Programs',
      description: 'Upcoming webinars and workshops',
      icon: Calendar,
      href: '/training',
      color: 'bg-orange-500'
    }
  ];

  const recentActivity = [
    { type: 'question', title: 'Asked about crop rotation techniques', time: '2 hours ago' },
    { type: 'resource', title: 'Downloaded Wheat Farming Guide', time: '1 day ago' },
    { type: 'forum', title: 'Replied to irrigation discussion', time: '3 days ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div {...fadeInUp} className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
        <p className="text-primary-100">Here's what's happening with your farming journey today.</p>
        <div className="mt-4 flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            <span>Maharashtra, India</span>
          </div>
          <div className="flex items-center">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>Growing Season: Kharif</span>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {quickActions.map((action, index) => (
          <div
            key={action.title}
            className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className={`${action.color} rounded-lg p-3 w-fit mb-4`}>
              <action.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">{action.title}</h3>
            <p className="text-sm text-gray-600">{action.description}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-lg p-6 shadow-sm border"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weather & Tips */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-gray-900 mb-3">Today's Weather</h3>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">28°C</div>
              <div className="text-sm text-gray-600">Partly Cloudy</div>
              <div className="text-xs text-gray-500 mt-2">Good day for field work</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Tip</h3>
            <p className="text-sm text-gray-600">
              Consider applying organic fertiliser this week to improve soil health for the upcoming season.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
