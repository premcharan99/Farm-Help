import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: User['role']) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: User['role']) => {
    // Mock login - in real app, this would make API call
    const mockUser: User = {
      id: '1',
      name: role === 'farmer' ? 'John Farmer' : role === 'expert' ? 'Dr. Sarah Smith' : 'Admin User',
      email,
      role,
      avatar: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100.png',
      location: role === 'farmer' ? 'Maharashtra, India' : undefined,
      expertise: role === 'expert' ? ['Crop Management', 'Sustainable Farming'] : undefined,
      crops: role === 'farmer' ? ['Wheat', 'Rice', 'Cotton'] : undefined,
      joinedDate: '2024-01-15'
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
