'use client';

import { createContext, useContext, useState } from 'react';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

// Hardcoded admin credentials
const ADMIN_CREDENTIALS = [
  { username: 'admin1', password: 'camp123', name: 'Admin User 1' },
  { username: 'admin2', password: 'camp456', name: 'Admin User 2' },
  { username: 'admin3', password: 'camp789', name: 'Admin User 3' },
  { username: 'admin4', password: 'camp012', name: 'Admin User 4' }
];

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = (username, password) => {
    return new Promise((resolve, reject) => {
      // Simulate API delay
      setTimeout(() => {
        const admin = ADMIN_CREDENTIALS.find(
          cred => cred.username === username && cred.password === password
        );
        
        if (admin) {
          const userData = {
            id: admin.username,
            username: admin.username,
            name: admin.name,
            email: `${admin.username}@campexplorer.com`
          };
          setUser(userData);
          resolve(userData);
        } else {
          reject(new Error('Invalid username or password'));
        }
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
