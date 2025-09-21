import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Home, BookOpen, Users, MessageCircle, Settings, BarChart3, FileText, Calendar } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import FarmerDashboard from './FarmerDashboard';
import ExpertDashboard from './ExpertDashboard';
import AdminDashboard from './AdminDashboard';

const DashboardLayout: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getSidebarItems = () => {
    const baseItems = [
      { name: 'Dashboard', href: '/dashboard', icon: Home },
    ];

    switch (user?.role) {
      case 'farmer':
        return [
          ...baseItems,
          { name: 'Resources', href: '/resources', icon: BookOpen },
          { name: 'Connect', href: '/connect', icon: Users },
          { name: 'Q&A Forum', href: '/qa', icon: MessageCircle },
          { name: 'Training', href: '/training', icon: Calendar },
          { name: 'Settings', href: '/settings', icon: Settings },
        ];
      case 'expert':
        return [
          ...baseItems,
          { name: 'Answer Questions', href: '/expert/questions', icon: MessageCircle },
          { name: 'Create Content', href: '/expert/content', icon: FileText },
          { name: 'Farmers', href: '/expert/farmers', icon: Users },
          { name: 'Settings', href: '/settings', icon: Settings },
        ];
      case 'admin':
        return [
          ...baseItems,
          { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
          { name: 'Content Management', href: '/admin/content', icon: FileText },
          { name: 'User Management', href: '/admin/users', icon: Users },
          { name: 'Community', href: '/admin/community', icon: MessageCircle },
          { name: 'Settings', href: '/settings', icon: Settings },
        ];
      default:
        return baseItems;
    }
  };

  const sidebarItems = getSidebarItems();

  const renderDashboard = () => {
    switch (user?.role) {
      case 'farmer':
        return <FarmerDashboard />;
      case 'expert':
        return <ExpertDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <div>Welcome to FarmConnect</div>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow pt-5 overflow-y-auto bg-white border-r">
          <div className="flex items-center flex-shrink-0 px-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FC</span>
              </div>
              <span className="ml-2 text-lg font-semibold text-gray-900">FarmConnect</span>
            </div>
          </div>
          <div className="mt-5 flex-grow flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {sidebarItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                      isActive
                        ? 'bg-primary-100 text-primary-900'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <item.icon
                      className={`mr-3 flex-shrink-0 h-6 w-6 ${
                        isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                      }`}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {renderDashboard()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
