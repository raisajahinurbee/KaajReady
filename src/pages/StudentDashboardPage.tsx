import React, { useState } from 'react';
import { MonogramBadge } from '../components/MonogramBadge';
import { useDemo } from '../context/DemoContext';

export const StudentDashboardPage: React.FC = () => {
  const { navigate, state, readinessScore, profileCompletion, allOpportunities, playSound } =
    useDemo();
  const [activeTab, setActiveTab] = useState<'overview' | 'academy' | 'portfolio'>('overview');
  const [copiedLink, setCopiedLink] = useState(false);

  const completedCount = state.completedModuleIds.length;
  const academyPct = Math.round((completedCount / 8) * 100);
  const digitalMarketingModulesDone = Math.min(6, Math.max(4, completedCount - 2));
  const digitalMarketingPct = Math.round((digitalMarketingModulesDone / 6) * 100);

  const savedOpps = allOpportunities.filter((o) => state.savedOpportunityIds.includes(o.id));
  const featuredOpps = savedOpps.length > 0 ? savedOpps.slice(0, 2) : allOpportunities.slice(0, 2);

  const handleCopyShareLink = () => {
    playSound('successTone');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <main className="flex-1 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Welcome & Profile Completion Banner */}
        <section className="bg-forest text-off-white rounded-xl p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <MonogramBadge
              initials="AI"
              variant="terracotta"
              size="lg"
              label="Ariful Islam demo student badge"
            />
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-md text-off-white">
                  Welcome back, Ariful Islam
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-olive text-off-white font-label text-label-sm">
                  Demo Data
                </span>
              </div>
              <p className="font-body text-body-md text-primary-container">
                Final-Year BBA · Dhaka · Track:{' '}
                <strong className="text-off-white">Digital Marketing</strong>
              </p>
            </div>
          </div>

          <div className="bg-forest-deep border border-olive/35 rounded-lg p-4 min-w-[260px] flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-primary-container">
                Profile Completion
              </span>
              <span className="font-mono text-mono-md text-terracotta tabular-nums">
                {profileCompletion}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-forest overflow-hidden">
              <div
                className="h-full bg-terracotta rounded-full transition-all duration-progress-fill"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
            <p className="font-body text-body-sm text-primary-container">
              {profileCompletion >= 90
                ? 'Strong evidence profile ready for employer discovery.'
                : 'Add 1 more project brief to reach 90%.'}
            </p>
          </div>
        </section>

        {/* Sub-navigation Tabs for Dashboard Sections */}
        <div
          role="tablist"
          aria-label="Student Dashboard Views"
          className="flex flex-wrap gap-2 border-b border-outline-variant pb-3"
        >
          {(
            [
              { id: 'overview', label: 'Overview & Progress' },
              { id: 'academy', label: 'Academy & Etiquette' },
              { id: 'portfolio', label: 'Evidence Portfolio' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  playSound('tap');
                  setActiveTab(tab.id);
                }}
                className={`px-4 py-2 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                  active
                    ? 'bg-forest text-off-white'
                    : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Overview & Progress */}
        {activeTab === 'overview' && (
          <div role="tabpanel" className="flex flex-col gap-8">
            {/* Career-Readiness Overview Metrics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Career Readiness Score
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="font-headline text-display-md-mobile text-on-surface tabular-nums">
                    {readinessScore}%
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-forest font-label text-label-sm">
                    Workplace-Ready
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  +11% after completing Email Etiquette
                </p>
              </article>

              <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Skill Assessments
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="font-headline text-display-md-mobile text-on-surface tabular-nums">
                    {completedCount >= 7 ? '5 / 5' : '4 / 5'}
                  </span>
                  <span className="font-mono text-mono-md text-forest tabular-nums">Avg 86%</span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {completedCount >= 7
                    ? 'All core communication scenarios completed'
                    : '1 communication scenario remaining'}
                </p>
              </article>

              <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Mock Interviews
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="font-headline text-display-md-mobile text-on-surface tabular-nums">
                    {state.mockInterviewsDone}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-brown font-label text-label-sm tabular-nums">
                    {state.lastInterviewRubric} Rubric
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Next: Behavioural HR Simulation
                </p>
              </article>

              <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Saved Opportunities
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="font-headline text-display-md-mobile text-on-surface tabular-nums">
                    {state.savedOpportunityIds.length}
                  </span>
                  <span className="font-label text-label-sm text-brown">Demo Listings</span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  2 remote micro-internships match 90%
                </p>
              </article>
            </section>

            {/* Skill Assessment Progress + Feedback & Recommendations */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-headline text-title-lg text-on-surface">
                      Skill Assessment Progress
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Measured from practical briefs &amp; Academy modules (Demo Data)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('confidence-lab')}
                    className="font-label text-label-md text-forest hover:underline shrink-0"
                  >
                    Open Confidence Lab
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-label text-label-md text-on-surface">
                        Professional Email &amp; Client Writing
                      </span>
                      <span className="font-mono text-mono-md text-forest tabular-nums">92%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full bg-forest rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-label text-label-md text-on-surface">
                        Office Etiquette &amp; Meeting Conduct
                      </span>
                      <span className="font-mono text-mono-md text-olive tabular-nums">88%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full bg-olive rounded-full" style={{ width: '88%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-label text-label-md text-on-surface">
                        Campaign Analytics &amp; Brief Execution
                      </span>
                      <span className="font-mono text-mono-md text-brown tabular-nums">78%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full bg-brown rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-label text-label-md text-on-surface">
                        Structured Interview Storytelling (STAR)
                      </span>
                      <span className="font-mono text-mono-md text-on-surface tabular-nums">
                        {Math.min(92, 74 + Math.max(0, state.mockInterviewsDone - 3) * 6)}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                      <div
                        className="h-full bg-terracotta rounded-full transition-all duration-progress-fill"
                        style={{
                          width: `${Math.min(92, 74 + Math.max(0, state.mockInterviewsDone - 3) * 6)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback & Improvement Recommendations */}
              <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-title-lg text-on-surface">
                      Feedback &amp; Next Steps
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-forest font-label text-label-sm">
                      Demo Feedback
                    </span>
                  </div>

                  <div className="p-4 rounded-md bg-surface-container-low border border-outline-variant/60 flex flex-col gap-1.5">
                    <p className="font-label text-label-md text-on-surface flex items-center gap-1.5">
                      <span
                        className="material-symbols-outlined text-forest text-title-md"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      Strength: Clear subject lines &amp; action items
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Your stakeholder update email scored 92% for clarity and tone.
                    </p>
                  </div>

                  <div className="p-4 rounded-md bg-surface-container-low border border-outline-variant/60 flex flex-col gap-1.5">
                    <p className="font-label text-label-md text-on-surface flex items-center gap-1.5">
                      <span
                        className="material-symbols-outlined text-terracotta text-title-md"
                        aria-hidden="true"
                      >
                        lightbulb
                      </span>
                      Improve: Quantify your micro-project results
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      State one measurable result from your university club or project in interviews.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('confidence-lab')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    play_arrow
                  </span>
                  <span>Practise Next Mock Interview</span>
                </button>
              </div>
            </section>

            {/* Recommended Career Tracks & Opportunity Discovery */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4">
                <h2 className="font-headline text-title-lg text-on-surface">
                  Recommended Career Tracks
                </h2>
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('academy')}
                    className="text-left p-4 rounded-md border border-forest bg-secondary-container/45 flex items-center justify-between gap-3 hover:bg-secondary-container/70 transition-colors"
                  >
                    <div>
                      <p className="font-headline text-title-md text-on-surface">
                        Digital Marketing (Active)
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {digitalMarketingModulesDone} of 6 modules complete
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-forest text-off-white font-label text-label-sm tabular-nums">
                      {digitalMarketingPct}%
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('academy')}
                    className="text-left p-4 rounded-md border border-outline-variant hover:border-terracotta flex items-center justify-between gap-3 transition-colors"
                  >
                    <div>
                      <p className="font-headline text-title-md text-on-surface">
                        Workplace Readiness Core
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {completedCount} of 8 lessons complete
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label text-label-sm tabular-nums">
                      {academyPct}%
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('confidence-lab')}
                    className="text-left p-4 rounded-md border border-outline-variant hover:border-terracotta flex items-center justify-between gap-3 transition-colors"
                  >
                    <div>
                      <p className="font-headline text-title-md text-on-surface">
                        Communication &amp; Customer Support
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Recommended companion track
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-terracotta" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-headline text-title-lg text-on-surface">
                      Micro-Projects &amp; Sample Opportunities
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Demo briefs to build practical experience before your first job
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('opportunities')}
                    className="font-label text-label-md text-forest hover:underline shrink-0"
                  >
                    View All
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featuredOpps.map((opp, idx) => (
                    <article
                      key={opp.id}
                      className="p-4 rounded-lg border border-outline-variant flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full font-label text-label-sm self-start ${
                            idx === 0
                              ? 'bg-tertiary-container text-brown'
                              : 'bg-secondary-container text-forest'
                          }`}
                        >
                          Sample {opp.type}
                        </span>
                        <h3 className="font-headline text-title-md text-on-surface">
                          {opp.title}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {opp.mode} · {opp.location} · Demo Brief
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('opportunities')}
                        className="font-label text-label-md text-forest hover:underline inline-flex items-center gap-1 self-start"
                      >
                        <span>Inspect Brief</span>
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: Academy & Etiquette */}
        {activeTab === 'academy' && (
          <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-forest font-label text-label-sm self-start">
                  Workplace Readiness Academy
                </span>
                <h2 className="font-headline text-title-lg text-on-surface">
                  Ready for Your First Office?
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Learn email structure, meeting conduct, deadline updates, and collaborating with colleagues. ({completedCount} of 8 complete)
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('academy')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-forest text-off-white font-label text-label-lg self-start"
              >
                <span>Continue Academy Modules</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-container text-brown font-label text-label-sm self-start">
                  Career Confidence Lab
                </span>
                <h2 className="font-headline text-title-lg text-on-surface">
                  Interview Preparation &amp; Scenario Practice
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Test your responses to HR interview prompts and workplace conflict scenarios with structured feedback. ({state.mockInterviewsDone} sessions practised)
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('confidence-lab')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-terracotta text-on-terracotta font-label text-label-lg self-start"
              >
                <span>Enter Confidence Lab</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>
          </div>
        )}

        {/* TAB 3: Personal Evidence Portfolio */}
        {activeTab === 'portfolio' && (
          <div
            role="tabpanel"
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-title-lg text-on-surface">
                  Personal Evidence Portfolio (Demo Data)
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Completed projects and verified assessment results visible to employers
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="px-3.5 py-1.5 rounded-full bg-terracotta text-on-terracotta font-label text-label-sm self-start hover:opacity-90 transition-opacity"
              >
                {copiedLink
                  ? 'Demo Portfolio Link Copied'
                  : 'Shareable Link Ready (Demo)'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <article className="p-5 rounded-lg border border-outline-variant flex flex-col gap-3">
                <span className="font-mono text-mono-md text-forest tabular-nums">Score: 92%</span>
                <h3 className="font-headline text-title-md text-on-surface">
                  Stakeholder Status Email Brief
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Written assessment: delaying a campaign launch professionally with clear next steps.
                </p>
              </article>

              <article className="p-5 rounded-lg border border-outline-variant flex flex-col gap-3">
                <span className="font-mono text-mono-md text-forest tabular-nums">Score: 86%</span>
                <h3 className="font-headline text-title-md text-on-surface">
                  Dhaka FMCG Launch Plan (Sample)
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  2-week micro-project delivering channel mix, budget split, and KPI table.
                </p>
              </article>

              <article className="p-5 rounded-lg border border-outline-variant flex flex-col gap-3">
                <span className="font-mono text-mono-md text-forest tabular-nums">
                  Rubric: {state.lastInterviewRubric}
                </span>
                <h3 className="font-headline text-title-md text-on-surface">
                  Behavioural Interview Simulation
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Evaluated on clarity, ownership, and structured STAR storytelling.
                </p>
              </article>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
