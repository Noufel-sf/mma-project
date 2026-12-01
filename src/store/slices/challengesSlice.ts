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

const initialChallenges: Challenge[] = [];

const initialProviderDraft: ProviderChallengeDraft = {
  title: '',
  category: '',
  description: '',
  eligibility: '',
  requirements: '',
  startDate: '',
  endDate: '',
  attachedFileName: '',
  attachedFileSize: '',
  firstPrize: '',
  secondPrize: '',
  totalBudget: '',
  certificatesEnabled: true,
  fastTrackInterview: false,
};

const initialParticipantDraft: ParticipantSolutionDraft = {
  challengeId: '',
  joinMode: 'solo',
  selectedTeamId: '',
  solutionTitle: '',
  repoUrl: '',
  summary: '',
  attachedFiles: [],
};

const initialState: ChallengesState = {
  challenges: initialChallenges,
  selectedCategory: 'All',
  searchQuery: '',
  currentChallenge: null,
  selectedProviderChallengeId: '',
  selectedSubmissionId: '',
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
