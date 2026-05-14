'use client';

import { create } from 'zustand';

interface BuilderState {
  data: any;
  sections: string[];
  setSections: (sections: string[]) => void;
  updatePersonalInfo: (info: any) => void;
  updateSection: (section: string, data: any) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  data: {
    personalDetails: {
      fullName: '',
      email: '',
      phone: '',
      dob: '',
      gender: '',
    },
    educationAndCareer: {},
    familyDetails: {},
    partnerPreferences: {},
  },
  sections: ['personalDetails', 'educationAndCareer', 'familyDetails', 'partnerPreferences'],
  setSections: (sections) => set({ sections }),
  updatePersonalInfo: (info) =>
    set((state) => ({
      data: { ...state.data, personalDetails: { ...state.data.personalDetails, ...info } },
    })),
  updateSection: (section, data) =>
    set((state) => ({
      data: { ...state.data, [section]: data },
    })),
}));
