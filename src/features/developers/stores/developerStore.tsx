import { create } from 'zustand';
import { addDeveloper,  deactivateDeveloper,  getDevelopers, updateDeveloper} from '../api/developers.api';

export interface DevelopersState {
  developers: Developer[];
  loading: boolean;
  error: string | null;
  getDevelopers: (force: boolean) => Promise<void>;
  addDeveloper: (developer: Developer) => Promise<void>;
  updateDeveloper: (developer: Developer) => Promise<void>;
  deactivateDeveloper: (developer: Developer) => Promise<void>;
}

export interface Developer {
    id: number;
    name: string;
    age: number;
    experience: number; // in years
    description: string;
    profileTitle: string;
    profilePictureUrl: string;
    keywords: string[];
    status: 'active' | 'review' | 'inactive';
    registerDate: string;
    lastActiveDate: string;
}

export const useDeveloperStore = create<DevelopersState>((set, get) => ({
  developers: [] as Developer[],
  loading: false as boolean,
  error: null as string | null,
  // Async action for API call
  getDevelopers: async (force: boolean) => {
    if (!force && get().developers.length > 0) return ;
    set({ loading: true, error: null }); // Start loading
    try {
      const response = await getDevelopers(); // Replace with your actual API endpoint
      set({ developers: response, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  addDeveloper: async (developer: Developer) => {
    set({ loading: true, error: null }); // Start loading
    try {
      const response = await addDeveloper(developer); // Replace with your actual API endpoint
      set({ developers: [...get().developers, response], loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  updateDeveloper: async (developer: Developer) => {
    set({ loading: true, error: null }); // Start loading
    try {
      await updateDeveloper(developer); // Replace with your actual API endpoint
      const updatedDevelopers = await getDevelopers (); // Fetch updated developers list
      set({ developers: updatedDevelopers, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  deactivateDeveloper: async (developer: Developer) => {
    set({ loading: true, error: null }); // Start loading
    try {
      await deactivateDeveloper(developer); // Replace with your actual API endpoint
      const updatedDevelopers = await getDevelopers (); // Fetch updated developers list
      set({ developers: updatedDevelopers, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
}));