const API_CONFIG = {
BASE_URL: process.env.NODE_ENV === 'production'
? (import.meta.env.VITE_PRODUCTION_API_URL || 'https:
: (import.meta.env.VITE_API_BASE_URL || 'http:
ENDPOINTS: {
AUTH: {
STUDENT_LOGIN: '/auth/student/login',
STUDENT_REGISTER: '/auth/student/register',
TEACHER_LOGIN: '/auth/teacher/login',
TEACHER_REGISTER: '/auth/teacher/register',
LOGOUT: '/auth/logout',
REFRESH_TOKEN: '/auth/refresh',
},
STUDENT: {
BATCH_OPTIONS: '/auth/student/batch-options',
BRANCH_OPTIONS: '/auth/student/branch-options',
DASHBOARD: '/student/dashboard',
COURSES: '/student/courses',
DOUBTS: '/student/doubts',
PROFILE: '/student/profile',
},
TEACHER: {
DASHBOARD: '/teacher/dashboard',
COURSES: '/teacher/courses',
STUDENTS: '/teacher/students',
DOUBTS: '/teacher/doubts',
PROFILE: '/teacher/profile',
},
COURSES: {
LIST: '/courses',
CREATE: '/courses/create',
DETAILS: '/courses/:id',
JOIN: '/courses/:id/join',
LEAVE: '/courses/:id/leave',
},
CLASSES: {
LIST: '/classes',
CREATE: '/classes/create',
JOIN: '/classes/:id/join',
DETAILS: '/classes/:id',
}
},
TIMEOUT: 10000,
DEFAULT_HEADERS: {
'Content-Type': 'application/json',
'Accept': 'application/json',
}
};
export const getApiUrl = (endpoint) => {
return `${API_CONFIG.BASE_URL}${endpoint}`;
};
export const getApiUrlWithParams = (endpoint, params = {}) => {
let url = endpoint;
Object.keys(params).forEach(key => {
url = url.replace(`:${key}`, params[key]);
});
return getApiUrl(url);
};
export const getAuthHeaders = () => {
return {
...API_CONFIG.DEFAULT_HEADERS
};
};
export const apiRequest = async (endpoint, options = {}) => {
const url = getApiUrl(endpoint);
const config = {
headers: getAuthHeaders(),
credentials: 'include',
...options
};
try {
const timeoutPromise = new Promise((_, reject) => {
setTimeout(() => reject(new Error('Request timeout')), API_CONFIG.TIMEOUT);
});
const response = await Promise.race([
fetch(url, config),
timeoutPromise
]);
if (!response.ok) {
const errorData = await response.json().catch(() => ({}));
throw new Error(errorData.message || `HTTP Error: ${response.status}`);
}
return await response.json();
} catch (error) {
console.error(`API Request failed for ${endpoint}:`, error);
throw error;
}
};
export const api = {
auth: {
studentLogin: (credentials) =>
apiRequest(API_CONFIG.ENDPOINTS.AUTH.STUDENT_LOGIN, {
method: 'POST',
body: JSON.stringify(credentials)
}),
studentRegister: (userData) =>
apiRequest(API_CONFIG.ENDPOINTS.AUTH.STUDENT_REGISTER, {
method: 'POST',
body: JSON.stringify(userData)
}),
teacherLogin: (credentials) =>
apiRequest(API_CONFIG.ENDPOINTS.AUTH.TEACHER_LOGIN, {
method: 'POST',
body: JSON.stringify(credentials)
}),
teacherRegister: (userData) =>
apiRequest(API_CONFIG.ENDPOINTS.AUTH.TEACHER_REGISTER, {
method: 'POST',
body: JSON.stringify(userData)
}),
},
student: {
getBatchOptions: () =>
apiRequest(API_CONFIG.ENDPOINTS.STUDENT.BATCH_OPTIONS),
getBranchOptions: () =>
apiRequest(API_CONFIG.ENDPOINTS.STUDENT.BRANCH_OPTIONS),
getDashboard: () =>
apiRequest(API_CONFIG.ENDPOINTS.STUDENT.DASHBOARD),
},
teacher: {
getDashboard: () =>
apiRequest(API_CONFIG.ENDPOINTS.TEACHER.DASHBOARD),
}
};
export default API_CONFIG;