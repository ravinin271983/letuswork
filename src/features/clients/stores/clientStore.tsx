import { create } from 'zustand';
import { addClient,  deactivateClient, getClients, updateClient,  } from '../api/clients.api';

export interface ClientsState {
  clients: Client[];
  loading: boolean;
  error: string | null;
  getClients: (force: boolean) => Promise<void>;
  addClient: (client: Client) => Promise<void>;
  updateClient: (client: Client) => Promise<void>;
  deactivateClient: (client: Client) => Promise<void>;
}

export interface Client {
  id: number;

  // Basic Info
  name: string;
  description: string;
  industry: string;
  companySize?: '1-10' | '11-50' | '51-200' | '200+';

  // Branding
  logoUrl?: string;
  website?: string;

  // Contact
  contactPerson?: string;
  contactEmail: string;
  contactPhone?: string;

  // Location
  country: string;
  city: string;

  // Business Logic
  status: 'active' | 'inactive' | 'blocked';

  // Relations
  jobsCount?: number;       // derived
  activeJobsCount?: number; // derived

  // Metadata
  createdAt: string;
  updatedAt: string;
  lastActiveDate?: string;
}

export const useClientStore = create<ClientsState>((set, get) => ({
  clients: [] as Client[],
  loading: false as boolean,
  error: null as string | null,
  // Async action for API call
  getClients: async (force: boolean) => {
    if (!force && get().clients.length > 0) return ;
    set({ loading: true, error: null }); // Start loading
    try {
      const response = await getClients(); // Replace with your actual API endpoint
      set({ clients: response, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  addClient: async (client: Client) => {
    set({ loading: true, error: null }); // Start loading
    try {
      const response = await addClient(client); // Replace with your actual API endpoint
      set({ clients: [...get().clients, response], loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  updateClient: async (client: Client) => {
    set({ loading: true, error: null }); // Start loading
    try {
      await updateClient(client); // Replace with your actual API endpoint
      const updatedClients = await getClients (); // Fetch updated clients list
      set({ clients: updatedClients, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
  deactivateClient: async (client: Client) => {
    set({ loading: true, error: null }); // Start loading
    try {
      await deactivateClient(client); // Replace with your actual API endpoint
      const updatedClients = await getClients (); // Fetch updated clients list
      set({ clients: updatedClients, loading: false }); // Success
    } catch (err) {
      set({ error: (err as Error).message, loading: false }); // Error handling
    }
  },
}));