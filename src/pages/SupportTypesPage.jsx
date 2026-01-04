// SupportTypesPage - Display detailed information about each support type
import React from 'react';
import { Link } from 'react-router-dom';
import { supportCategories } from '../data/boysData';

export function SupportTypesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Support Types
          </h1>
          <p className="text-lg md:text-xl text-purple-100">
            Discover the five emotional support styles and find what resonates with you
          </p>
        </div>
      </section>

      {/* Support Types Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {supportCategories.map((category) => (
              <div
                key={category.id}
                className={`bg-gradient-to-br ${category.color} border-2 ${category.borderColor} rounded-3xl p-10 hover:shadow-xl transition transform hover:-translate-y-2`}
              >
                {/* Icon */}
                <div className="text-7xl mb-6">{category.emoji}</div>

                {/* Title */}
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h2>

                {/* Description */}
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {category.description}
                </p>

                {/* Key Benefits */}
                <div className="mb-8">
                  <h3 className="font-bold text-gray-900 mb-4">What You Get:</h3>
                  <ul className="space-y-2">
                    {category.title === 'Listener' && (
                      <>
                        <li className="text-gray-700">✓ Attentive listening without judgment</li>
                        <li className="text-gray-700">✓ Safe space to express feelings</li>
                        <li className="text-gray-700">✓ Validation of your emotions</li>
                        <li className="text-gray-700">✓ Patient presence and support</li>
                      </>
                    )}
                    {category.title === 'Motivator' && (
                      <>
                        <li className="text-gray-700">✓ Encouragement and positivity</li>
                        <li className="text-gray-700">✓ Confidence-boosting conversations</li>
                        <li className="text-gray-700">✓ Help recognizing your strengths</li>
                        <li className="text-gray-700">✓ Motivation to overcome challenges</li>
                      </>
                    )}
                    {category.title === 'Comforter' && (
                      <>
                        <li className="text-gray-700">✓ Warm emotional presence</li>
                        <li className="text-gray-700">✓ Reassurance during difficult times</li>
                        <li className="text-gray-700">✓ Empathetic understanding</li>
                        <li className="text-gray-700">✓ Emotional comfort and care</li>
                      </>
                    )}
                    {category.title === 'Best-Friend Vibe' && (
                      <>
                        <li className="text-gray-700">✓ Friendly, relaxed conversations</li>
                        <li className="text-gray-700">✓ Light-hearted support</li>
                        <li className="text-gray-700">✓ Fun and laughter when needed</li>
                        <li className="text-gray-700">✓ Genuine friendship energy</li>
                      </>
                    )}
                    {category.title === 'Mentor Type' && (
                      <>
                        <li className="text-gray-700">✓ Guidance based on experience</li>
                        <li className="text-gray-700">✓ Thoughtful perspective</li>
                        <li className="text-gray-700">✓ Help with decision-making</li>
                        <li className="text-gray-700">✓ Support for personal growth</li>
                      </>
                    )}
                  </ul>
                </div>

                {/* CTA */}
                <Link
                  to="/companions"
                  className="inline-block w-full text-center btn-primary"
                >
                  Explore {category.title} Companions
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center text-gray-900">
            Choosing the Right Support Style
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">👂 Choose Listener if...</h3>
              <ul className="space-y-2 text-blue-800">
                <li>✓ You need someone to truly hear you</li>
                <li>✓ You want non-judgmental listening</li>
                <li>✓ You need a safe space to express</li>
                <li>✓ You want to feel understood</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-8 border border-amber-200">
              <h3 className="text-2xl font-bold text-amber-900 mb-4">⚡ Choose Motivator if...</h3>
              <ul className="space-y-2 text-amber-800">
                <li>✓ You need inspiration and encouragement</li>
                <li>✓ You want to build confidence</li>
                <li>✓ You need a positive perspective</li>
                <li>✓ You want to overcome challenges</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-2xl p-8 border border-rose-200">
              <h3 className="text-2xl font-bold text-rose-900 mb-4">🤗 Choose Comforter if...</h3>
              <ul className="space-y-2 text-rose-800">
                <li>✓ You need emotional warmth</li>
                <li>✓ You're going through difficult times</li>
                <li>✓ You want to feel cared for</li>
                <li>✓ You need reassurance and comfort</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200">
              <h3 className="text-2xl font-bold text-purple-900 mb-4">😊 Choose Best-Friend if...</h3>
              <ul className="space-y-2 text-purple-800">
                <li>✓ You want casual, fun conversations</li>
                <li>✓ You like light-hearted support</li>
                <li>✓ You want genuine friendship</li>
                <li>✓ You want to laugh and be yourself</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8 border border-teal-200">
              <h3 className="text-2xl font-bold text-teal-900 mb-4">🌟 Choose Mentor if...</h3>
              <ul className="space-y-2 text-teal-800">
                <li>✓ You want guidance and wisdom</li>
                <li>✓ You're navigating big decisions</li>
                <li>✓ You want thoughtful perspective</li>
                <li>✓ You're seeking personal growth</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
