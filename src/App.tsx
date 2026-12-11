/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Footer } from './components/Footer';
import { GetStartedModal } from './components/GetStartedModal';
import { Navbar } from './components/Navbar';
import { DemoProvider, useDemo } from './context/DemoContext';
import { AboutPage } from './pages/AboutPage';
import { AcademyPage } from './pages/AcademyPage';
import { ConfidenceLabPage } from './pages/ConfidenceLabPage';
import { EmployerDashboardPage } from './pages/EmployerDashboardPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { UniversityDashboardPage } from './pages/UniversityDashboardPage';

const AppContent: React.FC = () => {
  const { currentPage } = useDemo();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'student':
        return <StudentDashboardPage />;
      case 'employer':
        return <EmployerDashboardPage />;
      case 'university':
        return <UniversityDashboardPage />;
      case 'opportunities':
        return <OpportunitiesPage />;
      case 'academy':
        return <AcademyPage />;
      case 'confidence-lab':
        return <ConfidenceLabPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Navbar />
      {renderPage()}
      <Footer />
      <GetStartedModal />
    </div>
  );
};

export default function App() {
  return (
    <DemoProvider>
      <AppContent />
    </DemoProvider>
  );
}
