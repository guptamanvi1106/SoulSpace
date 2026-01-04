// CompanionCard component - Individual companion profile card
import React from 'react';
import { Link } from 'react-router-dom';

export function CompanionCard({ companion }) {
  const getCategoryEmoji = (categoryId) => {
    const emojiMap = {
      listener: '👂',
      motivator: '⚡',
      comforter: '🤗',
      bestfriend: '😊',
      mentor: '🌟'
    };
    return emojiMap[categoryId] || '💜';
  };

  const getCategoryColor = (categoryId) => {
    const colorMap = {
      listener: 'from-blue-500 to-blue-600',
      motivator: 'from-amber-500 to-amber-600',
      comforter: 'from-rose-500 to-rose-600',
      bestfriend: 'from-purple-500 to-purple-600',
      mentor: 'from-teal-500 to-teal-600'
    };
    return colorMap[categoryId] || 'from-purple-500 to-purple-600';
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover transform transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative overflow-hidden h-64 sm:h-72 bg-gray-200">
        <img
          src={companion.image}
          alt={companion.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        {/* Category Badge */}
        <div className={`absolute top-4 right-4 bg-gradient-to-r ${getCategoryColor(companion.category)} text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg flex items-center gap-2`}>
          <span>{getCategoryEmoji(companion.category)}</span>
          <span>{companion.categoryTitle}</span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Name and Age */}
        <div className="mb-2">
          <h3 className="text-2xl font-bold text-gray-900">{companion.name}</h3>
          <p className="text-gray-500 font-medium">{companion.age} years old</p>
        </div>

        {/* Bio */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
          {companion.bio}
        </p>

        {/* Interests */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Interests</p>
          <div className="flex flex-wrap gap-2">
            {companion.interests.slice(0, 3).map((interest, idx) => (
              <span key={idx} className="bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full">
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="mb-6 p-3 bg-purple-50 rounded-lg border border-purple-200">
          <p className="text-xs text-purple-700 font-semibold">⏰ {companion.availability}</p>
        </div>

        {/* View Profile Button */}
        <Link
          to={`/companion/${companion.id}`}
          className="btn-primary w-full text-center mt-auto"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}

// Companions Grid component
export function CompanionGrid({ companions, title = "Meet Our Emotional Support Companions" }) {
  return (
    <section id="companions" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title text-5xl font-bold mb-2">
          {title}
        </h2>
        <p className="section-subtitle text-gray-600 text-lg">
          Each companion is here with genuine care and emotional presence. Find the support that resonates with you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {companions.map((companion) => (
            <CompanionCard key={companion.id} companion={companion} />
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 text-lg">
            Not sure where to start? <span className="font-semibold text-purple-600">Start a conversation</span> with any companion today.
          </p>
        </div>
      </div>
    </section>
  );
}
