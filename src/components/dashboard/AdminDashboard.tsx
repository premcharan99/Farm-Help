import React from 'react';
import { Users, FileText, MessageSquare, TrendingUp, Activity, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stats = [
    { title: 'Total Users', value: '12,547', change: '+12%', icon: Users, color: 'text-blue-600' },
    { title: 'Active Farmers', value: '8,234', change: '+8%', icon: Users, color: 'text-green-600' },
    { title: 'Published Content', value: '1,456', change: '+23%', icon: FileText, color: 'text-purple-600' },
    { title: 'Community Posts', value: '3,892', change: '+15%', icon: MessageSquare, color: 'text-orange-600' },
  ];

  const recentActivity = [
    { type: 'user', message: 'New expert Dr. Rajesh Kumar joined', time: '5 minutes ago' },
    { type: 'content', message: 'Article "Sustainable Farming Practices" published', time: '1 hour ago' },
    { type: 'community', message: '15 new discussions started in Community forum', time: '2 hours ago' },
    { type: 'alert', message: 'System maintenance scheduled for tomorrow', time: '3 hours ago' },
  ];

  const pendingApprovals = [
    { type: 'Expert Application', name: 'Dr. Priya Mehta', details: 'Soil Science Specialist' },
    { type: 'Article Review', name: 'Advanced Irrigation Techniques', details: 'By Dr. Kumar' },
    { type: 'Resource Upload', name: 'Government Subsidy Guide 2024', details: 'Policy Document' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div {...fadeInUp} className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-purple-100">Monitor and manage the FarmConnect platform</p>
        <div className="mt-4 flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <Activity className="h-4 w-4 mr-1" />
            <span>System Status: All systems operational</span>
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
                <p className="text-sm text-green-600">{stat.change} from last month</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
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
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pending Approvals */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg p-6 shadow-sm border"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Pending Approvals</h3>
            <AlertCircle className="h-5 w-5 text-orange-500" />
          </div>
          <div className="space-y-4">
            {pendingApprovals.map((item, index) => (
              <div key={index} className="border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                    {item.type}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                <p className="text-xs text-gray-500">{item.details}</p>
                <div className="mt-2 flex space-x-2">
                  <button className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">
                    Approve
                  </button>
                  <button className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Analytics Chart Placeholder */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-lg p-6 shadow-sm border"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">User Engagement</h2>
          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Analytics chart would be displayed here</p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
