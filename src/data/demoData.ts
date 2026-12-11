import {
  AcademyModule,
  CandidateProfile,
  InterviewQuestion,
  OpportunityItem,
} from '../types';

export const METAPHOR_IMAGES = {
  campusBridge: '/src/assets/images/metaphor_campus_bridge_1796990513728.jpg',
  organisedWorkspace: '/src/assets/images/metaphor_organised_workspace_1796990515080.jpg',
  careerStaircase: '/src/assets/images/metaphor_career_staircase_1796990513337.jpg',
};

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 0,
    title: '1. Professional Email Writing',
    summary: 'Subject lines, tone, CC/BCC etiquette, and concise requests.',
    icon: 'mail',
    duration: '10 min',
    initialStatus: 'Completed',
    scenarioTitle: 'Practical Exercise: Delaying a Task Professionally',
    scenarioDesc:
      'You realize at 2:00 PM that your campaign report will not be ready by the 5:00 PM deadline because data from another team arrived late. What is the best email response to your manager?',
    options: [
      {
        label: 'A. Wait until 4:55 PM and send a quick message saying you are still working on it.',
        isCorrect: false,
        feedback:
          'Waiting until 5:00 PM creates last-minute stress for your manager and leaves no time to adjust.',
      },
      {
        label:
          'B. Email at 2:15 PM explaining the late data input, share what is already drafted, and propose delivering the final report by 11:00 AM tomorrow.',
        isCorrect: true,
        feedback:
          'Correct! Flagging the blocker early, explaining the reason briefly, and proposing a realistic new time shows ownership.',
      },
      {
        label: "C. Forward the other team's email to your manager and say it is not your fault.",
        isCorrect: false,
        feedback:
          'Blaming another team without proposing a clear next step sounds defensive rather than solution-focused.',
      },
    ],
  },
  {
    id: 1,
    title: '2. Office Etiquette & Manners',
    summary: 'Punctuality, dress norms, respectful hierarchy, and feedback.',
    icon: 'badge',
    duration: '12 min',
    initialStatus: 'Completed',
    scenarioTitle: 'Practical Exercise: First-Week Office Etiquette',
    scenarioDesc:
      'You are joining a hybrid team meeting in Dhaka and notice two senior colleagues speaking. You have a clarifying question—how should you contribute?',
    options: [
      {
        label: 'A. Unmute immediately and interrupt while they are mid-sentence so you do not forget.',
        isCorrect: false,
        feedback:
          'Interrupting mid-thought disrupts the conversation and feels disrespectful in most Bangladeshi workplaces.',
      },
      {
        label:
          'B. Note your question, use the raised-hand button or wait for a natural pause, and frame it concisely.',
        isCorrect: true,
        feedback:
          'Correct! Waiting for a pause or raising your hand shows active listening and respect for senior colleagues.',
      },
      {
        label: 'C. Stay completely silent during the call and ask a peer afterwards instead of clarifying.',
        isCorrect: false,
        feedback:
          'Staying silent when clarity is needed can lead to rework later. Polite, well-timed questions are valued.',
      },
    ],
  },
  {
    id: 2,
    title: '3. Business Communication',
    summary: 'Writing status updates, flagging blockers early, and clarity.',
    icon: 'forum',
    duration: '15 min',
    initialStatus: 'Completed',
    scenarioTitle: 'Practical Exercise: Concise Weekly Update',
    scenarioDesc:
      'Your supervisor asks for a Friday progress update on Slack. Which format makes your work easiest to review?',
    options: [
      {
        label: 'A. A three-paragraph narrative describing every small step you tried this week.',
        isCorrect: false,
        feedback:
          'Long paragraphs bury key outcomes. Managers scan quickly for progress, blockers, and next actions.',
      },
      {
        label:
          'B. Three bullet sections: Completed this week, In progress / blockers, and Priorities for Sunday.',
        isCorrect: true,
        feedback:
          'Correct! A structured Done / Blockers / Next format respects your manager’s time and highlights clarity.',
      },
      {
        label: 'C. A one-line message saying "All good, making steady progress on tasks."',
        isCorrect: false,
        feedback:
          'Vague updates force managers to follow up with extra questions about what is actually finished.',
      },
    ],
  },
  {
    id: 3,
    title: '4. Meeting Etiquette',
    summary: 'Agendas, note-taking, camera/mic habits, and follow-ups.',
    icon: 'groups',
    duration: '10 min',
    initialStatus: 'Completed',
    scenarioTitle: 'Practical Exercise: Meeting Follow-Up Notes',
    scenarioDesc:
      'After a 30-minute client kickoff, what should your follow-up email include within two hours?',
    options: [
      {
        label: 'A. A raw transcript of everything everyone said during the call.',
        isCorrect: false,
        feedback:
          'Raw transcripts are hard to digest. Clients want decisions, owners, and due dates clearly summarized.',
      },
      {
        label:
          'B. Key decisions agreed, action items with owner names and deadlines, and the date of the next check-in.',
        isCorrect: true,
        feedback:
          'Correct! Clear action owners and dates prevent misunderstandings and show strong coordination.',
      },
      {
        label: 'C. Only a thank-you note; wait for the client to send their own action list.',
        isCorrect: false,
        feedback:
          'Taking initiative to summarize next steps builds trust and saves everyone time.',
      },
    ],
  },
  {
    id: 4,
    title: '5. Teamwork & Collaboration',
    summary: 'Shared ownership, handoffs, and resolving disagreements calmly.',
    icon: 'handshake',
    duration: '12 min',
    initialStatus: 'Completed',
    scenarioTitle: 'Practical Exercise: Constructive Team Handoff',
    scenarioDesc:
      'You are handing off a slide deck to a teammate before a deadline. What makes the handoff reliable?',
    options: [
      {
        label: 'A. Share the link with "Please finish slides 6-10" and log off.',
        isCorrect: false,
        feedback:
          'Leaving out context forces your teammate to guess formatting, data sources, and review status.',
      },
      {
        label:
          'B. Share the deck link, list what is finalized vs pending, attach source links, and note the exact review time.',
        isCorrect: true,
        feedback:
          'Correct! Explicit context and source links let teammates pick up smoothly without duplicate effort.',
      },
      {
        label: 'C. Email a downloaded PPTX file with no comments so they can edit locally.',
        isCorrect: false,
        feedback:
          'Offline file attachments often create conflicting versions when multiple people are editing.',
      },
    ],
  },
  {
    id: 5,
    title: '6. Presentation Skills',
    summary: 'Structuring 5-minute decks and speaking with calm pacing.',
    icon: 'co_present',
    duration: '15 min',
    initialStatus: 'Completed',
    scenarioTitle: 'Practical Exercise: Structuring a 5-Minute Brief',
    scenarioDesc:
      'When presenting campaign results to a busy manager, what should appear on slide one?',
    options: [
      {
        label: 'A. A long history of how your team brainstormed the campaign.',
        isCorrect: false,
        feedback:
          'Decision-makers need the headline outcome first, then supporting context if needed.',
      },
      {
        label:
          'B. The core headline outcome, key KPI result vs target, and the main recommendation.',
        isCorrect: true,
        feedback:
          'Correct! Leading with the takeaway anchors the room and frames the rest of your 5-minute brief.',
      },
      {
        label: 'C. A dense spreadsheet screenshot with 12 columns of raw numbers.',
        isCorrect: false,
        feedback:
          'Unfiltered data tables distract listeners from your core point during a short presentation.',
      },
    ],
  },
  {
    id: 6,
    title: '7. Digital Workplace Tools',
    summary: 'Google Workspace, Slack/Teams etiquette, and task boards.',
    icon: 'laptop_mac',
    duration: '15 min',
    initialStatus: 'In Progress',
    scenarioTitle: 'Practical Exercise: Shared Drive & File Naming',
    scenarioDesc:
      'Which file naming convention prevents confusion in a shared team folder?',
    options: [
      {
        label: 'A. Report_Final_FINAL_v2_new.pdf',
        isCorrect: false,
        feedback:
          '"Final_FINAL" naming breaks version sorting and creates confusion over which file is current.',
      },
      {
        label: 'B. 2026-04_Dhaka-FMCG_Campaign-Report_v1.2.pdf',
        isCorrect: true,
        feedback:
          'Correct! Consistent date, project name, document type, and version makes shared drives searchable.',
      },
      {
        label: 'C. MyWork_Ariful.pdf',
        isCorrect: false,
        feedback:
          'Generic filenames give teammates zero clue about the project, date, or contents.',
      },
    ],
  },
  {
    id: 7,
    title: '8. Time Management & Responsibility',
    summary: 'Prioritizing tasks, estimating effort, and owning deadlines.',
    icon: 'schedule',
    duration: '12 min',
    initialStatus: 'Up Next',
    scenarioTitle: 'Practical Exercise: Managing Competing Deadlines',
    scenarioDesc:
      'Two managers assign urgent tasks due tomorrow morning. What is your first step?',
    options: [
      {
        label: 'A. Promise both yes, work late silently, and hope you finish in time.',
        isCorrect: false,
        feedback:
          'Overpromising without flagging capacity risks missing both deadlines or burning out.',
      },
      {
        label:
          'B. Estimate effort for both, share the overlap transparently with both managers, and confirm which deliverable comes first.',
        isCorrect: true,
        feedback:
          'Correct! Early prioritization alignment shows maturity and protects quality on high-priority work.',
      },
      {
        label: 'C. Pick whichever task seems easier and reply to the second manager tomorrow.',
        isCorrect: false,
        feedback:
          'Delaying communication leaves the second manager unaware until the deadline has passed.',
      },
    ],
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 0,
    category: 'HR Panel Prompt · Ownership & Deadlines',
    prompt:
      '"Tell me about a time you handled a tight deadline or unexpected setback during a university project."',
    defaultStrength:
      'Clear ownership of your individual contribution rather than speaking only in "we".',
    defaultSuggestion:
      'Add one concrete outcome (e.g., delivered 1 day ahead of review, or improved team handoff).',
  },
  {
    id: 1,
    category: 'HR Panel Prompt · Accountability',
    prompt:
      '"How would you explain a mistake in a report to your manager without making excuses?"',
    defaultStrength:
      'Calmly acknowledging the error upfront and focusing on the fix shows workplace maturity.',
    defaultSuggestion:
      'Include the exact verification check you put in place so the same mistake does not recur.',
  },
  {
    id: 2,
    category: 'HR Panel Prompt · Fresh Graduate Value',
    prompt:
      '"You have no prior full-time experience. Why should we trust you to contribute in your first month?"',
    defaultStrength:
      'Pointing to completed micro-project briefs and structured communication scores gives tangible evidence.',
    defaultSuggestion:
      'Tie one specific skill from your portfolio directly to what the role handles in week one.',
  },
];

