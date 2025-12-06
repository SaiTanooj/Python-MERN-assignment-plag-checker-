import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ThemeProvider } from './lib/theme';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { StudentDashboard } from './pages/StudentDashboard';
import { TeacherDashboard } from './pages/TeacherDashboard';
function ProtectedRoute({ children }) {
const { isAuthenticated, isLoading } = useAuth();
if (isLoading) {
return (
<div className="min-h-screen flex items-center justify-center">
<div className="text-center">
<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
<p className="text-muted-foreground">Loading...</p>
</div>
</div>
);
}
return isAuthenticated ? children : <Navigate to="/login" replace />;
}
function DashboardRoute() {
const { user } = useAuth();
if (user?.role === 'teacher') {
return <TeacherDashboard />;
} else {
return <StudentDashboard />;
}
}
function PublicRoute({ children }) {
const { isAuthenticated, isLoading } = useAuth();
if (isLoading) {
return (
<div className="min-h-screen flex items-center justify-center">
<div className="text-center">
<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
<p className="text-muted-foreground">Loading...</p>
</div>
</div>
);
}
return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}
function App() {
return (
<ThemeProvider defaultTheme="system" storageKey="vidyavichara-theme">
<AuthProvider>
<Router>
<div className="App">
<Routes>
{}
<Route path="/login" element={
<PublicRoute>
<LoginPage />
</PublicRoute>
} />
<Route path="/register" element={
<PublicRoute>
<RegisterPage />
</PublicRoute>
} />
{}
<Route path="/dashboard" element={
<ProtectedRoute>
<DashboardRoute />
</ProtectedRoute>
} />
{}
<Route path="/" element={<Navigate to="/dashboard" replace />} />
{}
<Route path="*" element={
<div className="min-h-screen flex items-center justify-center bg-background">
<div className="text-center">
<h1 className="text-4xl font-bold mb-4">404</h1>
<p className="text-muted-foreground mb-4">Page not found</p>
<a href="/dashboard" className="text-primary hover:underline">
Go to Dashboard
</a>
</div>
</div>
} />
</Routes>
</div>
</Router>
</AuthProvider>
</ThemeProvider>
);
}
export default App;