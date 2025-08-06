import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading user data
    const savedUser = localStorage.getItem('cryptoSentinelUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulate login
    const userData = {
      id: '1',
      email,
      subscription_plan: 'free',
      joinedAt: new Date().toISOString()
    };
    setUser(userData);
    localStorage.setItem('cryptoSentinelUser', JSON.stringify(userData));
    return Promise.resolve(userData);
  };

  const signup = (email, password) => {
    // Simulate signup
    const userData = {
      id: Date.now().toString(),
      email,
      subscription_plan: 'free',
      joinedAt: new Date().toISOString()
    };
    setUser(userData);
    localStorage.setItem('cryptoSentinelUser', JSON.stringify(userData));
    return Promise.resolve(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cryptoSentinelUser');
  };

  const upgradeSubscription = (plan) => {
    const updatedUser = { ...user, subscription_plan: plan };
    setUser(updatedUser);
    localStorage.setItem('cryptoSentinelUser', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    isLoading,
    login,
    signup,
    logout,
    upgradeSubscription
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};