export const INITIAL_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-1',
    title: 'Social Campaign Audit & Content Brief',
    track: 'Digital Marketing',
    type: 'Micro-Internship',
    mode: 'Remote',
    location: 'Nationwide',
    level: 'No Prior Experience',
    orgLine: 'Illustrative Dhaka Creative Studio · Remote · Nationwide · 2 Weeks',
    description:
      'Review 3 local brand social feeds and write a structured 2-page improvement brief for your portfolio.',
    modalMeta: 'Sample Micro-Internship · Remote · 2 Weeks',
    modalBody:
      'Deliver a 2-page social audit comparing engagement, Bangla/English copy clarity, and posting cadence. Clearly labelled demo brief.',
    badgeStyle: 'lime',
  },
  {
    id: 'opp-2',
    title: 'Customer Experience & Onboarding Intern',
    track: 'Communication & Support',
    type: 'Remote Internship',
    mode: 'Remote',
    location: 'Nationwide',
    level: 'Portfolio Starter',
    orgLine: 'Sample SaaS Team · Remote · Nationwide · 8 Weeks',
    description:
      'Handle simulated user onboarding tickets, draft help-centre guides, and track weekly resolution metrics.',
    modalMeta: 'Sample Remote Internship · 8 Weeks',
    modalBody:
      'Practise bilingual ticket triage, polite escalation emails, and weekly customer health summaries. Clearly labelled demo listing.',
    badgeStyle: 'secondary',
  },
  {
    id: 'opp-3',
    title: 'Junior Growth & Reporting Intern',
    track: 'Digital Marketing',
    type: 'Internship',
    mode: 'Hybrid',
    location: 'Dhaka',
    level: 'Portfolio Starter',
    orgLine: 'Sample E-Commerce Brand · Hybrid · Dhaka · 12 Weeks',
    description:
      'Support weekly campaign reporting spreadsheets, landing page copy checks, and competitor tracking.',
    modalMeta: 'Sample Dhaka Hybrid Internship · 12 Weeks',
    modalBody:
      'Work alongside a growth lead on weekly KPI sheets and campaign QA checklists. Clearly labelled demo listing.',
    badgeStyle: 'primary',
  },
  {
    id: 'opp-4',
    title: 'Operations SOP Documentation Sprint',
    track: 'Workplace Readiness',
    type: 'Industry Project',
    mode: 'Remote',
    location: 'Nationwide',
    level: 'No Prior Experience',
    orgLine: 'Sample Logistics Startup · Remote · Nationwide · 3 Weeks',
    description:
      'Turn messy team notes into a clean, step-by-step onboarding handbook for new hires.',
    modalMeta: 'Sample Short-Term Industry Project · 3 Weeks',
    modalBody:
      'Collaborate in a 3-graduate sprint to structure a clear internal SOP document. Clearly labelled demo listing.',
    badgeStyle: 'lime',
  },
  {
    id: 'opp-5',
    title: 'Junior Client Coordinator',
    track: 'Communication & Support',
    type: 'Entry-Level Job',
    mode: 'On-Site',
    location: 'Chattogram',
    level: 'Portfolio Starter',
    orgLine: 'Sample B2B Services Firm · On-Site · Chattogram · Full-Time',
    description:
      'Coordinate client scheduling, meeting minutes, and post-call follow-up emails for regional accounts.',
    modalMeta: 'Sample Entry-Level Role · Chattogram On-Site',
    modalBody:
      'Requires verified Workplace Readiness communication badge and 1 sample meeting summary. Clearly labelled demo listing.',
    badgeStyle: 'secondary',
  },
  {
    id: 'opp-6',
    title: 'Campus Career Summit Coordinator',
    track: 'Workplace Readiness',
    type: 'Volunteering',
    mode: 'Hybrid',
    location: 'Dhaka',
    level: 'No Prior Experience',
    orgLine: 'Illustrative Youth Initiative · Hybrid · Dhaka · 4 Weeks',
    description:
      'Lead speaker outreach emails, volunteer rosters, and event run-of-show documentation for your portfolio.',
    modalMeta: 'Sample Volunteering & Portfolio Project · 4 Weeks',
    modalBody:
      'Build real coordination evidence: outreach templates, schedule sheets, and post-event summary. Clearly labelled demo listing.',
    badgeStyle: 'tertiary',
  },
];

