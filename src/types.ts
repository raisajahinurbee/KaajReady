export type PageId =
  | 'home'
  | 'student'
  | 'employer'
  | 'university'
  | 'opportunities'
  | 'academy'
  | 'confidence-lab'
  | 'how-it-works'
  | 'about';

export interface ScenarioOption {
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface AcademyModule {
  id: number;
  title: string;
  summary: string;
  icon: string;
  duration: string;
  initialStatus: 'Completed' | 'In Progress' | 'Up Next';
  scenarioTitle: string;
  scenarioDesc: string;
  options: ScenarioOption[];
}

export interface OpportunityItem {
  id: string;
  title: string;
  track: 'Digital Marketing' | 'Communication & Support' | 'Workplace Readiness';
  type:
    | 'Micro-Internship'
    | 'Remote Internship'
    | 'Internship'
    | 'Industry Project'
    | 'Entry-Level Job'
    | 'Volunteering';
  mode: 'Remote' | 'On-Site' | 'Hybrid';
  location: 'Dhaka' | 'Chattogram' | 'Nationwide';
  level: 'No Prior Experience' | 'Portfolio Starter';
  orgLine: string;
  description: string;
  modalMeta: string;
  modalBody: string;
  badgeStyle: 'lime' | 'secondary' | 'primary' | 'tertiary';
}

export interface CandidateProfile {
  id: string;
  name: string;
  subtitle: string;
  track: 'Digital Marketing' | 'Communication & Support' | 'Workplace Readiness';
  readinessScore: number;
  evidenceSummary: string;
  avatarUrl: string;
  avatarInitials: string;
  modalTitle: string;
  modalMeta: string;
  modalBody: string;
  initialShortlisted: boolean;
}

export interface InterviewQuestion {
  id: number;
  category: string;
  prompt: string;
  defaultStrength: string;
  defaultSuggestion: string;
}
