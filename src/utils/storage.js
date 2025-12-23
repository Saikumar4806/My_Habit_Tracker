// Storage management utilities
import { authService } from './auth';

const STORAGE_KEY = 'habit_tracker_data';

const getStorageKey = () => {
  const currentUser = authService.getCurrentUser();
  return currentUser ? authService.getUserStorageKey(currentUser) : STORAGE_KEY;
};

export const storage = {
  save: (data) => {
    try {
      const key = getStorageKey();
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  },

  load: () => {
    try {
      const key = getStorageKey();
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load data:', error);
      return null;
    }
  },

  clear: () => {
    try {
      const key = getStorageKey();
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Failed to clear data:', error);
    }
  },
};
