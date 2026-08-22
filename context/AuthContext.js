import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import axios from '../utils/axios';
import AuthService from '../utils/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [ready, setReady] = useState(false);

  const hydrateUser = async () => {
    const token = localStorage.getItem('accessToken');
    const email = localStorage.getItem('userEmail');
    if (!token || !email) {
      setUser(null);
      setIsLoggedIn(false);
      setReady(true);
      return;
    }

    try {
      const { data } = await axios.get(`/users/email/${email}`);
      setUser(data);
      setIsLoggedIn(true);
    } catch {
      AuthService.clearSession();
      setUser(null);
      setIsLoggedIn(false);
    } finally {
      setReady(true);
    }
  };

  useEffect(() => {
    hydrateUser();
  }, []);

  const persistSession = (payload) => {
    localStorage.setItem('accessToken', payload.access_token);
    localStorage.setItem('userId', payload.id);
    localStorage.setItem('userEmail', payload.email);
    localStorage.setItem(
      'userName',
      `${payload.firstName || ''} ${payload.lastName || ''}`.trim()
    );
    localStorage.setItem('userRole', payload.role || 'user');
  };

  const login = async (email, password) => {
    const { data } = await axios.post('/login', { email, password });
    persistSession(data);
    await hydrateUser();
    return data;
  };

  const register = async (payload) => {
    const { data } = await axios.post('/register', payload);
    persistSession(data);
    await hydrateUser();
    return data;
  };

  const logout = () => {
    AuthService.clearSession();
    setUser(null);
    setIsLoggedIn(false);
    router.push('/');
  };

  const value = useMemo(
    () => ({
      user,
      isLoggedIn,
      ready,
      login,
      register,
      logout,
      refreshUser: hydrateUser,
    }),
    [user, isLoggedIn, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
