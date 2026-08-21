// LocalStorage helper for persistence in Kanz al-Ulūm
import { INITIAL_BOOKS, INITIAL_CHAPTERS, INITIAL_TOPICS, INITIAL_CATEGORIES } from '../api/mockData';

const KEYS = {
  BOOKS: 'kanz_books',
  CHAPTERS: 'kanz_chapters',
  TOPICS: 'kanz_topics',
  CATEGORIES: 'kanz_categories',
  SUB_ADMINS: 'kanz_sub_admins',
  USERS: 'kanz_users',
  AUTH: 'kanz_admin_auth',
  READING_HISTORY: 'kanz_reading_history',
  READING_SETTINGS: 'kanz_reading_settings',
  INITIALIZED_V2: 'kanz_v2_clean_init'
};

export const INITIAL_SUB_ADMINS = [
  {
    id: 'subadmin-1',
    name: 'Academic Sub-Admin',
    username: 'subadmin',
    email: 'subadmin@kanz.org',
    password: 'subadmin123',
    role: 'subadmin',
    createdAt: '2026-01-15T10:00:00.000Z'
  }
];

export const INITIAL_USERS = [
  {
    id: 'user-demo-1',
    name: 'Demo Reader User',
    email: 'user@kanz.org',
    password: 'user123',
    role: 'user',
    createdAt: '2026-01-20T10:00:00.000Z'
  }
];

export const initializeLocalStorage = () => {
  // Ensure clean fresh start (no old sample books)
  if (!localStorage.getItem(KEYS.INITIALIZED_V2)) {
    localStorage.setItem(KEYS.BOOKS, JSON.stringify([]));
    localStorage.setItem(KEYS.CHAPTERS, JSON.stringify([]));
    localStorage.setItem(KEYS.TOPICS, JSON.stringify([]));
    localStorage.setItem(KEYS.INITIALIZED_V2, 'true');
  }

  if (!localStorage.getItem(KEYS.BOOKS)) {
    localStorage.setItem(KEYS.BOOKS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.CHAPTERS)) {
    localStorage.setItem(KEYS.CHAPTERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.TOPICS)) {
    localStorage.setItem(KEYS.TOPICS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.CATEGORIES)) {
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
  }
  if (!localStorage.getItem(KEYS.SUB_ADMINS)) {
    localStorage.setItem(KEYS.SUB_ADMINS, JSON.stringify(INITIAL_SUB_ADMINS));
  }
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
};

export const getStoredItem = (key, fallback = []) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.error(`Error reading ${key} from LocalStorage:`, err);
    return fallback;
  }
};

export const setStoredItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error writing ${key} to LocalStorage:`, err);
  }
};

export { KEYS };
