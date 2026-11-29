import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  reward: string;
  participantsCount: number;
  daysLeft: number;
  providerName: string;
  tags: string[];
}

export interface ProviderChallengeDraft {
  id?: string;
  title: string;
  category: string;
  description: string;
  eligibility: string;
  requirements: string;
  startDate: string;
  endDate: string;
  attachedFileName: string;
  attachedFileSize: string;
  firstPrize: string;
  secondPrize: string;
  totalBudget: string;
  certificatesEnabled: boolean;
  fastTrackInterview: boolean;
}

export interface ParticipantSolutionDraft {
  challengeId: string;
  joinMode: 'solo' | 'team';
  selectedTeamId: string;
  solutionTitle: string;
  repoUrl: string;
  summary: string;
  attachedFiles: Array<{ name: string; statusLabel: string; isUploading?: boolean }>;
}

interface ChallengesState {
  challenges: Challenge[];
  selectedCategory: string;
  searchQuery: string;
  currentChallenge: Challenge | null;
  selectedProviderChallengeId: string;
  selectedSubmissionId: string;
  providerDraft: ProviderChallengeDraft;
  participantDraft: ParticipantSolutionDraft;
}

const initialChallenges: Challenge[] = [
  {
    id: 'ch-1',
    title: 'AI Smart Waste Management System',
    description: 'Design and prototype an automated IoT and AI system for sorting recyclable waste at urban community collection hubs.',
    category: 'AI & IoT',
    difficulty: 'Advanced',
    reward: '$5,000',
    participantsCount: 42,
    daysLeft: 12,
    providerName: 'EcoTech Innovations',
    tags: ['AI', 'Computer Vision', 'Sustainability', 'IoT'],
  },
  {
    id: 'ch-2',
    title: 'Mobile Telemedicine for Rural Clinics',
    description: 'Develop an offline-first mobile app that enables community healthcare workers to conduct patient triage and diagnosis.',
    category: 'Healthcare',
    difficulty: 'Intermediate',
    reward: '$3,500',
    participantsCount: 28,
    daysLeft: 18,
    providerName: 'Global Health Network',
    tags: ['React Native', 'Healthcare', 'Offline-First'],
  },
  {
    id: 'ch-3',
    title: 'Next-Gen Educational Gamification',
    description: 'Create an engaging math and science interactive module designed for high school students in STEM programs.',
    category: 'Education',
    difficulty: 'Beginner',
    reward: '$2,000',
    participantsCount: 56,
    daysLeft: 7,
    providerName: 'EdVenture Labs',
    tags: ['Gamification', 'STEM', 'UI/UX'],
  },
];

const initialProviderDraft: ProviderChallengeDraft = {
  title: '',
  category: 'AI & Robotics',
  description: '',
  eligibility: 'Teams up to 4 · CS & AI Grads',
  requirements: '',
  startDate: 'Dec 01, 2026',
  endDate: 'Jan 15, 2027',
  attachedFileName: 'drone_routes_dataset.zip',
  attachedFileSize: '12.4 MB · Ready',
  firstPrize: '250,000 DZD + Paid 3-Month Internship',
  secondPrize: '100,000 DZD + Mentorship Track',
  totalBudget: '350,000 DZD',
  certificatesEnabled: true,
  fastTrackInterview: true,
};

const initialParticipantDraft: ParticipantSolutionDraft = {
  challengeId: 'ch-1',
  joinMode: 'team',
  selectedTeamId: 'team-1',
  solutionTitle: 'Predictive Bus Mesh Routing Engine v2',
  repoUrl: 'https://github.com/atlas-builders/bus-mesh',
  summary: 'Cuts Algiers bus wait time by 24% via Graph ML',
  attachedFiles: [
    { name: 'architecture_deck.pdf', statusLabel: '3.2 MB · Uploaded' },
    { name: 'source_code_release.zip', statusLabel: '14.8 MB · Uploaded' },
    { name: 'demo_walkthrough.mp4', statusLabel: 'Uploading 68%...', isUploading: true },
  ],
};

const initialState: ChallengesState = {
  challenges: initialChallenges,
  selectedCategory: 'All',
  searchQuery: '',
  currentChallenge: null,
  selectedProviderChallengeId: 'ch-201',
  selectedSubmissionId: 'sub-1',
  providerDraft: initialProviderDraft,
  participantDraft: initialParticipantDraft,
};

export const challengesSlice = createSlice({
  name: 'challenges',
  initialState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setCurrentChallenge: (state, action: PayloadAction<Challenge | null>) => {
      state.currentChallenge = action.payload;
    },
    setSelectedProviderChallengeId: (state, action: PayloadAction<string>) => {
      state.selectedProviderChallengeId = action.payload;
    },
    setSelectedSubmissionId: (state, action: PayloadAction<string>) => {
      state.selectedSubmissionId = action.payload;
    },
    updateProviderDraft: (
      state,
      action: PayloadAction<Partial<ProviderChallengeDraft>>
    ) => {
      state.providerDraft = { ...state.providerDraft, ...action.payload };
    },
    resetProviderDraft: (state) => {
      state.providerDraft = initialProviderDraft;
    },
    updateParticipantDraft: (
      state,
      action: PayloadAction<Partial<ParticipantSolutionDraft>>
    ) => {
      state.participantDraft = { ...state.participantDraft, ...action.payload };
    },
  },
});

export const {
  setSelectedCategory,
  setSearchQuery,
  setCurrentChallenge,
  setSelectedProviderChallengeId,
  setSelectedSubmissionId,
  updateProviderDraft,
  resetProviderDraft,
  updateParticipantDraft,
} = challengesSlice.actions;

export default challengesSlice.reducer;
