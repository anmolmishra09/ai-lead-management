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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulate checking authentication status
  useEffect(() => {
    // Check for token in localStorage
    const token = localStorage.getItem('accessToken');
    if (token) {
      // In a real app, you would validate the token with your backend
      // For now, we'll just set a mock user
      setUser({
        id: 1,
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin'
      });
    }
    setLoading(false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      // TODO: Implement actual login API call
      // const response = await api.post('/auth/login', credentials);
      // const { token, user } = response.data;

      // For demo, simulate successful login
      const mockUser = {
        id: 1,
        name: credentials.email.split('@')[0],
        email: credentials.email,
        role: 'admin'
      };
      const mockToken = 'fake-jwt-token';

      localStorage.setItem('accessToken', mockToken);
      setUser(mockUser);
      return mockUser;
    } catch (err) {
      setError(err.message || 'Login failed');
      console.error('Login error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
  };

  // Check if user has required role
  const hasRole = (role) => {
    return user && user.role === role;
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return user !== null;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        logout,
        hasRole,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};