import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoginForm from './components/auth/LoginForm';
import DashboardLayout from './components/dashboard/DashboardLayout';
import CommunityForum from './components/community/CommunityForum';
import ResourcesPage from './components/pages/ResourcesPage';
import ExpertsPage from './components/pages/ExpertsPage';
import AboutPage from './components/pages/AboutPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/signup" element={<LoginForm />} />
            <Route path="/dashboard" element={<DashboardLayout />} />
            <Route path="/community" element={<CommunityForum />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/experts" element={<ExpertsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/explore" element={<Hero />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
