import { useState } from 'react';
import { AuthContext } from './AuthContext';


export function AuthProvider({ children }) {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');

  async function login(userEmail, password) {
    try {
      const response = await fetch('/api/users/logon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: userEmail, password }),
        credentials: 'include',
      });

      const data = await response.json();

      if (response.status === 200 && data.email && data.csrfToken) {
        setEmail(data.email);
        setToken(data.csrfToken);
        return { success: true };
      }

      return {
        success: false,
        error: data.message || 'Authentication failed.',
      };
    } catch {
      return {
        success: false,
        error: 'Network error during login.',
      };
    }
  }

  async function logout() {
    try {
      if (!token) return { success: true };

      const response = await fetch('/api/users/logoff', {
        method: 'POST',
        headers: {
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
      });

      if (!response.ok) {
        return {
          success: false,
          error: 'Logout request failed.',
        };
      }

      return { success: true };
    } catch {
      return {
        success: false,
        error: 'Network error during logout.',
      };
    } finally {
      setEmail('');
      setToken('');
    }
  }

  const value = {
    email,
    token,
    isAuthenticated: Boolean(token),
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}