// ContactPage - Contact and support information
import React, { useState } from 'react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (in a real app, send to backend)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-purple-100">
            Have questions? We're here to help and support you
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Email */}
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Email</h3>
              <a href="mailto:support@soulspace.com" className="text-purple-600 hover:text-purple-700 font-medium">
                support@soulspace.com
              </a>
              <p className="text-gray-600 mt-2 text-sm">We typically respond within 24 hours</p>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Phone</h3>
              <p className="text-purple-600 font-medium">1-800-SOUL-SPACE</p>
              <p className="text-gray-600 mt-2 text-sm">Available 24/7 for support</p>
            </div>

            {/* Chat */}
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-purple-600 font-medium">Chat with us directly</p>
              <p className="text-gray-600 mt-2 text-sm">Available Monday-Friday, 9 AM - 6 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-lg p-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-gray-900 font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-gray-900 font-semibold mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-gray-900 font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
                  placeholder="What's this about?"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-gray-900 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-primary text-lg"
              >
                Send Message
              </button>

              <p className="text-center text-gray-600 text-sm">
                We value your privacy. Your information will be kept confidential.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "Is SoulSpace confidential?",
                a: "Yes, all conversations on SoulSpace are completely confidential and private. Your information is protected with industry-standard security measures."
              },
              {
                q: "Is SoulSpace a replacement for therapy?",
                a: "No. SoulSpace provides emotional support and companionship, but is not a replacement for professional mental health treatment. For serious concerns, please consult a licensed healthcare provider."
              },
              {
                q: "How do I choose a companion?",
                a: "Browse through our companion profiles, read their bios and support styles, and choose someone who resonates with you. You can also filter by support type."
              },
              {
                q: "Is it safe?",
                a: "Yes. SoulSpace is designed with your safety and comfort in mind. All companions are carefully selected and our platform maintains strict ethical standards."
              },
              {
                q: "What if I have a crisis?",
                a: "If you're experiencing a mental health crisis or having thoughts of self-harm, please call 988 (Suicide and Crisis Lifeline) or go to your nearest emergency room."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.q}</h3>
                <p className="text-gray-700">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
