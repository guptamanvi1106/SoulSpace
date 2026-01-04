// Main App component with routing
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { CompanionsPage } from './pages/CompanionsPage';
import { SupportTypesPage } from './pages/SupportTypesPage';
import { ContactPage } from './pages/ContactPage';
import './App.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/companion/:id" element={<ProfilePage />} />
          <Route path="/companions" element={<CompanionsPage />} />
          <Route path="/support-types" element={<SupportTypesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Catch all - redirect to home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App
