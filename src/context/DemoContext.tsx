import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_OPPORTUNITIES } from '../data/demoData';
import { OpportunityItem, PageId } from '../types';
import { SoundEffectType, soundEngine } from '../utils/soundEngine';

interface DemoState {
  completedModuleIds: number[];
  mockInterviewsDone: number;
  lastInterviewRubric: string;
  savedOpportunityIds: string[];
  shortlistedCandidateIds: string[];
  customOpportunities: OpportunityItem[];
}

const DEFAULT_DEMO_STATE: DemoState = {
  completedModuleIds: [0, 1, 2, 3, 4, 5],
  mockInterviewsDone: 3,
  lastInterviewRubric: '4.5 / 5',
  savedOpportunityIds: ['opp-1', 'opp-3', 'opp-4', 'opp-5', 'opp-6'],
  shortlistedCandidateIds: ['cand-nusrat'],
  customOpportunities: [],
};

const STORAGE_KEY = 'kaajready_bd_demo_state_v1';
const SOUND_STORAGE_KEY = 'kaajready_sound_enabled_v1';

const PAGE_TO_HASH: Record<PageId, string> = {
  home: '#/',
  student: '#/student-dashboard',
  employer: '#/employer-dashboard',
  university: '#/university-dashboard',
  opportunities: '#/opportunities',
  academy: '#/academy',
  'confidence-lab': '#/confidence-lab',
  'how-it-works': '#/how-it-works',
  about: '#/about',
};

function parseHashToPage(hash: string): PageId {
  const clean = hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/':
    case '/home':
      return 'home';
    case '/student-dashboard':
      return 'student';
    case '/employer-dashboard':
      return 'employer';
    case '/university-dashboard':
      return 'university';
    case '/opportunities':
      return 'opportunities';
    case '/academy':
      return 'academy';
    case '/confidence-lab':
      return 'confidence-lab';
    case '/how-it-works':
      return 'how-it-works';
    case '/about':
      return 'about';
    default:
      return 'home';
  }
}

