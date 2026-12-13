import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type Theme = 'light' | 'dark'
export type ReadingSize = 'sm' | 'md' | 'lg'

export interface NewsletterSubscription {
  email: string
  topics: string[]
  digest: 'weekly' | 'fortnightly' | 'monthly'
  joinedAt: string
}

interface LibraryState {
  theme: Theme
  readingSize: ReadingSize
  bookmarks: string[]
  subscriptions: NewsletterSubscription[]
  recentSearches: string[]
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  setReadingSize: (size: ReadingSize) => void
  toggleBookmark: (slug: string) => boolean
  isBookmarked: (slug: string) => boolean
  subscribe: (subscription: NewsletterSubscription) => 'success' | 'duplicate'
  updateSubscription: (
    email: string,
    patch: Partial<Pick<NewsletterSubscription, 'topics' | 'digest'>>,
  ) => void
  removeSubscription: (email: string) => void
  addRecentSearch: (query: string) => void
  clearRecentSearches: () => void
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      readingSize: 'md',
      bookmarks: [],
      subscriptions: [],
      recentSearches: [],
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'light' ? 'dark' : 'light' }),
      setReadingSize: (readingSize) => set({ readingSize }),
      toggleBookmark: (slug) => {
        const exists = get().bookmarks.includes(slug)
        set({
          bookmarks: exists
            ? get().bookmarks.filter((item) => item !== slug)
            : [slug, ...get().bookmarks],
        })
        return !exists
      },
      isBookmarked: (slug) => get().bookmarks.includes(slug),
      subscribe: (subscription) => {
        const exists = get().subscriptions.some(
          (item) => item.email.toLowerCase() === subscription.email.toLowerCase(),
        )
        if (exists) return 'duplicate'
        set({ subscriptions: [subscription, ...get().subscriptions] })
        return 'success'
      },
      updateSubscription: (email, patch) =>
        set({
          subscriptions: get().subscriptions.map((item) =>
            item.email.toLowerCase() === email.toLowerCase() ? { ...item, ...patch } : item,
          ),
        }),
      removeSubscription: (email) =>
        set({
          subscriptions: get().subscriptions.filter(
            (item) => item.email.toLowerCase() !== email.toLowerCase(),
          ),
        }),
      addRecentSearch: (query) => {
        const clean = query.trim()
        if (!clean) return
        const deduped = get().recentSearches.filter(
          (item) => item.toLowerCase() !== clean.toLowerCase(),
        )
        set({ recentSearches: [clean, ...deduped].slice(0, 6) })
      },
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'mehre-library',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)

interface UIState {
  searchOpen: boolean
  indexOpen: boolean
  toast: { message: string; id: number } | null
  openSearch: () => void
  closeSearch: () => void
  openIndex: () => void
  closeIndex: () => void
  closeAllOverlays: () => void
  showToast: (message: string) => void
  clearToast: () => void
}

export const useUIStore = create<UIState>()((set) => ({
  searchOpen: false,
  indexOpen: false,
  toast: null,
  openSearch: () => set({ searchOpen: true, indexOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  openIndex: () => set({ indexOpen: true, searchOpen: false }),
  closeIndex: () => set({ indexOpen: false }),
  closeAllOverlays: () => set({ searchOpen: false, indexOpen: false }),
  showToast: (message) => set({ toast: { message, id: Date.now() } }),
  clearToast: () => set({ toast: null }),
}))
