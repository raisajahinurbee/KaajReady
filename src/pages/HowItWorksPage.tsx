import React from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useDemo } from '../context/DemoContext';
import { METAPHOR_IMAGES } from '../data/demoData';
import { PageId } from '../types';

const STEPS: {
  step: string;
  title: string;
  description: string;
  target?: PageId;
}[] = [
  {
    step: 'Step 1',
    title: 'Register',
    description: 'Set up a graduate profile with your university background, city, and career goals.',
    target: 'student',
  },
  {
    step: 'Step 2',
    title: 'Select Career Track',
    description:
      'Choose Digital Marketing, Communication & Support, or Workplace Readiness.',
    target: 'student',
  },
  {
    step: 'Step 3',
    title: 'Learn',
    description:
      'Complete short Academy modules on workplace emails, etiquette, and teamwork.',
    target: 'academy',
  },
  {
    step: 'Step 4',
    title: 'Practise',
    description:
      'Rehearse HR interviews and office scenarios inside the Career Confidence Lab.',
    target: 'confidence-lab',
  },
  {
    step: 'Step 5',
    title: 'Complete Assessments',
    description:
      'Submit practical communication and role tasks scored against clear rubrics.',
    target: 'confidence-lab',
  },
  {
    step: 'Step 6',
    title: 'Gain Experience',
    description:
      'Take on micro-internships, remote projects, or volunteering sprints.',
    target: 'opportunities',
  },
  {
    step: 'Step 7',
    title: 'Build Portfolio',
    description:
      'Organize completed briefs and rubric scores into an evidence-based profile.',
    target: 'student',
  },
];

export const HowItWorksPage: React.FC = () => {
  const { navigate } = useDemo();

  return (
    <main className="flex-1">
      {/* Hero with Staircase Progression Visual */}
      <section className="bg-forest text-off-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="px-3 py-1 rounded-full bg-terracotta text-on-terracotta font-label text-label-sm self-start">
              The Candidate Journey
            </span>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-off-white text-balance">
              How Do You Go From Graduate to Workplace-Ready?
            </h1>
            <p className="font-body text-body-lg text-primary-container max-w-2xl">
              Eight practical steps that turn academic learning into demonstrated work.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ResilientImage
              src={METAPHOR_IMAGES.careerStaircase}
              alt="Warm travertine and oak steps ascending toward a sunlit landing, representing career progression"
              fallbackIcon="stairs"
              className="w-full h-60 object-cover rounded-xl border border-olive/35"
            />
          </div>
        </div>
      </section>

      {/* 8-Step Visual Journey */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {STEPS.map((item) => (
              <button
                key={item.step}
                type="button"
                onClick={() => item.target && navigate(item.target)}
                className="text-left bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-3 hover:border-terracotta transition-colors duration-state-change"
              >
                <span className="font-mono text-mono-md text-brown">{item.step}</span>
                <h2 className="font-headline text-title-lg text-on-surface">{item.title}</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.description}
                </p>
              </button>
            ))}

            <article className="bg-forest text-off-white rounded-lg p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-md text-terracotta">Step 8</span>
                <h2 className="font-headline text-title-lg text-off-white">
                  Connect With Employers
                </h2>
                <p className="font-body text-body-sm text-primary-container">
                  Get discovered by hiring teams looking for verified workplace readiness.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('student')}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-terracotta hover:underline self-start"
              >
                <span>Try Student Demo</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
};
