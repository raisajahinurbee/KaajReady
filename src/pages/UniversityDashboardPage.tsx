import React from 'react';
import { useDemo } from '../context/DemoContext';

export const UniversityDashboardPage: React.FC = () => {
  const { navigate } = useDemo();

  return (
    <main className="flex-1 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Institutional Header */}
        <section className="bg-forest text-off-white rounded-xl p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-olive text-off-white font-label text-label-sm">
                Career Development Office · Demo View
              </span>
              <span className="font-label text-label-sm text-terracotta">
                Illustrative Cohort Metrics
              </span>
            </div>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-off-white">
              Where Does Your Graduating Cohort Need Support?
            </h1>
            <p className="font-body text-body-md text-primary-container">
              Give career offices clear readiness visibility, skill-gap insights, and structured industry project pathways.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('about')}
            className="px-5 py-3 rounded bg-terracotta text-on-terracotta font-label text-label-lg self-start lg:self-center hover:opacity-90 whitespace-nowrap shrink-0"
          >
            Request Institutional Pilot
          </button>
        </section>

        {/* Cohort Overview Metrics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <span className="font-label text-label-sm text-on-surface-variant">
              Final-Year Cohort (Demo)
            </span>
            <span className="font-headline text-display-md-mobile text-on-surface tabular-nums">
              420
            </span>
            <p className="font-body text-body-sm text-forest">78% active this semester</p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <span className="font-label text-label-sm text-on-surface-variant">
              Avg. Readiness Score
            </span>
            <span className="font-headline text-display-md-mobile text-on-surface tabular-nums">
              76%
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              +14% vs baseline intake
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <span className="font-label text-label-sm text-on-surface-variant">
              Academy Modules Done
            </span>
            <span className="font-headline text-display-md-mobile text-on-surface tabular-nums">
              1,840
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              Across 8 core workplace topics
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <span className="font-label text-label-sm text-on-surface-variant">
              Verified Portfolios
            </span>
            <span className="font-headline text-display-md-mobile text-forest tabular-nums">
              215
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              Ready for employer discovery
            </p>
          </article>
        </section>

        {/* Skill-Gap Insights & Department Participation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col gap-5">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Cohort Skill-Gap Insights (Demo Data)
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Where graduating students need targeted support before campus recruitment
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <div className="flex justify-between mb-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Professional Email &amp; Business Writing
                  </span>
                  <span className="font-mono text-mono-md text-forest tabular-nums">
                    82% Proficient
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full bg-forest rounded-full" style={{ width: '82%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Digital Workplace Tools &amp; Collaboration
                  </span>
                  <span className="font-mono text-mono-md text-olive tabular-nums">
                    74% Proficient
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full bg-olive rounded-full" style={{ width: '74%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Structured Interview Confidence (STAR)
                  </span>
                  <span className="font-mono text-mono-md text-brown tabular-nums">
                    58% Proficient (Focus Area)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full bg-terracotta rounded-full" style={{ width: '58%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-on-surface">
                Career Office Resources &amp; Engagement
              </h2>
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/60 flex flex-col gap-1">
                <h3 className="font-headline text-title-md text-on-surface">
                  Faculty Workshop Toolkits
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Ready-to-run 60-minute sessions on CV evidence, email etiquette, and mock interviews.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/60 flex flex-col gap-1">
                <h3 className="font-headline text-title-md text-on-surface">
                  Industry Micro-Project Sprints
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Connect final-year students with 2–4 week remote briefs to build real portfolio proof.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-forest text-off-white font-label text-label-lg hover:bg-forest-deep"
            >
              <span>Explore Institutional Partnership</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};
