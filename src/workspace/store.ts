import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WorkspaceState {
  activeOrganizationId: string | null;
  language: string;
  theme: string;
  directoryView: 'grid' | 'list' | 'department';
  selectedRole: string;
  setActiveOrganization: (id: string) => void;
  setLanguage: (lang: string) => void;
  setTheme: (theme: string) => void;
  setDirectoryView: (view: 'grid' | 'list' | 'department') => void;
  setSelectedRole: (role: string) => void;
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      activeOrganizationId: null,
      language: 'uz',
      theme: 'system',
      directoryView: 'grid',
      selectedRole: 'owner',
      setActiveOrganization: (id) => set({ activeOrganizationId: id }),
      setLanguage: (lang) => set({ language: lang }),
      setTheme: (theme) => set({ theme }),
      setDirectoryView: (view) => set({ directoryView: view }),
      setSelectedRole: (role) => set({ selectedRole: role }),
    }),
    { name: 'xodimpro-workspace' }
  )
);
