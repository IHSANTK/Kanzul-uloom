// Sub-Admins Management API Service (Local Persistence)
import { getStoredItem, setStoredItem, KEYS, INITIAL_SUB_ADMINS } from '../utils/localStorage';

export const subAdminsApi = {
  getAll: async () => {
    await new Promise(res => setTimeout(res, 200));
    return getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
  },

  getById: async (id) => {
    await new Promise(res => setTimeout(res, 150));
    const subAdmins = getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
    const item = subAdmins.find(sa => sa.id === id);
    if (!item) throw new Error('Sub-admin account not found');
    return item;
  },

  create: async (subAdminData) => {
    await new Promise(res => setTimeout(res, 300));
    const subAdmins = getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
    
    // Check for duplicate username or email
    const duplicate = subAdmins.find(
      sa => sa.username.toLowerCase() === subAdminData.username.toLowerCase() ||
            sa.email.toLowerCase() === subAdminData.email.toLowerCase()
    );
    if (duplicate) {
      throw new Error('A sub-admin with this username or email already exists.');
    }

    const newSubAdmin = {
      id: `subadmin-${Date.now()}`,
      role: 'subadmin',
      createdAt: new Date().toISOString(),
      ...subAdminData
    };

    subAdmins.unshift(newSubAdmin);
    setStoredItem(KEYS.SUB_ADMINS, subAdmins);
    return newSubAdmin;
  },

  update: async (id, updates) => {
    await new Promise(res => setTimeout(res, 300));
    const subAdmins = getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
    const index = subAdmins.findIndex(sa => sa.id === id);
    if (index === -1) throw new Error('Sub-admin account not found for update.');

    subAdmins[index] = {
      ...subAdmins[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    setStoredItem(KEYS.SUB_ADMINS, subAdmins);
    return subAdmins[index];
  },

  delete: async (id) => {
    await new Promise(res => setTimeout(res, 250));
    let subAdmins = getStoredItem(KEYS.SUB_ADMINS, INITIAL_SUB_ADMINS);
    subAdmins = subAdmins.filter(sa => sa.id !== id);
    setStoredItem(KEYS.SUB_ADMINS, subAdmins);
    return { success: true, id };
  }
};
