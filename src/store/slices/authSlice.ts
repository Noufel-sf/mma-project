import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole = 'seeker' | 'provider' | 'admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  professionalTitle?: string;
  location?: string;
  memberSince?: string;
  bio?: string;
  education?: string;
  portfolioUrl?: string;
  skills?: string[];
  organizationName?: string;
  organizationType?: string;
  website?: string;
  phone?: string;
}

export interface SignupDraft {
  country?: string;
  city?: string;
  phone?: string;
  bio?: string;
  professionalStatus?: string;
  fieldOfStudy?: string;
  skills: string[];
  interests: string[];
  organizationName?: string;
  organizationType?: string;
  industry?: string;
  website?: string;
  description?: string;
}

export interface ClientPreferences {
  twoFactorEnabled: boolean;
  challengeAlerts: boolean;
  teamInvitations: boolean;
  language: 'en' | 'ar';
}

interface AuthState {
  isAuthenticated: boolean;
  isHydrated: boolean;
  user: User | null;
  selectedRole: UserRole;
  signupDraft: SignupDraft;
  preferences: ClientPreferences;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isHydrated: false,
  user: null,
  selectedRole: 'seeker',
  signupDraft: {
    skills: [],
    interests: [],
  },
  preferences: {
    twoFactorEnabled: true,
    challengeAlerts: true,
    teamInvitations: true,
    language: 'en',
  },
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSelectedRole: (state, action: PayloadAction<UserRole>) => {
      state.selectedRole = action.payload;
    },
    setHydrated: (state, action: PayloadAction<boolean>) => {
      state.isHydrated = action.payload;
    },
    loginSuccess: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.selectedRole = action.payload.role;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.signupDraft = { skills: [], interests: [] };
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    updateSignupDraft: (state, action: PayloadAction<Partial<SignupDraft>>) => {
      state.signupDraft = { ...state.signupDraft, ...action.payload };
    },
    updatePreferences: (
      state,
      action: PayloadAction<Partial<ClientPreferences>>
    ) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
  },
});

export const {
  setSelectedRole,
  setHydrated,
  loginSuccess,
  logout,
  updateProfile,
  updateSignupDraft,
  updatePreferences,
} = authSlice.actions;

export default authSlice.reducer;
