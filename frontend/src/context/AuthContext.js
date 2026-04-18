import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const FAKE_USERS = [
  { username: 'admin', password: 'admin123', role: 'ADMIN' },
  { username: 'john', password: 'john123', role: 'USER' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    const found = FAKE_USERS.find(u => u.username === username && u.password === password);
    if (found) { setUser(found); return true; }
    return false;
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