export const INITIAL_CANDIDATES: CandidateProfile[] = [
  {
    id: 'cand-nusrat',
    name: 'Nusrat Jahan',
    subtitle: 'English Lit. Graduate · Dhaka (Demo)',
    track: 'Communication & Support',
    readinessScore: 91,
    evidenceSummary: 'Evidence: 2 client escalation briefs · 4.7/5 Interview Rubric',
    avatarUrl: '',
    avatarInitials: 'NJ',
    modalTitle: 'Nusrat Jahan (Demo)',
    modalMeta: '91% Readiness · Communication & Support',
    modalBody:
      'Completed 8/8 Workplace Readiness Academy modules, 2 simulated client escalation briefs, and scored 4.7/5 on structured mock interviews.',
    initialShortlisted: true,
  },
  {
    id: 'cand-ariful',
    name: 'Ariful Islam',
    subtitle: 'Final-Year BBA · Dhaka (Demo)',
    track: 'Digital Marketing',
    readinessScore: 84,
    evidenceSummary: 'Evidence: FMCG launch brief (86%) · Email Etiquette (92%)',
    avatarUrl: '',
    avatarInitials: 'AI',
    modalTitle: 'Ariful Islam (Demo)',
    modalMeta: '84% Readiness · Digital Marketing',
    modalBody:
      'Delivered a 2-page Dhaka FMCG launch brief with KPI splits and scored 92% on professional stakeholder email writing.',
    initialShortlisted: false,
  },
  {
    id: 'cand-tanvir',
    name: 'Tanvir Hasan',
    subtitle: 'CSE Graduate · Chattogram (Demo)',
    track: 'Workplace Readiness',
    readinessScore: 88,
    evidenceSummary: 'Evidence: Operations SOP Sprint · 4.6/5 Team Handoff',
    avatarUrl: '',
    avatarInitials: 'TH',
    modalTitle: 'Tanvir Hasan (Demo)',
    modalMeta: '88% Readiness · Workplace Readiness',
    modalBody:
      'Structured a 12-step internal SOP handbook in a 3-week remote sprint and completed all 8 Academy modules.',
    initialShortlisted: false,
  },
];
