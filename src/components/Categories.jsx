// Categories component - Display emotional support categories
import React from 'react';
import { supportCategories } from '../data/boysData';

export function Categories() {
  return (
    <section id="categories" className="py-20 px-4 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title text-5xl font-bold mb-4">
          Types of Emotional Support
        </h2>
        <p className="section-subtitle text-gray-600 text-lg">
          Choose the support style that resonates with you. Each companion brings their unique way of caring.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {supportCategories.map((category) => (
            <div
              key={category.id}
              className={`bg-gradient-to-br ${category.color} border-2 ${category.borderColor} rounded-2xl p-8 text-center card-hover cursor-pointer transform transition-all duration-300 hover:shadow-xl`}
            >
              {/* Icon/Emoji */}
              <div className="text-6xl mb-4 text-center">{category.emoji}</div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {category.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed text-sm">
                {category.description}
              </p>

              {/* Learn more accent */}
              <div className="mt-4 text-sm font-semibold text-purple-600 opacity-0 hover:opacity-100 transition-opacity">
                → Explore
              </div>
            </div>
          ))}
        </div>

        {/* Supporting text */}
        <div className="mt-16 bg-gradient-to-r from-purple-100 to-purple-50 rounded-2xl p-8 border border-purple-200">
          <p className="text-center text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
            <strong>Every support style is valuable.</strong> We believe in emotional diversity. 
            Whether you need someone to listen, motivate, comfort, be a friend, or provide guidance—
            we have a companion perfectly matched to support your emotional wellbeing.
          </p>
        </div>
      </div>
    </section>
  );
}
