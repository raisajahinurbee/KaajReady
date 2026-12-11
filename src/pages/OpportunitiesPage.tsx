import React, { useState } from 'react';
import { useDemo } from '../context/DemoContext';
import { OpportunityItem } from '../types';

export const OpportunitiesPage: React.FC = () => {
  const { navigate, allOpportunities, state, saveOpportunity, playSound } = useDemo();

  const [trackFilter, setTrackFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [selectedOpp, setSelectedOpp] = useState<OpportunityItem | null>(null);

  const filtered = allOpportunities.filter((opp) => {
    return (
      (trackFilter === 'all' || opp.track === trackFilter) &&
      (typeFilter === 'all' || opp.type === typeFilter) &&
      (modeFilter === 'all' || opp.mode === modeFilter) &&
      (locationFilter === 'all' || opp.location === locationFilter) &&
      (levelFilter === 'all' || opp.level === levelFilter)
    );
  });

  const resetFilters = () => {
    playSound('tap');
    setTrackFilter('all');
    setTypeFilter('all');
    setModeFilter('all');
    setLocationFilter('all');
    setLevelFilter('all');
  };

  const getBadgeClasses = (style: OpportunityItem['badgeStyle']) => {
    switch (style) {
      case 'lime':
        return 'bg-tertiary-container text-brown';
      case 'secondary':
        return 'bg-secondary-container text-forest';
      case 'primary':
        return 'bg-surface-container-low text-on-surface';
      case 'tertiary':
        return 'bg-olive text-off-white';
    }
  };

  const handleSaveAndOpenDashboard = (id: string) => {
    saveOpportunity(id);
    setSelectedOpp(null);
    navigate('student');
  };

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-forest text-off-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-olive text-off-white font-label text-label-sm">
              Stage 3: Experience Bridge
            </span>
            <span className="px-3 py-1 rounded-full bg-forest-deep border border-olive/40 font-label text-label-sm text-terracotta">
              Demo Opportunities Only
            </span>
          </div>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-off-white">
            How Do You Get Experience Without a Job?
          </h1>
          <p className="font-body text-body-lg text-primary-container max-w-2xl">
            Explore internships, practical projects, and remote opportunities that help you build your first professional experience.
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          {/* Filter Bar */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-track" className="font-label text-label-sm text-on-surface-variant">
                Career Track
              </label>
              <select
                id="filter-track"
                value={trackFilter}
                onChange={(e) => {
                  playSound('tap');
                  setTrackFilter(e.target.value);
                }}
                className="rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface px-3 py-2 focus:border-forest focus:outline-none"
              >
                <option value="all">All Tracks</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Communication & Support">Communication &amp; Support</option>
                <option value="Workplace Readiness">Workplace Readiness</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-type" className="font-label text-label-sm text-on-surface-variant">
                Opportunity Type
              </label>
              <select
                id="filter-type"
                value={typeFilter}
                onChange={(e) => {
                  playSound('tap');
                  setTypeFilter(e.target.value);
                }}
                className="rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface px-3 py-2 focus:border-forest focus:outline-none"
              >
                <option value="all">All Types</option>
                <option value="Internship">Internship</option>
                <option value="Remote Internship">Remote Internship</option>
                <option value="Entry-Level Job">Entry-Level Job</option>
                <option value="Industry Project">Short-Term Industry Project</option>
                <option value="Micro-Internship">Micro-Internship</option>
                <option value="Volunteering">Volunteering &amp; Portfolio</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-mode" className="font-label text-label-sm text-on-surface-variant">
                Work Mode
              </label>
              <select
                id="filter-mode"
                value={modeFilter}
                onChange={(e) => {
                  playSound('tap');
                  setModeFilter(e.target.value);
                }}
                className="rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface px-3 py-2 focus:border-forest focus:outline-none"
              >
                <option value="all">Remote &amp; On-Site</option>
                <option value="Remote">Remote</option>
                <option value="On-Site">On-Site</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-location" className="font-label text-label-sm text-on-surface-variant">
                Location
              </label>
              <select
                id="filter-location"
                value={locationFilter}
                onChange={(e) => {
                  playSound('tap');
                  setLocationFilter(e.target.value);
                }}
                className="rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface px-3 py-2 focus:border-forest focus:outline-none"
              >
                <option value="all">All Bangladesh</option>
                <option value="Dhaka">Dhaka</option>
                <option value="Chattogram">Chattogram</option>
                <option value="Nationwide">Nationwide (Remote)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-level" className="font-label text-label-sm text-on-surface-variant">
                Experience Level
              </label>
              <select
                id="filter-level"
                value={levelFilter}
                onChange={(e) => {
                  playSound('tap');
                  setLevelFilter(e.target.value);
                }}
                className="rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface px-3 py-2 focus:border-forest focus:outline-none"
              >
                <option value="all">Any Level</option>
                <option value="No Prior Experience">No Prior Experience</option>
                <option value="Portfolio Starter">Portfolio Starter</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="font-label text-label-md text-on-surface-variant tabular-nums">
              Showing {filtered.length} sample{' '}
              {filtered.length === 1 ? 'opportunity' : 'opportunities'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="font-label text-label-md text-forest hover:underline"
            >
              Reset Filters
            </button>
          </div>

          {/* Opportunities Cards Grid */}
          {filtered.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-title-lg text-on-surface">
                No sample opportunities match these filters
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Clear one or more filter selections to see all demo listings.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-1 px-4 py-2 rounded bg-forest text-off-white font-label text-label-md"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filtered.map((opp) => {
                const isSaved = state.savedOpportunityIds.includes(opp.id);
                return (
                  <article
                    key={opp.id}
                    className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-full font-label text-label-sm ${getBadgeClasses(
                            opp.badgeStyle
                          )}`}
                        >
                          {opp.type}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label text-label-sm text-on-surface-variant">
                          {isSaved ? 'Saved Demo' : 'Sample Listing'}
                        </span>
                      </div>
                      <h2 className="font-headline text-title-lg text-on-surface">{opp.title}</h2>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {opp.orgLine}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {opp.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-forest">{opp.level}</span>
                      <button
                        type="button"
                        onClick={() => {
                          playSound('tap');
                          setSelectedOpp(opp);
                        }}
                        className="px-4 py-2 rounded bg-forest text-off-white font-label text-label-md hover:bg-forest-deep"
                      >
                        Preview Brief
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Brief Preview Modal */}
      {selectedOpp && (
        <div
          className="fixed inset-0 z-50 bg-forest-deep/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              playSound('tap');
              setSelectedOpp(null);
            }
          }}
        >
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-forest font-label text-label-sm">
                  Demo Opportunity Preview
                </span>
                <h2 id="brief-modal-title" className="font-headline text-headline-sm text-on-surface mt-2">
                  {selectedOpp.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  {selectedOpp.modalMeta}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound('tap');
                  setSelectedOpp(null);
                }}
                aria-label="Close modal"
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              {selectedOpp.modalBody}
            </p>
            <div className="p-3 rounded bg-surface-container-low border border-outline-variant/60 font-body text-body-sm text-on-surface-variant">
              Note: This is a prototype preview. Real employer applications are not active in this demo.
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  playSound('tap');
                  setSelectedOpp(null);
                }}
                className="px-4 py-2 rounded border border-outline-variant font-label text-label-md text-on-surface"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleSaveAndOpenDashboard(selectedOpp.id)}
                className="px-4 py-2 rounded bg-terracotta text-on-terracotta font-label text-label-md hover:opacity-90"
              >
                Save to Demo Portfolio
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
