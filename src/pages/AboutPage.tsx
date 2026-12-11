import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useDemo } from '../context/DemoContext';
import { METAPHOR_IMAGES } from '../data/demoData';

export const AboutPage: React.FC = () => {
  const { playSound } = useDemo();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('University Career Office Partnership');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    playSound('confirm');
    setSent(true);
  };

  return (
    <main className="flex-1">
      {/* Hero with Organised Workspace Visual Metaphor */}
      <section className="bg-forest text-off-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="px-3 py-1 rounded-full bg-terracotta text-on-terracotta font-label text-label-sm self-start">
              Our Mission
            </span>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-off-white text-balance">
              Why Bridge the Campus-to-Workplace Divide?
            </h1>
            <p className="font-body text-body-lg text-primary-container">
              A degree opens the door; practical skills, workplace habits, and proven output move your career forward.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ResilientImage
              src={METAPHOR_IMAGES.organisedWorkspace}
              alt="Organised walnut desk with compass, portfolio folder, notebook, and growing plant representing career readiness"
              fallbackIcon="explore"
              className="w-full h-64 object-cover rounded-xl border border-olive/35"
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision, Problem, Impact */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-on-surface">Mission &amp; Vision</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Give every student and fresh graduate in Bangladesh a practical way to build workplace habits, practise real tasks, and show verified skill evidence.
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-on-surface">The Problem We Address</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Employers struggle to judge graduates from CVs alone, while students rarely receive structured feedback on workplace communication before their first job.
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-on-surface">Intended Impact</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Faster onboarding for employers, stronger interview confidence for graduates, and clearer cohort skill visibility for universities.
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-on-surface">Partnership Opportunities</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              We welcome pilot conversations with Bangladeshi employers offering micro-internships and university career offices supporting final-year cohorts.
            </p>
          </article>
        </div>
      </section>

      {/* Contact Form (Demo) */}
      <section className="py-12 bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface border border-outline-variant rounded-xl p-6 lg:p-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-headline-sm text-on-surface">Get in Touch</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-forest font-label text-label-sm">
                Demo Contact Form
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Interested in piloting KaajReady BD with your university or hiring team? Send a demo inquiry below.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSent(false);
                  }}
                  placeholder="Your Name"
                  className="rounded border border-outline-variant bg-surface-container-lowest font-body text-body-sm px-3 py-2.5 text-on-surface focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSent(false);
                  }}
                  placeholder="Work or University Email"
                  className="rounded border border-outline-variant bg-surface-container-lowest font-body text-body-sm px-3 py-2.5 text-on-surface focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                />
              </div>
              <select
                value={inquiryType}
                onChange={(e) => {
                  setInquiryType(e.target.value);
                  setSent(false);
                }}
                className="rounded border border-outline-variant bg-surface-container-lowest font-body text-body-sm px-3 py-2.5 text-on-surface focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
              >
                <option>University Career Office Partnership</option>
                <option>Employer Micro-Internship Pilot</option>
                <option>Student / Graduate Inquiry</option>
              </select>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSent(false);
                }}
                placeholder="Tell us about your cohort or hiring goals..."
                className="rounded border border-outline-variant bg-surface-container-lowest font-body text-body-sm px-3 py-2.5 text-on-surface focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
              />
              <button
                type="submit"
                className="self-start px-6 py-3 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Send Demo Inquiry
              </button>
              {sent && (
                <p className="font-body text-body-sm text-forest" role="status">
                  Demo inquiry recorded locally for {name} ({inquiryType}). No live backend message was transmitted.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
