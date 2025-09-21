import React, { useState } from 'react';
import { Search, MapPin, Star, MessageCircle, Calendar, Award, Users, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';

interface Expert {
  id: string;
  name: string;
  title: string;
  avatar: string;
  expertise: string[];
  location: string;
  experience: number;
  rating: number;
  totalConsultations: number;
  responseTime: string;
  bio: string;
  achievements: string[];
  isAvailable: boolean;
}

const ExpertsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const expertiseAreas = [
    'all', 'Crop Management', 'Soil Science', 'Pest Control', 'Organic Farming', 
    'Irrigation', 'Plant Pathology', 'Agricultural Economics', 'Livestock Management'
  ];

  // Generate mock experts
  const experts: Expert[] = Array.from({ length: 12 }, (_, index) => {
    const expertiseList = [
      ['Crop Management', 'Sustainable Farming'],
      ['Soil Science', 'Fertiliser Management'],
      ['Pest Control', 'Integrated Pest Management'],
      ['Organic Farming', 'Bio-fertilisers'],
      ['Irrigation', 'Water Management'],
      ['Plant Pathology', 'Disease Management'],
      ['Agricultural Economics', 'Market Analysis'],
      ['Livestock Management', 'Animal Nutrition']
    ];

    const achievements = [
      'Published 50+ research papers',
      'Helped 2000+ farmers increase yield',
      'Winner of National Agriculture Award',
      'Expert consultant for Government schemes',
      '15+ years of field experience',
      'PhD in Agricultural Sciences'
    ];

    return {
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      title: ['Agricultural Scientist', 'Crop Specialist', 'Soil Expert', 'Farming Consultant'][faker.number.int({ min: 0, max: 3 })],
      avatar: `https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/120x120.png`,
      expertise: expertiseList[faker.number.int({ min: 0, max: 7 })],
      location: faker.location.city() + ', ' + faker.location.state(),
      experience: faker.number.int({ min: 5, max: 25 }),
      rating: Number((4.2 + Math.random() * 0.8).toFixed(1)),
      totalConsultations: faker.number.int({ min: 200, max: 2000 }),
      responseTime: ['Within 2 hours', 'Within 4 hours', 'Within 6 hours', 'Same day'][faker.number.int({ min: 0, max: 3 })],
      bio: faker.lorem.sentences(3),
      achievements: faker.helpers.arrayElements(achievements, faker.number.int({ min: 2, max: 4 })),
      isAvailable: faker.datatype.boolean()
    };
  });

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesExpertise = selectedExpertise === 'all' || expert.expertise.includes(selectedExpertise);
    return matchesSearch && matchesExpertise;
  });

  const sortedExperts = [...filteredExperts].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'experience':
        return b.experience - a.experience;
      case 'consultations':
        return b.totalConsultations - a.totalConsultations;
      default:
        return 0;
    }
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Agricultural Experts</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Connect with certified agricultural experts and specialists. Get personalised advice, consultations, and guidance for your farming needs.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-primary-600">250+</div>
            <div className="text-sm text-gray-600">Verified Experts</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-blue-600">15,000+</div>
            <div className="text-sm text-gray-600">Consultations</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-yellow-600">4.7/5</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-green-600">95%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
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
                placeholder="Search by name or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <select
              value={selectedExpertise}
              onChange={(e) => setSelectedExpertise(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              {expertiseAreas.map(area => (
                <option key={area} value={area}>
                  {area === 'all' ? 'All Expertise Areas' : area}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="rating">Sort by Rating</option>
              <option value="experience">Sort by Experience</option>
              <option value="consultations">Sort by Consultations</option>
            </select>
          </div>
        </motion.div>

        {/* Experts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedExperts.map((expert, index) => (
            <motion.div
              key={expert.id}
              {...fadeInUp}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="relative">
                  <img
                    src={expert.avatar}
                    alt={expert.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                    expert.isAvailable ? 'bg-green-500' : 'bg-gray-400'
                  }`}></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{expert.name}</h3>
                  <p className="text-gray-600 text-sm">{expert.title}</p>
                  <div className="flex items-center mt-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{expert.rating}</span>
                    <span className="text-xs text-gray-500 ml-2">
                      ({expert.totalConsultations} consultations)
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{expert.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Award className="h-4 w-4 mr-2" />
                  <span>{expert.experience} years experience</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Responds {expert.responseTime}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 line-clamp-3">{expert.bio}</p>
              </div>

              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {expert.expertise.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 flex items-center justify-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                  <span>Consult</span>
                </button>
                <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Users className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {sortedExperts.length === 0 && (
          <motion.div
            {...fadeInUp}
            className="text-center py-12"
          >
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No experts found</h3>
            <p className="text-gray-600">Try adjusting your search or filters to find relevant experts.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ExpertsPage;
