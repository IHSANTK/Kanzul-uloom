// Authentication API Service (Main Admin + Sub-Admins + Public Users Login)
import { getStoredItem, setStoredItem, KEYS, INITIAL_SUB_ADMINS, INITIAL_USERS } from '../utils/localStorage';

export const authApi = {
  // Admin & Sub-Admin Login
  loginAdmin: async (username, password) => {
    await new Promise(res => setTimeout(res, 300));
    const cleanUser = username.trim().toLowerCase();
    const cleanPassword = password.trim();

    // 1. Check Main Admin (Super Admin)
    if ((cleanUser === 'admin' || cleanUser === 'admin@kanz.org') && cleanPassword === 'admin123') {
      const user = {
        id: 'usr-superadmin-1',
        name: 'Main Admin (Super Admin)',
        username: 'admin',
        email: 'admin@kanz.org',
        role: 'superadmin',
        token: 'mock-jwt-token-superadmin'
      };
      setStoredItem(KEYS.AUTH, user);
      return { success: true, user };
    }

    // 2. Check Sub-Admins stored in LocalStorage
    const subAdmins = getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
    const subAdminMatch = subAdmins.find(
      sa => (
        (sa.username && sa.username.trim().toLowerCase() === cleanUser) ||
        (sa.email && sa.email.trim().toLowerCase() === cleanUser)
      ) && sa.password === cleanPassword
    );

    if (subAdminMatch) {
      const user = {
        id: subAdminMatch.id,
        name: subAdminMatch.name,
        username: subAdminMatch.username,
        email: subAdminMatch.email,
        role: 'subadmin',
        token: `mock-jwt-token-${subAdminMatch.id}`
      };
      setStoredItem(KEYS.AUTH, user);
      return { success: true, user };
    }

    throw new Error('Invalid Admin credentials. Please check your username/email and password.');
  },

  // Public User Login (also fallback checks Sub-Admins and Main Admin)
  loginUser: async (email, password) => {
    await new Promise(res => setTimeout(res, 300));
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    // 1. Check Super Admin
    if ((cleanEmail === 'admin' || cleanEmail === 'admin@kanz.org') && cleanPassword === 'admin123') {
      const user = {
        id: 'usr-superadmin-1',
        name: 'Main Admin (Super Admin)',
        username: 'admin',
        email: 'admin@kanz.org',
        role: 'superadmin',
        token: 'mock-jwt-token-superadmin'
      };
      setStoredItem(KEYS.AUTH, user);
      return { success: true, user };
    }

    // 2. Check Sub-Admins
    const subAdmins = getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
    const subAdminMatch = subAdmins.find(
      sa => (
        (sa.username && sa.username.trim().toLowerCase() === cleanEmail) ||
        (sa.email && sa.email.trim().toLowerCase() === cleanEmail)
      ) && sa.password === cleanPassword
    );

    if (subAdminMatch) {
      const user = {
        id: subAdminMatch.id,
        name: subAdminMatch.name,
        username: subAdminMatch.username,
        email: subAdminMatch.email,
        role: 'subadmin',
        token: `mock-jwt-token-${subAdminMatch.id}`
      };
      setStoredItem(KEYS.AUTH, user);
      return { success: true, user };
    }

    // 3. Check Regular Public Users
    const users = getStoredItem(KEYS.USERS, INITIAL_USERS);
    const matchedUser = users.find(
      u => u.email.trim().toLowerCase() === cleanEmail && u.password === cleanPassword
    );

    if (matchedUser) {
      const userSession = {
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
        role: 'user',
        token: `mock-jwt-user-${matchedUser.id}`
      };
      setStoredItem(KEYS.AUTH, userSession);
      return { success: true, user: userSession };
    }

    throw new Error('Invalid email or password. Please check your credentials or register a new user account.');
  },

  // Public User Registration
  registerUser: async (userData) => {
    await new Promise(res => setTimeout(res, 400));
    const cleanEmail = userData.email.trim().toLowerCase();

    const users = getStoredItem(KEYS.USERS, INITIAL_USERS);
    const existing = users.find(u => u.email.trim().toLowerCase() === cleanEmail);
    if (existing) {
      throw new Error('An account with this email address already exists. Please log in.');
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name.trim(),
      email: cleanEmail,
      password: userData.password.trim(),
      role: 'user',
      createdAt: new Date().toISOString()
    };

    users.unshift(newUser);
    setStoredItem(KEYS.USERS, users);

    const userSession = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: 'user',
      token: `mock-jwt-user-${newUser.id}`
    };
    setStoredItem(KEYS.AUTH, userSession);
    return { success: true, user: userSession };
  },

  // Instant Quick Switch helper for testing
  loginAsRole: async (role) => {
    await new Promise(res => setTimeout(res, 150));
    let user;
    if (role === 'superadmin') {
      user = {
        id: 'usr-superadmin-1',
        name: 'Main Admin (Super Admin)',
        username: 'admin',
        email: 'admin@kanz.org',
        role: 'superadmin',
        token: 'mock-jwt-token-superadmin'
      };
    } else if (role === 'subadmin') {
      const subAdmins = getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
      const firstSub = subAdmins[0] || {
        id: 'subadmin-1',
        name: 'Academic Sub-Admin',
        username: 'subadmin',
        email: 'subadmin@kanz.org'
      };
      user = {
        id: firstSub.id,
        name: firstSub.name,
        username: firstSub.username,
        email: firstSub.email,
        role: 'subadmin',
        token: `mock-jwt-token-${firstSub.id}`
      };
    } else {
      user = {
        id: 'usr-public-user',
        name: 'Reader / Visitor',
        email: 'reader@kanz.org',
        role: 'user',
        token: 'mock-jwt-token-public-user'
      };
    }
    setStoredItem(KEYS.AUTH, user);
    return user;
  },

  getCurrentUser: () => {
    return getStoredItem(KEYS.AUTH, null);
  },

  logout: async () => {
    await new Promise(res => setTimeout(res, 100));
    localStorage.removeItem(KEYS.AUTH);
    return { success: true };
  }
};
