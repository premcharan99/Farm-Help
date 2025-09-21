import React, { useState } from 'react';
import { Search, Plus, MessageCircle, ThumbsUp, Clock, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';

interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  category: string;
  replies: number;
  votes: number;
  createdAt: string;
}

const CommunityForum: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Crop Management', 'Pest Control', 'Organic Farming', 'Technology', 'Market Trends'];

  // Generate mock forum posts
  const forumPosts: ForumPost[] = Array.from({ length: 8 }, (_, index) => ({
    id: faker.string.uuid(),
    title: [
      'Best practices for organic cotton farming in monsoon season',
      'How to manage pest control without harmful chemicals?',
      'Government subsidies for sustainable farming - Need guidance',
      'Soil testing recommendations for wheat cultivation',
      'Modern irrigation techniques for water conservation',
      'Market prices for crops - Where to sell for better profits?',
      'Crop rotation strategies for small farms',
      'Technology adoption in farming - Success stories needed'
    ][index],
    content: faker.lorem.paragraph(),
    author: {
      name: faker.person.fullName(),
      role: ['Farmer', 'Expert', 'Agricultural Officer'][faker.number.int({ min: 0, max: 2 })],
      avatar: `https://img-wrapper.vercel.app/image?url=https://placehold.co/40x40.png`
    },
    category: categories[faker.number.int({ min: 1, max: categories.length - 1 })],
    replies: faker.number.int({ min: 0, max: 25 }),
    votes: faker.number.int({ min: 0, max: 50 }),
    createdAt: faker.date.recent({ days: 30 }).toLocaleDateString()
  }));

  const filteredPosts = forumPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div {...fadeInUp} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Community Forum</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with fellow farmers, share experiences, and get expert advice from our agricultural community.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-sm border p-6 mb-6"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search discussions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>New Discussion</span>
            </button>
          </div>
        </motion.div>

        {/* Forum Posts */}
        <div className="space-y-4">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              {...fadeInUp}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600 cursor-pointer">
                        {post.title}
                      </h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <span className="font-medium">{post.author.name}</span>
                        <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs">
                          {post.author.role}
                        </span>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{post.createdAt}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="bg-earth-100 text-earth-800 px-2 py-1 rounded-full text-xs flex items-center">
                        <Tag className="h-3 w-3 mr-1" />
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mt-3 line-clamp-2">{post.content}</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-6">
                      <button className="flex items-center space-x-1 text-gray-500 hover:text-primary-600">
                        <ThumbsUp className="h-4 w-4" />
                        <span className="text-sm">{post.votes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-gray-500 hover:text-primary-600">
                        <MessageCircle className="h-4 w-4" />
                        <span className="text-sm">{post.replies} replies</span>
                      </button>
                    </div>
                    <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div
            {...fadeInUp}
            className="text-center py-12"
          >
            <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No discussions found</h3>
            <p className="text-gray-600">Try adjusting your search or filters, or start a new discussion.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CommunityForum;
