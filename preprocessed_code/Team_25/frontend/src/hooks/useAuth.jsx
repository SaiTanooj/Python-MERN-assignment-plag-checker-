import { createContext, useContext, useEffect, useState } from 'react';
import apiClient from '@/services/api';
import socketService from '@/services/socket';
const AuthContext = createContext({
user: null,
isLoading: true,
isAuthenticated: false,
login: async () => { },
register: async () => { },
logout: async () => { },
});
export function AuthProvider({ children }) {
const [user, setUser] = useState(null);
const [isLoading, setIsLoading] = useState(true);
useEffect(() => {
checkAuth();
}, []);
const clearUserSessionData = () => {
sessionStorage.removeItem('selectedSessionId');
sessionStorage.removeItem('currentStudentSession');
};
const checkAuth = async () => {
try {
const token = localStorage.getItem('token');
if (token) {
apiClient.setToken(token);
const response = await apiClient.getCurrentUser();
setUser(response.user);
}
} catch (error) {
console.error('Auth check failed:', error);
localStorage.removeItem('token');
} finally {
setIsLoading(false);
}
};
const login = async (credentials) => {
try {
clearUserSessionData();
socketService.disconnect();
const response = await apiClient.login(credentials);
setUser(response.user);
socketService.reconnectWithNewAuth();
return { success: true };
} catch (error) {
console.error('Login failed:', error);
return { success: false, error: error.message };
}
};
const register = async (userData) => {
try {
const response = await apiClient.register(userData);
return { success: true, message: response.message };
} catch (error) {
console.error('Registration failed:', error);
return { success: false, error: error.message };
}
};
const logout = async () => {
try {
await apiClient.logout();
} catch (error) {
console.error('Logout error:', error);
} finally {
setUser(null);
clearUserSessionData();
socketService.disconnect();
}
};
const value = {
user,
isLoading,
isAuthenticated: !!user,
login,
register,
logout,
};
return (
<AuthContext.Provider value={value}>
{children}
</AuthContext.Provider>
);
}
export const useAuth = () => {
const context = useContext(AuthContext);
if (context === undefined) {
throw new Error('useAuth must be used within an AuthProvider');
}
return context;
};