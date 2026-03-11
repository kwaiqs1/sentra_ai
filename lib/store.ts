import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type RiskLevel = 'RED' | 'ORANGE' | 'YELLOW' | 'GREEN' | 'GRAY';

export interface Alert {
  id: string;
  risk: RiskLevel;
  confidence: number;
  title: string;
  zone: string;
  timestamp: string;
  isRead: boolean;
  status: 'New' | 'Under review' | 'Resolved' | 'False';
}

interface AppState {
  alerts: Alert[];
  unreadCount: number;
  setAlerts: (alerts: Alert[]) => void;
  addAlert: (alert: Alert) => void;
  markAsRead: (id: string) => void;
  updateAlertStatus: (id: string, status: Alert['status']) => void;
  // Settings
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  toggleNotifications: () => void;
  toggleSound: () => void;
  // Onboarding
  hasCompletedOnboarding: boolean;
  rtspUrl: string | null;
  storeName: string | null;
  completeOnboarding: (url: string, storeName: string) => void;
  resetOnboarding: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      alerts: [],
      unreadCount: 0,
      setAlerts: (alerts) => set({ alerts, unreadCount: alerts.filter(a => !a.isRead && a.status === 'New').length }),
      addAlert: (alert) => set((state) => {
        const newAlerts = [alert, ...state.alerts];
        return { 
          alerts: newAlerts,
          unreadCount: state.unreadCount + 1 
        };
      }),
      markAsRead: (id) => set((state) => {
        const newAlerts = state.alerts.map(a => a.id === id ? { ...a, isRead: true } : a);
        return {
          alerts: newAlerts,
          unreadCount: newAlerts.filter(a => !a.isRead && a.status === 'New').length
        };
      }),
      updateAlertStatus: (id, status) => set((state) => {
        const newAlerts = state.alerts.map(a => a.id === id ? { ...a, status, isRead: true } : a);
        return {
          alerts: newAlerts,
          unreadCount: newAlerts.filter(a => !a.isRead && a.status === 'New').length
        }
      }),
      notificationsEnabled: true,
      soundEnabled: true,
      toggleNotifications: () => set((state) => ({ notificationsEnabled: !state.notificationsEnabled })),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      // Onboarding state
      hasCompletedOnboarding: false,
      rtspUrl: null,
      storeName: null,
      completeOnboarding: (url: string, storeName: string) => set({ 
        hasCompletedOnboarding: true, 
        rtspUrl: url,
        storeName: storeName
      }),
      resetOnboarding: () => set({ 
        hasCompletedOnboarding: false, 
        rtspUrl: null,
        storeName: null,
        alerts: [],
        unreadCount: 0
      }),
    }),
    {
      name: 'sentra-storage', // key in localStorage
    }
  )
)
