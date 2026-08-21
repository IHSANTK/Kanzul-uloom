import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = authApi.getCurrentUser();
    if (storedUser) {
      setUser(storedUser);
    } else {
      // Default guest reader user
      setUser({
        id: 'usr-guest-user',
        name: 'Guest Reader',
        role: 'user'
      });
    }
    setLoading(false);
  }, []);

  const loginAdmin = async (username, password) => {
    const res = await authApi.loginAdmin(username, password);
    setUser(res.user);
    return res;
  };

  const loginUser = async (email, password) => {
    const res = await authApi.loginUser(email, password);
    setUser(res.user);
    return res;
  };

  const registerUser = async (userData) => {
    const res = await authApi.registerUser(userData);
    setUser(res.user);
    return res;
  };

  const switchRole = async (role) => {
    const newUser = await authApi.loginAsRole(role);
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    await authApi.logout();
    setUser({
      id: 'usr-guest-user',
      name: 'Guest Reader',
      role: 'user'
    });
  };

  const role = user?.role || 'user';
  const isSuperAdmin = role === 'superadmin';
  const isSubAdmin = role === 'subadmin';
  const isAdmin = isSuperAdmin || isSubAdmin;
  const isUser = role === 'user';

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isSuperAdmin,
        isSubAdmin,
        isAdmin,
        isUser,
        loading,
        loginAdmin,
        loginUser,
        registerUser,
        switchRole,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
