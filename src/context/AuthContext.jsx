import { createContext, useContext, useState } from 'react';
import { users } from '../data/demoData';
const AuthContext = createContext(null);
const allUsers = [...users.students, ...users.teachers, ...users.admins];
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return allUsers.find(u => u.id === localStorage.getItem('edulearn-user')) || null; }
    catch { return null; }
  });
  function login(email, password, role) {
    const found = allUsers.find(u => u.email === email.trim() && u.password === password && (!role || u.role === role));
    if (!found) return { success: false, error: 'Invalid credentials for this role' };
    setUser(found); localStorage.setItem('edulearn-user', found.id);
    return { success: true, user: found };
  }
  function logout() { setUser(null); localStorage.removeItem('edulearn-user'); }
  function getDemoCredentials() {
    return Object.fromEntries(['student','teacher','admin'].map(role => {
      const {email,password} = users[role+'s'][0]; return [role,{email,password}];
    }));
  }
  return <AuthContext.Provider value={{user, login, logout, getDemoCredentials, isAuthenticated: !!user}}>{children}</AuthContext.Provider>;
}
