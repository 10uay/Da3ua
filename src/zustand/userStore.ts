//userStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type User = {
  username: string;
  email: string;
  id_card: string;
  balance: number;
  balanceExpiresAt: Date;
} | null;

type UserState = {
  currentUser: User;
  logInSuccess: (user: User) => void;
  logOut: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      currentUser: null,

      logInSuccess: (user) => set({ currentUser: user }),

      logOut: () => set({ currentUser: null }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);