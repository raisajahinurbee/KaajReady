import React from 'react';
import { useDemo } from '../context/DemoContext';

export const GetStartedModal: React.FC = () => {
  const { isGetStartedOpen, closeGetStarted, navigate } = useDemo();

  if (!isGetStartedOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-forest-deep/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeGetStarted();
      }}
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="font-headline text-headline-sm text-on-surface">
              Choose Your Workspace
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Explore KaajReady BD from your perspective. No login required.
            </p>
          </div>
          <button
            type="button"
            onClick={closeGetStarted}
            aria-label="Close dialog"
            className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => navigate('student')}
            className="p-4 rounded-lg border border-outline-variant hover:border-terracotta flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div>
              <p className="font-headline text-title-md text-on-surface">
                Student &amp; Graduate Journey
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Readiness score, Academy modules, Confidence Lab &amp; portfolio
              </p>
            </div>
            <span className="material-symbols-outlined text-terracotta shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('employer')}
            className="p-4 rounded-lg border border-outline-variant hover:border-terracotta flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div>
              <p className="font-headline text-title-md text-on-surface">
                Employer &amp; HR Talent View
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Filter candidates by verified skills and portfolio evidence
              </p>
            </div>
            <span className="material-symbols-outlined text-terracotta shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('university')}
            className="p-4 rounded-lg border border-outline-variant hover:border-terracotta flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div>
              <p className="font-headline text-title-md text-on-surface">
                University Career Office
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Cohort readiness analytics and skill-gap insights
              </p>
            </div>
            <span className="material-symbols-outlined text-terracotta shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
