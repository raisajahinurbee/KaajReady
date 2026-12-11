import React, { useState } from 'react';
import { MonogramBadge } from '../components/MonogramBadge';
import { useDemo } from '../context/DemoContext';
import { INITIAL_CANDIDATES } from '../data/demoData';
import { CandidateProfile, OpportunityItem } from '../types';

export const EmployerDashboardPage: React.FC = () => {
  const {
    state,
    toggleShortlistCandidate,
    isPostOpportunityOpen,
    openPostOpportunity,
    closePostOpportunity,
    addCustomOpportunity,
    playSound,
  } = useDemo();

  const [trackFilter, setTrackFilter] = useState('all');
  const [scoreFilter, setScoreFilter] = useState(0);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateProfile | null>(null);
  const [newRoleTitle, setNewRoleTitle] = useState('');
  const [newRoleType, setNewRoleType] =
    useState<OpportunityItem['type']>('Micro-Internship');
  const [postSaved, setPostSaved] = useState(false);

  const filteredCandidates = INITIAL_CANDIDATES.filter((cand) => {
    const matchTrack = trackFilter === 'all' || cand.track === trackFilter;
    const matchScore = cand.readinessScore >= scoreFilter;
    return matchTrack && matchScore;
  });

  const handlePostPreview = () => {
    addCustomOpportunity(newRoleTitle, newRoleType);
    setPostSaved(true);
  };

  const handleClosePostModal = () => {
    playSound('tap');
    setPostSaved(false);
    setNewRoleTitle('');
    closePostOpportunity();
  };

  const badgeVariants: Record<string, 'forest' | 'brown' | 'olive'> = {
    'cand-nusrat': 'olive',
    'cand-ariful': 'forest',
    'cand-tanvir': 'brown',
  };

  return (
    <main className="flex-1 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Employer Banner */}
        <section className="bg-forest text-off-white rounded-xl p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-olive text-off-white font-label text-label-sm">
                Employer Workspace · Demo Data
              </span>
              <span className="font-label text-label-sm text-terracotta">
                Evidence-First Hiring
              </span>
            </div>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-off-white">
              What Can a Candidate Actually Do?
            </h1>
            <p className="font-body text-body-md text-primary-container">
              Explore practical skills, assessments, and portfolios alongside academic qualifications.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={openPostOpportunity}
              className="px-5 py-3 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90 whitespace-nowrap"
            >
              Post Sample Internship / Project
            </button>
          </div>
        </section>

        {/* Skill-Based Candidate Filters */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-label text-label-md text-on-surface flex items-center gap-1.5">
              <span className="material-symbols-outlined text-forest text-title-md" aria-hidden="true">
                filter_list
              </span>
              Skill Filters:
            </span>
            <select
              aria-label="Filter candidates by career track"
              value={trackFilter}
              onChange={(e) => {
                playSound('tap');
                setTrackFilter(e.target.value);
              }}
              className="rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface px-3 py-2 focus:border-forest focus:outline-none"
            >
              <option value="all">All Career Tracks</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Communication & Support">Communication &amp; Support</option>
              <option value="Workplace Readiness">Workplace Readiness</option>
            </select>
            <select
              aria-label="Filter candidates by readiness score"
              value={scoreFilter}
              onChange={(e) => {
                playSound('tap');
                setScoreFilter(Number(e.target.value));
              }}
              className="rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface px-3 py-2 focus:border-forest focus:outline-none"
            >
              <option value={0}>Any Readiness Score</option>
              <option value={85}>85%+ Workplace-Ready</option>
              <option value={90}>90%+ Top Cohort</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-label text-label-md text-on-surface-variant">Shortlisted:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-forest font-mono text-mono-md tabular-nums">
              {state.shortlistedCandidateIds.length}
            </span>
          </div>
        </section>

        {/* Candidate Discovery Grid */}
        {filteredCandidates.length === 0 ? (
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center flex flex-col items-center gap-3">
            <p className="font-headline text-title-lg text-on-surface">
              No demo candidates match these filters
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Adjust the career track or readiness threshold to view candidate portfolios.
            </p>
            <button
              type="button"
              onClick={() => {
                playSound('tap');
                setTrackFilter('all');
                setScoreFilter(0);
              }}
              className="mt-1 px-4 py-2 rounded bg-forest text-off-white font-label text-label-md"
            >
              Reset Skill Filters
            </button>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredCandidates.map((cand) => {
              const isShortlisted = state.shortlistedCandidateIds.includes(cand.id);
              return (
                <article
                  key={cand.id}
                  className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <MonogramBadge
                          initials={cand.avatarInitials}
                          variant={badgeVariants[cand.id] || 'forest'}
                          size="md"
                          label={`${cand.name} monogram`}
                        />
                        <div>
                          <h2 className="font-headline text-title-lg text-on-surface">
                            {cand.name}
                          </h2>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {cand.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-secondary-container text-forest font-mono text-mono-md tabular-nums shrink-0">
                        {cand.readinessScore}%
                      </span>
                    </div>

                    <div className="p-3 rounded bg-surface-container-low flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Track: {cand.track}
                      </span>
                      <span className="font-body text-body-sm text-on-surface">
                        {cand.evidenceSummary}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playSound('tap');
                        setSelectedCandidate(cand);
                      }}
                      className="font-label text-label-md text-forest hover:underline"
                    >
                      Inspect Portfolio
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleShortlistCandidate(cand.id)}
                      className={`px-3.5 py-2 rounded font-label text-label-md transition-colors ${
                        isShortlisted
                          ? 'bg-secondary-container text-forest border border-forest/30'
                          : 'bg-forest text-off-white hover:bg-forest-deep'
                      }`}
                    >
                      {isShortlisted ? 'Shortlisted' : 'Shortlist'}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </div>

      {/* Candidate Portfolio Modal */}
      {selectedCandidate && (
        <div
          className="fixed inset-0 z-50 bg-forest-deep/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              playSound('tap');
              setSelectedCandidate(null);
            }
          }}
        >
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-forest font-label text-label-sm">
                  Demo Portfolio Preview
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface mt-2">
                  {selectedCandidate.modalTitle}
                </h2>
                <p className="font-body text-body-sm text-brown mt-0.5">
                  {selectedCandidate.modalMeta}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound('tap');
                  setSelectedCandidate(null);
                }}
                aria-label="Close"
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              {selectedCandidate.modalBody}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  playSound('tap');
                  setSelectedCandidate(null);
                }}
                className="px-4 py-2 rounded bg-forest text-off-white font-label text-label-md"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post Opportunity Demo Modal */}
      {isPostOpportunityOpen && (
        <div
          className="fixed inset-0 z-50 bg-forest-deep/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClosePostModal();
          }}
        >
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-container text-brown font-label text-label-sm">
                  Demo Posting Form
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface mt-2">
                  Post an Internship or Micro-Project
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClosePostModal}
                aria-label="Close"
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <input
              type="text"
              value={newRoleTitle}
              onChange={(e) => {
                setNewRoleTitle(e.target.value);
                setPostSaved(false);
              }}
              placeholder="Role or project title (e.g., Junior Social Media Intern)"
              className="rounded border border-outline-variant bg-surface font-body text-body-sm px-3 py-2.5 text-on-surface focus:border-forest focus:outline-none"
            />
            <select
              value={newRoleType}
              onChange={(e) => {
                setNewRoleType(e.target.value as OpportunityItem['type']);
                setPostSaved(false);
              }}
              className="rounded border border-outline-variant bg-surface font-body text-body-sm px-3 py-2.5 text-on-surface focus:border-forest focus:outline-none"
            >
              <option value="Micro-Internship">Micro-Internship (2–4 Weeks)</option>
              <option value="Remote Internship">Remote Internship</option>
              <option value="Entry-Level Job">Entry-Level Role</option>
            </select>
            {postSaved && (
              <p className="font-body text-body-sm text-forest" role="status">
                Demo preview saved locally. Added to Experience Bridge demo listings with no live vacancy published.
              </p>
            )}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleClosePostModal}
                className="px-4 py-2 rounded border border-outline-variant font-label text-label-md text-on-surface"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handlePostPreview}
                className="px-4 py-2 rounded bg-terracotta text-on-terracotta font-label text-label-md hover:opacity-90"
              >
                Preview Demo Post
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
