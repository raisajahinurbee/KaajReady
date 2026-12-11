import React, { useState } from 'react';
import { useDemo } from '../context/DemoContext';
import { INTERVIEW_QUESTIONS } from '../data/demoData';

interface FeedbackResult {
  clarityScore: string;
  strength: string;
  suggestion: string;
}

export const ConfidenceLabPage: React.FC = () => {
  const { navigate, recordMockInterview, playSound } = useDemo();
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answerText, setAnswerText] = useState('');
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [activePillar, setActivePillar] = useState<
    'scenarios' | 'assignments' | 'communication' | null
  >(null);

  const currentQuestion = INTERVIEW_QUESTIONS[questionIdx];

  const handleNextQuestion = () => {
    playSound('tap');
    const nextIdx = (questionIdx + 1) % INTERVIEW_QUESTIONS.length;
    setQuestionIdx(nextIdx);
    setAnswerText('');
    setFeedback(null);
  };

  const handleEvaluate = () => {
    const trimmed = answerText.trim();
    const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
    const hasMetric = /\d+|%|day|week|hour|result|improved|reduced|delivered/i.test(trimmed);

    let score = '4.4 / 5';
    let strength = currentQuestion.defaultStrength;
    let suggestion = currentQuestion.defaultSuggestion;

    if (wordCount >= 25 && hasMetric) {
      score = '4.8 / 5';
      strength =
        'Strong STAR structure with specific action verbs and a measurable outcome that recruiters can verify.';
      suggestion =
        'Keep this concise pacing (under 90 seconds spoken) when delivering to a live HR panel.';
    } else if (wordCount > 0 && wordCount < 15) {
      score = '3.9 / 5';
      strength = 'Direct opening statement that addresses the core prompt without filler.';
      suggestion =
        'Expand your Action and Result steps—add 1 concrete metric or timeline to strengthen evidence.';
    }

    setFeedback({
      clarityScore: score,
      strength,
      suggestion,
    });
    recordMockInterview(score);
  };

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-forest text-off-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <span className="px-3 py-1 rounded-full bg-terracotta text-on-terracotta font-label text-label-sm self-start">
            Stage 2: Practise · Demo Lab
          </span>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-off-white">
            How Do You Speak With Confidence in Interviews?
          </h1>
          <p className="font-body text-body-lg text-primary-container max-w-2xl">
            Practise HR interviews, workplace scenarios, and practical tasks with clear rubric feedback.
          </p>
        </div>
      </section>

      {/* Interactive Mock Interview Simulator + Lab Modes */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Interactive Mock Interview Simulation */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 lg:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-forest" aria-hidden="true">
                  mic
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Mock Interview Simulation (Demo)
                </h2>
              </div>
              <span className="font-mono text-mono-md text-brown tabular-nums">
                Question {questionIdx + 1} of {INTERVIEW_QUESTIONS.length}
              </span>
            </div>

            <div className="p-5 rounded-lg bg-forest text-off-white flex flex-col gap-2">
              <span className="font-label text-label-sm text-terracotta uppercase tracking-wider">
                {currentQuestion.category}
              </span>
              <p className="font-headline text-title-lg text-off-white">
                {currentQuestion.prompt}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="interview-answer"
                className="font-label text-label-md text-on-surface"
              >
                Draft your structured response (STAR method):
              </label>
              <textarea
                id="interview-answer"
                rows={4}
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface font-body text-body-md text-on-surface p-3 focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                placeholder="Situation, Task, Action you took, and measurable Result..."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleEvaluate}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-terracotta text-on-terracotta font-label text-label-lg hover:opacity-90"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  analytics
                </span>
                <span>Get Structured Feedback (Demo)</span>
              </button>
              <button
                type="button"
                onClick={handleNextQuestion}
                className="px-4 py-2.5 rounded border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container-low"
              >
                Next Question
              </button>
            </div>

            {feedback && (
              <div
                role="status"
                className="p-5 rounded-lg bg-secondary-container/70 border border-forest flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-headline text-title-md text-on-surface">
                    Structured Rubric Feedback (Demo)
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-forest text-off-white font-label text-label-sm tabular-nums">
                    Clarity: {feedback.clarityScore}
                  </span>
                </div>
                <ul className="list-disc pl-5 font-body text-body-sm text-on-surface flex flex-col gap-1.5">
                  <li>
                    <strong>Strength:</strong> {feedback.strength}
                  </li>
                  <li>
                    <strong>Suggestion:</strong> {feedback.suggestion}
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Right: Lab Pillars */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <button
              type="button"
              onClick={() => {
                playSound('tap');
                setActivePillar(activePillar === 'scenarios' ? null : 'scenarios');
              }}
              className={`text-left bg-surface-container-lowest border rounded-lg p-5 flex flex-col gap-2 transition-colors ${
                activePillar === 'scenarios'
                  ? 'border-terracotta'
                  : 'border-outline-variant hover:border-forest'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <h3 className="font-headline text-title-md text-on-surface">
                  Workplace Scenario Simulations
                </h3>
                <span className="material-symbols-outlined text-forest" aria-hidden="true">
                  psychology
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Practise handling unclear briefs, polite disagreement with a supervisor, and shifting priorities.
              </p>
              {activePillar === 'scenarios' && (
                <div className="mt-2 pt-3 border-t border-outline-variant/60 text-body-sm text-forest">
                  Active sample: Client changed scope 24 hours before launch — practise drafting a calm boundary + timeline email.
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSound('tap');
                setActivePillar(activePillar === 'assignments' ? null : 'assignments');
              }}
              className={`text-left bg-surface-container-lowest border rounded-lg p-5 flex flex-col gap-2 transition-colors ${
                activePillar === 'assignments'
                  ? 'border-terracotta'
                  : 'border-outline-variant hover:border-forest'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <h3 className="font-headline text-title-md text-on-surface">
                  Practical Assignments
                </h3>
                <span className="material-symbols-outlined text-forest" aria-hidden="true">
                  assignment
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Complete timed 45-minute tasks such as drafting a campaign summary or resolving a customer thread.
              </p>
              {activePillar === 'assignments' && (
                <div className="mt-2 pt-3 border-t border-outline-variant/60 text-body-sm text-forest">
                  Timed brief preview: Summarize 3 weekly channel metrics into a 1-page executive update with next steps.
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSound('tap');
                setActivePillar(activePillar === 'communication' ? null : 'communication');
              }}
              className={`text-left bg-surface-container-lowest border rounded-lg p-5 flex flex-col gap-2 transition-colors ${
                activePillar === 'communication'
                  ? 'border-terracotta'
                  : 'border-outline-variant hover:border-forest'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <h3 className="font-headline text-title-md text-on-surface">
                  Communication Assessments
                </h3>
                <span className="material-symbols-outlined text-forest" aria-hidden="true">
                  spellcheck
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Measure tone, conciseness, and structural clarity in English and bilingual workplace contexts.
              </p>
              {activePillar === 'communication' && (
                <div className="mt-2 pt-3 border-t border-outline-variant/60 text-body-sm text-forest">
                  Rubric checks: Subject clarity, active ownership phrasing, polite escalation, and explicit call to action.
                </div>
              )}
            </button>

            <div className="bg-forest text-off-white rounded-lg p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm text-terracotta">
                Ready to show your proof?
              </span>
              <p className="font-body text-body-sm text-primary-container">
                Completed Confidence Lab assessments feed directly into your Student Evidence Portfolio.
              </p>
              <button
                type="button"
                onClick={() => navigate('student')}
                className="font-label text-label-md text-terracotta hover:underline inline-flex items-center gap-1 self-start"
              >
                <span>View Student Dashboard</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
