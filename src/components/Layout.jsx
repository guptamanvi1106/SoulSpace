// Layout component - Header, Footer, and navigation wrapper
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-2 text-2xl font-bold text-purple-600 hover:text-purple-700 transition flex-shrink-0"
          onClick={closeMenu}
        >
          <span className="text-3xl">💜</span>
          <span className="hidden sm:inline">SoulSpace</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive
                ? "text-purple-600 font-bold underline underline-offset-4"
                : "text-gray-700 font-medium hover:text-purple-600 transition"
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/companions" 
            className={({ isActive }) => 
              isActive
                ? "text-purple-600 font-bold underline underline-offset-4"
                : "text-gray-700 font-medium hover:text-purple-600 transition"
            }
          >
            Companions
          </NavLink>
          <NavLink 
            to="/support-types" 
            className={({ isActive }) => 
              isActive
                ? "text-purple-600 font-bold underline underline-offset-4"
                : "text-gray-700 font-medium hover:text-purple-600 transition"
            }
          >
            Support Types
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              isActive
                ? "text-purple-600 font-bold underline underline-offset-4"
                : "text-gray-700 font-medium hover:text-purple-600 transition"
            }
          >
            Contact
          </NavLink>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 hover:bg-gray-100 rounded-lg transition"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg animate-fade-in">
          <div className="flex flex-col gap-2 px-4 py-4">
            <NavLink 
              to="/"
              onClick={closeMenu}
              className={({ isActive }) => 
                isActive
                  ? "block px-4 py-3 bg-purple-100 text-purple-600 font-bold rounded-lg"
                  : "block px-4 py-3 text-gray-700 font-medium hover:bg-purple-50 rounded-lg transition"
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/companions"
              onClick={closeMenu}
              className={({ isActive }) => 
                isActive
                  ? "block px-4 py-3 bg-purple-100 text-purple-600 font-bold rounded-lg"
                  : "block px-4 py-3 text-gray-700 font-medium hover:bg-purple-50 rounded-lg transition"
              }
            >
              Companions
            </NavLink>
            <NavLink 
              to="/support-types"
              onClick={closeMenu}
              className={({ isActive }) => 
                isActive
                  ? "block px-4 py-3 bg-purple-100 text-purple-600 font-bold rounded-lg"
                  : "block px-4 py-3 text-gray-700 font-medium hover:bg-purple-50 rounded-lg transition"
              }
            >
              Support Types
            </NavLink>
            <NavLink 
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) => 
                isActive
                  ? "block px-4 py-3 bg-purple-100 text-purple-600 font-bold rounded-lg"
                  : "block px-4 py-3 text-gray-700 font-medium hover:bg-purple-50 rounded-lg transition"
              }
            >
              Contact
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-purple-900 to-purple-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">💜 SoulSpace</h3>
            <p className="text-purple-200">A safe space for emotional support and connection.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-purple-200">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Support</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Resources</h4>
            <ul className="space-y-2 text-purple-200">
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition">Safety Tips</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <p className="text-purple-200 mb-2">Email: support@soulspace.com</p>
            <p className="text-purple-200 mb-4">Available 24/7 for support</p>
            <p className="text-xs text-purple-300">💜 Made with care for emotional wellbeing</p>
          </div>
        </div>

        <div className="border-t border-purple-700 pt-8">
          <div className="text-center text-purple-200">
            <p className="mb-2 text-sm">
              ⚠️ <strong>Disclaimer:</strong> SoulSpace provides emotional support and companionship. 
              It is NOT a replacement for professional medical, psychological, or psychiatric treatment. 
              If you're experiencing severe mental health concerns, please consult a licensed healthcare provider.
            </p>
            <p className="text-sm mt-4">&copy; {currentYear} SoulSpace. All rights reserved. | Crafted with 💜 for emotional wellbeing</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 to-white">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
