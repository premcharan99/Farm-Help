import React, { useState } from 'react';
import { Search, Download, FileText, BookOpen, Shield, Coins, Calendar, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'guide' | 'policy' | 'technique' | 'scheme';
  category: string;
  downloadUrl: string;
  fileSize: string;
  createdAt: string;
  downloads: number;
}

const ResourcesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const resourceTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'guide', label: 'Farming Guides' },
    { value: 'policy', label: 'Government Policies' },
    { value: 'technique', label: 'Techniques' },
    { value: 'scheme', label: 'Subsidy Schemes' }
  ];

  const categories = ['all', 'Crop Management', 'Irrigation', 'Pest Control', 'Organic Farming', 'Technology', 'Financial Support'];

  // Generate mock resources
  const resources: Resource[] = Array.from({ length: 12 }, (_, index) => {
    const types: Resource['type'][] = ['guide', 'policy', 'technique', 'scheme'];
    const type = types[faker.number.int({ min: 0, max: 3 })];
    
    const titles = {
      guide: [
        'Complete Guide to Wheat Cultivation',
        'Organic Farming Handbook 2024',
        'Drip Irrigation Installation Manual',
        'Seasonal Crop Planning Guide'
      ],
      policy: [
        'PM-KISAN Scheme Guidelines',
        'Crop Insurance Policy 2024',
        'Agricultural Export Policy',
        'Soil Health Management Policy'
      ],
      technique: [
        'Zero Tillage Farming Techniques',
        'Integrated Pest Management Methods',
        'Water Conservation Techniques',
        'Post-Harvest Management'
      ],
      scheme: [
        'National Agriculture Market Scheme',
        'Pradhan Mantri Fasal Bima Yojana',
        'Kisan Credit Card Scheme',
        'Micro Irrigation Fund Scheme'
      ]
    };

    return {
      id: faker.string.uuid(),
      title: titles[type][faker.number.int({ min: 0, max: 3 })],
      description: faker.lorem.sentences(2),
      type,
      category: categories[faker.number.int({ min: 1, max: categories.length - 1 })],
      downloadUrl: '#',
      fileSize: `${faker.number.int({ min: 1, max: 50 })} MB`,
      createdAt: faker.date.recent({ days: 90 }).toLocaleDateString(),
      downloads: faker.number.int({ min: 100, max: 5000 })
    };
  });

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  const getTypeIcon = (type: Resource['type']) => {
    switch (type) {
      case 'guide': return <BookOpen className="h-5 w-5" />;
      case 'policy': return <Shield className="h-5 w-5" />;
      case 'technique': return <FileText className="h-5 w-5" />;
      case 'scheme': return <Coins className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: Resource['type']) => {
    switch (type) {
      case 'guide': return 'bg-blue-100 text-blue-800';
      case 'policy': return 'bg-purple-100 text-purple-800';
      case 'technique': return 'bg-green-100 text-green-800';
      case 'scheme': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Resource Library</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Access comprehensive farming guides, government policies, modern techniques, and subsidy schemes to enhance your agricultural knowledge and productivity.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-primary-600">1,200+</div>
            <div className="text-sm text-gray-600">Total Resources</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-blue-600">450+</div>
            <div className="text-sm text-gray-600">Farming Guides</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-purple-600">200+</div>
            <div className="text-sm text-gray-600">Government Policies</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-orange-600">85+</div>
            <div className="text-sm text-gray-600">Subsidy Schemes</div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm border p-6 mb-6"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              {resourceTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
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
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-5 w-5" />
              <span>More Filters</span>
            </button>
          </div>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              {...fadeInUp}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                  {getTypeIcon(resource.type)}
                </div>
                <span className="text-xs text-gray-500">{resource.fileSize}</span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {resource.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {resource.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span className="bg-earth-100 text-earth-800 px-2 py-1 rounded-full">
                  {resource.category}
                </span>
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  <span>{resource.createdAt}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {resource.downloads.toLocaleString()} downloads
                </span>
                <button className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <motion.div
            {...fadeInUp}
            className="text-center py-12"
          >
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
            <p className="text-gray-600">Try adjusting your search or filters to find relevant resources.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ResourcesPage;
