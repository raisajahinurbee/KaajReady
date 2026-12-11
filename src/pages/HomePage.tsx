import React, { useState } from 'react';
import { MonogramBadge } from '../components/MonogramBadge';
import { ResilientImage } from '../components/ResilientImage';
import { useDemo } from '../context/DemoContext';
import { METAPHOR_IMAGES } from '../data/demoData';

export const HomePage: React.FC = () => {
  const { navigate, state, readinessScore, playSound } = useDemo();
  const [previewRole, setPreviewRole] = useState<'student' | 'employer' | 'university'>('student');

  const completedCount = state.completedModuleIds.length;
  const ringCircumference = 2 * Math.PI * 22;
  const ringDashOffset = ringCircumference * (1 - readinessScore / 100);

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="bg-forest text-off-white py-14 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-forest-deep border border-olive/50">
              <span className="font-label text-label-md text-off-white">
                From Graduate to Workplace-Ready
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-off-white text-balance">
              Is Your Degree Enough?
            </h1>

            <p className="font-body text-body-lg text-primary-container text-pretty max-w-prose">
              Your career needs more than qualifications. Build practical skills, confidence, and experience before entering the workplace.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigate('student')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-off-white transition-transform duration-state-change active:scale-[0.98] whitespace-nowrap"
              >
                <span>Start Your Career Journey</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('employer')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-primary-container/40 text-off-white font-label text-label-lg hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Explore for Employers</span>
              </button>
            </div>

            <p className="font-body text-body-sm text-primary-container/90 pt-1">
              Core promise:{' '}
              <strong className="text-off-white font-semibold">
                Don&apos;t just say you&apos;re ready. Show it.
              </strong>
            </p>
          </div>

          {/* Hero Right: Compelling Student Profile & Readiness Product Preview */}
          <div className="lg:col-span-6">
            <div className="bg-surface-container-lowest text-on-surface rounded-xl border border-outline-variant p-5 sm:p-6 flex flex-col gap-5">
              {/* Profile Identity Header */}
              <div className="flex items-center justify-between gap-4 border-b border-outline-variant/70 pb-4">
                <div className="flex items-center gap-3">
                  <MonogramBadge
                    initials="AI"
                    variant="forest"
                    size="md"
                    label="Ariful Islam profile monogram"
                  />
                  <div>
                    <p className="font-headline text-title-md text-on-surface">Ariful Islam</p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      BBA Graduate · Dhaka · Digital Marketing
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-forest font-label text-label-sm whitespace-nowrap shrink-0">
                  Student Preview
                </span>
              </div>

              {/* 3 Product Indicators: Readiness Ring, Assessments, Portfolio Strength */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-md bg-surface-container-low border border-outline-variant/60 flex items-center gap-3">
                  <svg
                    width="54"
                    height="54"
                    viewBox="0 0 54 54"
                    className="shrink-0 -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="27"
                      cy="27"
                      r="22"
                      fill="none"
                      stroke="#D6CFC2"
                      strokeWidth="5"
                    />
                    <circle
                      cx="27"
                      cy="27"
                      r="22"
                      fill="none"
                      stroke="#244C3C"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringDashOffset}
                    />
                  </svg>
                  <div>
                    <p className="font-label text-label-sm text-on-surface-variant">Readiness</p>
                    <p className="font-headline text-headline-sm text-forest tabular-nums">
                      {readinessScore}%
                    </p>
                    <p className="font-body text-[12px] text-secondary">Workplace-Ready</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-md bg-surface-container-low border border-outline-variant/60 flex flex-col justify-center">
                  <p className="font-label text-label-sm text-on-surface-variant">Assessments</p>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-0.5">
                    {completedCount} / 8
                  </p>
                  <p className="font-body text-[12px] text-secondary mt-0.5">
                    Modules · 4/5 Rubrics
                  </p>
                </div>

                <div className="p-3.5 rounded-md bg-forest text-off-white flex flex-col justify-center">
                  <p className="font-label text-label-sm text-primary-container">
                    Portfolio Strength
                  </p>
                  <p className="font-headline text-headline-sm text-terracotta mt-0.5">Strong</p>
                  <p className="font-body text-[12px] text-primary-container mt-0.5 tabular-nums">
                    3 Verified Briefs
                  </p>
                </div>
              </div>

              {/* Skills Developed */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                    Skills Developed
                  </span>
                  <span className="font-label text-label-sm text-forest">
                    Confidence Lab: {state.lastInterviewRubric}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-body-sm mb-1">
                    <span className="font-label text-label-md text-on-surface">
                      Professional Email &amp; Client Writing
                    </span>
                    <span className="font-mono text-mono-md text-forest tabular-nums">92%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full bg-forest rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-body-sm mb-1">
                    <span className="font-label text-label-md text-on-surface">
                      Office Etiquette &amp; Meeting Conduct
                    </span>
                    <span className="font-mono text-mono-md text-olive tabular-nums">88%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full bg-olive rounded-full" style={{ width: '88%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-body-sm mb-1">
                    <span className="font-label text-label-md text-on-surface">
                      Campaign Brief &amp; Project Execution
                    </span>
                    <span className="font-mono text-mono-md text-brown tabular-nums">78%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full bg-terracotta rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>
              </div>

              {/* Projects & Career Opportunities Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-outline-variant/60">
                <button
                  type="button"
                  onClick={() => navigate('student')}
                  className="text-left p-3 rounded-lg bg-surface border border-outline-variant/70 hover:border-terracotta transition-colors flex flex-col gap-1"
                >
                  <span className="font-label text-label-sm text-brown">
                    Projects &amp; Experience
                  </span>
                  <span className="font-headline text-label-lg text-on-surface">
                    Dhaka FMCG Launch Brief
                  </span>
                  <span className="font-body text-[12px] text-on-surface-variant">
                    Score: 86% · Added to portfolio
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('opportunities')}
                  className="text-left p-3 rounded-lg bg-surface border border-outline-variant/70 hover:border-terracotta transition-colors flex flex-col gap-1"
                >
                  <span className="font-label text-label-sm text-forest">
                    Career Opportunities
                  </span>
                  <span className="font-headline text-label-lg text-on-surface tabular-nums">
                    {state.savedOpportunityIds.length} Matched Briefs
                  </span>
                  <span className="font-body text-[12px] text-on-surface-variant">
                    Remote &amp; Dhaka internships ready
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Storytelling: Campus to Workplace Bridge */}
      <section className="py-16 lg:py-22 bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <ResilientImage
              src={METAPHOR_IMAGES.campusBridge}
              alt="Stone and timber bridge spanning calm water, representing the transition from university to employment"
              fallbackIcon="architecture"
              className="w-full h-80 lg:h-96 object-cover rounded-xl border border-outline-variant"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-md text-brown uppercase tracking-wider">
              From Campus to Career
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Why Do Strong Graduates Still Struggle to Get Hired?
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Academic grades prove exam discipline, yet employers look for workplace communication, office readiness, and practical proof of work.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              KaajReady BD bridges that gap so graduates can demonstrate what they can actually deliver from week one.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('how-it-works')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-forest hover:underline"
              >
                <span>See the 8-step journey</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Three Major Challenges */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="font-label text-label-md text-brown uppercase tracking-wider">
              Where Graduates Stall
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-2">
              What Holds Early-Career Talent Back?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4 h-full">
              <div className="w-11 h-11 rounded-md bg-secondary-container text-forest flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  work_history
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-on-surface">The Experience Gap</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Entry-level jobs ask for prior office exposure, leaving fresh graduates without real project briefs to show.
              </p>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4 h-full">
              <div className="w-11 h-11 rounded-md bg-tertiary-container text-brown flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  mark_email_read
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-on-surface">
                The Professionalism Gap
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Degrees rarely teach structured email writing, meeting etiquette, or daily team ownership.
              </p>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4 h-full">
              <div className="w-11 h-11 rounded-md bg-surface-container-low text-forest flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  record_voice_over
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-on-surface">The Confidence Gap</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Without guided practice and feedback, capable candidates hesitate when facing HR interview panels.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Four Stages: Learn -> Practise -> Experience -> Showcase */}
      <section className="py-16 lg:py-22 bg-forest text-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-label text-label-md text-terracotta uppercase tracking-wider">
              The Pathway
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-off-white mt-2">
              Four Steps From Campus to Workplace
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <button
              type="button"
              onClick={() => navigate('academy')}
              className="group text-left bg-forest-deep/70 border border-olive/35 rounded-lg p-6 flex flex-col justify-between gap-4 hover:border-terracotta transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-3">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-olive text-off-white font-label text-label-sm">
                  Stage 1
                </span>
                <h3 className="font-headline text-headline-sm text-off-white">Learn</h3>
                <p className="font-body text-body-md text-primary-container">
                  Build practical workplace habits through short modules on emails, etiquette, and collaboration.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-terracotta">
                <span>Explore Academy</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('confidence-lab')}
              className="group text-left bg-forest-deep/70 border border-olive/35 rounded-lg p-6 flex flex-col justify-between gap-4 hover:border-terracotta transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-3">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-terracotta text-on-terracotta font-label text-label-sm">
                  Stage 2
                </span>
                <h3 className="font-headline text-headline-sm text-off-white">Practise</h3>
                <p className="font-body text-body-md text-primary-container">
                  Rehearse real HR interviews, workplace scenarios, and timed assignments with rubric feedback.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-terracotta">
                <span>Open Confidence Lab</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('opportunities')}
              className="group text-left bg-forest-deep/70 border border-olive/35 rounded-lg p-6 flex flex-col justify-between gap-4 hover:border-terracotta transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-3">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-olive text-off-white font-label text-label-sm">
                  Stage 3
                </span>
                <h3 className="font-headline text-headline-sm text-off-white">Experience</h3>
                <p className="font-body text-body-md text-primary-container">
                  Complete internships, remote sprints, and practical micro-projects before your first job.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-terracotta">
                <span>Browse Opportunities</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('student')}
              className="group text-left bg-forest-deep/70 border border-olive/35 rounded-lg p-6 flex flex-col justify-between gap-4 hover:border-terracotta transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-3">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-terracotta text-on-terracotta font-label text-label-sm">
                  Stage 4
                </span>
                <h3 className="font-headline text-headline-sm text-off-white">Showcase</h3>
                <p className="font-body text-body-md text-primary-container">
                  Present a verified portfolio of completed briefs and readiness scores to employers.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-terracotta">
                <span>View Student Dashboard</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Career Tracks */}
      <section className="py-16 lg:py-22 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-label text-label-md text-brown uppercase tracking-wider">
                Featured Career Tracks
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-2">
                Which Career Path Fits You Best?
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('student')}
              className="font-label text-label-lg text-forest hover:underline inline-flex items-center gap-1.5 self-start md:self-auto"
            >
              <span>Preview tracks in Student Dashboard</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <button
              type="button"
              onClick={() => navigate('academy')}
              className="group text-left bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5 hover:border-terracotta hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between w-full">
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-forest font-label text-label-sm">
                    Track 01
                  </span>
                  <span
                    className="material-symbols-outlined text-brown group-hover:text-terracotta"
                    aria-hidden="true"
                  >
                    campaign
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface group-hover:text-forest">
                  Digital Marketing
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Practise campaign briefs, audience audits, and weekly KPI reporting for local growth teams.
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between w-full font-label text-label-md text-on-surface">
                <span>6 Applied Tasks · Demo Track</span>
                <span className="material-symbols-outlined text-title-md text-terracotta" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('confidence-lab')}
              className="group text-left bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5 hover:border-terracotta hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between w-full">
                  <span className="px-2.5 py-1 rounded-full bg-tertiary-container text-brown font-label text-label-sm">
                    Track 02
                  </span>
                  <span
                    className="material-symbols-outlined text-brown group-hover:text-terracotta"
                    aria-hidden="true"
                  >
                    support_agent
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface group-hover:text-forest">
                  Communication &amp; Customer Support
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Master polite ticket handling, client de-escalation, and clear bilingual service writing.
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between w-full font-label text-label-md text-on-surface">
                <span>5 Applied Tasks · Demo Track</span>
                <span className="material-symbols-outlined text-title-md text-terracotta" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('academy')}
              className="group text-left bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5 hover:border-terracotta hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between w-full">
                  <span className="px-2.5 py-1 rounded-full bg-olive text-off-white font-label text-label-sm">
                    Foundation
                  </span>
                  <span
                    className="material-symbols-outlined text-brown group-hover:text-terracotta"
                    aria-hidden="true"
                  >
                    workspace_premium
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface group-hover:text-forest">
                  Workplace Readiness
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Learn office manners, structured emails, meeting habits, and digital team tools.
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between w-full font-label text-label-md text-on-surface">
                <span>8 Core Modules · Demo Track</span>
                <span className="material-symbols-outlined text-title-md text-terracotta" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Platform Previews (Students / Employers / Universities) */}
      <section className="py-16 lg:py-22 bg-surface-container-lowest border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="font-label text-label-md text-brown uppercase tracking-wider">
              Platform Previews
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-2">
              How Does Each Group Use KaajReady BD?
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Platform preview roles"
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-lg bg-surface-container-low border border-outline-variant mb-8"
          >
            {(
              [
                { id: 'student', label: 'For Students' },
                { id: 'employer', label: 'For Employers' },
                { id: 'university', label: 'For Universities' },
              ] as const
            ).map((tab) => {
              const active = previewRole === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    playSound('tap');
                    setPreviewRole(tab.id);
                  }}
                  className={`px-4 py-2 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                    active
                      ? 'bg-forest text-off-white'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {previewRole === 'student' && (
            <div
              role="tabpanel"
              className="bg-surface border border-outline-variant rounded-xl p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6 flex flex-col gap-4">
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-forest font-label text-label-sm self-start">
                  Student Workspace · Demo Preview
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Ready for Your First Office?
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Learn workplace etiquette, practise interviews in the Confidence Lab, and apply to projects with proof of work.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('student')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded bg-forest text-off-white font-label text-label-lg hover:bg-forest-deep"
                  >
                    <span>Open Student Dashboard</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-headline text-title-md text-on-surface">
                    Readiness Breakdown (Demo)
                  </span>
                  <span className="font-mono text-mono-md text-forest tabular-nums">
                    {readinessScore} / 100
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded bg-surface-container-low">
                    <p className="font-label text-label-sm text-on-surface-variant">
                      Email &amp; Etiquette
                    </p>
                    <p className="font-headline text-title-lg text-on-surface mt-1">Completed</p>
                  </div>
                  <div className="p-3 rounded bg-surface-container-low">
                    <p className="font-label text-label-sm text-on-surface-variant">
                      Mock Interviews
                    </p>
                    <p className="font-headline text-title-lg text-on-surface mt-1 tabular-nums">
                      {state.mockInterviewsDone} Practised
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {previewRole === 'employer' && (
            <div
              role="tabpanel"
              className="bg-surface border border-outline-variant rounded-xl p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6 flex flex-col gap-4">
                <span className="px-2.5 py-1 rounded-full bg-tertiary-container text-brown font-label text-label-sm self-start">
                  Employer Workspace · Demo Preview
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  What Can a Candidate Actually Do?
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Explore practical skills, assessments, and portfolios alongside academic qualifications.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('employer')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded bg-forest text-off-white font-label text-label-lg hover:bg-forest-deep"
                  >
                    <span>Open Employer Dashboard</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
                  <div className="flex items-center gap-3">
                    <MonogramBadge
                      initials="NJ"
                      variant="olive"
                      size="sm"
                      label="Nusrat Jahan monogram"
                    />
                    <div>
                      <p className="font-headline text-title-md text-on-surface">
                        Nusrat Jahan (Demo)
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Communication &amp; Support · 91% Readiness
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-forest font-label text-label-sm">
                    Shortlisted
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Evidence: 2 client escalation briefs + 4.7/5 mock interview rubric.
                </p>
              </div>
            </div>
          )}

          {previewRole === 'university' && (
            <div
              role="tabpanel"
              className="bg-surface border border-outline-variant rounded-xl p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6 flex flex-col gap-4">
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-brown font-label text-label-sm self-start">
                  University Workspace · Demo Preview
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Where Does Your Graduating Cohort Need Support?
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Spot communication and interview skill gaps early, and connect final-year students with practical industry sprints.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('university')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded bg-forest text-off-white font-label text-label-lg hover:bg-forest-deep"
                  >
                    <span>Open University Dashboard</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-lg p-5 grid grid-cols-2 gap-4">
                <div className="p-4 rounded bg-surface-container-low">
                  <p className="font-label text-label-sm text-on-surface-variant">
                    Cohort Readiness (Demo)
                  </p>
                  <p className="font-headline text-headline-md text-on-surface tabular-nums mt-1">
                    76%
                  </p>
                </div>
                <div className="p-4 rounded bg-surface-container-low">
                  <p className="font-label text-label-sm text-on-surface-variant">
                    Active Final-Year
                  </p>
                  <p className="font-headline text-headline-md text-forest tabular-nums mt-1">
                    420
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Placeholder Testimonials */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-label text-label-md text-brown uppercase tracking-wider">
                Illustrative Voices
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-2">
                What Changes When Graduates Show Proof?
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface-variant self-start">
              Placeholder Testimonials · Demo Concept
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <blockquote className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-forest font-label text-label-sm self-start">
                  Placeholder · Graduate Story
                </span>
                <p className="font-body text-body-lg text-on-surface">
                  &ldquo;Practising workplace emails and mock interviews gave me real sample briefs to talk through during interviews.&rdquo;
                </p>
              </div>
              <footer className="flex items-center gap-3 pt-4 border-t border-outline-variant/60">
                <MonogramBadge
                  initials="TH"
                  variant="forest"
                  size="sm"
                  label="Tanvir Hasan monogram"
                />
                <div>
                  <p className="font-headline text-title-md text-on-surface">
                    Tanvir Hasan (Placeholder)
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Recent CSE Graduate · Dhaka
                  </p>
                </div>
              </footer>
            </blockquote>

            <blockquote className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-container text-brown font-label text-label-sm self-start">
                  Placeholder · HR Perspective
                </span>
                <p className="font-body text-body-lg text-on-surface">
                  &ldquo;Seeing how a candidate writes a client update or structures a 1-page brief tells us far more than a generic CV.&rdquo;
                </p>
              </div>
              <footer className="flex items-center gap-3 pt-4 border-t border-outline-variant/60">
                <MonogramBadge
                  initials="FR"
                  variant="brown"
                  size="sm"
                  label="Farhana Rahman monogram"
                />
                <div>
                  <p className="font-headline text-title-md text-on-surface">
                    Farhana Rahman (Placeholder)
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Talent Lead · Illustrative Employer
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20 bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-forest text-off-white rounded-xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-label text-label-md text-terracotta">
                Don&apos;t Just Say You&apos;re Ready. Show It.
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-off-white">
                Ready to Show What You Can Do?
              </h2>
              <p className="font-body text-body-md text-primary-container">
                Explore the student dashboard, try a mock interview, or browse sample micro-internships.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('student')}
                className="px-6 py-3.5 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 whitespace-nowrap"
              >
                Start Your Career Journey
              </button>
              <button
                type="button"
                onClick={() => navigate('opportunities')}
                className="px-6 py-3.5 rounded border border-primary-container/40 text-off-white font-label text-label-lg hover:bg-forest-deep whitespace-nowrap"
              >
                Browse Opportunities
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
