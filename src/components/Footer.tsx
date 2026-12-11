import React from 'react';
import { useDemo } from '../context/DemoContext';

export const Footer: React.FC = () => {
  const { currentPage, navigate } = useDemo();

  if (currentPage === 'home') {
    return (
      <footer className="bg-forest-deep text-off-white border-t border-olive/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#D97745" />
                <path
                  d="M9 16.5L13.5 21L23 11"
                  stroke="#1D1F1B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-headline text-title-lg text-off-white">KaajReady BD</span>
            </div>
            <p className="font-body text-body-md text-primary-container max-w-sm">
              Bridging university learning and workplace readiness across Bangladesh.
            </p>
            <p className="font-label text-label-sm text-terracotta">
              Don&apos;t just say you&apos;re ready. Show it.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5 items-start">
            <h3 className="font-label text-label-md text-off-white uppercase tracking-wider">
              Platform
            </h3>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('how-it-works')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              About &amp; Contact
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5 items-start">
            <h3 className="font-label text-label-md text-off-white uppercase tracking-wider">
              For Graduates
            </h3>
            <button
              type="button"
              onClick={() => navigate('student')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              Student Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('academy')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              Workplace Readiness Academy
            </button>
            <button
              type="button"
              onClick={() => navigate('confidence-lab')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              Career Confidence Lab
            </button>
            <button
              type="button"
              onClick={() => navigate('opportunities')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              Experience Bridge
            </button>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5 items-start">
            <h3 className="font-label text-label-md text-off-white uppercase tracking-wider">
              For Partners
            </h3>
            <button
              type="button"
              onClick={() => navigate('employer')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              Employer Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('university')}
              className="font-body text-body-sm text-primary-container hover:text-terracotta transition-colors"
            >
              University Dashboard
            </button>
          </div>
        </div>
        <div className="border-t border-olive/20 py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-body-sm text-primary-container/85">
          <span>KaajReady BD · Interactive Product Prototype</span>
          <span>Sample profiles and opportunities shown are illustrative demo data.</span>
        </div>
      </footer>
    );
  }

  const subFooterCopy: Record<
    string,
    {
      title: string;
      subtitle: string;
      links: {
        id:
          | 'home'
          | 'student'
          | 'employer'
          | 'university'
          | 'opportunities'
          | 'academy'
          | 'confidence-lab'
          | 'how-it-works'
          | 'about';
        label: string;
      }[];
    }
  > = {
    student: {
      title: 'KaajReady BD — Student Workspace',
      subtitle: 'Illustrative demo metrics and portfolio evidence.',
      links: [
        { id: 'academy', label: 'Academy' },
        { id: 'confidence-lab', label: 'Confidence Lab' },
        { id: 'opportunities', label: 'Opportunities' },
        { id: 'about', label: 'About' },
      ],
    },
    academy: {
      title: 'KaajReady BD — Workplace Readiness Academy',
      subtitle: 'Practical workplace modules for graduates in Bangladesh.',
      links: [
        { id: 'student', label: 'Student Dashboard' },
        { id: 'confidence-lab', label: 'Confidence Lab' },
        { id: 'opportunities', label: 'Opportunities' },
      ],
    },
    'confidence-lab': {
      title: 'KaajReady BD — Career Confidence Lab',
      subtitle: 'Interview and workplace scenario practice using demo rubrics.',
      links: [
        { id: 'student', label: 'Student Dashboard' },
        { id: 'academy', label: 'Academy' },
        { id: 'opportunities', label: 'Opportunities' },
      ],
    },
    opportunities: {
      title: 'KaajReady BD — Experience Bridge',
      subtitle: 'All listings shown are clearly labelled demo samples.',
      links: [
        { id: 'student', label: 'Student Dashboard' },
        { id: 'employer', label: 'Employer Dashboard' },
        { id: 'about', label: 'About' },
      ],
    },
    employer: {
      title: 'KaajReady BD — Employer Dashboard',
      subtitle: 'Demo candidate portfolios and readiness evidence.',
      links: [
        { id: 'home', label: 'Home' },
        { id: 'university', label: 'For Universities' },
        { id: 'about', label: 'About' },
      ],
    },
    university: {
      title: 'KaajReady BD — University Dashboard',
      subtitle: 'Illustrative cohort readiness analytics using demo data.',
      links: [
        { id: 'home', label: 'Home' },
        { id: 'employer', label: 'Employer Dashboard' },
        { id: 'about', label: 'About' },
      ],
    },
    'how-it-works': {
      title: 'KaajReady BD — How It Works',
      subtitle: "Don't just say you're ready. Show it.",
      links: [
        { id: 'home', label: 'Home' },
        { id: 'student', label: 'For Students' },
        { id: 'about', label: 'About' },
      ],
    },
    about: {
      title: 'KaajReady BD — About & Contact',
      subtitle: 'From Graduate to Workplace-Ready.',
      links: [
        { id: 'home', label: 'Home' },
        { id: 'how-it-works', label: 'How It Works' },
        { id: 'student', label: 'For Students' },
      ],
    },
  };

  const info = subFooterCopy[currentPage] || subFooterCopy.about;

  return (
    <footer className="bg-forest-deep text-off-white border-t border-olive/25 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-headline text-title-md text-off-white">{info.title}</p>
          <p className="font-body text-body-sm text-primary-container">{info.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-4 font-body text-body-sm text-primary-container">
          {info.links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => navigate(link.id)}
              className="hover:text-terracotta transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
};
