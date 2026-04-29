import { create } from 'zustand'

interface AuthState {
  userId: string | null
  role: 'guest' | 'buyer' | 'seller' | 'admin'
  setUser: (userId: string, role: AuthState['role']) => void
  clearUser: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  role: 'guest',
  setUser: (userId, role) => set({ userId, role }),
  clearUser: () => set({ userId: null, role: 'guest' }),
}))
