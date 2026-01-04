// ProfilePage component - Detailed companion profile
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { companions, supportCategories } from '../data/boysData';

export function ProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const companion = companions.find(c => c.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!companion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Companion Not Found</h2>
          <p className="text-gray-600 mb-8">The companion you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const categoryInfo = supportCategories.find(c => c.id === companion.category);

  // Get category emoji and color
  const getCategoryEmoji = (categoryId) => {
    return supportCategories.find(c => c.id === categoryId)?.emoji || '💜';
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
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link to="/" className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-2">
          ← Back to Companions
        </Link>
      </div>

      {/* Profile Header */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Large Profile Image */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-gray-200 h-96">
                <img
                  src={companion.image}
                  alt={companion.name}
                  className="w-full h-full object-cover"
                />
                {/* Category Badge */}
                <div className={`absolute bottom-6 left-6 bg-gradient-to-r ${getCategoryColor(companion.category)} text-white px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2`}>
                  <span className="text-2xl">{getCategoryEmoji(companion.category)}</span>
                  <span>{companion.categoryTitle}</span>
                </div>
              </div>

              {/* Quick Info Card */}
              <div className="bg-white rounded-2xl p-6 mt-6 shadow-lg border border-purple-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{companion.name}</h2>
                <p className="text-gray-600 font-medium mb-4">{companion.age} years old</p>

                <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="text-xl">⏰</span>
                    <span className="font-medium">{companion.availability}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="text-xl">💜</span>
                    <span className="font-medium">{companion.categoryTitle}</span>
                  </div>
                </div>

                <button className="w-full btn-primary">
                  Connect Now
                </button>
              </div>
            </div>
          </div>

          {/* Right: Profile Content */}
          <div className="lg:col-span-2">
            {/* About Me */}
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">About Me</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                {companion.bio}
              </p>
            </div>

            {/* My Emotional Support Style */}
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">My Emotional Support Style</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {companion.emotionalSupportStyle.map((style, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200 hover:shadow-md transition"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xl">✨</span>
                      <span className="text-gray-700 font-medium">{style}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How I Help You Feel Better */}
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">How I Help You Feel Better</h3>
              <div className="space-y-4">
                {companion.howIHelp.map((help, idx) => (
                  <div key={idx} className="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-200 hover:border-purple-300 hover:shadow-md transition">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-purple-100 text-purple-600 font-bold">
                        {idx + 1}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-700 text-lg">{help}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">My Interests</h3>
              <div className="flex flex-wrap gap-3">
                {companion.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="bg-gradient-to-r from-purple-100 to-purple-50 text-purple-700 px-5 py-2 rounded-full font-medium border border-purple-200 hover:border-purple-400 transition"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Availability Info */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-3xl">✅</span>
                Availability
              </h3>
              <p className="text-gray-700 text-lg font-medium">
                {companion.availability}
              </p>
              <p className="text-gray-600 mt-2 text-sm">
                Messages sent during their available hours receive faster responses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose This Support Style Section */}
      <section className="bg-white border-t border-gray-200 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            What Makes This Support Style Special
          </h2>

          {categoryInfo && (
            <div className={`bg-gradient-to-br ${categoryInfo.color} border-2 ${categoryInfo.borderColor} rounded-3xl p-12`}>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl">{categoryInfo.emoji}</span>
                <h3 className="text-3xl font-bold text-gray-900">{categoryInfo.title}</h3>
              </div>
              <p className="text-gray-700 text-xl leading-relaxed">
                {categoryInfo.description}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Important Notice */}
      <section className="bg-red-50 border-t-4 border-red-300 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 border-2 border-red-300">
            <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
              ⚠️ Important Reminder
            </h3>
            <p className="text-gray-700 leading-relaxed">
              <strong>{companion.name}</strong> is an emotional support companion, not a licensed therapist. 
              Our conversations are supportive and compassionate, but are not a replacement for professional medical 
              or psychological treatment. If you have severe mental health concerns, please consult a licensed healthcare provider.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Connect with {companion.name}?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Start your journey toward feeling heard, understood, and supported today.
          </p>
          <button className="inline-block px-8 py-4 bg-white text-purple-600 font-bold rounded-lg hover:bg-purple-50 transition transform hover:scale-105 shadow-lg">
            Connect Now
          </button>
        </div>
      </section>

      {/* More Companions Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Explore Other Companions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companions
              .filter(c => c.id !== companion.id)
              .slice(0, 3)
              .map(comp => (
                <Link
                  key={comp.id}
                  to={`/companion/${comp.id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition group cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img
                      src={comp.image}
                      alt={comp.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="text-xl font-bold text-gray-900">{comp.name}</h4>
                    <p className="text-gray-600 text-sm">{comp.categoryTitle}</p>
                    <p className="text-gray-700 text-sm mt-2 line-clamp-2">{comp.bio}</p>
                  </div>
                </Link>
              ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/" className="btn-primary">
              View All Companions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
