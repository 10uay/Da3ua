//userStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type User = {
  username: string;
  email: string;
  role: string;
  id_card: string;
  balance: number;
  balanceExpiresAt: Date;
} | null;

export type UserState = {
  currentUser: User;
  logInSuccess: (user: User) => void;
  updateBalance: (balance: number) => void;
  logOut: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      currentUser: null,

      logInSuccess: (user) => set({ currentUser: user }),

      updateBalance: (balance: number) =>
        set((state) =>
          state.currentUser
            ? { currentUser: { ...state.currentUser, balance } }
            : state
        ),

      logOut: () => set({ currentUser: null }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);