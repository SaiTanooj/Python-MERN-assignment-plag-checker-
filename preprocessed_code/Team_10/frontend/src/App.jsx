import React, { useState, useEffect } from 'react';
import { AuthScreen, deleteCookie } from './components/AuthScreen.jsx';
import { ModernFacultyDashboard } from './components/ModernFacultyDashboard.jsx';
import { LiveClassView } from './components/LiveClassView.jsx';
import { StudentDashboard } from './components/StudentDashboard.jsx';
import { StudentLiveClassView } from './components/StudentLiveClassView.jsx';
const getCookie = (name) => {
const nameEQ = name + "=";
const ca = document.cookie.split(';');
for (let i = 0; i < ca.length; i++) {
let c = ca[i];
while (c.charAt(0) === ' ') c = c.substring(1, c.length);
if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
}
return null;
};
export default function App() {
const [userType, setUserType] = useState(null);
const [currentView, setCurrentView] = useState('signin');
const [currentClassId, setCurrentClassId] = useState('');
const [currentClassName, setCurrentClassName] = useState('');
const [currentLectureId, setCurrentLectureId] = useState('');
const [currentFacultyName, setCurrentFacultyName] = useState('');
const [liveClassData, setLiveClassData] = useState(null);
const [isLoading, setIsLoading] = useState(true);
const [lectureHistory, setLectureHistory] = useState([]);
useEffect(() => {
const checkAuth = () => {
const authToken = getCookie('authToken');
const userRole = getCookie('userRole');
if (authToken && userRole) {
console.log('Found existing authentication:', {
hasToken: !!authToken,
role: userRole
});
if (userRole === 'student') {
setUserType('student');
} else if (userRole === 'teacher') {
setUserType('faculty');
}
setCurrentView('dashboard');
} else {
setCurrentView('signin');
}
setIsLoading(false);
};
checkAuth();
}, []);
const handleSignIn = (type) => {
console.log('User signed in with role:', type);
setUserType(type);
setCurrentView('dashboard');
};
const handleSignOut = () => {
console.log('User signing out');
deleteCookie('authToken');
deleteCookie('userRole');
deleteCookie('userEmail');
deleteCookie('userId');
deleteCookie('userName');
try {
localStorage.removeItem('user');
} catch (e) {
console.warn('Could not clear localStorage:', e);
}
setUserType(null);
setCurrentView('signin');
setCurrentClassId('');
setCurrentClassName('');
setCurrentLectureId('');
setCurrentFacultyName('');
setLiveClassData(null);
};
const handleGoLive = (classId, className, lectureId) => {
console.log('Going live with:', { classId, className, lectureId });
setCurrentClassId(classId);
setCurrentClassName(className || 'Unknown Class');
setCurrentLectureId(lectureId || classId);
setCurrentView('live');
};
const handleBackToDashboard = (endedClassData = null) => {
if (endedClassData) {
const newLectureEntry = {
id: endedClassData.lectureId || Date.now().toString(),
name: endedClassData.className,
description: `Live lecture session - ${endedClassData.className}`,
date: new Date().toISOString().split('T')[0],
duration: endedClassData.duration || '~45m',
participants: endedClassData.participants || 0,
totalQuestions: endedClassData.totalQuestions || 0,
answeredQuestions: endedClassData.answeredQuestions || 0,
topics: endedClassData.topics || [],
questions: endedClassData.questions || [],
lectureId: endedClassData.lectureId
};
setLectureHistory(prev => [newLectureEntry, ...prev]);
console.log('Added to lecture history:', newLectureEntry);
}
setCurrentView('dashboard');
setCurrentClassId('');
setCurrentClassName('');
setCurrentLectureId('');
setCurrentFacultyName('');
setLiveClassData(null);
};
const handleJoinClass = (classData) => {
console.log('App: Received class data for joining:', classData);
if (classData && typeof classData === 'object' && classData.lectureId) {
if (!classData.studentId) {
console.error('Missing studentId in class data');
alert('Error: Missing student information. Please log in again.');
return;
}
if (!classData.token) {
console.error('Missing token in class data');
alert('Error: Missing authentication token. Please log in again.');
return;
}
setLiveClassData(classData);
setCurrentView('student-live');
} else {
const classId = arguments[0];
const className = arguments[1];
const facultyName = arguments[2];
setCurrentClassId(classId);
setCurrentClassName(className);
setCurrentFacultyName(facultyName);
setCurrentView('student-live');
}
};
if (isLoading) {
return (
<div className="min-h-screen bg-background flex items-center justify-center">
<div className="flex flex-col items-center gap-4">
<div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
<p className="text-muted-foreground">Loading...</p>
</div>
</div>
);
}
const renderCurrentView = () => {
switch (currentView) {
case 'signin':
return <AuthScreen onSignIn={handleSignIn} />;
case 'dashboard':
if (userType === 'faculty') {
return (
<ModernFacultyDashboard
onGoLive={handleGoLive}
onSignOut={handleSignOut}
lectureHistory={lectureHistory}
/>
);
} else if (userType === 'student') {
return <StudentDashboard onJoinClass={handleJoinClass} onSignOut={handleSignOut} />;
}
return <AuthScreen onSignIn={handleSignIn} />;
case 'live':
if (userType === 'faculty') {
return (
<LiveClassView
classId={currentClassId}
className={currentClassName}
lectureId={currentLectureId}
onBack={handleBackToDashboard}
/>
);
}
return <AuthScreen onSignIn={handleSignIn} />;
case 'student-live':
if (userType === 'student') {
if (liveClassData) {
return (
<StudentLiveClassView
classData={liveClassData}
onBack={handleBackToDashboard}
/>
);
} else {
return (
<StudentLiveClassView
classId={currentClassId}
className={currentClassName}
facultyName={currentFacultyName}
onBack={handleBackToDashboard}
/>
);
}
}
return <AuthScreen onSignIn={handleSignIn} />;
default:
console.error('Unknown view:', currentView);
return <AuthScreen onSignIn={handleSignIn} />;
}
};
return (
<div className="min-h-screen bg-background">
{renderCurrentView()}
</div>
);
}