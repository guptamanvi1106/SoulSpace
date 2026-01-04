// CompanionsPage - Display all companions with filtering options
import React, { useState } from 'react';
import { CompanionGrid } from '../components/CompanionCard';
import { companions, supportCategories } from '../data/boysData';

export function CompanionsPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredCompanions = selectedCategory
    ? companions.filter(c => c.category === selectedCategory)
    : companions;

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Meet Our Companions
          </h1>
          <p className="text-lg md:text-xl text-purple-100">
            Find the perfect emotional support companion for your needs
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-4 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Filter by Support Type</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === null
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              All Categories
            </button>
            {supportCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                <span className="mr-2">{category.emoji}</span>
                {category.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Companions Grid */}
      <CompanionGrid 
        companions={filteredCompanions}
        title={selectedCategory ? `${supportCategories.find(c => c.id === selectedCategory)?.title} Companions` : "All Companions"}
      />
    </div>
  );
}