interface DemoContextValue {
  currentPage: PageId;
  navigate: (page: PageId) => void;
  isGetStartedOpen: boolean;
  openGetStarted: () => void;
  closeGetStarted: () => void;
  isPostOpportunityOpen: boolean;
  openPostOpportunity: () => void;
  closePostOpportunity: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (effect: SoundEffectType) => void;
  state: DemoState;
  completeAcademyModule: (moduleId: number) => boolean;
  recordMockInterview: (rubricScore: string) => void;
  toggleSavedOpportunity: (id: string) => void;
  saveOpportunity: (id: string) => void;
  toggleShortlistCandidate: (id: string) => boolean;
  addCustomOpportunity: (title: string, roleType: OpportunityItem['type']) => void;
  allOpportunities: OpportunityItem[];
  readinessScore: number;
  profileCompletion: number;
  resetDemoState: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseHashToPage(typeof window !== 'undefined' ? window.location.hash : '#/')
  );
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [isPostOpportunityOpen, setIsPostOpportunityOpen] = useState(false);

  // Sound defaults to OFF until visitor explicitly enables it
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const [state, setState] = useState<DemoState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_DEMO_STATE;
      const parsed = JSON.parse(raw) as Partial<DemoState>;
      return {
        ...DEFAULT_DEMO_STATE,
        ...parsed,
      };
    } catch {
      return DEFAULT_DEMO_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashToPage(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: 'KaajReady BD — Is Your Degree Enough?',
      student: 'Student Dashboard — KaajReady BD',
      employer: 'Employer Dashboard — What Can a Candidate Actually Do? | KaajReady BD',
      university: 'University Dashboard — KaajReady BD',
      opportunities: 'Experience Bridge — Opportunities | KaajReady BD',
      academy: 'Workplace Readiness Academy — KaajReady BD',
      'confidence-lab': 'Career Confidence Lab — KaajReady BD',
      'how-it-works': 'How It Works — KaajReady BD',
      about: 'About & Contact — KaajReady BD',
    };
    document.title = titles[currentPage];
  }, [currentPage]);

  const playSound = (effect: SoundEffectType) => {
    soundEngine.play(effect, soundEnabled);
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.play('confirm', true);
      }
      return next;
    });
  };

  const navigate = (page: PageId) => {
    playSound('tap');
    const targetHash = PAGE_TO_HASH[page];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPage(page);
    setIsGetStartedOpen(false);
  };

  const completeAcademyModule = (moduleId: number): boolean => {
    let newlyCompleted = false;
    setState((prev) => {
      if (prev.completedModuleIds.includes(moduleId)) return prev;
      newlyCompleted = true;
      const nextIds = [...prev.completedModuleIds, moduleId].sort((a, b) => a - b);
      if (nextIds.length === 8) {
        soundEngine.play('milestone', soundEnabled);
      } else {
        soundEngine.play('achieve', soundEnabled);
      }
      return {
        ...prev,
        completedModuleIds: nextIds,
      };
    });
    if (!newlyCompleted) {
      playSound('confirm');
    }
    return newlyCompleted;
  };

  const recordMockInterview = (rubricScore: string) => {
    setState((prev) => {
      const nextCount = prev.mockInterviewsDone + 1;
      if (nextCount % 5 === 0) {
        soundEngine.play('milestone', soundEnabled);
      } else {
        soundEngine.play('achieve', soundEnabled);
      }
      return {
        ...prev,
        mockInterviewsDone: nextCount,
        lastInterviewRubric: rubricScore,
      };
    });
  };

  const toggleSavedOpportunity = (id: string) => {
    playSound('confirm');
    setState((prev) => {
      const exists = prev.savedOpportunityIds.includes(id);
      return {
        ...prev,
        savedOpportunityIds: exists
          ? prev.savedOpportunityIds.filter((x) => x !== id)
          : [...prev.savedOpportunityIds, id],
      };
    });
  };

  const saveOpportunity = (id: string) => {
    playSound('successTone');
    setState((prev) => {
      if (prev.savedOpportunityIds.includes(id)) return prev;
      return {
        ...prev,
        savedOpportunityIds: [...prev.savedOpportunityIds, id],
      };
    });
  };

  const toggleShortlistCandidate = (id: string): boolean => {
    let added = false;
    setState((prev) => {
      const exists = prev.shortlistedCandidateIds.includes(id);
      added = !exists;
      soundEngine.play(added ? 'confirm' : 'tap', soundEnabled);
      return {
        ...prev,
        shortlistedCandidateIds: exists
          ? prev.shortlistedCandidateIds.filter((x) => x !== id)
          : [...prev.shortlistedCandidateIds, id],
      };
    });
    return added;
  };

  const addCustomOpportunity = (title: string, roleType: OpportunityItem['type']) => {
    playSound('confirm');
    const trimmed = title.trim() || 'Junior Social Media Intern';
    const newOpp: OpportunityItem = {
      id: `custom-${Date.now()}`,
      title: trimmed,
      track: 'Digital Marketing',
      type: roleType,
      mode: 'Remote',
      location: 'Nationwide',
      level: 'No Prior Experience',
      orgLine: `Employer Demo Post · Remote · Nationwide · Demo Listing`,
      description: `Sample employer-posted ${roleType.toLowerCase()} preview saved locally for graduate portfolio discovery.`,
      modalMeta: `Demo ${roleType} · Posted in Employer Workspace`,
      modalBody: `This demo listing ("${trimmed}") was previewed from the Employer Dashboard and is stored locally in your browser.`,
      badgeStyle: 'lime',
    };
    setState((prev) => ({
      ...prev,
      customOpportunities: [newOpp, ...prev.customOpportunities],
    }));
  };

  const resetDemoState = () => {
    playSound('tap');
    setState(DEFAULT_DEMO_STATE);
  };

  const extraModules = Math.max(0, state.completedModuleIds.length - 6);
  const extraInterviews = Math.max(0, state.mockInterviewsDone - 3);
  const readinessScore = Math.min(98, 84 + extraModules * 3 + Math.min(4, extraInterviews));
  const profileCompletion = Math.min(100, 82 + extraModules * 4 + Math.min(6, extraInterviews * 2));

  const allOpportunities = [...state.customOpportunities, ...INITIAL_OPPORTUNITIES];

  return (
    <DemoContext.Provider
      value={{
        currentPage,
        navigate,
        isGetStartedOpen,
        openGetStarted: () => {
          playSound('tap');
          setIsGetStartedOpen(true);
        },
        closeGetStarted: () => {
          playSound('tap');
          setIsGetStartedOpen(false);
        },
        isPostOpportunityOpen,
        openPostOpportunity: () => {
          playSound('tap');
          setIsPostOpportunityOpen(true);
        },
        closePostOpportunity: () => {
          playSound('tap');
          setIsPostOpportunityOpen(false);
        },
        soundEnabled,
        toggleSound,
        playSound,
        state,
        completeAcademyModule,
        recordMockInterview,
        toggleSavedOpportunity,
        saveOpportunity,
        toggleShortlistCandidate,
        addCustomOpportunity,
        allOpportunities,
        readinessScore,
        profileCompletion,
        resetDemoState,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}
