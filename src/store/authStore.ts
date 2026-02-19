import { create } from 'zustand'
import type { User } from 'firebase/auth'
import { onAuthChange } from '@/services/firebase'

interface AuthState {
  user:    User | null
  loading: boolean
  error:   string | null
  setUser:    (user: User | null) => void
  setLoading: (loading: boolean) => void
  setError:   (error: string | null) => void
  initAuth:   () => () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user:    null,
  loading: true,
  error:   null,

  setUser:    (user)    => set({ user }),
  setLoading: (loading) => set({ loading }),
  setError:   (error)   => set({ error }),

  initAuth: () => {
    const unsubscribe = onAuthChange((user) => {
      set({ user, loading: false })
    })
    return unsubscribe
  },
}))
