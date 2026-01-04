// HomePage component - Main landing page
import React from 'react';
import { Link } from 'react-router-dom';
import { Categories } from '../components/Categories';
import { CompanionGrid } from '../components/CompanionCard';
import { companions } from '../data/boysData';

export function HomePage() {
  // Display featured companions
  const featuredCompanions = companions.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-purple-100 via-purple-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 text-6xl animate-pulse">💜</div>
          <div className="absolute bottom-20 right-10 text-6xl animate-pulse">✨</div>
          <div className="absolute top-1/3 right-1/4 text-5xl opacity-50">🌸</div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Main Heading */}
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
              Welcome to SoulSpace
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-medium">
              A Safe Haven for Emotional Connection & Support
            </p>
          </div>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
            You deserve to be heard, understood, and supported. SoulSpace connects you with compassionate 
            male emotional-support companions in a strictly safe, respectful, and non-romantic environment.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/companions" className="btn-primary">
              Explore Companions
            </Link>
            <Link to="/support-types" className="btn-secondary">
              Learn More
            </Link>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-2">🛡️</div>
              <h3 className="font-bold text-gray-900 mb-2">Completely Safe</h3>
              <p className="text-gray-600 text-sm">A judgment-free, confidential space for your emotions</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-2">💬</div>
              <h3 className="font-bold text-gray-900 mb-2">Active Listening</h3>
              <p className="text-gray-600 text-sm">Companions who genuinely care and truly hear you</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-2">🌟</div>
              <h3 className="font-bold text-gray-900 mb-2">Always Available</h3>
              <p className="text-gray-600 text-sm">Support whenever you need it, day or night</p>
            </div>
          </div>
        </div>
      </section>

      {/* What is SoulSpace Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-5xl font-bold mb-8">
            What is SoulSpace?
          </h2>
          
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              <strong>SoulSpace</strong> is an emotional support platform designed specifically for those who need 
              someone to listen without judgment. We believe that emotional support is a fundamental human need, 
              and sometimes we all benefit from having a dedicated person who is <strong>fully present</strong> for us.
            </p>

            <div className="bg-white rounded-2xl p-8 border-l-4 border-purple-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">💜 Our Core Mission</h3>
              <p>
                To create a compassionate space where emotional support is celebrated, confidentiality is respected, 
                and every conversation is rooted in genuine care—free from any romantic or sexual undertones.
              </p>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">🌿 What We Offer</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-2xl">👂</span>
                <span><strong>Active Listening:</strong> Companions who listen attentively to your thoughts and feelings</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">💪</span>
                <span><strong>Emotional Support:</strong> Encouragement and reassurance during difficult times</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🤝</span>
                <span><strong>Non-Judgmental Space:</strong> A safe environment where you can be completely yourself</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🌈</span>
                <span><strong>Diverse Support Styles:</strong> Find the companion whose approach resonates most with you</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Important Disclaimer */}
      <section className="py-12 px-4 bg-red-50 border-t-4 border-red-300">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 border-2 border-red-300">
            <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
              ⚠️ Important Disclaimer
            </h3>
            <p className="text-gray-700 leading-relaxed">
              <strong>SoulSpace does NOT provide professional medical, psychological, or psychiatric treatment.</strong> 
              Our companions are emotional support providers, not licensed therapists or mental health professionals. 
              If you are experiencing severe mental health concerns, thoughts of self-harm, or a mental health crisis, 
              please immediately consult a licensed healthcare provider, call a crisis helpline, or seek emergency care.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              SoulSpace is a <strong>complement to professional care, not a replacement</strong> for it.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <Categories />

      {/* Companions Grid */}
      <CompanionGrid companions={featuredCompanions} />

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-5xl font-bold mb-12">
            How SoulSpace Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                num: '1',
                title: 'Browse Companions',
                description: 'Explore profiles of our compassionate emotional support companions'
              },
              {
                num: '2',
                title: 'Choose Your Support',
                description: 'Select a companion whose support style resonates with you'
              },
              {
                num: '3',
                title: 'Connect & Share',
                description: 'Start a conversation in a completely safe and confidential space'
              },
              {
                num: '4',
                title: 'Feel Supported',
                description: 'Experience genuine emotional care and understanding'
              }
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mb-4 shadow-lg">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-5xl font-bold mb-12">
            What People Are Saying
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Emma',
                text: 'SoulSpace helped me feel less alone during my toughest times. Finally, someone who truly listens!',
                emoji: '👂'
              },
              {
                name: 'Sophia',
                text: 'The support I received gave me the confidence I needed. I felt genuinely understood and cared for.',
                emoji: '⚡'
              },
              {
                name: 'Olivia',
                text: 'This platform is a lifesaver. The companions are so compassionate and present. Highly recommend!',
                emoji: '🤗'
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200 shadow-md hover:shadow-lg transition">
                <p className="text-gray-700 mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{testimonial.emoji}</span>
                  <p className="font-semibold text-gray-900">— {testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Connect?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Find your perfect emotional support companion today. Your journey toward feeling heard and understood starts here.
          </p>
          <Link
            to="/companions"
            className="inline-block px-8 py-4 bg-white text-purple-600 font-bold rounded-lg hover:bg-purple-50 transition transform hover:scale-105 shadow-lg"
          >
            Explore Companions Now
          </Link>
        </div>
      </section>
    </div>
  );
}
