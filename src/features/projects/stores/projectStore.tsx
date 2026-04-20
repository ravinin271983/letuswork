import { create } from 'zustand';
import { addProject, updateProject, deleteProject, getProjects } from '../api/projects.api';

export interface ProjectState {
  projects: Project[];
  loading: boolean;
  error: string | null;
  getProjects: (force: boolean) => Promise<void>;
  addProject: (project: Project) => Promise<void>;
  updateProject: (project: Project) => Promise<void>;
  deleteProject: (id: number) => Promise<void>;
}

export interface Project {
    id: number;
    name: string;
    description: string;
    keywords: string[];
    status: 'active' | 'completed' | 'on hold';
    startDate: string;
    endDate: string;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [] as Project[],
  loading: false as boolean,
  error: null as string | null,
  // Async action for API call
  getProjects: async (force: boolean) => {
    if (!force && get().projects.length > 0) return ;
    set({ loading: true, error: null }); // Start loading
    try {
      const response = await getProjects(); // Replace with your actual API endpoint
      set({ projects: response, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  addProject: async (project: Project) => {
    set({ loading: true, error: null }); // Start loading
    try {
      const response = await addProject(project); // Replace with your actual API endpoint
      set({ projects: [...get().projects, response], loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  updateProject: async (project: Project) => {
    set({ loading: true, error: null }); // Start loading
    try {
      await updateProject(project); // Replace with your actual API endpoint
      const updatedProjects = await getProjects (); // Fetch updated projects list
      set({ projects: updatedProjects, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  deleteProject: async (id: number) => {
    set({ loading: true, error: null }); // Start loading
    try {
      await deleteProject(id); // Replace with your actual API endpoint
      const updatedProjects = await getProjects (); // Fetch updated projects list
      set({ projects: updatedProjects, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
}));